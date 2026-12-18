/* Classic worker bridge for the Rapfi WebAssembly build.
 * Protocol reference: https://github.com/dhbloo/gomoku-calculator
 * The file intentionally stays dependency-free so it can run under Vite,
 * Capacitor's static server, and a normal offline web server. */
const FULL_LOAD_TIMEOUT_MS = 30000;
const RAPFI_SPEED_WINDOW_MS = 1000;
const LIVE_PROGRESS_INTERVAL_MS = 16;
let engine = null;
let loading = false;
let loadingVariant = null;
let loadToken = 0;
let loadTimer = null;
let fullBlocked = false;
let experimentBlocked = false;
let relaxedBlocked = false;
let multiRelaxedBlocked = false;
let multiBlocked = false;
let simdSupport = null;
// 多线程档（2026-09-15 恢复）：pthread 构建强制 import 共享内存
// （memory flags=3、82 个 import vs 单线程 70 个），因此**必须**跑在跨源隔离
// 页面里（COOP same-origin + COEP require-corp）。网页版靠 Service Worker 注入
// 这两个头拿到隔离；原生 WebView 拿不到隔离（Android WebView 不实现
// crossOriginIsolated），所以在 APK 里这一档永远不会被选中，自动落单线程。
let sharedMemoryProbe = null;
// App 侧「多线程引擎」开关（默认允许）。关掉时 App 发 "full"，这里再兜一层，
// 免得旧的常驻 worker 还握着允许状态。
let engineMultiAllowed = true;
// 原生引擎（安卓 APK）：主线程用 Capacitor 插件起一个真正跑 Rapfi 的进程，本 worker
// 只负责协议与解析——命令通过 postMessage 交给主线程写进进程 stdin，进程 stdout
// 按行回灌给 parseOutput。这样协议逻辑（候选/深度/时限/收尾）一份代码两处复用，
// 原生侧也**不需要 SharedArrayBuffer**（安卓 WebView 拿不到跨源隔离，wasm 多线程
// 在 APK 里永远不可能，设备实测过）。
let nativeAllowed = false;
// 原生启动失败过一次就别再试（每次都要起进程、复制权重，代价高）。
let nativeBlocked = false;
let nativeReady = false;
let nativeVersion = null;
let nativeAnalysisUpdates = false;
let nativeCores = null;
let nativeBigCores = null;
let nativeAbi = null;
let nativeMemoryLimitMb = null;
let nativeDesktop = false;
let nativeAutoHashMb = null;
let pendingNative = null;
const NATIVE_START_TIMEOUT_MS = 20000;
let enginePreference = "auto";
let dataUrlOverride = null;
let activeVariant = "fallback";
const waiting = [];
const pendingBookRequests = new Set();
let active = null;
// ---- KataGo 旗舰引擎（仅安卓原生，GTP 协议）----
// 与 native（Rapfi）变体并存但消息类型独立（kata-*）。协议差异：GTP 应答以
// "= " 开头，搜索过程行是 "info move X visits N winrate R ... pv A B C"；
// 每手预算用 time_settings 下发（kata.cfg 的 maxTime 只是硬安全上限）。
// threads 固定 1：2026-09-25 严格复测 1→2 无增益且加剧热降频（引擎实验室结论）。
let kataAllowed = false;
let kataFlavor = null;
// ---- iKataGo 云引擎（WebSocket GTP，用户填自己的服务器地址自连）----
// 与旗舰同构：远端也是一个真 KataGo 进程，只是管道换成了 WebSocket。
// 因此**解析层完全复用**（parseKataOutput / runKata / 帧累计口径都走同一套），
// 差别只在「命令往哪写、输出从哪来」——由 send() 与 ikatagoOnLine() 两个入口分派。
let ikatagoReady = false;
let ikatagoConfig = null;              // { serverUrl, username, password, platform }
let ikatagoSocket = null;              // WebSocket
let ikatagoBuffer = "";                // 按行切分缓冲（TCP 不保边界，超长候选行必须缓冲）
let pendingIkatago = null;             // { resolve, reject, timer, acknowledgements }
const IKATAGO_START_TIMEOUT_MS = 30000;

/** 可被钉死为「引擎偏好」的变体名（含云引擎；加新引擎时只改这一处）。 */
const ENGINE_PREFERENCES = new Set(["full", "fallback", "auto", "experiment", "multi", "kata", "ikatago", "native"]);

/** 从 analyze/warmup 消息里取 iKataGo 配置并钉住（地址/凭据随每次请求带，
 *  用户改配置后无需重启 worker 即可生效——下一次请求就用新值重连）。 */
function pinIkatago(message) {
  if (message.engine !== "ikatago") return;
  const cfg = message.ikatago;
  if (cfg && typeof cfg === "object" && typeof cfg.serverUrl === "string") {
    const changed = !ikatagoConfig
      || ikatagoConfig.serverUrl !== cfg.serverUrl
      || ikatagoConfig.username !== cfg.username
      || ikatagoConfig.password !== cfg.password
      || ikatagoConfig.platform !== cfg.platform;
    ikatagoConfig = {
      serverUrl: cfg.serverUrl,
      username: typeof cfg.username === "string" ? cfg.username : "",
      password: typeof cfg.password === "string" ? cfg.password : "",
      platform: typeof cfg.platform === "string" ? cfg.platform : "linux-x64",
    };
    // 配置变了，下次请求按新地址重连。
    if (changed) {
      // Retire a pending load before rejecting it, so its late catch cannot
      // mark the replacement connection failed or overwrite its loading state.
      if (pendingIkatago) { loadToken += 1; clearLoadTimer(); loading = false; }
      closeIkatagoConnection("云引擎配置已变更");
      if (activeVariant === "ikatago") { engine = null; loading = false; }
    }
  }
}
// 放弃标记：连续启动失败后置真，本 worker 生命周期内不再自动重试旗舰
// （每手都赌一次启动用户等不起）；用户显式切走再切回时清掉，给全新机会。
let kataBlocked = false;
let kataAttempts = 0;                  // 本轮加载链已失败的次数
/** 应用**主动**停过旗舰（切走 rapfi / 设置重启 → kata-stopped）。
 *  在下一个显式 kata 请求（warmup/analyze）到来之前，任何旧的在飞请求都不得把
 *  它「原地重连」式复活。真机实测（2026-10-07）：切到 rapfi 后 0.8s 内 katago
 *  又被拉起来常驻（~800MB），进程表里两套引擎并存、下一次切回旗舰的行为也跟着
 *  变得不可预期——正是「切换很慢/像卡住」这类现象的温床。 */
let kataStopIntended = false;
let kataReady = false;
let pendingKata = null;
// 冷启动要过四道关：复制模型 → fork+exec → ORT 初始化 → stdout 打出横幅。
// 热机全流程 ~3-8s，但冷机（应用刚起、CPU 被前台渲染抢占、热降频）实测可超
// 25s——旧值 25s 会把「正在正常加载」误判成失败并触发整链重试（09-26 报
// 「几分钟了一直加载中」的根因之一）。用户又反馈「宁可得等、也别误报失败」，
// 安卓维持 90s；桌面首次构建 GPU 缓存时，桥会按 loadId 下发更长上限。
const KATA_START_TIMEOUT_MS = 90000;
let kataMaxStartAttempts = 2;
// 标定协议 v1（固定等待上限，最大化搜索）：首启 4 手 genmove@1s（首手弃掉，
// 含模型加载尾延迟），overhead = median(墙钟) − 1.0。预算 = 档位秒数 − overhead − 余量。
// 墙钟噪声 ±0.2%，是手机上唯一可信的指标（访问数噪声 ±3.4% 且受热漂移支配）。
let kataOverhead = 0.10;               // 标定前的假设值（常驻引擎实测 ≈0.10s）
let kataPendingOverhead = null;        // 主线程桥带回的已存标定值（null = 本 worker 负责标定）
let kataCalib = null;
// Only a continuous search that has acknowledged its setup can reuse the tree.
let kataLiveKey = null;
let kataCommandSequence = 100000;
// Outstanding board, time and search replies, after the round's tagged boundary.
let kataSetupAcks = 0;
// **Rapfi 原生/WASM 共用的轮次边界守卫**：
// 本轮 START 的 "OK" 应答到达前的输出一律丢弃（详见 parseOutput）。
let rapfiRoundAckSeen = true;
let rapfiPendingStartAcks = 0;
let rapfiResumePosition = null;
let rapfiWebIdleTimer = null;
let rapfiWasmFlavor = null;
const RAPFI_SETUP_TIMEOUT_MS = 30000;
const RAPFI_PTHREAD_FIRST_SEARCH_TIMEOUT_MS = 15000;
// **静默看门狗（两级）**：万一收尾行因任何意外没被认领（或搜索根本没跑起来），
// active 会永久悬挂、面板卡「思考中」——旧实现的实际表现，用户无法自救。
// 正常引擎每 0.4s 必出一条 info，静默只可能意味着「搜索已结束但收尾行没认领」
// 或「进程僵死」。两级宽限：
//   · first＝首帧 info 的宽限（冷机首次大评估可能慢，但不会 15s 无声）——超时说明
//    搜索命令根本没生效，如实收尾让 App 走重试/降级；
//   · idle＝每帧 info 之后的静默宽限——用当前最强快照收尾，UI 永不悬挂。
// 预算制（落子/提示）本来就有 deadline+宽限兜底，不挂看门狗。
const KATA_SILENCE_MS = 6000;             // 持续分析：0.4s/帧，6s 静默即异常
const KATA_FIRST_INFO_MS = 15000;
const KATA_UNLIMITED_IDLE_MS = 20000;     // 不限时落子轮：用户要「一直想」，宽限放大
const KATA_UNLIMITED_FIRST_MS = 30000;
let kataSilenceTimer = null;
function clearKataSilence() {
  if (kataSilenceTimer !== null) { clearTimeout(kataSilenceTimer); kataSilenceTimer = null; }
}
function kataSilenceDelays(request) {
  if (request.continuous) return { first: KATA_FIRST_INFO_MS, idle: KATA_SILENCE_MS };
  if (request.unlimited) return { first: KATA_UNLIMITED_FIRST_MS, idle: KATA_UNLIMITED_IDLE_MS };
  return null;
}
/**
 * 兜底落点：优先取「当前 PV0」。finish() 的 stalePrimary 调和逻辑认的是 pvIndex，
 * 而 candidates[0] 是**插入序**——order-0 易主后（首帧 H8、后帧 K10）两者分叉，
 * 兜底取插入序首项会报出旧最优、并把真最优当 stalePrimary 删掉（探针实测）。
 */
function fallbackBestMove(request) {
  const list = (request && request.stats && request.stats.candidates) || [];
  if (!list.length) return null;
  const primary = list.find((candidate) => (candidate.pvIndex != null ? candidate.pvIndex : 99) === 0);
  return (primary || list[0]).move;
}

function armKataSilence(request, atStart) {
  const delays = kataSilenceDelays(request);
  if (!delays) return;
  clearKataSilence();
  kataSilenceTimer = setTimeout(() => {
    kataSilenceTimer = null;
    if (!active || active !== request || request.finished) return;
    // 有候选就用当前最强点收尾；一个候选都没有才是真的失败，交给 finish 报错
    // （不吞问题：App 会据此走重试/降级，而不是永远转圈）。
    finish(request, request.bestMove || fallbackBestMove(request), request.stats);
  }, atStart ? delays.first : delays.idle);
}
/** 每条 info 行续期（只有挂了看门狗的轮次需要）。 */
function touchKataSilence() {
  if (active && !active.finished && isKataFamily() && kataSilenceDelays(active)) armKataSilence(active, false);
}
let kataCalibPromise = null;           // 进行中的标定（同进程只允许一条，重试不得并发重跑）
const KATA_CALIB_ROUNDS = 4;           // 首手弃掉 → 有效样本 3
const KATA_CALIB_BUDGET_S = 1.0;
const KATA_CALIB_TIMEOUT_MS = 15000;
// 持续制的「安全上限」：等价弈境的 maxTime 1e10（不自行收尾，只被新命令/stop
// 打断）。取 100000 秒而不是 1e10——上游对超大浮点的解析路径未核实，十万秒
// 远超任何单次会话，语义相同。
const KATA_CONTINUOUS_MAX_TIME_S = 100000;

// GTP 坐标：字母列跳过 I（15 路 = A-O 去 I，与 GTP 标准一致）；行号从下往上。
const GTP_LETTERS = "ABCDEFGHJKLMNOP";
const gtpVertex = (row, col, size) => `${GTP_LETTERS[col] || "?"}${size - row}`;
function parseGtpVertex(token, size) {
  // 字母范围 A-H / J-P（共 15 个，跳过 I）——写 [A-HJ-NP] 会漏掉 O 列，
  // O 列的着法会被判非法、整轮收尾成"引擎未返回合法落点"。
  const m = String(token || "").trim().match(/^([A-HJ-P])(\d{1,2})$/i);
  if (!m) return null;
  const col = GTP_LETTERS.indexOf(m[1].toUpperCase());
  const row = size - Number(m[2]);
  if (col < 0 || col >= size || row < 0 || row >= size) return null;
  return { row, col };
}
const isAlternatingSequence = (moves) => moves.every((point, index) => point.player === (index % 2 === 0 ? "black" : "white"));

const post = (message) => self.postMessage(message);
function analysisEngineSource(variant) {
  const flavor = variant === "native" ? (nativeDesktop ? "desktop" : nativeAbi)
    : variant === "kata" ? kataFlavor : variant === "ikatago" ? null : rapfiWasmFlavor;
  const version = variant === "native" ? nativeVersion : null;
  return { variant, ...(flavor ? { flavor } : {}), ...(version ? { version } : {}) };
}

function postAnalysisFrame(message, request) {
  const engineSource = analysisEngineSource(message.variant);
  if (message.variant === "multi" && request.searchThreads) engineSource.threads = request.searchThreads;
  if (message.variant === "full") {
    engineSource.threads = 1;
    engineSource.singleReason = self.crossOriginIsolated !== true || typeof SharedArrayBuffer === "undefined" ? "isolation"
      : self.navigator && Number(self.navigator.hardwareConcurrency) === 1 ? "cores"
      : Number(request.threads) === 1 ? "setting"
      : self.navigator && self.navigator.deviceMemory < 2 ? "memory" : "unavailable";
  }
  post({
    ...message,
    engineSource,
    engineBudgetMs: request.continuous && isKataFamily() ? 0 : request.timeMs,
  });
}
// 诊断通道（默认关闭，零开销）：worker 内关键决策点经主线程桥写进原生插件的外部
// 日志文件（排查「引擎不动」这类只能真机复现的问题；worker 里没有 alert，console
// 在 release 也不转发，那是唯一可靠通道）。关着时每次调用只是一次布尔判断。
const KATA_DIAG_ENABLED = true;
const diag = (text) => { if (KATA_DIAG_ENABLED) self.postMessage({ type: "kata-diag", text }); };
const ruleId = (rule) => rule === "renju" ? 2 : rule === "standard" ? 1 : 0;
const otherPlayer = (player) => player === "black" ? "white" : "black";

function rapfiBoardCommand(moves, size, mover) {
  const color = (player) => player === "black" ? 1 : 2;
  const cells = [];
  let next = "black";
  for (const point of moves) {
    // YXBOARD treats the first entry as black, including a pass. Keep the
    // recorded stones in order and account for setup edits or skipped turns.
    if (point.player !== next) cells.push(`-1,-1,${color(next)}`);
    cells.push(`${point.col},${size - 1 - point.row},${color(point.player)}`);
    next = otherPlayer(point.player);
  }
  if (mover && mover !== next) cells.push(`-1,-1,${color(next)}`);
  return ["YXBOARD", ...cells, "DONE"].join(" ");
}

function clearRequestTimers(request) {
  if (!request) return;
  if (request.startupTimer) { clearTimeout(request.startupTimer); request.startupTimer = null; }
  if (request.stopTimer) { clearTimeout(request.stopTimer); request.stopTimer = null; }
  if (request.finishTimer) { clearTimeout(request.finishTimer); request.finishTimer = null; }
  if (request.progressTimer) { clearTimeout(request.progressTimer); request.progressTimer = null; }
}

function scheduleStop(request) {
  if (!request || request.unlimited || active !== request || request.finished || request.stopTimer) return;
  if (!Number.isFinite(request.deadline)) return;   // kata 等 markSearchStart 给出真实起点
  const delayMs = Math.max(0, request.deadline - performance.now());
  request.stopTimer = setTimeout(() => {
    if (!active || active !== request || request.finished || request.stopRequested) return;
    request.stopRequested = true;
    // Ask Rapfi to publish the best result accumulated within the requested
    // budget. The engine may answer synchronously or on a later stdout turn.
    send(stopCommand());
    if (!active || active !== request || request.finished) return;
    const defaultGraceMs = Math.max(250, Math.min(1200, Math.round(request.timeMs * 0.25)));
    // A bundled desktop ONNX search can still be waiting for its first batch
    // when stop is sent. Give its final move time to arrive on stdout.
    const awaitingFirstMove = activeVariant === "kata" && !request.continuous
      && !request.bestMove && request.stats.candidates.length === 0;
    const graceMs = awaitingFirstMove ? Math.max(defaultGraceMs, (engine && engine.moveReplyGraceMs) || 0) : defaultGraceMs;
    request.finishTimer = setTimeout(() => {
      if (!active || active !== request || request.finished) return;
      finish(request, request.bestMove || fallbackBestMove(request), request.stats);
    }, graceMs);
  }, delayMs);
}

// Pthread Rapfi ignores setup commands until the search thread has finished,
// even briefly after the move is printed. ABOUT replies only once it is idle.
function waitForRapfiWebIdle() {
  if (rapfiWebIdleTimer !== null) return;
  const deadline = performance.now() + 5000;
  const probe = () => {
    if (performance.now() >= deadline) {
      rapfiWebIdleTimer = null;
      multiBlocked = true;
      const next = waiting[waiting.length - 1];
      engine = null;
      waiting.length = 0;
      rapfiPendingStartAcks = 0;
      loadToken += 1;
      post({ type: "error", requestId: next && next.requestId, generation: next && next.generation,
        code: next ? "rapfi-pthread-stalled" : undefined, message: "Rapfi 多线程引擎停止后未响应" });
      return;
    }
    rapfiWebIdleTimer = setTimeout(probe, 100);
    send("ABOUT");
  };
  rapfiWebIdleTimer = setTimeout(probe, 0);
}

function cancelRapfiSearch(request) {
  request.finished = true;
  clearRequestTimers(request);
  active = null;
  if (activeVariant === "multi") waitForRapfiWebIdle();
  send("YXSTOP", request);
  post({ type: "stopped", requestId: request.requestId, generation: request.generation });
}

