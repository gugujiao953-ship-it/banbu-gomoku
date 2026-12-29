# 半步五子棋

打谱、做题、约战，用 AI 复盘每一手。

**[网页版](https://gugujiao953-ship-it.github.io/banbu-gomoku/app/) · [下载 Android / Windows](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/latest)** · [English](./README.en.md)

## 分析与打谱

**黑棋第 9 手，你会选 F10 还是 I9？** 看看 Rapfi 的选点，试着在同一份谱里摆出两种下法。

![第 8 手白棋落在 H9。Rapfi 列出 I9 等候选点，注释和变化树同时保留实战 F10 与另一手 I9。](./marketing/screenshots/v1.2.3/analysis.webp)

**自己试第 9 手**　复制这一行，到「首页 → 导入 → 坐标代码」粘贴，选 15 路，点「生成棋谱」。

```text
H8 I8 G7 H7 G6 I6 J8 H9
```

白棋刚走完 **H9**。棋盘下方的规则选「无禁」，打开「分析 → 选点」。比较实战 **F10** 和本次 Rapfi 推荐的 **I9**，回到第 8 手就能另走一条变化。

[带分支和注释的完整棋谱（SGF）](https://github.com/gugujiao953-ship-it/banbu-gomoku/raw/refs/heads/main/marketing/screenshots/v1.2.3/midgame.sgf) 可从「导入 → 棋谱文件」打开。如果浏览器显示文本，长按或右键链接，另存为 `midgame.sgf`。

## 应用一览

[1.2.3 版](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/tag/v1.2.3) 界面演示，点图可放大。

- [分析打谱](#分析与打谱) · [复盘](#复盘与重练) · [做题](#入门与做题) · [专项训练](#连续冲四与棋题生成)
- [本地对弈](#本地对弈) · [在线对弈](#在线对弈与好友房) · [棋谱库](#棋谱库与图片识谱) · [读谱分享](#读谱与分享)
- [Windows](#windows-桌面版) · [更多玩法与工具](#更多玩法与工具) · [文件兼容](#文件兼容) · [下载与在线使用](#下载与在线使用)

### 复盘与重练

在复盘「总览」里直接点第 9 手，切换「实战 F10」和「建议 I9」。先猜白棋会怎么防，再拖动变化进度条，看后面几手怎样接上。想自己找答案，就点「重练」。

图中的百分比是引擎在这次计算中的估计。换引擎或增加思考时间，候选点和数值都可能变化。

![复盘总览列出问题手。打开第 9 手，在实战 F10 和建议 I9 之间切换，沿推荐变化逐手查看。](./marketing/screenshots/v1.2.3/review.webp)

### 入门与做题

第一次学五子棋，可以从「五子棋入门」的活四开始。在棋盘上点出两处能直接成五的位置。想自己算棋，打开「棋谱库 → 题库」，从 17 套内置题库中选「三手胜1-入门题」，试一道黑先题。

对方会接着应手。走错可以悔棋，也可以重来，题目的初始局面会保留。下次从首页的「做题」卡片继续，或回错题里再练。

![入门教程演示活四的两个成五点，题库列出三手胜等题集，做题时玩家与陪练轮流落子。](./marketing/screenshots/v1.2.3/practice.webp)

### 连续冲四与棋题生成

想练连续冲四（VCF），可以在「对弈 → 本地」开始限时挑战。每一步都要迫使对手防守，直到连成五子。结束后能按胜局、错题筛选记录，再做一遍。

想集中练某一类棋形，就去「对弈 → 工具 → 棋题生成器」。选题型、先手和手数，生成后先自己试，再看答案演示。满意的一批可以保存到题库。

![限时 VCF 挑战、棋题生成器的题型和手数设置，以及一题已通过验证的黑先 VCF 例题。](./marketing/screenshots/v1.2.3/training.webp)

### 本地对弈

在「对弈 → 本地 → 人机对战」选执黑或执白，调好对手强度、规则和用时。想专练某种开局，可以把自由开局换成五手两打，也能从自定义局面开始。

打完先回放，找到自己犹豫的那一步，再进复盘比较其他下法。本地人机无需在线匹配，网页版首次加载引擎资源需要联网。

![本地训练入口、人机对战的执色与规则设置、终局棋盘和回放、复盘入口。](./marketing/screenshots/v1.2.3/local.webp)

### 在线对弈与好友房

在「对弈 → 在线」选无禁或有禁匹配。想和朋友练指定开局，就从首页进入「房间对战」，设好规则、执色和用时，发邀请链接或房间码。好友局不计等级分。

对局里可以聊天、提和、申请悔棋，结束后可以再战。想先看看别人怎么下，大厅也有观战、在线周赛和比赛入口。

![在线大厅的无禁和有禁匹配、好友房双方棋钟与聊天栏、对手提和时的同意和拒绝按钮。](./marketing/screenshots/v1.2.3/online.webp)

*配图为两个演示账号在本地测试房间中的对局。*

### 棋谱库与图片识谱

收到棋友发的棋谱，可以从文件、坐标或图片导入。棋谱库里能按名称搜索，也能按文件夹整理开局、比赛和自己的研究谱。大型 LIB 可以沿当前局面逐层读分支。

只有截图也能导入。识别后先核对网格、黑白子和手数，错了直接修正。手数不全时可以只保留盘面。多张图可在「批量识谱」里逐张检查，导出单个 SGF 或打包成 ZIP。

![棋谱库的文件夹和最近打开列表、截图识别后的黑白子校对、两张图片批量识谱并生成 SGF。](./marketing/screenshots/v1.2.3/records.webp)

### 读谱与分享

从首页回到上次的进度，切到「读谱」沿着已有变化走。再试试开头那份示例谱，沿 **F10 → J11** 走到第 10 手，黑棋下一手有 **E10、I10、G9** 三条路可选。

发给棋友一起拆棋，用整谱 SGF 留住分支和注释。只想让大家看一遍过程，就选「导出 → 动图」，调整每手停留时间和手数显示，把主线存为 GIF。

![首页继续上次的棋谱，读谱时选择下一手分支，导出设置中选择棋局动图、每手时长和手数显示。](./marketing/screenshots/v1.2.3/share.webp)

<p align="center">
  <img src="./marketing/screenshots/v1.2.3/replay.gif" alt="《中盘三种走法》主线的 16 手回放，黑棋从 H8 开始，白棋最后落在 F6。" width="360">
</p>

<p align="center">半步直接导出的 16 手回放 · <a href="https://github.com/gugujiao953-ship-it/banbu-gomoku/raw/refs/heads/main/marketing/screenshots/v1.2.3/midgame.sgf">打开带分支和注释的 SGF</a></p>

### Windows 桌面版

把示例谱也导入电脑。棋盘留在中间，右侧切换分支、注释和编辑面板。搬子、插入、互换、旋转镜像、查找都能从「编辑」进入，整理完再导出 SGF，带回手机继续看。

![Windows 桌面版将棋盘放在中央，顶部有菜单，右侧展开编辑面板，可直接改动当前棋谱。](./marketing/screenshots/v1.2.3/desktop.webp)

## 更多玩法与工具

### 开局挑战与变体

在漱星阁挑战里，先记住开局，再按要求打点。换换思路还有 Caro、障碍、三色、Pente 吃子、Connect6 六子棋和五连消六种变体。技能五子棋则把连五变成关卡里的攻击，棋子消去后还要重新布局。

![漱星阁的花缔开局记忆练习、六种变体列表和技能五子棋关卡。](./marketing/screenshots/v1.2.3/modes.webp)

### 比赛编排与计时

线下办一场八人交流赛，可以在「对弈 → 工具 → 比赛编排」录入选手、生成每轮对阵、登记胜负并查看排名。两个人面对面下棋，把手机放在桌边，打开「比赛计时器」，轮流按各自一侧的棋钟。

![工具页、八人交流赛的第一轮四组对阵示例、面向棋盘两侧的五分钟双人棋钟。](./marketing/screenshots/v1.2.3/tools.webp)

### 外观与快捷中心

点棋盘左上角就能换主题、棋盘和棋子。在「外观工坊」里，可以用自己的图片当底纹，调网格、星位、棋子颜色和高光，摆上黑白子检查对比度。

随机预览、撤销、重做、改名和切换免费。新建或覆盖一个工坊方案每次消耗 **500 棋魂**。

![深色主题下的快捷中心、青瓷色棋盘的网格与配色预览、红金棋子的高光和材质设置。](./marketing/screenshots/v1.2.3/style.webp)

## 下载与在线使用

| 平台 | 从哪里开始 | 使用提示 |
| --- | --- | --- |
| 手机浏览器 / iOS / 电脑 | [网页版](https://gugujiao953-ship-it.github.io/banbu-gomoku/app/) · [国内站](https://banbuwzq.site/wzq/) | 直接打开即可。iPhone、iPad 可在 Safari 里添加到主屏幕。 |
| Android | [最新版](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/latest) | 在 Assets 中选择以 `android-release.apk` 结尾的安装包。 |
| Windows | [最新版](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/latest) | 下载 `desktop-slim-webview2.7z`，完整解压后启动。轻量版需要 WebView2 运行时。 |

下载较慢时可到[项目主页查看备用下载和提取码](https://gugujiao953-ship-it.github.io/banbu-gomoku/#download)。每个安装包都有同名的 `.sha256` 校验文件。应用内可从「设置 → 关于」查看更新记录。

[回到图文介绍](#应用一览) · [查看版本记录](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases) · [反馈问题](https://github.com/gugujiao953-ship-it/banbu-gomoku/issues/new/choose) · [讨论用法](https://github.com/gugujiao953-ship-it/banbu-gomoku/discussions)

[![MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE) [![最新版本](https://img.shields.io/github/v/release/gugujiao953-ship-it/banbu-gomoku)](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/latest) [![Quality Gate](https://github.com/gugujiao953-ship-it/banbu-gomoku/actions/workflows/quality.yml/badge.svg)](https://github.com/gugujiao953-ship-it/banbu-gomoku/actions/workflows/quality.yml)

## 功能特性

<details>
<summary><b>打谱、读谱与棋谱管理</b> · 棋盘、变化树、标注、查找和备份</summary>

- 默认 15 路，支持 5–30 路方形棋盘。可开关手数与坐标、旋转 90° 或左右镜像。点已有棋子跳到对应手数，外接键盘可用左右方向键前后走。
- 同一局面可保存多条变化，支持设为主线、删除后续变化、回到分叉点另走一步。改着时可换落点并保留后续变化。
- 在节点写注释、给着法加评价，或标出数字、文字、圆圈、三角和叉号。候选点 A–E 可通过 SGF 的 `LB` 标记交换。
- 在谱内按坐标、手数、注释、局面文字和着法评价查找。在棋谱库中按谱名、棋手和赛事检索，可编辑规则、日期等信息。
- 可查看最近打开、导入记录与草稿。换设备前可导出本地备份，恢复前会校验文件。使用外部大型棋谱时，请同时保留原文件。

</details>

<details>
<summary><b>训练与对弈</b> · 进度、题库、开局规则和挑战</summary>

- 打谱、读谱和做题从棋盘底栏切换。做题时题面和尝试记录分开保存，悔棋可退回一轮，重来只还原本题。
- 按题集、题号、先手与完成状态筛选，保存进度和导入的题集。支持开宝兼容的二维 JSON 题库、星级、空占位、坐标和黑白尾码。
- 内置题库包括三手胜、天狗道场、实战 VCF 等，还可以练每日一题、开局打点和限时挑战。
- 人机对战可选无禁或有禁。自由开局、三手交换、五手两打、山口、塔十、Swap2 等规则按玩法提供。连珠研究时可查看长连、四四、三三等禁手提示。
- 在线匹配、好友约战、观战和比赛需要网络。好友房可用链接或房间码邀请，双方在对局中可以关闭聊天。

</details>

<details>
<summary><b>AI 分析</b> · 引擎、建议着法和适用范围</summary>

- Rapfi 可在设备上分析候选落点、胜率和后续变化。切回研究过的局面可以继续计算。各平台可用引擎、模型和支持路数以设置页为准。
- Android 版还可使用 KataGo，支持通过分享导入智子 B24 模型包。使用可选的 iKataGo 远程分析需自行设置服务，局面会发送到所选服务器。
- 摆盘与引擎计算支持的路数不同。遇到超出当前引擎范围的棋盘，可按提示切换引擎或继续手动研究。
- VCF 搜索用于找连续冲四的胜法。局面分析还会按成五、活四、冲四、活三和防守点给出候选，不能把候选排序当成必胜证明。

</details>

<details>
<summary><b>外观与设备</b> · 主题、声音、横屏与离线使用</summary>

- 可跟随系统或手动选择浅色、深色外观。主题、棋盘和棋子可分别搭配，落子音量、静音与动效也能调整。
- 手机支持全屏和悬浮快捷入口。平板横屏可以左侧走棋、右侧看分支和注释。
- 支持安装网页应用（PWA）。首次加载和缓存资源需要联网，已缓存的本地功能可离线使用。

</details>

## 文件兼容

| 想做什么 | 推荐格式 | 使用提示 |
| --- | --- | --- |
| 与棋友交换棋谱 | `.sgf` | 导出前选整份棋谱、当前变化或当前局面。希望带上其他分支和注释时选整谱。 |
| 保留半步中的编辑信息 | `.renju` / JSON | 保留变化、标注颜色和棋谱信息。整库迁移请用备份与恢复。 |
| 阅读或交换 RenLib 变化库 | `.lib` | 大谱可按当前分支读取。导出要求整谱、15 路，文字受 GBK 编码限制。 |
| 查阅局面库 | `.db` / `.dp` | 支持可识别的数据库格式。不同工具的私有变体可能不兼容，原样保存数据库时不包含后加的修改。 |
| 只交换落子顺序 | `.pos` / `.psq` / 纯坐标 | 如 `H8 I8 H9`。仅保存主线的格式会丢失变化和注释。 |
| 发到群里讨论 | 图片 / GIF | 静态图片可展示局面，GIF 回放主线。希望对方能继续摆棋时请一并发送棋谱文件。 |

<details>
<summary>更多导入格式与限制</summary>

- SGF FF[4] 支持 UTF-8 / UTF-16、设置局面（`AB`、`AW`、`AE`、`PL`）、过手、多顶层棋谱集合、节点名、注释、常用标记和着法评价。棋盘大小须在支持范围内。
- 支持 `.fgf`，以及使用 SGF 语法的 `.ren`、`.renjs`、`.wzq`。`.txt` 按 `h8i8h9` 或 `H8 I8 H9` 这类坐标序列处理。
- JSON 棋谱和题库使用各自的导入入口。含 `moves` 的落子列表若使用数字坐标，需声明 `coordinateBase`。
- 大型 LIB、DP、DB 的可打开规模取决于文件结构、运行平台和可用内存。跨软件导出前先保存原文件，再复查分支、注释和预置子。

</details>

## 本地开发

上方配图来自已发布的 1.2.3。公开仓库的源码快照与发行版可能存在差异，体验完整功能请使用[正式发行版](https://github.com/gugujiao953-ship-it/banbu-gomoku/releases/latest)。

```powershell
npm install
npm run dev          # 开发服务器
npm test             # 全量单测
npm run build        # 生产构建（AI 资产准备 → 类型检查 → 构建 → 体积检查）
```

Android（`android/` 是 Capacitor 原生工程，需要 JDK 21 与 Android SDK。发布脚本优先使用项目内工具链，不依赖全局 `JAVA_HOME`）：

```powershell
npm run android:sync
npm run android:open

cd android
.\gradlew.bat assembleDebug     # debug APK
cd ..
npm run android:release         # 签名 release APK（自动构建 Web、同步 Capacitor、校验元数据）
```

发布流程说明见 [docs/Android发布流程.md](./docs/Android发布流程.md)。引擎与模型资产由构建脚本准备。

视觉回归门禁（Playwright 在 360×800 和 412×915 触控视口下实际落子，验证坐标、改着、变化、候选点、局面评价、查找、批量导入、重复去重、页面宽度与棋谱库，生成 `artifacts/` 截图）：

```powershell
node .\qa\mobile-visual.mjs
```

## 仓库结构

```
src/         应用源码（React + TypeScript）
public/      网页版静态资源（含识谱模型与 ORT 运行时）
android/     Capacitor 原生工程（原生引擎插件、随包权重）
scripts/     构建、打包与发布工具
qa/          浏览器回归门禁（见 qa/README.md）
docs/        中文文档（竞品拆解等调研笔记在 docs/reference/）
models/      AI 模型与变体索引（见 models/README.md）
marketing/   落地页源、应用截图与当前版本宣传素材
```

## 文档

| 文档 | 内容 |
| --- | --- |
| [RELEASE_NOTES.md](./RELEASE_NOTES.md) | 逐版本开发日志与实测细节 |
| [docs/项目全景说明.md](./docs/项目全景说明.md) | 项目全景与资产地图 |
| [docs/Android发布流程.md](./docs/Android发布流程.md) | 打包与发布 SOP |
| [docs/adr/](./docs/adr) | 关键技术决策记录 |
| [docs/reference/](./docs/reference) | 桌面参考软件与开宝题库的拆解笔记 |
| [docs/iOS-网页版说明.md](./docs/iOS-网页版说明.md) | iOS 上使用网页版（PWA）的说明 |

## 反馈与参与

- **有问题、想加功能**：直接[提一个 issue](https://github.com/gugujiao953-ship-it/banbu-gomoku/issues/new/choose)。仓库里带了反馈模板。把「设置 → 关于 → 兼容性自检」的输出一起贴上，定位会快很多。
- **随便聊聊**：欢迎到 [Discussions](https://github.com/gugujiao953-ship-it/banbu-gomoku/discussions) 发帖。

> 这是一个 Vibecoding 的产物，也是一款永久免费、开放源代码的软件。希望它能让手机打谱和做题更方便。如果你也做五子棋工具，欢迎互相借鉴。

## 简单致谢

- 打谱功能参考爱五子棋打谱软件与 RenLib / SGF 生态。
- 做题交互和题集格式参考开宝五子棋。
- AI 搜索思路参考 SlowRenju 等公开项目。

感谢这些前辈软件、开发者和开源社区。

本项目**原创内容**——源代码、题库与棋谱数据、主题与视觉资产、文档教程、「半步五子棋」品牌与文案——统一以 [MIT License](./LICENSE) 开放，可自由使用、修改与再分发，保留版权声明即可。
具体覆盖范围见 [LICENSE-SCOPE.md](./LICENSE-SCOPE.md)。
第三方组件（Rapfi 引擎 GPL-3.0、KataGo 与 ONNX Runtime 等）权利归各自权利人，详见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。