function finish(request, move, stats, failureMessage) {
  if (!active || active !== request) return;
  if (request.finished) return;
  if (!move && activeVariant === "ikatago") {
    failIkatago("服务器未返回合法落点");
    return;
  }
  request.finished = true;
  clearRequestTimers(request);
  clearKataSilence();
  if (activeVariant === "multi") waitForRapfiWebIdle();
  if (!move) {
    active = null;
    post({ type: "error", requestId: request.requestId, generation: request.generation, message: failureMessage || (isKataFamily() ? "KataGo 未返回合法落点" : "Rapfi 未返回合法落点") });
    drain();
    return;
  }
  // A helper thread can choose a different move after the last PV update.
  // Only attach a line or evaluation reported for the final coordinate.
  // Two balance pairs with the same first stone are different positions.
  // Use a single, fully matching frame for both the result and its candidate.
  const balance = request.balanceMode ? finalBalance(request, move) : null;
  if (balance) {
    const frame = balance.evalText !== undefined ? request.balanceFrame : null;
    const line = frame ? frame.line : balance.moves.map((p, i) => ({
      ...p, player: i === 0 ? request.player : otherPlayer(request.player),
    }));
    stats.candidates = [{ move, pvIndex: 0, principalVariation: line,
      score: balance.eval, winRate: balance.winRate, depth: balance.depth }];
    stats.depth = balance.depth;
    stats.selDepth = frame ? frame.selDepth : undefined;
  }
  const finalKey = `${move.row}:${move.col}`;
  const matching = stats.candidates.find((candidate) => `${candidate.move.row}:${candidate.move.col}` === finalKey);
  // A review can use the last complete root assessment as a separate snapshot.
  // Deliver the queued frame before removing its candidate, never attach it to the final move.
  if (request.reviewScan && !isKataFamily() && request.pendingProgress && (!matching || matching.winRate == null)) {
    postAnalysisFrame(request.pendingProgress, request);
    request.pendingProgress = null;
  }
  const stalePrimary = stats.candidates.findIndex((candidate) => candidate.pvIndex === 0 && `${candidate.move.row}:${candidate.move.col}` !== finalKey);
  if (stalePrimary >= 0) stats.candidates.splice(stalePrimary, 1);
  const rawPrimaryLine = stats.primaryBestline && stats.primaryBestline.length ? stats.primaryBestline : stats.bestline || [];
  const candidateLine = matching && matching.principalVariation;
  const reportedLine = candidateLine && candidateLine.length ? candidateLine : rawPrimaryLine;
  const firstPoint = reportedLine[0];
  const lineMatchesMove = firstPoint && firstPoint.row === move.row && firstPoint.col === move.col;
  const primaryLine = lineMatchesMove ? reportedLine : [{ ...move, player: request.player }];
  const finalCandidate = matching || { move };
  Object.assign(finalCandidate, { move, pvIndex: -1, principalVariation: primaryLine });
  if (!matching) stats.candidates.push(finalCandidate);
  const elapsedMs = performance.now() - request.started;
  // Root move ordering (history/killer heuristics) makes the engine emit PV
  // lines 2..N that were only probed at shallow depth — displaying them reads
  // as "random far-apart candidate points". Keep a secondary line only when it
  // was searched nearly as deep as the principal variation (threshold lowered
  // 8→4 with searchedCandidates, 2026-09-11: candidates appear ~1s earlier).
  // 具体过滤见 candidateVisible()（KataGo 走另一套：order 排序、无深度）。
  // 同步 WASM 的限时续轮保留跨轮节点数；原生及 pthread 持续搜索直接报告本次节点。
  const cumulativeNodes = reportedNodes(request);
  if (request.continuous && !request.persistentRapfi) continuousNodesBase = cumulativeNodes;
  active = null;
  const candidates = (stats.candidates || []).slice()
    .filter((candidate) => candidateVisible(candidate, stats))
    .sort((a, b) => (a.pvIndex != null ? a.pvIndex : 99) - (b.pvIndex != null ? b.pvIndex : 99)).slice(0, request.nBest).map((candidate) => ({
    move: candidate.move,
    // pvIndex 必须带走：App 侧靠它判断「哪一个是引擎的首选」（pvIndex<=0），
    // 丢了这个字段会让「首选点」判定退化（对局提示、候选高亮都受影响）。
    pvIndex: candidate.pvIndex != null ? candidate.pvIndex : 0,
    ...(candidate.score === undefined ? {} : { score: candidate.score }),
    ...(candidate.winRate === undefined ? {} : { winRate: candidate.winRate }),
    ...(candidate.nodes === undefined ? {} : { nodes: candidate.nodes }),
    ...(candidate.depth === undefined ? {} : { depth: candidate.depth }),
    ...(candidate.drawRate === undefined ? {} : { drawRate: candidate.drawRate }),
    principalVariation: candidate.principalVariation || [],
  }));
  const primary = candidates[0];
  postAnalysisFrame({
    type: "result",
    requestId: request.requestId,
    generation: request.generation,
    variant: activeVariant,
    ...(request.persistentRapfi && !request.stopRequested ? { continuousComplete: true } : {}),
    ...(request.studySamples ? { studySamples: request.studySamples } : {}),
    result: {
      move,
      // A missing score is materially different from a neutral score. Keep
      // the legacy numeric field for callers, but expose availability below.
      score: primary && primary.score != null ? primary.score : 0,
      depth: stats.depth || 0,
      selDepth: stats.selDepth || 0,
      nodes: cumulativeNodes,
      speed: requestSpeed(request),
      elapsedMs,
      illegalRejected: 0,
      reason: isKataFamily() ? activeVariant : "rapfi",
      source: isKataFamily() ? activeVariant : "rapfi",
      principalVariation: primaryLine,
      ...(primary && primary.winRate !== undefined ? { winRate: primary.winRate } : {}),
      scoreAvailable: Boolean(primary && primary.score !== undefined),
      candidates: candidates.length ? candidates : undefined,
      ...(balance ? { balance } : {}),
    },
  }, request);
  drain();
}

function normalizeWinRate(value, percent = false) {
  if (!Number.isFinite(value)) return undefined;
  const normalized = percent || Math.abs(value) > 1 ? value / 100 : value;
  return Math.max(0, Math.min(1, normalized));
}

/** 候选可见性：Rapfi 靠深度过滤浅层 PV 副产品；KataGo 的候选来自 analyze 流
 *  （按引擎 order 排序、无深度信息），全收，由 finish 排序后截 topN。 */
function candidateVisible(candidate, stats) {
  // KataGo 系（本机旗舰 + iKataGo 云引擎）走同一套：按引擎给的 order 排序号过滤。
  // **必须同时覆盖 ikatago**——漏掉它会让云引擎落到下面的 Rapfi 分支，而那条要求
  // `candidate.depth >= minDepth`，可 KataGo 的 info 帧根本没有 depth 字段（恒
  // undefined → 0），于是除 order 0 之外**所有候选都被过滤掉**，面板上只剩一个点
  // （用户 09-29 报「引擎又没有选点了」的根因）。
  if (activeVariant === "kata" || activeVariant === "ikatago") return (candidate.pvIndex != null ? candidate.pvIndex : 99) <= 50;
  const minDepth = Math.max(2, (stats.depth || 0) - 8);
  return (candidate.pvIndex != null ? candidate.pvIndex : 99) <= 0 || (candidate.depth != null ? candidate.depth : 0) >= minDepth;
}

// See finish(): drop shallow PV byproducts from live progress too.
function searchedCandidates(stats, nBest) {
  // 候选早现门槛：T12 曾用 max(8, 深度-8) 防浅层 PV 随机点，但滚动分析每轮/
  // 换面都要从 0 爬深度，用户实测「好几秒才有选点」（2026-09-11）——深度 4
  // 的 PV 已相当可靠，降到 max(4, 深度-8)：首轮约 1s 内出候选。primary 恒保留。
  const visible = (stats.candidates || []).filter((candidate) => candidateVisible(candidate, stats));
  // **必须在实时帧里也按 nBest 截断**（2026-10-29 用户报「选 3 个 5 个都直接
  // 全部显示」）：以前只有搜索收尾的 finish() 里 slice(0, nBest)，而 progress
  // 帧走的是本函数、不带截断 —— 于是整个搜索过程把 searchedCandidates 过滤出来的
  // 全部候选都推给界面，满盘圆标；只有等一轮彻底结束才瞬间收敛。
  // 这里按「引擎的 PV 序号」排序后截断，与 finish() 的口径保持一致：实时看到的前 N
  // 名就是收尾时会保留的那 N 名，不会出现「过程中一批、结束后换一批」的跳变。
  if (!Number.isFinite(nBest) || nBest <= 0) return visible;
  return visible
    .slice()
    .sort((a, b) => (a.pvIndex != null ? a.pvIndex : 99) - (b.pvIndex != null ? b.pvIndex : 99))
    .slice(0, Math.round(nBest));
}

// Keep only the legal prefix. Skipping a pass or a bad vertex would swap
// the players of all following moves and could manufacture a balance pair.
function parseCoordinateList(value, request, letters = false) {
  const { size, player } = request;
  const line = [];
  if (!request.occupiedCells) {
    request.occupiedCells = new Uint8Array(size * size);
    for (const { row, col } of request.moves || []) request.occupiedCells[row * size + col] = 1;
  }
  const occupied = request.occupiedCells.slice();
  for (const token of value.trim().split(/\s+/)) {
    const match = letters ? /^([A-Z])(\d{1,2})$/i.exec(token) : /^(\d+),(\d+)$/.exec(token);
    if (!match) break;
    // X_flipY text starts at A1 (upper left), including I. Numeric Y starts at the bottom.
    const col = letters ? match[1].toUpperCase().charCodeAt(0) - 65 : Number(match[1]);
    const row = letters ? Number(match[2]) - 1 : size - 1 - Number(match[2]);
    if (row < 0 || row >= size || col >= size || occupied[row * size + col]) break;
    occupied[row * size + col] = 1;
    line.push({ row, col, player: line.length % 2 === 0 ? player : otherPlayer(player) });
  }
  return line;
}

// 多线程线程数：引擎支持运行时 `INFO THREAD_NUM n`（config 的 default_thread_num
// 只在启动时读一次，改它得重做数据包）。request.threads 为 0/缺省 = 按设备自动取
// 可用核心数；原生使用插件报告的核心数，WASM 还受预建线程池限制。
function threadCountFor(request) {
  const reported = typeof navigator !== "undefined" ? navigator.hardwareConcurrency : undefined;
  const browserCores = Number.isFinite(reported) && reported > 0 ? Math.max(1, Math.floor(reported)) : 4;
  // The preallocated pools also host the protocol thread. The plain
  // SIMD fallback reserves four workers, while Relaxed SIMD reserves sixteen.
  const wasmLimit = rapfiWasmFlavor === "simd" ? 3 : 15;
  const cores = activeVariant === "native" ? nativeCores || browserCores : Math.min(browserCores, wasmLimit);
  const requested = Number(request.threads);
  // 「多线程引擎」是**网页版 wasm** 的实验开关（多线程 wasm 需要跨源隔离，安卓
  // WebView 永远拿不到），关掉时 wasm 固定单线程。原生引擎不受它约束：原生是真线程、
  // 不需要隔离，套用这个「默认关」的开关等于让原生默认只跑 1 线程——模拟器实测同一
  // 局面 1 线程 109-199k nps、4 线程 230-340k nps，白扔一半以上算力（用户 09-15：
  // 手机常态不到 100k，别人能跑 225k）。原生要省电降温，请在「引擎线程数」里显式
  // 选 1 线程，而不是靠一个默认关的实验开关。
  if (!engineMultiAllowed && activeVariant !== "native") return 1;
  // 自动和全核都使用可用核心数。大核档在拓扑未知时回退到自动。
  const requestedBig = Number(request.bigCores);
  const bigCores = Number.isFinite(requestedBig) && requestedBig > 0 ? requestedBig : nativeBigCores;
  const usableBig = Number.isFinite(bigCores) && Math.round(bigCores) > 0 && Math.round(bigCores) < cores ? Math.round(bigCores) : 0;
  const wanted = requested === -2 ? usableBig || cores : !Number.isFinite(requested) || requested <= 0 ? cores : requested;
  // 16/24 是原生引擎的手动实验档；WebAssembly 仍受浏览器报告的核心数限制。
  const manualLimit = activeVariant === "native" && cores >= 4 ? Math.max(cores, 24) : cores;
  return Math.max(1, Math.min(Math.round(requested) > 0 ? manualLimit : cores, Math.round(wanted)));
}

function requestSpeed(request) {
  const stats = request.stats || {};
  // Once enabled, use the same rate in node, PV and completion frames.
  if (request.rapfiSpeedSamples) return stats.recentSpeed;
  if (typeof stats.speed === "number" && stats.speed > 0) return stats.speed;
  const elapsedMs = performance.now() - (request.started || 0);
  const nodes = stats.totalNodes || stats.nodes || 0;
  if (!nodes || elapsedMs < 200) return undefined;
  return Math.round(nodes / (elapsedMs / 1000));
}

// 持续分析的节点数必须累计，不能按轮各算各的。
//
// 背景（2026-09-15 用户报「速度一直近 100k，节点总量却迟迟不破 1m，十秒才加一秒
// 的量」）：持续分析是一轮接一轮的有界搜索（每轮 2s/4s/…/20s），每轮 `stats` 从零
// 开始，而引擎的 INFO TOTALNODES 也只是**本轮**的累计值。热 TT 让后面的轮省得多
// 得多——实测同一局面 4 核原生：第 4 轮 8s 搜了 1.49M 节点，第 5 轮 10s 只搜了
// 0.28M。界面侧为了保证「同面续算不闪数字」取的是历史最大值，于是这个数字在某一
// 轮之后再也不会被刷新——看起来就是「引擎满速在跑但节点不动」。
//
// 累加之后 nodes ≈ 速度 × 时间，才是用户理解的「这个局面总共算了多少」；每轮都会
// 有 TT 命中被重复计入，那是引擎真实访问过的节点，不是估算。
let continuousNodesBase = 0;
let continuousNodesKey = null;

/** Panel searches also carry the record and node identity. */
function continuousKey(request) {
  const moves = request.moves || [];
  return `${request.analysisContextKey || ""}|${request.size}|${request.player}|${request.rule}|${moves.map((move) => `${move.row},${move.col},${move.player}`).join(" ")}`;
}

/** 对外汇报的节点数：本局面跨轮累计 + 本轮搜索量。非持续分析恒为本轮量。 */
function reportedNodes(request) {
  const stats = (request && request.stats) || {};
  return (request.nodesBase || 0) + (stats.totalNodes || stats.nodes || 0);
}

function parseCompactCount(value) {
  const match = String(value).trim().match(/^(\d+(?:\.\d+)?)\s*([KMG])?$/i);
  if (!match) return null;
  return Math.round(Number(match[1]) * ({ K: 1e3, M: 1e6, G: 1e9 }[match[2] ? match[2].toUpperCase() : ""] || 1));
}

function parseInfo(text) {
  const result = {};
  const depth = text.match(/(?:^|\s)(?:DEPTH|depth)\s+(-?\d+)/);
  // 引擎实际搜索到达的最大深度（selective depth）。DEPTH 是「当前完成的迭代层」，
  // SELDEPTH 含选择延伸，所以总是更靠前——「17-42」这种区间就是这两个数（用户 09-16：
  // 计算器网页版那样显示最小到最大深度）。引擎一直在发，我们此前从没解析。
  // 必须用  排除掉 DEPTH 行本身（SELDEPTH 里含 DEPTH 子串）。
  const selDepth = text.match(/(?:^|\s)SELDEPTH\s+(\d+)/i);
  const nodes = text.match(/(?:^|\s)(?:NODES|nodes)\s+(-?\d+)/);
  // 引擎自己报的瞬时速度（INFO SPEED n）。尾部的 \b 是必须的：同名的
  // "MESSAGE Speed 223K" 摘要行带 K 后缀，不挡住会把 223K 当成 223。
  const speed = text.match(/(?:^|\s)(?:SPEED|speed)\s+(\d+)\b/);
  const score = text.match(/(?:^|\s)(?:SCORE|score|VALUE|value|EVAL|eval|V)\s+(?:CP\s+)?(-?(?:\d+(?:\.\d+)?|\.\d+))/i);
  const winRate = text.match(/(?:^|\s)(?:WINRATE|WR|WDL)\s*[:=]?\s*(-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)\s*(%)?/i);
  if (depth) result.depth = Number(depth[1]);
  if (selDepth) result.selDepth = Number(selDepth[1]);
  if (nodes) result.nodes = Number(nodes[1]);
  if (speed) result.speed = Number(speed[1]);
  if (score) result.score = Number(score[1]);
  if (winRate) result.winRate = normalizeWinRate(Number(winRate[1]), winRate[2] === "%");
  return result;
}

function rememberCandidate(request, move) {
  const stats = request.stats;
  const key = `${move.row}:${move.col}`;
  const existing = (stats.candidates || []).find((candidate) => `${candidate.move.row}:${candidate.move.col}` === key);
  const previousInSlot = stats.candidates.find((candidate) => candidate.pvIndex === stats.pvIndex);
  // Iterations stream in at their own pace; an older/shallower line must
  // never downgrade data already captured from a deeper iteration.
  const existingDepth = (existing && existing.depth) || 0;
  const slotDepth = (previousInSlot && previousInSlot.depth) || 0;
  if (Math.max(existingDepth, slotDepth) > (stats.depth || 0)) return;
  if (previousInSlot && previousInSlot !== existing) stats.candidates.splice(stats.candidates.indexOf(previousInSlot), 1);
  const next = {
    move,
    pvIndex: stats.pvIndex,
    score: stats.score,
    winRate: stats.winRate,
    ...(stats.nodes === undefined && stats.totalNodes === undefined ? {} : { nodes: stats.totalNodes || stats.nodes }),
    ...(stats.depth === undefined ? {} : { depth: stats.depth }),
    principalVariation: stats.bestline || [],
  };
  if (existing) Object.assign(existing, next);
  else stats.candidates.push(next);
  return true;
}

function emitRapfiProgress(request) {
  const stats = request.stats;
  if (request.balanceMode) {
    // INFO arrives field by field; the matching MESSAGE may arrive later.
    // Never splice the new PV onto the previous iteration's score.
    const frame = request.balanceFrame;
    if (!frame || request.lastBalanceFrame === frame) return;
    request.lastBalanceFrame = frame;
    request.pendingProgress = {
      type: "progress", requestId: request.requestId, generation: request.generation, variant: activeVariant,
      depth: frame.depth, selDepth: frame.selDepth, nodes: reportedNodes(request), speed: requestSpeed(request),
      score: frame.eval, balanceEval: frame.eval, balanceEvalText: frame.evalText,
      ...(frame.winRate !== undefined ? { winRate: frame.winRate } : {}),
      bestline: frame.line, primaryBestline: frame.line,
    };
    flushRapfiProgress(request);
    return;
  }
  request.pendingProgress = {
    type: "progress", requestId: request.requestId, generation: request.generation, variant: activeVariant,
    depth: stats.depth || 0, selDepth: stats.selDepth || 0, nodes: reportedNodes(request), speed: requestSpeed(request),
    score: stats.primaryScore, winRate: stats.primaryWinRate,
    // 同步 WASM 无法在搜索中途处理 YXSTOP；主线程按预算硬停时要用最近一帧
    // 的 PV/平衡线路收尾，否则只能丢掉整轮结果。
    ...(stats.bestline && stats.bestline.length ? { bestline: stats.bestline.map((move) => ({ ...move })) } : {}),
    ...(stats.primaryBestline && stats.primaryBestline.length ? { primaryBestline: stats.primaryBestline.map((move) => ({ ...move })) } : {}),
    candidates: searchedCandidates(stats, request.nBest).map((candidate) => ({ ...candidate })),
  };
  flushRapfiProgress(request);
}

function flushRapfiProgress(request) {
  const now = performance.now();
  const interval = request.continuous ? LIVE_PROGRESS_INTERVAL_MS : 100;
  const delay = interval - (now - request.lastProgressAt);
  if (delay > 0) {
    // Native and pthread builds can deliver the rest of a PV inside the window.
    // Flush it even when they do not print another line for a while.
    if (!request.progressTimer) request.progressTimer = setTimeout(() => {
      request.progressTimer = null;
      if (active === request && !request.finished) flushRapfiProgress(request);
    }, Math.max(1, delay));
    return;
  }
  if (request.progressTimer) { clearTimeout(request.progressTimer); request.progressTimer = null; }
  request.lastProgressAt = now;
  postAnalysisFrame(request.pendingProgress, request);
  request.pendingProgress = null;
}

function rememberBalanceFrame(request, line, evalText, depth, selDepth, winRate) {
  if (!evalText || line.length < request.balanceMode || (request.balanceFrame && depth < request.balanceFrame.depth)) return;
  const value = Number(evalText);
  // MESSAGE repeats the numeric INFO PV without its WINRATE. Only retain the
  // original probability for an exact repeat, never for a different pair or depth.
  const last = request.balanceFrame;
  const repeat = last && last.depth === depth && last.evalText === evalText &&
    last.line.length === line.length && line.every((p,i) => p.row === last.line[i].row && p.col === last.line[i].col);
  request.balanceFrame = { line, evalText, eval: Number.isFinite(value) ? value : undefined, depth, selDepth,
    winRate: Number.isFinite(winRate) ? winRate : repeat ? last.winRate : undefined };
}

function finalBalance(request, move) {
  const frame = request.balanceFrame;
  const moves = request.balanceMoves || [move];
  const matches = frame && moves.length === request.balanceMode && moves.every((p, i) =>
    p.row === frame.line[i].row && p.col === frame.line[i].col);
  return { mode: request.balanceMode, moves,
    ...(matches ? { eval: frame.eval, evalText: frame.evalText, depth: frame.depth,
      ...(frame.winRate !== undefined ? { winRate: frame.winRate } : {}) } : {}) };
}

function parseBalanceMessage(request, text) {
  const match = text.match(/^MESSAGE\s+Depth\s+(\d+)-(\d+)\s*\|\s*Eval\s+([^|]+?)\s*\|\s*Time\s+([^|]+?)\s*\|\s*(.*)$/i);
  if (!match) return false;
  const depth = Number(match[1]);
  const selDepth = Number(match[2]);
  const evalText = match[3].trim();
  if (Number.isFinite(depth)) request.stats.depth = Math.max(request.stats.depth || 0, depth);
  if (Number.isFinite(selDepth)) request.stats.selDepth = Math.max(request.stats.selDepth || 0, selDepth);
  const line = parseCoordinateList(match[5], request, true);
  rememberBalanceFrame(request, line, evalText, depth, selDepth);
  if (request.balanceFrame && request.balanceFrame.line === line) {
    request.stats.score = request.stats.primaryScore = request.balanceFrame.eval;
    request.stats.bestline = line;
    request.stats.primaryBestline = line;
  }
  // 平衡点没有最后一条独立的 Bestline 摘要，MESSAGE 本身就是收尾依据；
  // 否则裸坐标永远等不到 acceptBareFinal 的放行条件。
  request.bestlineSummarySeen = true;
  emitRapfiProgress(request);
  return true;
}

// The helper vote can end on a different PV (even at a lower depth) than
// the main thread's last line. Stage it until the actual move is confirmed.
function parseFinalPv(request, text) {
  const m = /^INFO FINALPV (\d+) (\d+) (-?\d+|[+-]M(?:\d+|\*)) ([\d.eE+-]+) (\d+,\d+(?: \d+,\d+)*)$/.exec(text);
  if (!m) return;
  const depth = +m[1], selDepth = +m[2], winRate = +m[4];
  if (!depth || depth > request.maxDepth || !(winRate >= 0 && winRate <= 1)) return;
  const line = parseCoordinateList(m[5], request);
  if (!line.length || line.length !== m[5].split(" ").length) return;
  request.finalPv = { depth, selDepth, winRate, bestline: line, score: Number.isFinite(+m[3]) ? +m[3] : undefined };
}

function applyFinalPv(request, move) {
  const final = request.finalPv;
  if (!final || final.bestline[0].row !== move.row || final.bestline[0].col !== move.col) return;
  const stats = request.stats;
  Object.assign(stats, final, { pvIndex: 0, primaryBestline: final.bestline,
    primaryScore: final.score, primaryWinRate: final.winRate, candidates: [] });
  rememberCandidate(request, move);
}

// One vote per worker, from a recently completed depth. This is an optional
// lead for manual verification and never replaces the move, score or PV.
function noteThreadPv(request, text) {
  if (!request.continuous || request.nBest !== 1 || request.balanceMode || request.stopRequested) return;
  const m = /^INFO THREADPV (\d+) (\d+) (\d+) ([\d.eE+-]+) (\d+,\d+)$/.exec(text);
  if (!m) return;
  const id = +m[1], count = +m[2], depth = +m[3], rate = +m[4];
  if (id >= count || count > 64 || depth < 18 || depth > request.maxDepth || !(rate >= 0 && rate <= 1)) return;
  const move = parseCoordinateList(m[5], request)[0];
  if (!move) return;
  if (request.threadVotes == null) request.threadVotes = new Map();
  const votes = request.threadVotes;
  const prior = votes.get(id);
  if (prior && prior.depth >= depth) return;
  votes.set(id, { move, depth, rate, key: m[5] });
  const root = request.stats.primaryBestline && request.stats.primaryBestline[0];
  if (!root) return;
  const latest = Math.max(request.stats.depth || 0, ...Array.from(votes.values(), v => v.depth));
  const groups = new Map();
  for (const v of votes.values()) {
    if (v.depth < latest - 2 || (v.move.row === root.row && v.move.col === root.col)) continue;
    const group = groups.get(v.key) || { move: v.move, votes: 0, sum: 0 };
    group.votes++;
    group.sum += v.rate;
    groups.set(v.key, group);
  }
  const lead = [...groups.values()].filter(g => g.votes >= Math.max(2, Math.ceil(count / 6))
    && g.sum / g.votes >= (request.stats.primaryWinRate == null ? .5 : request.stats.primaryWinRate) - .02)
    .sort((a, b) => b.votes - a.votes || b.sum - a.sum)[0];
  const key = lead ? lead.move.row + ":" + lead.move.col : "";
  if (key === (request.threadKey || "")) return;
  request.threadKey = key;
  post({ type: "thread-lead", requestId: request.requestId, generation: request.generation,
    move: lead ? { row: lead.move.row, col: lead.move.col } : null });
}

function parseOutput(line) {
  if (typeof line !== "string") return;
  const text = line.trim();
  if (!text) return;
  if (rapfiWebIdleTimer !== null && /^name\s*=\s*"?Rapfi\b/i.test(text)) {
    clearTimeout(rapfiWebIdleTimer);
    rapfiWebIdleTimer = null;
    ensureVariantMatchesPreference();
    drain();
    return;
  }
  // Consume old START acknowledgements even between requests. A superseded
  // request's delayed OK must not open the next request's output window.
  if (text === "OK" || text.startsWith("OK ")) {
    if (active && active.rawDebug) post({ type: "log", message: "RAW " + text.slice(0, 140) });
    rapfiPendingStartAcks = Math.max(0, rapfiPendingStartAcks - 1);
    if (active && active.rawDebug) post({ type: "log", message: "ACK pending=" + rapfiPendingStartAcks });
    if (active && !rapfiRoundAckSeen && rapfiPendingStartAcks === 0) {
      rapfiRoundAckSeen = true;
    }
    return;
  }
  if (!active) return;
  const request = active;
  if (request.rawDebug) post({ type: "log", message: "RAW " + text.slice(0, 140) });
  // **轮次起点守卫（原生及 WASM Rapfi）**：旧轮被新命令中止时，引擎会把旧
  // 搜索的收尾输出（最后几条 INFO/MESSAGE + 终局裸坐标）排在 START 的 "OK" 应答
  // **之前**（设备实测：`MESSAGE Speed … / 6,5 / OK` 就是这个顺序）。这些残行若被
  // 算进新轮，就是用户看到的「前面的胜率/选点残留」，终局坐标还会被记成新轮的
  // bestMove。丢弃「本轮 OK 之前」的一切输出——与 kata 的「首个裸 = 之前丢弃」
  // 同构；升级 0.43.02 后时间管理变化让旧搜索尾巴更长，残留因此变明显。
  // 慢设备也保留这个边界；原生和多线程 WASM 各有初始化看门狗。
  if (!rapfiRoundAckSeen) return;
  // START 的 OK 只确认摆盘命令可以继续，0.44 原生此后才分配线程并载入权重。
  // 原生的 OptiTime 在 evaluator 已就绪、搜索马上开始时输出。pthread 构建
  // 仍以搜索数据或落点为准，两者都由独立的启动看门狗处理无输出的情况。
  if ((activeVariant === "native" || activeVariant === "multi") && !request.searchStarted && (
    /^INFO\s/i.test(text) || /^MESSAGE\s+(?:Depth|Speed|Bestline)\b/i.test(text)
    || /^(?:BESTMOVE\s+)?\d+,\d+/i.test(text)
    || (activeVariant === "native" && /^MESSAGE\s+(?:OptiTime|YBWC root split depth)\b/i.test(text))
  )) {
    request.searchStarted = true;
    if (request.startupTimer) { clearTimeout(request.startupTimer); request.startupTimer = null; }
    if (!request.stopRequested) markSearchStart(request);
  }
  if (text.startsWith("INFO FINALPV ")) {
    if (activeVariant === "native" && nativeDesktop && request.nBest === 1 && !request.balanceMode) parseFinalPv(request, text);
    return;
  }
  if (text.startsWith("INFO THREADPV ")) {
    if (activeVariant === "native" && nativeDesktop) noteThreadPv(request, text);
    return;
  }
  const searchStats = activeVariant === "native" && nativeAnalysisUpdates && text.match(/^INFO SEARCH_STATS (\d+) (\d+)$/);
  if (searchStats) {
    const nodes = Number(searchStats[1]);
    const elapsed = Number(searchStats[2]);
    if (elapsed <= 0) return;
    const stats = request.stats;
    const samples = request.rapfiSpeedSamples;
    if (samples) {
      const last = samples[samples.length - 1];
      if (elapsed <= last.elapsed || nodes < last.nodes) return;
      samples.push({ nodes, elapsed });
      // Use the closest sample at least one second earlier on the engine clock.
      while (samples.length > 1 && elapsed - samples[1].elapsed >= RAPFI_SPEED_WINDOW_MS) samples.shift();
      const base = samples[0];
      if (elapsed - base.elapsed >= RAPFI_SPEED_WINDOW_MS) {
        stats.recentSpeed = Math.round((nodes - base.nodes) * 1000 / (elapsed - base.elapsed));
      }
    } else {
      if (nodes <= stats.totalNodes) return;
      stats.speed = Math.round(nodes * 1000 / elapsed);
    }
    stats.totalNodes = Math.max(stats.totalNodes, nodes);
    postAnalysisFrame({
      type: "progress", requestId: request.requestId, generation: request.generation, variant: activeVariant,
      nodes: reportedNodes(request), speed: requestSpeed(request),
    }, request);
    return;
  }
  // NORMAL mode can end with Speed/Depth/Eval/Node/Time, without Bestline.
  // The in-search Speed/Visit/Time message is not terminal.
  const searchEnded = /^MESSAGE\s+Speed\s+.+\|\s*Depth\s+\d+-\d+\s*\|\s*Eval\s+.+\|\s*Node\s+.+\|\s*Time\s+/i.test(text);
  if (searchEnded) {
    // In pthread builds INFO TOTALNODES can describe only the reporting
    // thread. The terminal summary aggregates all search threads, so use it
    // for the final total and speed instead of showing a misleading low count.
    const summarySpeed = text.match(/^MESSAGE\s+Speed\s+([\d.]+[KMG]?)\s*\|/i);
    const summaryNodes = text.match(/\|\s*Node\s+([\d.]+[KMG]?)\s*\|/i);
    const speed = summarySpeed && parseCompactCount(summarySpeed[1]);
    const nodes = summaryNodes && parseCompactCount(summaryNodes[1]);
    if (speed !== null && speed > 0) request.stats.speed = speed;
    if (nodes !== null && nodes > 0) request.stats.totalNodes = Math.max(request.stats.totalNodes || 0, nodes);
  }
  if (/^MESSAGE Bestline/i.test(text) || searchEnded) request.bestlineSummarySeen = true;
  else if (text.startsWith("INFO")) request.bestlineSummarySeen = false;
  // 只在平衡点请求里读取文字摘要。收尾主线可能与上一帧 INFO BESTLINE 不同。
  if (request.balanceMode && /^MESSAGE\s+Depth\b/i.test(text) && parseBalanceMessage(request, text)) return;
  if (text.startsWith("INFO ")) {
    const parsed = parseInfo(text);
    const pvIndex = text.match(/^INFO\s+PV\s+(\d+)$/i);
    const pvDone = /^INFO\s+PV\s+DONE$/i.test(text);
    if (pvDone && !request.rapfiPvOpen) return;
    if (pvIndex) request.rapfiPvOpen = true;
    const inlinePv = /^INFO\s+PV\b/i.test(text) ? null : text.match(/(?:^|\s)PV\s+(.+)$/i);
    const bestlineMatch = text.match(/^INFO\s+BESTLINE\s+(.+)$/i);
    const bestline = bestlineMatch ? bestlineMatch[1] : inlinePv && inlinePv[1];
    if (pvIndex || inlinePv) {
      active.stats.pvIndex = pvIndex ? Number(pvIndex[1]) : 0;
      active.stats.score = undefined;
      active.stats.winRate = undefined;
      request.balanceInfoEval = undefined;
      request.balanceInfoWinRate = undefined;
    }
    if (request.balanceMode && parsed.winRate !== undefined) request.balanceInfoWinRate = parsed.winRate;
    if (request.balanceMode && /^INFO\s+EVAL\s+/i.test(text)) request.balanceInfoEval = text.split(/\s+/)[2];
    if (parsed.depth !== undefined) active.stats.depth = parsed.depth;
    if (parsed.selDepth !== undefined) active.stats.selDepth = parsed.selDepth;
    if (parsed.nodes !== undefined) { active.stats.nodes = parsed.nodes; active.stats.nodesSeen = true; }
    const totalTime = text.match(/^INFO\s+TOTALTIME\s+(\d+)$/i);
    if (totalTime) active.stats.totalTimeMs = Number(totalTime[1]);
    const totalNodes = text.match(/^INFO\s+TOTALNODES\s+(\d+)$/i);
    if (totalNodes) { active.stats.totalNodes = Math.max(active.stats.totalNodes, Number(totalNodes[1])); active.stats.totalNodesSeen = true; }
    // stats.score/winRate follow the current PV candidate; primary* remains the
    // PV0 root evaluation shown in the panel and recorded in the final result.
    if (parsed.score !== undefined || /^INFO\s+EVAL\s+[+-]?M\d+$/i.test(text)) {
      active.stats.score = parsed.score;
      if (active.stats.pvIndex === 0 && !active.stats.primaryBestline.length) active.stats.primaryScore = parsed.score;
    }
    if (parsed.winRate !== undefined) {
      active.stats.winRate = parsed.winRate;
      if (active.stats.pvIndex === 0 && !active.stats.primaryBestline.length) active.stats.primaryWinRate = parsed.winRate;
    }
    if (parsed.speed !== undefined) active.stats.speed = parsed.speed;
    if (bestline) {
      active.stats.bestline = parseCoordinateList(bestline, active);
      const root = active.stats.bestline[0];
      if (root && request.studySamples && request.studySamples.length < 120 && Number.isFinite(request.stats.winRate)) {
        const { depth, pvIndex, winRate } = request.stats;
        request.studySamples.push({ row: root.row, col: root.col, depth, pvIndex, winRate });
      }
      if (root && rememberCandidate(active, { row: root.row, col: root.col }) && active.stats.pvIndex === 0) {
        if (request.balanceMode) {
          rememberBalanceFrame(request, active.stats.bestline, request.balanceInfoEval, active.stats.depth, active.stats.selDepth, request.balanceInfoWinRate);
          request.balanceInfoWinRate = undefined;
          request.balanceInfoEval = undefined;
        }
        active.stats.primaryBestline = active.stats.bestline;
        active.stats.primaryScore = active.stats.score;
        active.stats.primaryWinRate = active.stats.winRate;
        if (rapfiResumePosition) rapfiResumePosition.depth = active.stats.depth || 0;
      }
    }
    if (bestline || pvDone) request.rapfiPvOpen = false;
    if (!request.rapfiPvOpen) emitRapfiProgress(request);
    // A high win rate is an estimate. Even +M is followed by the engine's
    // configured verification iterations; let it declare completion. Deadline
    // and manual-stop watchdogs still handle an engine that fails to finish.
    return;
  }
  const coordinates = text.match(/^(?:(BESTMOVE)\s+)?(\d+,\d+)(?:\s+(-?\d+,-?\d+))?$/i);
  if (!coordinates) return;
  const points = parseCoordinateList(coordinates[3] ? coordinates[2] + " " + coordinates[3] : coordinates[2], request);
  if (!points.length) return finish(request, null, request.stats);
  const move = { row: points[0].row, col: points[0].col };
  request.bestMove = move;
  applyFinalPv(request, move);
  if (request.balanceMode) {
    request.balanceMoves = [move];
    if (request.balanceMode === 2) {
      const previous = request.balanceFrame && request.balanceFrame.line;
      // Only an omitted reply may use a complete line for the same first stone.
      const reply = coordinates[3] ? points[1] : previous &&
        previous[0].row === move.row && previous[0].col === move.col && previous[1];
      if (reply) request.balanceMoves.push({ row: reply.row, col: reply.col });
    }
  }
  if (request.continuous) emitRapfiProgress(request);
  // Real search completion has a final summary or an explicit BESTMOVE.
  // Opening book and immediate wins can end before spending any search time.
  const trivialFinal = !request.stats.depth && !request.stats.nodes
    || request.stats.totalTimeMs === 0 && (request.stats.totalNodesSeen
      ? request.stats.totalNodes === 0 : request.stats.nodesSeen && request.stats.nodes === 0);
  const go = coordinates[1] || (request.acceptBareFinal && request.bestlineSummarySeen) || ((request.finishOnBareMove || request.persistentRapfi) && trivialFinal) || request.stats.depth >= request.maxDepth || request.stopRequested;
  if (go) finish(request, move, request.stats);
}

// ---- KataGo（GTP）解析层 ------------------------------------------------
// 本构建（ONNX-CPU 分支）的 kata-genmove_analyze 应答格式，已对真机逐字节核实：
//   1) 先打一行裸 "="（源码：genMove 之前先输出等号，避免线程竞争导致顺序错乱）；
//   2) 搜索中流式输出 info 行，且**每行是整个根节点候选列表的一项**
//      （order 0 是最佳着，后面依次变弱，还有 isSymmetryOf 标记的对称重复点）；
//   3) 收尾打一行 "play <vertex>"（不是 "= <vertex>"！源码 playChosenMove 路径），
//      随后空行结束应答。
// 因此：只有 order 0 的行能更新根节点统计（否则会被最后一名的 visits/winrate 覆盖），
// 对称重复点不入候选，终局认 "play " 行。
function kataOrder(text, index) {
  const order = /\border\s+(\d+)/i.exec(text);
  return order ? Number(order[1]) : index;
}

function rememberKataLine(request, text, index) {
  // 对称重复点（同一着法的镜像/旋转等价）：不入候选，否则面板会出现多个同值点。
  if (/\bisSymmetryOf\b/.test(text)) return;
  const order = kataOrder(text, index);
  const isPrimary = order === 0;
  const stats = request.stats;
  if (isPrimary) {
    // Every order-0 line begins a complete new Kata frame. Keep only this frame's
    // candidates, or an old order-0 move can remain first after the best move changes.
    stats.candidates = [];
    stats.bestline = [];
  }
  // PV 交替着色，首格是行棋方（request.player）
  let lineMoves = null;
  const pv = text.match(/\bpv\s+(.+)$/i);
  if (pv) {
    const tokens = pv[1].trim().split(/\s+/);
    lineMoves = [];
    for (let i = 0; i < tokens.length && i < 40; i += 1) {
      const point = parseGtpVertex(tokens[i], request.size);
      if (!point) break;
      point.player = i % 2 === 0 ? request.player : otherPlayer(request.player);
      lineMoves.push(point);
    }
  }
  const visits = text.match(/\bvisits\s+(\d+)/i);
  // Read whole GTP tokens. Near zero KataGomo emits e.g. 5.55112e-17.
  const rateToken = text.match(/\bwinrate\s+(\S+)/i);
  const winRate = rateToken ? normalizeWinRate(Number(rateToken[1])) : undefined;
  // 和棋率：本构建把 scoreMean 字段复用为 drawrate（gtp.cpp:649 逐行核实），
  // 每个候选各带一份（不只是 order 0）——「选点显示内容=和棋率」要用。
  const drawToken = text.match(/\bscoreMean\s+(\S+)/i);
  const pct = drawToken ? Number(drawToken[1]) : undefined;
  const drawRate = Number.isFinite(pct) ? Math.max(0, Math.min(100, pct)) : undefined;
  // **胜率视角（两个独立真机局面交叉验证）**：cfg 的 reportAnalysisWinratesAs=
  // SIDETOMOVE 配合 gtp.cpp:637-643 的翻转逻辑，输出的 winrate **就是行棋方视角**
  // （黑行棋输出黑、白行棋输出白）：空盘黑行棋输出 ≈0.97（黑大优，合理）、黑优
  // 局面白行棋输出 ≈0.065（白 6.5%，合理）。App 侧的 mover→黑方换算正好匹配，
  // **这里原样透传，任何再折算都会把黑白颠倒**（1.2.7 曾按"恒为白方视角"折算，
  // 装机实测空盘显示黑方胜率 3%，已撤）。
  if (isPrimary) {
    // 根节点的**胜率/PV**只认最佳着那一行（order 0）。
    // 注意：**访问数不在这里取**——order 0 的 visits 只是最佳着自己的子节点访问数，
    // 中后盘远小于根访问数（真机实测差到 6 倍，面板「速度」因此长期偏低）。
    // 根访问数由 accumulateKataFrameVisits 按「整帧候选之和」统一写入。
    stats.winRate = stats.primaryWinRate = winRate;
    if (lineMoves) stats.bestline = lineMoves;
    // **和棋率**：本构建的 gtp.cpp:649 把 scoreMean 字段复用为 drawrate
    // （源码逐行核实：`out << " scoreMean " << drawrate;`，drawrate = 100 × noResultValue，
    // 单位是百分数 0~100）。所以 scoreMean 在这里**不是评估分**，是「和棋率%」。
    // 面板因此把它显示为「和棋率」，绝不进评估分槽位（否则恒为 0，误导用户）。
    stats.drawRate = drawRate;
  }
  const moveMatch = text.match(/^info\s+move\s+(\S+)/i);
  const move = moveMatch ? parseGtpVertex(moveMatch[1], request.size) : null;
  if (!move) return;
  // 还没被搜过的着法（visits 0，纯先验）不进候选：它们的位置近乎随机，混进
  // Top-N 就是「选点飘忽不定、飘得老远」（用户 09-27 报）。
  const visitCount = visits ? Number(visits[1]) : null;
  if (visitCount === 0) return;
  // 候选按行自带数值记录（不能借 stats——那是根节点/最佳着的数值）。
  // pvIndex 用引擎的 order 排序号：finish 按它排序后截 topN 就是引擎自己的强弱序。
  const key = `${move.row}:${move.col}`;
  const existing = (stats.candidates || []).find((candidate) => `${candidate.move.row}:${candidate.move.col}` === key);
  const next = {
    move,
    pvIndex: order,
    ...(winRate !== undefined ? { winRate } : {}),
    ...(visits ? { nodes: visitCount } : {}),
    // 和棋率：本构建把 scoreMean 字段复用为 drawrate（gtp.cpp:649），每个候选各带一份，
    // 供「选点显示内容 = 和棋率」时展示（用户 09-29 要求它像胜率/计算量一样可选）。
    ...(drawRate !== undefined ? { drawRate } : {}),
    principalVariation: lineMoves || [],
  };
  if (existing) Object.assign(existing, next);
  else stats.candidates.push(next);
}

/** kata 的「速度」＝访问/秒：引擎 info 不报速率，用相邻两帧的访问增量现算。
 *  旧实现用「根访问数 ÷ 本轮已进行时间」——持续制下一轮可以跑几分钟，这个数会
 *  一路掉到个位数（用户 09-27 报「速度缩水一百倍」）。采样放在节流之前，保证
 *  即使本帧被节流，速度窗口也连续。 */
function updateKataSpeed(request) {
  const visits = request.stats.totalNodes || request.stats.nodes || 0;
  if (!visits) return;
  const now = performance.now();
  const prev = request.speedSample;
  if (prev && visits > prev.visits && now - prev.t >= 250) {
    request.stats.speed = Math.round((visits - prev.visits) / ((now - prev.t) / 1000));
    request.speedSample = { visits, t: now };
  } else if (!prev || visits < prev.visits) {
    request.speedSample = { visits, t: now };
  }
}

/** 整行候选解析完成后汇报，也合并分行传输的后续候选。 */
function emitKataProgress(request) {
  updateKataSpeed(request);
  const sinceLast = performance.now() - (request.lastProgressAt || 0);
  const interval = request.continuous ? LIVE_PROGRESS_INTERVAL_MS : 100;
  if (sinceLast < interval) {
    // One-record-per-line engines may send the rest of a frame during this window.
    // Publish a trailing update so Top-N does not stay stuck at the first candidate.
    if (!request.progressTimer) request.progressTimer = setTimeout(() => {
      request.progressTimer = null;
      if (active === request && !request.finished) emitKataProgress(request);
    }, Math.max(1, interval - sinceLast));
    return;
  }
  if (request.progressTimer) { clearTimeout(request.progressTimer); request.progressTimer = null; }
  request.lastProgressAt = performance.now();
  // drawRate：本构建的和棋率（%），来自 order 0 的 scoreMean 字段（见 rememberKataLine）
  postAnalysisFrame({ type: "progress", requestId: request.requestId, generation: request.generation, variant: activeVariant, depth: request.stats.depth || 0, selDepth: request.stats.selDepth || 0, nodes: reportedNodes(request), speed: requestSpeed(request), score: request.stats.score, winRate: request.stats.winRate, drawRate: request.stats.drawRate, candidates: searchedCandidates(request.stats, request.nBest) }, request);
}

/** 累计本帧的**根访问数**（= 非对称候选 visits 之和），写入 stats.nodes/totalNodes。
 *
 *  为什么不能用 order 0 那一行的 visits：那是**最佳着自己的子节点**访问数，不是
 *  根节点访问数。中后盘候选多、分布散，两者能差好几倍。真机实测（KZM，作者网，t16）：
 *      局面 A（6 子）：order0=644  非对称之和=823  引擎日志自报 Root visits=824 → 比值 0.999
 *      局面 B（空盘 1 子，8 重对称）：order0=481  非对称之和=582  自报 583 → 比值 0.998
 *  含对称重复点之和在局面 B 是 2460（**虚高 4.2 倍**）——对称点是同一节点的镜像，
 *  visits 相同，必须排除。
 *  面板「速度」长期偏低就是这么来的（用户 09-28 报「稳定 20-60、平均 30-40」，
 *  引擎实际 92.9 访问/秒；order0 口径只有 15.6，差 5.96 倍）。
 *
 *  帧边界：引擎每帧都从 order 0 开始**完整重报**根节点候选列表，所以遇到 order 0
 *  就重置累计器。这样两种输出形态都能算对——本构建把整批候选挤在一行（一次调用
 *  拿到全部记录），上游格式是一行一个候选（多次调用、逐条累加）。
 */
function accumulateKataFrameVisits(request, records) {
  if (!request || !records.length) return;
  const stats = request.stats;
  let accum = request.kataFrameAccum;
  for (const [index, rec] of records.entries()) {
    // 对称重复点与本体共享同一个搜索节点，计入会双计（空盘等对称局面能翻好几倍）。
    if (/\bisSymmetryOf\b/i.test(rec)) continue;
    const v = rec.match(/\bvisits\s+(\d+)/i);
    if (!v) continue;
    if (kataOrder(rec, index) === 0) accum = 0;   // order 0 = 新一帧
    accum = (accum || 0) + Number(v[1]);
  }
  if (!accum) return;
  request.kataFrameAccum = accum;
  stats.nodes = accum;
  stats.totalNodes = accum;
}

function parseKataOutput(line) {
  if (typeof line !== "string") return;
  const text = line.trim();
  // 空行只是格式（真机日志里每条 `=` 应答后跟一个空行），**不能**算作应答——
  // 旧写法把空行也计入会以两倍速度关窗口，窗口提前关闭时旧收尾行会被误认成本轮
  // 终局行（正是「点一手没反应」的镜像错误）。
  if (!text) return;
  // GTP replies are ordered. A stop reply or all the replies of a skipped
  // board may still be queued. Wait for this request's own first command.
  // The normal search watchdog handles a missing response, never a time guess.
  if (active && active.kataAckId !== undefined) {
    const id = active.kataAckId;
    if (text === "=" + id) {
      active.kataAckId = undefined;
      if (kataSetupAcks > 0) kataSetupAcks -= 1;
    } else if (text === "?" + id || text.startsWith("?" + id + " ")) {
      if (active.kataResumeAck) {
        kataLiveKey = null;
        runKata(active);
      } else {
        finish(active, null, active.stats, "KataGo 拒绝了当前棋盘：" + text.slice(0, 140));
      }
    }
    return;
  }
  if (/^[=?]\d/.test(text)) return;
  if (text === "=") { if (kataSetupAcks > 0) kataSetupAcks -= 1; return; }
  if (text.startsWith("?")) {
    if (active && activeVariant === "ikatago") {
      failIkatago("远端引擎拒绝了当前局面或搜索指令");
      return;
    }
    // The last two expected replies are maxTime and the search preamble.
    // An earlier rejection means that the board or rules were not installed.
    if (active && !active.stopRequested && kataSetupAcks > 2) {
      finish(active, null, active.stats, "KataGo 拒绝了当前局面或规则：" + text.slice(0, 140));
      return;
    }
    if (kataSetupAcks > 0) kataSetupAcks -= 1;
    if (active) post({ type: "log", message: "KataGo 拒绝命令：" + text.slice(0, 140) });
    return;
  }
  if (kataCalib) { handleKataCalibLine(text); return; }
  if (!active) return;                                     // 与请求无关的启动输出
  if (/^info\b/i.test(text)) {
    if (kataSetupAcks === 0 && active.kataPositionKey && /^info move\b/i.test(text)) {
      kataLiveKey = active.kataPositionKey;
    }
    kataSetupAcks = 0;
    touchKataSilence();
    // **本构建把整批候选挤在同一行**（真机实测：14 个 `info move …` 连成一串，
    // 只有行首有换行）——所以不能按「一行一个候选」解析：原先 rememberKataLine
    // 只会拿到第一个候选的 visits/winrate/order，其余候选的数值全是 undefined，
    // 面板因此「只有选点、没有胜率/计算量」（用户 09-26 报）。
    // 按 `info move` 把这一行切成多条记录，**全部解析完再发一次 progress**——
    // 逐条发的话节流器（100ms）只放行第一条，同行的其余候选要等 finish 才
    // 出现，看起来就是「选点一个个冒」（用户 09-26 对比 rapfi 的差异点）。
    const records = text.split(/(?=\binfo move\b)/i).map(part => part.trim())
      .filter(part => /^info move\b/i.test(part));
    if (!records.length) return;
    for (const [index, rec] of records.entries()) rememberKataLine(active, rec, index);
    accumulateKataFrameVisits(active, records);
    emitKataProgress(active);
    return;
  }
  if (text.startsWith("= ")) {
    // **旧分析的迟到收尾行**（09-27 真机定位的死锁根因）：落子轮（kata-genmove_
    // analyze）被打断时引擎 stopAndWait 会先吐旧收尾行，再依次应答我们新发的
    // setup 命令。所以「窗口未关时到达的收尾行」必是旧尾巴——丢弃并关一格窗口；
    // 窗口关闭后（或已被 info 清零）到达的才是本轮真正的终局行。持续分析用
    // kata-analyze（不落子、无收尾行），主路径根本不会产生旧尾巴。
    if (kataSetupAcks > 0) { kataSetupAcks -= 1; return; }
    // 常规 GTP 应答（setup 命令，或其它构建的 genmove 格式）。即使 parse 失败
    // 也要收尾（别把请求挂死）。
    const move = parseGtpVertex(text.slice(2), active.size);
    const finalMove = move || active.bestMove || fallbackBestMove(active);
    if (move) active.bestMove = move;
    finish(active, finalMove, active.stats);
    return;
  }
  const playResponse = text.match(/^play\s+(\S+)$/i);
  if (playResponse) {
    // 本构建（ONNX-CPU 分支）kata-genmove_analyze 的终局行：play <vertex>
    if (kataSetupAcks > 0) { kataSetupAcks -= 1; return; }
    const move = parseGtpVertex(playResponse[1], active.size);
    if (move) active.bestMove = move;
    finish(active, move || active.bestMove || fallbackBestMove(active), active.stats);
    return;
  }
  // 其余（启动 banner、Chat: 行等）忽略。
}

// ---- KataGo 启动标定（标定协议 v1）---------------------------------------
// 4 手空盘 genmove@1s：第 1 手含模型加载尾延迟弃掉，取后 3 手
// overhead = median(墙钟) − 1.0。此后每手预算 = 档位秒数 − overhead − 余量，
// 保证任何机型上用户等待都是档位值、机器快慢只体现在搜索量（棋力）上。
/** 同一时刻只允许一条标定在跑：启动重试复用进行中的那条（并发重跑会让两条
 *  标定写同一个 kataCalib、GTP 应答互相交错，测出的开销不可信）。 */
function calibrateKataOnce() {
  if (!kataCalibPromise) {
    kataCalibPromise = calibrateKata().finally(() => { kataCalibPromise = null; });
  }
  return kataCalibPromise;
}
function calibrateKata() {
  return new Promise((resolve) => {
    kataCalib = { times: [], rounds: 0, t0: 0, timer: null, resolve };
    kataCalib.timer = setTimeout(() => finishKataCalib(true), KATA_CALIB_TIMEOUT_MS);
    // 显式摆好标定局面：15 路空盘 + 自由规则（无禁手、不会提前判胜/禁手中断），
    // 保证测到的是「一次完整预算搜索」的墙钟，而不是默认盘面/规则下的异常路径。
    post({ type: "kata-command", line: "boardsize 15" });
    post({ type: "kata-command", line: "clear_board" });
    post({ type: "kata-command", line: "kata-set-rule basicrule freestyle" });
    kataCalibRound();
  });
}
function kataCalibRound() {
  if (!kataCalib) return;
  kataCalib.t0 = performance.now();
  post({ type: "kata-command", line: `kata-set-param maxTime ${KATA_CALIB_BUDGET_S.toFixed(2)}` });
  // 不带 interval：用引擎配置的默认汇报频率（省得猜 interval 的单位是厘秒还是访问数）。
  post({ type: "kata-command", line: "kata-genmove_analyze" });
}
function handleKataCalibLine(text) {
  // 本构建 kata-genmove_analyze 的收尾行是 "play <vertex>"（真机核实）；
  // 兼容其它构建的 "= <vertex>"。注意裸 "=" 是应答起始行，不能算作完成。
  if (!/^play\s+\S+$/i.test(text) && !/^=\s+\S/.test(text)) return;
  const elapsed = (performance.now() - kataCalib.t0) / 1000;
  kataCalib.times.push(elapsed);
  kataCalib.rounds += 1;
  // 标定进度：55% 起（模型加载完），每轮 +10%，到 95% 留给「就绪」
  postKataLoading(Math.min(95, 55 + kataCalib.rounds * 10), `标定本机性能（${kataCalib.rounds}/${KATA_CALIB_ROUNDS}）`);
  if (kataCalib.rounds < KATA_CALIB_ROUNDS) { kataCalibRound(); return; }
  finishKataCalib(false);
}
function finishKataCalib(timedOut) {
  if (!kataCalib) return;
  if (kataCalib.timer) clearTimeout(kataCalib.timer);
  const { times, resolve } = kataCalib;
  kataCalib = null;
  // 首手弃掉（含模型加载尾延迟）；样本 <2 或超时 → 保守默认
  const samples = times.slice(1);
  if (samples.length >= 2) {
    const sorted = samples.slice().sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    kataOverhead = Math.max(0, Math.min(1.0, median - KATA_CALIB_BUDGET_S));
  } else {
    kataOverhead = 0.10;
  }
  post({ type: "log", message: `KataGo 标定完成：每手固定开销 ≈ ${(kataOverhead * 1000).toFixed(0)}ms${timedOut ? "（超时兜底）" : ""}` });
  resolve();
  // 标定期间被挡在池子里的请求现在可以上路了（drain 的 kataCalib 闸门刚打开）
  drain();
}

function commandIdentity(request) {
  return request ? { requestId: request.requestId, generation: request.generation, attempt: request.commandAttempt } : {};
}

function matchesActiveCommand(message) {
  return active && !active.finished
    && (message.requestId === undefined || message.requestId === active.requestId)
    && (message.generation === undefined || message.generation === active.generation)
    && (message.attempt === undefined || message.attempt === active.commandAttempt);
}

function send(command, request = active) {
  if (engine) {
    if (activeVariant === "native" || activeVariant === "kata") engine.sendCommand(command, request);
    else engine.sendCommand(command);
  }
  else diag("send DROPPED (no engine): " + command);
}

/** 「KataGo 系」变体（本机旗舰 + iKataGo 云引擎）：协议、解析、命令序列完全同构，
 *  凡按 KataGo 语义分流的地方都必须用它，而不是逐个 `=== "kata"`——漏一处就会让
 *  云引擎走到 Rapfi 分支（用户 09-29 报「云端没选点」就是这个原因）。 */
const isKataFamily = () => activeVariant === "kata" || activeVariant === "ikatago";

/** 收尾命令按变体分流：Rapfi 用 YXSTOP，KataGo/iKataGo 是标准 GTP 的 stop。 */
const stopCommand = () => (activeVariant === "kata" || activeVariant === "ikatago" ? "stop" : "YXSTOP");

// ---- Optional opening book (双书：索索夫打点簿 + 山口五手两打谱) ------------
// Architecture follows every serious renju engine (Yixin .bmk, 智子): the
// book lives at the ENGINE layer. An analyze request carrying book:true is
// answered from the book before the engine is touched — so the game loop,
// the opening state machine and any future caller all get book moves
// uniformly, with zero app-side stitching.
// Two books, picked by the game's openingRule:
//   sosyov     public/opening-book/sosyov-v1.json       (scripts/build-opening-book.mjs)
//   yamaguchi  public/opening-book/yamaguchi-v1.json.gz (scripts/build-yamaguchi-book.mjs)
// v2 keys are JSON [row,col] move sequences with {p,l} rank entries; v3 keys
// are JSON flat row*size+col move codes with [point, rank, ...] value pairs
// (compact — the Yamaguchi book is an order of magnitude bigger). Rank
// semantics in both books: smaller = stronger (山口谱: 1=唯一防/必胜宣布点/
// 定式名可下点；败点层不入书). Keep in sync with src/features/ai/opening-book.ts.
// 每个簿给出候选路径（按序尝试）。Capacitor 打包 APK 时会**自动解压 .gz 资源**
// 并把文件名去掉 .gz 后缀（实测：dist 里是 yamaguchi-v1.json.gz 351KB，APK 内
// 变成 yamaguchi-v1.json 4.1MB），只请求 .gz 会在真机上 404 → 山口/五手两打
// 类规则永远走不了簿（用户 09-13 反馈「开局不像以前那样走簿、要等满时限」）。
// 因此两种文件名都试；decodeBookResponse 已按 gzip 魔数自适应，无需关心内容格式。
const BOOK_FILES = {
  sosyov: ["../opening-book/sosyov-v1.json"],
  yamaguchi: ["../opening-book/yamaguchi-v1.json.gz", "../opening-book/yamaguchi-v1.json"],
};
// Opening rules whose theory the Yamaguchi lib covers (山口开局 + 五手两打
// 家族)。其余（含 soosyrv-8 与未带 openingRule 的旧请求）走索索夫簿——
// 与 T26 单书行为一致。
const YAMAGUCHI_RULES = ["yamaguchi", "five-two", "five-n", "taraguchi-10", "tarannikov"];
function bookKindFor(request) {
  const rule = typeof request.openingRule === "string" ? request.openingRule : "";
  return YAMAGUCHI_RULES.includes(rule) ? "yamaguchi" : "sosyov";
}
const bookData = { sosyov: null, yamaguchi: null };
const bookPromise = { sosyov: null, yamaguchi: null };
// Hosts behave differently for .gz assets: vite dev / GitHub Pages / Capacitor
// send Content-Encoding: gzip and the browser fetch layer ALREADY decodes the
// body, while a plain file server hands us the raw gzip bytes. Decode by
// content (gzip magic 0x1f 0x8b), never by header — double-decoding plain
// JSON (or under-decoding binary) is otherwise host-dependent.
function decodeBookResponse(response) {
  return response.arrayBuffer().then((buffer) => {
    const bytes = new Uint8Array(buffer);
    if (bytes.length > 1 && bytes[0] === 31 && bytes[1] === 139) {
      if (typeof DecompressionStream !== "function") return null; // 旧 WebView：静默无书
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(stream).text().then((text) => JSON.parse(text));
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  });
}
function ensureBook(kind) {
  if (!bookPromise[kind]) {
    const candidates = BOOK_FILES[kind];
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    // Same-origin static asset; a literal relative path resolves against this
    // worker script's own URL — no dynamic input reaches fetch.
    // 依次尝试候选文件名：dev/网页用 .gz，APK 内 Capacitor 已解压成 .json。
    const attempt = (index) => {
      if (index >= candidates.length || controller.signal.aborted) return Promise.resolve(null);
      return fetch(candidates[index], { signal: controller.signal })
        .then((response) => (response.ok ? decodeBookResponse(response) : null))
        .then((data) => {
          if (data && data.positions && (data.version === 2 || data.version === 3)) return data;
          return attempt(index + 1);
        })
        .catch(() => attempt(index + 1));
    };
    bookPromise[kind] = attempt(0)
      .then((data) => { if (data) bookData[kind] = data; })
      .finally(() => {
        clearTimeout(timeout);
        bookPromise[kind] = null;
      });
  }
  return bookPromise[kind];
}
function bookTransforms(n) {
  return [
    { fwd: (r, c) => [r, c], inv: (r, c) => [r, c] },
    { fwd: (r, c) => [r, n - c], inv: (r, c) => [r, n - c] },
    { fwd: (r, c) => [n - r, c], inv: (r, c) => [n - r, c] },
    { fwd: (r, c) => [n - r, n - c], inv: (r, c) => [n - r, n - c] },
    { fwd: (r, c) => [c, r], inv: (r, c) => [c, r] },
    { fwd: (r, c) => [n - c, n - r], inv: (r, c) => [n - c, n - r] },
    { fwd: (r, c) => [c, n - r], inv: (r, c) => [n - c, r] },
    { fwd: (r, c) => [n - c, r], inv: (r, c) => [c, n - r] },
  ];
}
// Normalize one D4-rotated lookup into book-coordinate entries
// [{row, col, rank}] for the given key encoding (v2 nested pairs / v3 flat codes).
function bookLabels(data, moves, size, transform) {
  const out = [];
  if (data.version === 3) {
    const key = JSON.stringify(moves.map((move) => {
      const mapped = transform.fwd(move.row, move.col);
      return mapped[0] * size + mapped[1];
    }));
    const labels = data.positions[key];
    if (!Array.isArray(labels)) return out;
    for (let i = 0; i + 1 < labels.length; i += 2) {
      const code = labels[i];
      const rank = labels[i + 1];
      if (!Number.isInteger(code) || code < 0 || code >= size * size) continue;
      if (!Number.isInteger(rank) || rank <= 0) continue;
      out.push({ row: Math.floor(code / size), col: code % size, rank });
    }
    return out;
  }
  const key = JSON.stringify(moves.map((move) => transform.fwd(move.row, move.col)));
  const labels = data.positions[key];
  if (!Array.isArray(labels)) return out;
  for (const entry of labels) {
    // v2 rank labels are "N" or "N*"; parse without regex/exec. 汉字=开局名层
    // （白2/黑3 的簿内开局线候选）：无数字 rank 但仍是簿收录的可下点——rank 记
    // 0，bookRanked 在无数字 rank 时回退到这层（否则白2/黑3 永远书 miss 回落
    // 引擎自由摆，摆到簿外线后整局打点簿失效；用户 09-10 门禁 S3c 实锤）。
    const label = typeof entry.l === "string" ? entry.l : "";
    const digits = label.endsWith("*") ? label.slice(0, -1) : label;
    const rank = Number(digits);
    if (!Array.isArray(entry.p) || entry.p.length !== 2) continue;
    if (!Number.isInteger(rank) || rank <= 0) {
      // 仅汉字开局名层可回退（白2/黑3 的簿内开局线候选）；"A"=未标强弱
      // （谱内未研究/未评级，不是可下点），继续跳过。
      if (/[\u4e00-\u9fff]/.test(label)) out.push({ row: entry.p[0], col: entry.p[1], rank: 0 });
      continue;
    }
    out.push({ row: entry.p[0], col: entry.p[1], rank });
  }
  return out;
}
function bookRanked(kind, moves, size) {
  const data = bookData[kind];
  if (!data || !Array.isArray(moves) || !moves.length) return [];
  const n = size - 1;
  for (const transform of bookTransforms(n)) {
    const ranked = [];
    for (const entry of bookLabels(data, moves, size, transform)) {
      const inv = transform.inv(entry.row, entry.col);
      if (inv[0] < 0 || inv[0] >= size || inv[1] < 0 || inv[1] >= size) continue;
      ranked.push({ row: inv[0], col: inv[1], label: String(entry.rank), rank: entry.rank });
    }
    if (ranked.length) {
      // 数字 rank 层优先（打点/白4 好点，越小越强）；仅开局名层（汉字）时
      // 全部视为同一可下组（rank=1），由 bookAnswer 的 top 组随机破平——
      // 白2/黑3 由此稳定走簿，不再引擎自由摆。
      const rankedOnly = ranked.filter((entry) => entry.rank > 0);
      if (rankedOnly.length) return rankedOnly.sort((a, b) => a.rank - b.rank);
      return ranked.map((entry) => ({ ...entry, rank: 1 }));
    }
  }
  return [];
}
function bookAnswer(request) {
  const ranked = bookRanked(bookKindFor(request), request.moves, request.size);
  if (!ranked.length) return false;
  // Ties in the top rank group resolve randomly (mirrors queryOpeningBookMove
  // in src/features/ai/opening-book.ts): the Yamaguchi book marks the whole
  // 26-opening set as one equal group — a fixed pick would repeat one opening
  // every game.
  const bestRank = ranked[0].rank;
  const pool = ranked.filter((entry) => entry.rank === bestRank);
  const top = pool[Math.floor(Math.random() * pool.length) % pool.length] || ranked[0];
  post({
    type: "result",
    requestId: request.requestId,
    generation: request.generation,
    variant: activeVariant || "fallback",
    result: {
      move: { row: top.row, col: top.col },
      score: 0,
      scoreAvailable: false,
      depth: 0,
      nodes: 0,
      elapsedMs: 0,
      illegalRejected: 0,
      reason: "book",
      source: "book",
      bookLabel: top.label,
      principalVariation: [],
      // rank 随书候选一起发出（T31：AI 宣布五手N打数量要用「库内好点数」推理）。
      // 截断上限与 nBest 对齐（2026-11-01）：同样不能偷偷砍到 10。
      candidates: ranked.slice(0, Math.max(1, Math.min(50, request.topN || 3))).map((entry) => ({ move: { row: entry.row, col: entry.col }, depth: 0, rank: entry.rank, principalVariation: [] })),
    },
  });
  return true;
}

function run(request) {
  active = request;
  const desktopRapfi = activeVariant === "native" && nativeDesktop;
  request.commandAttempt = (request.commandAttempt || 0) + 1;
  request.started = performance.now();
  // 选点数量上限与 App UI 的档位对齐（2026-11-01 补）：UI 提供 1..50（50=全部），
  // 旧上限 10 会让 15/20/30/50 档静默回落到 10 —— 实时帧截断修复后这个不一致
  // 变得可见（选 20 只出 10 个）。50 PV 的多 PV 搜索在手机上确实更贵（每层迭代
  // 要多搜 PV 条数的根着法），但那是用户显式选高档换来的，不该在这里偷偷打折。
  request.nBest = Math.max(1, Math.min(50, request.topN || 3));
  // The UI normally receives only the latest line in a slot every 100 ms.
  // Capture short-lived contenders before replacement, only for the desktop study scan.
  request.studySamples = desktopRapfi && request.studyScan === true ? [] : null;
  // Balance uses its own command but can stream indefinitely like a normal search.
  request.balanceMode = request.balanceMode === 2 ? 2 : request.balanceMode === 1 ? 1 : 0;
  request.continuous = request.continuous === true;
  request.persistentRapfi = request.continuous && !isKataFamily() && (
    activeVariant === "native" || activeVariant === "multi" || request.allowWorkerTermination === true
  );
  // 同一局面的续轮继承累计节点（见 continuousNodesBase）：换局面、或中间穿插了
  // 普通（非持续）请求时归零。
  const continuousNodesRequestKey = request.continuous && !request.persistentRapfi ? continuousKey(request) : null;
  if (continuousNodesRequestKey && continuousNodesRequestKey === continuousNodesKey) {
    request.nodesBase = continuousNodesBase;
  } else {
    request.nodesBase = 0;
    continuousNodesKey = continuousNodesRequestKey;
    continuousNodesBase = 0;
  }
  const source = analysisEngineSource(activeVariant);
  const previousRapfiPosition = rapfiResumePosition;
  rapfiResumePosition = !isKataFamily() && request.analysisContextKey
    ? { key: request.analysisContextKey, depth: 0 } : null;
  const checkpoint = request.checkpoint;
  const saved = request.analysisContextKey && checkpoint && checkpoint.contextKey === request.analysisContextKey ? checkpoint : null;
  const savedSource = saved && saved.source;
  const sameEngine = savedSource && savedSource.variant === source.variant
    && savedSource.flavor === source.flavor && savedSource.version === source.version;
  if (!isKataFamily() && sameEngine && Number.isSafeInteger(saved.nodes) && saved.nodes > 0) {
    request.nodesBase = Math.max(request.nodesBase, saved.nodes);
  }
  // Native and pthread can receive YXSTOP during search. Synchronous WASM
  // needs an owner that can terminate the worker while the search is running.
  request.unlimited = request.persistentRapfi || request.unlimited === true || Number(request.timeMs) === 0;
  request.timeMs = request.unlimited ? 0 : Math.max(100, Math.min(300000, Math.round(Number(request.timeMs) || 4000)));
  const defaultDepth = request.unlimited ? 512 : 64;
  request.maxDepth = Math.max(1, Math.min(512, Math.round(Number(request.maxDepth) || defaultDepth)));
  request.finished = false;
  request.stopRequested = false;
  request.searchStarted = false;
  request.bestMove = null;
  // 预算从「引擎真正开始为这一手搜索」起算，而不是请求入队时刻。
  // 原先用 request.started（入队瞬间）算 deadline：旗舰冷启动要 6 秒加载模型，
  // 若盘面档位只有 2 秒，引擎还在加载、计时器就到期 → 发 stop → 没有合法落点
  // → finish 报 error → App 判定「旗舰引擎启动失败」并**杀掉正在加载的引擎**
  // 重试，新进程又从零开始，永远起不来（用户 09-26 报「非常容易启动未成功」）。
  // 现在 started 语义改为「真正开始搜索的时刻」：runKata 在 GTP 全部同步命令
  // 发完、genmove 发出前调用 markSearchStart()；原生 Rapfi 等棋盘确认和搜索输出。
  request.started = performance.now();
  const budgetMs = request.timeMs;
  const deferDeadline = isKataFamily() || activeVariant === "native" || activeVariant === "multi";
  request.deadline = request.unlimited ? Number.POSITIVE_INFINITY
    : deferDeadline ? Number.POSITIVE_INFINITY          // 先不定，等 markSearchStart
    : request.started + budgetMs;
  request.pendingBudgetMs = deferDeadline ? budgetMs : 0;
  request.stats = { depth: 0, selDepth: 0, nodes: 0, totalNodes: 0, speed: 0, pvIndex: 0, bestline: [], primaryBestline: [], candidates: [] };
  request.rapfiSpeedSamples = activeVariant === "native" && nativeAnalysisUpdates && request.persistentRapfi
    ? [{ nodes: 0, elapsed: 0 }] : null;
  request.finishOnBareMove = request.finishOnBareMove === true;
  request.acceptBareFinal = request.balanceMode > 0 || request.finishOnBareMove || request.continuous;
  // Older callers may send stopOnProvenWin; only a terminal engine response
  // ends a search early now, never an intermediate evaluation.
  request.bestlineSummarySeen = false;
  request.rapfiPvOpen = false;
  request.lastProgressAt = -Infinity;
  scheduleStop(request);
  // KataGo 走 GTP 分支：stats/deadline/scheduleStop 等簿记已就绪，直接发 GTP 命令。
  if (isKataFamily()) { runKata(request); return; }
  rapfiRoundAckSeen = false;
  rapfiPendingStartAcks += 1;
  if (request.rawDebug) post({ type: "log", message: "START pending=" + rapfiPendingStartAcks });
  if (activeVariant === "native") {
    request.startupTimer = setTimeout(() => {
      if (active !== request || request.finished || request.searchStarted) return;
      send("YXSTOP");
      clearRequestTimers(request);
      request.finished = true;
      active = null;
      const missing = rapfiRoundAckSeen ? "搜索启动响应" : "棋盘初始化响应";
      rapfiPendingStartAcks = 0;
      nativeBlocked = true;
      nativeReady = false;
      engine = null;
      post({ type: "native-stop" });
      post({ type: "error", requestId: request.requestId, generation: request.generation,
        message: `原生引擎启动失败：等待${missing}超时` });
    }, RAPFI_SETUP_TIMEOUT_MS);
  }
  // One ordered stdin write on Android. Avoid a UI bridge round trip per
  // option. Cancellation and readiness probes always travel separately.
  const setup = activeVariant === "native" && engine.batchCommands ? [] : null;
  const configure = setup ? (line) => setup.push(line) : send;
  configure(`START ${request.size}`);
  configure(`INFO RULE ${ruleId(request.rule)}`);
  // 选点范围（用户 2026-10-29 对标五子棋计算器的「扫描圈数」）：
  // `INFO CAUTION_FACTOR 0..5` 决定引擎着法生成的**候选集合**——见 gomocup.cpp 的
  // CAUTION_FACTOR 分支（0=SQUARE2 … 5=FULL_BOARD），board.cpp 据此建 candStencil，
  // movegen.cpp 只在 FOR_EVERY_CAND_POS 里枚举着法。圈层越小搜得越深，但会漏掉远处的
  // 做杀/防守点，所以由用户显式选档。桌面恢复包内默认档时显式下发，避免继承旧档。
  //
  // 必须发在 START 之后、YXBOARD 之前：CAUTION_FACTOR 的处理会「按新档位重建 Board 并
  // 重放 board 上已有的历史着法」。此刻棋盘还是空的（YXBOARD 在下面才发），重放代价为零，
  // 也不会把本轮要摆的盘面洗掉。
  // In our 0.44.01 binaries START inherits the previous range. In particular
  // an Android balance search leaves FULL_BOARD set in the shared process.
  if (Number.isFinite(request.cautionFactor) || desktopRapfi || (activeVariant === "native" && nativeAnalysisUpdates)) {
    // Both shipped 0.44.01 configurations use square3_line4 (3).
    configure(`INFO CAUTION_FACTOR ${Number.isFinite(request.cautionFactor) ? Math.round(request.cautionFactor) : 3}`);
  }
  // 多线程变体与原生引擎都按设置下发线程数。单线程 wasm 构建会忽略这条命令。
  // 原生引擎的 config 里 default_thread_num=1，不发就等于只用 1 线程——白白少掉
  // 数倍算力（模拟器实测 1 线程 44.8k vs 4 线程 235k nps）。
  if (activeVariant === "multi" || activeVariant === "native") {
    // ⚠ 大小写不能统一：wasm 构建认 `INFO THREAD_NUM`（大写），原生 pbrain-rapfi
    // 只认小写 `INFO thread_num`（大写会被拆成两条 Unknown command 静默丢弃，
    // 结果原生引擎一直跑 config 里的 default_thread_num=1，这就是「电脑上不到 100K」）。
    request.searchThreads = threadCountFor(request);
    configure(`INFO ${activeVariant === "native" ? "thread_num" : "THREAD_NUM"} ${request.searchThreads}`);
  }
  // Gomocup's default TT budget on desktop is 350MB, but this build's config
  // ships default_tt_size_kb=32768 (32MB) and nothing raised it — long rolling
  // analyses thrash a small table. MAX_MEMORY is the total budget (bytes); the
  // engine subtracts the NNUE weight reservation and gives the rest to the TT.
  // Scale by device RAM so low-memory phones keep the conservative default.
  // T49 火力线：用户自定义档（maxMemoryMb）优先于设备分档；0=自动。
  // 极限档（2048）分配失败会引擎退出，App 侧 error→useFallback 兜底。
  // 09-12 实测：TT 不是越大越快——同一局面 10s 预算 64/128MB 表比 256MB 快 29%
  // （大表缓存失配 + 大块清零），手机内存带宽更窄差距更大。默认档下调到甜点区。
  const ram = typeof navigator !== "undefined" ? navigator.deviceMemory : undefined;
  const memoryCap = activeVariant === "native" && nativeMemoryLimitMb ? nativeMemoryLimitMb : 2048;
  const requestedMemory = Number(request.maxMemoryMb);
  const memoryMb = Number.isFinite(requestedMemory) && requestedMemory > 0
    ? Math.max(64, requestedMemory)
    : desktopRapfi ? (nativeAutoHashMb == null ? 128 : nativeAutoHashMb)
    : (typeof ram === "number" ? ram >= 4 : true) ? 128 : ram >= 2 ? 64 : null;
  if (memoryMb !== null) {
    const allocated = Math.min(memoryMb, memoryCap);
    configure(desktopRapfi ? `INFO HASH_SIZE ${Math.round(allocated * 1024)}` : `INFO MAX_MEMORY ${Math.round(allocated * 1024 ** 2)}`);
  }
  if (desktopRapfi) {
    // An earlier deep single-PV search can suppress the very alternatives this
    // independent scan is looking for. Clear the in-memory TT once, then share
    // the new table across the main search and all reply searches.
    if (request.studySamples) configure("YXHASHCLEAR");
    configure("INFO PONDERING 0");
    const maxNodes = Math.max(0, Math.min(100000000, Math.round(Number(request.maxNodes) || 0)));
    configure(`INFO MAX_NODE ${maxNodes}`);
  }
  if (request.persistentRapfi || desktopRapfi) configure("INFO TIMEOUT_MATCH 0");
  // On Windows the worker owns the deadline, which begins after setup and NNUE initialization.
  configure(`INFO TIMEOUT_TURN ${desktopRapfi || request.unlimited ? 0 : request.timeMs}`);
  configure(`INFO MAX_DEPTH ${request.maxDepth}`);
  // START preserves protocol options. Restore Rapfi's default iterative depth
  // when the user clears a minimum, including on the shared native process.
  const depthMin = Math.round(Number(request.depthMin) || 0);
  const configuredStart = depthMin > 0 && depthMin < request.maxDepth ? depthMin : 2;
  const savedDepth = sameEngine && Number.isSafeInteger(saved.depth) && saved.depth > 0 ? saved.depth : 0;
  // A saved result alone does not prove this engine still holds the search
  // table. A cold engine would spend its entire first iteration at that depth.
  const canResume = savedDepth && previousRapfiPosition && previousRapfiPosition.key === request.analysisContextKey
    && previousRapfiPosition.depth >= savedDepth;
  const startDepth = canResume ? Math.min(request.maxDepth, Math.max(configuredStart, savedDepth + 1)) : configuredStart;
  const engineChecksResume = activeVariant === "native" && nativeAnalysisUpdates;
  configure(`INFO START_DEPTH ${engineChecksResume ? configuredStart : startDepth}`);
  if (engineChecksResume) configure(`INFO RESUME_DEPTH ${request.continuous && savedDepth ? savedDepth + 1 : 0}`);
  configure(`INFO SHOW_DETAIL 2`);
  configure(rapfiBoardCommand(request.moves, request.size, request.player));
  if (!deferDeadline) reportRapfiSearchStart(request);
  const search = request.balanceMode ? `YXBALANCE${request.balanceMode === 2 ? "TWO" : "ONE"} 0` : `YXNBEST ${request.nBest}`;
  send(setup ? setup.concat(search).join("\n") : search);
  if (activeVariant === "multi" && !request.searchStarted && active === request && !request.finished) {
    request.startupTimer = setTimeout(() => {
      if (active !== request || request.finished || request.searchStarted) return;
      clearRequestTimers(request);
      request.finished = true;
      active = null;
      multiBlocked = true;
      post({ type: "error", requestId: request.requestId, generation: request.generation,
        code: "rapfi-pthread-stalled", message: "多线程 Rapfi 未能启动搜索" });
    }, RAPFI_PTHREAD_FIRST_SEARCH_TIMEOUT_MS);
  }
}

function drain() {
  diag(`drain: engine=${engine !== null} active=${active !== null} waiting=${waiting.length} kataCalib=${kataCalib !== null}`);
  if (!engine || active || rapfiWebIdleTimer !== null || !waiting.length) return;
  // 标定进行中不让请求上路：标定与请求共享同一条 GTP 流，而 parseKataOutput 在
  // kataCalib 期间把所有输出都当标定应答（否则标定墙钟会被请求的 info 行污染）。
  // 池子里等待即可——标定 ~4 秒后 finishKataCalib → drain() 自会放行。
  if (kataCalib) return;
  // **积压排空只跑最新**（10-01 「切换引擎无响应：加载完成、引擎在思考、就是没有
  // 信息输出」的根因）：引擎重启期间（loading）到达的请求在 waiting 里排队；就绪后
  // 若按 FIFO 逐个跑，最旧的「过期代」请求会占住 active——持续轮永不自行收尾，其帧
  // 又带着 App 已不认的旧 generation（App 侧全部丢弃）→ 引擎在算、面板无数据；而
  // App 以为自己的轮次还在跑、不再发新请求 → **双向死锁**。App 侧只认最新代，这里
  // 就只跑最新的那个，其余按 stopped 让路（它们的上代控制器早已被 App 换掉，stopped
  // 只是礼节性收尾）。正常运行时请求随到随跑、waiting 恒 ≤1，此分支不触发。
  while (waiting.length > 1) {
    const stale = waiting.shift();
    post({ type: "stopped", requestId: stale.requestId, generation: stale.generation });
  }
  run(waiting.shift());
}

// ---- KataGo（GTP）一轮请求 ------------------------------------------------
// 与 run() 的 Rapfi 序列对应：全量同步棋盘 → 下发预算 → 起搜索。
// 状态簿记（stats/deadline/scheduleStop/finish）由 run() 先行完成，此处只发命令。
function kataRuleName(rule) {
  // Keep exact-five distinct from freestyle. A rejected rule must not produce
  // a result from the engine's previous rule.
  return rule === "renju" ? "renju" : rule === "standard" ? "standard" : "freestyle";
}
function kataBudgetSeconds(timeMs) {
  // 标定协议 v1：预算 = 目标等待 − 本机每手固定开销 − 余量，下限 0.4s。
  const target = Math.max(0.1, (Number(timeMs) || 4000) / 1000);
  const margin = Math.max(0.05, 0.1 * kataOverhead);
  return Math.max(0.4, target - kataOverhead - margin);
}

/** 摆棋方案：决定用哪种命令序列把局面同步给引擎。
 *
 * 真机验收（2026-09-26，装机后的 katago-onnxcpu）实测三条：
 *   1. 本构建**没有 kata-set_position**（回 "? unknown command"，棋盘保持空盘——
 *      比报错更危险，会把空盘当目标局面分析）；
 *   2. `play` 接受任意颜色与顺序（同色连下、跳色都不会被拒，棋子全部正确落盘）；
 *   3. **下一手 = 最后一颗落子的反色**（空盘默认黑方）。
 * 因此：交替且行棋方与序列一致时按真实顺序 play（保留着法历史特征）；
 * 其余（白先习题等）把「行棋方的反色」一子放到最后，即可精确控制行棋方——
 * 颜色保持真实，胜率视角（SIDETOMOVE）与 PV 着色都不会错位。
 */
function kataPositionPlan(moves, mover) {
  const impliedMover = moves.length % 2 === 0 ? "black" : "white";
  if (isAlternatingSequence(moves) && (mover || "black") === impliedMover) {
    return { mode: "play", order: moves };
  }
  const desiredLast = mover === "white" ? "black" : "white";
  let pivotIndex = -1;
  for (let i = 0; i < moves.length; i += 1) if (moves[i].player === desiredLast) pivotIndex = i;
  if (pivotIndex < 0) return { mode: "unsupported" };
  const rest = moves.filter((_, index) => index !== pivotIndex);
  return { mode: "play", order: [...rest, moves[pivotIndex]] };
}
/** kata 的预算时钟起点：setup 命令发完、genmove 即将发出的时刻。
 *  与 run() 的 request.pendingBudgetMs 配合（见那里的注释：不能把模型加载
 *  与 setup 往返算进搜索预算，否则冷启动必然「预算耗尽却没有落点」）。
 *  KataGo 持续分析不设 deadline；Rapfi 持续分析仍按有限轮次滚动。
 *  中间胜率不用于提前结束搜索。 */
function reportRapfiSearchStart(request) {
  if (request.reportSearchStart === true && !isKataFamily()) {
    post({ type: "search-started", requestId: request.requestId, generation: request.generation, variant: activeVariant });
  }
}

function markSearchStart(request) {
  if (!request || active !== request || request.finished) return;
  const budget = Number(request.pendingBudgetMs) || 0;
  request.started = performance.now();
  reportRapfiSearchStart(request);
  if (request.unlimited || (isKataFamily() && request.continuous)) {
    request.deadline = Number.POSITIVE_INFINITY;
    return;
  }
  request.deadline = request.started + budget;
  scheduleStop(request);
}

function runKata(request) {
  diag(`runKata: size=${request.size} moves=${request.moves.length} continuous=${request.continuous} activeVariant=${activeVariant} kataReady=${kataReady}`);
  // 盘面超上限（KataGo 五子棋分支编译到 15 路，超过连 GTP 坐标都拼不出来）：
  // App 选型阶段已让位给 Rapfi，这里是纵深守卫——预热过的 kata worker 可能
  // 收到别处（探测/旧请求）发来的超限局面。
  if (request.size > 15) {
    if (activeVariant === "ikatago") {
      failIkatago(`当前 ${request.size} 路棋盘超出云引擎的 15 路上限`);
      return;
    }
    post({ type: "log", message: `KataGo 不支持 ${request.size} 路棋盘（编译上限 15 路），本手未搜索` });
    finish(request, null, request.stats);
    return;
  }
  const liveKey = activeVariant === "kata" && request.continuous && request.analysisContextKey
    ? continuousKey(request) : null;
  request.kataPositionKey = liveKey;
  if (liveKey && kataLiveKey === liveKey) {
    // Reissuing any board command or maxTime would clear the native search tree.
    request.kataResumeAck = request.kataAckId = ++kataCommandSequence;
    kataSetupAcks = 0;
    markSearchStart(request);
    send(`${request.kataResumeAck} kata-analyze 10`);
    armKataSilence(request, true);
    return;
  }
  kataLiveKey = null;
  request.kataResumeAck = undefined;
  const plan = kataPositionPlan(request.moves, request.player);
  if (plan.mode === "unsupported") {
    if (activeVariant === "ikatago") {
      failIkatago("远端引擎无法摆出当前局面，请检查棋子和行棋方");
      return;
    }
    // 行棋方的反色一子都没有（真实对局不可能出现）：如实报错，别拿空盘凑合。
    post({ type: "log", message: "KataGo 无法表达该局面（缺少行棋方的反色子），本手未搜索" });
    finish(request, null, request.stats);
    return;
  }
  request.kataAckId = ++kataCommandSequence;
  kataSetupAcks = 3 + plan.order.length + 2; // board, clear, rule, stones, maxTime, search
  send(`${request.kataAckId} boardsize ${request.size}`);
  send("clear_board");
  send(`kata-set-rule basicrule ${kataRuleName(request.rule)}`);
  for (const point of plan.order) send(`play ${point.player} ${gtpVertex(point.row, point.col, request.size)}`);
  // **持续分析（A 项核心，学弈境）**：maxTime 预算制下才是「本手时限」；持续分析
  // 下发一个极大的安全上限（弈境同款 maxTime 1e10 的等价物）——引擎持续搜索、
  // 每 0.1s 出一条 info，换手时新局面的 play 命令经 any-input-line 机制自动打断
  // 旧搜索（gtp.cpp:1288 实锤），原地接新局面——零延迟、缓存跨局面继承
  // （clear_board/play 都不清 nnCacheTable，源码实锤），同墙钟搜出更多访问。
  // 旧实现持续制不下发 maxTime，引擎按 cfg 的 30s 自行收尾——每 30s 白扔一次
  // 「收尾行 + 重启搜索」的往返，且收尾行的归属歧义正是死锁的来源之一。
  if (request.continuous || request.unlimited) {
    send(`kata-set-param maxTime ${KATA_CONTINUOUS_MAX_TIME_S}`);
  } else {
    send(`kata-set-param maxTime ${kataBudgetSeconds(request.timeMs).toFixed(2)}`);
  }
  // 汇报节奏（C 项）：显式 interval 40 厘秒 = 每 0.4s 一帧（弈境同款
  // reportDuringSearchEvery=0.4）；单位是厘秒（secondsPerReport = interval*0.01）。
  markSearchStart(request);
  // **两种搜索命令，语义差别是正确性的关键**（gtp.cpp 源码实证）：
  //   · 持续分析（continuous）→ `kata-analyze <行棋方> 40`：只搜不打子（analyze
  //     路径不 makeMove），引擎盘面始终 = 我们摆的局面 → 增量同步的基准可信、
  //     零延迟换手；也**不会**产生收尾行（被打断只是停止搜索），收尾行归属问题
  //     在分析主路径上彻底消失。
  //   · 需要落点的回合（提示/自对弈/人机对战，含不限时）→ `kata-genmove_analyze
  //     <行棋方>`：必须拿它的落点，代价是引擎内部真的落子（playChosenMove=true）
  //     → 基准标脏，下一轮全量重摆。
  // 行棋方必须是**当前该走的一方**（request.player）：旧实现硬编码 black，
  // 白先局面下引擎按黑方视角给候选——选点整批错位（09-27 真机日志实锤）。
  if (request.continuous) {
    // interval 10 厘秒 = 每 0.1s 一帧——**与参考软件（智子本地版）逐字一致**
    // （它的 dex 里就是 `kata-analyze 10`，用户 10-01 对照后要求对齐）。
    // 旧值 20（0.2s）是 09-30 那次"对标智子"的误解：注释写着对标，实际取了它两倍。
    // **不带行棋方参数**：parseAnalyzeCommand 里 player 是可选位，缺省用引擎盘面
    // 的行棋方（gtp.cpp:2193 getRootPla）——全量重摆后那就是真实行棋方。显式传参
    // 会覆盖盘面行棋方，App 侧一旦推错，整轮分析的就是错误的边。
    send("kata-analyze 10");
    armKataSilence(request, true);
  } else {
    send("kata-genmove_analyze");
    armKataSilence(request, true);     // 不限时轮也挂（进程僵死时用快照收尾）
  }
}

function startVariant(variant) {
  if (variant === "kata") return startKataVariant();
  if (variant === "ikatago") return startIkatagoVariant();
  if (variant === "native") return startNativeVariant();
  const assetDir = variant === "full-scalar" ? "fallback" : variant;
  const loader = variant === "full-scalar" ? "rapfi-full.js" : "rapfi-single.js";
  const scriptUrl = new URL(`./${assetDir}/${loader}`, self.location.href).href;
  importScripts(scriptUrl);
  const factory = self.Rapfi;
  if (typeof factory !== "function") throw new Error("Rapfi WASM 工厂未找到");
  const token = loadToken;
  return factory({
    // pthread 构建按需再起 Worker 时，Emscripten 用 mainScriptUrlOrBlob 当脚本
    // 地址（worker 里没有 document.currentScript 可查）；不传就只能挂起。
    mainScriptUrlOrBlob: variant === "multi" || variant === "multi-relaxed" ? scriptUrl : undefined,
    locateFile: (name) => {
      // An analyze-level override lets the benchmark harness point at an
      // alternative NNUE data package without rebuilding assets.
      if (variant !== "fallback" && dataUrlOverride && /^rapfi.*\.data$/.test(name)) return dataUrlOverride;
      const file = /^rapfi.*\.data$/.test(name) ? "rapfi.data" : name;
      return new URL(file, scriptUrl).href;
    },
    onReceiveStdout: (line) => { if (token === loadToken) parseOutput(line); },
    onReceiveStderr: (message) => { if (token === loadToken) post({ type: "log", message }); },
    onExit: () => {
      if (token !== loadToken) return;
      engine = null;
      post({ type: "error", message: "Rapfi 已退出" });
    },
    setStatus: (status) => { if (token === loadToken) post({ type: "status", status }); },
    noExitRuntime: true,
  });
}

// WASM threads probe: a minimal module that declares a *shared* memory with a
// max and runs memory.atomic.notify. Exactly the capability Emscripten pthreads
// needs, so a pass means the multi build can instantiate. `new SharedArrayBuffer`
// alone is not enough — newer Chromium lets WebAssembly.Memory({shared:true})
// through even outside cross-origin isolation, while the Emscripten runtime
// still needs the SAB constructor for its atomics glue.
function detectSharedMemory() {
  if (sharedMemoryProbe !== null) return sharedMemoryProbe;
  sharedMemoryProbe = Promise.resolve().then(() => {
    if (typeof SharedArrayBuffer !== "function") return false;
    if (typeof Atomics !== "object" || typeof Atomics.wait !== "function") return false;
    const probe = new Uint8Array([
      0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, // magic + version 1
      0x01, 0x04, 0x01, 0x60, 0x00, 0x00,             // type section: () -> ()
      0x03, 0x02, 0x01, 0x00,                         // func section: one func
      0x05, 0x04, 0x01, 0x03, 0x01, 0x01,             // memory: flags 3 (shared) min 1 max 1
      0x0a, 0x0b, 0x01, 0x09, 0x00, 0x41, 0x00,       // code: i32.const 0
      0xfe, 0x10, 0x02, 0x00, 0x1a, 0x0b,             // memory.atomic.notify 0 2; drop; end
    ]);
    return WebAssembly.validate(probe);
  }).catch(() => false);
  return sharedMemoryProbe;
}

/** 原生变体：请主线程起进程，等它报就绪；之后 send() 走 postMessage。 */
function startNativeVariant() {
  return new Promise((resolve, reject) => {
    nativeReady = false;
    const timer = setTimeout(() => {
      pendingNative = null;
      reject(new Error("原生引擎启动超时"));
    }, NATIVE_START_TIMEOUT_MS);
    pendingNative = { resolve, reject, timer, loadId: loadToken };
    post({ type: "native-start", loadId: loadToken });
  });
}

/** 主线程回报进程已就绪。 */
function resolveNativeReady(payload) {
  if (!pendingNative) return;
  if (payload && payload.loadId !== undefined && payload.loadId !== pendingNative.loadId) return;
  const { resolve, timer } = pendingNative;
  clearTimeout(timer);
  pendingNative = null;
  nativeReady = true;
  nativeVersion = payload && payload.version ? payload.version : null;
  nativeAnalysisUpdates = Boolean(payload && payload.rapfiAnalysisUpdates === true);
  const bounded = (value, max) => Number.isFinite(value) && value > 0 ? Math.max(1, Math.min(max, Math.floor(value))) : null;
  nativeCores = bounded(payload && payload.cores, 256);
  nativeBigCores = bounded(payload && payload.bigCores, nativeCores || 256);
  nativeAbi = payload && typeof payload.abi === "string" ? payload.abi : null;
  nativeDesktop = Boolean(payload && payload.desktop === true);
  nativeAutoHashMb = bounded(payload && payload.rapfiAutoHashMb, 2048);
  nativeMemoryLimitMb = bounded(payload && payload.memoryLimitMb, 2048);
  if (nativeMemoryLimitMb !== null) nativeMemoryLimitMb = Math.max(64, nativeMemoryLimitMb);
  rapfiPendingStartAcks = 0;
  rapfiResumePosition = null;
  resolve({
    batchCommands: !nativeDesktop && Boolean(payload && payload.batchCommands),
    sendCommand: (command, request = active) => {
      if (!nativeReady) return;
      // Only the packed Android record search owns a persistent table. Never
      // attach it to control commands, play, balance or study scans.
      const cacheKey = !nativeDesktop && nativeAnalysisUpdates && request && request.continuous && request.analysisContextKey
        && !request.balanceMode && !request.studySamples && command.startsWith("START ") && command.includes("\nYXNBEST ")
        ? request.rapfiCacheKey : undefined;
      post({ type: "native-command", line: command, ...commandIdentity(request),
        ...(cacheKey ? { rapfiCacheKey: cacheKey, ...(request.rapfiCacheDocumentId ? { rapfiCacheDocumentId: request.rapfiCacheDocumentId } : {}) } : {}) });
    },
  });
}

function rejectNativeReady(reason, loadId) {
  if (!pendingNative) return;
  if (loadId !== undefined && loadId !== pendingNative.loadId) return;
  const { reject, timer } = pendingNative;
  clearTimeout(timer);
  pendingNative = null;
  reject(new Error(reason || "原生引擎启动失败"));
}

/** KataGo 原生变体：请主线程起进程；就绪后先跑标定（测本机每手固定开销），
 *  再把实例交给 finishLoad——首个真实请求到来时预算已经算准。
 *  标定值由主线程桥统一持有：桥带回已存值就跳过标定（多 worker 共用单例进程，
 *  各自标定会互相污染），自己标定则回报给桥缓存+持久化。
 *  全程发 engine-loading 进度（App 画进度条），100% 即就绪。 */
function postKataLoading(percent, label, failed = false, message) {
  if (percent >= 100) clearKataSlowHint();      // 就绪：慢速提示撤掉
  post({ type: "engine-loading", engine: "kata", percent, label, done: percent >= 100, failed, ...(message ? { message } : {}) });
}
const KATA_PHASE_LABEL = {
  prepare: "准备引擎文件",
  start: "启动引擎进程",
  /* 加载神经网络是最长的一段（模型 + ONNX Runtime 初始化，热机 ~1.5 秒，冷机/降频/内存紧张
     时实测可到四五十秒）。文案**不许承诺具体秒数**——用户 2026-10-08：「既不是首次启动也不是
     只要几秒，目测我切换要四五十秒」：旧文案「首次较慢，约几秒」与实际不符，反而像卡死。
     这里只如实说「冷启动较慢、可能数十秒」；超过 12 秒还会自动升级一句（见 postKataLoadingPhase）。 */
  model: "加载神经网络（冷启动较慢，可能数十秒）",
  gpu: "初始化显卡模型（首次显卡调优可能数分钟）",
  "gpu-tuning": "检测到显卡调优（首次可能数分钟）",
  "tensorrt-init": "初始化 TensorRT 显卡模型",
  "tensorrt-cache": "构建 TensorRT 显卡缓存（首次可能数分钟）",
};
/** 加载超过这么久，把文案升级成「仍在继续」——让长时间等待有明确的「没卡死」反馈。 */
const KATA_SLOW_HINT_MS = 12000;
let kataSlowTimer = null;
let kataTuningSeen = false;
function clearKataSlowHint() {
  if (kataSlowTimer !== null) {
    clearTimeout(kataSlowTimer);
    kataSlowTimer = null;
  }
}
function postKataLoadingPhase(phase) {
  const gpuInit = phase === "gpu" || phase === "tensorrt-init";
  const gpuCache = phase === "gpu-tuning" || phase === "tensorrt-cache";
  if (!pendingKata || (gpuInit && kataTuningSeen)) return;
  if (gpuCache) kataTuningSeen = true;
  const percent = phase === "prepare" ? 10 : phase === "start" ? 30 : gpuCache ? 65 : 55;
  clearKataSlowHint();
  postKataLoading(percent, KATA_PHASE_LABEL[phase] || "加载中");
  if (phase === "model" || gpuInit || gpuCache) {
    const startedAt = pendingKata.startedAt;
    const stillLoading = () => {
      kataSlowTimer = null;
      if (!pendingKata) return;
      const elapsedSeconds = Math.floor((performance.now() - startedAt) / 1000);
      postKataLoading(percent, (gpuInit || gpuCache)
        ? `显卡初始化仍在进行（已等待 ${elapsedSeconds} 秒，首次启动可能数分钟，可放弃切换）`
        : "加载神经网络仍在继续（这次比较慢，请再等一会儿）");
      if (gpuInit || gpuCache) kataSlowTimer = setTimeout(stillLoading, 30000);
    };
    kataSlowTimer = setTimeout(stillLoading, KATA_SLOW_HINT_MS);
  }
}
function startKataVariant() {
  return new Promise((resolve, reject) => {
    kataReady = false;
    kataPendingOverhead = null;
    kataTuningSeen = false;
    const startedAt = performance.now();
    const loadId = loadToken;
    const onTimeout = () => {
      if (!pendingKata || pendingKata.loadId !== loadId) return;
      pendingKata = null;
      clearKataSlowHint();
      reject(new Error("KataGo 引擎启动超时"));
    };
    const timer = setTimeout(onTimeout, KATA_START_TIMEOUT_MS);
    pendingKata = { resolve, reject, timer, loadId, startedAt, onTimeout };
    post({ type: "kata-start", loadId });
  })
    .then((instance) => {
      // **不再标定（E 项）**：弈境根本不标定——持续制下 maxTime 运行时下发，
      // 「本机每手固定开销」这个数只影响预算制的 stop 余量，固定 0.15s 就够。
      // 旧流程首启要跑 4 轮 genmove@1s（4 秒纯搜索）才就绪，现在直接就绪——
      // 首启省 4 秒，与「引擎启动太慢」的反馈直接相关。
      kataOverhead = 0.15;
      postKataLoading(100, "就绪");
      return instance;
    });
}

/** 主线程回报 KataGo 进程已就绪（payload.overhead 为已存标定值，可能为 null）。 */
function resolveKataReady(payload) {
  if (!pendingKata) return;
  if (payload && payload.loadId !== undefined && payload.loadId !== pendingKata.loadId) return;
  const { resolve, timer } = pendingKata;
  clearTimeout(timer);
  pendingKata = null;
  kataReady = true;
  if (payload && Number.isInteger(payload.commandBase)) kataCommandSequence = payload.commandBase;
  kataFlavor = payload && typeof payload.flavor === "string" ? payload.flavor : null;
  const overhead = payload && typeof payload.overhead === "number" && Number.isFinite(payload.overhead)
    ? payload.overhead : null;
  kataPendingOverhead = overhead;
  resolve({
    moveReplyGraceMs: payload && Number.isFinite(payload.moveReplyGraceMs)
      ? Math.max(0, Math.min(2000, payload.moveReplyGraceMs)) : 0,
    // 与 wasm 实例同一形状：只用到 sendCommand。
    sendCommand: (command, request = active) => {
      if (!kataReady) { diag("sendCommand DROPPED (not ready): " + command); return; }
      const reuseKataTree = Boolean(request && request.kataResumeAck && command === `${request.kataResumeAck} kata-analyze 10`);
      post({ type: "kata-command", line: command, ...commandIdentity(request), ...(reuseKataTree ? { reuseKataTree } : {}) });
    },
  });
}

function rejectKataReady(reason, loadId) {
  if (!pendingKata) return;
  if (loadId !== undefined && loadId !== pendingKata.loadId) return;
  clearKataSlowHint();
  const { reject, timer } = pendingKata;
  clearTimeout(timer);
  pendingKata = null;
  // 必须清掉 loading：load() 开头 `if (loading || engine) return;`，不清的话
  // 本次失败会把 worker 永久卡在「加载中」——之后任何请求都不再尝试启动引擎
  // （用户 09-26 报「旗舰关掉再开就一直起不来」的机制之一）。
  clearLoadTimer();
  loading = false;
  reject(new Error(reason || "KataGo 引擎启动失败"));
}

function clearLoadTimer() {
  if (loadTimer !== null) {
    clearTimeout(loadTimer);
    loadTimer = null;
  }
}

// ---- iKataGo 云引擎：连接 / 收行 / 断开 ------------------------------------
// 远端就是一个真 KataGo 进程，所以**不做任何新解析**：收到的每一行直接喂给
// parseKataOutput（与本地旗舰同一条通路），命令走 ikatagoSend 发到 WebSocket。
// 这样「一行多候选」「迟到收尾行」「帧累计口径」等一堆已修好的坑全部自动继承。

function postIkatagoLoading(percent, label) {
  post({ type: "engine-loading", engine: "ikatago", percent, label, done: percent >= 100 });
}

function closeIkatagoConnection(reason) {
  const socket = ikatagoSocket;
  const pending = pendingIkatago;
  // Clear identity before close(): callbacks can be synchronous in a bridge.
  ikatagoSocket = null;
  pendingIkatago = null;
  ikatagoReady = false;
  ikatagoBuffer = "";
  if (pending) { clearTimeout(pending.timer); pending.reject(new Error(reason)); }
  try { if (socket) socket.close(); } catch (_error) { /* already closed */ }
}

/** 连接远端 KataGo。凭据按 iKataGo 约定走 query（见 ikatago.ts 的说明）。 */
function startIkatagoVariant() {
  let socket = null;
  return new Promise((resolve, reject) => {
    if (!ikatagoConfig || !ikatagoConfig.serverUrl) {
      reject(new Error("未配置 iKataGo 服务器地址"));
      return;
    }
    ikatagoReady = false;
    let opened = false;
    const timer = setTimeout(() => {
      if (ikatagoSocket === socket) closeIkatagoConnection(opened
        ? "服务器未应答五子棋 GTP 指令"
        : "连接超时，请检查服务器地址和网络");
    }, IKATAGO_START_TIMEOUT_MS);
    pendingIkatago = { resolve, reject, timer, acknowledgements: new Set() };
    postIkatagoLoading(30, "连接云端引擎…");

    try {
      const address = ikatagoConfig.serverUrl.trim();
      const url = new URL(address);
      if (!["ws:", "wss:"].includes(url.protocol) || url.username || url.password || address.includes("#")) throw new Error("无效地址");
      for (const key of ["username", "password", "platform"]) {
        if (ikatagoConfig[key]) url.searchParams.set(key, ikatagoConfig[key]);
      }
      socket = new WebSocket(url);
    } catch (_error) {
      clearTimeout(timer);
      pendingIkatago = null;
      reject(new Error("无法建立连接，请检查 WebSocket 地址和协议"));
      return;
    }
    ikatagoSocket = socket;
    ikatagoBuffer = "";
    socket.binaryType = "arraybuffer";
    const decoder = new TextDecoder();

    socket.onopen = () => {
      if (ikatagoSocket !== socket) return;
      opened = true;
      postIkatagoLoading(60, "云端已连接，正在验证五子棋规则…");
      try {
        socket.send("771 boardsize 15\n");
        socket.send("772 kata-set-rule basicrule renju\n");
      } catch (_error) {
        closeIkatagoConnection("无法发送五子棋 GTP 验证指令");
      }
    };
    socket.onmessage = (event) => {
      if (ikatagoSocket !== socket) return;
      const text = typeof event.data === "string" ? event.data : decoder.decode(event.data, { stream: true });
      if (!text) return;
      ikatagoBuffer += text;
      let index = ikatagoBuffer.indexOf("\n");
      while (index >= 0) {
        const line = ikatagoBuffer.slice(0, index).replace(/\r$/, "");
        ikatagoBuffer = ikatagoBuffer.slice(index + 1);
        ikatagoOnLine(line);
        index = ikatagoBuffer.indexOf("\n");
      }
      if (ikatagoBuffer.length > 1024 * 1024) {
        const reason = "远端返回了超长的 GTP 行";
        if (pendingIkatago) closeIkatagoConnection(reason);
        else failIkatago(reason);
      }
    };
    socket.onerror = () => {
      if (ikatagoSocket !== socket) return;
      if (pendingIkatago) {
        closeIkatagoConnection("连接出错（检查地址、端口与用户名密码）");
      } else if (ikatagoReady) {
        // 连上之后出错：当成断线处理（不静默）
        failIkatago("云端连接中断");
      }
    };
    socket.onclose = (event) => {
      if (ikatagoSocket !== socket) return;
      if (pendingIkatago) {
        closeIkatagoConnection(`服务器关闭了连接（代码 ${event.code}），请检查账号、平台和服务状态`);
        return;
      }
      if (ikatagoReady) failIkatago("云端连接已断开");
      else closeIkatagoConnection("云端连接已关闭");
    };
  }).then(() => {
    if (ikatagoSocket !== socket) throw new Error("云引擎连接已被替换");
    ikatagoReady = true;
    postIkatagoLoading(100, "云端就绪");
    return {
      sendCommand: (command) => {
        if (!ikatagoReady || ikatagoSocket !== socket || socket.readyState !== 1) {
          diag("ikatago sendCommand DROPPED: " + command);
          return;
        }
        try { socket.send(command + "\n"); } catch (_error) { failIkatago("云端命令发送失败"); }
      },
    };
  });
}

/** 远端来的一行：先处理连接级握手，其余全部交给既有 KataGo 解析层。 */
function ikatagoOnLine(line) {
  const pending = pendingIkatago;
  if (pending) {
    const reply = /^([=?])(771|772)(?:\s|$)/.exec(line.trim());
    if (!reply) return;
    if (reply[1] === "?") {
      closeIkatagoConnection("远端引擎不支持 15 路连珠，请检查五子棋引擎配置");
      return;
    }
    pending.acknowledgements.add(reply[2]);
    if (pending.acknowledgements.size === 2) {
      clearTimeout(pending.timer);
      pendingIkatago = null;
      pending.resolve();
    }
    return;
  }
  parseKataOutput(line);
}

function reportIkatagoFailure(reason, request) {
  const message = `iKataGo：${reason}`;
  const requests = waiting.splice(0);
  if (request) requests.push(request);
  if (!requests.length) post({ type: "error", engine: "ikatago", message });
  for (const current of requests) {
    post({ type: "error", engine: "ikatago", requestId: current.requestId, generation: current.generation, message });
  }
}

function failIkatago(reason) {
  closeIkatagoConnection(reason);
  if (activeVariant !== "ikatago") return;
  clearKataSilence();
  kataSetupAcks = 0;
  engine = null;
  const request = active;
  if (request) { clearRequestTimers(request); request.finished = true; active = null; }
  reportIkatagoFailure(reason, request);
}

function finishLoad(token, instance, variant, flavor) {
  if (token !== loadToken) return;
  clearLoadTimer();
  engine = instance;
  activeVariant = variant;
  rapfiWasmFlavor = flavor || null;
  loading = false;
  loadingVariant = null;
  post({ type: "ready", variant, ...(flavor ? { flavor } : {}) });
  drain();
}

function chooseVariant(requested) {
  // **iKataGo 云引擎**（用户填自己的服务器地址自连）：优先级最高——它是用户
  // 显式配置的算力，连不上会明确报错，不该被静默降级到本机引擎（那样用户会
  // 以为「云引擎生效了」却实际在用手机算）。连接失败走 failIkatagoVariant。
  if (requested === "ikatago") return "ikatago";
  // KataGo 旗舰档：显式选择 + 已授权 + 不在放弃期才走。放弃期（kataBlocked，
  // 连续启动失败后置位）里继续请求旗舰会落到下面的 Rapfi 决策链——每一手都
  // 重新赌长时间启动用户等不起；重新给机会的条件是用户显式切走再切回
  // （analyze 分支清标记）或设置变更重启（kata-stopped 分支）。
  if (requested === "kata" && kataAllowed && !kataBlocked) {
    // 注意：这里**不能**动 loading——load() 已把它置真表示「加载链在飞」，早期
    // 版本在这句顺手 `loading = false` 会拆掉防重入护栏，让 analyze 收尾的
    // load() 再起一条并发加载链（双 kata-start、双标定）。
    return "kata";
  }
  // requested === "kata" 但未授权或处于放弃期：按 Rapfi 决策链给本机最强可用档。
  // 放弃是有日志的（failKataVariant 发过「改用 Rapfi」），不是静默降级。
  // 原先这里「未授权也返回 kata」会导致引擎真的被启动——绕过了授权语义。
  // 原生可用时它优先于 wasm 的任何档（含 multi）：安卓上本来就不需要 SAB，而且
  // 「轻量/强力/自调」在原生侧的差别只剩内存/线程/时限——把轻量也落到 wasm 只会让
  // 用户默认拿到弱引擎。原生启动失败（nativeBlocked）时自动回到 wasm 那套。
  if (nativeAllowed && !nativeBlocked) return "native";
  if (requested === "fallback" || (fullBlocked && requested !== "experiment")) return "fallback";
  if (requested === "multi" || requested === "auto" || requested === "full") {
    // "full"/"auto" 的语义是「当前环境下最强的可用引擎」，而多线程档就是最强的
    // 那个（App 的预热就直接发 "full"）。三个条件缺一条就落单线程强力/轻量档：
    // 用户没关（关掉时 App 发 multi:false）、冠军包在（算力来自 mix9svq，没包的
    // 多线程毫无意义）、页面跨源隔离（pthread 构建强制 import 共享内存）。
    // 必须在加载前判死：非隔离环境里 pthread 构建既不 resolve 也不报错，
    // 会静静挂满 30 秒加载超时。
    const isolated = self.crossOriginIsolated === true;
    const usable = requested === "multi" ? isolated : isolated && engineMultiAllowed;
    if (usable && !multiBlocked && dataUrlOverride) {
      const deviceMemory = self.navigator ? self.navigator.deviceMemory : undefined;
      if (!(typeof deviceMemory === "number" && deviceMemory < 2)) return "multi";
    }
  }
  if (requested === "experiment") {
    // 实验档 = 官方 wasm-multi-simd128 的 SIMD 构建（实验性，先看效果）。
    // 与 full 相同的先决条件：冠军数据包必须在（40MB heap 同源）。
    if (experimentBlocked || !dataUrlOverride) return "fallback";
    const deviceMemory = self.navigator ? self.navigator.deviceMemory : undefined;
    if (typeof deviceMemory === "number" && deviceMemory < 2) return "fallback";
    return "experiment";
  }
  // The full NNUE data is no longer bundled with the app: it arrives through
  // the analyze-level dataUrl override once the user downloads the engine pack
  // in settings. Without that override only the lightweight fallback build can
  // run (an explicit "full" request without data therefore lands here too).
  if (!dataUrlOverride) return "fallback";
  // The full-strength single-thread chain chooses SIMD or scalar at load time.
  // The pack still requires about 40MB in the wasm heap, so auto mode keeps
  // low-memory devices on the bundled classical models.
  if (requested !== "full") {
    const deviceMemory = self.navigator ? self.navigator.deviceMemory : undefined;
    if (typeof deviceMemory === "number" && deviceMemory < 2) return "fallback";
  }
  return "full";
}

// WASM SIMD feature probe: a minimal module whose only body instruction is
// v128.const. Validation fails on engines without SIMD support (WebView
// cores before Chrome 91). Cached; runs once per worker lifetime.
function detectSimd() {
  if (simdSupport !== null) return simdSupport;
  const probe = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, // magic + version 1
    0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b,       // type section: () -> v128
    0x03, 0x02, 0x01, 0x00,                         // func section: one func, type 0
    0x0a, 0x16, 0x01, 0x14, 0x00, 0xfd, 0x0c,       // code: v128.const x16 lanes
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x0b,                                           // end
  ]);
  simdSupport = WebAssembly.validate(probe);
  return simdSupport;
}

function detectRelaxedSimd() {
  // (func (param v128) (result v128) local.get 0 local.get 0 local.get 0
  //   i32x4.relaxed_dot_i8x16_i7x16_add), the operation used by mix9svq.
  return WebAssembly.validate(new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
    0x01, 0x06, 0x01, 0x60, 0x01, 0x7b, 0x01, 0x7b,
    0x03, 0x02, 0x01, 0x00,
    0x0a, 0x0d, 0x01, 0x0b, 0x00, 0x20, 0x00, 0x20, 0x00, 0x20, 0x00,
    0xfd, 0x93, 0x02, 0x0b,
  ]));
}

async function startFullChain() {
  if (detectSimd()) {
    try {
      return { instance: await startVariant("full"), variant: "full" };
    } catch (error) {
      post({ type: "log", message: "SIMD 单线程不可用，使用兼容构建：" + (error instanceof Error ? error.message : String(error)) });
    }
  }
  return { instance: await startVariant("full-scalar"), variant: "full" };
}

// 实验档加载链：优先 Relaxed SIMD 构建（NNUE 的 int8 点积可走单条 relaxed
// 指令，WebView 内核 Chrome 114+），加载/编译失败自动落标准 SIMD 构建
// （Chrome 91+），再失败按 full 同款兜底走 fallback。不做手写 relaxed 探测
// ——compile 失败本身就是最准的探测，代价只是老内核上多一次失败下载。
// 返回 {instance, variant}：finishLoad 必须用实际加载的变体做标签（否则
// relaxed 成功时会被误报成 "experiment"，对照实验无从分辨）。
async function startExperimentChain() {
  if (!relaxedBlocked) {
    try {
      return { instance: await startVariant("experiment-relaxed"), variant: "experiment-relaxed" };
    } catch (error) {
      relaxedBlocked = true;
      post({ type: "log", message: "Relaxed SIMD 不可用，回落标准 SIMD 实验引擎：" + (error instanceof Error ? error.message : String(error)) });
    }
  }
  if (!detectSimd()) throw new Error("当前 WebView 不支持 WASM SIMD");
  return { instance: await startVariant("experiment"), variant: "experiment" };
}

async function startMultiChain() {
  if (!detectSimd() || !(await detectSharedMemory())) throw new Error("当前浏览器不支持 WASM 共享内存或 SIMD");
  if (!multiRelaxedBlocked && detectRelaxedSimd()) {
    try {
      return { instance: await startVariant("multi-relaxed"), variant: "multi", flavor: "relaxed-simd" };
    } catch (error) {
      multiRelaxedBlocked = true;
      post({ type: "log", message: "Relaxed SIMD 多线程不可用，使用标准 SIMD：" + (error instanceof Error ? error.message : String(error)) });
    }
  }
  return { instance: await startVariant("multi"), variant: "multi", flavor: "simd" };
}

function loadVariant(variant, token) {
  loadingVariant = variant;
  // kata 不挂这个兜底：它有独立启动超时（桌面由桥延长）和重试上限，
  // 30s 的通用兜底会把「冷机慢启动/标定进行中」误判成失败并整链重跑——
  // 这正是 09-26「几分钟了一直加载中」的根因之一（kata 分支由此剔除）。
  if (variant === "full" || variant === "experiment" || variant === "multi" || variant === "native") {
    // A stalled data fetch must not leave analyze requests queued forever.
    // Abandon the slow attempt and serve the fallback build instead.
    loadTimer = setTimeout(() => {
      if (token !== loadToken || engine) return;
      loading = false;
      if (variant === "native") nativeBlocked = true;
      else if (variant === "experiment" && !experimentBlocked) experimentBlocked = true;
      else if (variant === "multi" && !multiBlocked) multiBlocked = true;
      else fullBlocked = true;
      post({ type: "log", message: variant === "native" ? "原生引擎启动超时，改用 WASM 引擎" : variant === "multi" ? "多线程引擎加载超时，改用单线程强力引擎" : "Rapfi 加载超时，改用单线程强力引擎" });
      load();
    }, FULL_LOAD_TIMEOUT_MS);
  }
  return Promise.resolve()
    .then(async () => {
      if (token !== loadToken) return null;
      if (variant === "full") return startFullChain();
      if (variant === "experiment") return startExperimentChain();
      if (variant === "multi") return startMultiChain();
      return { instance: await startVariant(variant), variant };
    })
    .then((started) => {
    if (token !== loadToken) return;
    if (started.variant === "kata") kataAttempts = 0;   // 真正就绪才清失败计数
    finishLoad(token, started.instance, started.variant, started.flavor);
  }).catch((error) => {
    if (token !== loadToken) return;
    clearLoadTimer();
    loading = false;
    if (variant === "kata") {
      failKataVariant(token, error instanceof Error ? error.message : String(error));
      return;
    }
    if (variant === "ikatago") {
      reportIkatagoFailure(error instanceof Error ? error.message : "云端连接失败");
      return;
    }
    if (variant === "full" || variant === "experiment" || variant === "multi" || variant === "native") {
      if (variant === "native") {
        nativeBlocked = true;
        post({ type: "log", message: "原生引擎不可用，改用 WASM 引擎：" + (error instanceof Error ? error.message : String(error)) });
      } else if (variant === "multi") {
        multiBlocked = true;
        post({ type: "log", message: "多线程引擎不可用，改用单线程强力引擎：" + (error instanceof Error ? error.message : String(error)) });
      } else if (variant === "experiment") {
        experimentBlocked = true;
        post({ type: "log", message: "Rapfi 实验引擎加载失败，改用基础引擎：" + (error instanceof Error ? error.message : String(error)) });
      } else {
        fullBlocked = true;
        post({ type: "log", message: "Rapfi full 加载失败，改用基础引擎：" + (error instanceof Error ? error.message : String(error)) });
      }
      load();
      return;
    }
    post({ type: "error", message: "Rapfi 本地 WASM 加载失败：" + (error instanceof Error ? error.message : String(error)) });
  });
}

/** kata 启动失败的唯一处置入口：第 1 次失败先真停进程再重试一次（Java start()
 *  对活进程是「早退复用」，不停的话僵死进程会被永远复用、看起来就是一直加载中
 *  ——09-26 主诉根因）；达到上限就如实放弃，本手落到 Rapfi，进度条关掉，
 *  等用户显式切引擎或设置重启再给旗舰全新机会（不再无限循环重试）。 */
function failKataVariant(token, reason) {
  /* 应用**主动**停掉的旗舰：这次启动中止不是「失败」——不计失败次数、不弹
     「正在重试 / 改用 Rapfi」这类会误导用户的提示（真机实测过：切到 rapfi 后
     还弹出「KataGo 启动失败」，用户 2026-10-07 反馈）。真正的启动失败
     （kataStopIntended 为假）仍走下面完整的重试/降级链。 */
  if (kataStopIntended) {
    loading = false;
    clearLoadTimer();
    return;
  }
  kataAttempts += 1;
  if (kataAttempts < kataMaxStartAttempts) {
    // 让桥把进程真正杀掉：下一次 start() 走全新 spawn（顺带 killStaleEngines
    // 清残留），而不是复用可能已僵死的旧进程。
    post({ type: "kata-stop" });
    post({ type: "log", message: "KataGo 启动失败，正在重试…（" + reason + "）" });
    load();
    return;
  }
  kataBlocked = true;
  loading = false;
  postKataLoading(100, "KataGo 未能启动", true, reason);
  post({ type: "log", message: `KataGo 启动失败（尝试 ${kataAttempts} 次），暂时改用 Rapfi 引擎（${reason}）。可在引擎选择里切回旗舰重试` });
  // Use the normal loading gate/token for the fallback too. Otherwise a newer
  // analyze can start a second native load and overwrite the first waiter.
  load();
}

function load() {
  if (loading || engine) return;
  /* 应用主动停掉旗舰之后（kata-stopped → kataStopIntended），挡住在飞请求/兜底 drain
     把 kata 重新拉起来。下一个显式 kata 请求会清掉标记（见 warmup/analyze 分支），
     设置重启、切换回来等正常路径不受影响；被一并搁置的旧请求本来就已被应用取消。 */
  if (kataStopIntended && chooseVariant(enginePreference) === "kata") return;
  loading = true;
  // Analysis stays offline: both variants load from the bundled assets and
  // this worker never downloads model data from a third-party host.
  const token = ++loadToken;
  void loadVariant(chooseVariant(enginePreference), token);
}

/** 档位变化时真正把引擎换掉：常驻 worker 原先只在「没有 engine」时加载，
 *  于是切到 katago 后仍一直用 rapfi（用户 09-26 报「选了 katago 却像没生效」）。
 *  这里比对「目标变体」与「当前已加载变体」，不同就卸载旧引擎并重新走加载链。 */
function ensureVariantMatchesPreference() {
  const target = chooseVariant(enginePreference);
  if (loading && loadingVariant !== target) {
    loadToken += 1;
    clearLoadTimer();
    loading = false;
    loadingVariant = null;
    if (pendingNative) { rejectNativeReady("已切换到其他引擎"); post({ type: "native-stop" }); }
    if (pendingKata) { rejectKataReady("已切换到其他引擎"); post({ type: "kata-stop" }); }
    if (pendingIkatago) closeIkatagoConnection("已切换到其他引擎");
    load();
    return;
  }
  if (!engine) return;                       // 还没加载，交给 load()
  if (target === activeVariant) return;      // 已经是目标引擎
  if (active && (active.persistentRapfi || activeVariant === "multi")) cancelRapfiSearch(active);
  if (rapfiWebIdleTimer !== null) return;
  // KataGo 系（本机旗舰 / 云引擎）→ 其它：停掉旧引擎。本机进程是单例，不停会与
  // rapfi 抢内存；云连接不停会一直占着服务端席位。
  if (isKataFamily()) { try { engine.sendCommand("quit"); } catch (_error) { /* 已退出 */ } void 0; }
  if (activeVariant === "ikatago") closeIkatagoConnection("已切换到其他引擎");
  if (!isKataFamily() && activeVariant !== "native") rapfiPendingStartAcks = 0;
  engine = null;
  loading = false;
  load();
}

self.onmessage = (event) => {
  const message = event.data || {};
  // ---- 原生引擎的回灌（主线程转发进程输出）----
  if (message.type === "native-ready") { resolveNativeReady(message); return; }
  if (message.type === "native-start-failed") { rejectNativeReady(message.reason, message.loadId); return; }
  if (message.type === "engine-loading") { post(message); return; }
  if (message.type === "native-stdout") {
    // Both native bridges can be attached to a worker while the previous
    // engine stays warm. Never feed that engine's late lines to this search.
    if (activeVariant !== "native") return;
    const block = message.line;
    if (typeof block === "string" && block.includes("\n")) {
      for (const line of block.split("\n")) parseOutput(line);
    } else parseOutput(block);
    return;
  }
  if (message.type === "native-exit") {
    if ((message.requestId !== undefined || message.attempt !== undefined) && !matchesActiveCommand(message)) return;
    // 每个桥都会收到单例进程的退出事件；旧 Rapfi 的收尾不能取消当前
    // KataGo 的加载/搜索，也不能被上层误判成新引擎切换失败。
    // 切换过程中 activeVariant 仍可能暂时保留旧的 native 值；若 KataGo 已
    // 进入启动等待，旧 Rapfi 的退出事件不能打断这条新的启动链。
    if (pendingKata && !pendingNative) return;
    if (activeVariant !== "native" && !pendingNative) return;
    nativeReady = false;
    const hadEngine = engine !== null;
    if (activeVariant === "native") engine = null;
    if (message.intentional) return;         // 计划内停止（切引擎时 App 调 stop）：静默
    if (pendingNative) {
      rejectNativeReady(`原生引擎进程在启动时退出（code ${message.code}）`);
      return;
    }
    if (active) { clearRequestTimers(active); active.finished = true; active = null; }
    // 只有真的带着活引擎在跑时崩溃才算事故；否则（启动失败后的余波）报了也只是噪音
    if (hadEngine || pendingNative) post({ type: "error", message: message.reason || `原生引擎进程已退出（code ${message.code}）` });
    drain();
    return;
  }
  if (message.type === "native-stopped") {
    // 计划内停 Rapfi 进程（App 切引擎互斥）：清失效实例，不发错误
    if (pendingKata && !pendingNative) return;
    if (activeVariant !== "native" && !pendingNative) return;
    nativeReady = false;
    if (pendingNative) {
      loadToken += 1;
      clearLoadTimer();
      loading = false;
      rejectNativeReady("原生引擎已按切换指令停止");
    }
    if (activeVariant === "native") engine = null;
    return;
  }
  // ---- KataGo 旗舰引擎的回灌（主线程转发进程输出；类型独立不与 native 串线）----
  if (message.type === "kata-start-policy") {
    const pending = pendingKata;
    if (!pending || message.loadId !== pending.loadId) return;
    const timeoutMs = Number(message.timeoutMs);
    if (!Number.isFinite(timeoutMs) || timeoutMs < KATA_START_TIMEOUT_MS || timeoutMs > 660000) return;
    clearTimeout(pending.timer);
    pending.timer = setTimeout(pending.onTimeout, Math.max(0, timeoutMs - (performance.now() - pending.startedAt)));
    if (message.maxAttempts === 1) kataMaxStartAttempts = 1;
    return;
  }
  if (message.type === "kata-ready") { resolveKataReady(message); return; }
  if (message.type === "kata-start-failed") { rejectKataReady(message.reason, message.loadId); return; }
  if (message.type === "kata-start-deferred") {
    // 进程正被另一个 worker 的启动链持有（单例）：**不是失败**，别计入失败次数、
    // 别宣告失败。等持有者标定完，gate 放行时本 worker 会拿到现成的开销值就绪。
    post({ type: "log", message: "旗舰引擎正由另一处启动，稍候复用其就绪结果" });
    return;
  }
  if (message.type === "kata-phase") { postKataLoadingPhase(message.phase); return; }
  if (message.type === "kata-stdout") {
    // iKataGo receives only its own WebSocket stream, even though it uses GTP too.
    if (activeVariant === "kata") parseKataOutput(message.line);
    return;
  }
  if (message.type === "kata-stopped") {
    if (!pendingKata && (activeVariant === "ikatago" || pendingIkatago)) return;
    // 计划内停旗舰进程（设置变更重启 / 切回 Rapfi）：清失效实例 + 重置失败记忆
    // （设置重启与显式切换一样算「用户动作」，给旗舰全新机会）。
    // kataStopIntended：在下一个显式 kata 请求到来前，禁止任何旧请求把它复活
    // （真机实测的幽灵进程问题，见变量声明处的注释）。
    kataStopIntended = true;
    kataReady = false;
    kataLiveKey = null;
    clearKataSilence();
    clearKataSlowHint();
    kataSetupAcks = 0;
    if (kataCalib) finishKataCalib(true);
    if (isKataFamily()) engine = null;
    kataAttempts = 0;
    kataBlocked = false;
    /* 启动链还在飞（等 GTP ready / kata-ready）时立刻收掉：进程已经被应用停了，
       再等 90 秒启动超时毫无意义，而且那次迟到的 reject 会把 kataAttempts 加上去
       （虽然不致命，但会让「起不来」的计数虚增）。reject 会走 load 链的 catch，
       向 App 报一条请求级错误——App 侧对已取消/已切走的代守卫后自然忽略。 */
    if (pendingKata) rejectKataReady("旗舰引擎已按切换指令停止");
    return;
  }
  if (message.type === "kata-resume-rejected") {
    if (activeVariant === "kata" && matchesActiveCommand(message) && active.kataResumeAck) {
      kataLiveKey = null;
      runKata(active);
    }
    return;
  }
  if (message.type === "kata-write-failed") {
    if (activeVariant !== "kata" || !matchesActiveCommand(message)) return;
    // GTP 命令写入失败（Java 侧「引擎未运行」）。**不等于进程死了**，也不该按
    // 死亡处理——旧实现把它当 kata-exit，于是：清 engine → 重新 spawn → 重发
    // 整串 setup 命令，最坏 47.9 秒没有输出（真机 09-28 实锤）。
    //
    // 这里只做「原地重连」：把当前轮标记为需要重摆（下一次 drain 会重新走
    // 全量同步），并请求主线程**重新确认/拉起进程**——start() 对活进程是早退
    // 复用（spawned=false），所以进程还活着时这条链是零成本的；真死了才会 spawn。
    kataReady = false;
    kataLiveKey = null;
    clearKataSilence();
    kataSetupAcks = 0;
    if (isKataFamily()) engine = null;
    const req = active;
    active = null;
    if (req) {
      if (kataStopIntended) {
        /* 应用是**主动**停的旗舰（切走 rapfi / 设置重启）：不重连、不复活进程——
           旧实现对「活进程早退复用」的假设在这里恰好反过来：进程是被我们杀的，
           重连只会把 katago 重新拉起来常驻（真机实测的幽灵进程）。
           但必须**回执**这条被放弃的请求：对局/分析的错误处理会据此重试（重试带
           显式 kata 请求，会解除搁置标记重新拉起引擎）；静默丢弃会让调用方永远
           等不到结果。requestId/generation 沿用原值，App 侧对已取消的代本就丢弃。 */
        req.finished = true;
        clearRequestTimers(req);
        post({ type: "error", requestId: req.requestId, generation: req.generation, message: "旗舰引擎已按切换指令停止" });
      } else {
        req.kataWriteRetries = (req.kataWriteRetries || 0) + 1;
        if (req.kataWriteRetries > 1) {
          req.finished = true;
          clearRequestTimers(req);
          post({ type: "error", requestId: req.requestId, generation: req.generation,
            message: "KataGo 命令连续写入失败，已停止本轮重连：" + (message.reason || "引擎未响应") });
          return;
        }
        // 本轮已发出的命令没被引擎收到，直接回池重发（保持原 requestId/generation，
        // App 侧的 generation 守卫仍然有效，不会把结果投给错误的局面）。
        req.finished = false;
        clearRequestTimers(req);
        waiting.unshift(req);
      }
    }
    // 请主线程走一次启动链——**但主动停过就不请**：桥收到 kata-start 会
    // 直接 spawn（进程是我们刚杀的），这就是幽灵进程的另一条复活路径。
    // ⚠ 2026-11-01 修正：必须走 `load()` 而不是裸发 kata-start。裸消息会让桥起
    // 进程并回 kata-ready，但 worker 侧只有 resolveKataReady 一个处理点，而
    // pendingKata 只在 loadVariant 里创建——没走 load() 时它是 null，ready 被
    // 早退丢弃 ⇒ engine 永远不会被赋值，上面 unshift 回池的请求已清光定时器、
    // 又无看门狗 ⇒ **永久卡死**（探针实测：回喂 kata-ready 后 0 条新命令）。
    // load() 会建 pendingKata、经 finishLoad → drain 复跑回池请求，语义完整。
    if (!kataStopIntended) load();
    drain();
    return;
  }
  if (message.type === "kata-exit") {
    if (activeVariant !== "kata" && !pendingKata) return;
    kataReady = false;
    kataLiveKey = null;
    clearKataSilence();
    kataSetupAcks = 0;
    if (kataCalib) finishKataCalib(true);    // 标定中进程死了：立刻收尾，别干等 15s
    const hadEngine = engine !== null;
    if (isKataFamily()) engine = null;
    if (message.intentional) return;         // 计划内退出（quit/stop）：静默
    if (pendingKata) {
      // 启动阶段就崩了：立刻走失败链，比干等完整启动超时快
      rejectKataReady(message.reason || `KataGo 进程在启动时退出（code ${message.code}）`);
      return;
    }
    if (active) { clearRequestTimers(active); active.finished = true; active = null; }
    if (hadEngine) post({ type: "error", message: message.reason || `KataGo 引擎进程已退出（code ${message.code}）` });
    drain();
    return;
  }
  if (message.type === "stop") {
    const matches = (request) => (!message.requestId || message.requestId === request.requestId)
      && (message.generation === undefined || message.generation === request.generation);
    // Cancellation applies before run() too: loading and opening-book waits
    // must not resurrect work after the app has gone into the background.
    if (message.toResult !== true) {
      const cancelQueued = (request) => {
        request.finished = true;
        clearRequestTimers(request);
        post({ type: "stopped", requestId: request.requestId, generation: request.generation });
      };
      for (let i = waiting.length - 1; i >= 0; i -= 1) {
        if (matches(waiting[i])) cancelQueued(waiting.splice(i, 1)[0]);
      }
      for (const request of pendingBookRequests) {
        if (matches(request)) { pendingBookRequests.delete(request); cancelQueued(request); }
      }
    }
    // A warmed idle worker shares its native process with other workers.
    // It owns no search to stop, even when it retains an engine instance.
    if (!active || !matches(active)) return;
    if ((active.persistentRapfi || activeVariant === "multi") && message.toResult !== true) {
      cancelRapfiSearch(active);
      drain();
      return;
    }
    if (engine) engine.sendCommand(isKataFamily() ? "stop" : "YXSTOP");
    if (active) {
      const request = active;
      // 用户强制停止 → 落当前最强点（T29）。旗舰的**不限时**轮也要走这条路：
      // 引擎收到 GTP stop 后会收尾搜索并打出 `play X`（它必须落一手），若在这里
      // 立刻把 active 置空，那一行会被 `!active` 丢掉、App 永远等不到落点——
      // 「不限时思考 → 点停止 → 棋局卡住」。所以保留 active 等引擎的收尾行，
      // 宽限到期仍无声才用进度快照兜底（和 deadline 兜底同一通路）。
      // 旗舰要等引擎真正收尾（搜索线程停 + 打印），宽限给足 2s；Rapfi 维持 500ms。
      if (message.toResult === true && (activeVariant === "native" || isKataFamily() || !request.unlimited)) {
        request.stopRequested = true;
        clearRequestTimers(request);
        request.finishTimer = setTimeout(() => {
          if (!active || active !== request || request.finished) return;
          finish(request, request.bestMove || fallbackBestMove(request), request.stats);
        }, isKataFamily() ? 2000 : 500);
        return;
      }
      request.finished = true;
      clearRequestTimers(request);
      active = null;
      // GTP stop 打断搜索。两种命令的收尾不同（见 runKata 的注释）：
      //  · 落子型（kata-genmove_analyze）：stopAndWait 后仍会执行 playChosenMove，
      //    既吐一条旧收尾行、又在引擎盘上真的落子——窗口欠 1 条尾巴 + 基准标脏；
      //  · 持续分析（kata-analyze）：只停止搜索，没有收尾行、不落子。
      if (isKataFamily()) {
        clearKataSilence();
        if (!request.continuous) kataSetupAcks = Math.max(kataSetupAcks, 1);
      }
      post({ type: "stopped", requestId: request.requestId, generation: request.generation });
      drain();
    }
    return;
  }
  // 后台预热：应用在空闲时提前把引擎加载好（40MB 强力包冷加载在手机上
  // 10-30s，现场等会看起来像卡死——用户 09-10）。只加载不分析；首个
  // analyze 到来时引擎已就绪，直接 drain。
  if (message.type === "warmup") {
    if (!engine && !loading) {
      if (message.native === true) nativeAllowed = true;
      if (message.engine === "kata") { kataAllowed = true; kataStopIntended = false; }   // 显式请求：解除「主动停」的搁置
      pinIkatago(message);
      if (message.multi === false) engineMultiAllowed = false;
      else if (message.multi === true) engineMultiAllowed = true;
      if (ENGINE_PREFERENCES.has(message.engine)) enginePreference = message.engine;
      if (typeof message.dataUrl === "string" && message.dataUrl) dataUrlOverride = message.dataUrl;
      load();
    }
    return;
  }
  if (message.type !== "analyze") return;
  diag(`analyze in: engine=${message.engine} active=${active !== null} activeVariant=${activeVariant} loading=${loading}`);
  // The first analyze pins the engine preference and optional data package
  // location for this worker's lifetime; later requests reuse the engine.
  // 顺序不变式（全盘体检 P1-1）：钉死必须发生在 book 分支之前——book 首包未加载完
  // 走异步让路分支时会提前 return，若那时才钉死，miss 后 load() 会按未钉死状态起
  // fallback 变体且常驻 worker 整局锁死在轻量引擎（用户选强力却静默降档）。
  if (!engine && !loading) {
    if (message.native === true) nativeAllowed = true;
    if (message.engine === "kata") { kataAllowed = true; kataStopIntended = false; }   // 显式请求：解除「主动停」的搁置
    pinIkatago(message);
    if (typeof message.multi === "boolean") engineMultiAllowed = message.multi;
    if (ENGINE_PREFERENCES.has(message.engine)) enginePreference = message.engine;
    if (typeof message.dataUrl === "string" && message.dataUrl) dataUrlOverride = message.dataUrl;
  } else if (ENGINE_PREFERENCES.has(message.engine)) {
    // 引擎已在运行时也要接受档位变化（否则常驻 worker 永远停在旧引擎上）
    if (message.engine === "kata") { kataAllowed = true; kataStopIntended = false; }   // 显式请求：解除「主动停」的搁置
    pinIkatago(message);
    if (message.native === true) nativeAllowed = true;
    if (message.engine !== enginePreference) {
      // 显式切换引擎（含切回旗舰）：清掉放弃期标记与失败计数，给全新机会
      enginePreference = message.engine;
      kataAttempts = 0;
      kataBlocked = false;
      ensureVariantMatchesPreference();
    } else if (chooseVariant(enginePreference) !== activeVariant) {
      // 偏好没变但引擎不对：放弃期被解除（kata-stopped / 显式切换清了标记）后
      // 再请求旗舰，就靠这里把 native 换回 kata。放弃期本身是稳定态
      // （chooseVariant 此时返回 native === activeVariant），不会误触发。
      ensureVariantMatchesPreference();
    }
  }
  // Opening book first (engine-layer, see above): on a hit answer instantly
  // without loading or searching. On a miss (or missing book file) fall
  // through to the normal engine path.
  if (message.book === true) {
    const bookRequest = { ...message, size: message.size || 15 };
    const bookKind = bookKindFor(bookRequest);
    if (bookData[bookKind]) {
      if (bookAnswer(bookRequest)) return;
    } else {
      // 首包 fetch 不得阻塞请求链（T29）：慢网络下最多让路 3s，之后引擎照常
      // 应答（书从下一手自然生效）。旧实现 1.5s 对 dev-server 冷启动/慢 IO 太
      // 紧——白2/黑3 开局摆子偶发 miss 回落引擎摆簿外线，整局打点簿失效且
      // 门禁 S3c 偶发假挂（2026-09-10 实测交替 hit/miss）。本地资源 fetch 恒
      // <1s，3s 只在真正异常时兜底。
      pendingBookRequests.add(bookRequest);
      ensureBook(bookKind).then(() => {
        pendingBookRequests.delete(bookRequest);
        if (bookRequest.finished) return;
        if (bookAnswer(bookRequest)) return;
        waiting.push(bookRequest);
        load();
        drain();
      });
      return;
    }
  }
  // **换手零延迟（对标「五子棋分析」App）**：GTP 引擎收到任何新输入行都会立刻
  // stopAndWait 当前分析（gtp.cpp: "Upon any input line at all, stop any analysis"）。
  // 旧流程 stop → 等 500ms 宽限 finish → 回 result → App 再发新请求，一来一回
  // 白等近 1 秒；现在直接让新请求上路，引擎自己打断旧搜索，旧轮由 onmessage 的
  // 中断分支收尾（finished + 落缓存），不再挡路。
  // **native rapfi 也能立即打断**（2026-10-01「升级后不流畅」的一半根因）：旧实现
  // 只有 kata 走打断分支，rapfi 的新请求要等旧轮 2 秒预算自然跑完才上路——落子后
  // 新局面的分析最多迟 2 秒才起步。native rapfi 每轮都全量重发 YXBOARD（引擎盘面
  // 不受打断影响），先发 YXSTOP 中止旧搜索，桥接层等它退出后写入新局面。
  // pthread 的下一轮由 ABOUT 应答放行；同步 WASM 到达时间上限才处理新局面。
  const superseded = active && !active.finished && (isKataFamily() || activeVariant === "native");
  if (active && (active.persistentRapfi || activeVariant === "multi")) {
    cancelRapfiSearch(active);
  } else if (superseded) {
    const old = active;
    old.finished = true;                     // 不再接受它的任何收尾
    clearRequestTimers(old);
    active = null;
    clearKataSilence();
    // native rapfi：主动发 YXSTOP 中止旧搜索——引擎对「排队中的新命令」处理时机
    // 取决于它自己的输入轮询，靠新命令被动打断可能仍要等旧搜索跑完；显式 stop
    // 才能保证新轮马上开搜。旧搜索随后的收尾输出由轮次守卫丢弃。
    if (!isKataFamily()) send(stopCommand(), old);
    // 旧轮立刻回 stopped（App 侧换手已在进行，不需要它的 result）
    post({ type: "stopped", requestId: old.requestId, generation: old.generation });
  }
  waiting.push({ ...message, size: message.size || 15 });
  load();
  drain();
};
