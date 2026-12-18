(function(){System.register([`./i18n-legacy-DtVbNrAE.js`],function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,ee,E,D,O,k,A,j,te,ne,re,ie,ae,M,oe,N,se,P,ce,le,ue,de,fe,pe,me,he,ge,_e,F,I,L,R,z,ve,ye,be,B,xe,Se,V,Ce,we,Te,H,U,W,G,Ee,K,De,Oe,ke,Ae,je,q,J,Y,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,X,ut,dt,ft,pt,mt,ht,gt,Z,_t,vt,yt,bt,xt,Q,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut;function Wt(e){let t=a.map(t=>e[t].slice(1).toLowerCase()).join(``),n=s.map(t=>e[t].toString(36).padStart(2,`0`)).join(``),r=e.pattern===5&&e.picture,o=r?`-`+r.key+[r.zoom,r.x,r.y].map(e=>e.toString(36).padStart(2,`0`)).join(``):``;return`${i}${t}${n}${o}`;}function Gt(e){let t=16+a.length*6+s.length*2;if(typeof e!=`string`||!e.startsWith(`custom-board-v1-`)||e.length!==t&&e.length!==t+23)return null;let n={},r=16;for(let t of a){let i=e.slice(r,r+6);if(r+=6,!/^[0-9a-f]{6}$/.test(i))return null;n[t]=`#`+i;}for(let t of s){let i=e.slice(r,r+2);if(r+=2,!/^[0-9a-z]{2}$/.test(i))return null;let a=parseInt(i,36),[s,c]=o[t];if(a<s||a>c)return null;n[t]=a;}if(n.pattern===5){let t=/^-([0-9a-f]{16})([0-9a-z]{2})([0-9a-z]{2})([0-9a-z]{2})$/.exec(e.slice(r));if(!t)return null;let[i,a,o]=t.slice(2).map(e=>parseInt(e,36));if(i<100||i>300||a>100||o>100)return null;n.picture={key:t[1],zoom:i,x:a,y:o};}else if(e.length!==t)return null;return n;}function Kt(e){if(!Array.isArray(e)||e.length>64)return!1;let t=new Set();for(let n of e){if(!n||typeof n.name!=`string`||!n.name.trim()||n.name.length>24||t.has(n.name)||!Gt(n.id))return!1;t.add(n.name);}return!0;}function qt(){try{var e;let t=JSON.parse((e=localStorage.getItem(`banbu-board-designs-v1`))==null?`[]`:e);return Kt(t)?t:[];}catch(e){return[];}}function Jt(e){let t=2166136261,n=5381,r=e.width+`:`+e.height+`:`+e.url;for(let e=0;e<r.length;e++){let i=r.charCodeAt(e);t=Math.imul(t^i,16777619),n=(Math.imul(n,33)^i)>>>0;}return[t,n].map(e=>(e>>>0).toString(16).padStart(8,`0`)).join(``);}function Yt(e){if(!e||typeof e!=`object`)return!1;let{width:t,height:n,url:r}=e;return[t,n].every(e=>Number.isInteger(e)&&e>0&&e<=1280)&&typeof r==`string`&&r.length<=165e3&&/^data:image\/(?:webp;base64,UklGR|jpeg;base64,\/9j\/|png;base64,iVBORw0KGgo)[A-Za-z0-9+/]+={0,2}$/.test(r);}function Xt(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&Object.entries(e).every(([e,t])=>Yt(t)&&Jt(t)===e);}function Zt(){try{var e;let t=(e=localStorage.getItem(`banbu-board-photos-v1`))==null?`{}`:e;if(t!==u){let e=JSON.parse(t);d=Xt(e)?e:null,u=t;}return d;}catch(e){return null;}}function Qt(){let e=Zt();if(!e)throw Error(`棋盘图片库读取失败`);return e;}function $t(e){if(!Yt(e))throw Error(`Invalid board image`);let t=Jt(e);return f.set(t,e),t;}function en(e){var t;let n=(t=Gt(e))==null||(t=t.picture)==null?void 0:t.key;return n?e+`|`+JSON.stringify(rn(n)):e;}function tn(e){let[t,n,r]=e.split(`|`,3),i=Gt(t);if(!i||r!==void 0)return null;if(!i.picture)return n===void 0?i:null;let a=i.picture.key;if(!n)return rn(a)?i:null;if(n.length>165128)return null;try{let e=JSON.parse(n);return!Yt(e)||Jt(e)!==a?null:($t({url:e.url,width:e.width,height:e.height}),i);}catch(e){return null;}}function nn(){f.clear();}function rn(e){var t,n;return(t=f.get(e))==null?(n=Zt())==null?void 0:n[e]:t;}function an(e){var t;let n=(t=Gt(e))==null||(t=t.picture)==null?void 0:t.key;if(!n)return`ok`;let r=Zt();if(!r)return`failed`;if(r[n])return`ok`;let i=f.get(n);if(!i)return`failed`;try{return localStorage.setItem(l,JSON.stringify({...r,[n]:i})),`created`;}catch(e){return`failed`;}}function on(e=[]){try{let t=Zt();if(!t||!Object.keys(t).length)return;let n=[localStorage.getItem(`banbu-board-theme-v1`),...qt().map(e=>e.id),...e],r=new Set(n.map(e=>{var t;return(t=Gt(e))==null||(t=t.picture)==null?void 0:t.key;}));if(Object.keys(t).every(e=>r.has(e)))return;let i=Object.fromEntries(Object.entries(t).filter(([e])=>r.has(e)));localStorage.setItem(l,JSON.stringify(i));}catch(e){}}function sn(e){if(!e.pattern||!e.strength||e.picture)return``;let[t,n,r]=[[0,0,``],[70,170,`<path d="M4 0q6 36 1 82T4 170M9 0q6 48 0 82T9 170M32 0q-9 57 0 111T32 170M44 0q3 50-1 89T44 170M51 0q3 60 0 80T51 170M66 0q-6 40 0 87T66 170"/><path opacity=".38" stroke-width="3" d="M16 0q5 31 0 80T16 170M36 0q-6 46 0 87T36 170M58 0q4 56 0 94T58 170"/>`],[72,72,`<path d="`+Array.from({length:68},(e,t)=>`M${(t*37+t*t*11)%71} ${(t*59+t*t*5)%71}l${t%4+.3} ${t%5-2}`).join(``)+`"/>`],[8,8,`<path d="M2 0v8M6 0v8M0 2h8M0 6h8"/><path stroke-width="2" d="M2 1v2M6 5v2"/>`],[56,32,`<path d="M0 0q14 14 28 0T56 0M0 8q14 14 28 0T56 8M0 16q14 14 28 0T56 16M0 24q14 14 28 0T56 24M0 32q14 14 28 0T56 32"/>`]][e.pattern];return`<pattern id="threads" width="${t}" height="${n}" patternUnits="userSpaceOnUse" patternTransform="rotate(${e.direction}) scale(${e.scale/100})"><g fill="none" stroke="${e.grain}" stroke-width=".85" opacity=".58">${r}</g></pattern>`;}function cn(e){let t=e.picture,n=t&&rn(t.key);if(!t||!n||!e.strength)return``;let r=564/Math.min(n.width,n.height)*t.zoom/100,i=n.width*r,a=n.height*r;return`<image clip-path="url(#crop)" x="${4-(i-564)*t.x/100}" y="${4-(a-564)*t.y/100}" width="${i}" height="${a}" href="${n.url}" opacity="${e.strength/100}"/>`;}function ln(e){let t=p.get(e);if(t)return t;let n=Gt(e);if(!n)return null;let r=sn(n),i=cn(n),a=`<linearGradient id="wash" x1="0%" x2="100%" gradientTransform="rotate(${n.angle} .5 .5)">
    <stop stop-color="${n.base}"/><stop offset="1" stop-color="${n.tint}" stop-opacity="${n.blend/100}"/></linearGradient>
    <radialGradient id="edge" r="70%"><stop offset=".38" stop-opacity="0"/><stop offset="1" stop-opacity="${n.shade/100}"/></radialGradient>${r}`,o=(e,t=0)=>`<rect x="${4+t}" y="${4+t}" width="${564-2*t}" height="${564-2*t}" rx="${Math.max(0,n.radius-t)}" ${e}/>`,s=[n.blend&&o(`fill="url(#wash)"`),i,r&&o(`fill="url(#threads)" opacity="${n.strength/100}"`),n.shade&&o(`fill="url(#edge)"`),n.rim&&o(`fill="none" stroke="${n.border}" stroke-width="${n.rim}"`,n.rim/2),n.rim&&n.double&&o(`fill="none" stroke="${n.border}" stroke-width="1" opacity=".76"`,n.rim+2)].filter(Boolean).join(``),c={id:e,src:e,name:`自定义棋盘`,group:`custom`,swatch:n.base,fill:n.base,radius:n.radius,defs:i?a+`<clipPath id="crop">${o(``)}</clipPath>`:a,overlay:`<g transform="scale(${620/572})">${s}</g>`,lineStroke:n.grid,lineW:1.25*n.weight/100,lineOpacity:n.opacity/100,starFill:n.star,starR:n.size/10,starOpacity:n.visibility/100,design:n,motions:[]};return n.picture&&!i?c:(p.size>=80&&p.delete(p.keys().next().value),p.set(e,c),c);}function un(e,t,n,r){if(!e)return{strokeWidth:t};let i=n===0||n===r-1;return{strokeWidth:t*e.weight/100*(i?e.outer/100:1),strokeDasharray:i?void 0:m(e)};}function dn(e,t){return e?{fontSize:t,fill:e.coords,stroke:`none`,opacity:e.labels/100,fontWeight:e.bold*100}:{fontSize:t};}function fn(e,{spec:t,spot:n,depth:r,bounce:i}){let a=e=>Math.max(0,Math.min(1,e)),o=e=>{let t=a(e);return(3-2*t)*t*t;},s=e=>e*e,c=t*.01,l=n*.01,u=r*.01;return(t,n)=>{let r=t*t+n*n;if(r>=1)return[0,0,0,0];let d=Math.sqrt(r),f=Math.sqrt(1-r),p=(.055+.575*u)*d/f,m=1/Math.sqrt(1+p*p),h=t/(d||1)*p*m,g=n/(d||1)*p*m,_=Math.max(0,-.46*h-.59*g+.664*m),v=a(.44*h+.55*g+.28),y=o((d-.973)/.027),b=(1-m)**1.6,x=2*m*h,S=2*m*g,C=2*m*m-1,w=.82*x-.572*S,T=.572*x+.82*S,ee=o((.657*C-.754*T-.1)/.53),E=.657*T+.754*C,D=ee*Math.exp(-s(w/(.59*l))-s(E/(.54*l)))*c,O=ee*Math.exp(-s(s(w/(.397*l)))-s((E+.08)/(.134*l)))*c,k=ee*Math.exp(-s((w+.036)/(.16*l))-s(E/(.134*l)))*c,A=Math.exp(-s((C+.355)/.175))*v*i*.01,j=e?4+16*_+5*m+69*D+13*b+54*A+O*99+k*104:139+51*m+44*_+11*Math.sqrt(_)+6*D+44*A+9*b+O*32+k*42,te=e?-3-4*D+5*A:1.8+7*A-4*(1-_);return j+=((e?8:123)-j)*y*.64,[j+te,j,j-te*1.23,1];};}function $(e,t){return{...w,base:e?`#162331`:`#f4ead4`,shine:`#ffffff`,glow:e?`#a5e1ff`:`#fff3c0`,shadow:`#2a1505`,edge:e?`#090708`:`#a49d91`,number:e?`#ffffff`:`#13171b`,...t};}function pn(e){let t=e=>C.map(t=>(e[t]-x[t][0]).toString(36).padStart(2,`0`)).join(``)+S.map(t=>e[t].slice(1).toLowerCase()).join(``);return`custom-stone-v1-${t(e.b)}${t(e.w)}`;}function mn(e){if(typeof e!=`string`||!e.startsWith(`custom-stone-v1-`)||e.length!==16+2*(C.length*2+S.length*6))return null;let t=e,n=16;function r(e){let r=n;return n+=e,t.slice(r,n);}function i(){let e={};for(let t of C){let n=r(2);if(!/^[0-9a-z]{2}$/.test(n)||(e[t]=parseInt(n,36)+x[t][0],e[t]>x[t][1]))return null;}for(let t of S){let n=r(6);if(!/^[0-9a-f]{6}$/.test(n))return null;e[t]=`#`+n;}return e;}let a=i(),o=a&&i();return a&&o?{b:a,w:o}:null;}function hn(e){if(!Array.isArray(e)||e.length>64)return!1;let t=new Set();for(let n of e){if(!n||typeof n.name!=`string`||!n.name.trim()||n.name.length>24||t.has(n.name)||!mn(n.id))return!1;t.add(n.name);}return!0;}function gn(){try{let e=JSON.parse(localStorage.getItem(`banbu-stone-designs-v1`)||`[]`);return hn(e)?e:[];}catch(e){return[];}}function _n(e,t){let n=O(e);return e.map((e,r)=>(n+(e-n)*t.saturation/100-127)*t.contrast/100+127+t.tone*1.45+(r===0?.26:r===2?-.34:0)*t.heat);}function vn(e){return D(_n(E(e.base),e));}function yn(e,t){let n=T[`round-polish`][t?`b`:`w`],r=[`base`,`shine`,`spec`,`spot`,`depth`,`bounce`,`heat`,`tone`,`contrast`,`saturation`];if(r.every(t=>e[t]===n[t])||typeof document>`u`)return t?_:v;let i=[t,...r.map(t=>e[t])].join(`/`),a=k.get(i);if(a)return a;let o=document.createElement(`canvas`);o.width=o.height=160;let s=o.getContext(`2d`);if(!s)return t?_:v;let c=s.createImageData(160,160),l=fn(t,e),u=E(n.base),d=E(e.base),f=E(e.shine);for(let t=0;t<25600;t++){let n=2*(t%160+.5)/160-1,r=2*(Math.floor(t/160)+.5)/160-1,i=l(n,r);if(!i[3])continue;let a=d.map((e,t)=>{let n=i[t]-u[t];return n>0?e+n*(f[t]-e)/(255-u[t]):e*i[t]/u[t];});c.data.set(_n(a,e),t*4),c.data[t*4+3]=255*(1-Math.sqrt(n*n+r*r))*160*.5;}s.putImageData(c,0,0);let p=o.toDataURL(`image/webp`,.96);return k.size>=6&&k.delete(k.keys().next().value),k.set(i,p),p;}function bn(e,t,n){if(t.finish===2)return{defs:``,light:``,base:`<circle r="98" fill="${t.base}"/><image x="-100" y="-100" width="200" height="200" href="${yn(t,n)}"/>`};let r=t.finish===1,i=O(E(t.base))>135?[`#f4f3ed`,`#f5f4e8`,`#e9e9da`,`#b9baa7`,`#efefdf`]:[`#42494d`,`#1b1e20`,`#0d1013`,`#050709`,`#1e2325`],a=E(i[2]),o=E(t.base),s=t.depth/100,c=(r?4.3:3.44)*s,l=i.map((e,n)=>{let r=E(e).map((e,t)=>o[t]+(e-a[t])*s);return[[0,34,64,92,100][n],D(_n(r,t))];}),u=E(t.edge).map((e,t)=>o[t]+(e-o[t])*Math.min(1,s)),d=D(_n(u,t)),f=A(e+`-body`,l,r?29:31,r?20:22,r?84:86)+A(e+`-spec`,[[0,t.shine],[24,t.shine===`#ffffff`?`#fffdfa`:t.shine,.74],[69,t.shine,.17],[100,t.shine,0]])+`<clipPath id="${e}-cut"><circle r="97.5"/></clipPath>`,p=(t,n,r,i,a,o)=>j(t,n,r,i,`url(#${e}-spec)`,a,o),m=r?p(-37,-58,40,28,.32,-29)+j(-41,-60,13,7,t.shine,.91,-32)+j(-15,-69,4,2.8,t.shine,.62):p(-37,-54,57,31,.52,-35)+p(-36,-55,27,10,.93,-35),h=r?p(11,81,39,5,.21,0):p(13,77,62,7,.22,-9);return{defs:f,light:`<g clip-path="url(#${e}-cut)" opacity="${n?1:.98}"><g transform="translate(-37 -55) scale(${t.spot/100}) translate(37 55)">${te(m,t.spec/100,.82)}</g>`+te(h,t.bounce/100)+`</g>`,base:`<circle r="98" fill="${d}" stroke="${d}" stroke-width="1.5"/>`+j(0,-c,97.5,97.4-c,`url(#${e}-body)`)};}function xn(e,t,n){let r=t.finish===2,i=r?11:t.finish===1?10:8,a=t.offset/100,o=t.blur/100,s=r?[[0,`#170d05`,.75],[72,`#1d0f04`,.6],[86,`#201104`,.43],[100,`#261608`,0]]:[[0,`#250f00`,.72],[66,`#2c1504`,.67],[82,`#2a1505`,.37],[100,`#2a1604`,0]],c=t.shadow!==s[2][1];if(c)for(let e of s)e[1]=t.shadow;let l=j(i*(r?.62:.56)*a,i*a,98+(5+i*(r?1:.96))*o,98+(4+i*(r?1:.85))*o,`url(#${e}-shadow)`,r?1:.95)+(r?``:j(2*a,i*.45*a,98,97,c?t.shadow:`#301400`,.33)),u=100+t.range,d=9800/u,f=bn(e,t,n),p=t.halo?A(e+`-glow`,[[0,t.glow],[d,t.glow,.98],[d+(100-d)*.37,t.glow,.35],[100,t.glow,0]]):``,m=t.rim?`<circle r="${99-t.rim/2}" fill="none" stroke="${t.edge}" stroke-width="${t.rim}"/>`:``;return f.defs+A(e+`-shadow`,s)+p+`<g id="${e}">`+(t.halo?j(0,0,u,u,`url(#${e}-glow)`,t.halo/100):``)+`<g transform="rotate(${t.angle})"><g transform="rotate(${t.shadowAngle})">${te(l,t.density/100)}</g>${f.base}</g></g><g id="${e}-light" transform="rotate(${t.angle})">${f.light}${m}</g>`;}function Sn(e,t,n){let r=t===`onyx-ivory`?t:`player-stone`,i=(e,t=!1)=>{if(!e.auto)return e.number;let n=O(E(vn(e)))<122;return t?n?`#ffca8a`:`#9f2721`:n?`#ffffff`:`#13171b`;};return{src:t,name:n,id:`st-`+t,group:`柔光`,motions:[],selfRim:!0,selfShadow:!0,defs:xn(r+`-1`,e.b,!0)+xn(r+`-2`,e.w,!1),moveLabel:{centre:0,scale:.96*Math.min(1,e.b.scale/100,e.w.scale/100),black:i(e.b),white:i(e.w),lastBlack:i(e.b,!0),lastWhite:i(e.w,!0)},stone:({x:t,y:n,r:i,player:a,moveNumber:o,gap:s})=>{let c=a===1?e.b.scale:e.w.scale;return`<g transform="translate(${t} ${n}) scale(${Math.min(i*c/100,(s==null?1/0:s)/2)/100})"><use href="#${r}-${a}"/><use href="#${r}-${a}-light" opacity="${o==null?1:.6}"/></g>`;}};}function Cn(e){if(!e.startsWith(`custom-stone-v1-`))return null;let t=ne.get(e);if(t)return t;let n=mn(e);if(!n)return null;let r=Sn(n,e,`自定义棋子`);return ne.size>=8&&ne.delete(ne.keys().next().value),ne.set(e,r),r;}function wn(e,t,n,r){let i=e+`-cut`;return{id:e,name:t,group:`原木`,swatch:n,boardFill:n,noStone:!0,radius:12,lineW:1.28,lineOpacity:.86,lineStroke:`#392613`,starFill:`#291b10`,defs:`<clipPath id="${i}"><rect x="4" y="4" width="612" height="612" rx="13"/></clipPath>`,boardOverlay:`<image href="${r}" width="620" height="620" clip-path="url(#${i})"/>`,frame:`<rect x="5" y="5" width="610" height="610" rx="13" fill="none" stroke="#523115" stroke-opacity=".36" stroke-width="2"/>`};}function Tn(e,t,n){let r=e+`-contact`;return`<radialGradient id="${r}">
    <stop stop-color="#170d05" stop-opacity=".75"/>
    <stop offset=".72" stop-color="#1d0f04" stop-opacity=".60"/>
    <stop offset=".86" stop-color="#201104" stop-opacity=".43"/>
    <stop offset="1" stop-color="#261608" stop-opacity="0"/>
  </radialGradient>`+n.map((n,i)=>{if(!n)return``;let a=`<circle r="98" fill="${i===0?`#151617`:`#fff`}"/><image x="-100" y="-100" width="200" height="200" href="${n}"/>`,o=`<ellipse cx="${t*.62}" cy="${t}" rx="${103+t}" ry="${102+t}" fill="url(#${r})"/>`;return`<g id="${e}-side-${i+1}">${o}${a}</g>`;}).join(``);}function En(e){return Tn(e,re,[null,v]);}function Dn(e,t,n,r,i){return{id:e,name:t,group:n,swatch:`#272829`,selfRim:!0,defs:Tn(e,r,i),stone:({x:t,y:n,r,player:i})=>`<use href="#${e}-side-${i}" transform="translate(${t} ${n}) scale(${r/100})"/>`};}function On(e,t,n,r,i){let a=ce(e);return ae(i.length,e=>{let o=ae(t,()=>{let e=Math.floor(a()*n),t=Math.floor(a()*n),i=+(a()*r+.6).toFixed(1);return`M${e} ${t}l${i} -0.5 .4 ${i} -${i} .6z`;});return`<path fill="${i[e]}" d="${o}"/>`;});}function kn(e,t,n,r,i){return{id:e,name:t,group:n,swatch:r,selfRim:!0,defs:[1,2].map(t=>{let n=e+t,[r,a]=i(t===1,n);return r+`<g id="${n}">${a}</g>`;}).join(``),stone:({x:t,y:n,r,player:i})=>`<use href="#${e}${i}" transform="translate(${t} ${n}) scale(${r/100})"/>`};}function An(e){return N(e+`-shadow`,`0:250f00:.72 66:2c1504:.67 82:2a1505:.37 100:2a1604:0`,50,50,50)+N(e+`-glow`,`0:ffffff 24:fffdfa:.74 69:ffffff:.17 100:ffffff:0`,50,50,50);}function jn(e,t,n,r,i){let a=e+`-`+t,o=t===`black`?`#090708`:`#905933`;return N(a+`-body`,n,r,22,i)+`<g id="${a}">
      <ellipse cx="4.48" cy="8" rx="110.68" ry="108.8" fill="url(#${e}-shadow)" opacity=".95"/>
      <ellipse cx="2" cy="3.6" rx="98" ry="97" fill="#301400" opacity=".33"/>
      ${P(98,o,0,o,1.5)}
      <ellipse cy="-3.44" rx="97.5" ry="93.96" fill="${M(a+`-body`)}"/>
    </g>`;}function Mn(){let e=`soft-onyx`;return{id:e,name:`乌玉柔光`,group:`黑白亮面`,swatch:`#1b1e20`,selfRim:!0,selfShadow:!0,defs:An(e)+En(e)+jn(e,`black`,`0:42494d 34:1b1e20 64:0d1013 92:050709 100:1e2325`,31,86)+`<g id="soft-onyx-light" fill="url(#soft-onyx-glow)">
        <ellipse cx="-37" cy="-54" rx="57" ry="31" opacity=".52" transform="rotate(-35 -37 -54)"/>
        <ellipse cx="-36" cy="-55" rx="27" ry="10" opacity=".93" transform="rotate(-35 -36 -55)"/>
        <ellipse cx="13" cy="77" rx="62" ry="7" opacity=".22" transform="rotate(-9 13 77)"/>
      </g>`,stone:({x:e,y:t,r:n,player:r,moveNumber:i})=>{let a=`translate(${e} ${t}) scale(${n/100})`;return r===2?`<use href="#soft-onyx-side-2" transform="${a}"/>`:`<g transform="${a}">
        <use href="#soft-onyx-black"/><use href="#soft-onyx-light" opacity="${i==null?1:.6}"/>
      </g>`;}};}function Nn(){let e=`warm-jade`;return{id:e,name:`暖玉柔光`,group:`暖色亮面`,swatch:`#f1d6a9`,selfRim:!0,selfShadow:!0,defs:An(e)+jn(e,`black`,`0:563d2f 34:332013 64:21120b 92:100705 100:291409`,34,83)+jn(e,`white`,`0:fff4d8 34:f9e8c4 64:f1d6a9 92:cc9e70 100:e9c296`,34,83)+`<g id="warm-jade-light" fill="url(#warm-jade-glow)">
        <ellipse cx="-38" cy="-53" rx="57" ry="35" opacity=".34" transform="rotate(-29 -38 -53)"/>
        <ellipse cx="-33" cy="-60" rx="24" ry="9" opacity=".79" transform="rotate(-29 -33 -60)"/>
        <ellipse cx="15" cy="79" rx="47" ry="9" opacity=".21" transform="rotate(-8 15 79)"/>
      </g>`,stone:({x:e,y:t,r:n,player:r,moveNumber:i})=>{let a=r===1?`black`:`white`,o=(r===1?1:.98)*(i==null?1:.6);return`<g transform="translate(${e} ${t}) scale(${n/100})">
        <use href="#warm-jade-${a}"/><use href="#warm-jade-light" opacity="${o}"/>
      </g>`;}};}function Pn(e){if(e>=12)return In(e-12);let[t,n,r]=ge[e],i=_e(83+e),a=ve(`base`,[[0,t],[.54,n],[1,t]],`x2=".75" y2="1"`),o=be(`url(#base)`),s=(e,t,n)=>{a+=`<pattern id="tile" width="`+e+`" height="`+e+`" patternUnits="userSpaceOnUse">`+t+`</pattern>`,o+=be(`url(#tile)`,`opacity="`+n+`"`);},c=(e,t)=>s(89,ye(119,i,89,[e,`#fff`,`#000`],.86),t),l=(e,t,n,r,i)=>F(i,i=>L(`M-50 `+(e+i*n)+`Q132 `+(t+i*n)+` 305 `+(e+i*n)+`T635 `+(e+i*n),r,1.1,.23));if(e===0){c(`#bde2b0`,.085);let e=(e,t,n,r)=>`<g transform="translate(`+e+` `+t+`) rotate(`+r+`) scale(`+n+`)" fill="#071c20" opacity=".53">`+L(`M-90-42Q-35-29 0 0T85 39`,`#081e20`,2)+I(`M-38-25Q-21-72 19-85Q-15-53-38-25 M-33-21Q-19 19-35 51 Q-35 11-33-21 M-5-4Q20-44 59-52Q23-21-5-4 M10 4Q41 8 66 63Q30 32 10 4 M33 22Q82-5 108 13Q74 10 33 22M-12-10Q9 22 7 64Q-7 35-12-10`)+`</g>`;o+=R(395,119,58,`#fde7b6`,`opacity=".18"`)+e(50,120,1.8,-16)+e(150,18,1.25,35)+e(515,422,1.68,179)+e(523,110,.92,-52),o+=l(385,328,8,`#9aa485`,4)+`<g transform="translate(544 68) scale(.66) rotate(3)"><rect width="27" height="46" rx="3" fill="#963d2b"/>`+L(`M6 6h15v15H7V12h8M6 30h14M13 25v15M7 37h14`,`#ffdda2`,1.7)+`</g>`;}else e===1?(o+=F(255,e=>{let t=e*2.3;return L(`M`+t+` 0q`+((i()-.5)*12).toFixed(2)+` 190 1 288t0 296`,e%4?`#92541e`:`#fff6c3`,(i()*.97+.28).toFixed(2),(.04+i()*.16).toFixed(2));}),c(`#8c5818`,.06)):e===2?(c(`#cf8752`,.14),o+=F(370,e=>{let t=i()*580,n=e%2?i()*155:572-i()*125;return`<path transform="translate(`+t+` `+n+`) rotate(`+i()*180+`)" fill="`+[`#ffcc62`,`#91e5db`,`#f7b6b6`,`#fee9ae`][e%4]+`" opacity=".65" d="m0 0 1 3 3-2Z"/>`;}),o+=L(`M-1 95l43-14 17 10 59-22 6 5 51-17 36 24 21-6 15 8M590 360l-43 7-25 30-51 13-9 40-36 7-48 57-51 31-2 30M471 410l-28-32-25-6`,`#ffd57c`,1.65,.53)):e===3?(c(`#955a3c`,.14),o+=F(390,()=>L(`M`+Math.floor(572*i())+` `+Math.floor(572*i())+`l`+Math.floor(12*i())+` `+Math.floor(i()*11-5),`#9c7540`,.64,.19)),o+=`<g transform="translate(540 476) scale(.43) rotate(-6)" opacity=".55"><rect width="45" height="63" rx="3" fill="none" stroke="#b03f26" stroke-width="3"/>`+L(`M11 8v20h24V8M22 7v27M7 17h31m-16 9v30M8 40h30m-30 9h30`,`#b03f26`,3)+`</g>`):e===5?o=be(t):e===7?(o+=R(400,125,103,`#ffb57b`,`opacity=".32"`)+F(8,e=>L(`M280 `+(135+13*e)+`h230`,`#66386b`,3+e*.8,.65))+F(5,e=>L(`M0 `+(520+e*8)+`h580`,[`#f69a68`,`#ee7971`,`#e45b7e`,`#bf4888`,`#872975`][e],6,.42)),c(`#ff92b3`,.11)):e===8?(s(8,L(`M0 1h8M0 5h8`,`#dfe7ff`,.8,.41)+L(`M1 0v8M5 0v8`,`#091831`,1,.64)+L(`M0 8 8 0`,`#faf6e3`,.8,.28),.55),o+=`<g stroke="#f0f3dd" stroke-width="1" fill="none" stroke-dasharray="4 3" opacity=".31">`+F(15,e=>`<path d="M`+(40*e-176)+` 0q218 141 84 290t0 290"/>`)+`</g>`):e===9?(c(`#6f624d`,.15),o+=F(40,e=>`<ellipse cx="65" cy="145" rx="`+(16+10*e)+`" ry="`+(12+8*e)+`" transform="rotate(-12 65 145)" fill="none" stroke="#766956" stroke-width="1.8" opacity=".13"/>`)+l(387,494,11,`#fff9ed`,17)):e===10?(s(5,L(`M0 1h5M1 0v5`,`#3f662c`,.65),.28),o+=F(3,e=>I(`M`+(48+e*31)+` 15h6v-3h6v3h6v6h-3v3h-3v3h-6v-3h-3v-3h-3z`,`fill="#365232"`))):(s(44,I(`M0 0h22v44H0ZM0 0h44v22H0Z`,`fill="#54aa8e" opacity=".36"`)+I(`M0 0h22v22H0Z`,`fill="#127859" opacity=".23"`),.3),o+=F(14,e=>z(i()*16+3,`#fff`,2,`opacity=".4" transform="translate(`+i()*570+` `+i()*570+`)"`)));return{defs:a,ink:r,alpha:e===5?.66:.79,width:e===5?1.1:1.25,body:`<defs><clipPath id="cut"><rect x="4" y="4" width="564" height="564" rx="14"/></clipPath>`+a+`</defs><g clip-path="url(#cut)">`+o+`</g><rect x="10" y="10" width="552" height="552" rx="10" fill="none" stroke="`+r+`" stroke-opacity=".47" stroke-width="2"/>`};}function Fn(e){if(e>=12)return Ln(e-12);let[,,,t,n]=ge[e],r=ve(`shadow`,[[0,`#081421`,.6],[.76,`#081421`,.44],[1,`#081421`,0]],``,`radialGradient`);for(let a=1;a<3;a++){var i;let o=a===1,s=o?t:n,c=`p`+a,l=_e(e*7+a+38),u=((i={0:[`#5e7676`,`#fcfff8`],1:[`#515052`,`#fffefb`],2:[`#676087`,`#fdfdff`],4:[`#597fc4`,`#fff`],6:[`#489c93`,`#fff8ec`],7:[`#58327c`,`#fff49f`],9:[`#525253`,`#fcf7ee`],11:[`#59e7b7`,`#fff9bf`]}[e])==null?void 0:i[a-1])||(o?`#4a515d`:`#fff`),d=o?`#07121a`:e===11?`#bb5150`:e===7?`#c65050`:`#ad9980`;r+=ve(c,[[0,u],[.53,s],[.82,s],[1,d]],`cx=".32" cy=".19" r=".87"`,`radialGradient`);let f=R(1.4,2.8,16.7,`url(#shadow)`)+R(0,.7,15.45,d)+R(0,0,15.5,`url(#`+c+`)`),p=L(`M-11-7Q-6-14 3-12`,`#fff`,1.7,.58);if(e===0&&(f+=z(14.6,`#e3b976`,.7)+L(`M-14 0q10-16 23-10`,`#fff`,.7,.56)),e===1&&!o&&(f+=`<g transform="rotate(-23)">`+F(8,e=>{let t=-11+e*3,n=Math.sqrt(192-t*t);return L(`M-`+n+` `+t+`q`+n+` -2 `+n*2+` 0`,`#bc9f77`,.48,.42);})+`</g>`),e===2&&(f+=F(31,e=>{let t=e*2.399,n=10+l()*4;return`<path transform="translate(`+n*Math.cos(t)+` `+n*Math.sin(t)+`) rotate(`+t*57+`)" d="M0-1 1 0 0 1.4-1 0Z" fill="`+[`#96e9df`,`#faf1cd`,`#cfaae8`,`#d6ab62`][e%4]+`"/>`;})+z(14.9,`#e1b76d`,.58)+p),e===3){let e=o?`#24221f`:`#b52d24`,t=o?`#ffe2b9`:`#fff1de`;f=`<g transform="rotate(`+(o?-6:5)+`)"><path d="M-12-14L1-13.7 2-14.6 13-14 14-6 13-5 14 6 13 13 10 14-7 13-13 14-14 11-14-9Z" fill="`+e+`"/><rect x="-11" y="-11" width="22" height="22" rx="2.5" fill="`+(o?`none`:t)+`" stroke="`+t+`" stroke-width="1.3"/>`+L(o?`M-7 1v-8H7V7H-3V-2H2V2M-7 5v3`:`M7-1v8H-7V-7H3V2H-2V-2M7-5v-3`,o?t:e,2.4)+`</g>`;}e===8&&(f=R(1.4,1.8,16.6,`url(#shadow)`)+R(0,0,15,s)+z(14.6,o?`#a7bad0`:`#776133`,.6)+z(12.1,o?`#b9d1d7`:`#344b74`,1.25,`stroke-dasharray="2.6 1.9"`)+F(11,e=>L(`M-7 `+(e-6)+`l13 3`,o?`#fff`:`#292534`,.28,.15))),e===10&&(f=I(`M-8-15H8v3h4v4h3V8h-3v4H8v3H-8v-3h-4V8h-3V-8h3v-4h4Z`,`fill="`+s+`" stroke="#283c29" stroke-width="1.6"`)+I(`M-8-10H3v3H-6v4h-4v-4h2Z`,`fill="`+(o?`#6b8973`:`#ffffde`)+`"`)+L(`M10-1V7H6v3H-5`,o?`#091418`:`#a0bb68`,3)),e===11&&(f+=p+R(-7,-7,2.3,`#fff`,`opacity=".7"`)+L(`M2 11Q9 10 12 3`,`#fff8ad`,2,.63)),r+=`<g id="piece`+a+`">`+f+`</g>`;}return{defs:r,paint:(e,t,n)=>`<use x="`+e+`" y="`+t+`" href="#piece`+n+`"/>`};}function In(e){let[t,n,r]=[[`#ad5734`,`#de8751`,`#38190f`],[`#d49b45`,`#f1cb7e`,`#402c0d`],[`#e9c792`,`#f8e3c4`,`#453828`],[`#142435`,`#3f5d68`,`#f9e5b1`],[`#e0dfd2`,`#fff8e9`,`#3f433f`],[`#85ab91`,`#d8e5be`,`#263c35`],[`#361c20`,`#683831`,`#f9d999`],[`#c28564`,`#e4b38c`,`#452c2b`],[`#242832`,`#464956`,`#e2e2dc`],[`#daba88`,`#f4e6c5`,`#46311f`],[`#e5ad51`,`#ffe499`,`#47371b`],[`#ad98bc`,`#e9d6e7`,`#413044`]][e],i=_e(137+e),a=(e,t,n)=>`fill="none" stroke="`+e+`" stroke-width="`+t+`" opacity="`+n+`"`,o=(e,t,n,r)=>`<rect x="`+e+`" y="`+e+`" width="`+(572-2*e)+`" height="`+(572-2*e)+`" rx="8" `+a(n,t,r)+`/>`,s=(e,t,n,r=0,i=1,a=1)=>`<g transform="translate(`+t+` `+n+`) rotate(`+r+`) scale(`+i+`)" opacity="`+a+`">`+e+`</g>`,c=ve(`t`,[[0,t],[.38,n],[.66,n],[1,t]],`x1="0" y1="1" x2=".78" y2=".18"`),l=(e,t)=>(c+=`<pattern id="grain" width="114" height="114" patternUnits="userSpaceOnUse">`+ye(e,i,114,[`#fff4da`,`#160d19`,r],t)+`</pattern>`,be(`url(#grain)`,`opacity=".126"`)),u=be(`url(#t)`);if(e===0||e===1){let t=[17,8,3,0,0,0,21][e],n=[15,5,2,0,0,0,10][e],r=(e,r)=>Math.round(e+t*Math.cos(r/160+e/210)+n*Math.sin(e/14+r/115)*Math.sin(.006*r+.02*e));u+=F(330,t=>{let n=t*1.94-33;return L(F(34,e=>(e?`L`:`M`)+r(n,e*18)+` `+e*18),t%3?`#5f260f`:`#ffe39f`,Number((.25+i()*.95).toFixed(1)),+(i()*(e===2?.12:.21)).toFixed(2));}),u+=F(470,e=>{let t=Math.round(i()*580),n=Math.floor(i()*552);return L(`M`+r(t,n)+` `+n+`l.4 `+Math.round(3+i()*23),e%3?`#673022`:`#fff1c3`,.64,.24);}),e===1&&(u+=F(60,e=>L(`M`+e*10+` 0q13 100 3 280t1 302`,`#fff3bb`,1.3,.17)));}else if(e===3||e===4){let t=e===3,n=(e,t,n,r)=>I(`M-5 0`+F(65,n=>{let r=Math.min(1,Math.abs(n-32)/26);return`L`+(n*9-5)+` `+Math.round(e+t*(r*(.53+.17*Math.cos(n*.4)+i()*.28)+.1*Math.sin(n*.29)));})+`V0Z`,`fill="`+n+`" opacity="`+r+`"`),r=t?`#162939`:`#738183`;if(u+=l(100,.43),u+=n(41,118,r,.16)+n(21,109,r,.24)+n(16,81,r,.37),u+=s(n(15,94,r,.22)+n(32,112,r,.14),572,572,180),t)u+=R(451,86,38,`#ffe9ac`,`opacity=".57"`)+L(`M384 100h105m-89 5h119m-145 6h74`,`#b6d3cc`,1.5,.56),u+=s(I(`M-30 2Q4 5 32-3L21 7H-21Z M0 1V-34L18-4Z M-4-26L-18-2H-4Z`,`fill="#142535"`)+L(`M-43 9h72m-60 4h77`,`#071820`,1,.65),129,474,-3,1.2),u+=L(`M20 470q62-8 131 1t104 2M60 451h84m36 12h108`,`#a5bab4`,1,.45);else{let e=F(29,e=>{let t=e*.097;return L(`M0 0Q`+Math.round(Math.cos(t)*20)+` `+-Math.round(Math.sin(t)*23)+` `+Math.round(Math.cos(t)*(27+i()*17))+` `+-Math.round(Math.sin(t)*32),`#26332b`,1.6,.62);});u+=s(L(`M0 104q82 9 112-72M42 84 30 19M72 66l76 7m-54-25 77-18`,`#2d392d`,5,.9)+s(e,37,32,18,1.46)+s(e,111,34,-20,1.04)+s(e,154,76,21,1.28)+s(e,172,34,12,.89),-10,42,-7,1.02,.74),u+=s(`<rect width="17" height="34" rx="2" fill="#a43823"/>`+L(`M5 5h7v10h-7v-4h4m-5 11h9m-9 6h9M8 18v12`,`#fbe7c1`,1.4),544,486,0,1,.82);}}else e===8?(u+=l(520,e===7?1.25:.58),u+=F(800,t=>R(~~(i()*572),~~(i()*572),i()*(e===7?1.55:.9),t%2?`#fffada`:`#372b1b`,`opacity=".20"`)),e===8&&(u+=F(36,e=>L(`M0 `+e*18+`l581 -134`,`#d3deea`,.45,.1))+o(15,1,`#ddd9d4`,.4))):e===10?(u+=l(130,.73),u+=F(35,e=>s(I(`M0 0Q-3-12-21-26Q-8-41 0-32Q13-42 22-27Q5-14 0 0`,`fill="`+(e%2?`#af4914`:`#fff4af`)+`"`)+L(`M0 9V-20M0-5l-13-18M0-5l12-16`,`#7f4817`,.75,.85),i()*572,(e%2?487:0)+i()*92,i()*235,.35+i(),.58))):(u+=l(125,.35),u+=F(15,e=>{let t=24+95*i();return s(L(`M0 0v`+t,`#503e5e`,1,.46)+F(9,e=>s(R(0,3,6,e%2?`#673271`:`#faf6f5`),(e%2?1:-1)*4,e*t/8,e*30,1.6-e*.13)),e<7?13+e*20:540-(e-7)*18,2,7,1,.34);}));return{ink:r,alpha:.8,width:1.28,body:`<defs><clipPath id="c"><rect x="4" y="4" width="564" height="564" rx="13"/></clipPath>`+c+`</defs><g clip-path="url(#c)">`+u+`</g>`+o(6,2,r,.56)};}function Ln(e){let t=[[`#485550`,`#101616`,`#070e0a`,`#7f9e75`,`#fffefa`,`#f8f6e7`,`#cec8ad`,`#fffdf0`],[`#505155`,`#222126`,`#080b0e`,`#46413d`,`#fff`,`#fffbf1`,`#d2c6af`,`#fffaf3`],[`#3f4144`,`#24282d`,`#191b1f`,`#353840`,`#fff`,`#f9faf8`,`#e2e2df`,`#fff`],[`#626e79`,`#252d36`,`#0b131d`,`#aa966d`,`#fff`,`#ecead9`,`#939eaa`,`#fff8ce`],[`#111`,`#222`,`#121212`,`#444`,`#ec5e39`,`#d63824`,`#982516`,`#f96`],[`#467c6d`,`#0b3c34`,`#0a221a`,`#82d7ac`,`#fffaf0`,`#ededd6`,`#bbc3a1`,`#ffebae`],[`#51413c`,`#251f1c`,`#100c0a`,`#977356`,`#fffbe9`,`#f7e5c6`,`#d1b184`,`#ffefbf`],[`#486e9e`,`#223f68`,`#102338`,`#75a0c2`,`#fffff4`,`#f6f1da`,`#beaa8b`,`#ffedae`],[`#565668`,`#0f121c`,`#01020c`,`#9293bd`,`#fff`,`#f2f5fd`,`#b4bfd8`,`#fff`],[`#3a302a`,`#211f1d`,`#15130f`,`#675741`,`#fffbec`,`#fff5dd`,`#d2bea1`,`#ffe`],[`#44332e`,`#201d1d`,`#161313`,`#8b6950`,`#fffcdd`,`#fff1d3`,`#d5af7d`,`#fff`],[`#8f4e69`,`#823953`,`#5a2734`,`#da94a9`,`#fff7f4`,`#ffcdd1`,`#de7f91`,`#ffede3`]],n=_e(302+e),r=(e,t,n)=>`<use href="#`+e+`" x="`+t+`" y="`+n+`"/>`,i=`<clipPath id="cap"><circle r="14.88"/></clipPath>`+ve(`blur`,[[0,`#160d05`,.48],[.77,`#1c1109`,.33],[1,`#130b02`,0]],`cx=".5" cy=".5" r=".5"`,`radialGradient`);for(let r of[1,2]){let a=r===1,[o,s,c,l]=t[e].slice(a?0:4),u=`h`+r,d=(e,t,n=1)=>I(e,`fill="`+t+`" opacity="`+n+`"`),f=(e=1,t=1.8,n=17)=>R(e,t,n,`url(#blur)`),p=e=>`<g clip-path="url(#cap)">`+e+`</g>`;L(`M-10 8Q0 17 10 8`,l,1,.52),d(`M-11-5Q-7-14 3-12Q-6-10-11-5`,`#fff`,a?.63:.9),i+=ve(u,[[0,o],[.44,s],[.81,c],[1,l]],`cx=".36" cy=".3" r=".75"`,`radialGradient`);let m=`url(#`+u+`)`,h=R(0,0,15,m,`stroke="`+c+`" stroke-width=".62"`),g=f()+h;if(e===2&&(g=f(.3,.8,16.4)+R(0,0,15.2,m)+z(15,a?`#17191a`:`#bebcb6`,.65)+z(14,a?`#626673`:`#fff`,.35,`opacity=".52"`)),e===3&&(g=f(1,2.3,17.4)+R(0,.7,15.4,c)+h+d(`M-14 2A14.2 14.2 0 0 1 5-13L0-11Q-10-9-14 2`,a?`#c0cdda`:`#fff`,.97)+L(`M13-4A13.5 13.5 0 0 1-6 12`,l,1,.82)+d(`M-8 7L8-9 12-4-4 10Z`,`#fff`,.05)),e===4&&(g=d(a?`M-11-14Q-10-16-4-9L1-3Q11-16 14-13Q15-11 4 1Q9 9 14 13Q11 17 1 4L-11 15Q-16 16-12 10L-2 0Q-14-11-11-14`:`M3-14C23-9 17 17-2 15C-23 14-17-19 5-15L1-12C-12-13-16 12 0 12C14 11 15-9 3-11L-5-10Z M-1-14Q13-18 15-2Q9-14-1-14`,a?`var(--brush-cross,#222)`:`var(--brush-check,#d63824)`)+L(a?`M-13-10 9 14M11-13-12 11`:`M10-11C-12-24-25 16 1 15Q16 14 16-1`,c,.85,.74)),e===6&&(g+=p(F(47,e=>L(`M`+(e*.94-26)+`-18q9 14 4 36`,e%2?`#faf5d5`:`#522404`,.21+n()*.77,.05+.15*n())))+z(14.2,l,.63,`opacity=".49"`)),e===9&&(g=I(`M-15-2L-12-10-5-15 5-15 11-11 15-4 14 6 10 12 0 15-9 13-14 7Z`,`fill="`+s+`" stroke="#302720" stroke-width="1.5"`)+L(`M-12 0Q-12-12 1-12M-10 7Q0 17 11 6`,a?`#f6e5c9`:`#312a24`,1.3,.89)+L(`M-10-5Q-4-13 6-10M11 0Q9 11-2 10`,a?`#f6e5c9`:`#312a24`,.83,.8)+F(18,e=>L(`M`+(-9+18*n())+` `+(-9+18*n())+`l2-1`,a?`#f6e5c9`:`#312a24`,.55,.52))),e===10&&(g=f(.8,1,16)+h+(a?F(5,e=>`<ellipse cy="-6.4" rx="3.4" ry="4.3" fill="#e5be7b" transform="rotate(`+e*72+`)"/>`)+R(0,0,2.5,`#e5be7b`):z(10.4,`#ba3925`,1.2)+d(`M0-8 2-3 8-3 4 1 6 7 0 4-6 7-4 1-8-3-2-3Z`,`#ba3925`))+z(13.7,a?`#d4af6a`:`#b9442c`,.65)),e===11){let e=F(5,e=>`<path transform="rotate(`+e*72+`)" d="M0 1L-6-8Q-7-16-2-15L0-12 2-15Q8-16 6-8Z" fill="`+s+`" stroke="`+c+`" stroke-width="1.3" stroke-linejoin="round"/>`);g=f(1,1.8,16.5)+e+R(0,0,9.3,s)+F(5,e=>`<path transform="rotate(`+e*72+`)" d="M0-2L0-9" stroke="`+l+`" stroke-width="1.4"/>`)+R(0,0,4.3,`#ffd56d`)+z(3.6,a?`#ffefa3`:`#cf7830`,1);}i+=`<g id="piece`+r+`">`+g+`</g>`;}return{defs:i,paint:(n,i,a,o)=>o&&(e===10||e===11)?R(n,i,15,a===1?t[e][1]:t[e][5],`stroke="`+(a===1?`#cb994e`:`#954830`)+`" stroke-width="1"`):r(`piece`+a,n,i)};}function Rn(e){let t=xe(57+e*72),n=e=>Se(t()*e),[r,i,a,o,s]=[[`#f3e6c5`,`#e2d499`,`#b0d1b0`,`#176067`,`#2d3732`],[`#6d1f1a`,`#b73d2c`,`#8b221d`,`#5b131b`,`#ffe0a6`],[`#b8c7cc`,`#e5eeee`,`#fcf8ee`,`#d5cfc0`,`#364449`],[`#113c48`,`#116164`,`#164c55`,`#093244`,`#ffe8be`],[`#2b1653`,`#6c286a`,`#30204e`,`#0a173c`,`#eabdfd`],[`#101126`,`#1e3157`,`#1d2548`,`#0a0923`,`#c1ddff`],[`#08132a`,`#122e5c`,`#173264`,`#081730`,`#a9eaff`],[`#13191a`,`#43494b`,`#282c31`,`#16181a`,`#e0ece8`],[`#ecd6ac`,`#f9ebc8`,`#e3e4ca`,`#74b4b5`,`#153949`],[`#fffadc`,`#fff5a3`,`#ffd948`,`#ffb32c`,`#26232d`],[`#110d16`,`#402124`,`#2f1c1b`,`#170f16`,`#ffcda0`],[`#a2cabe`,`#ffe8b5`,`#fff3cc`,`#d89e9f`,`#47344a`]][e],c=Oe(`paper`,[r,i,a,o]),l=Ee(0,0,572,572,`url(#paper)`),u=``,d=(e,t=0)=>B(4,n=>H(e,[t,572-t,572-t,t][n],[t,t,572-t,572-t][n],90*n));function f(e,t,n,r,i){return c+=`<pattern id="`+e+`" width="`+t+`" height="`+n+`" patternUnits="userSpaceOnUse">`+r+`</pattern>`,Ee(0,0,572,572,`url(#`+e+`)`,i);}let p=(e,r)=>f(`speck`,116,108,B(e,e=>G(n(116),n(108),t()*.78+.18,e%2?Y:`#0e0d1a`)),r),m=(e,n,r,i,a)=>{let o=B(76,r=>{let i=r/75,a=.2+.33*(1+Ce(i*795+50))+.1*we(i*2470)+.2*t(),o=Math.pow(Math.abs(i-.44)*1.79,1.25);return(r?`L`:`M`)+(r*8-8)+` `+Se(e-n*(.17+o)*a);});return U(o+`V575H-8Z`,r,`none`,0,a)+W(o,i,1.5,a);};if(e===0)l+=G(411,82,45,`#c34929`,`none`,1,.69)+H(q(),366,99,0,1.26,.84)+H(q(),109,53,0,.94,.84),l+=m(477,186,`#499585`,`#b5cc92`,.27)+m(527,225,`#278a8e`,`#ffe3a2`,.52)+m(555,168,`#1a676e`,`#ffe7a6`,.85)+m(588,157,`#18465d`,`#edc369`,.98),l+=H(q(),385,491,0,1.26,.71)+H(q(),114,457,0,1.4,.71),l+=B(7,e=>H(W(`M-11-3Q-5-4 0 3Q3-3 11-2`,`#2b4037`,1.75),133+17*e,111-22*we(e*30),-14+e*4,.55+t()*.4)),l+=B(54,e=>W(`M`+n(558)+` `+(510+n(70))+`l-12 20`,`#bdd9ad`,.83,.53))+p(330,.14),u=K(12,J,2)+K(18,`#926129`,1)+H(Ee(0,0,15,30,`#b23120`,1,2)+W(`M3 4h9v7H3V7h5M4 17v9m6-9v9M2 21h11`,Y,1.3),32,82);else if(e===1){l+=f(`scales`,46,23,B(4,e=>W(`M0 23A23 23 0 0 1 46 23M0 0Q23 22 46 0`,J,.5)),.044),l+=H(q(1),84,145,0,1.26,.48)+H(q(1),477,121,0,.87,.53);let e=B(5,e=>{let t=5*e+3;return W(`M-`+t+` 0a`+t+` `+t+` 0 0 1 `+2*t+` 0`,J,1.25);});c+=`<g id="cloud-fan">`+e+`</g>`,l+=B(4,e=>H(B(14,e=>`<use href="#cloud-fan" x="`+e*47+`"/>`),e%2?-20:0,531+e*14,0,1,.19+e*.075)),l+=H(q(1),100,495,0,.79,.31)+H(q(1),438,481,0,1.1,.38),u=K(9,`#63251f`,3)+K(15,J,1.15)+d(W(`M12 55V12H55M19 41V19H41M15 29H26V23H23`,J,1.2,.82));}else if(e===2){l+=m(511,132,`#7e8d98`,Y,.23)+m(557,148,`#647c80`,Y,.45)+m(577,85,`#4c5e61`,Y,.66)+p(116,.18);for(let e=0;e<39;e++)t();l+=B(5,e=>H(W(`M-14-7Q-3-7 0 1Q4-6 15-4`,`#465356`,2),389+27*e,420-18*we(e*49),e*6-14,.52+t()*.46))+B(80,()=>G(n(570),n(570),.7+t()*2,Y,`none`,1,.7)),u=K(11,`#536063`,1.7)+Ee(522,440,16,27,`#b33324`,1,2)+W(`M526 445h8v6h-8v-3h4m-4 9h8m-4-3v9`,Y,1);}else if(e===3){let e=G(0,0,117,`#10384b`,`#d79351`,4)+je(64,108,5,J,2)+G(0,0,101,`#b44427`,J,2)+ke(24,98,22,`#1f877a`,`#0f5962`,J)+G(0,0,66,`#092c49`,J,2)+ke(12,62,22,`#d35130`,`#ec9a50`,J)+G(0,0,27,`#134857`,J,2)+ke(8,26,14,J,`#ea8e4b`,J);l+=f(`mesh`,62,62,W(`M31 0L62 31 31 62 0 31Z`,J,1)+G(31,31,3,J),.075)+d(e,12),u=K(8,J,2)+K(16,`#de7046`,6)+K(22,J,1.2)+d(B(22,e=>H(U(`M-4 0L0-4 4 0 0 4Z`,e%2?`#fff0b5`:`#103354`),124+15*e,16)));}else if(e===5){c+=Oe(`planet`,[`#eab993`,`#906590`,`#41366a`,`#1b2044`,`#130f2d`],!0,`cx=".18" cy=".76" r=".91"`)+`<clipPath id="orbit"><circle cx="0" cy="0" r="137"/></clipPath>`,l+=B(520,e=>G(n(572),n(572),.28+t()*1.13,e%3?`#efe2ce`:`#8defef`,`none`,1,.26+t()*.7));let e=B(13,e=>`<ellipse rx="`+(204+e*6)+`" ry="`+(29+e*2.3)+`" stroke="`+(e%3?`#ffdfaa`:`#e9ac83`)+`" stroke-width="`+(e%4?1.5:4)+`" opacity="`+(.45+.04*e)+`" fill="none"/>`);l+=H(e+G(0,0,137,`url(#planet)`,`#f3ce99`,2)+`<g clip-path="url(#orbit)">`+B(28,e=>W(`M-149 `+(e*10-134)+`q165 28 298 0`,e%2?`#fee8a1`:`#312164`,3+n(4),.14))+`</g>`+B(13,e=>W(`M-`+(204+6*e)+` 0a`+(204+e*6)+` `+(29+e*2.3)+` 0 0 0 `+(408+e*12)+` 0`,e%3?`#f9ce90`:`#fff`,e%4?1.5:3,.72)),512,41,-28),l+=H(G(0,0,91,`url(#planet)`,`#a8ddff`,3)+G(0,0,107,`none`,`#85abed`,1.6)+je(80,110,4,`#9ad8ff`),19,556,132),l+=B(12,()=>H(U(`M-1-1L0-10 1-1 9 0 1 1 0 10-1 1-8 0Z`,`#ffedd4`),n(560),n(560),n(50),.4+t()*.78)),u=K(14,`#bbcbe4`,1,.63);}else e===7&&(l+=f(`carbon`,8,8,U(`M0 0H4V4H0ZM4 4H8V8H4Z`,`#e0e3df`),.058),u=d(U(`M0 0H215L189 26H78L26 78V189L0 214Z`,`#111619`,`#687373`,2)+W(`M0 138L25 113M133 0L112 24`,`#879286`,2)+U(`M8 8H88L10 86Z`,`#434f50`,`#6c7c76`,1)+G(30,30,12,`#090f10`,`#9cab9e`,1.4)+G(30,30,7,`#67706a`)+W(`M26 34L34 26`,`#161d21`,3)+B(7,e=>U(`M`+(122+12*e)+` 5h7l-13 15h-7Z`,`#ffe632`))+U(`M7 87L19 75V101L7 112Z`,`#eaff3c`))+K(28,`#b4b7ac`,.7,.7)+d(H(W(`M211 19H349`,`#c8d2bd`,1.3)+B(5,e=>Ee(257+13*e,9,9,6,e<3?`#dcff28`:`#616865`)))),l+=B(4,e=>H(W(`M-62-48V-62H-48M-62-20V20`,`#e6f5b6`,1.4,.38),286,286,90*e,3.5)));let h=[1,3,4,5,6,7,10].includes(e);return{ink:s,alpha:e===1?.97:h?.8:.79,width:e===1?2.1:1.38,dark:h,body:`<defs><clipPath id="field"><rect width="564" height="564" x="4" y="4" rx="11"/></clipPath>`+c+`</defs><g clip-path="url(#field)">`+l+u+`</g><rect x="5" y="5" width="562" height="562" rx="11" fill="none" stroke="`+r+`" stroke-width="2.7"/>`};}function zn(e){let t=[[`#49847c`,`#124044`,`#031e23`,`#fff5e4`,`#fff1be`,`#ba9d5a`],[`#414050`,`#231d2d`,`#0a111b`,`#fff9ee`,`#ffeab1`,`#bc7545`],[`#515154`,`#272328`,`#090d12`,`#fffefb`,`#f7eee3`,`#cea497`],[`#454f88`,`#1f355b`,`#131733`,`#ffcf74`,`#ff9d38`,`#b34025`],[`#1d487a`,`#111933`,`#14092f`,`#fff0f6`,`#ffcedf`,`#ff659d`],[`#47588c`,`#152248`,`#020714`,`#fffedf`,`#ffce82`,`#d88257`],[`#6085ff`,`#143d97`,`#0b1d50`,`#fff`,`#b7efff`,`#5c9cc2`],[`#545e62`,`#292f36`,`#0e1112`,`#fcff96`,`#e9ff34`,`#949e05`],[`#2a7ca3`,`#165681`,`#0b3459`,`#ffe8b8`,`#ffebca`,`#d59070`],[`#3b234a`,`#231633`,`#181729`,`#fff`,`#fffceb`,`#e9975e`],[`#803728`,`#381316`,`#120e1a`,`#fffcd9`,`#ffdc72`,`#fc5c1b`],[`#9e6cc0`,`#63236c`,`#261133`,`#fff282`,`#ffb136`,`#c26223`]];44+e;let n=(e,t,n=1,r=1)=>G(0,0,e,`none`,t,n,r),r=Oe(`shade`,[`#382627`,`#180b16`,`#12090f`],!0);for(let i of[1,2]){let a=i===1,[o,s,c]=t[e].slice(a?0:3),l=a?`#ffe4a1`:`#842236`,u=`shine`+i;r+=Oe(u,[o,s,c],!0,`cx=".32" cy=".26" r=".84"`);let d=`url(#`+u+`)`,f=G(.6,1.43,15.6,`#100817`,`none`,1,.36),p=G(0,0,15.31,d,c,1),m=U(`M-12-4Q-8-14 4-12Q-6-10-12-4`,`#fff`,`none`,1,.66),h=p;e===0&&(h+=n(14,J,.94)+n(12.6,a?`#e6b057`:`#b37821`,.54)+m+W(`M-6 9Q5 12 10 3M-4 7Q2 7 7 4`,a?`#81b8a0`:`#b99757`,1.1,.65)),e===1&&(h+=n(14,`#ffdf8c`,1.1)+n(9.4,l,1)+je(16,10.9,1.6,l,1.12)+B(4,e=>H(W(`M0-8C4-7 4-2 0-3L-2-5 -1-6`,l,1.38),0,0,e*90))+G(0,0,2,l)),e===2&&(h+=W(`M-12 7Q2 2 6-9M-5 4L-4-6M1-2L10-1`,l,1.3)+H(Ae(a?`#fff1cc`:`#b32c2c`,s,J),-3,-3,12,.81)+H(Ae(a?`#fff1cc`:`#b32c2c`,s,J),7,2,6,.51)+m),e===3&&(h+=n(14.5,J,1.1)+ke(8,13.6,7,a?`#497381`:`#fff3b1`,a?`#273c6c`:`#f8b13f`,a?J:`#bd5423`)+G(0,0,4.4,a?`#132041`:`#fffbb0`,J,1.2)),e===5&&(h+=n(14.8,a?`#a7deff`:Y,1.15)+U(`M-14-3A14.5 14.5 0 0 1 10-10Q-6-15-14 5Z`,`#fff7d6`)+H(W(`M-15-1Q-21 6 0 5Q25 3 14-3`,a?`#91eeff`:`#d77646`,1.65),0,0,-31)+G(8,-4,1.75,a?Y:`#9c4021`)),e===7&&(h=U(De(8,16.1,22.5),d,`#0c1218`,1.8)+U(De(8,12.1,22.5),`none`,a?`#8c9c9c`:`#333e1c`,1.2)+B(4,e=>H(Ee(-2,-14,4,5,a?`#e9ff48`:`#212224`),0,0,e*90))+U(De(6,6,0),a?`#111318`:`#f8ff81`,`#111a1c`,1.2)+W(`M-3 0H3`,a?`#edff69`:`#15171b`,1.6)),r+=`<g id="p`+i+`">`+f+h+`</g><g id="n`+i+`">`+f+p+n(14,a?o:c,1)+n(15,a?[`#dfc381`,J,`#e4d6bc`,J,`#30eeff`,`#8ce9fe`,`#70beff`,`#dfea72`,`#0f386b`,`#fff3ca`,`#ff5120`,`#f8cca3`][e]:c,1)+`</g>`;}return{defs:r,paint:(e,t,n,r)=>`<use x="`+e+`" y="`+t+`" href="#`+(r?`n`:`p`)+n+`"/>`};}function Bn(){let e=(e,t,n=`none`,r=.6,i=1)=>`<path d="`+e+`" fill="`+t+`" stroke="`+n+`" stroke-width="`+r+`" opacity="`+i+`" stroke-linejoin="round" stroke-linecap="round"/>`,t=(e,t,n=`none`,r=.6,i=0,a=0)=>`<circle cx="`+i+`" cy="`+a+`" r="`+e+`" fill="`+t+`" stroke="`+n+`" stroke-width="`+r+`"/>`,n=(e,t,n,r,i,a=1)=>`<ellipse cx="`+e+`" cy="`+t+`" rx="`+n+`" ry="`+r+`" fill="`+i+`" opacity="`+a+`"/>`,r=(e,t,n)=>`<stop offset="`+t/(n.length-1)+`" stop-color="`+e+`"/>`,i=(e,t)=>`<radialGradient id="`+e+`" cx=".36" cy=".23" r=".82">`+t.map(r).join(``)+`</radialGradient>`,a=(e,t)=>`<linearGradient id="`+e+`" x2=".67" y2="1">`+t.map(r).join(``)+`</linearGradient>`,o=(e,t)=>Array.from({length:e},(n,r)=>`<g transform="rotate(`+r*360/e+`)">`+t(r)+`</g>`).join(``),s=(e,t,n,r)=>`<path transform="translate(`+e+` `+t+`) scale(`+n+`)" d="M0-1Q.095-.07 .79 0Q.095 .07 0 1Q-.095 .07-.79 0Q-.095-.07 0-1" fill="`+r+`"/>`,c=e(`M-12 -5Q-7 -15 3 -12Q-6 -11 -12 -5`,`#fff`,`none`,0,.68),l=(e,t,n,r,i,a)=>`<rect x="-`+e+`" y="-`+t+`" width="`+e*2+`" height="`+t*2+`" rx="`+n+`" fill="`+r+`" stroke="`+i+`" stroke-width="`+a+`"/>`;function u(r,a,s,u){let d=s,f=a===2,p=d?`dark`:`light`,m=``,h=``,g=.01,_=d?`#fff9eb`:`#17212b`,v=1,y=!d,b=e=>(m+=i(p+`f`,e),`url(#`+p+`f)`);if(r===`app-kawaii`){let r=d?`#64314e`:`#4e887a`,i=d?`#ffb5be`:`#f68e91`,a=b(d?f?[`#865283`,`#572548`,`#3a1838`]:[`#d96c96`,`#9a3464`,`#742749`]:f?[`#fffef8`,`#ffefd6`,`#f2c78b`]:[`#f8fffb`,`#dcf8e9`,`#94d9c3`]),o=d?`#fffaf1`:f?`#56321e`:`#094f4d`;if(_=o,!f)h=e(`M-12 -4Q-15-17-10-15L-3-10L3-10L10-15Q15-17 12-4Z`,d?`#b54579`:`#cef4df`,r,.85)+e(`M-11-7L-11-13L-6-10M11-7L11-13L6-10`,i)+n(0,1,14.65,13.35,r)+n(0,1,13.7,12.52,a)+n(-9,6,2.65,1.4,i)+n(9,6,2.65,1.4,i)+(u?e(`M-4 9Q0 11 4 9`,`none`,o,1.1):n(-5,-.7,1.35,2.16,o)+n(5,-.7,1.35,2.16,o)+e(`M-3 2Q-1.8 5 0 2Q1.6 5 3 2`,`none`,o,1.15)),g=.045,v=.93;else{let r=d?`#ffd4de`:`#cb6744`;h=t(14.8,a,d?`#431531`:`#a25637`,.7)+c+`<g transform="`+(u?`translate(0 -8.1) scale(.43)`:`translate(0 .25)`)+`">`+n(-8,-3.4,2.25,3.15,r)+n(8,-3.4,2.25,3.15,r)+n(-3,-7,2.15,3.05,r)+n(3,-7,2.15,3.05,r)+(u?``:e(`M-7 5Q-7 2-2-1Q0-2 2-1Q9 4 7 7Q5 10 0 8Q-8 11-7 5Z`,r))+`</g>`,g=.11;}}else if(r===`indie-spire-day`){let n=d?`#382517`:`#fff1c7`,r=d?`#f3d294`:`#56331f`;h=l(13.55,14,f?4:1.5,n,`#251711`,1.2)+l(11,11.8,f?2:.7,`none`,r,.76),f&&(h+=o(4,()=>e(`M8 -11H11V-8L8 -8Z`,r)+e(`M-2-11L0-9.4L2-11Z`,r))),!u&&!f&&(h+=d?e(`M0-8V8M-5-2H5`,`none`,`#eec56a`,1.56):e(`M0-7L6-3.5V3.5L0 7L-6 3.5V-3.5Z`,`none`,r,1.65)),!u&&f&&(h+=d?e(`M0-9L2-3L7-1L2 1L0 9L-2 1L-7 -1L-2-3Z`,r):o(6,()=>t(2.15,`none`,r,1,0,-4.3))+t(1.9,r)),_=d?`#ffefc9`:`#302011`,v=.91;}else{let n=b(d?[`#3f302d`,`#161111`,`#0e0a09`]:f?[`#fffaf1`,`#fff2d7`,`#e4c094`]:[`#e95939`,`#c33321`,`#94180e`]);h=t(14.85,d?`#140e0c`:`#892118`,`#3f160d`,.65)+t(14,n,`none`,0,0,-.55),h+=e(`M-12-5Q-10-15 3-12Q-7-11-12-5`,`#fff`,`none`,0,.56)+e(`M-6 11Q0 15 9 9`,`none`,`#f5c98f`,.92,.52),f&&(h+=e(u?`M-14-1L-11-5L-12-8M10 10L8 7L11 6L14 4`:`M-14-1L-11-5L-12-8M10 10L8 7L11 6L8 3L4 3L-2-3L-6-2L-11-5M4 3L5-3L2-5L6-12M11 6L14 4`,`none`,d?`#f3c170`:`#aa6b27`,.88)),y=!d&&f,_=y?`#471d0e`:`#fff9e8`;}return{defs:m+`<g id="`+p+`-body">`+n(.6,1.9,14.3,14.2,`#241308`,.23)+h+`</g>`,side:_,dy:g,scale:v,light:y};}function d(t,n,r,i){let a=r%3-1,o=r*7%5-2,s=(t,n=1)=>e(t,i,`none`,0,n),c=(t,n,r=1)=>e(t,`none`,i,n,r);if(n===0)return!t&&r%3==2?s(`M-14 -1.5C-13 -3-8 -1-6 5C-2 0 9-10 14-11.8C8-6 2-.7-4.4 9.3Q-6.3 12.6-7.65 9Q-9.7 2-14-1.5Z`)+c(`M-5.9 9Q.2 .3 9.2-8`,.58,.68):t&&r%3==1?s(`M-10.6-10Q-9.5-11.2-7.2-9C-1.6-3.6 3.7 5 11 9.45Q12.2 11.6 9.45 11.2C3.8 9.8-1.4 2.2-10.35-8Q-11-9.6-10.6-10Z`)+s(`M8.55-12Q12.3-11.7 9.5-8.9C1.4-3.1-4.5 4.8-10 11Q-11.7 12.9-10.9 8.8C-6.6 1.9 1.2-7 8.55-12Z`):t?s(`M-10 -8.9C-12 -11-9 -12-7.7-10.6C-2 -6 `+(1.2+a)+` .2 10 8.75Q13 12.7 8.4 10.9C1.8 6.1 -3.5-2 -10-8.9Z`)+s(`M9.7 `+(-11+o*.53)+`Q12-11 10-8.8C3.5-1.25 `+(-3+a)+` 6-9.1 10.7Q-12.5 13-10.9 9.1C-6.1 2 .35-6 9.7 `+(-11+o*.53)+`Z`):s(`M-14 -1Q-13.6-3.2-11.4-1.5Q-7.2 .5 -5 `+(5+a*.55)+` Q4 `+(-7+a)+` 13 `+(-12+o*.55)+` Q14.7 -12.4 13.2-10.5 Q1.9 -1.25-3.3 9.85Q-5.5 13.6-7.75 9Q-9 4-13.9 .65Q-14.7 0-14-1Z`)+c(`M-6.4 10Q-1 0 10 `+(-10+o),.53,.65);if(n===1)return t?s(`M-11.3-11.3L-8.6-10.3L-8.7-11.1Q-5.2-11.9-3.1-7Q.5-2.2 10 9.8L6.75 7.9L9.4 11.7Q1.2 6-10.4-5.3L-11.75-8.8L-10.7-7.8Z`,.98)+s(`M9 `+(-12+o*.4)+`Q13.7-9.3 9-5.5C4.5-1-3.6 9.1-11.3 11.65L-9.8 9.4L-13 10.2C-8.2 6 -1.6-5.3 9 `+(-12+o*.4)+`Z`)+c(`M-10 12Q-3.8 9 8.8-4M-7.5-11L-11.8-12M-12-7Q-3 3.8 7 10.7M2 1L9 9.8`,.62,.8):s(`M-14-3Q-9.6-4.8-5.3 2.6C1.2-3.6 `+(8+o)+` -10 15-13.1C9.8-8.6 2.1 .4-2.75 10.8Q-4.4 14.6-8.8 10.4Q-10.3 4.8-14.6-.15L-13.2 .15Z`)+c(`M-14-1Q-10 2-9 9M-4.4 11C.1 .3 7 -6.8 14 -12.3`,.95,.83)+c(`M-10.1 8L-12 3M0 .65Q7-8 13.2-10.1M-8 12Q-6 14-4.2 12.2`,.51,.72)+s(`M-1 5L4 -2.5L1.2 2.5Z`,.58);let l=t?[`M-10-11Q-2-5 10 `+(11+a),`M10 `+(-11+o*.45)+`Q-1.4-1-10 10`]:[`M-14-1Q-10 1-5.9 `+(10+.6*a),`M-6 10Q4-5 13 `+(-11+o*.58)],u=t?[`M-10-9Q-3 -5 11 10`,`M10-11Q.6-1.5-11 10`]:[`M-14-.5Q-9 .5-4 10.5`,`M-4 10Q3-2.8 12-12`];return l.map((e,t)=>c(e,4.4,.32)+c(e,2.1,.81)+c(u[t],1.33,.8)+`<g transform="translate(-1.55 .95)">`+c(u[t],.5,.74)+`</g>`).join(``);}function f(r,l,u){let d=l?`night`:`day`,f=d+`-glass`,p=d+`-edge`,m=d+`-shine`,h=`url(#`+f+`)`,g=`url(#`+p+`)`,_=`url(#`+m+`)`,v=l?`#d4f7ff`:`#367eac`,y=l?`#061c38`:`#6594ae`,b=n(0,1.45,14.2,14.1,`#16263c`,.2),x=i(f,l?r===1?[`#346579`,`#0f344e`,`#071c34`,`#11334e`]:[`#377fc2`,`#155290`,`#05264e`,`#071937`]:[`#fff`,`#f0fcff`,`#d1eef9`,`#a9d7ee`])+a(p,l?[`#e5fcff`,`#84c1de`,`#26659a`,`#0a335f`,`#87bef2`]:[`#fff`,`#e0f5ff`,`#85c7ed`,`#fff`,`#8eb6d4`])+`<linearGradient id="`+m+`" x1=".5" y1="0" x2=".55" y2="1"><stop stop-color="white" stop-opacity=".88"/><stop offset=".7" stop-color="#dcfaff" stop-opacity=".08"/><stop offset="1" stop-color="white" stop-opacity=".02"/></linearGradient>`,S=``,C=o(6,()=>e(`M0 0V-10.8M-3.1-8.7L0-6L3.1-8.7M-1.63-4.8L0-3.4 1.63-4.8`,`none`,v,1.18)+t(.91,v,`none`,0,0,-10.4));if(r===0)S=b+t(14.92,g,y,.75)+t(13.9,h)+e(`M-12-6Q-3-18 9-9Q13-6 12-4Q9-1 2 0Q-14 3-12-6Z`,_)+e(`M-11.3-6.3Q-7.8-12.6.4-12.45`,`none`,`#fff`,1.15,.91)+e(`M-10.6 6Q-4 17 9 8Q-2 13-10.6 6`,l?`#70ceff`:`white`,`none`,0,.61)+(u?s(-7,-9.9,2.5,`#fff`)+s(9.3,7,1.8,v):C+t(2.2,v));else if(r===1){S=b+t(14.9,h,y,.7)+t(13.78,`none`,g,.82);let n=e(`M-14-2L-10-5L-8-11.4M-10-5L-13-8M-3-14L1-10L7-11L8-8L13-6M1-10L2-12M14 2L10 4L9 9L6.2 12.85M10 4L14 5M9 9L11 9M-12 7L-8 8L-6 11L-2 10L1 14M-8 8L-9 10.5`,`none`,v,.67,.65);S+=n+e(`M-12 4Q-9 13 4 12Q-4 15-12 4`,g)+c,u||(S+=e(`M-10-5L-4-3L2-7L1-10M-4-3L-2 3L-8 8M-2 3L5 6L10 4M5 6L6 10L9 9`,`none`,v,.54,.56)+s(1,-1,6.9,v)+s(-5,3,2.4,v)+s(6,-6,2.1,`white`));}else S=o(6,t=>e(`M-6 -9L-6 -12L-2.7 -12.5L0 -16.2L2.7 -12.5L6 -12L6 -9L0 -6Z`,g,y,.7)+e(`M0 -16L0-9L-2.6-12.3Z`,l?`#caeeff`:`white`)+e(`M0 -8L0-16L3-12Z`,l?`#317db8`:`#70acca`))+t(11.7,h,y,.74)+t(10.75,`none`,g,.68),u||(S+=`<g transform="scale(.85)">`+C+t(1.55,v)+`</g>`);return x+`<g id="`+d+`">`+S+`</g>`;}function p(e,t,n,r,i,a,o){let s=i===1,c=s?`#e5eced`:`#0b141c`,l=s?`#050a10`:`#f5f7f6`,u=s?`url(#ink-disc)`:`url(#paper-disc)`,d=e({x:0,y:0,r:14.2,player:i}).match(/<path [^>]+\/>/)[0].replace(/fill="[^"]+"/,`fill="`+c+`"`).replace(/stroke="[^"]+"/,`stroke="none"`);return`<g transform="translate(${t} ${n}) scale(${r/17})">
   <circle r="15.9" fill="${u}" stroke="${l}" stroke-width=".95"/>
   <path d="M-15 4Q-15-3-10-9Q-5-15 4-14Q-5-13-9-7Q-13-3-15 4" fill="${c}" opacity=".42"/>
   <path d="M-12 12Q-3 18 7 14Q13 11 15 4Q11 10 6 12Q0 15 -12 12" fill="${c}" opacity=".35"/>
   <path d="M-10-13Q0-21 11-12L14-9Q4-17-10-13M-11-11L-17-3Q-15-10-9-13Z" fill="${l}"/>
   <path d="M-12 9Q-7 14-3 14M6-15L10-13" stroke="${c}" stroke-width=".8" stroke-linecap="round" opacity=".57" fill="none"/>
   ${o?``:`<g transform="translate(0 -1) scale(.70)">`+d+`</g>`}
   ${a?`<circle r="16.95" fill="none" stroke="`+c+`" stroke-width="1.45"/>`:``}
 </g>`;}function m(e,t,n){let r=``;for(let i of[!0,!1]){let a=i?`dark`:`light`;if(e===14||e===15){let t=i?e===15?`var(--brush-cross,#142f54)`:`var(--brush-cross,#162039)`:`var(--brush-check,#b51226)`;r+=`<g id="`+a+`-body">`+d(i,e===14?0:2,i?4:2,t)+`</g>`;}else r+=e>=16&&e<=18?f(e-16,i,t)+`<g id="`+a+`-body"><use href="#`+(i?`night`:`day`)+`"/></g>`:e===20?`<g id="`+a+`-body">`+p(n,0,0,15.5,i?1:2,!1,t)+`</g>`:u(e===5?`app-kawaii`:e===9?`indie-spire-day`:`ns-lacquer`,e===12?1:2,i,t).defs;}return{defs:(e===20?`<radialGradient id="ink-disc" cx=".34" cy=".25" r=".83"><stop stop-color="#242e35"/><stop offset=".68" stop-color="#0a1016"/><stop offset="1" stop-color="#03070c"/></radialGradient>
<radialGradient id="paper-disc" cx=".32" cy=".28" r=".84"><stop stop-color="#fff"/><stop offset=".71" stop-color="#f3f5f5"/><stop offset="1" stop-color="#c9d2d4"/></radialGradient>`:``)+r,paint:(e,t,n)=>`<use href="#`+(n===1?`dark`:`light`)+`-body"/>`};}return m;}function Vn(e,t){let n=new Map(),r=e.replace(/(^|[\s<])id=(["'])([^"']+)\2/g,(e,r,i,a)=>{let o=`${t}-${a}`;return n.set(a,o),`${r}id=${i}${o}${i}`;}),i=e=>e.replace(/url\(\s*(["']?)#([^)'"\s]+)\1\s*\)/g,(e,t,r)=>n.has(r)?`url(${t}#${n.get(r)}${t})`:e).replace(/(^|[\s<])((?:xlink:)?href)=(["'])#([^"']+)\3/g,(e,t,r,i,a)=>n.has(a)?`${t}${r}=${i}#${n.get(a)}${i}`:e);return{html:i(r),rewrite:i,rewriteCss:e=>i(e).replace(/(^|[\s>+~,(}{])#([a-zA-Z_][\w-]*)/g,(e,t,r,i,a)=>{let o=n.get(r);if(!o)return e;let s=i+t.length,c=a.indexOf(`{`,s),l=a.indexOf(`;`,s),u=a.indexOf(`}`,s);return c>=0&&(l<0||c<l)&&(u<0||c<u)?`${t}#${o}`:e;})};}function Hn(e,t,n){let r=Vn(e,n);return{html:r.html,css:r.rewriteCss(t)};}function Un(){let e=[0,90,180,270].map(e=>`<g transform="rotate(${e} 310 310) translate(3 3) scale(.59)"><path d="${qe}" fill="none" stroke="#d8b373" stroke-width="2.5" opacity=".91"/></g>`).join(``);return`<defs>
 <radialGradient id="bronze-mirror-face" r=".67" cx=".47" cy=".43">
 <stop stop-color="#1e544e"/><stop offset=".61" stop-color="#164540"/><stop offset=".93" stop-color="#142f2b"/><stop offset="1" stop-color="#10251f"/>
 </radialGradient>
 <radialGradient id="bronze-mirror-cover" r=".68"><stop stop-color="#f3ece1" stop-opacity=".07"/><stop offset=".49" stop-color="#f3ece1" stop-opacity=".20"/><stop offset=".9" stop-color="white" stop-opacity=".95"/></radialGradient>
 <linearGradient id="bronze-mirror-gilt" x1="0%" y1="8%" x2="100%" y2="92%"><stop stop-color="#6b4823"/><stop offset=".26" stop-color="#e6c586"/><stop offset=".68" stop-color="#9f783c"/><stop offset="1" stop-color="#dbb171"/></linearGradient>
 <mask id="bronze-mirror-wear" maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="620"><rect width="620" height="620" fill="url(#bronze-mirror-cover)" rx="13"/></mask></defs>
 <rect x="2" y="2" width="616" height="616" fill="url(#bronze-mirror-face)" rx="12"/>
 <g mask="url(#bronze-mirror-wear)">
 <rect width="620" height="620" filter="url(#bronze-patina)" opacity=".95"/>
 <rect width="620" height="620" filter="url(#bronze-rust)" opacity=".46"/>
 </g>
 <rect width="620" height="620" rx="12" filter="url(#bronze-grain)" opacity=".66"/>
 <g opacity=".115" fill="none" stroke="#edcd8c" stroke-width="1">
 <circle cx="310" cy="310" r="281"/><circle cx="310" cy="310" r="279"/>
 <circle cx="310" cy="310" r="265"/><circle cx="310" cy="310" r="263"/>
 </g><g opacity=".115" fill="#f6d692">${Array.from({length:84},(e,t)=>`<path transform="rotate(${(t*360/84).toFixed(3)} 310 310)" d="M310 32l2.3 6-2.3 5-2.3 -5Z"/>`).join(``)}</g>
 <rect x="3.5" y="3.5" width="613" height="613" rx="11" fill="none" stroke="url(#bronze-mirror-gilt)" stroke-width="4"/>
 <rect x="9" y="9" width="602" height="602" rx="4" fill="none" stroke="#e2bd74" stroke-width=".92" opacity=".6"/>
 ${e}`;}function Wn(e){let t=`#183c35`,n=`#fae4af`,r=`#ffe0a4`;return{...e,swatch:t,boardFill:t,boardOverlay:Un(),frame:void 0,gridExtra:void 0,lineStroke:n,lineOpacity:.79,starFill:r,starR:4.5,vars:{...e.vars,"--bd-bg":t,"--bd-line":n,"--bd-star":r}};}function Gn(e){return{...e,defs:Je,stone:({x:e,y:t,r:n,player:r,isLast:i})=>{let a=r===1?`lacquer-black`:`lacquer-red`;return`<g transform="translate(${e} ${t}) scale(${n})">
        <ellipse cx=".06" cy=".24" rx="1.13" ry="1.04" fill="url(#lacquer-shadow)"/>
        <ellipse cy=".17" rx=".91" ry=".9" fill="#2e100b" opacity=".48"/>
        <circle r=".985" fill="url(#${a}-edge)" stroke="${r===1?`#1a1010`:`#5b1911`}" stroke-width=".035"/>
        <ellipse cy="-.074" rx=".952" ry=".883" fill="url(#${a})"/>
        <ellipse cy="-.62" rx=".4" ry=".16" opacity=".28" fill="url(#lacquer-light)"/>
        ${i?`<circle r="1.085" fill="none" stroke="#ffba71" stroke-width=".085"/>`:``}
      </g>`;}};}function Kn(e){var t;let n=e.stone;return{...e,defs:`${(t=e.defs)==null?``:t}<path id="${Ye}-outline" d="${Xe}"/>`,stone:e=>{let{x:t,y:r,r:i,player:a,moveNumber:o,isLast:s,isWin:c}=e;if(o==null)return n(e);let l=a===1,u=i*1.96/20.9,d=`translate(${t} ${r}) scale(${u*(o>=100?1.34:1.19)} ${u}) translate(-16.3 -13.05)`,f=`<use href="#${Ye}-outline" transform="${d}" fill="url(#${Ye}-${l?`ink`:`core`})" stroke="${l?`#05070a`:`#8d99a1`}" stroke-width="${.6/u}"/>`;return c&&(f+=`<ellipse cx="${t}" cy="${r}" rx="${i*.94}" ry="${i*1.22}" fill="none" stroke="#e8f0f5" stroke-width="${i*.16}" opacity=".24"/>`),s&&(f+=`<ellipse class="${Ye}-pulse" cx="${t}" cy="${r}" rx="${i*.9}" ry="${i*1.16}" fill="none" stroke="url(#${Ye}-halo)" stroke-width="${Math.max(1.3,i*.13)}" opacity=".8"/>`),f;}};}function qn(e,t){return`<radialGradient id="${e}" cx=".36" cy=".23" r=".82">`+t.map((e,n)=>`<stop offset="${n/(t.length-1)}" stop-color="${e}"/>`).join(``)+`</radialGradient>`;}function Jn(e,t){var n;return((n=t.paint)==null?``:n)+`<g id="${e}-body" stroke-linejoin="round">
      <ellipse cx=".6" cy="1.9" rx="14.3" ry="14.2" fill="#241308" opacity=".23"/>
      ${t.body}
    </g>
    <g id="${e}-plain" stroke-linejoin="round" stroke-linecap="round">${t.plain}</g>`+(t.numbered?`<g id="${e}-numbered" stroke-linecap="round">${t.numbered}</g>`:``);}function Yn(e,t){let n=e?`<rect x="-15.5" y="-15.7" width="31" height="31.4" rx="2.9"`:`<circle r="16.54"`;return`${n} fill="none" stroke="#4c1914" stroke-width="${t?2.8:2.05}"/>${n} fill="none" stroke="${t?`#ffb532`:`#ffce8a`}" stroke-width="${t?1.8:1.04}"/>`;}function Xn(e){let{src:t}=e,n=t===`app-kawaii`?Q:t===`dh-lianzhu`?Ct:t===`indie-spire-day`?wt:null;if(!n)return e;let r=t+`-art-`,i=[1,2].map(e=>{let t=r+e;return Jn(t,n(e===1,t+`-fill`));}).join(``);return{...e,defs:i,selfRim:!0,selfShadow:!0,moveLabel:{scale:n===Q?.93:.91,centre:n===Q?.045:.01,black:n===Q?`#fffaf1`:n===Ct?`#fff7dc`:`#ffefc9`,white:n===Q?`#094f4d`:n===Ct?`#212e34`:`#302011`,lastBlack:n===Q?`#fff495`:`#ff9a7f`,lastWhite:`#bf2922`},stone:({x:e,y:t,r:i,player:a,moveNumber:o,isLast:s,isWin:c})=>{let l=r+a,u=o==null?`plain`:n===Q?`numbered`:null;return`<g transform="translate(${e} ${t}) scale(${i/15.5})"><use href="#${l}-body"/>`+(u?`<use href="#${l}-${u}"/>`:``)+(s||c?Yn(n===wt,!!c):``)+`</g>`;}};}function Zn(e){let t=[];for(let n of e)!(n!=null&&n.id)||!Et(n)||t.push({id:`bd-${n.id}`,src:n.id,name:n.name,group:n.group||``,sub:n.sub,swatch:n.swatch,pageBg:n.pageBg,radius:n.radius,fill:n.boardFill,get overlay(){return n.boardOverlay;},frame:n.frame,gridExtra:n.gridExtra,get lineStroke(){return n.lineStroke;},get lineW(){return n.lineW;},get lineOpacity(){return n.lineOpacity;},lineFilter:n.lineFilter,starFill:n.starFill,starR:n.starR,starOpacity:n.starOpacity,defs:n.defs,vars:n.vars,css:n.css,motions:Tt(n,`boardMotions`)});return t;}function Qn(e){let t=[];for(let n of e)!(n!=null&&n.id)||!Dt(n)||t.push(Xn({id:`st-${n.id}`,src:n.id,name:n.name,group:n.group||``,sub:n.sub,swatch:n.swatch,stone:n.stone,moveLabel:n.moveLabel,defs:n.defs,vars:n.vars,selfRim:!!n.selfRim,selfShadow:n.selfShadow,motions:Tt(n,`stoneMotions`)}));return t;}function $n(e){let t=`material.name.${e.src}`;return n(t)?r(t):e.name;}function er(e,t){let n=new Map(t.map((e,t)=>[e,t]));return e.sort((e,r)=>{var i,a;return((i=n.get(e.src))==null?t.length:i)-((a=n.get(r.src))==null?t.length:a);});}function tr(){return Ft||(Ft=er(Zn(xt),[`app-wood`,`app-amberboard`,`app-minimal`,`hard-08`,`kaya-natural`,`deep-beech`,`app-walnut`,`app-whitejade`])),Ft;}function nr(){return It||(It=er(Qn(xt),[`app-classic`,`app-flatstone`,`app-mono`,`low-matte`,`round-polish`,`app-yun`,`hard-08`,`slate-shell`,`app-ink`,`soft-onyx`,`onyx-ivory`,`warm-jade`])),It;}function rr(e){var t,n;return Rt||(Rt=Lt(tr())),(t=(n=Rt.get(e))==null?Rt.get(`app-${e}`):n)==null?ln(e):t;}function ir(e){var t,n;return zt||(zt=Lt(nr())),(t=(n=zt.get(e))==null?zt.get(`app-${e}`):n)==null?Cn(e):t;}function ar(e,t,n,r){var i,a;let{overlay:o,frame:s,gridExtra:c}=e,l=[];return e.defs&&l.push(`<defs>${e.defs}</defs>`),l.push(`<rect x="4" y="4" width="564" height="564" rx="${(i=e.radius)==null?18:i}" fill="${(a=e.fill)==null?`none`:a}"/>`),o&&l.push(`<g transform="scale(${Mt.toFixed(4)})">${o}</g>`),s&&l.push(`<g transform="scale(${Mt.toFixed(4)})">${s}</g>`),c&&t===Pt&&l.push(`<g transform="${Nt(n,r)}">${c}</g>`),l.join(``);}function or(e){var t,n;return{stroke:e.lineStroke||`#594a36`,width:(t=e.lineW)==null?1.25:t,opacity:(n=e.lineOpacity)==null?.86:n,star:e.starFill||e.lineStroke||`#594a36`,starOpacity:e.starOpacity};}function sr(e,t,n,r,i,a,o,s,c){return e.stone({x:t,y:n,r,player:i,isLast:a,isWin:o,moveNumber:s,gap:c});}function cr(e,t,n){return!n||!e.length?``:e.map(e=>e.css(t)).join(`
`);}function lr(e){return Ht.includes(e)?null:rr(e);}function ur(e){return Ut.includes(e)?null:ir(e);}return e({$:Wt,A:pn,B:en,G:tn,H:Qt,I:un,K:$t,M:gn,P:dn,Q:Gt,S:Vn,U:an,V:Xt,W:on,_:sr,a:ar,c:ir,d:nr,et:Kt,f:cr,j:hn,k:mn,l:tr,m:ur,o:or,p:lr,q:Yt,s:rr,tt:qt,u:$n,w:vn,x:Hn,z:nn}),{setters:[function(e){n=e.i,r=e.l;}],execute:function(){e(`J`,`banbu-board-designs-v1`),e(`Y`,i=`custom-board-v1-`),a=[`base`,`tint`,`grain`,`grid`,`star`,`coords`,`border`],e(`Z`,o={blend:[0,100],angle:[0,359],shade:[0,80],pattern:[0,5],strength:[0,100],scale:[40,240],direction:[0,179],weight:[50,230],opacity:[20,100],outer:[100,240],dash:[0,2],size:[0,75],visibility:[0,100],labels:[0,100],bold:[3,9],rim:[0,8],radius:[0,38],double:[0,1]}),s=Object.keys(o),c={base:`#efcd91`,tint:`#ca8744`,grain:`#82441e`,grid:`#543216`,star:`#48250f`,coords:`#623c23`,border:`#8a5629`,blend:68,angle:115,shade:13,pattern:1,strength:36,scale:114,direction:0,weight:100,opacity:91,outer:135,dash:0,size:42,visibility:100,labels:100,bold:6,rim:2,radius:18,double:0},e(`X`,{maple:c,mist:{...c,base:`#ecf1e5`,tint:`#91c2bb`,grain:`#2c6559`,grid:`#295a50`,star:`#185944`,border:`#54867d`,coords:`#2b5a50`,pattern:2,strength:40,shade:9,double:1},ocean:{...c,base:`#234962`,tint:`#091c36`,blend:96,grain:`#b7f5ec`,grid:`#b4dedc`,star:`#ffdc96`,border:`#e7c088`,coords:`#ffdea6`,pattern:4,strength:22,opacity:68,rim:2,double:1},linen:{...c,base:`#fff8e9`,tint:`#dbbf99`,grain:`#ac7452`,grid:`#705038`,star:`#a8422c`,border:`#995336`,coords:`#884a2c`,pattern:3,strength:34,direction:27,scale:90,shade:7},slate:{...c,base:`#303439`,tint:`#181b26`,grain:`#c9c4c1`,grid:`#dde2ef`,star:`#f2ad81`,border:`#88869d`,coords:`#ebdbca`,pattern:2,strength:20,opacity:60,radius:6},plain:{...c,base:`#f2f1ed`,grid:`#383c3e`,coords:`#434645`,star:`#212324`,blend:0,shade:0,pattern:0,rim:0,radius:8,weight:82,outer:115}}),e(`L`,l=`banbu-board-photos-v1`),e(`R`,165e3),u=null,d=null,f=new Map(),p=new Map(),e(`F`,m=e=>(e==null?void 0:e.dash)===1?`7 3`:(e==null?void 0:e.dash)===2?`2 2`:void 0),h=`data:image/webp;base64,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`,g=`data:image/webp;base64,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`,_=`data:image/webp;base64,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`,v=`data:image/webp;base64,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`,y=`data:image/webp;base64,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`,b=`data:image/webp;base64,UklGRjxCAABXRUJQVlA4WAoAAAAgAAAAPwIAPwIASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggTkAAANDAAZ0BKkACQAI+SSSORiKiISEgCXhQCQlpXVb0Hnu8PKXf1782///fSU//PT8CEYAvWt5ffL/n/lBPRkjJd2NP7trj+Z/17/of4vnEcs/qn/A3gagBvliAHju/bv2e9QP6V/ff2c9jj0df5D0CP1D/LewL5jP+7yZit6C//9YKwT+vsA+cnbuTy6ffe//t5ovuP/b+7/mr+v/5////6en5pH79tmT2r09+MP/74evn/V/7AL//+vd8D///T/ef0A9ECSjrhzTm1B9lKxQ0Q9VuzBEf0r9D1lGU8k/ToqvCArUP9zrEnvQHIB2zDDGA8Chh0DS0CrRbrtXKt2exyHWDzwHO7Cbpv0jLmPp66JHLLCFPdztuYa3zUqB/BmEVkV9Dw7jvuAB+1WJewSLCTFvvJaSHPCmeovJkAN1iRCIsfKSf9gS2Sf+BplnIdFr3AF2WKYDYkME3sl+89EBEsM7EiRyN+MWKifIIo6ta6ZAct5hnhaV4bHrjQI2zGCEHpblonmmk+J7AomX3EviAgxghWR/Y8ChTEW8aUreCLKKsG5zgDfGp2VXe04jtMtttwZ3UClJ2rDfFaal0CTYzqFIJZniDpbzp4FxJqEe2K1gSzWgaO3ar2xaPx176YFLFiCS3vTGnxoS4sx76Jg5Jl6Js+EIexnkW59se06or6vh0PPMXKMy4sniFkhoBuv9vYMAEV9pHUTHhx+ZsNX2Le1Fb8cMo4A7960UtuFuoNvG3DvKHkSt9ZR/gCS0P7UCC5MypBhM5oek4eza7R/xzWDSqSqJ7hb62eyWaXyicCScwx6aMIhU4NJKPCaLCv+nXC3tkgtbW5nw/N7IWWSG2wZJoqaP/DF6YVyDVJI6Mq6+Y1h2YIhgxUMEUa0x2SVWu5rKW9TNZE7kjMBCihPtGJNnl0JKM3odhiPN0Sm6/aGUY2RBvsh32a8z4L7/Evbc3RH9Q9BfR0SmSc9xBGBPPz83EwxR/qdh6ipOyJrk0C8Caf3ZVHEwN+ceCwicqPJIuSuTq/XIUgRGYGWHItd7dawRjVaiI191LdpPR3cdm/aWWOyjJlW3Nr1Z0XfUOMvXy/GSbtm/+yjnSXkeWZBFJPr+x/VdBouDarXhJtGE4O/fvRqTS2foge0ELLPID+Y4dRHY6r9yRSisosUQFdRhaLlbZpR/9y5wyudJjTblRiDGSBcMXMsIwRiHml5LzTEgcUXlRN3lxxCxtIzl4Gs1Ou72OrYPF2zzQ++xuhbdJkwTY9YCkScUcBbwOVerb56IvvQA/E131ZdhVo6AUK+hB564W6L8wXEt+qG55YcrFwyGM/tmbYazmSdatJPo0t08EVlcQM9lbAj8Co6zDuN9UEt0zkdjYuL0kjO/dW09ulQ5Sdbfv2JDSot+W0VZX0caD3R7VulNLkCa3K0dWptmQFRjT1eP7rzUwPTXyBpFVqmEjgytgwwgLQfcEQ5n1Z7gWHkVFH13XWIsdAWaFOlVJUMSwULNPXxqFyhEauKfC7uzK9xWyFCOzgvJxmnR4C8JnFAMuH/YObaT4qt2Bknu+1ffRTVFkKjrxjLNYpOJR8SQnTcXppVMPWJU/gOtw0VazH3ODZqDz92QCLUWlY3EFQHPzEg+b9qSJKwMAtgGHKHgwpFkkL9sIkspJK5KuLKvoYr0O4wmQNLqzcX93woU2LWSVv7pp+tz+HkKO77ZOHCLeyAORKSMFlvnv9gfJKe2r9GrrCEDBztZspyPyaDiZO9bjT/Tq7i05nHYQwYlm0WX8WCCVdHAzGkOww9KqubijETmFmPBHPsnGk4CkQjDrOhIS1GKjzuiHQGNReT9JoCTTER04CjFRuwmx3kNU0PySkiIe7N4UvnlQbqOjWqkszEyHUKUR32snHelnV0xJoqUcJ0vav3Bv9WZXJQ8O4PPh0rJzNZo4Qe8axt0K+I09dcLKRSOzrDuDxnIdou0ELe25OdtogGaFtJ32J0mT1qHcaMB4zYzORuKOIDWceoIlr5veHaEEgdqa1ZM2lXLVlpK/qmLk7Gc4qB/fsONWQ16BD8P18bq7kSXjHkcDgXz05/Tym9ORGPwM8zxmBkH9AP9/+y8EyAB/EZE3R+mmRtL0coGsWXWQAVemyWszkZkeLqFcRJXsp6E2DQGUEB/UeaZ40r8gIkDyIipEMthhbLIabMY7elBRq/3RnQErhm7g+wp37hLAmbuKC1T/ZuECkFjFu0OpO5b3UTfS2NbbpUPHiVbvH9b6YSVN2/ojxdNztaz4gimxTC2xLUEmoFhm4H14ZgxqmVhAtfYywSPd0PGafuoOUs5i/D33vci+0jkE0g9D9AAepcPqXsaK5vSOrMQUwQ0QpnDF64encJ5nAVUrjrP2hmNoEz7t8hvSOa2v2/MShKXv+aDHFMb4+s55WiOn9/w/9K27I7eMWSLxGjAWd69Jx2luelnHH96KohHiXb0X88H4KYBI1oCfG48TjvEXNAStOWLLfEjKJ3agpEatGppAAaeZ8wzVYGWOL6Yvgs5MqKxrIEop0wAqwTvbft1iw9MXrzx1NXUnUltQaiRW2WyNqkVht+zenait8o9IUsGF0hCyIv8gH5Q9BV0RcwXhB/cgiHNX0XtvkJVYWi+V1QRPbUmTJ0M+ApztAIZTvPtpAfB6NQgW3ugVYRnB1FHAJMMJMEGXbO+FgJpDX8IqCNx+Tif61tW5w2DoeHXEFb+8uS3dew2QX71vniLDOvjCs86tphLRjCt6yBnntHj/wAjM/hsczI6iSfHKqyFq7ECWNvuyizZunrrjtv+waA8aU7m8iEtc+EOLa9vZKEWrs8EI92sIcLeuXJOlrZSgRWod/GUVuQvD976pSBjFe3TLC2eFfCgzSIDpP1NZuCaV8nH/vM2rWOiBeMU90jZBDW9wnU9iveW3HQNFlgVwKY9JYprnRqHdfn8+Tw8EkAQqWxF+zX0r0BTCnPcMI8Uag2ZhSC6GSZ0+gE07uNH0FfG7G39lZN1Kk8PWmr0OwI/2FOVG8onaZJz4IlR2ml+Ku5tjhpZOnf2S+f04SJ1JoQvk6ideiVtolIfy/9M8NMq+49EishBv197fs123ofbZo0gcEOgGAVSmGnMDeZp32R3TPomrLwNrQSM4g9buWyTT2CgEmkAFKqaXx1el1vGNEvKgYOsjs20n+OEIi6E8wa5AAv3qBugojF4YRsOq3Cb4HHf54RPB977cFp3q8R/iRkMSIIDDp8K/JaYKjuaCuvABCCxlp3cBGLehDgNdw8GHJOkBie8SRj0E6DL7+WZXb8tyvOUYlWryYEhSnHjz7GWEZdpYBefo5luyuHVkAFWbdAOnVt0IyiApzt9Plzl7jKwYyd3VWvN+BAQD8ymho8FtOpn/TV60Qe9s2Y86KsGZ0cIRNfk9CqF3hkJrnJWNTgzkCKKYYDejxtn5lqU7q5tNMyBVx+n/xEbSZ0wmWO4+69CqnWxCZNc2F7WnD9PUqNzva9RLvomj9e9vp+PyvlmPEzZUAj0g3U4OivOTBOx7lYN/K3ib8rNXz3BhbRUm2JCGoap+vyQDjInMVVuL1ZhIbcqnqqAy5ux2Zxyp9+KbEsbMfYHddNZwiun2OiGayYq8fB4a5ZhXLF/NIpSE2Gz5dISBCBJXIyPyqsn8JnpXHizZP0hnX/jzee0fnyvczpSR6JMFWqaRIPANHMjVxEF03OtyonPQclSVOhxcyhKiR2hQ8YxknekfB75OTeV97W7Jnptk0C7amyaD6ovAlpAupLddmt76selE/fJ9bby+hWqkgpW8hbjWEgVY61NuaWQcxPsqMnq2hOT8tHFbYeipi/RhAp7DS06CO7wlE+SmPMzPoG3JWuCMVXgloEMISEzYwFhRHh1+JiBudD+RJUSlL243rzZ2XZ9oeb1sMTHdufoojWE3KAmVx5ubpbqDxQkmC7h2z/IxbIT8hmYKxKpmRAUYqSYj10B72gEFU7k6dxZH6IaFNitqWwWD5SgIkvHsz0EqB0tbog8eOxj1iOLfeE3lhVy9c0krr4mWAuS/jDeaqjc1I9dbvJX1dqvWWEE5BgphXgNC9qE1hAHPRGWJllkRSRTndvx8C2rgt6+PbrFUZ9cUGpwjylZG9STE28RTQDEnDg0QzmNOko4gbAjv8qrvGEqfsoofadtJwQGQ4LVaUZdD/0NSG94S/kL8R0YrdJnfmzUqGpw8nNHKpoMJSJ+6p5odgZRXc0VoqA4dR0IEWQchh/a3cAm0ul0G1Gn6TsViVP81/FC+Al0fo6i95WYX1zUZmJsRki7/awSJkpdHaKPM7i0EH+n5a1tQTUiFQL3El32YzSdi2a4Jmu5ypbyVrD+Gsdv1ZDco79ipz3eg8vndxLmAxTq3jymlNEEkR3mwK+4Xt2s3oKlKM69W5mxcRGOK86SsUgby2VvD76ofRhvU5yKkY0WPiwdgWn3415dvXYxo28C4cYga41KxqlD9kdgVKyNKOFxOxJN9JHrLteYvfYNqAx0FZWq5EAFqWTcEJ/fNPpyGXF9cLDFYNRCsZq5QZA21AkP4zDfPyrfk6C8Ta6bcIvayQoBw4YjSOI0Wd3bLeQ3yclsX7CIeoCEEAtB/eMLfJpFSUK2+WiVKw6ZIKpvEUYx4fdj55sOuZCEVPHmTlJFdKzuwSKrxWl9ANpyAPR5qoZNARCmT8H2959+bRbizft8l0kk8kn//6EGuIjTUx8+4iqAgWBJz8rWk+39AoOEw9EKhTsW4e7lQ2G+9lBdmjwTTGbAbbVT8l5mUDeoIT5a/CSU5sMOCQ//WpFjC5lkJ/SyaHtgAAP74f/s5ZycQkgB//8wT/bn+v39zP//xvH4FfgV+3nyY6p1aDbL7dti5K7lkntjhS7xtWNqcwOPua3wUQxoaHy5yY8h7G768Ts+UFV8e47OoK6+qQ2ldSsjHvWCyxBpjEBIx8C2IyT8Mi3hKgUGZ3g/oNi2kLoT6Fh3vLGP48lt9s0Rx0ElQmKBHozv8spVosp6G60/+ONuFw/QNrfw0r5daJ00YOVJqzIM/0bun87/qX9Lndqw/z15mprcI0Shm6idA9L7Ltew0VVz2ght7MyF06SRO4Op/RpJVBXL5MkU8cfFC8LtuiS1SH13yxtotTm9zcjJv5k6c64HbZPKItyUd7nL24TIdO1tzYAnQ1wU4To7UxQhguW+Pv8aD2mbcHxfoy/QB1Og1oEoPkISagvHGhx0OeRT/F7xByG2i0AwjL5g6ycWDT1agZZ20Zs7etfjQqAbcl51hBXxsYZy5LRs24eiGt+YLp0igGVpZy8Nvq6rlX5iiv5gOup3mHbk0GAz8EJfKzwG6z87NGG+awwB9mZYGKmZWKJK9MJyFW6UIFjoBFSkDzmVpUqbc5j51eZP7YQPxewgI69eIiyzVkN/98iGv0Oxxv5TEFretpJLT9OMCppl3qI0u4sY2DbkQEnxdYzEIeIVgqQpXUS25I/S0Qx8XtecG/KYpHdhbHZlJFU0YBwP9wYPcord0nMJT3t8z0ZCYnqGWCzbYztG9Zh+GgOJ9u5SkG7kEQzEYB0xba6BjwVVA9xR9kUBjzVlL+C3QHyhVO9jCp8SQ1QZPY4MODqnY/HauE+jfdiy5Mwttiu22A9zTN35+/aOFIw7mg5hWXSs20mL3m7CvlNbrutLRhiyT2Ezs4UmgxKCAxuMegH2uUDHck/+/iCJhl+KWHDYPMGOYzAihx1e7cL+fXPuMdHbDgKGeQ8w7dcB48/iPBryKpqNz1/uhS7BWlFODl22jc9sUts6fsN0/kAyDWi2BUSdUiraaE0NaYvzmgu0utuV3WxaMTbBUAVNLAsl/aHatuN+Uw0UdRBdbRDtXQ9NADrZ+DVi1KiWgV47O9cu0i1O0NOuuBUTjBq2I7wTpwSoo1ioI2E5/0gftRcaQ2y+Rd5bkPFFObBluNuV4ju9iLJ3i6iLlL+fT0ZPiqB+u8uvynXICBqz3KIK68RQd1EAhbr3G54dGACfYU6++wvektnT1PQjjz+IBnc1rXcfsPv5tno2XR8w2yUx2Cssb1GKRfr1a7lMI5yJq8Kg8f3Ypvja3+HSsnFBQcPn5l2l4fK2yij2U/LuCVs4IoIQ6+hqz2bClv1jYsDiRMNFhjKEHzGaJqXaRtC6zg/PmCbZkSdxGGjL7eP1SLI7ljl64vJdVVKf3MRKM5PqIV3VLE9NPjZqMuUqzr1AcbuLu/v9eE/faRtMXmYfVcSmx/JNcUPbgBPsp2r9upzm3tIgNoDR0w+zQzCxis12mh1KCboJIoE5GE3UunXLoz24u+FcElKRO7l4ObaZYmVoKVOKpmTwNzinfr1eAo8Qd3sjeFvwMCgP38wCoCmbURld9gmbHhtf6xY8znUowoWG/jC/daKzl9Bvx+yBTRFNH/Te3npiVH1hzdthnMiuJ6WrcrhwZkSPdR6bdS6n17L4Zm9o8ZKcipDyhgaJuBxhcu02sb6qWPNy8leNQyG0wpFmRUpjpE7p+Wza8tX2uitU65T8a56JjUIhyjDDWt5y1RDVdbMkqQq1X/A94j6Y5+aDIpxbx1LcITb5xpxyVGRrPnbxWq3/CNFe+/ItWUlEvkeAzw0ZV9Z3+7CsMzm4Nq54W+UWScXDGRZc4snG18/SwmjonAmMw/btzgw9/lI0pF2uYgidHizem2AVkBy08EeYIjLyjT2Dn1d0kblrMQDVbHewJqGnUY586Fjr+p19K5M54Y3mwux19O1vKhRcSpJRQ74iX+9qmFnKap3rcKdNLhOG5JbidYIaU23BHOLrBjsT+95I/HBUY/yXZjyKpeDkL9xL5zgvpA8+mz7ksSeSImeQqPWE9n1hiKs8wP2iaqSr59f0txg9s5qOOiva88lY/Gozr8UwVTS1M2tvRHInGMIWuhT5j4qCPPjAa6OqpyPz1DQuzMtrZg2SdLbxr58LYJzVu3HPC/tP7wAtWlldRLIHxAldx8F4p6g3jiZEdOv5lSSkGNm3GMmaMLBBQw9Iog5gOLquQ9kVuKT5OwoRXEA26mRZ9ifUKAk+MUPlJkqs8JmV4XQFRmhmaEp1jNnhMq0/kT4gaKih9DO6TlvWYtedFr5HIV6vx3cYE+ePJ5kWojIbyh8wWuWOtwk6UcN8KF1kijXIi4UBreGdMspcYFZbzVfy5a/SawQCN9frqh8Cvwa4xb9C502h+LSdIca5poAfoehy+bhqGeRi79CQcs7Cd16K+IJFbo31M5lHPp5RWqDjzptzyG96G5qsZhF5yia/x8oRdzhnAJZdipm09RtavH0UAuHZ5h5MZPUxKNpFcZVcGaPcjzUvbLxSBD+Jp9MWtQlJr3jQSFutj2B3UOea/Li2oPvP9cKFD3gl4iQAV0e4Ctc6DVqrz1uzJeY4c6zHWLXJNJ2/c+Y0OZ3FvG+FdMUIVwXHqMv/5hAPOunKxAL9SE8HhOa0tAl3hz1lPTGeRhWXjxh4rgx5PFum20yDupwokVMozVPOLUa4NOmOGjGCI7CH3t4N2UPdSWjIO9TIwdkVsTY1cUu0CdNf8shqhEPFnaIRaQ2Tj0Z5F/8F9d2DobofGjQuk4NCFoLjGPTb62LIWXt/Y3F7ZtMQrJefLNVadSKr9cThiAKdFt7jJZLV8G5jLgTQnIZfTCzlYshQ8f6ORFxCgI3LHEnezN3s0eXbvPfPwQ9/zfGtY32CgEm2eoUIFGEqxQkehVQJMgEHtXrTJ3CL4ervFkCyz4QrSEm6VdTXJeIxOotnjV2ARRT9rbocBMiROQR/aG3SHypP5zztjMYLcjxzPbLMFFCWc1Vx/UJ6/HslwKmAhhUZxhLGKBErTNW+JR3Qr05WRU2kf0SJYPud3VupvDz1lKXqBjkbUpT4n80uD+BgE/UQN9QZ9h5qEqHwlEc2mkx9QqIc661hRr3ydwQPlN7YtJ5qkx1MCejI9NqFfjngc0ynk2hqQr7zlPXI0khAkW31YCp7MnE4DWAdvl5Ed5DUHxAxjwcmskzLcCx2QuPglLnWVAE47HYZClz7wFUfw4BQYIfOfWPYE+6VdrlZEPkzCPvpk6rZBGFaNoBSSHqq0yVjfhGREfijIZX3pQutb33tcBa4FXngiPc8zEnxPma852tgsJDKKacIRV7qk0EekIetStps2wyiXhhe5wkW6iEAs8/GIeoIyAKSaHDvTEN85dxCJnxfufEa8voGAc1i5f6g2Pc6leopFXQguLpXWUM5XO0CLDZcmE3GXV0AxErkVJcF6cCL7ytDIro+4FOo16r4x1XZJCvrAZm1NAW7ary6ApmV6L1ed39gGsLujx4skEZZV/mx4dc2o3OFtUI63D4LuyXO8N7Rc/VMtbTBUdIJczdl6gcE6WBjr+eIw0fKUvtQrkoubDBgwPAYBDA/wM+7x8mBIUPj0Sb3lOw31Y73VdkN1RCthBmDk9x7Kj1Coj0zKG0MHty13F5oxZsTrfIOK0zVBdq/Y6rbYDaIC3OTPga/Qo+JYccutr7bHIt2nhMhhlpnRCIhGOCjdzXCuLpk44rVmyWIm4hQCQSD+1fCnLJADPYPWBT7h8eEjZ6Edq81oOTqSXyzR/DwjfGTRi8CUgqF/rH8+CaO9Si+Q5X3+fEK4IOg+f4afSLqkpdus03u1DRyNwSkxoeC3pKg38Zl1voLVK291f7C04eYu4TpdKIsoVhbONM4UeTVqBd6wyTuaLEhuDqoJN3M+6XidbHsHf7iBkcMfCNMHdnJaKaahyrULywjbcjrCjhRsSiqZaOX7maNCFMaTCywOppDoKvX8+4gZiavDMFTd7C+uCn0s2RoMDV7WDNi5MKtRVMymaar5TIxD8DQBiYWxhDUWnRlwKeHzcA/g/N9Eobv4EZdBNASzqtx4kIwlmDwZiEgWFry8grnv1xDehFsCZ8oiS3k9LWP8N1A7DAtWtn5R2ZgM+s9vdrqnKkKuhQomeujr24U7OLSDlqRo5jjXDwkkb++tyXZcbDAvMuJXwmlQnteuMMjsdszYVtb4l6f1Ihik+RUfDzETEThlwtWUQDbgFpXqk7ITEl52q3jpEwznkYKp4Z/a0mtg4GHzRRHGM1/Efc0vd76UifLpwUJ9gx06ZlnX9YLgIRqMMvcOTamlkpkb5YnD9YD2L8466z2ohNo0W8aY2DtAC/TzedrNoHZUC5h8MsHWj2BYS+N2KYoo1GsWx2Ea/uvzquAzawYlUIBEai02owyrZke+HO2b158vP51653MX2gbvWAbhTB/3LTaPqiWnpapBE9CK6uDL8QG4ZEIInHiCs1uUKeQH+CckJdNzikxOZFbfU9yX1DFeKJi+UI4BxV/XlD+SQVrLx17EUBzZItUaOhINCzs1nG4hE1R21cmChPcemdHYSRm5FhF4FDAhNivOQABvjSxgNAfk/AqZKEz/sIBuxcLnVNgM4kkO7qf5KGbub6oZDnxRZDPFRoMWM37f7VJdcBl6EN12Dq2JGtEHDpRV/ys39XcxWVtip3by3D8Q1DCaC2PVdLOPFRhbCxRJpG63H7NSFRl4VgsuiHBQaR6WTisEw035fcjFHHGYK0LZPl6m7bfAkIn0bj0UgkL92qmnguGMVru+rq72k9BJM60gxFMe4uLg3TX7p0Me+bkG59VL4CAm3lQIyo94cd7hece8TMsTNQu8cLqOWD4KccYEG7LwiTBhFl2M1bvw37kb2qmMXejHQEvZpriU//nbKjLqonPLGYqwx6C168GZVzzcMBSjAY8x+VbUBQ1ipqBexz382zzcqdWS1DQ6QACm1KjAmMdilAr2burCgjMMX3cSZa4mZw+vujOgEHjz3yY7CYyMZUza+x8b+4t23GuiZaMsFlWIkavRLaZhe+P3IajC2kwesBZwjaKv84aCJ8u2SfzMGe4WgsjJ+XN2bc5py1haAqWeZ23UD+XnqTpO/A+gY1guUbrmxA1KYMqMC5XWjJbZM7RrJp/78LKICTZxDAi+Co+hoK/jgoH5fUtG8j1Fm3uDLmKZDmsVfnZWzOiF9l3Bm+zQnyPoamqFnQM/IybGsE0jp+rcSNu//um1MG3sNuoU19L/r561o4Yo7DeNymV+PK47xxG3scU8XiU2ralL2MVadIG4LbG1wd2lVVbGHE1f6QsV+Ivxc43tXm9HQfapNWBvu1o+qYr6oG//vGP/AL+XhcktwrvlYZAatBrJbFQDPmqF41VCw0sbAkdK7XaPrII8rTBIV59N0dh+9Hs9JkpPGBJV7vrakhC/uZpGAPSMoP7fwf/IQbZQEOSEJWi+C/FT4WrS04AcCT7BVEVkkNQPFIaJfevZBdlnat7qqgGiiD8bfPh6s/9lTpeHpBo8zO1E6iscGCPkMihJN0j/UH/BlarN9e6cBiB9B5NPOFGrDe1ByqiXtKqfypUybrw+jy/MrkAQM9EajlIktyFTHcZ9zWvAMvjmtlFH4ZMmakppjiPTBNZVGaaAyqj/Kwzq60hjFYEDXGWwSKEjp0WJbcNyomefImpJuuUudpL3CSJOx+lVqrkeFlWFQnslwtXfOY7SzG7ZkHhrhkAnlxvLDbPh8qTSv1kgIOUKZm8GbY6J53LHDPIg05jsOAZ7TdZolBUVVwDSHA5nAG4VkLMpHg12ZnzMuntUpeSLos13/n/c+3GOfVnkXR3Km/iZWFbmRya48gbHIde8RMFTSpEtv0SHD4sDf7QVbFohjH30s6x4IEjrYpJMazsRb/LQwAayW8WneZ7CkAEugdldq4OiUCLUMb5qm9h8DMkctjxeNF53wODSD6mhj8gamPfpSz7onrgeCag6o8dt5qGQJ5DEfVFiH4Mx5Ny0E5LBszClwf7OWmJr3VeuofCud5ErPjm/m81cr2aOPAbFJf8exQitcSJTkfwjloAYzl41rIDntsRzj1NOmB8yCtoqjsv09H/rJzwb+Nhtqg1xoZz7Bpf1+W4m2sc09V7Fd7GosjfylifCehhdhzQ18h94Vgtg6cMDi0sMglhEbs/MR8D6mCp6HrKLxcVzLY4h0aH5X7jIoqK1u3kL0PX4TOEH8HDZcPQ3KtA4BalU3fMkg9ccPbEzVjObf3/FewjBpGKDojFFW2cb0XCqOg1J7VBBldkaKzj46zMb9zxAszfBkIuraTqJAWyjUHKdv7MIpGjcAuqaek/VUUFHHfbMM6FZAE9xNmYjHuE1mwE6L9VHeqCVTCeYrdFTv50t9d0+G7U5D4RLm9hat4gStaL84uXmzeeqAlR3l9lCPdxPSL36q2RyVcn2h6o/x5PtnGBbtC8t+A3NHU8xwja3Q5K/eGU2+CHY/r+j51m4KDKXbv5vBeTX9QgoxvT3lHd/I6Eo62IsYY6spNPl22ZInziIdtVgLWLRUiGl2xrHOjYXLe+FXAbkHoj6VjppRXNy9+QZLmAH7TDDAh+n3HcvaP1DhzF8NpAR1Q1hlO8/OtwsS+crgjhAOAQxfb0ZBroRC+fRxWYuS4W5sPoKXG05n+qXWOsBIz3WadV3ABsDrk54JcOcvGgBfWOC0qCpdbNCKJcAb5k1hI6iJlrR0U3Tkjepl0IJ3VMGs1ucNwTM4s+bO/w2NKGsmaCLzFr5Kjw8Is9N065vzJeRbpHfv4TtFDpyC1v14bKQuOkH7IHPGIeABZppPxAQ5nDmvZe6xFrKICJQ6nYGDDYSBZkXNGKLuQBBS16KHtpttY2lmtlW1FE4SpCpHqWjIyREHAKV5D1yWvG5cT7cD2c0o2yX85/4BcoGgLp+wlIv0ViWFEOiuuCpkqheHqcjouZ8wOFw3Nmm49O0dIyP8TMhrY5kDEcQbqiXRFUrnmIyNYhdAdCxpcFhG3ddtgl5AoH0G5jcjE9BegL9hFwvPlv/jvJvNg4w4i30fOBGqd9LzJsg3OQ5T+bPfzAIYiXXv7RIPt48rWvW9ilLygbwbxrAfA4QNc/QffZmly5YSu2SS5spmugGwXqIH6XZnZMzgtD/8A5FLn+CIlvBj/sXd3jPGlBU+86toWlKiPYRNoCgR5N42fzH3FfTZ2/PcSkhqFZ+UP0aefnEt5zqZ1PnK2TK75RI8u27GPLKFDke77B2/MFCZ9n/IRpFzMA3oi6e/SBIuy6q7aOdRh2ImTE2LLDCNp0iQopn53DeW0bvpMar+/J9Zdk7+NA7ACPVoab6PhJTRf9iNH4hHbh9tS2B8OA+9VlWm1f5amkvurqzrHxXqeBQFe7USTQ+91PheMPIKOgQ+jr+FU1u9fkqbrnWIYWiQBKdZge7Z+9zdRE6A8Lh8sm68h+WTEpGxapMiuMLNWucoAC7McaaU922MlYKQeWLkL8HcgYn7o0rKi5XCfeYwYATXuR3nziVtGTB2Ck1hSJXXFF1CZt0ZxZ2YqQlpe2ZC0a8ZSdvLDOIqd2rEAfrCfQ2SU5ui7edl0WIzKDGMlhEKCYGAVDrK9FSbVj4HwAkNaqCvAROPxmlQLFV359BwfMuLuheqr41rDmLCszgfUqzNSEWDSpmFpKkriylWndgKvAisPX7hKap1lpeCKT+lvvQG4fEA01pvG+X7KHtzBgT7IwJD45F+utqyTeHc2GfGh7c9I1dErJiKb165s+n9KlY7l9VWj1cfjNOrBXlLXaaMsBCohZUDjvR3qa/BM6HJJt4zeHz3RsKkX5Zif8M6p93dhA9Qp5wL3uMdCr4OnzWJUOwXdAVfyGBNlw6gaqkfNvj6cCQ1i5ht0AjULNTKde2nLELbl6uwUIHzjr85d5nfdUjMDpwQTM47pWj0hizEn+nXTU56J9/oCQWSRnnnv+e4NSfqVMik5u0uZpEzAUtUHDN7s4jCL6Izea32E0BGVcF0EcOJM/sWM11ORHLD/3ZzslscAnadBPJ+LSLL0Kw2uI/wI3moueEoQe+aeYfFJMbdvbJKiLyge/Bgzb5dh1c2GubUw4u7ka0VJFks21emUmZ1KoRQNuF0QtMkN/r7SMMIFZi8DQku5PIWLZ9VXX8nOD+78Cxp0cI78dVkW5/olEZ6/FfyVYbtrZKxavtkBd1NXKdQpLLZ2acu+Wi4YsmIzWFaccfLafVzWL5mG2wzpIZLUwoo0wRwZYXoQGKDurXO8QvYgsWMhgDVIOLxBTWkW681jKho8CpCu40clKxeSSuVwiYTbmRk+e31kpG4sj88zF7al4SRJgAR3PhbLr9Wd44KBGHITBxkJq8AOGtkUCX85FnEv5OIDn+1O5v5L4h/NjzAhPWeRgrBbu9RzHLNU8fRwAjK3q2FBqedtQx9qR7WpWzfTTgoWykdVfQwunKoqZiK1UxSMZ1l3N1HiudpGWXaE4wQNOEWZxCAmup8NjSJ7ZHpvhhaXNzM6hkiuqhtxwk9wSHt/rQui9nQ0IHtSuqwkGzQtwdlBFOK/wkhgHMQvWC6wtroOBQ//inDRAT+4RjmRCSqi8qiPO+Si2WYATPWzsX30DaevEhPZqUPXL+WPH5gTITkCuf13gteCBRTFu12ZdXE7tgnN5vJFTWb7DqemEpXY3fQqn5KO7bZ9/2RlXGMQrwITeKkdt2XTBzbeOo1S3ZTuMc4FccMg/CmLlipAfqjENYwETHQEpx4dWCrpN4g0l89YELUcc6gWip6RUZmKTe1AcfhD8pBar9mrdhsEDj0CWB8ZGv+aIrXSdzh+AepYKh87Y93pYwLM585Q+/tHMWKgucexWc1bb+bNbK3nxgHp0vlfEOrg9ptDkJEanKKcclZM0kblc+bIUlsodAb/swPUMxKauhOe/aQkwTtLCBP+LHXxayW8tToCM/5Ti1dScHWFaF6j0LgvMhj74hDYuC4ZM9IMskndgL/Ms8QuJOAqGMy7sbZHwjVk6jdO0iffk7AO9ec48oxNML/bX+9FWLsOKxkP5aK8SE7edPX/Up1HcBxqETVgnDkA57xqwopaf0Q8QXXSNM6ehWH9b/aO2440wCgOazp7qNmubV0/E1SDbcGKByLfvS8F++XnW/70AyPl/ol0nTRuSBsHryAz9K2PIxWc+j9bQD39r7pUMG7Ybpy4Jwbrvg85lpNlzahm1Bnr9shGIr8ymP9xHrumZLASBsQdCJocabZKR/7k467zB5EKlsBj+czNgCyghbzr9Vn2tXFstJGdo1CbrMJOXQi7kAJMp0rOWomaa6qZvZcOtFuTjMvOk8o5xUCStwzJwR7Dpar7s+9sJm60iMl+IvHl7mrtETa4H0mhW09xHFqzQNgwE6e6n90PwujNbYAQfYDpJ1vGdl0QD8T8jM+THeHjQOin879KDjikWejiGeEDj9JXMvUNZmyFWRIBPMtS/UP5LHTmLKChMKIvf/AzFUtPymuiHCbJRbdN6ophrwiqysayLAMWdJyBwdfUWkhU4LKZo7eNGsCwFlR0KDfehpC+1637JZiYkwTIpsiqVSspu5QZt1VriQADGGiayEhQ1SkUBqZXEUKqP0Xbh+xn+8TvCJ1Ea5FZ0YchpWwolKnVFIMEJj7mmvNpEqiWMC7BKl9tNDZj/+36g+w3ju37Cxy7hRPOTuD31Icnthyd/JDfFnajw6Lt7hi9VSSdrjVjVtgnO80jrRQsRpK1S3XAABIpZdU5DHTnlzEomr7BiCT5FididaeL9+pA4E9qmjUAKkfg2Dui6z1svlxgvlkb4DqZLVsDFtqdDqaYHZZyEqojlFEVmGa4XOMvCI/wS1z0McmRdciWcwZKKIQ8m4bvj8BebJV3vzrHl/DH/frF1NSueN/mTLy5i4Ztd/7J95dUHM9VIGdpMKKHtJcMgTEAH6WmZrLdCK2mmZID8UOZL+hzoU0jG3msFMPkPMVZxJm2FTfSw0dLNsPfmtEOWTMzAsv0XbE/mOu6vhEfC87PnMkUMaE1fD1g6NDLy1UK3mYTiS3afyd++SsSvBXUELlEyQ0LScP+2XyQ9G6KwgrutZI5P8fi/QXULzirGUzenF4d160hFf7CK39eN4lRvYHD8K6ZRdPvf4I0UnRSiUcq0+HyDHwvsZRzRS3Ez2/r8WKrFSTHyYUtYEcbfcc+eNqHTlafgtHweb++p1fQOgDKUtYd4G9ztIy4UVQZ0QV+0YGe5+KNUVFmNXnjQXmREz9KjvT46EQKsgt4MzX8q1+cjnvYqfWgq+oJEFyvMxC+YLULZvUO4SylDNnia5jl+WEMhMzzIA1o51UC/2pOtr73jNXxdOvW9dePRQHlaQonVRNDYG/MJmA2HMujpwGX49HaGlFO+1mYSgoDUuvvoCA4QPwGKj7VqORSL/7ulOSYo3vTRmshXDwCOLCck0N9+uNVXw1GWLRtBXzcI+CAsHYb0+nFGKWhU5thXKCygw+V31ZaJaqvUUASF952WrV0Gzp2UyA2uxTdSEh3lvF3N3OvtSUM0AtbCklvdoM6ID6rv21P6KdgoWlKbiRJiZMOUdewYlPiAwWXJVr4p0NCQlKWdQbZIROKnPOfuRAVNTJWtURbu0nk573OZpvyMhsZbsVW1Y14U21xFBjP4OW4gEmQLwH/GNtGcsne4L5bQb7EDa5qsj3+hXTNJCPDQJ35zG8TRtM7bcn8h+NpiQzLN0daqm7pBYHiO/QcCkHytDSPs0hzroNvU0anBNzfGZtmQSlYG2Pn6Ko/C7gdx0xUPAq5i2BRKN9LsxfC0dt1BtgC/x4Z2mNIvF23RKUePvJ6x7sD1zqIvxJ4QtshuRcBNB5TsaeR4s7OagztJ05r/hZ1Cs8ITuhlLoJM766O2CiECHdJWRH7tZePnXrA1kmCU9zxd4+9R8jhRqR6NddTkDv/8BWPlunpGLiM+yGHn7uzEKi6p2V+5ctqDu0NcSJvMPFjXtihBPv8X4zeUYbaAtTX4FaU2cERC+aOPRqtb4Hfo94DDUYz9FjzEpDEGYOq+38AonC6SVe5D8pXTuqTLubAQwwnSZ83w2TYwjqYxexBxq0iIKJu5oYwJcIb63d97eV+fLiX34OUd6zlfWvkGpsQn6unKbD/BEVAtLSR2sZ+MWgqkN7x7gIYJmJlVZCOiJsBjmiB1bIPXmYGiTSvH3J1WqUlb97DalOuMRAWAG770Fv6XjG65z1CdRx699xCjOYhHxpV52M2hBm6WamUU45AOV08iOfK25rNH91aHsMA5IQGKGtJtwsfMyQ7idGDqBYrTX9DK32HMNVfEGNqDDW0L8Y5KYv/+eYzk5uQVaLCf8p2uptmA9LcIbbS4g88jgUHXlMq6UwRbARUwquQJeX22as1Ipq+e+/ohF0prtDnechxrOW11ZMtTQ3NnDUfJPyoZmX5QUygqWS0sZ9o3zfqoUkrcx5zyZYqDfcdyU8cRNxgJVY/k6pwIu7N3kdz+SwHgxWkYIhXsYMR3ibhOW2gInyKzHIEDN9jqEvBKsiBw8h7J3FtxTuU7/Ci8ub1hfE80hd2Mef30PdSwrDRUP4kgowzvAO22dFigHAB4YyIRb7RqbMjV2o86QCZTjB/MkdeulBkgosKgK1YDg1taeR/EnZjg5+d1DKNhcyIjuZhzTELuA4DhHamZos2+jghss/TguVEBX7xm9C9bOyr9pf/dhcpPifJwZntmfrA1yMFSjAkC6UAOEMkU4HhyZ1iiugzQoGYrGrCbwGhnjbshLuyRDVaKtyQ15r9/uBlSEOmJZUsnUUkorVon8uiNd7Rz6Dj7cCtOSEUoOy6EYSep7uTDeCrLPecfG/o8ObooTwdif0NNkznf7p9E6qU6bGAPxxkFG3BYZVONodxmh1PNRR6TCrzWI7UYG+bK0ozszeKpesQBt2ZfsMcRKJivfULZh640Cwia22SP7c62tFKWHuJx7+b27lt+gOHKH9ua9cDng8N34+3byVTHYoxuGsq2M5HE7HtZhlsaZRltxTg5ksm7kaU6N4RPs7AbGnPDChMrBlIcsW/S/dZnjcmn8yb7cO0JKqid2xS4uOO3VFBch8djzMAIgYtu+h6VlCJuu+tvZGB7yvp8IAt65ZdtOaYbBcBzkEqrDuvAudV2/idDbnh4TZoUnEMHKBXgKjAxH6oAn7bHzHPYGenZP3UiS4iNxSroNf1bbT1/iyd3FvF3tOcXOKzlh8sPxI1hJPOxiLAJrZ4NWD6nl53ZlO0OgP1VLFOGPiwVglcHhtHkNe8Cb92hbLHWHyDfJtrxOM7cXzHE1CMp3m15UpfqqbYmX8QvV/3eTvQDzKu5VX2C/U2Ut5oy7835eF2iRvVWm2dzVtBncpCvnBVAty/y/hAkLGnyJxOoFtPlf1KQ8X4KHLIDjuUButTRoYRBXJZUyrIVkD3gAn1sHoyD2ygkTwBpAyL4ac9WtKWawB9ys/93J1u3qqtKcz6S/4dDpfJcZIymRBaotOIiFeUbp6bqK+aNJ9+Rv21wCvSL+sJ2hE1dH8oqTaa/XKYXjrO2eLNVBwIu4x69uzv/a0mkwLluqx9QcyKmYGjLqR3QCQPzzJ6AtlpYifikiMV5a6Ej6gLob31Zk6CjOK2ZgiDekVXAs6nWOFUEOcnwn7/yqizFkG9BAC+Y+625T4J1deUFBdccL5xjkYpVMOfoKP2CIiQsUssa1xgWGfr1k6lcP9W//IT67FjDpBmAMRMjUcWptZ2bMxQ/9WMcJ9lzpXvpO8wtxtBy75oj4YuyaXLx8WTeLK9PeX5ST0+fYcyTzRR2v4qBvDwE4mWSwgh3a4kVMoCWsvV3i3D421rAEq0EfbjRkQ1pd3E+tnbWhuwU8Hy5f/nxtLywMsyREr7SYJzU0BnkCp9kUWVGBBAx0vfGtZEexWhAeukR17qZDBwv3umlA0CzDsuVA5mOtBLxNQ9XfnT1KZoRrfBaatjmigpD+EFVYiDUAeWjGdAa0ALhD0V+R5SqYwRU5K4EGed2v0265gsb5/PGSZGsxXRYAjFevNIAhV9j7pgi7QyDhO4CqaYbNgIsJxy7hn9RQ8ayGCkG2lnkKQZe5/hHX6/Ra05A4tDC9CPWh2A5okJYE38lV3wdcLZWVMdHpUpVxPRtCPdyxEEXH2xSJ6pnrOrgAr5B19grYu9/Wfl5UJuihAqsv2/TtcPSCImmH/qBdf3WwVUlbuXjvqsZVc8NNrTFvMiDbguFKdQTuu3sac46BKTmkRd/JPd9QNdWS6lMyjCWsXDPkt92+kQAE0RrMNBZ13aw+UQYzpWVp8QgM9jmzvv85bF3NTpo06of5lf93OJEkFFNXeWtSUocb1+rqjJjv+2TBWgGwRvekIXbFcpU2rX9ru6cyEIQ3RTR88fEu2I2Bc66MoCeuaXeTwiKoAJ4kLTy/7gXFrjfPzJGbkK0OsU4GUCGyEkjeaByNihvzkPYlYApwZJe+UKVMK1ElL4u4a4Ev2r6dlYT86YuZVLVsZNB98nMZZPSgtsBaQ/tU8Tt4R7FNWK+glxuyCQMja9kJC3zRRUTXuslKDB8uOclJbAoUql4cbojvQQBhnM4BVegYtmtDa+3P1YdCbYJJTnJwFVc73jXsJniueLpAxMqBReZUFj7LkbM4FXDo12gd65GxJEUhZagTV8/acjCEchXZ6AA7+Bn23cxjh0XzfEwzO9ERs/N9W2drvrwnzyfBuX1dJ86E+d/OK4eTIT1ocxRLLQgb4IQ6XHnpfjVtgbM6L94FXfELwk6Mkgsz/G450gjr4zqN6EZvjTotGJaLliv/kx2LrNY05mFzV/78Pgh36ivUSYuxz/g8ocZQFd/dsDXedQJmcFiT+KEp0qQOVusa3/E0QqoQImICS41Yhzwh5Yed5Jc7zQuQP4NVPatFW0T2t63+8CZb+dVaoWQyJdGry8msVp3CKtUk+5koPxDJdfUE9qAa29mVOxOgOcRiXLS1jGnThdxKNKvnS8uR2FDDJ7XhBqaHnmJY4+WMRfga2bsiB0ly1QFeVW5fJDAjEtTyauZ38x2ktEQIJ/v9pGtPVU+sMTmP03a7XFiQovZzFXcFirHwuIrg4TMRj2/otLXJS4UJY/mIukU7uHzZEyu7udsQO3ek/9fomfEg7ZFGZOE+pC/VRbOCz7HqLk5fZoykVyCcYCWKeP/uw8gmKRXp7pda50GU2Y/UrKXhqVEVEbW7ATnqUp8OmN9TIyeft53nx8sNCRMMpcxxvLNYFVza7a3SyH9dIdM6rTKS6uhqOfMW0dao7pnF34yitBsJy3z3b/S5M3eNM4y0dYub9/A4RaZBYUDEZ29oLSmm11gwdUHjikkskgBRvJq+pSiXLXE91GRWgj2MdyLC4Z9lJj+sLofcd+BSC8Ra5C2f+tDcIfoxSw+j/IWq2ZoLACUJLsQiLiuJtdCJh5hhbgeY9edKuCD2pTEAlU7LaeXHCo2/EfZVQIiaUFIt6HWnQpckSZN6WiWu74bHFbPwDulpT5Gh0ekLB1H+LT38bh5lUT1DxPeUwGrl1VQj0Z7oUOA2bvADZ6sR2UzrZ2CwV0Ka1IzYoHHi2zAh1sgPdVdodJ2iECaOpVsxCR9rjy8PiiRJfe/DFaDVHpKAf5EYAoB8f9pxYSm19bNJ2gDZenTIjh13pBBwJ4eh+Sh2VFugdDXm4TaTOTQzG1YWbh6Y51+iDYo/7bigdkWb/O5TUlBUZwBloc2A3/4nYBvlItWvjV6Dt8rm5tR12MyEa2CrK794cZes9e74xDGpBic8TiBl7EbU6ydLfjxB++Ty4L1Cqbm8akOt5YeduihBv+rp9vkpMPhnHtGvfy34lZ9TqlhGyPFnQnloScL5D6AuLfZaZBnasDlltIqDr10olGhZd6//I3afyeHiIMwhGhJ/YX11X5066gH5pzhALsTwWLNEUQhN/9xcOdcDyJM4XIPuiZfAPmjXrGdcAalgUIEdhpJYX1IbIfIWq36Q0ShVgAu8YXAdNFBfyD+vLcBoxhapJyz/1DfYC2YWeKKKQstcHRi2aN1GZTGtDXQOb8nohAMFu2DPjTz81gV8FXdCsQdyf3aEV4ri06Qf88whHbrB47yltJzFS3qVdIC5idGXgZPSF5nv9ymofM/M0As4hjb8zHnow5S81a5uz/5bqJWagI5ZWqtBoL1Ki07Hfl0PJmGqWISObb0SiKLUpD/1MKQ2LrI6gshiRMgcJ75RP6Lr9GfuQZ+wzLZL7/qSzjd3uZ+K70afFfrksIsXB7m+0WWMp7rqqAXl4deGS67HbZ0a5kBfyoVTIO6gynrXaiZovolR4EjSjz3ybgKr4V9DklWNvDuvycojtevZKU6VnjOZjqtJ0JfGVar79eusVlhFj+EV2M2a60vUr7iDmH2JXhOj0pnb8xS2sNO8NRtUpdq+xn1FZylI5q86Zj+hy/M9bWvb+pN+RMjAJcu4ry5pUKy2IK2IdE/f9GI8rXYQe0TSopCGJShvhSqh7IvKTWuYbz816+01ODvS72eI+fo4ohXTNq5wD+MwjQEH06rbzHZ0EPeBfQj6X7P6RrMOobPMieRtuUfxV5QBlEp2iWvU/5oGyQdOSDtnigOS5O2WcWjmEyWVYgNs9AHfMy0cFbaeV9cFkc3LwNs6uqctwYCwbKljrzDkmiaA/VVCe9/92biJPaEWFHB9lVUwajtVH4oH/SVZCiw+117NQg7FcL9QyYSgB2drwLiIRpgnAqjeiOB36j6t6X8DA+fX8FIf9CgrwDNMnxdaTXAmmfI4FHbOpRs85baX25Z8qJiG4q1RPIAIGveYmYIx+v5pt4OB/NbBucqPqM6KQ4b8lo3kTvPf2372X1TFZd38tyOrGe63zHTfquodwGreJsGVqgt9xV3St+PeVoGo48UDoUM+B0EM+yoTJnXl456Mbas8HobY09fAqPL/Jgk0NT/eEy4sVX1THXKIn9LXWxLlvpwrzHNiS9M08PCRqpTtQFKR0OyYwoC7VlXIrvPFRsvo2VVlSLnXdpo7WqFfdu/wx7rpYRbnomc1UN/rDjtPqMVe9xWlMO78oXOHTMpSOzry2hEofq29OmsuOuhbMAgTdNANaFP3Lt3qvT0tld8BDH1AuyQetNdJoY+JXwVbogZMVGOqRk7x9mwcnW9GusHlnvqpGOc9lXrrglGhxMhKYkmx3AAaA8Hw8JkB3IL5zAtICLeAsoPIeA9+b9nUy5ypIIYbnPahARVJ1uAf39d/DcHCRt40T9Y3WRZNpnAbCGTSMCt3vwyko5sFqIC6Cr3SYKGuupgvgEkzDcbiVfsvr55lfkoS1F9cjA8qefdU1HBhZaELQamqfIY7qh4bHbslVkrfiNIFgiYeS2VMerTEVR7US6Po9R8XCw3A0ZaVvsGHVuKxJLkaBjqqurRsBjUVZAihnbxYmBz/kIQy2fhD2y7jEzgabv/7sXbx5Jo/2Oia9oSmxkfcFmmH77Lh1caRLRZWGk/E0NZH1vWkFXR7yBgPSSNjDWZJkCGAY5SHeqP0LJZWWHoXyOmsXzCoRxyrNXm7sPJpsPKqtbkZY5unMzpdVvDRx7iDBbB7kd9x8mZjF7TmbFa8KgFy/OpXRtJhmAcfSdKxX+5tjUQJhKafxhfr+hSuRP4TscqGaagsakpMU9MtJk5K0FcKSBaMZG88ssvmMEcM/zuVmdvlEdC+BAFeSMV5qcVffJuDbpO519HiiIHOO+1aJ0IH/XoyTn1Ql87vg8pgnnjaIwO6lRaw+Svm9U8sZ44+SoOBSC4J3OMaprZsJXhQ6Ytbd8tbnCxa1SdcLsbpRccue3idtpE2a1VNL/hdtEx9tjkl+uteuK/a1sVSzRdqt43HJGqvoEoLKwguB+pESK+EkzefdJR7jP/XbkUpn4Fk6lcdawkPYIDu/RVCkqa4iT/oaFnMB9a76kC0j8ec5QqHcqcvOT2LNsSD9prFu6Y1hmi/0yitPBuP63eK09BPwKFJHktfILsJzR9VVd7+hePRtOSs4YqNUWE0VJi4RBhSQq37sBfPZDshtJiKkfelLi2ZSXdiANl6HwglgRrZmjvXlViiMgvRmX1DE5Us+Dp0q2Q7m/V1+3UGQsc2lwTAOQ+Fb5xyDqF/V2Z+NSxFQUE3d3PrfwA17DBL5mZGi3ZRGrtZhu1tAXkN+dBhxORUdQzHuYL2I2AAAAA=`,e(`E`,`custom-stone-v1-`),e(`T`,`banbu-stone-designs-v1`),e(`O`,x={spec:[0,220,100],spot:[20,220,100],angle:[-180,180,0],halo:[0,100,0],range:[5,90,34],bounce:[0,220,100],density:[0,200,100],offset:[0,300,100],blur:[10,250,100],depth:[0,200,100],scale:[75,112,100],tone:[-60,60,0],heat:[-100,100,0],contrast:[50,160,100],saturation:[0,200,100],shadowAngle:[-180,180,0],rim:[0,12,0],finish:[0,2,0],auto:[0,1,1]}),e(`D`,S=[`base`,`shine`,`glow`,`shadow`,`edge`,`number`]),C=Object.keys(x),w=Object.fromEntries(C.map(e=>[e,x[e][2]])),e(`N`,T={silk:{b:$(!0,{spec:72,spot:119,bounce:63}),w:$(!1,{spec:85,spot:128,bounce:79})},ink:{b:$(!0,{base:`#17181b`,spec:0,bounce:0,depth:0,density:0}),w:$(!1,{base:`#fcfcfa`,spec:0,bounce:0,depth:0,density:0})},ocean:{b:$(!0,{base:`#154763`,shine:`#b5efff`,edge:`#0c293e`,halo:40,spec:125}),w:$(!1,{base:`#d3ede6`,edge:`#508a8d`,halo:30,glow:`#90e7d8`,finish:1})},garnet:{b:$(!0,{base:`#792131`,edge:`#471a28`,shine:`#ffe1be`,spec:150,spot:78,finish:1}),w:$(!1,{base:`#f2cd88`,edge:`#98602f`,shine:`#fff8de`,rim:2,depth:117})},"onyx-ivory":{b:$(!0,{base:`#0d1013`,spec:78,spot:97,halo:25,range:28,bounce:50}),w:$(!1,{base:`#e9e9da`,finish:1,spec:62,spot:135,bounce:50,depth:92})},"round-polish":{b:$(!0,{base:`#111418`,finish:2,spec:71,spot:95,bounce:118,depth:81,shadow:`#201104`}),w:$(!1,{base:`#e4e4e4`,finish:2,shadow:`#201104`})}}),ee=e=>Math.max(0,Math.min(255,Math.round(e))),E=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),D=e=>`#`+e.map(e=>ee(e).toString(16).padStart(2,`0`)).join(``),O=e=>e[0]*.213+e[1]*.715+e[2]*.072,k=new Map(),A=(e,t,n=50,r=50,i=50)=>`<radialGradient id="${e}" cx="${n}%" cy="${r}%" r="${i}%">`+t.map(([e,t,n=1])=>`<stop offset="${e}%" stop-color="${t}" stop-opacity="${n}"/>`).join(``)+`</radialGradient>`,j=(e,t,n,r,i,a=1,o=0)=>`<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}" fill="${i}" opacity="${a}" transform="rotate(${o} ${e} ${t})"/>`,te=(e,t,n=1)=>`<g opacity="${Math.min(1,t)}">${e}</g>`+(t>1?`<g opacity="${Math.min(1,(t-1)*n)}">${e}</g>`:``),ne=new Map(),re=11,ie=[wn(`kaya-natural`,`榧木本色`,`#e8b771`,y),wn(`deep-beech`,`深榉木盘`,`#cb8f59`,b),Dn(`low-matte`,`薄型磨砂`,`薄边`,4,[h,g]),Dn(`round-polish`,`圆润亮面`,`高光`,re,[_,v])],ae=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),M=e=>`url(#${e})`,oe=e=>e.split(` `).map(e=>{let[t,n,r]=e.split(`:`);return`<stop offset="${t}%" stop-color="#${n}"${r?` stop-opacity="${r}"`:``}/>`;}).join(``),N=(e,t,n=33,r=24,i=78)=>`<radialGradient id="${e}" cx="${n}%" cy="${r}%" r="${i}%">${oe(t)}</radialGradient>`,se=(e,t,n,r=1)=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" opacity="${r}" stroke-linecap="round"/>`,P=(e,t,n=0,r=`none`,i=0)=>`<circle cy="${n}" r="${e}" fill="${t}" stroke="${r}" stroke-width="${i}"/>`,ce=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),le=e=>N(e+`shade`,`0:140e0b:.49 69:140e0b:.37 100:140e0b:0`,50,50,50),ue=(e,t)=>`<ellipse cx="${t*.55}" cy="${t}" rx="105" ry="102" fill="${M(e+`shade`)}"/>`,de=Sn(T[`onyx-ivory`],`onyx-ivory`,`乌玉米白`),fe=[{...de,id:de.src,swatch:`#23272b`,sub:`乌玉黑与柔光米白`},Mn(),Nn(),kn(`slate-shell`,`玄石月贝`,`双凸`,`#31333a`,(e,t)=>{let n=e?`0:6f7477 23:363b42 48:161a21 80:05080d 91:121720 100:2d3540`:`0:ffffff 36:fffef5 58:f9f2de 78:e1d5bd 95:a3927e 100:fff7d8`,r=e?``:ae(15,e=>{let t=-94+e*13;return se(`M-127 ${t} q87 ${33-e*1.7} 260 -12`,e%3?`#b9a083`:`#fff`,e%2?1.3:3,e%3?.27:.69);});return[le(t)+N(t+`dome`,n,33,25,81)+N(t+`shine`,e?`0:f3fcff:.55 47:cfdeee:.19 100:9cacc7:0`:`0:ffffff:.95 100:ffffff:0`,50,50,50)+(e?``:`<clipPath id="${t}clip">${P(96,`#fff`)}</clipPath>`),ue(t,15)+P(98,M(t+`dome`),0,e?`#0b0e17`:`#9b917f`,2)+(e?``:`<g clip-path="${M(t+`clip`)}"><g transform="rotate(-28)">${r}</g></g>`)+`<ellipse cx="-33" cy="-55" rx="60" ry="26" transform="rotate(-29 -33 -55)" fill="${M(t+`shine`)}"/>`+se(`M-81 -40Q-56 -84 -6 -90`,`#ffffff`,3.6,e?.39:.94)+se(`M69 53Q45 85 4 88`,e?`#71869d`:`#ffffed`,3,.47)];}),kn(`kiln-fleck`,`粗陶砂釉`,`哑光颗粒`,`#583935`,(e,t)=>{let n=e?[`#b3826c`,`#170e15`,`#dba06c`]:[`#b78c6e`,`#e2c1a8`,`#886043`];return[le(t)+N(t+`clay`,e?`0:674c4b 55:473034 85:241a22 100:67433b`:`0:fff6d7 64:f9e6bd 88:c6986d 100:ffe8b6`,38,31,73)+`<pattern id="${t}grain" width="81" height="81" patternUnits="userSpaceOnUse">${On(34,26,81,2.2,n)}</pattern>`,ue(t,8)+P(97,M(t+`clay`),0,e?`#2d1c1c`:`#936347`,3)+`<g opacity=".58">${P(95,M(t+`grain`))}</g>`+se(`M-86 -21Q-76 -65 -31 -82`,e?`#dfb39b`:`#ffffee`,4,.47)];})],e(`C`,pe=[...fe,...ie]),me=[[`folio-b22`,`B22`,`青绿绢山`,`千里青峦 · 国风`,`T25 · B22 · 千里青峦 · 国风`,25],[`folio-b23`,`B23`,`朱漆宫阙`,`朱阙丹宸 · 国风`,`T26 · B23 · 朱阙丹宸 · 国风`,26],[`folio-b24`,`B24`,`疏梅雪岸`,`寒江落梅 · 国风`,`T27 · B24 · 寒江落梅 · 国风`,27],[`folio-b27`,`B27`,`星环轨道`,`绕行土星 · 炫酷`,`T30 · B27 · 绕行土星 · 炫酷`,30],[`folio-b29`,`B29`,`碳纤机甲`,`重装机库 · 炫酷`,`T32 · B29 · 重装机库 · 炫酷`,32],[`folio-t01-b`,`T01-B`,`墨青竹影`,`竹影夜渡 · 江湖`,`T01 · T01-B · 竹影夜渡 · 江湖`,1],[`folio-t02-b`,`T02-B`,`榧木柾目`,`棋院午后 · 实战`,`T02 · T02-B · 棋院午后 · 实战`,2],[`folio-t03-b`,`T03-B`,`酒红髹漆`,`金缮漆夜 · 质感`,`T03 · T03-B · 金缮漆夜 · 质感`,3],[`folio-t04-b`,`T04-B`,`手工棉宣`,`朱白印谱 · 风格化`,`T04 · T04-B · 朱白印谱 · 风格化`,4],[`folio-t06-b`,`T06-B`,`月灰素面`,`留白 · 极简`,`T06 · T06-B · 留白 · 极简`,6],[`folio-t08-b`,`T08-B`,`紫暮渐层`,`落日磁带 · 复古`,`T08 · T08-B · 落日磁带 · 复古`,8],[`folio-t09-b`,`T09-B`,`靛蓝斜纹`,`蓝染布局 · 织物`,`T09 · T09-B · 蓝染布局 · 织物`,9],[`folio-t10-b`,`T10-B`,`白砂涟漪`,`枯山水 · 静物`,`T10 · T10-B · 枯山水 · 静物`,10],[`folio-t11-b`,`T11-B`,`苔绿点阵`,`八位机房 · 像素`,`T11 · T11-B · 八位机房 · 像素`,11],[`folio-t12-b`,`T12-B`,`浅薄荷格`,`青梅苏打 · 清新`,`T12 · T12-B · 青梅苏打 · 清新`,12],[`folio-b10`,`B10`,`枣木暖纹`,`老馆对坐 · 实战`,`T13 · B10 · 老馆对坐 · 实战`,13],[`folio-b11`,`B11`,`金丝楠`,`云子棋室 · 传统`,`T14 · B11 · 云子棋室 · 传统`,14],[`folio-b13`,`B13`,`远山夜渡`,`孤舟夜渡 · 江湖`,`T16 · B13 · 孤舟夜渡 · 江湖`,16],[`folio-b14`,`B14`,`松烟长卷`,`水墨松间 · 写意`,`T17 · B14 · 水墨松间 · 写意`,17],[`folio-b21`,`B21`,`藤萝暮紫`,`春日茶点 · 轻松`,`T24 · B21 · 春日茶点 · 轻松`,24],[`folio-h19`,`H19`,`铜镜 · 浅金提线`,`手绘`,`H19 · 手绘`,19]],he=[[`folio-s23`,`S23`,`玄金宫扣`,`朱阙丹宸 · 国风`,`T26 · S23 · 朱阙丹宸 · 国风`,26],[`folio-s24`,`S24`,`墨梅与红萼`,`寒江落梅 · 国风`,`T27 · S24 · 寒江落梅 · 国风`,27],[`folio-s25`,`S25`,`宝相莲珠`,`莲华藻井 · 国风`,`T28 · S25 · 莲华藻井 · 国风`,28],[`folio-s27`,`S27`,`日蚀与月晕`,`绕行土星 · 炫酷`,`T30 · S27 · 绕行土星 · 炫酷`,30],[`folio-s29`,`S29`,`锁扣动力芯`,`重装机库 · 炫酷`,`T32 · S29 · 重装机库 · 炫酷`,32],[`folio-t01-s`,`T01-S`,`乌金与月白`,`竹影夜渡 · 江湖`,`T01 · T01-S · 竹影夜渡 · 江湖`,1],[`folio-t02-s`,`T02-S`,`乌石与蛤碁石`,`棋院午后 · 实战`,`T02 · T02-S · 棋院午后 · 实战`,2],[`folio-t03-s`,`T03-S`,`黑漆与螺钿`,`金缮漆夜 · 质感`,`T03 · T03-S · 金缮漆夜 · 质感`,3],[`folio-t04-s`,`T04-S`,`阴阳篆印`,`朱白印谱 · 风格化`,`T04 · T04-S · 朱白印谱 · 风格化`,4],[`folio-t09-s`,`T09-S`,`缝线布扣`,`蓝染布局 · 织物`,`T09 · T09-S · 蓝染布局 · 织物`,9],[`folio-t11-s`,`T11-S`,`方糖像素`,`八位机房 · 像素`,`T11 · T11-S · 八位机房 · 像素`,11],[`folio-t12-s`,`T12-S`,`青梅与蜜桃`,`青梅苏打 · 清新`,`T12 · T12-S · 青梅苏打 · 清新`,12],[`folio-s12`,`S12`,`扁圆柔光`,`清晨对局 · 耐看`,`T15 · S12 · 清晨对局 · 耐看`,15],[`folio-s13`,`S13`,`玄铁月石`,`孤舟夜渡 · 江湖`,`T16 · S13 · 孤舟夜渡 · 江湖`,16],[`folio-s14`,`S14`,`朱墨圈叉`,`水墨松间 · 写意`,`T17 · S14 · 水墨松间 · 写意`,17],[`folio-s16`,`S16`,`乌木与象牙`,`案上檀香 · 沉稳`,`T19 · S16 · 案上檀香 · 沉稳`,19],[`folio-s19`,`S19`,`木刻墨子`,`棋谱旧笺 · 古谱`,`T22 · S19 · 棋谱旧笺 · 古谱`,22],[`folio-s20`,`S20`,`漆点花押`,`秋庭一局 · 诗意`,`T23 · S20 · 秋庭一局 · 诗意`,23],[`folio-s21`,`S21`,`樱饼棋子`,`春日茶点 · 轻松`,`T24 · S21 · 春日茶点 · 轻松`,24],[`folio-h05`,`H05`,`卡哇伊 · 奶糖猫爪`,`手绘`,`H05 · 手绘`,5],[`folio-h09`,`H09`,`纸牌 · 藏书票`,`手绘`,`H09 · 手绘`,9],[`folio-h12`,`H12`,`大漆 · 朱砂提亮`,`手绘`,`H12 · 手绘`,12],[`folio-h13`,`H13`,`大漆 · 金缮漆器`,`手绘`,`H13 · 手绘`,13],[`folio-h14`,`H14`,`手写勾叉 · 签字笔`,`手绘`,`H14 · 手绘`,14],[`folio-h15`,`H15`,`手写勾叉 · 彩铅`,`手绘`,`H15 · 手绘`,15],[`folio-h16`,`H16`,`雪晶 · 琉璃霜花`,`手绘`,`H16 · 手绘`,16],[`folio-h17`,`H17`,`雪晶 · 冰裂玉`,`手绘`,`H17 · 手绘`,17],[`folio-h18`,`H18`,`雪晶 · 六瓣雪`,`手绘`,`H18 · 手绘`,18],[`folio-h20`,`H20`,`棋魂 · 墨圈藏火`,`手绘`,`H20 · 手绘`,20]],ge=[[`#112c2d`,`#36564d`,`#efdb9c`,`#0a121b`,`#e5f3d9`],[`#e1a95e`,`#f0c688`,`#442a16`,`#171619`,`#fff6da`],[`#2e101d`,`#702c32`,`#e3bb81`,`#160d22`,`#ffe9e9`],[`#f3e5c9`,`#dfd0af`,`#6a5037`,`#292523`,`#b63722`],[`#9ec8be`,`#d4e6d7`,`#304c4f`,`#162e68`,`#faf9e9`],[`#ebede9`,`#e8ebe7`,`#4c5851`,`#21282c`,`#ffffff`],[`#ebcd92`,`#d79e52`,`#58351d`,`#0c505b`,`#fcf3d9`],[`#392e58`,`#915372`,`#ffcdb0`,`#1f1a42`,`#ffad65`],[`#122d51`,`#305888`,`#d6e3e4`,`#131b31`,`#efe5ce`],[`#c5bfb0`,`#e5dece`,`#514e43`,`#343537`,`#f4f3ec`],[`#aec48a`,`#809e6d`,`#27392f`,`#172b2b`,`#eef7c7`],[`#beebdf`,`#f3efcd`,`#466360`,`#167458`,`#ffaba0`]],_e=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,F=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),I=(e,t=``)=>`<path d="`+e+`" `+t+`/>`,L=(e,t,n=1,r=1)=>I(e,`fill="none" stroke="`+t+`" stroke-width="`+n+`" opacity="`+r+`"`),R=(e,t,n,r,i=``)=>`<circle cx="`+e+`" cy="`+t+`" r="`+n+`" fill="`+r+`" `+i+`/>`,z=(e,t,n=1,r=``)=>R(0,0,e,`none`,`stroke="`+t+`" stroke-width="`+n+`" `+r),ve=(e,t,n,r=`linearGradient`)=>`<`+r+` id="`+e+`" `+n+`>`+t.map(([e,t,n=1])=>`<stop offset="`+e+`" stop-color="`+t+`" stop-opacity="`+n+`"/>`).join(``)+`</`+r+`>`,ye=(e,t,n,r,i=1)=>F(e,()=>R(+(t()*n).toFixed(1),+(t()*n).toFixed(1),+(.24+t()*i).toFixed(2),r[Math.floor(t()*r.length)])),be=(e,t=``)=>`<rect width="572" height="572" fill="`+e+`" `+t+`/>`,B=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),xe=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,Se=Math.round,V=e=>+e.toFixed(2),Ce=e=>Math.cos(e*Math.PI/180),we=e=>Math.sin(e*Math.PI/180),Te=(e,t,n=0,r=0)=>V(n+e*Ce(t))+` `+V(r+e*we(t)),H=(e,t=0,n=0,r=0,i=1,a=1)=>`<g transform="translate(`+V(t)+` `+V(n)+`) rotate(`+V(r)+`) scale(`+V(i)+`)" opacity="`+V(a)+`">`+e+`</g>`,U=(e,t,n=`none`,r=1,i=1)=>`<path d="`+e+`" fill="`+t+`" stroke="`+n+`" stroke-width="`+r+`" opacity="`+i+`" stroke-linejoin="round" stroke-linecap="round"/>`,W=(e,t,n=1,r=1)=>U(e,`none`,t,n,r),G=(e,t,n,r,i=`none`,a=1,o=1)=>`<circle cx="`+V(e)+`" cy="`+V(t)+`" r="`+V(n)+`" fill="`+r+`" stroke="`+i+`" stroke-width="`+a+`" opacity="`+o+`"/>`,Ee=(e,t,n,r,i,a=1,o=0)=>`<rect x="`+e+`" y="`+t+`" width="`+n+`" height="`+r+`" fill="`+i+`" opacity="`+a+`" rx="`+o+`"/>`,K=(e,t,n=1,r=1)=>W(`M`+e+` `+e+`h`+(572-e*2)+`v`+(572-e*2)+`H`+e+`Z`,t,n,r),De=(e,t,n=-90,r=1)=>B(e,i=>(i?`L`:`M`)+Te(t*(i%2?r:1),360*i/e+n))+`Z`,Oe=(e,t,n=!1,r=``)=>{let i=n?`radialGradient`:`linearGradient`;return`<`+i+` id="`+e+`" `+(r||(n?`cx=".48" cy=".45" r=".72"`:`x2="0" y2="1"`))+`>`+t.map((e,n)=>`<stop offset="`+n/(t.length-1)+`" stop-color="`+e+`"/>`).join(``)+`</`+i+`>`;},ke=(e,t,n,r,i,a)=>B(e,o=>H(U(`M0 0Q-`+n+` -`+t*.57+` 0 -`+t+`Q`+n+` -`+t*.57+` 0 0`,o%2?i:r,a,t*.044),0,0,360*o/e)),Ae=(e,t,n)=>B(5,n=>H(G(0,-5,4,e,t,.5),0,0,n*72))+G(0,0,2,n),je=(e,t,n,r,i=1)=>B(e,a=>H(W(`M0 `+t+`v`+n,r,i),0,0,360*a/e)),q=(e=0)=>W(`M-55 4H21Q37 4 36-6C36-19 15-15 19-7Q20-3 25-5M10-1H-32M16-1C5-10 0-9 0-18C0-29 21-31 24-18Q10-24 8-16M0-11Q-12-21-18-12Q-20-7-15-7M-8 9H67`,e?`#ffddb0`:`#fff5c9`,1.7),J=`#ffe09b`,Y=`#fff9e1`,Me=Bn(),Ne=[],(()=>{let e=`bronze`,t=t=>`${e}-${t}`;Ne.push({id:e,name:`青铜锈绿 · 出土铜镜`,swatch:`#2a4a3f`,pageBg:`#141f1b`,vars:{"--bd-bg":`#2a4a3f`,"--bd-line":`#8a7a3a`,"--bd-star":`#b89a4a`,"--st-black":`#14141a`,"--st-white":`#ece3cc`,"--ui-accent":`#8a7a3a`,"--bd-radius":`14px`},defs:`
      <!-- 盘底主渐变：中心略亮（青铜镜磨亮区）→ 边缘深绿暗 -->
      <radialGradient id="${t(`base`)}" cx="50%" cy="46%" r="72%">
        <stop offset="0" stop-color="#33584a"/>
        <stop offset=".55" stop-color="#2a4a3f"/>
        <stop offset="1" stop-color="#1c352d"/>
      </radialGradient>

      <!-- 边缘压暗：古铜镜四周磨损氧化更深 -->
      <radialGradient id="${t(`edge`)}" cx="50%" cy="50%" r="72%">
        <stop offset="0" stop-color="#000000" stop-opacity="0"/>
        <stop offset=".78" stop-color="#0a1a14" stop-opacity="0"/>
        <stop offset="1" stop-color="#081410" stop-opacity=".55"/>
      </radialGradient>

      <!-- 青绿锈斑（verdigris）：feTurbulence 噪声 → 固定青绿半透明色块 -->
      <filter id="${t(`patina`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="4" seed="7" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.30
          0 0 0 0 0.52
          0 0 0 0 0.44
          0 0 0 0.85 0"/>
      </filter>

      <!-- 棕褐锈斑：另一组噪声 seed，铁锈色 -->
      <filter id="${t(`rust`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" seed="21" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.45
          0 0 0 0 0.30
          0 0 0 0 0.16
          0 0 0 0.7 0"/>
      </filter>

      <!-- 细颗粒：铜器表面磨砂质感，低透明度 -->
      <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope=".09" intercept="0"/></feComponentTransfer>
      </filter>

      <!-- 黑子：深铁黑带冷灰金属高光（左上光源） -->
      <radialGradient id="${t(`blackStone`)}" cx="35%" cy="28%" r="75%">
        <stop offset="0" stop-color="#4a4a55"/>
        <stop offset=".18" stop-color="#30303a"/>
        <stop offset=".42" stop-color="#1a1a22"/>
        <stop offset=".75" stop-color="#0e0e14"/>
        <stop offset="1" stop-color="#06060a"/>
      </radialGradient>

      <!-- 白子：米白象牙，边缘做旧暖黄（像旧白玉/骨白棋子） -->
      <radialGradient id="${t(`whiteStone`)}" cx="35%" cy="28%" r="75%">
        <stop offset="0" stop-color="#fdf8e8"/>
        <stop offset=".3" stop-color="#f0e6cc"/>
        <stop offset=".65" stop-color="#d8c8a0"/>
        <stop offset="1" stop-color="#a89060"/>
      </radialGradient>
    `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="14" filter="url(#${t(`patina`)})" opacity=".5" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="14" filter="url(#${t(`rust`)})" opacity=".42" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="14" filter="url(#${t(`grain`)})" opacity=".45" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${t(`edge`)})" pointer-events="none"/>
    `,frame:`
      <rect x="3" y="3" width="614" height="614" rx="14" fill="none" stroke="#1a1410" stroke-width="4" opacity=".7"/>
      <rect x="9" y="9" width="602" height="602" rx="10" fill="none" stroke="#8a7a3a" stroke-width="1.2" opacity=".55"/>
    `,gridExtra:`
      <rect x="46" y="46" width="528" height="528" fill="none" stroke="#6b5d2e" stroke-width="1.3" opacity=".65"/>
    `,lineStroke:`#8a7a3a`,lineW:1.3,lineOpacity:.78,starFill:`#b89a4a`,starR:3.2,stone:({x:e,y:n,r,player:i,isLast:a,isWin:o})=>{let s=`<circle cx="${e}" cy="${n}" r="${r}" fill="url(#${t(i===1?`blackStone`:`whiteStone`)})" stroke="${i===1?`#08080c`:`#8a7442`}" stroke-width="0.8" stroke-opacity=".7"/>`;return a&&(s+=`<circle cx="${e}" cy="${n}" r="${r+1.8}" fill="none" stroke="#d4af5a" stroke-width="1" opacity=".6"/>`),o&&(s+=`<circle cx="${e}" cy="${n}" r="${r+3.2}" fill="none" stroke="#e8c870" stroke-width="1.6" opacity=".95"/>`),s;}});})(),Pe=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,Pe.push(t);}}),t=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;(()=>{let n=`soul-inkflame`,r=`${n}-pulse`,i=`${n}-mist`,{P:a,push:o}=e(n);o({name:`棋魂 · 黑白水墨`,sub:`墨青石盘 + 湿雾流动 + 魂火双子`,group:`随画风`,swatch:`#4a5157`,pageBg:`#0b0e11`,radius:14,vars:{"--bd-bg":`#444a50`,"--bd-line":`#a4acb3`,"--bd-line2":`#6f7880`,"--bd-star":`#cdd6dd`,"--bd-frame":`#848d95`,"--st-black":`#0a0d0e`,"--st-white":`#f7fafc`,"--ui-accent":`#9aa7b0`,"--ui-bg":`#12161a`,"--ui-ink":`#e9eef2`,"--ui-muted":`#9aa7b0`,"--ui-line":`#2f3941`,"--bd-radius":`14px`},defs:`
        <!-- 盘面：墨青石（四档渐变）。比上一版亮半档、冷半档 —— 参考图里
             盘就是"比背景亮三四档的中性灰"，压暗它等于把主体埋进墨里。 -->
        <linearGradient id="${a(`board`)}" x1="0" y1="0" x2=".72" y2="1">
          <stop offset="0" stop-color="#5b6167"/><stop offset=".38" stop-color="#4d535a"/>
          <stop offset=".74" stop-color="#41474d"/><stop offset="1" stop-color="#383e44"/>
        </linearGradient>
        <!-- 中央气眼：**多档渐隐**（上一版只有两档，边缘有一圈看得见的界，
             就是"不通透"的来源之一）。 -->
        <radialGradient id="${a(`spot`)}" cx="50%" cy="44%" r="66%">
          <stop offset="0" stop-color="#8d99a3" stop-opacity=".30"/>
          <stop offset=".42" stop-color="#6f7981" stop-opacity=".16"/>
          <stop offset=".72" stop-color="#545b62" stop-opacity=".06"/>
          <stop offset="1" stop-color="#2b2f34" stop-opacity="0"/>
        </radialGradient>
        <!-- 湿雾：飘在盘面上那一层的填充。极淡（中心 .18），只在掠过时看得见。 -->
        <radialGradient id="${a(`mist`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#e8eff5" stop-opacity=".18"/>
          <stop offset=".48" stop-color="#dbe4ec" stop-opacity=".095"/>
          <stop offset="1" stop-color="#cfd9e2" stop-opacity="0"/>
        </radialGradient>
        <!-- 顶部透光：光从上面来才有体积感 —— 只压在盘的上缘 130px 内。 -->
        <linearGradient id="${a(`rim`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cdd6de" stop-opacity=".14"/>
          <stop offset=".55" stop-color="#b9c3cc" stop-opacity=".05"/>
          <stop offset="1" stop-color="#aab4bd" stop-opacity="0"/>
        </linearGradient>
        <!-- 湿墨晕：两团极淡的墨，让石头不是一块均匀的塑料板 -->
        <radialGradient id="${a(`wash`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#0d1114" stop-opacity=".22"/>
          <stop offset=".55" stop-color="#0d1114" stop-opacity=".10"/>
          <stop offset="1" stop-color="#0d1114" stop-opacity="0"/>
        </radialGradient>
        <!-- 盘面石纹：横向长弧，像石头上的水痕。压得极淡。 -->
        <pattern id="${a(`grain`)}" width="180" height="150" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#b3bfc7" stroke-linecap="round">
            <path d="M6 34c46-13 92-11 138 3" stroke-width="1.5" opacity=".055"/>
            <path d="M20 88c52-16 96-9 146 6" stroke-width="1.1" opacity=".038"/>
            <path d="M2 128c40-10 82-12 122 1" stroke-width="1.3" opacity=".034"/>
            <path d="M96 16c30-6 58-4 84 6" stroke-width=".9" opacity=".042"/>
            <path d="M64 62c34-11 66-7 96 4" stroke-width="1.2" opacity=".03"/>
          </g>
        </pattern>
        <!-- 四角暗角：这一版**大幅收手**（.46 → .26，起步 .56）。
             上一版靠它"收视线"，代价是整块盘被压成一坨死灰 —— 那正是
             用户说的"不够通透"。现在只留最外一圈。 -->
        <radialGradient id="${a(`vign`)}" cx="50%" cy="46%" r="78%">
          <stop offset=".56" stop-color="#101418" stop-opacity="0"/>
          <stop offset=".82" stop-color="#0e1216" stop-opacity=".10"/>
          <stop offset="1" stop-color="#0a0d10" stop-opacity=".26"/>
        </radialGradient>
        <!-- 黑子：近黑（在灰盘上边界清楚）。留一点冷灰的高光，
             否则整枚子是一块死黑、没有"子是圆的"的体积感。 -->
        <radialGradient id="${a(`ink`)}" cx="34%" cy="28%" r="82%">
          <stop offset="0" stop-color="#3d464d"/><stop offset=".3" stop-color="#1a2025"/>
          <stop offset=".72" stop-color="#0b0e11"/><stop offset="1" stop-color="#06080a"/>
        </radialGradient>
        <!-- 黑子里的**内火**：实心 + 硬边。
             ⚠ 别改回"淡到边缘透明度归零"的写法 —— 那样边界糊掉，
             肉眼读到的就是"内火和外轮廓连在一起"（用户原话「没有一段隔离的距离」）。
             所有 stop 都不带 stop-opacity，最后一档也必须是不透明的。
             ⚠ 这一版把中心从纯白压到 #f2f7fb：手数（#f2f6f9 + 墨色描边）
             正好压在它上面，纯白底会把手数的描边吃掉一圈。 -->
        <radialGradient id="${a(`inkCore`)}" cx="44%" cy="30%" r="74%">
          <stop offset="0" stop-color="#f2f7fb"/><stop offset=".52" stop-color="#e6edf3"/>
          <stop offset="1" stop-color="#bcc7d1"/>
        </radialGradient>
        <!-- 白子：素白 + 一圈外发光（参考图里白子明显"亮出来"，比黑子抢眼）。 -->
        <radialGradient id="${a(`core`)}" cx="34%" cy="28%" r="84%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".46" stop-color="#f8fbfd"/>
          <stop offset=".84" stop-color="#e6ecf0"/><stop offset="1" stop-color="#c9d3da"/>
        </radialGradient>
        <!-- 白子的外发光（画在子底下的一圈柔光）。
             ⚠ 用户 10-12「周围的光不用太多了」：实测焰边上的有效不透明度
             顶 .25 / 侧 .21，白子在灰盘上像在"发光"而不是"亮"。
             收成 .40/.17 并把椭圆从 0.87r×1.18r 收到 0.82r×1.10r 之后，
             焰边只剩 .10/.14 —— 约减一半，仍留一圈能看出的边光。 -->
        <radialGradient id="${a(`coreGlow`)}" cx="50%" cy="50%" r="50%">
          <stop offset=".62" stop-color="#eef4f8" stop-opacity=".4"/>
          <stop offset=".82" stop-color="#dfe8ee" stop-opacity=".17"/>
          <stop offset="1" stop-color="#c9d3da" stop-opacity="0"/>
        </radialGradient>
        <!-- 白子里的**内火**：同一朵焰的墨面（"黑白子是同一朵魂火的正负片"的另一半）。
             ⚠ 中心从 #454f58 提到 #5c6772：手数是 #232b32 的深墨字，
             压在近黑的内火上两个方向都读不出，提亮到中墨后靠白色描边分家。 -->
        <radialGradient id="${a(`coreInk`)}" cx="44%" cy="32%" r="74%">
          <stop offset="0" stop-color="#5c6772"/><stop offset=".52" stop-color="#28313a"/>
          <stop offset="1" stop-color="#0b1014"/>
        </radialGradient>
        <!-- 当前手的光环：浓墨（浅盘上用暗环） -->
        <linearGradient id="${a(`halo`)}" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#39424a"/><stop offset=".5" stop-color="#0a0d0e"/>
          <stop offset="1" stop-color="#5c6871"/>
        </linearGradient>
      `,boardFill:`url(#${a(`board`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${a(`spot`)})"/>
        <g class="${i}">
          <ellipse cx="168" cy="206" rx="238" ry="104" fill="url(#${a(`mist`)})"/>
          <ellipse cx="470" cy="352" rx="196" ry="86" fill="url(#${a(`mist`)})" opacity=".8"/>
          <ellipse cx="286" cy="524" rx="262" ry="98" fill="url(#${a(`mist`)})" opacity=".62"/>
        </g>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${a(`grain`)})"/>
        <ellipse cx="118" cy="132" rx="228" ry="168" fill="url(#${a(`wash`)})" opacity=".5"/>
        <ellipse cx="524" cy="486" rx="252" ry="196" fill="url(#${a(`wash`)})" opacity=".42"/>
        <rect x="0" y="0" width="620" height="130" rx="14" fill="url(#${a(`rim`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${a(`vign`)})"/>
        <rect x="3.5" y="3.5" width="613" height="613" rx="13" fill="none" stroke="#b6c0c9" stroke-width="1.2" opacity=".13"/>`,lineStroke:`#a4acb3`,lineW:1.05,lineOpacity:.56,starFill:`#cdd6dd`,starR:3.1,starOpacity:.78,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#8f979e" stroke-width="1.6" opacity=".44"/><path d="M310 46V574M46 310H574" fill="none" stroke="#c9d2d9" stroke-width="1.7" opacity=".30"/>`,stone:({x:e,y:t,r:n,player:i,isLast:o,isWin:s})=>{let c=i===1,l=n*2*.98/20.9,u=`translate(16.3 ${18.05.toFixed(3)}) scale(0.5 0.5) translate(-16.3 -20)`,d=n=>`translate(${e.toFixed(2)} ${t.toFixed(2)}) scale(${l.toFixed(5)}) translate(${(-16.3).toFixed(2)} ${(-13.05).toFixed(2)})${n?` ${n}`:``}`,f=(.6/l).toFixed(3),p=(e,t,n)=>`<path d="M16.4 2.6c.5 3.2 2.3 5.4 4.2 7.2 1.9 1.8 3.1 3.9 3.1 6.3a7.4 7.4 0 0 1-14.8 0c0-1.6.6-3 1.5-4.2.7 1.5 2.1 2.3 3.4 2.2.5 0 .8-.4.7-.9-.6-3.4-1.1-5.8.5-7.9.2 2.1 1 3.7 2.3 4.9-.4-2.6-.6-5.1-.9-7.6Z" fill="${e}"${t?` stroke="${t}" stroke-width="${f}"`:``} transform="${d(n)}"/>`,m=``;return c?(m+=p(`url(#${a(`ink`)})`,`#05070a`,``),m+=p(`url(#${a(`inkCore`)})`,``,u)):(m+=`<ellipse cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" rx="${(n*.82).toFixed(2)}" ry="${(n*1.1).toFixed(2)}" fill="url(#${a(`coreGlow`)})"/>`,m+=p(`url(#${a(`core`)})`,`#8d99a1`,``),m+=p(`url(#${a(`coreInk`)})`,``,u)),s&&(m+=`<ellipse cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" rx="${(n*.94).toFixed(2)}" ry="${(n*1.22).toFixed(2)}" fill="none" stroke="#e8f0f5" stroke-width="${(n*.16).toFixed(2)}" opacity=".24"/>`),o&&(m+=`<ellipse class="${r}" cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" rx="${(n*.9).toFixed(2)}" ry="${(n*1.16).toFixed(2)}" fill="none" stroke="url(#${a(`halo`)})" stroke-width="${Math.max(1.3,n*.13).toFixed(2)}" opacity=".8"/>`),m;},boardMotions:[{id:`bmo-soul-inkflame`,name:`墨雾流动`,desc:`盘面上有一层极淡的湿雾缓缓横移，像山气掠过石面`,css:e=>`
  @keyframes ${e}{0%{transform:translateX(-10px)}50%{transform:translateX(10px)}100%{transform:translateX(-10px)}}
  #board g.${i}{animation:${e} 78s ease-in-out infinite}
  ${t(`#board g.${i}`)}`}],stoneMotions:[{id:`smo-soul-inkflame`,name:`魂火微光`,desc:`当前手外面那圈光轻轻明灭，像魂火在盘上亮着`,css:e=>`
  @keyframes ${e}{0%,100%{opacity:.88;transform:scale(1)}50%{opacity:.42;transform:scale(1.1)}}
  #board #stones ellipse.${r}{animation:${e} 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${t(`#board #stones ellipse.${r}`)}`}],css:``});})();})(),Fe=`#26483d.#e9b871.#552529.#ebddbf..#ebebe9..#66476c.#254573.#e0daca.#9db87b.#d0efdd.#d0804e.#e6b864..#324b59.#eeeadd....#363949..#ebc464.#d7bdde.#decf9e.#93291d.#f1ebe0.#155454..#1c2947..#323b41`.split(`.`),Ie=([e,t,n,r,i,a])=>{if(t===`H19`){var o,s,c;let t=Ne.find(e=>e.id===`bronze`);return{id:e,name:n,group:r,sub:i,swatch:`#53655a`,noStone:!0,radius:t.radius,boardFill:t.boardFill,defs:t.defs,frame:((o=t.frame)==null?``:o)+`<rect x="4.34" y="4.34" width="611.32" height="611.32" rx="14" fill="#172435" opacity=".52"/>`,boardOverlay:(s=t.boardOverlay)==null?void 0:s.replace(`opacity=".42"`,`opacity=".26"`).replace(`opacity=".5"`,`opacity=".39"`),gridExtra:(c=t.gridExtra)==null?void 0:c.replace(`#6b5d2e`,`#c9ab6f`).replace(`opacity=".65"`,`opacity=".18"`),lineStroke:`#e7d398`,starFill:`#ffe7a5`,lineOpacity:.79};}let l=Fe[a-1],u,d;function f(){return u==null?u=a<25?Pn(a-1):Rn(a-25):u;}return{id:e,name:n,group:r,sub:i,swatch:l,radius:12,boardFill:l,noStone:!0,get boardOverlay(){return d==null?d=`<g transform="scale(1.083916)">`+Hn(f().body,``,e).html+`</g>`:d;},starFill:t===`B23`?`#fff2c7`:void 0,starR:t===`B23`?4.95:void 0,get lineStroke(){return f().ink;},get lineOpacity(){return f().alpha;},get lineW(){return f().width;}};},Le=Pe.find(e=>e.id===`soul-inkflame`).stone,Re={"T04-S":[`#fff1de`,`#78251a`],"T12-S":[`#fff`,`#532038`],S21:[`#fff`,`#38212e`],H12:[`#fff5d8`,`#fff5d8`],H05:[`#fff`,`#562a1e`],H09:[`#fff4c9`,`#302011`]},ze=([e,t,n,r,i,a])=>{let o=t.startsWith(`H`),s=t===`S14`||t===`H14`||t===`H15`,[c,l]=Re[t]||[`#fff`,`#171719`];function u(t){let n=o?Me(a,t,Le):a<25?Fn(a-1):zn(a-25),r=Vn(n.defs,e+(t?`-n`:``));return{defs:r.rewrite(r.html),faces:[1,2].map(e=>r.rewrite(n.paint(0,0,e))),numbered:[1,2].map(e=>r.rewrite(n.paint(0,0,e,1)))};}let d=u(!1),f=o&&!s?u(!0):d,p=!o&&a>=23?d.numbered:f.faces;return{id:e,name:n,group:r,sub:i,selfRim:!0,selfShadow:!0,defs:d.defs+(f===d?``:f.defs),moveLabel:{scale:t===`H18`?.81:.93,centre:0,black:c,white:l,lastBlack:`#ffba83`,lastWhite:t===`H12`?`#ffeb7e`:`#991b12`},stone:({x:e,y:n,r,player:i,moveNumber:a,isLast:o,isWin:c})=>{let l=a!=null,u=(l?p:d.faces)[i-1],f=r/15.5,m=s&&l?`translate(-2 2) scale(.78)`:`translate(0 0)`,h=t===`T04-S`&&l?`<rect x="-11" y="-9" width="22" height="18" rx="2" fill="`+(i===1?`#24221f`:`#fff1de`)+`"/>`:``,g=o||c?`<circle r="16.2" fill="none" stroke="`+(c?`#e0a124`:`#d75226`)+`" stroke-width="1.6"/>`:``;return`<g transform="translate(`+e+` `+n+`) scale(`+f+`)"><g transform="`+m+`">`+u+h+`</g>`+g+`</g>`;}};},Be=[...me.map(Ie),...he.map(ze)],e(`y`,Ve=`brush-marks`),He=(e,t)=>e?`<path d="M-11.3-11.3L-8.6-10.3L-8.7-11.1Q-5.2-11.9-3.1-7Q.5-2.2 10 9.8L6.75 7.9L9.4 11.7Q1.2 6-10.4-5.3L-11.75-8.8L-10.7-7.8Z
      M9 ${-12+t*.4}Q13.7-9.3 9-5.5C4.5-1-3.6 9.1-11.3 11.65L-9.8 9.4L-13 10.2C-8.2 6-1.6-5.3 9 ${-12+t*.4}Z"/>
     <path d="M-10 12Q-3.8 9 8.8-4M-7.5-11L-11.8-12M-12-7Q-3 3.8 7 10.7M2 1L9 9.8" fill="none" stroke="currentColor" stroke-width=".62" opacity=".8"/>`:`<path d="M-14-3Q-9.6-4.8-5.3 2.6C1.2-3.6 ${8+t} -10 15-13.1C9.8-8.6 2.1 .4-2.75 10.8Q-4.4 14.6-8.8 10.4Q-10.3 4.8-14.6-.15L-13.2 .15Z"/>
     <path d="M-14-1Q-10 2-9 9M-4.4 11C.1 .3 7 -6.8 14 -12.3" fill="none" stroke="currentColor" stroke-width=".95" opacity=".83"/>
     <path d="M-10.1 8L-12 3M0 .65Q7-8 13.2-10.1M-8 12Q-6 14-4.2 12.2" fill="none" stroke="currentColor" stroke-width=".51" opacity=".72"/>
     <path d="M-1 5L4 -2.5L1.2 2.5Z" opacity=".58"/>`,e(`b`,Ue=e=>e?`var(--brush-cross,#171b24)`:`var(--brush-check,#a11e16)`),We=[1,2].map(e=>Array.from({length:5},(t,n)=>`<g id="brush-mark-${e}-${n}" fill="currentColor" stroke-linecap="round">${He(e===1,n-2)}</g>`).join(``)).join(``),Ge=({x:e,y:t,r:n,player:r,isLast:i,isWin:a,moveNumber:o})=>{let s=Math.abs(Math.round(e*5+t*7))%17,c=r===1,l=o!=null,u=(s%9-4)*(l?1.4:2.45)+(c?-3:1),d=(l?.83:.94)*(1+(s%3-1)*.022),f=l?`translate(-1.85 2.15)`:``,p=i||a?`<path d="M-6 13.8Q-1.5 12.45 6 13.4" stroke="var(--brush-last,#006965)" stroke-width="${a?3.1:2.3}" stroke-linecap="round" fill="none"/>`:``;return`<g transform="translate(${e} ${t}) scale(${n/15.5})" color="${Ue(c)}">
    <use href="#brush-mark-${r}-${s*7%5}" stroke="var(--brush-paper,#fff2d6)" stroke-width="2" stroke-linejoin="round" paint-order="stroke" transform="${f} rotate(${u}) scale(${d} ${d*(.93+s%7*.02)}) skewX(${(s%7-3)*1.65})"/>
    ${p}</g>`;},Ke={id:Ve,name:`毛笔勾叉`,group:`手写`,sub:`黑方落叉，白方打勾，短线标记末手`,swatch:`#a11e16`,selfRim:!0,selfShadow:!0,defs:We,stone:Ge},qe=`M8 43V8H43 M12 35V12H32V27H17V17H27V22H22 M12 40H19V33H34V13H40`,Je=`
  <radialGradient id="lacquer-shadow">
    <stop offset=".48" stop-color="#150909" stop-opacity=".38"/>
    <stop offset="1" stop-color="#150909" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="lacquer-black" cx=".34" cy=".21" r=".79">
    <stop stop-color="#625251"/><stop offset=".27" stop-color="#393034"/>
    <stop offset=".57" stop-color="#20191b"/><stop offset=".88" stop-color="#0b080a"/>
    <stop offset="1" stop-color="#211517"/>
  </radialGradient>
  <radialGradient id="lacquer-red" cx=".34" cy=".21" r=".8">
    <stop stop-color="#ed7751"/><stop offset=".27" stop-color="#db4830"/>
    <stop offset=".64" stop-color="#ab201a"/><stop offset=".9" stop-color="#660f10"/>
    <stop offset="1" stop-color="#741910"/>
  </radialGradient>
  <radialGradient id="lacquer-light">
    <stop stop-color="#ffeed3" stop-opacity=".63"/>
    <stop offset=".5" stop-color="#ffe6d0" stop-opacity=".25"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="lacquer-red-edge" x2="0" y2="1">
    <stop stop-color="#d4835b"/><stop offset=".46" stop-color="#9a2319"/>
    <stop offset=".81" stop-color="#4f0a0a"/><stop offset=".95" stop-color="#883025"/>
    <stop offset="1" stop-color="#360b12"/>
  </linearGradient>
  <linearGradient id="lacquer-black-edge" x2="0" y2="1">
    <stop stop-color="#74625c"/><stop offset=".39" stop-color="#231417"/>
    <stop offset=".8" stop-color="#100a0a"/><stop offset=".96" stop-color="#492c21"/>
    <stop offset="1" stop-color="#150911"/>
  </linearGradient>`,Ye=`soul-inkflame`,Xe=`M16.4 2.6c.5 3.2 2.3 5.4 4.2 7.2 1.9 1.8 3.1 3.9 3.1 6.3a7.4 7.4 0 0 1-14.8 0c0-1.6.6-3 1.5-4.2.7 1.5 2.1 2.3 3.4 2.2.5 0 .8-.4.7-.9-.6-3.4-1.1-5.8.5-7.9.2 2.1 1 3.7 2.3 4.9-.4-2.6-.6-5.1-.9-7.6Z`,Ze=[],(()=>{let e=528/14,t=(e,t,n,r,i)=>`<radialGradient id="${e}" cx="${t}" cy="${n}"${r?` r="${r}"`:``}>`+i.map(e=>`<stop offset="${e[0]}" stop-color="${e[1]}"${e[2]==null?``:` stop-opacity="${e[2]}"`}/>`).join(``)+`</radialGradient>`,n=(e,t,n,r,i,a)=>`<linearGradient id="${e}" x1="${t}" y1="${n}" x2="${r}" y2="${i}">`+a.map(e=>`<stop offset="${e[0]}" stop-color="${e[1]}"${e[2]==null?``:` stop-opacity="${e[2]}"`}/>`).join(``)+`</linearGradient>`,r=e=>`<filter id="${e}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity=".38"/></filter>`,i=e=>`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.1" stdDeviation=".85" flood-opacity=".28"/></filter>`,a=(e,{dx:t=0,dy:n=0,std:r=2,color:i=`#000`,op:a=1})=>`<filter id="${e}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="${t}" dy="${n}" stdDeviation="${r}" flood-color="${i}" flood-opacity="${a}"/></filter>`,o=e=>({id:e,P:t=>`${e}-${t}`,push:t=>Ze.push(Object.assign({id:e,group:`软件本体材质`},t))}),s=(e,t,n)=>`<rect x="${(e/2).toFixed(1)}" y="${(e/2).toFixed(1)}" width="${(620-e).toFixed(1)}" height="${(620-e).toFixed(1)}" rx="${n}" fill="none" stroke="${t}" stroke-width="${e}"/>`,c=4.2;{let{P:e,push:t}=o(`app-wood`);t({name:`原木棋盘`,sub:`默认盘：暖黄木色 + 深棕网格`,swatch:`#d8ad69`,pageBg:`#141009`,radius:18,vars:{"--bd-bg":`#d8ad69`,"--bd-line":`#594a36`,"--bd-star":`#53432f`,"--ui-accent":`#c8875a`},boardFill:`#d8ad69`,frame:s(2,`#b38343`,18),lineStroke:`#594a36`,lineW:1.25,lineOpacity:.86,starFill:`#53432f`,starR:c});}{let{P:e,push:t}=o(`app-emerald`);t({name:`翡翠棋盘`,sub:`深翠底 + 金色网格`,swatch:`#1f604b`,pageBg:`#0a1712`,radius:18,vars:{"--bd-bg":`#1f604b`,"--bd-line":`#e6c778`,"--bd-star":`#f3d68a`,"--ui-accent":`#e6c778`},boardFill:`#1f604b`,frame:s(2,`#b68a42`,18),lineStroke:`#e6c778`,lineW:1.25,lineOpacity:.78,starFill:`#f3d68a`,starR:c});}{let{P:e,push:t}=o(`app-whitejade`);t({name:`白玉棋盘`,sub:`柔白底 + 灰绿网格`,swatch:`#e7eee8`,pageBg:`#12160f`,radius:18,vars:{"--bd-bg":`#e7eee8`,"--bd-line":`#567565`,"--bd-star":`#6b8d76`,"--ui-accent":`#8cae9a`},boardFill:`#e7eee8`,frame:s(2,`#8cae9a`,18),lineStroke:`#567565`,lineW:1.25,lineOpacity:.76,starFill:`#6b8d76`,starR:c});}{let{P:e,push:t}=o(`app-walnut`);t({name:`深胡桃木`,sub:`深棕木色 + 暖金网格`,swatch:`#68452f`,pageBg:`#120b06`,radius:18,vars:{"--bd-bg":`#68452f`,"--bd-line":`#e5bd7a`,"--bd-star":`#edcf8b`,"--ui-accent":`#bd8754`},boardFill:`#68452f`,frame:s(2,`#bd8754`,18),lineStroke:`#e5bd7a`,lineW:1.25,lineOpacity:.82,starFill:`#edcf8b`,starR:c});}{let{P:e,push:t}=o(`app-frosted`);t({name:`磨砂玻璃`,sub:`半透雾面，透出页面背景`,swatch:`#cfe3e6`,pageBg:`#0d1417`,radius:18,vars:{"--bd-bg":`#e2f0f1`,"--bd-line":`#51777c`,"--bd-star":`#628f91`,"--ui-accent":`#8fb3b6`},defs:n(e(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#dceef0`],[`1`,`#f9ffff`]]),boardFill:`url(#${e(`bg`)})`,boardOverlay:`<rect x="0" y="0" width="620" height="620" rx="18" fill="#edf5f3" opacity=".5"/>`,frame:s(2,`#8fb3b6`,18),lineStroke:`#51777c`,lineW:1.25,lineOpacity:.7,starFill:`#628f91`,starR:c});}{let{P:e,push:t}=o(`app-circuit`);t({name:`电路棋盘`,sub:`暗蓝底 + 青色描边网格`,swatch:`#101b2a`,pageBg:`#05080d`,radius:18,vars:{"--bd-bg":`#101b2a`,"--bd-line":`#47bfae`,"--bd-star":`#f2c65e`,"--ui-accent":`#4ed3c2`},boardFill:`#101b2a`,frame:s(2,`#4ed3c2`,18),lineStroke:`#47bfae`,lineW:1.25,lineOpacity:.76,starFill:`#f2c65e`,starR:c});}{let{P:e,push:t}=o(`app-minimal`);t({name:`极简棋盘`,sub:`浅灰底 + 细灰网格`,swatch:`#f4f4f1`,pageBg:`#111110`,radius:18,vars:{"--bd-bg":`#f4f4f1`,"--bd-line":`#30312f`,"--bd-star":`#30312f`,"--ui-accent":`#8a8a86`},boardFill:`#f4f4f1`,frame:s(2,`#c8c8c3`,18),lineStroke:`#30312f`,lineW:1.1,lineOpacity:.78,starFill:`#30312f`,starR:c});}{let{P:e,push:n}=o(`app-classic`);n({name:`经典棋子`,swatch:`#3a3a3a`,pageBg:`#141009`,sub:`默认子：黑白云面 + 轻投影`,vars:{"--st-black":`#242420`,"--st-white":`#e8e2d5`,"--ui-accent":`#c8875a`},defs:t(e(`kb`),`30%`,`24%`,null,[[`0`,`#5b5a55`],[`.42`,`#242420`],[`1`,`#090a09`]])+t(e(`kw`),`30%`,`24%`,null,[[`0`,`#fffef8`],[`.6`,`#e8e2d5`],[`1`,`#aaa397`]])+r(e(`sh`)),stone:({x:t,y:n,r,player:i})=>`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(i===1?`kb`:`kw`)})" stroke="#000" stroke-opacity=".2" stroke-width=".6"/></g>`});}{let{P:e,push:t}=o(`app-amberboard`);t({name:`琥珀木盘`,swatch:`#e8c987`,pageBg:`#e8c987`,radius:12,sub:`暖琥珀盘 + 细棕格线（VCF 挑战同款）`,vars:{"--bd-bg":`#e8c987`,"--bd-line":`#7a5a28`,"--bd-star":`#7a5a28`,"--ui-accent":`#c8875a`},boardFill:`#e8c987`,lineStroke:`#7a5a28`,lineW:1,lineOpacity:1,starFill:`#7a5a28`,starR:3.2,starOpacity:1});}{let{P:e,push:t}=o(`app-flatstone`);t({name:`经典黑白`,swatch:`#16161a`,pageBg:`#141009`,sub:`纯平涂黑白、不留高光（VCF 挑战同款）`,vars:{"--st-black":`#16161a`,"--st-white":`#fdfdf8`,"--ui-accent":`#c8875a`},stone:({x:e,y:t,r:n,player:r})=>`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n.toFixed(2)}" fill="${r===1?`#16161a`:`#fdfdf8`}" stroke="${r===1?`#000000`:`#8a8a84`}" stroke-width=".6"/>`});}{let{P:e,push:n}=o(`app-yun`);n({name:`云子棋子`,swatch:`#3a4038`,pageBg:`#12140f`,sub:`温润黑白，边缘回光`,vars:{"--st-black":`#272e29`,"--st-white":`#efedde`,"--ui-accent":`#8a9a86`},defs:t(e(`kb`),`43%`,`38%`,`65%`,[[`0`,`#343a35`],[`.46`,`#272e29`],[`.76`,`#18221c`],[`.9`,`#111a14`],[`1`,`#3c5140`]])+t(e(`kw`),`43%`,`38%`,`65%`,[[`0`,`#f6f4e7`],[`.46`,`#efedde`],[`.76`,`#e5e2cd`],[`.9`,`#d5d2bb`],[`1`,`#aaa992`]])+i(e(`sh`)),stone:({x:t,y:n,r,player:i})=>{let a=i===1,o=a?{c:`#46574a`,w:.65}:{c:`#a5a58f`,w:.8};return`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${o.c}" stroke-width="${o.w}"/></g>`;}});}{let{P:e,push:n}=o(`app-ink`);n({name:`墨蓝棋子`,swatch:`#2b4870`,pageBg:`#0d1219`,sub:`蓝黑墨水色 + 蓝描边`,vars:{"--st-black":`#173662`,"--st-white":`#c5d5ee`,"--ui-accent":`#4a6fa5`},defs:t(e(`kb`),`35%`,`28%`,`76%`,[[`0`,`#6886b1`],[`.24`,`#355a8b`],[`.56`,`#173662`],[`.84`,`#0b203f`],[`1`,`#06152b`]])+t(e(`kw`),`35%`,`28%`,`76%`,[[`0`,`#f9fcff`],[`.3`,`#e7effc`],[`.6`,`#c5d5ee`],[`.84`,`#9bb1d1`],[`1`,`#637eab`]])+r(e(`sh`)),stone:({x:t,y:n,r,player:i})=>{let a=i===1,o=a?{c:`#2b4870`,w:.8}:{c:`#6e89b0`,w:.9};return`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${o.c}" stroke-width="${o.w}"/></g>`;}});}{let{P:e,push:t}=o(`app-mono`);t({name:`黑白极简`,swatch:`#868a90`,pageBg:`#101011`,sub:`纯平涂，无高光无反射`,vars:{"--st-black":`#000000`,"--st-white":`#ffffff`,"--ui-accent":`#868a90`},defs:n(e(`kb`),`0`,`0`,`0`,`1`,[[`0`,`#000`],[`1`,`#000`]])+n(e(`kw`),`0`,`0`,`0`,`1`,[[`0`,`#fff`],[`1`,`#fff`]]),stone:({x:t,y:n,r,player:i})=>{let a=i===1,o=a?{c:`#868a90`,w:1.35}:{c:`#434851`,w:1.65};return`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${o.c}" stroke-width="${o.w}"/>`;}});}{let{P:e,push:n}=o(`app-snow`);n({name:`雪晶棋子`,swatch:`#73d7ef`,pageBg:`#0a1622`,sub:`八边切面 + 内芯雪花`,vars:{"--st-black":`#2479aa`,"--st-white":`#e9fbff`,"--ui-accent":`#8bdfff`},defs:t(e(`kb`),`25%`,`18%`,null,[[`0`,`#d9fbff`],[`.2`,`#73d7ef`],[`.52`,`#2479aa`],[`.8`,`#0d416c`],[`1`,`#051c38`]])+t(e(`kw`),`25%`,`18%`,null,[[`0`,`#fff`],[`.25`,`#e9fbff`],[`.56`,`#bfe7fa`],[`.82`,`#83b7da`],[`1`,`#537da8`]])+r(e(`sh`))+`<filter id="${e(`glow`)}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#8de7ff" flood-opacity="1"/><feDropShadow dx="0" dy="2" stdDeviation="1.2" flood-color="#174e74" flood-opacity=".67"/></filter>`,stone:({x:t,y:n,r,player:i})=>{let a=i===1,o=r/15.8,s=e=>e.toFixed(2),c=e=>t+e*o,l=e=>n+e*o,u=a?`#6ad4ff`:`#d9f8ff`,d=a?`#a9efff`:`#d9f9ff`,f={fill:a?`#e8fbff`:`#477fb3`,fo:a?.14:.12,stroke:a?`#f3fdff`:`#3978ad`,so:a?.42:.3},p={stroke:a?`#eafdff`:`#3977a8`,op:a?.78:.72},m={fill:a?`#fff`:`#f8ffff`,op:a?.82:.92};return`<g filter="url(#${e(`sh`)})"><g filter="url(#${e(`glow`)})"><circle cx="${s(t)}" cy="${s(n)}" r="${s(r)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${u}" stroke-width="1"/><path d="M ${s(c(0))} ${s(l(-15))} L ${s(c(10.8))} ${s(l(-10.8))} L ${s(c(15))} ${s(l(0))} L ${s(c(10.2))} ${s(l(11.2))} L ${s(c(0))} ${s(l(15.4))} L ${s(c(-10.8))} ${s(l(10.8))} L ${s(c(-15.2))} ${s(l(0))} L ${s(c(-10.4))} ${s(l(-11.1))} Z" fill="none" stroke="${d}" stroke-width="1.25" stroke-linejoin="round" opacity=".92"/><path d="M ${s(c(0))} ${s(l(-14))} L ${s(c(-4.2))} ${s(l(-2))} L ${s(c(-13))} ${s(l(0))} L ${s(c(-3.5))} ${s(l(3.2))} L ${s(c(0))} ${s(l(14))} L ${s(c(3.8))} ${s(l(3))} L ${s(c(13.4))} ${s(l(0))} L ${s(c(3.6))} ${s(l(-2.8))} Z" fill="${f.fill}" fill-opacity="${f.fo}" stroke="${f.stroke}" stroke-opacity="${f.so}" stroke-width=".55"/><path d="M ${s(c(0))} ${s(l(-10))} V ${s(l(10))} M ${s(c(-8.7))} ${s(l(-5))} L ${s(c(8.7))} ${s(l(5))} M ${s(c(8.7))} ${s(l(-5))} L ${s(c(-8.7))} ${s(l(5))}" fill="none" stroke="${p.stroke}" stroke-width="1.05" stroke-linecap="round" opacity="${p.op}"/><path d="M ${s(c(-9))} ${s(l(-10))} L ${s(c(-4))} ${s(l(-13.2))} L ${s(c(-1))} ${s(l(-9.5))} L ${s(c(-5.5))} ${s(l(-6.5))} Z" fill="${m.fill}" opacity="${m.op}"/></g></g>`;}});}{let{P:e,push:t}=o(`app-terminal`);t({name:`终端字符棋子`,swatch:`#5bd4c4`,pageBg:`#0b0f16`,sub:`荧光描边圆片（终端配色）`,vars:{"--st-black":`#10151d`,"--st-white":`#e6f5f0`,"--ui-accent":`#5bd4c4`},defs:r(e(`sh`)),stone:({x:t,y:n,r,player:i})=>{let a=i===1;return`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="${a?`#10151d`:`#e6f5f0`}" stroke="${a?`#5bd4c4`:`#3a9f9a`}" stroke-width="1.5"/></g>`;}});}{let e=e=>t(e(`goldB`),`28%`,`22%`,null,[[`0`,`#fff0a8`],[`.42`,`#d59a22`],[`1`,`#6c3d08`]])+t(e(`goldW`),`28%`,`22%`,null,[[`0`,`#fff9d7`],[`.5`,`#f1c95d`],[`1`,`#a96813`]])+t(e(`diaB`),`32%`,`24%`,`82%`,[[`0`,`#c8dce8`],[`.22`,`#657b8b`],[`.48`,`#26313e`],[`.76`,`#0d1520`],[`1`,`#02060b`]])+t(e(`diaW`),`32%`,`24%`,`82%`,[[`0`,`#ffffff`],[`.3`,`#f8fcff`],[`.56`,`#e2eaf1`],[`.8`,`#adbfce`],[`1`,`#728c9e`]])+r(e(`sh`)),n=(e,t,n,r,i)=>({x:a,y:o,r:s,player:c})=>{let l=c===1,u=l?t:n,d=e(u===`gold`?l?`goldB`:`goldW`:l?`diaB`:`diaW`),f=l?r:i,p=u===`gold`?`#71450c`:`#233344`,m=u===`gold`?`#fff0ad`:`#d9edfa`,h=u===`gold`?`#fff2be`:`#fff`,g=s/15.6,_=e=>e.toFixed(1),v=(e,t)=>`${_(a+Math.cos(e)*t*g)} ${_(o+Math.sin(e)*t*g)}`,y=[.48,.27,.16,.1,.3,.45,.22,.12,.4,.2,.12,.5],b=``;for(let e=0;e<12;e+=1){let t=e*Math.PI/6,n=(e+1)*Math.PI/6,r=e%3==0?`#fff`:e%3==1?p:m;b+=`<polygon points="${v(t,14.6)} ${v(n,14.6)} ${v(n,7.5)} ${v(t,7.5)}" fill="${r}" opacity="${y[e]}"/>`;}let x=`stroke="${f.c}" stroke-width="1"${f.o==null?``:` stroke-opacity="${f.o}"`}`;return`<g filter="url(#${e(`sh`)})"><circle cx="${_(a)}" cy="${_(o)}" r="${_(s)}" fill="url(#${d})" ${x}/>`+b+`<circle cx="${_(a)}" cy="${_(o)}" r="${_(7.5*g)}" fill="none" stroke="${h}" stroke-width=".55" opacity=".3"/><path d="M ${_(a-11*g)} ${_(o-8*g)} L ${_(a-5*g)} ${_(o-12*g)} M ${_(a+9*g)} ${_(o+7*g)} L ${_(a+6*g)} ${_(o+11*g)}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".85"/></g>`;},i={c:`#9b6817`,o:.7},a={c:`#a2b5c8`,o:.72},s={c:`#688595`,o:.9};(()=>{let{P:t,push:r}=o(`app-diamond`);r({name:`钻石棋子`,swatch:`#8fb8cc`,pageBg:`#0c1219`,sub:`冷色切面 + 折射高光`,vars:{"--st-black":`#26313e`,"--st-white":`#e2eaf1`,"--ui-accent":`#6faec4`},defs:e(t),stone:n(t,`diamond`,`diamond`,a,s)});})(),(()=>{let{P:t,push:r}=o(`app-golddiamond`);r({name:`黑钻白金棋子`,swatch:`#c8a24a`,pageBg:`#0c1016`,sub:`黑用钻石、白用鎏金`,vars:{"--st-black":`#26313e`,"--st-white":`#f1c95d`,"--ui-accent":`#d8b45f`},defs:e(t),stone:n(t,`diamond`,`gold`,a,i)});})();}(()=>{let{P:e,push:n}=o(`app-jade`);n({name:`玉石`,swatch:`#6e9d89`,pageBg:`#0c1512`,radius:18,sub:`青玉盘 + 青白玉子`,vars:{"--bd-bg":`#6e9d89`,"--bd-line":`#d5e7d8`,"--bd-star":`#e9d39a`,"--st-black":`#1f5943`,"--st-white":`#b8dfcd`,"--ui-accent":`#8cae9a`},defs:t(e(`kb`),`30%`,`24%`,null,[[`0`,`#6ba98a`],[`.45`,`#1f5943`],[`1`,`#0e2b22`]])+t(e(`kw`),`30%`,`24%`,null,[[`0`,`#f8fffb`],[`.55`,`#b8dfcd`],[`1`,`#6fa88d`]])+r(e(`sh`)),boardFill:`#6e9d89`,frame:s(2,`#416b59`,18),lineStroke:`#d5e7d8`,lineW:1.25,lineOpacity:.82,starFill:`#e9d39a`,starR:c,stone:({x:t,y:n,r,player:i})=>`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(i===1?`kb`:`kw`)})" stroke="#000" stroke-opacity=".2" stroke-width=".6"/></g>`});})(),(()=>{let{P:t,push:n}=o(`app-notebook`);n({name:`练习本子`,swatch:`#b92f39`,pageBg:`#17140d`,sub:`墨水色子，像写在练习本上`,vars:{"--st-black":`#202832`,"--st-white":`#b92f39`,"--ui-accent":`#c96e70`},defs:`<filter id="${t(`brush`)}" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".035 .12" numOctaves="2" seed="7" result="inkNoise"/><feDisplacementMap in="SourceGraphic" in2="inkNoise" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter>`+r(t(`sh`)),stone:({x:n,y:r,r:i,player:a})=>{let o=Math.round((n-46)/e),s=(Math.round((r-46)/e)*7+o*11)%9-4,c=(i/15.6).toFixed(3),l=a===1?`#202832`:`#b92f39`,u=a===1?`<path d="M-14-10C-12-13-10-14-8-12C-1-5 6 3 14 10C16 12 14 15 11 14C3 8-5 1-13-7C-15-8-15-9-14-10Z"/><path d="M11-14C14-15 16-12 14-9C8-2 1 5-8 13C-10 15-14 13-13 10C-5 2 3-6 11-14Z"/><path d="M-11-9C-5-3 3 5 11 10M10-11C4-4-3 4-10 11" fill="none" stroke="${l}" stroke-width="1.25" stroke-linecap="round" opacity=".3"/>`:`<path d="M-15-2C-16-4-13-6-11-4L-2 5C3-3 8-12 13-17C15-19 18-17 16-13C11-4 6 7 1 14C0 16-3 16-5 13L-15 2C-16 1-16 0-15-2Z"/><path d="M-12-1C-8 3-4 8-1 11C4 2 9-8 14-15" fill="none" stroke="${l}" stroke-width="1.25" stroke-linecap="round" opacity=".3"/>`;return`<g filter="url(#${t(`sh`)})"><g transform="translate(${n.toFixed(1)} ${r.toFixed(1)}) rotate(${s}) scale(${c})" fill="${l}" filter="url(#${t(`brush`)})">${u}</g></g>`;}});})(),(()=>{let{P:e,push:n}=o(`app-porcelain`);n({name:`青花瓷子`,swatch:`#f7f3e9`,pageBg:`#0d1418`,sub:`青白瓷釉 + 蓝描边`,vars:{"--st-black":`#123f73`,"--st-white":`#f3f2ea`,"--ui-accent":`#2e648f`},defs:t(e(`kb`),`28%`,`22%`,null,[[`0`,`#315f91`],[`.48`,`#123f73`],[`1`,`#071b36`]])+t(e(`kw`),`28%`,`22%`,null,[[`0`,`#fffdf8`],[`.58`,`#f3f2ea`],[`1`,`#9fbaca`]])+r(e(`sh`)),stone:({x:t,y:n,r,player:i})=>`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(i===1?`kb`:`kw`)})" stroke="#7594a2" stroke-width=".7"/></g>`});})(),(()=>{let{P:e,push:r}=o(`app-blackgold`);r({name:`尊贵黑金`,swatch:`#14110c`,pageBg:`#080705`,radius:18,sub:`黑曜渐变 + 香槟金网格`,vars:{"--bd-bg":`#100e0b`,"--bd-line":`#c7a653`,"--bd-star":`#f0d27c`,"--st-black":`#25231f`,"--st-white":`#d8b45f`,"--ui-accent":`#d1ae57`},defs:n(e(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#1d1a16`],[`.48`,`#080807`],[`1`,`#21190f`]])+t(e(`kb`),`27%`,`20%`,null,[[`0`,`#6f6a5d`],[`.25`,`#25231f`],[`.67`,`#090909`],[`1`,`#010101`]])+t(e(`kw`),`30%`,`24%`,null,[[`0`,`#fff9d9`],[`.24`,`#f4df9a`],[`.58`,`#d8b45f`],[`.84`,`#bd8e35`],[`1`,`#96651d`]])+a(e(`shB`),{dy:2,std:1.7,color:`#000`,op:.667})+a(e(`shW`),{dy:1,std:.65,color:`#372204`,op:.658})+`<clipPath id="${e(`clip`)}"><rect x="0" y="0" width="620" height="620" rx="18"/></clipPath>`+t(e(`dot`),`50%`,`50%`,`50%`,[[`0.5`,`#f2cf72`],[`1`,`#f2cf72`,0]])+`<pattern id="${e(`dots`)}" width="83" height="91" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.7" fill="url(#${e(`dot`)})"/></pattern><linearGradient id="${e(`sheen`)}" x1="0" y1=".16" x2="1" y2=".84"><stop offset=".32" stop-color="#f4d980" stop-opacity="0"/><stop offset=".49" stop-color="#f4d980" stop-opacity=".196"/><stop offset=".66" stop-color="#f4d980" stop-opacity="0"/></linearGradient>`,boardFill:`url(#${e(`bg`)})`,boardOverlay:`<g class="${e(`lustre`)}" clip-path="url(#${e(`clip`)})" opacity="0"><rect class="${e(`dots`)}" x="-90" y="-90" width="800" height="800" fill="url(#${e(`dots`)})"/><rect class="${e(`sheen`)}" x="-620" y="0" width="1240" height="620" fill="url(#${e(`sheen`)})"/></g>`,frame:s(2.4,`#d1ae57`,18),lineStroke:`#c7a653`,lineW:1.25,lineOpacity:.78,starFill:`#f0d27c`,starR:c,stone:({x:t,y:n,r,player:i})=>{let a=i===1;return`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${a?`#d5b35e`:`#efd481`}" stroke-width="${a?.9:.75}" filter="url(#${e(a?`shB`:`shW`)})"/>`;},boardMotions:[{id:`bmo-app-blackgold-lustre`,name:`金漆流光`,desc:`金点阵缓缓移位、一道斜向漆光从右扫到左，整层明度跟着呼吸`,css:t=>`
          @keyframes ${t}-breath{ 0%,12%{ opacity:.22 } 48%{ opacity:.42 } 82%,100%{ opacity:.26 } }
          @keyframes ${t}-dots{ from{ transform:translate(0,0) } to{ transform:translate(24px,-18px) } }
          @keyframes ${t}-sheen{ from{ transform:translateX(744px) } to{ transform:translateX(-744px) } }
          #board .${e(`lustre`)}{ animation: ${t}-breath 8s ease-in-out infinite alternate }
          #board .${e(`dots`)}{ animation: ${t}-dots 8s ease-in-out infinite alternate }
          #board .${e(`sheen`)}{ animation: ${t}-sheen 8s ease-in-out infinite }
          /* 减少动态效果：整层退回"不存在"，而不是冻住一道斜光在盘中间。 */
          @media (prefers-reduced-motion:reduce){
            #board .${e(`lustre`)},#board .${e(`dots`)},#board .${e(`sheen`)}{ animation:none }
            #board .${e(`lustre`)}{ opacity:0 }
          }
        `}]});})(),(()=>{let{P:e,push:i}=o(`app-pale`);i({name:`苍白世界`,swatch:`#e9ecf1`,pageBg:`#14161a`,radius:18,sub:`月白矿石 + 矿脉叠层`,vars:{"--bd-bg":`#eef0f3`,"--bd-line":`#46484c`,"--bd-star":`#5f6266`,"--st-black":`#41434b`,"--st-white":`#eceae4`,"--ui-accent":`#8f9296`},defs:n(e(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#fff`],[`.2`,`#e9ecf1`],[`.38`,`#fafafa`],[`.57`,`#e5e3e6`],[`.73`,`#f4f3ef`],[`.9`,`#d6dce2`],[`1`,`#f8f9fa`]])+`<pattern id="${e(`strata`)}" width="620" height="142" patternUnits="userSpaceOnUse"><path d="M0 30 Q152 8 310 38 T620 26 M0 34 Q152 12 310 42 T620 30" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/><path d="M0 98 Q195 58 358 102 T620 94" fill="none" stroke="#7d8794" stroke-width=".65" opacity=".13"/></pattern>`+t(e(`kb`),`32%`,`26%`,`78%`,[[`0`,`#bfc3c8`],[`.2`,`#777c86`],[`.48`,`#41434b`],[`.7`,`#555650`],[`.86`,`#292d34`],[`1`,`#91969d`]])+t(e(`kw`),`32%`,`26%`,`78%`,[[`0`,`#fff`],[`.28`,`#f8f9fc`],[`.52`,`#e2e3e8`],[`.7`,`#eceae4`],[`.86`,`#adb4bd`],[`1`,`#f5f6f8`]])+r(e(`sh`))+`<clipPath id="${e(`clip`)}"><rect x="0" y="0" width="620" height="620" rx="18"/></clipPath>`,boardFill:`url(#${e(`bg`)})`,boardOverlay:`<g clip-path="url(#${e(`clip`)})"><rect class="${e(`strata-l`)}" x="-40" y="-40" width="700" height="700" fill="url(#${e(`strata`)})" pointer-events="none"/></g>`,frame:s(2,`#8f9296`,18),lineStroke:`#46484c`,lineW:1.25,lineOpacity:.72,starFill:`#5f6266`,starR:c,stone:({x:t,y:n,r,player:i})=>`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(i===1?`kb`:`kw`)})" stroke="#777a7e" stroke-width=".8"/></g>`,boardMotions:[{id:`bmo-app-pale-strata`,name:`矿脉缓漂`,desc:`盘上那层白色矿脉纹按本体的三点路径慢慢游走，回到起点不跳`,css:t=>`
          @keyframes ${t}-d{
            0%{ transform:translate(-12px,8px) }
            55%{ transform:translate(8px,-10px) }
            100%{ transform:translate(-12px,8px) }
          }
          #board .${e(`strata-l`)}{ animation: ${t}-d 26s ease-in-out infinite }
          @media (prefers-reduced-motion:reduce){
            #board .${e(`strata-l`)}{ animation:none; transform:none }
          }
        `}]});})(),(()=>{let{P:e,push:i}=o(`app-kawaii`);i({name:`卡哇伊`,swatch:`#f7dbe9`,pageBg:`#180f16`,radius:18,sub:`奶油莓粉 + 柔紫网格`,vars:{"--bd-bg":`#f7dbe9`,"--bd-line":`#965a82`,"--bd-star":`#b64e86`,"--st-black":`#bc628e`,"--st-white":`#e5faf1`,"--ui-accent":`#bd7ca5`},defs:n(e(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#fff8f2`],[`.48`,`#f7dbe9`],[`1`,`#decdf0`]])+t(e(`kb`),`35%`,`28%`,`75%`,[[`0`,`#eeb0cf`],[`.35`,`#bc628e`],[`.76`,`#84345e`],[`1`,`#652341`]])+t(e(`kw`),`35%`,`28%`,`75%`,[[`0`,`#fffefa`],[`.4`,`#e5faf1`],[`.78`,`#b5dfd2`],[`1`,`#70aa9a`]])+r(e(`sh`)),boardFill:`url(#${e(`bg`)})`,frame:s(2,`#bd7ca5`,18),lineStroke:`#965a82`,lineW:1.25,lineOpacity:.68,starFill:`#b64e86`,starR:c,stone:({x:t,y:n,r,player:i})=>{let a=i===1,o=r/15.6,s=e=>e.toFixed(1),c=e=>t+e*o,l=e=>n+e*o,u=a?`#6f2e50`:`#588b7d`,d=a?{fill:`#d998b8`,stroke:`#743454`}:{fill:`#f9dce5`,stroke:`#78a995`},f=a?`#fff2f8`:`#164f54`,p=a?`#fff2f8`:`#195c60`,m=a?`#ffccdb`:`#ffb4c9`;return`<g filter="url(#${e(`sh`)})"><circle cx="${s(t)}" cy="${s(n)}" r="${s(r)}" fill="url(#${e(a?`kb`:`kw`)})" stroke="${u}" stroke-width="1"/><path d="M ${s(c(-11))} ${s(l(-6))} Q ${s(c(-13))} ${s(l(-16))} ${s(c(-8))} ${s(l(-13))} L ${s(c(-4))} ${s(l(-9))} M ${s(c(11))} ${s(l(-6))} Q ${s(c(13))} ${s(l(-16))} ${s(c(8))} ${s(l(-13))} L ${s(c(4))} ${s(l(-9))}" fill="${d.fill}" stroke="${d.stroke}" stroke-width="1" stroke-linejoin="round"/><ellipse cx="${s(c(-5.2))}" cy="${s(l(-1.1))}" rx="${s(1.55*o)}" ry="${s(2.15*o)}" fill="${f}"/><ellipse cx="${s(c(5.2))}" cy="${s(l(-1.1))}" rx="${s(1.55*o)}" ry="${s(2.15*o)}" fill="${f}"/><path d="M ${s(c(-3))} ${s(l(3))} Q ${s(c(-1.5))} ${s(l(6))} ${s(c(0))} ${s(l(3.5))} Q ${s(c(1.5))} ${s(l(6))} ${s(c(3))} ${s(l(3))}" fill="none" stroke="${p}" stroke-width="1.15" stroke-linecap="round"/><ellipse cx="${s(c(-9))}" cy="${s(l(4))}" rx="${s(2.6*o)}" ry="${s(1.25*o)}" fill="${m}" opacity=".92"/><ellipse cx="${s(c(9))}" cy="${s(l(4))}" rx="${s(2.6*o)}" ry="${s(1.25*o)}" fill="${m}" opacity=".92"/><path d="M ${s(c(-6))} ${s(l(-11))} Q ${s(c(0))} ${s(l(-14))} ${s(c(5))} ${s(l(-11))}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/></g>`;}});})(),(()=>{let{P:e,push:n}=o(`app-aurora`);n({name:`极光`,swatch:`#164e5b`,pageBg:`#04080e`,radius:18,sub:`极夜玻璃 + 流彩网格`,vars:{"--bd-bg":`#0d2632`,"--bd-line":`#9ee7dc`,"--bd-star":`#d9fff8`,"--st-black":`#173f49`,"--st-white":`#75ead3`,"--ui-accent":`#73dcc8`},defs:`<linearGradient id="${e(`bg`)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#061928"/><stop class="${e(`ac`)}" offset=".36" stop-color="#164e5b"/><stop class="${e(`ag`)}" offset=".64" stop-color="#236458"/><stop class="${e(`av`)}" offset="1" stop-color="#322b62"/></linearGradient>`+t(e(`kb`),`27%`,`20%`,null,[[`0`,`#527d86`],[`.28`,`#173f49`],[`.68`,`#071e2b`],[`1`,`#020914`]])+`<radialGradient id="${e(`kw`)}" cx="27%" cy="24%"><stop class="${e(`sl`)}" offset="0" stop-color="#f1ffff"/><stop class="${e(`sm`)}" offset=".44" stop-color="#75ead3"/><stop class="${e(`se`)}" offset=".76" stop-color="#6987e8"/><stop offset="1" stop-color="#443d91"/></radialGradient>`+r(e(`sh`))+a(e(`glow`),{std:2,color:`#67dfca`,op:1}),boardFill:`url(#${e(`bg`)})`,frame:s(2.2,`#73dcc8`,18),lineStroke:`#9ee7dc`,lineW:1.25,lineOpacity:.64,starFill:`#d9fff8`,starR:c,stone:({x:t,y:n,r,player:i})=>`<g filter="url(#${e(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${e(i===1?`kb`:`kw`)})" stroke="#8ff3df" stroke-width="1" filter="url(#${e(`glow`)})"/></g>`,boardMotions:[{id:`bmo-app-aurora-shift`,name:`极光换色`,desc:`盘底那三个色标按本体的 7s/9s/8s 来回缓移（本体原样，非新增光层）`,css:t=>`
          @keyframes ${t}-c{ to{ stop-color:#2e7989 } }
          @keyframes ${t}-g{ to{ stop-color:#4367a6 } }
          @keyframes ${t}-v{ to{ stop-color:#553a79 } }
          #board .${e(`ac`)}{ animation: ${t}-c 7s ease-in-out infinite alternate }
          #board .${e(`ag`)}{ animation: ${t}-g 9s ease-in-out infinite alternate }
          #board .${e(`av`)}{ animation: ${t}-v 8s ease-in-out infinite alternate }
          @media (prefers-reduced-motion:reduce){
            #board .${e(`ac`)},#board .${e(`ag`)},#board .${e(`av`)}{ animation:none }
          }
        `}],stoneMotions:[]});})();})(),Qe=[],(()=>{let e=({x:e,y:t,r:n,player:r,isLast:i,cfg:a})=>{let o=a,s=o.prefix,c=r===1?`url(#${s}Black)`:`url(#${s}White)`,l=``;return l+=`<ellipse cx="${e}" cy="${t+n*.2}" rx="${n*.98}" ry="${n*.92}" fill="#000" opacity="${o.shadowOpacity}"/>`,l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="${c}"/>`,r===1?(l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${o.blackEdge}" stroke-width="${o.edgeW}"/>`,l+=`<ellipse cx="${e-n*.34}" cy="${t-n*.38}" rx="${n*.3}" ry="${n*.19}" fill="${o.blackGlaze}" opacity="${o.blackGlazeOpacity}" transform="rotate(-32 ${e-n*.34} ${t-n*.38})"/>`,l+=`<ellipse cx="${e+n*.12}" cy="${t+n*.52}" rx="${n*.42}" ry="${n*.16}" fill="${o.blackBounce}" opacity="${o.blackBounceOpacity}"/>`):(l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${o.whiteEdge}" stroke-width="${o.edgeW}"/>`,l+=`<ellipse cx="${e-n*.33}" cy="${t-n*.36}" rx="${n*.26}" ry="${n*.17}" fill="#ffffff" opacity="${o.whiteGlazeOpacity}" transform="rotate(-32 ${e-n*.33} ${t-n*.36})"/>`,l+=`<ellipse cx="${e+n*.16}" cy="${t+n*.46}" rx="${n*.4}" ry="${n*.2}" fill="${o.whiteBounce}" opacity="${o.whiteBounceOpacity}"/>`),i&&(l+=`<circle class="${o.lastClass}" cx="${e}" cy="${t}" r="${n+2.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.8" opacity=".95"/><circle class="${o.lastClass}" cx="${e}" cy="${t}" r="${n+6}" fill="none" stroke="${o.lastRing}" stroke-width="1" opacity=".45"/>`),l;},t=e=>`
@keyframes ${e}-lastPulse{
  0%  {transform:scale(.90);opacity:.95}
  55% {transform:scale(1.30);opacity:.30}
  100%{transform:scale(1.48);opacity:0}
}
@keyframes ${e}-settle{
  0%  {transform:scale(.74)}
  62% {transform:scale(1.05)}
  100%{transform:scale(1)}
}
#board .${e}-last{transform-box:fill-box;transform-origin:center;animation:${e}-lastPulse 2.3s ease-out infinite}
#board #stones > circle{transform-box:fill-box;transform-origin:center;animation:${e}-settle .22s cubic-bezier(.34,1.56,.64,1) both}
@media (prefers-reduced-motion:reduce){#board .${e}-last,#board #stones > circle{animation:none}}
`,n=n=>{let r=n.id,i=e=>`${r}-${e}`,a=Object.assign({prefix:i(``),lastClass:i(`last`),lastRing:n.lastRing||`#cfe6ff`,edgeW:.9,shadowOpacity:.34,blackEdge:`rgba(150,190,240,.30)`,blackGlaze:`#dcecff`,blackGlazeOpacity:.72,blackBounce:`#4a7fc0`,blackBounceOpacity:.22,whiteEdge:`rgba(120,160,215,.42)`,whiteGlazeOpacity:.95,whiteBounce:`#a8c8ec`,whiteBounceOpacity:.5},n.stone||{}),o=n.css||``;Qe.push({id:r,name:n.name,swatch:n.swatch,pageBg:n.pageBg,vars:n.vars,defs:n.defs||``,boardFill:n.boardFill,lineStroke:n.lineStroke,lineW:n.lineW,lineOpacity:n.lineOpacity,lineFilter:n.lineFilter,starFill:n.starFill,starR:n.starR,starOpacity:n.starOpacity,boardOverlay:n.boardOverlay,frame:n.frame,gridExtra:n.gridExtra,stone:t=>e(Object.assign({},t,{cfg:a})),css:o,boardMotions:n.boardMotion?[{id:`bmo-${r}`,...n.boardMotion}]:[],stoneMotions:[{id:`smo-${r}-last`,name:`冷光当前手环`,desc:`最后一手挂两圈冷色光环，反复胀开`,css:()=>t(r)}]});},r=.46;n({id:`blue-nocturne`,name:`蓝调 · 夜曲绸缎`,swatch:`#3f6ea8`,pageBg:`#080f1c`,vars:{"--bd-bg":`#0d1b30`,"--bd-line":`#7ba6d6`,"--bd-star":`#cfe4fa`,"--st-black":`#16294a`,"--st-white":`#eaf2fb`,"--ui-accent":`#35619a`,"--bd-radius":`16px`},defs:`
      <linearGradient id="blue-nocturne-base" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#162a48"/><stop offset=".45" stop-color="#0e1f38"/>
        <stop offset="1" stop-color="#081324"/>
      </linearGradient>
      <!-- 两团错开的柔光：左上冷、右下沉 -->
      <radialGradient id="blue-nocturne-glowA" cx="24%" cy="18%" r="62%">
        <stop offset="0" stop-color="#6fa8e6" stop-opacity=".40"/>
        <stop offset=".55" stop-color="#3d6fa8" stop-opacity=".14"/>
        <stop offset="1" stop-color="#0b1a30" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-nocturne-glowB" cx="82%" cy="86%" r="66%">
        <stop offset="0" stop-color="#2a5a96" stop-opacity=".30"/>
        <stop offset=".6" stop-color="#12283f" stop-opacity=".10"/>
        <stop offset="1" stop-color="#060f1c" stop-opacity="0"/>
      </radialGradient>
      <!-- 绸缎：斜向的缎面光带，周期性明暗 -->
      <linearGradient id="blue-nocturne-satin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".24" stop-color="#bcd8f8" stop-opacity=".16"/>
        <stop offset=".38" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".62" stop-color="#9cc4f0" stop-opacity=".11"/>
        <stop offset=".78" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <pattern id="blue-nocturne-weave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <path d="M0 0V6" stroke="#8fb8e6" stroke-width=".7" opacity=".13"/>
        <path d="M0 3H6" stroke="#5d8cc4" stroke-width=".5" opacity=".07"/>
      </pattern>
      <radialGradient id="blue-nocturne-Black" cx="34%" cy="26%" r="78%">
        <stop offset="0" stop-color="#4a7cb8"/><stop offset=".26" stop-color="#22406e"/>
        <stop offset=".62" stop-color="#132a4e"/><stop offset="1" stop-color="#0a1730"/>
      </radialGradient>
      <radialGradient id="blue-nocturne-White" cx="34%" cy="26%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eaf3ff"/>
        <stop offset=".66" stop-color="#c6dcf6"/><stop offset="1" stop-color="#8fb2dc"/>
      </radialGradient>
    `,boardFill:`url(#blue-nocturne-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-nocturne-glowA)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-nocturne-glowB)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-nocturne-weave)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-nocturne-satin)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#8fc0f0" stroke-width="1.1" opacity=".26"/>`,lineStroke:`#8fb6e0`,lineW:1,lineOpacity:r,starFill:`#cfe4fa`,starR:3.2,starOpacity:.8,css:`
`}),n({id:`blue-velvet`,name:`蓝调 · 丝绒午夜`,swatch:`#2c3f79`,pageBg:`#070a17`,vars:{"--bd-bg":`#0a1130`,"--bd-line":`#8093d0`,"--bd-star":`#c8d4f8`,"--st-black":`#141d47`,"--st-white":`#e9eefb`,"--ui-accent":`#2f4076`,"--bd-radius":`18px`},defs:`
      <linearGradient id="blue-velvet-base" x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#141d47"/><stop offset=".5" stop-color="#0b1332"/>
        <stop offset="1" stop-color="#070c22"/>
      </linearGradient>
      <radialGradient id="blue-velvet-glowA" cx="18%" cy="14%" r="58%">
        <stop offset="0" stop-color="#7f9ae4" stop-opacity=".34"/>
        <stop offset=".5" stop-color="#3b4d92" stop-opacity=".13"/>
        <stop offset="1" stop-color="#070c22" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-velvet-glowB" cx="88%" cy="78%" r="60%">
        <stop offset="0" stop-color="#4a3a8c" stop-opacity=".32"/>
        <stop offset=".52" stop-color="#241d52" stop-opacity=".13"/>
        <stop offset="1" stop-color="#070c22" stop-opacity="0"/>
      </radialGradient>
      <!-- 丝绒：两向极细密绒线 + 一层吸光噪点 -->
      <pattern id="blue-velvet-pile" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 1.4H5M0 3.6H5" stroke="#93a6e0" stroke-width=".9" opacity=".10"/>
        <path d="M1.2 0V5M3.4 0V5" stroke="#5c6cb0" stroke-width=".6" opacity=".07"/>
      </pattern>
      <filter id="blue-velvet-nap" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="41" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope=".16" intercept="0"/></feComponentTransfer>
      </filter>
      <radialGradient id="blue-velvet-sheen" cx="26%" cy="20%" r="70%">
        <stop offset="0" stop-color="#b9c9f6" stop-opacity=".16"/>
        <stop offset=".62" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-velvet-Black" cx="33%" cy="25%" r="78%">
        <stop offset="0" stop-color="#5468b4"/><stop offset=".28" stop-color="#26325f"/>
        <stop offset=".64" stop-color="#151d45"/><stop offset="1" stop-color="#0a0f2a"/>
      </radialGradient>
      <radialGradient id="blue-velvet-White" cx="33%" cy="25%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eef1fd"/>
        <stop offset=".66" stop-color="#ccd6f4"/><stop offset="1" stop-color="#98a8d8"/>
      </radialGradient>
    `,boardFill:`url(#blue-velvet-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-velvet-glowA)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-velvet-glowB)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-velvet-pile)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#blue-velvet-nap)" opacity=".85" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-velvet-sheen)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="17" fill="none" stroke="#a0b0ee" stroke-width="1.2" opacity=".22"/>
            <rect x="7" y="7" width="606" height="606" rx="13" fill="none" stroke="#5b6aaa" stroke-width=".8" opacity=".16"/>`,lineStroke:`#93a4de`,lineW:.95,lineOpacity:r,starFill:`#c8d4f8`,starR:3.1,starOpacity:.72,stone:{blackGlaze:`#cfd9ff`,blackBounce:`#4a58a8`,whiteBounce:`#9fb0e4`,lastRing:`#b8c6ff`},css:`
`}),n({id:`blue-rain`,name:`蓝调 · 雨夜玻璃`,swatch:`#4a7fb5`,pageBg:`#060e18`,vars:{"--bd-bg":`#0c1c2e`,"--bd-line":`#86b4dd`,"--bd-star":`#d3e8fb`,"--st-black":`#152b44`,"--st-white":`#e9f4fb`,"--ui-accent":`#3a6d9c`,"--bd-radius":`14px`},defs:`
      <linearGradient id="blue-rain-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1a3d5c"/><stop offset="1" stop-color="#081320"/>
      </linearGradient>
      <radialGradient id="blue-rain-spot" cx="50%" cy="6%" r="76%">
        <stop offset="0" stop-color="#a8d4f8" stop-opacity=".40"/>
        <stop offset=".42" stop-color="#4d84bd" stop-opacity=".15"/>
        <stop offset="1" stop-color="#06101c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-rain-corner" cx="88%" cy="92%" r="58%">
        <stop offset="0" stop-color="#22496f" stop-opacity=".34"/>
        <stop offset="1" stop-color="#06101c" stop-opacity="0"/>
      </radialGradient>
      <!-- 玻璃雨痕：斜向拉长的水条 -->
      <pattern id="blue-rain-streaks" width="34" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
        <rect x="3" y="0" width="1.6" height="46" fill="#bfe0fa" opacity=".13"/>
        <rect x="13" y="0" width="1" height="46" fill="#9cc6ea" opacity=".09"/>
        <rect x="26" y="0" width="1.3" height="46" fill="#d6ecff" opacity=".07"/>
        <circle cx="22" cy="16" r="1.5" fill="#e6f4ff" opacity=".22"/>
        <circle cx="8" cy="34" r="1.1" fill="#e6f4ff" opacity=".18"/>
      </pattern>
      <!-- 水珠：大小不一的小圆，边缘更亮 -->
      <pattern id="blue-rain-drops" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
        <circle cx="14" cy="18" r="5.4" fill="none" stroke="#d8ecff" stroke-width=".8" opacity=".16"/>
        <circle cx="14" cy="18" r="1.5" fill="#f0f8ff" opacity=".20"/>
        <circle cx="52" cy="40" r="3.4" fill="none" stroke="#d8ecff" stroke-width=".7" opacity=".13"/>
        <circle cx="52" cy="40" r="1" fill="#f0f8ff" opacity=".16"/>
        <circle cx="30" cy="62" r="4.4" fill="none" stroke="#cfe6fa" stroke-width=".7" opacity=".11"/>
      </pattern>
      <filter id="blue-rain-refract" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="2" seed="7" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-rain-Black" cx="36%" cy="24%" r="78%">
        <stop offset="0" stop-color="#4f86bd"/><stop offset=".26" stop-color="#24455f"/>
        <stop offset=".62" stop-color="#12293e"/><stop offset="1" stop-color="#081828"/>
      </radialGradient>
      <radialGradient id="blue-rain-White" cx="36%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#ecf6ff"/>
        <stop offset=".66" stop-color="#c8e0f6"/><stop offset="1" stop-color="#90b6da"/>
      </radialGradient>
    `,boardFill:`#0c1c2e`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="14" fill="#123049"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#blue-rain-spot)"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#blue-rain-corner)"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#blue-rain-streaks)"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#blue-rain-drops)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="13" fill="none" stroke="#bfe0fa" stroke-width="1" opacity=".3"/>`,lineStroke:`#8fbade`,lineW:1,lineOpacity:r,lineFilter:`blue-rain-refract`,starFill:`#d3e8fb`,starR:3.1,starOpacity:.78,stone:{blackBounce:`#3f78b0`,whiteBounce:`#a4c8e8`,lastRing:`#d2ecff`},css:`
`}),n({id:`blue-abyss`,name:`蓝调 · 深海光柱`,swatch:`#2e6f9e`,pageBg:`#03101a`,vars:{"--bd-bg":`#06202f`,"--bd-line":`#7fc4d8`,"--bd-star":`#caf0f6`,"--st-black":`#0d2c3f`,"--st-white":`#e6f8fb`,"--ui-accent":`#256a8c`,"--bd-radius":`16px`},defs:`
      <linearGradient id="blue-abyss-base" x1="0" y1="0" x2=".4" y2="1">
        <stop offset="0" stop-color="#0d3b52"/><stop offset=".5" stop-color="#072636"/>
        <stop offset="1" stop-color="#031420"/>
      </linearGradient>
      <!-- 斜向光柱：三条不等宽的亮带 -->
      <linearGradient id="blue-abyss-shaft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#bfeef8" stop-opacity="0"/>
        <stop offset=".16" stop-color="#bfeef8" stop-opacity=".22"/>
        <stop offset=".24" stop-color="#ffffff" stop-opacity=".10"/>
        <stop offset=".30" stop-color="#bfeef8" stop-opacity="0"/>
        <stop offset=".58" stop-color="#a8e4f2" stop-opacity=".17"/>
        <stop offset=".68" stop-color="#ffffff" stop-opacity=".07"/>
        <stop offset=".74" stop-color="#a8e4f2" stop-opacity="0"/>
        <stop offset="1" stop-color="#cff2fa" stop-opacity=".10"/>
      </linearGradient>
      <radialGradient id="blue-abyss-glow" cx="28%" cy="16%" r="70%">
        <stop offset="0" stop-color="#7fd4ea" stop-opacity=".34"/>
        <stop offset=".5" stop-color="#2b6a88" stop-opacity=".13"/>
        <stop offset="1" stop-color="#031420" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-abyss-caustic" cx="74%" cy="82%" r="46%">
        <stop offset="0" stop-color="#8fe6f0" stop-opacity=".30"/>
        <stop offset=".55" stop-color="#3f8fa8" stop-opacity=".12"/>
        <stop offset="1" stop-color="#031420" stop-opacity="0"/>
      </radialGradient>
      <!-- 水纹：横向波纹线，越往下越疏 -->
      <pattern id="blue-abyss-ripple" width="52" height="26" patternUnits="userSpaceOnUse">
        <path d="M0 7q13 -6 26 0t26 0" fill="none" stroke="#c8f0fa" stroke-width=".7" opacity=".11"/>
        <path d="M0 19q13 -6 26 0t26 0" fill="none" stroke="#9cdcea" stroke-width=".6" opacity=".08"/>
      </pattern>
      <filter id="blue-abyss-warp" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency=".008 .02" numOctaves="2" seed="19" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-abyss-Black" cx="34%" cy="25%" r="78%">
        <stop offset="0" stop-color="#4a9db8"/><stop offset=".26" stop-color="#1c4a5e"/>
        <stop offset=".62" stop-color="#0d2a3a"/><stop offset="1" stop-color="#061a26"/>
      </radialGradient>
      <radialGradient id="blue-abyss-White" cx="34%" cy="25%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eafaff"/>
        <stop offset=".66" stop-color="#c2e6f2"/><stop offset="1" stop-color="#87b8d0"/>
      </radialGradient>
    `,boardFill:`url(#blue-abyss-base)`,boardOverlay:`
      <rect class="blue-abyss-shafts" x="0" y="0" width="620" height="620" rx="16" fill="#0a2f42"/>
      <rect class="blue-abyss-shafts" x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-abyss-shaft)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-abyss-glow)"/>
      <rect class="blue-abyss-caustics" x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-abyss-caustic)"/>
      <rect class="blue-abyss-rips" x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-abyss-ripple)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#a8e0f0" stroke-width="1.1" opacity=".28"/>`,lineStroke:`#84c6da`,lineW:1,lineOpacity:.42,lineFilter:`blue-abyss-warp`,starFill:`#caf0f6`,starR:3.2,starOpacity:.8,stone:{blackGlaze:`#d8f6ff`,blackBounce:`#3d90ac`,whiteBounce:`#a0d4e4`,lastRing:`#d6f6ff`},css:`
/* ★ 动效：光柱左右摇曳（14s）+ caustics 游动（11s）+ 水面波纹横移（9s） */
#board .blue-abyss-shafts{transform-box:fill-box;transform-origin:50% 0%;animation:blue-abyss-sway 14s ease-in-out infinite}
@keyframes blue-abyss-sway{
  0%  {transform:translateX(-14px) skewX(-3deg);opacity:.72}
  35% {transform:translateX(10px)  skewX(2.5deg);opacity:1}
  70% {transform:translateX(-6px)  skewX(-1deg);opacity:.84}
  100%{transform:translateX(-14px) skewX(-3deg);opacity:.72}
}
#board .blue-abyss-caustics{transform-box:fill-box;animation:blue-abyss-drift 11s ease-in-out infinite}
@keyframes blue-abyss-drift{
  0%  {transform:translate(-26px,-16px) scale(1);opacity:.5}
  50% {transform:translate(24px,18px) scale(1.14);opacity:.95}
  100%{transform:translate(-26px,-16px) scale(1);opacity:.5}
}
#board .blue-abyss-rips{animation:blue-abyss-flow 9s linear infinite}
@keyframes blue-abyss-flow{
  0%  {transform:translateY(0)}
  100%{transform:translateY(-26px)}
}
#board .blue-abyss-last{transform-box:fill-box;transform-origin:center;animation:blue-abyss-lastPulse 2.2s ease-out infinite}
`}),n({id:`blue-sapphire`,name:`蓝调 · 蓝宝石切面`,swatch:`#1f5fbf`,pageBg:`#061024`,vars:{"--bd-bg":`#0a1c46`,"--bd-line":`#8fb8f0`,"--bd-star":`#dceaff`,"--st-black":`#12295c`,"--st-white":`#eef4ff`,"--ui-accent":`#1f5fbf`,"--bd-radius":`12px`},defs:`
      <linearGradient id="blue-sapphire-base" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1a3f86"/><stop offset=".38" stop-color="#0e2456"/>
        <stop offset=".72" stop-color="#0a1c46"/><stop offset="1" stop-color="#061231"/>
      </linearGradient>
      <radialGradient id="blue-sapphire-table" cx="42%" cy="36%" r="58%">
        <stop offset="0" stop-color="#7fb0f4" stop-opacity=".34"/>
        <stop offset=".5" stop-color="#2a5bb0" stop-opacity=".15"/>
        <stop offset="1" stop-color="#0a1c46" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-sapphire-deep" cx="86%" cy="88%" r="52%">
        <stop offset="0" stop-color="#1a3a78" stop-opacity=".40"/>
        <stop offset="1" stop-color="#05101f" stop-opacity="0"/>
      </radialGradient>
      <!-- 切面：从中心发散的窄楔形亮带 -->
      <g id="blue-sapphire-facets">
        <path d="M310 310L120 40L196 30Z" fill="#bfd6ff" opacity=".13"/>
        <path d="M310 310L596 128L604 210Z" fill="#bcd4ff" opacity=".11"/>
        <path d="M310 310L470 598L392 606Z" fill="#a8c6f8" opacity=".09"/>
        <path d="M310 310L20 452L16 372Z" fill="#c8dcff" opacity=".10"/>
        <path d="M310 310L206 20L268 16Z" fill="#ffffff" opacity=".07"/>
      </g>
      <filter id="blue-sapphire-polish" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="31" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-sapphire-Black" cx="34%" cy="24%" r="78%">
        <stop offset="0" stop-color="#5c8ff0"/><stop offset=".26" stop-color="#22407f"/>
        <stop offset=".62" stop-color="#122b5e"/><stop offset="1" stop-color="#091c40"/>
      </radialGradient>
      <radialGradient id="blue-sapphire-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eaf2ff"/>
        <stop offset=".66" stop-color="#c4d8f8"/><stop offset="1" stop-color="#8aacea"/>
      </radialGradient>
    `,boardFill:`url(#blue-sapphire-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#blue-sapphire-table)"/>
      <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#blue-sapphire-deep)"/>
      <use href="#blue-sapphire-facets" filter="url(#blue-sapphire-polish)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="11" fill="none" stroke="#cfe0ff" stroke-width="1.4" opacity=".38"/>
            <rect x="6" y="6" width="608" height="608" rx="8" fill="none" stroke="#4a76c0" stroke-width=".8" opacity=".3"/>`,lineStroke:`#96bcf2`,lineW:1.05,lineOpacity:r,starFill:`#dceaff`,starR:3.6,starOpacity:.9,gridExtra:`<g fill="#dceaff" opacity=".2">
      ${[1,2,4,5,7,8,10,12,13].map(e=>[1,2,4,5,7,8,10,12,13].map(t=>`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="1.5"/>`).join(``)).join(``)}
    </g>`,stone:{blackGlaze:`#dcecff`,blackBounce:`#3a68d0`,whiteBounce:`#a6c0f4`,lastRing:`#dcecff`},css:`
`}),n({id:`blue-midnight`,name:`蓝调 · 午夜天幕`,swatch:`#2a3a8c`,pageBg:`#04060f`,vars:{"--bd-bg":`#141d4e`,"--bd-line":`#8a9ae8`,"--bd-star":`#dbe4ff`,"--st-black":`#12194a`,"--st-white":`#eaeefc`,"--ui-accent":`#2b3a8e`,"--bd-radius":`16px`},defs:`
      <linearGradient id="blue-midnight-base" x1="0" y1="0" x2=".7" y2="1">
        <stop offset="0" stop-color="#22306e"/><stop offset=".42" stop-color="#141d4e"/>
        <stop offset=".76" stop-color="#0c1136"/><stop offset="1" stop-color="#070a24"/>
      </linearGradient>
      <!-- 银河：斜向的弥散亮带 -->
      <linearGradient id="blue-midnight-milky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a8b8ff" stop-opacity="0"/>
        <stop offset=".3" stop-color="#b8c6ff" stop-opacity=".24"/>
        <stop offset=".44" stop-color="#ffffff" stop-opacity=".26"/>
        <stop offset=".58" stop-color="#9fb2ff" stop-opacity=".19"/>
        <stop offset="1" stop-color="#a8b8ff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="blue-midnight-glow" cx="22%" cy="14%" r="68%">
        <stop offset="0" stop-color="#8f9ff0" stop-opacity=".46"/>
        <stop offset=".5" stop-color="#38429a" stop-opacity=".19"/>
        <stop offset="1" stop-color="#070a24" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-midnight-horizon" cx="74%" cy="96%" r="62%">
        <stop offset="0" stop-color="#4e5fd0" stop-opacity=".48"/>
        <stop offset=".5" stop-color="#232c7e" stop-opacity=".2"/>
        <stop offset="1" stop-color="#070a24" stop-opacity="0"/>
      </radialGradient>
      <!-- 星星：不同亮度不同大小（数量与亮度都给足，否则暗底上等于没有） -->
      <pattern id="blue-midnight-stars" width="97" height="83" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="18" r="1.7" fill="#ffffff" opacity=".92"/>
        <circle cx="44" cy="9" r="1.1" fill="#e4ebff" opacity=".72"/>
        <circle cx="78" cy="26" r="1.4" fill="#ffffff" opacity=".82"/>
        <circle cx="26" cy="47" r="1" fill="#d0dcff" opacity=".62"/>
        <circle cx="62" cy="58" r="1.8" fill="#ffffff" opacity=".88"/>
        <circle cx="90" cy="72" r="1.2" fill="#e4ebff" opacity=".66"/>
        <circle cx="8" cy="76" r="1.3" fill="#ffffff" opacity=".7"/>
        <circle cx="36" cy="34" r=".9" fill="#e8eeff" opacity=".5"/>
        <circle cx="54" cy="24" r="1" fill="#ffffff" opacity=".58"/>
        <circle cx="72" cy="48" r=".8" fill="#dce4ff" opacity=".46"/>
      </pattern>
      <pattern id="blue-midnight-stars2" width="143" height="121" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
        <circle cx="20" cy="30" r="2.4" fill="#ffffff" opacity=".8"/>
        <circle cx="106" cy="76" r="2" fill="#eef2ff" opacity=".7"/>
        <circle cx="66" cy="14" r="1.5" fill="#ffffff" opacity=".6"/>
        <circle cx="128" cy="20" r="1.2" fill="#ffffff" opacity=".5"/>
      </pattern>
      <filter id="blue-midnight-twk" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="53" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale=".8" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-midnight-Black" cx="34%" cy="24%" r="78%">
        <stop offset="0" stop-color="#6478d8"/><stop offset=".26" stop-color="#282f77"/>
        <stop offset=".62" stop-color="#161c56"/><stop offset="1" stop-color="#0c1040"/>
      </radialGradient>
      <radialGradient id="blue-midnight-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eceffd"/>
        <stop offset=".66" stop-color="#c8d2f6"/><stop offset="1" stop-color="#94a0e0"/>
      </radialGradient>
    `,boardFill:`url(#blue-midnight-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-midnight-glow)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-midnight-horizon)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-midnight-stars)" filter="url(#blue-midnight-twk)"/>
      <rect class="blue-midnight-milky" x="-180" y="0" width="980" height="620" rx="16" fill="url(#blue-midnight-milky)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-midnight-stars2)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#9faeee" stroke-width="1.1" opacity=".3"/>`,lineStroke:`#7c90dc`,lineW:.95,lineOpacity:.44,starFill:`#dbe4ff`,starR:3.1,starOpacity:.75,stone:{blackGlaze:`#d8deff`,blackBounce:`#4a54c0`,whiteBounce:`#a4aee8`,lastRing:`#cfd8ff`},css:``,boardMotion:{name:`银河漂移`,desc:`一条斜向的星河光带在夜空中缓缓游过`,css:()=>`
#board .blue-midnight-milky{animation:blue-midnight-drift 12s ease-in-out infinite}
@keyframes blue-midnight-drift{
  0%  {transform:translate(-120px,-70px);opacity:.55}
  50% {transform:translate(90px,52px);opacity:1}
  100%{transform:translate(-120px,-70px);opacity:.55}
}
@media (prefers-reduced-motion:reduce){#board .blue-midnight-milky{animation:none}}
`}}),n({id:`blue-enamel`,name:`蓝调 · 珐琅青花`,swatch:`#3567c4`,pageBg:`#0a1228`,vars:{"--bd-bg":`#16367a`,"--bd-line":`#a8c4f0`,"--bd-star":`#eef3ff`,"--st-black":`#0e2450`,"--st-white":`#f2f6ff`,"--ui-accent":`#3567c4`,"--bd-radius":`16px`},defs:`
      <linearGradient id="blue-enamel-base" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#2a56a8"/><stop offset=".35" stop-color="#1b3d84"/>
        <stop offset=".7" stop-color="#132c66"/><stop offset="1" stop-color="#0c1e4a"/>
      </linearGradient>
      <radialGradient id="blue-enamel-glowA" cx="26%" cy="18%" r="64%">
        <stop offset="0" stop-color="#a8c8ff" stop-opacity=".38"/>
        <stop offset=".52" stop-color="#4a72c8" stop-opacity=".15"/>
        <stop offset="1" stop-color="#0c1e4a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-enamel-glowB" cx="84%" cy="88%" r="60%">
        <stop offset="0" stop-color="#0a1a44" stop-opacity=".52"/>
        <stop offset="1" stop-color="#0c1e4a" stop-opacity="0"/>
      </radialGradient>
      <!-- 珐琅釉光：一道宽的斜向反光带 -->
      <linearGradient id="blue-enamel-glaze" x1="0" y1="0" x2=".65" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".22"/>
        <stop offset=".22" stop-color="#dceaff" stop-opacity=".11"/>
        <stop offset=".42" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".8" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <!-- 青花叠色：深浅两遍蓝的笔触感 -->
      <pattern id="blue-enamel-cobalt" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
        <path d="M2 8q11 -7 22 0t22 0" fill="none" stroke="#4a78d0" stroke-width="2.6" opacity=".11"/>
        <path d="M0 30q11 -7 22 0t22 0" fill="none" stroke="#7fa4e8" stroke-width="1.6" opacity=".09"/>
      </pattern>
      <filter id="blue-enamel-soft" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="13" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-enamel-Black" cx="34%" cy="24%" r="78%">
        <stop offset="0" stop-color="#5c8af0"/><stop offset=".26" stop-color="#1e3a7e"/>
        <stop offset=".62" stop-color="#102552"/><stop offset="1" stop-color="#081638"/>
      </radialGradient>
      <radialGradient id="blue-enamel-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#f4f7ff"/>
        <stop offset=".66" stop-color="#d4dff8"/><stop offset="1" stop-color="#9db2e0"/>
      </radialGradient>
    `,boardFill:`url(#blue-enamel-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-enamel-glowA)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-enamel-cobalt)" filter="url(#blue-enamel-soft)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-enamel-glowB)"/>
      <rect class="blue-enamel-glaze" x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-enamel-glaze)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#dce8ff" stroke-width="1.6" opacity=".4"/>
            <rect x="8" y="8" width="604" height="604" rx="11" fill="none" stroke="#6f96e0" stroke-width=".9" opacity=".28"/>`,lineStroke:`#b4ccf2`,lineW:1.1,lineOpacity:.5,starFill:`#eef3ff`,starR:3.5,starOpacity:.9,stone:{blackGlaze:`#e0ecff`,blackBounce:`#3a68e0`,whiteBounce:`#a8c2f4`,lastRing:`#e4eeff`,blackGlazeOpacity:.82},css:``,boardMotion:{name:`釉光横扫`,desc:`器面上的高光带从左到右缓缓扫过`,css:()=>`
#board .blue-enamel-glaze{transform-box:fill-box;transform-origin:center;animation:blue-enamel-sheen 14s ease-in-out infinite alternate}
@keyframes blue-enamel-sheen{
  from{transform:translateX(-46px)}
  to  {transform:translateX(46px)}
}
@media (prefers-reduced-motion:reduce){#board .blue-enamel-glaze{animation:none}}
`}}),n({id:`blue-rimlight`,name:`蓝调 · 边缘光夜航`,swatch:`#4d8fd6`,pageBg:`#050a14`,vars:{"--bd-bg":`#17334d`,"--bd-line":`#7fb0dc`,"--bd-star":`#cfe6fa`,"--st-black":`#132538`,"--st-white":`#e9f2fa`,"--ui-accent":`#33689e`,"--bd-radius":`16px`},defs:`
      <radialGradient id="blue-rimlight-base" cx="50%" cy="50%" r="76%">
        <stop offset="0" stop-color="#12283e"/><stop offset=".34" stop-color="#17334d"/>
        <stop offset=".66" stop-color="#1e4262"/><stop offset=".88" stop-color="#2a5a7e"/>
        <stop offset="1" stop-color="#3a7396"/>
      </radialGradient>
      <!-- 四边边缘光：每条边一条渐隐亮带（透明度要给足，否则就是一块黑板） -->
      <linearGradient id="blue-rimlight-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfe9ff" stop-opacity=".72"/>
        <stop offset=".45" stop-color="#7fb4e0" stop-opacity=".26"/>
        <stop offset="1" stop-color="#a8d8ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="blue-rimlight-bot" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#9fd0f8" stop-opacity=".66"/>
        <stop offset=".5" stop-color="#5f97c8" stop-opacity=".22"/>
        <stop offset="1" stop-color="#6fb4f0" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="blue-rimlight-left" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b8dcff" stop-opacity=".62"/>
        <stop offset=".5" stop-color="#6f9fd0" stop-opacity=".2"/>
        <stop offset="1" stop-color="#8fc8f8" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="blue-rimlight-right" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#b8dcff" stop-opacity=".62"/>
        <stop offset=".5" stop-color="#6f9fd0" stop-opacity=".2"/>
        <stop offset="1" stop-color="#8fc8f8" stop-opacity="0"/>
      </linearGradient>
      <!-- 中央一团极弱的冷光，保证中心不是死黑 -->
      <radialGradient id="blue-rimlight-core" cx="46%" cy="42%" r="42%">
        <stop offset="0" stop-color="#4a7fa8" stop-opacity=".26"/>
        <stop offset="1" stop-color="#12283e" stop-opacity="0"/>
      </radialGradient>
      <pattern id="blue-rimlight-grain" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
        <path d="M0 0V7" stroke="#9fc8e8" stroke-width=".6" opacity=".09"/>
      </pattern>
      <filter id="blue-rimlight-haze" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="2" seed="61" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="blue-rimlight-Black" cx="30%" cy="22%" r="80%">
        <stop offset="0" stop-color="#5c92c8"/><stop offset=".24" stop-color="#22405e"/>
        <stop offset=".6" stop-color="#132537"/><stop offset="1" stop-color="#0a1624"/>
      </radialGradient>
      <radialGradient id="blue-rimlight-White" cx="30%" cy="22%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".30" stop-color="#eaf4fd"/>
        <stop offset=".66" stop-color="#c4dcf2"/><stop offset="1" stop-color="#8aaed2"/>
      </radialGradient>
    `,boardFill:`url(#blue-rimlight-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-rimlight-core)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-rimlight-grain)"/>
      <g class="blue-rimlight-rims">
        <rect x="0" y="0" width="620" height="210" fill="url(#blue-rimlight-top)" filter="url(#blue-rimlight-haze)"/>
        <rect x="0" y="410" width="620" height="210" fill="url(#blue-rimlight-bot)" filter="url(#blue-rimlight-haze)"/>
        <rect x="0" y="0" width="200" height="620" fill="url(#blue-rimlight-left)" filter="url(#blue-rimlight-haze)"/>
        <rect x="420" y="0" width="200" height="620" fill="url(#blue-rimlight-right)" filter="url(#blue-rimlight-haze)"/>
      </g>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#a8d8ff" stroke-width="1.3" opacity=".34"/>`,lineStroke:`#82b4e0`,lineW:1,lineOpacity:.46,starFill:`#cfe6fa`,starR:3.2,starOpacity:.78,stone:{blackGlaze:`#d4ecff`,blackBounce:`#3f7cb0`,whiteBounce:`#a6c8e8`,lastRing:`#d4ecff`},css:`
/* ★ 动效：四边边缘光整体呼吸（10s）—— 亮度与尺度一起动，幅度做得大 */
#board .blue-rimlight-rims{transform-box:fill-box;transform-origin:center;animation:blue-rimlight-breathe 10s ease-in-out infinite}
@keyframes blue-rimlight-breathe{
  0%  {opacity:.5;transform:scale(1)}
  50% {opacity:1;transform:scale(1.04)}
  100%{opacity:.5;transform:scale(1)}
}
`}),n({id:`blue-glacier`,name:`蓝调 · 冰川晨光`,swatch:`#6fa8d8`,pageBg:`#152a3c`,vars:{"--bd-bg":`#cfe4f2`,"--bd-line":`#4a7196`,"--bd-star":`#2f5578`,"--st-black":`#26496e`,"--st-white":`#ffffff`,"--ui-accent":`#4a86b8`,"--bd-radius":`16px`},defs:`
      <linearGradient id="blue-glacier-base" x1="0" y1="0" x2=".7" y2="1">
        <stop offset="0" stop-color="#eaf5fd"/><stop offset=".34" stop-color="#cfe6f5"/>
        <stop offset=".68" stop-color="#a8cee6"/><stop offset="1" stop-color="#7fadc9"/>
      </linearGradient>
      <radialGradient id="blue-glacier-sun" cx="22%" cy="16%" r="58%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
        <stop offset=".45" stop-color="#dff0fb" stop-opacity=".34"/>
        <stop offset="1" stop-color="#cfe6f5" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-glacier-deep" cx="84%" cy="86%" r="58%">
        <stop offset="0" stop-color="#4f7fa4" stop-opacity=".42"/>
        <stop offset=".6" stop-color="#7fa8c8" stop-opacity=".16"/>
        <stop offset="1" stop-color="#a8cee6" stop-opacity="0"/>
      </radialGradient>
      <!-- 冰层：大块断层斜带 -->
      <linearGradient id="blue-glacier-strata" x1="0" y1="0" x2=".5" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".30"/>
        <stop offset=".28" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".6" stop-color="#8fb8d6" stop-opacity=".16"/>
        <stop offset=".78" stop-color="#ffffff" stop-opacity=".12"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <!-- 冰裂纹：不规则折线，避免看出重复的模子 -->
      <pattern id="blue-glacier-crack" width="173" height="149" patternUnits="userSpaceOnUse" patternTransform="rotate(-7)">
        <path d="M6 12L38 44L24 81L52 112L44 141" fill="none" stroke="#5f8cae" stroke-width=".85" opacity=".22"/>
        <path d="M38 44L86 31M24 81L2 96M52 112L104 128" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".4"/>
        <path d="M120 6L98 52L126 88" fill="none" stroke="#6f9cc0" stroke-width=".75" opacity=".16"/>
        <path d="M98 52L60 66M126 88L160 78" fill="none" stroke="#ffffff" stroke-width="1" opacity=".32"/>
        <path d="M148 118L132 138L156 146" fill="none" stroke="#6f9cc0" stroke-width=".7" opacity=".15"/>
        <path d="M168 24L152 40M64 100L78 122" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".26"/>
      </pattern>
      <radialGradient id="blue-glacier-Black" cx="34%" cy="24%" r="78%">
        <stop offset="0" stop-color="#6fa0cc"/><stop offset=".28" stop-color="#3a6288"/>
        <stop offset=".64" stop-color="#26496e"/><stop offset="1" stop-color="#183450"/>
      </radialGradient>
      <radialGradient id="blue-glacier-White" cx="34%" cy="24%" r="74%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#fbfeff"/>
        <stop offset=".7" stop-color="#e2f0fa"/><stop offset="1" stop-color="#b6d2e6"/>
      </radialGradient>
    `,boardFill:`url(#blue-glacier-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-glacier-sun)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-glacier-deep)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-glacier-strata)"/>
      <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#blue-glacier-crack)" opacity=".8"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".55"/>
            <rect x="7" y="7" width="606" height="606" rx="12" fill="none" stroke="#6f9cc0" stroke-width=".8" opacity=".26"/>`,lineStroke:`#3f678c`,lineW:1.05,lineOpacity:.55,starFill:`#2f5578`,starR:3.5,starOpacity:.85,stone:{shadowOpacity:.26,blackEdge:`rgba(40,80,130,.55)`,blackGlaze:`#cfe8ff`,blackGlazeOpacity:.55,blackBounce:`#6fa0cc`,blackBounceOpacity:.4,whiteEdge:`rgba(90,140,190,.5)`,whiteBounce:`#9fc4de`,whiteBounceOpacity:.55,lastRing:`#2f5578`},css:`
`}),n({id:`blue-frost`,name:`蓝调 · 霜白冰棱`,swatch:`#9dc4e0`,pageBg:`#1b3244`,vars:{"--bd-bg":`#e6f1f8`,"--bd-line":`#567d9e`,"--bd-star":`#3a6486`,"--st-black":`#2c5578`,"--st-white":`#ffffff`,"--ui-accent":`#5a93bd`,"--bd-radius":`18px`},defs:`
      <linearGradient id="blue-frost-base" x1="0" y1="0" x2=".6" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#eef7fc"/>
        <stop offset=".66" stop-color="#d4e7f2"/><stop offset="1" stop-color="#b2cede"/>
      </linearGradient>
      <radialGradient id="blue-frost-hi" cx="18%" cy="12%" r="58%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".72"/>
        <stop offset=".46" stop-color="#ffffff" stop-opacity=".22"/>
        <stop offset="1" stop-color="#e6f1f8" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="blue-frost-lo" cx="88%" cy="90%" r="56%">
        <stop offset="0" stop-color="#5784ac" stop-opacity=".5"/>
        <stop offset=".5" stop-color="#93b8d2" stop-opacity=".26"/>
        <stop offset="1" stop-color="#d4e7f2" stop-opacity="0"/>
      </radialGradient>
      <!-- 霜花格纹：细密方格 -->
      <pattern id="blue-frost-grid" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 .5H11M.5 0V11" stroke="#8fb4cf" stroke-width=".45" opacity=".3"/>
      </pattern>
      <pattern id="blue-frost-spike" width="197" height="163" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)">
        <g stroke="#ffffff" stroke-width="1.3" opacity=".5" fill="none">
          <path d="M40 30L40 74M18 52H62M26 38L54 66M54 38L26 66"/>
        </g>
        <path d="M40 44l7 11-7 11-7-11z" fill="#cfe4f0" opacity=".34"/>
        <g stroke="#ffffff" stroke-width="1" opacity=".38" fill="none">
          <path d="M132 16L132 44M118 30H146M124 22L140 38M140 22L124 38"/>
        </g>
        <g stroke="#ffffff" stroke-width="1.15" opacity=".44" fill="none">
          <path d="M76 118L76 152M58 135H94M66 125L86 145M86 125L66 145"/>
        </g>
        <path d="M160 112l5 9-5 9-5-9z" fill="#cfe4f0" opacity=".3"/>
        <g stroke="#ffffff" stroke-width=".9" opacity=".3" fill="none">
          <path d="M172 62L172 80M163 71H181"/>
        </g>
        <g stroke="#ffffff" stroke-width=".85" opacity=".28" fill="none">
          <path d="M16 96L16 112M8 104H24"/>
        </g>
        <g stroke="#ffffff" stroke-width=".8" opacity=".24" fill="none">
          <path d="M104 62L104 78M96 70H112"/>
        </g>
      </pattern>
      <radialGradient id="blue-frost-Black" cx="34%" cy="24%" r="78%">
        <stop offset="0" stop-color="#7aa8cc"/><stop offset=".28" stop-color="#41698e"/>
        <stop offset=".64" stop-color="#2c5578"/><stop offset="1" stop-color="#1c3e5c"/>
      </radialGradient>
      <radialGradient id="blue-frost-White" cx="34%" cy="24%" r="74%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#fdfeff"/>
        <stop offset=".72" stop-color="#e8f3fa"/><stop offset="1" stop-color="#bcd6e6"/>
      </radialGradient>
    `,boardFill:`url(#blue-frost-base)`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-frost-hi)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-frost-grid)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-frost-lo)"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#blue-frost-spike)" opacity=".55"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="17" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".85"/>
            <rect x="8" y="8" width="604" height="604" rx="12" fill="none" stroke="#7fa8c8" stroke-width=".9" opacity=".3"/>`,lineStroke:`#4a7196`,lineW:1.1,lineOpacity:.52,starFill:`#3a6486`,starR:3.6,starOpacity:.9,gridExtra:`<g fill="#ffffff" opacity=".8">
      ${[0,1,3,4,5,7,9,10,11,13,14].map(e=>[0,1,3,4,5,7,9,10,11,13,14].map(t=>`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="1.6"/>`).join(``)).join(``)}
    </g>
    <g fill="none" stroke="#8fb4cf" stroke-width=".5" opacity=".4">
      ${[2,6,8,12].map(e=>[2,6,8,12].map(t=>`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="2.6"/>`).join(``)).join(``)}
    </g>`,stone:{shadowOpacity:.3,blackEdge:`rgba(30,70,115,.6)`,blackGlaze:`#dcefff`,blackGlazeOpacity:.6,blackBounce:`#7aa8cc`,blackBounceOpacity:.42,whiteEdge:`rgba(80,130,175,.55)`,whiteBounce:`#a8c8dd`,whiteBounceOpacity:.6,lastRing:`#2c5578`},css:`
`});})(),$e=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,$e.push(t);}}),t=[[3,3],[3,11],[11,3],[11,11],[7,7]],n=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;{let{P:t,Q:r,push:i}=e(`pencil-forest`);i({name:`彩铅 · 森林厚涂`,swatch:`#6f9b4e`,pageBg:`#20241a`,vars:{"--bd-bg":`#d9c49a`,"--bd-line":`#3f3423`,"--bd-star":`#3a3020`,"--st-black":`#2f3226`,"--st-white":`#f3ead6`,"--ui-accent":`#6f9b4e`,"--bd-radius":`18px`},defs:`
        <pattern id="${t(`kraft`)}" width="34" height="34" patternUnits="userSpaceOnUse">
          <rect width="34" height="34" fill="#d9c49a"/>
          <path d="M0 11H34M0 25H34" stroke="#bfa476" stroke-width=".7" opacity=".55"/>
          <path d="M9 0V34M23 0V34" stroke="#e3d0a8" stroke-width=".5" opacity=".45"/>
          <path d="M2 4h5M20 30h6" stroke="#b1935f" stroke-width="1" opacity=".3"/>
        </pattern>
        <pattern id="${t(`hatchA`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <path d="M0 0V9" stroke="#6f9b4e" stroke-width="3" opacity=".34"/>
        </pattern>
        <pattern id="${t(`hatchB`)}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(17)">
          <path d="M0 0V10" stroke="#c8892f" stroke-width="2.4" opacity=".26"/>
        </pattern>
        <pattern id="${t(`hatchC`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-63)">
          <path d="M0 0V13" stroke="#4f7f3c" stroke-width="2" opacity=".2"/>
        </pattern>
        <pattern id="${t(`hatchD`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
          <path d="M0 0V16" stroke="#8b6f3e" stroke-width="1.2" opacity=".18"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" seed="7" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".16" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="13" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`edge`)}" x="-14%" y="-14%" width="128%" height="128%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="5.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`crayon`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="31" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="3" result="g"/>
          <feColorMatrix in="g" type="saturate" values="0" result="gg"/>
          <feComponentTransfer in="gg" result="ga"><feFuncA type="linear" slope=".34" intercept=".72"/></feComponentTransfer>
          <feComposite in="d" in2="ga" operator="in"/>
        </filter>
        <radialGradient id="${r(`blk`)}" cx="34%" cy="24%" r="78%">
          <stop offset="0" stop-color="#7d8272"/><stop offset=".3" stop-color="#4b5044"/>
          <stop offset=".68" stop-color="#31362b"/><stop offset="1" stop-color="#1d2018"/>
        </radialGradient>
        <radialGradient id="${r(`wht`)}" cx="34%" cy="24%" r="78%">
          <stop offset="0" stop-color="#fffdf4"/><stop offset=".32" stop-color="#f6efd9"/>
          <stop offset=".68" stop-color="#ddceac"/><stop offset="1" stop-color="#b0a07c"/>
        </radialGradient>
      `,boardFill:`url(#${t(`kraft`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`hatchA`)})" opacity=".72"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`hatchB`)})" opacity=".6"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`hatchC`)})" opacity=".55"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`hatchD`)})" opacity=".5"/>
        <ellipse class="${t(`glow`)}" cx="170" cy="200" rx="300" ry="240" fill="#fff3c4" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="15" fill="none" stroke="#6b5738" stroke-width="5.5" filter="url(#${t(`edge`)})" opacity=".95"/>
        <rect x="14" y="14" width="592" height="592" rx="11" fill="none" stroke="#f2e4bf" stroke-width="2" filter="url(#${t(`wob`)})" opacity=".7"/>
      `,lineStroke:`#3f3423`,lineW:1.9,lineOpacity:.8,lineFilter:t(`wob`),starFill:`#3a3020`,starR:4.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#2f2717" stroke-width="3.4" filter="url(#${t(`wob`)})" opacity=".85"/>
        <path d="M46 46H574V574H46Z" fill="none" stroke="#f6e9c6" stroke-width="1.1" filter="url(#${t(`wob`)})" opacity=".55"/>
      `,stone:({x:e,y:n,r:i,player:a,isLast:o})=>{let s=`url(#${r(a===1?`blk`:`wht`)})`,c=a===1?`#241f16`:`#9c8b64`,l=`<circle cx="${e}" cy="${n}" r="${i}" fill="${s}"/><circle cx="${e}" cy="${n}" r="${i}" fill="url(#${t(a===1?`hatchC`:`hatchB`)})" opacity=".3"/><path d="M${e-i*.62} ${n-i*.5}A${i*.92} ${i*.92} 0 0 1 ${e+i*.2} ${n-i*.78}" fill="none" stroke="#fff6dc" stroke-width="${i*.17}" stroke-linecap="round" opacity="${a===1?`.42`:`.72`}"/><circle cx="${e}" cy="${n}" r="${i}" fill="none" stroke="${c}" stroke-width="${i*.13}" filter="url(#${t(`crayon`)})"/>`;return o&&(l+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${n}" r="${i*.78}" fill="none" stroke="#ffcf4d" stroke-width="${i*.17}"/>`),l;},css:``,boardMotions:[{id:`bmo-pencil-forest`,name:`光晕漂移`,desc:`一团透过树冠的光在纸面上缓慢游走`,css:()=>`
        @keyframes ${t(`glowmove`)} {
          0%   { transform: translate(-150px, 90px) }
          100% { transform: translate(430px, -40px) }
        }
        #board .${t(`glow`)} { animation: ${t(`glowmove`)} 15s ease-in-out infinite alternate; }
        ${n(`#board .${t(`glow`)}`)}
      `}],stoneMotions:[{id:`smo-pencil-forest`,name:`当前手蜡笔脉冲`,desc:`最后一手外圈一圈蜡笔色反复胀开（常驻）`,css:()=>`
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.66); opacity: .9 }
          70%  { transform: scale(1.75); opacity: 0 }
          100% { transform: scale(1.75); opacity: 0 }
        }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
        ${n(`#board #stones .${t(`pulse`)}`)}
      `}]});}{let{P:r,Q:i,push:a}=e(`pencil-berry`);a({name:`彩铅 · 甜点奶油`,swatch:`#e08aa0`,pageBg:`#2c2124`,vars:{"--bd-bg":`#fbeedd`,"--bd-line":`#a9765f`,"--bd-star":`#c9808f`,"--st-black":`#5a3f45`,"--st-white":`#fffaf0`,"--ui-accent":`#e08aa0`,"--bd-radius":`20px`},defs:`
        <pattern id="${r(`paper`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#fbeedd"/>
          <path d="M0 7H24M0 18H24" stroke="#e8d3b8" stroke-width=".5" opacity=".5"/>
          <path d="M12 0V24" stroke="#f1e0c8" stroke-width=".45" opacity=".45"/>
        </pattern>
        <pattern id="${r(`ring`)}" width="19" height="19" patternUnits="userSpaceOnUse">
          <path d="M9.5 2.5a3 3 0 1 0 .001 0M9.5 7.2a2 2 0 1 0 .001 0" fill="none" stroke="#e894aa" stroke-width="3" opacity=".34"/>
        </pattern>
        <pattern id="${r(`swirl`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M3 21c0-8 4-12 9-12s9 4 9 12" fill="none" stroke="#a8cbe0" stroke-width="3" opacity=".28"/>
        </pattern>
        <pattern id="${r(`hatch`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V9" stroke="#dd9db0" stroke-width="2.6" opacity=".2"/>
        </pattern>
        <filter id="${r(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="19" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${r(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="9" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${r(`soft`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="23" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${r(`lace`)}" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency=".12" numOctaves="2" seed="6" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${i(`blk`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#9c7a78"/><stop offset=".3" stop-color="#6d4f52"/>
          <stop offset=".7" stop-color="#543b41"/><stop offset="1" stop-color="#3a2830"/>
        </radialGradient>
        <radialGradient id="${i(`wht`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#fff6ef"/>
          <stop offset=".72" stop-color="#f4dddc"/><stop offset="1" stop-color="#d9b7b8"/>
        </radialGradient>
      `,boardFill:`url(#${r(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${r(`ring`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${r(`swirl`)})" opacity=".7"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${r(`hatch`)})" opacity=".6"/>
        <circle class="${r(`berry`)}" style="--i:0" cx="120" cy="120" r="9" fill="#f2a9b8" opacity=".45"/>
        <circle class="${r(`berry`)}" style="--i:1" cx="500" cy="150" r="7" fill="#a8cbe0" opacity=".45"/>
        <circle class="${r(`berry`)}" style="--i:2" cx="140" cy="500" r="8" fill="#f5cf94" opacity=".45"/>
        <circle class="${r(`berry`)}" style="--i:3" cx="510" cy="500" r="6" fill="#b7dca6" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" rx="20" filter="url(#${r(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="16" fill="none" stroke="#e08aa0" stroke-width="5" filter="url(#${r(`lace`)})" opacity=".9" stroke-dasharray="9 4"/>
        <rect x="15" y="15" width="590" height="590" rx="13" fill="none" stroke="#b8768a" stroke-width="1.6" filter="url(#${r(`wob`)})" opacity=".7"/>
      `,lineStroke:`#b07e66`,lineW:1.15,lineOpacity:.66,lineFilter:r(`wob`),starFill:`#c9808f`,starR:3.6,gridExtra:t.map(([e,t])=>`<circle cx="${46+528/14*t}" cy="${46+528/14*e}" r="8.2" fill="none" stroke="#e6a7b6" stroke-width="1.2" opacity=".55"/>`).join(``),stone:({x:e,y:t,r:n,player:a,isLast:o})=>{let s=`url(#${i(a===1?`blk`:`wht`)})`,c=a===1?`#4a3237`:`#c08e97`,l=`<circle cx="${e}" cy="${t}" r="${n}" fill="${s}" filter="url(#${r(`soft`)})"/><circle cx="${e}" cy="${t}" r="${n*.74}" fill="url(#${r(`ring`)})" opacity="${a===1?`.22`:`.4`}"/><ellipse cx="${e-n*.34}" cy="${t-n*.36}" rx="${n*.3}" ry="${n*.21}" fill="#fff" opacity="${a===1?`.3`:`.85`}" transform="rotate(-32 ${e-n*.34} ${t-n*.36})"/><circle cx="${e-n*.52}" cy="${t-n*.52}" r="${n*.1}" fill="#fff" opacity="${a===1?`.45`:`.95`}"/><circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${c}" stroke-width="${n*.1}" opacity=".8"/>`;return o&&(l+=`<circle class="${r(`pulse`)}" cx="${e}" cy="${t}" r="${n*.82}" fill="none" stroke="#ff9fb6" stroke-width="${n*.16}" stroke-dasharray="${n*.5} ${n*.3}"/>`),l;},css:``,boardMotions:[{id:`bmo-pencil-berry`,name:`糖粒浮动`,desc:`四颗糖珠各自缓慢浮游，按索引错开相位`,css:()=>`
        /* 四颗各走各的：同步平移会一眼看成"整块板在动"。
           位移收到 5px 以内、周期 14s —— 背景级的动，不抢棋。 */
        @keyframes ${r(`float`)} {
          0%,100% { transform: translate(0,0) }
          25%     { transform: translate(3px,-4px) }
          50%     { transform: translate(5px,1px) }
          75%     { transform: translate(2px,4px) }
        }
        #board .${r(`berry`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${r(`float`)} 14s ease-in-out infinite;
          animation-delay: calc(var(--i) * -3.7s);
        }
        ${n(`#board .${r(`berry`)}`)}
      `}],stoneMotions:[{id:`smo-pencil-berry`,name:`当前手糖霜脉冲 · 自转`,desc:`最后一手的虚线圈一边胀开一边转（常驻）`,css:()=>`
        @keyframes ${r(`spin`)} { to { transform: rotate(360deg) } }
        @keyframes ${r(`pulse`)} {
          0%   { transform: scale(.7); opacity: .95 }
          100% { transform: scale(1.9); opacity: 0 }
        }
        #board #stones .${r(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${r(`pulse`)} 1.6s ease-out infinite, ${r(`spin`)} 5s linear infinite;
        }
        ${n(`#board #stones .${r(`pulse`)}`)}
      `}]});}{let{P:t,Q:n,push:r}=e(`pencil-mint`);r({name:`彩铅 · 薄荷花园`,swatch:`#5fa98a`,pageBg:`#1e2823`,vars:{"--bd-bg":`#dfe4d6`,"--bd-line":`#4b6553`,"--bd-star":`#3f6b52`,"--st-black":`#31463c`,"--st-white":`#f7f7ee`,"--ui-accent":`#5fa98a`,"--bd-radius":`16px`},defs:`
        <pattern id="${t(`card`)}" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#dfe4d6"/>
          <path d="M0 14H28" stroke="#c8d0bc" stroke-width=".6" opacity=".5"/>
          <path d="M14 0V28" stroke="#eef1e6" stroke-width=".5" opacity=".5"/>
          <path d="M3 24h4M21 5h4" stroke="#b9c2ae" stroke-width=".9" opacity=".4"/>
        </pattern>
        <pattern id="${t(`fineA`)}" width="5.5" height="5.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)">
          <path d="M0 0V5.5" stroke="#5fa98a" stroke-width="1.1" opacity=".38"/>
        </pattern>
        <pattern id="${t(`fineB`)}" width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
          <path d="M0 0V6.5" stroke="#8ba86a" stroke-width="1" opacity=".3"/>
        </pattern>
        <pattern id="${t(`fineC`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(84)">
          <path d="M0 0V12" stroke="#3f6b52" stroke-width=".9" opacity=".2"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.05" numOctaves="3" seed="27" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".12" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="17" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`pencil`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="41" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="34%" cy="25%" r="78%">
          <stop offset="0" stop-color="#77907f"/><stop offset=".32" stop-color="#4b6455"/>
          <stop offset=".7" stop-color="#33473c"/><stop offset="1" stop-color="#22322a"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="34%" cy="25%" r="78%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f7f8ee"/>
          <stop offset=".7" stop-color="#e0e5d4"/><stop offset="1" stop-color="#bcc4ab"/>
        </radialGradient>
      `,boardFill:`url(#${t(`card`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${t(`fineA`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${t(`fineB`)})" opacity=".75"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${t(`fineC`)})" opacity=".6"/>
        <path d="M96 96c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M494 96c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M96 494c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M494 494c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M310 84c22-14 40-6 44 10-18 8-36 4-44-10Z" fill="#8fc188" opacity=".45"/>
        <path d="M310 536c22 14 40 6 44-10-18-8-36-4-44 10Z" fill="#8fc188" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" rx="16" filter="url(#${t(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="11" fill="none" stroke="#3f6b52" stroke-width="4.6" filter="url(#${t(`wob`)})"/>
        <rect x="14.5" y="14.5" width="591" height="591" rx="8" fill="none" stroke="#f4f7ea" stroke-width="2" filter="url(#${t(`wob`)})" opacity=".85"/>
        <rect x="19" y="19" width="582" height="582" rx="6" fill="none" stroke="#6f9a7c" stroke-width="1" filter="url(#${t(`wob`)})" opacity=".6"/>
      `,lineStroke:`#4b6553`,lineW:1,lineOpacity:.72,lineFilter:t(`wob`),starFill:`#3f6b52`,starR:3.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#2f5340" stroke-width="2.6" filter="url(#${t(`wob`)})" opacity=".9"/>
        <path d="M51 51H569V569H51Z" fill="none" stroke="#ffffff" stroke-width="1" filter="url(#${t(`wob`)})" opacity=".7"/>
      `,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`<circle cx="${e}" cy="${r}" r="${i}" fill="${`url(#${n(a===1?`blk`:`wht`)})`}" filter="url(#${t(`pencil`)})"/><circle cx="${e}" cy="${r}" r="${i*.8}" fill="url(#${t(a===1?`fineA`:`fineB`)})" opacity=".55"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="none"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="#24382c" stroke-width="${i*.1}" filter="url(#${t(`pencil`)})"/><circle cx="${e}" cy="${r}" r="${i-i*.16}" fill="none" stroke="#ffffff" stroke-width="${i*.035}" opacity="${a===1?`.55`:`.9`}"/><path d="M${e-i*.5} ${r-i*.58}q${i*.5} -${i*.34} ${i*.95} 0" fill="none" stroke="#fff" stroke-width="${i*.1}" stroke-linecap="round" opacity="${a===1?`.35`:`.8`}"/>`;return o&&(s+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#8fe0b4" stroke-width="${i*.14}"/>`),s;},css:`
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.75); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        @keyframes ${t(`line`)} { to { stroke-dashoffset: -289.02628 } }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-sky`);r({name:`彩铅 · 晴空叠涂`,swatch:`#5b93d6`,pageBg:`#1b2436`,vars:{"--bd-bg":`#e8eef7`,"--bd-line":`#3f5f92`,"--bd-star":`#3f6fb5`,"--st-black":`#2f4a70`,"--st-white":`#fbfcff`,"--ui-accent":`#5b93d6`,"--bd-radius":`22px`},defs:`
        <pattern id="${t(`wc`)}" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#e8eef7"/>
          <path d="M0 15H30" stroke="#cfdaeb" stroke-width=".8" opacity=".55"/>
          <path d="M15 0V30" stroke="#f4f8ff" stroke-width=".7" opacity=".55"/>
          <path d="M4 25a3 3 0 0 1 4-4" fill="none" stroke="#c2cfe4" stroke-width="1" opacity=".5"/>
        </pattern>
        <pattern id="${t(`lay1`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <ellipse cx="7" cy="7" rx="6" ry="9" fill="#5b93d6" opacity=".16"/>
        </pattern>
        <pattern id="${t(`lay2`)}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(47)">
          <ellipse cx="9" cy="9" rx="8" ry="6" fill="#8fc0ea" opacity=".2"/>
        </pattern>
        <pattern id="${t(`lay3`)}" width="26" height="26" patternUnits="userSpaceOnUse">
          <ellipse cx="13" cy="13" rx="11" ry="8" fill="#ffd97a" opacity=".13"/>
        </pattern>
        <pattern id="${t(`hatch`)}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(62)">
          <path d="M0 0V7" stroke="#4a7fc4" stroke-width="1.6" opacity=".22"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".4" numOctaves="4" seed="5" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".14" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="29" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`mix`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="3" seed="11" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`cloud`)}" x="-60%" y="-60%" width="220%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="3" seed="8" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="42" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feGaussianBlur in="d" stdDeviation="13" result="b"/>
          <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="15" result="m"/>
          <feColorMatrix in="m" type="saturate" values="0" result="mm"/>
          <feComponentTransfer in="mm" result="ma"><feFuncA type="linear" slope=".55" intercept=".5"/></feComponentTransfer>
          <feComposite in="b" in2="ma" operator="in"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6f8cb8"/><stop offset=".32" stop-color="#456596"/>
          <stop offset=".7" stop-color="#2f4a74"/><stop offset="1" stop-color="#20334f"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#f9fbff"/>
          <stop offset=".72" stop-color="#dfe8f7"/><stop offset="1" stop-color="#b6c6e0"/>
        </radialGradient>
      `,boardFill:`url(#${t(`wc`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${t(`lay1`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${t(`lay2`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${t(`lay3`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${t(`hatch`)})" opacity=".55"/>
        <path class="${t(`cloud`)}" d="M60 190c26-30 70-26 84-4 16-22 58-20 68 6 20-8 44 10 38 30-8 22-52 24-96 18-52-6-108-20-94-50Z" fill="#ffffff" opacity=".85" filter="url(#${t(`cloud`)})"/>
        <path class="${t(`cloud`)}" d="M300 130c22-26 60-22 72-3 14-19 50-17 58 5 17-7 38 8 33 26-7 19-45 21-83 16-45-5-92-17-80-44Z" fill="#eef5ff" opacity=".8" filter="url(#${t(`cloud`)})"/>
        <path class="${t(`cloud2`)}" d="M320 430c24-28 66-24 78-4 15-20 54-18 64 6 18-8 40 9 35 28-8 20-48 22-90 17-48-6-100-19-87-47Z" fill="#ffffff" opacity=".7" filter="url(#${t(`cloud`)})"/>
        <path class="${t(`cloud2`)}" d="M40 470c22-26 58-22 70-3 13-18 48-16 56 5 16-7 36 8 31 25-7 18-43 20-80 15-43-5-88-16-77-42Z" fill="#eef5ff" opacity=".65" filter="url(#${t(`cloud`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="22" filter="url(#${t(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="18" fill="none" stroke="#3f6fb5" stroke-width="5" filter="url(#${t(`wob`)})" opacity=".92"/>
        <path d="M20 46c14-16 34-14 42-2 10-12 30-10 34 4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <path d="M520 590c14-16 34-14 42-2" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      `,lineStroke:`#3f5f92`,lineW:1.35,lineOpacity:.7,lineFilter:t(`wob`),starFill:`#3f6fb5`,starR:3.3,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`<circle cx="${e}" cy="${r}" r="${i}" fill="${`url(#${n(a===1?`blk`:`wht`)})`}" filter="url(#${t(`mix`)})"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(a===1?`lay2`:`lay3`)})" opacity=".8"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(`hatch`)})" opacity=".5"/><ellipse cx="${e-i*.3}" cy="${r-i*.32}" rx="${i*.34}" ry="${i*.2}" fill="#fff" opacity="${a===1?`.35`:`.9`}" transform="rotate(-35 ${e-i*.3} ${r-i*.32})"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="#2f6fc4" stroke-width="${i*.12}" filter="url(#${t(`mix`)})" opacity=".9"/><circle cx="${e}" cy="${r}" r="${i*.84}" fill="none" stroke="#ffffff" stroke-width="${i*.04}" opacity=".5"/>`;return o&&(s+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#3f86e0" stroke-width="${i*.16}"/>`),s;},css:`
        @keyframes ${t(`drift`)} {
          0%   { transform: translate(-120px, 40px) }
          100% { transform: translate(420px, -30px) }
        }
        @keyframes ${t(`drift2`)} {
          0%   { transform: translate(140px, -60px) }
          100% { transform: translate(-360px, 50px) }
        }
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.8); opacity: 0 }
        }
        #board .${t(`cloud`)}  { animation: ${t(`drift`)} 21s ease-in-out infinite alternate; }
        #board .${t(`cloud2`)} { animation: ${t(`drift2`)} 27s ease-in-out infinite alternate; }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
      `});}{let{P:n,Q:r,push:i}=e(`pencil-candy`);i({name:`彩铅 · 糖果糖球`,swatch:`#f2879f`,pageBg:`#2a1f2b`,vars:{"--bd-bg":`#fdf6f0`,"--bd-line":`#9a6b7e`,"--bd-star":`#e0748f`,"--st-black":`#5d3a58`,"--st-white":`#fff8fb`,"--ui-accent":`#f2879f`,"--bd-radius":`22px`},defs:`
        <pattern id="${n(`pad`)}" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#fdf6f0"/>
          <path d="M0 10H20" stroke="#efe0d6" stroke-width=".45" opacity=".55"/>
          <path d="M10 0V20" stroke="#f6eae2" stroke-width=".4" opacity=".5"/>
        </pattern>
        <pattern id="${n(`candy1`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <circle cx="4" cy="4" r="3" fill="#f24f7a" opacity=".3"/>
          <circle cx="11" cy="11" r="2.4" fill="#ffb02e" opacity=".3"/>
        </pattern>
        <pattern id="${n(`candy2`)}" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.4" fill="#3fc1b6" opacity=".26"/>
          <circle cx="16" cy="15" r="2.6" fill="#9b6fe0" opacity=".26"/>
          <circle cx="3" cy="17" r="2" fill="#ffd94a" opacity=".3"/>
        </pattern>
        <pattern id="${n(`fine`)}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V5" stroke="#e093ab" stroke-width=".9" opacity=".3"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="37" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".09" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="3" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`sugar`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.9" numOctaves="2" seed="47" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <linearGradient id="${r(`sheen`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffd9e6" stop-opacity=".75"/>
          <stop offset=".5" stop-color="#fffbe8" stop-opacity=".25"/>
          <stop offset="1" stop-color="#a8e4f0" stop-opacity=".6"/>
        </linearGradient>
        <radialGradient id="${r(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#b07ea4"/><stop offset=".3" stop-color="#835076"/>
          <stop offset=".7" stop-color="#613a58"/><stop offset="1" stop-color="#432840"/>
        </radialGradient>
        <radialGradient id="${r(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".32" stop-color="#fff6fa"/>
          <stop offset=".7" stop-color="#f7dbec"/><stop offset="1" stop-color="#d5aec7"/>
        </radialGradient>
      `,boardFill:`url(#${n(`pad`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${n(`candy1`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${n(`candy2`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${n(`fine`)})" opacity=".7"/>
        <ellipse class="${n(`sheen`)}" cx="150" cy="200" rx="300" ry="230" fill="url(#${r(`sheen`)})" opacity=".35"/>
        <rect x="0" y="0" width="620" height="620" rx="22" filter="url(#${n(`grain`)})" opacity=".5" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="18" fill="none" stroke="#f2879f" stroke-width="5.4" filter="url(#${n(`wob`)})"/>
        <rect x="15.5" y="15.5" width="589" height="589" rx="14" fill="none" stroke="#ffd94a" stroke-width="2.2" filter="url(#${n(`wob`)})" opacity=".85"/>
        <circle cx="34" cy="34" r="4" fill="#3fc1b6" opacity=".7"/>
        <circle cx="586" cy="34" r="4" fill="#9b6fe0" opacity=".7"/>
        <circle cx="34" cy="586" r="4" fill="#ffb02e" opacity=".7"/>
        <circle cx="586" cy="586" r="4" fill="#f24f7a" opacity=".7"/>
      `,lineStroke:`#9a6b7e`,lineW:1.05,lineOpacity:.68,lineFilter:n(`wob`),starFill:`#e0748f`,starR:3.5,gridExtra:t.map(([e,t])=>{let n=46+528/14*t,r=46+528/14*e;return`<path d="M${n} ${r-7.5}L${n+2.2} ${r-2.2}L${n+7.5} ${r}L${n+2.2} ${r+2.2}L${n} ${r+7.5}L${n-2.2} ${r+2.2}L${n-7.5} ${r}L${n-2.2} ${r-2.2}Z" fill="#e0748f" opacity=".5"/>`;}).join(``),stone:({x:e,y:t,r:i,player:a,isLast:o})=>{let s=`url(#${r(a===1?`blk`:`wht`)})`,c=a===1?`#3f2440`:`#c07fa2`,l=`<circle cx="${e}" cy="${t}" r="${i}" fill="${s}" filter="url(#${n(`sugar`)})"/><circle cx="${e}" cy="${t}" r="${i}" fill="url(#${n(a===1?`candy2`:`candy1`)})" opacity=".5"/><ellipse cx="${e-i*.34}" cy="${t-i*.34}" rx="${i*.3}" ry="${i*.2}" fill="#fff" opacity="${a===1?`.42`:`.95`}" transform="rotate(-38 ${e-i*.34} ${t-i*.34})"/><circle cx="${e-i*.56}" cy="${t-i*.54}" r="${i*.09}" fill="#fff" opacity="${a===1?`.55`:`.95`}"/><circle cx="${e+i*.4}" cy="${t+i*.46}" r="${i*.065}" fill="#fff" opacity=".5"/><circle cx="${e}" cy="${t}" r="${i}" fill="none" stroke="${c}" stroke-width="${i*.1}" filter="url(#${n(`sugar`)})"/>`;return o&&(l+=`<circle class="${n(`pulse`)}" cx="${e}" cy="${t}" r="${i*.8}" fill="none" stroke="#ff7ea6" stroke-width="${i*.15}"/>`),l;},css:`
        @keyframes ${n(`sheenmove`)} {
          0%   { transform: translate(-160px, 60px) scale(1) }
          100% { transform: translate(400px, -40px) scale(1.15) }
        }
        @keyframes ${n(`pulse`)} {
          0%   { transform: scale(.7); opacity: 1 }
          100% { transform: scale(1.9); opacity: 0 }
        }
        #board .${n(`sheen`)} { animation: ${n(`sheenmove`)} 13s ease-in-out infinite alternate; }
        #board #stones .${n(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${n(`pulse`)} 1.4s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-stationer`);r({name:`彩铅 · 文具手账`,swatch:`#4f6fd0`,pageBg:`#20222b`,vars:{"--bd-bg":`#eff2f7`,"--bd-line":`#54617e`,"--bd-star":`#3f5390`,"--st-black":`#333c52`,"--st-white":`#fafbff`,"--ui-accent":`#4f6fd0`,"--bd-radius":`12px`},defs:`
        <pattern id="${t(`note`)}" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#eff2f7"/>
          <path d="M0 7H22M0 16H22" stroke="#ccd6e6" stroke-width=".5" opacity=".55"/>
          <path d="M8 0V22M19 0V22" stroke="#e4eaf4" stroke-width=".4" opacity=".5"/>
        </pattern>
        <pattern id="${t(`pale`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
          <path d="M0 0V11" stroke="#4f6fd0" stroke-width="2.4" opacity=".16"/>
        </pattern>
        <pattern id="${t(`pale2`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(41)">
          <path d="M0 0V13" stroke="#7a8fbf" stroke-width="1.8" opacity=".16"/>
        </pattern>
        <linearGradient id="${t(`vign`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3d4a72" stop-opacity=".26"/>
          <stop offset=".38" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset=".62" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset="1" stop-color="#3d4a72" stop-opacity=".3"/>
        </linearGradient>
        <linearGradient id="${t(`vign2`)}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#3d4a72" stop-opacity=".22"/>
          <stop offset=".32" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset=".68" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset="1" stop-color="#3d4a72" stop-opacity=".26"/>
        </linearGradient>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="53" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".038" numOctaves="2" seed="21" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`hard`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="59" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.15" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#7b87a5"/><stop offset=".32" stop-color="#4d5871"/>
          <stop offset=".7" stop-color="#374158"/><stop offset="1" stop-color="#252c3d"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#f8faff"/>
          <stop offset=".72" stop-color="#e2e8f4"/><stop offset="1" stop-color="#b9c3d8"/>
        </radialGradient>
      `,boardFill:`url(#${t(`note`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${t(`pale`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${t(`pale2`)})" opacity=".75"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${t(`vign`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${t(`vign2`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="12" filter="url(#${t(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="8" fill="none" stroke="#3f5390" stroke-width="3.6" filter="url(#${t(`wob`)})"/>
        <rect x="15" y="15" width="590" height="590" rx="6" fill="none" stroke="#8d9dc4" stroke-width="1.4" filter="url(#${t(`wob`)})" opacity=".8"/>
        <path d="M52 32h64M52 588h64M452 32h64M452 588h64" stroke="#4f6fd0" stroke-width="1.6" opacity=".35" filter="url(#${t(`wob`)})"/>
      `,lineStroke:`#54617e`,lineW:1.05,lineOpacity:.72,lineFilter:t(`wob`),starFill:`#3f5390`,starR:3.2,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#3b4a78" stroke-width="2.2" filter="url(#${t(`wob`)})" opacity=".85"/>
        <path d="M49 49H571V571H49Z" fill="none" stroke="#a9b6d6" stroke-width=".9" filter="url(#${t(`wob`)})" opacity=".7"/>
      `,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`url(#${n(a===1?`blk`:`wht`)})`,c=t(a===1?`pale`:`pale2`),l=`<circle cx="${e}" cy="${r}" r="${i}" fill="${s}" filter="url(#${t(`hard`)})"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${c})" opacity=".7"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="#1f2740" stroke-width="${i*.11}" filter="url(#${t(`hard`)})" opacity="${a===1?`.95`:`.55`}"/><circle cx="${e}" cy="${r}" r="${i-i*.18}" fill="none" stroke="#c9d3ea" stroke-width="${i*.03}" opacity="${a===1?`.5`:`.85`}"/><path d="M${e-i*.48} ${r-i*.6}a${i*.72} ${i*.72} 0 0 1 ${i*.9} -.1" fill="none" stroke="#fff" stroke-width="${i*.08}" stroke-linecap="round" opacity="${a===1?`.3`:`.75`}"/>`;return o&&(l+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#6f8fe8" stroke-width="${i*.14}"/>`),l;},css:`
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.74); opacity: .9 }
          100% { transform: scale(1.8); opacity: 0 }
        }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-dusk`);r({name:`彩铅 · 暮色混色`,swatch:`#7d6fb0`,pageBg:`#1c1a26`,vars:{"--bd-bg":`#cec8d6`,"--bd-line":`#4a4360`,"--bd-star":`#453a63`,"--st-black":`#2b2740`,"--st-white":`#efeaf5`,"--ui-accent":`#7d6fb0`,"--bd-radius":`18px`},defs:`
        <pattern id="${t(`pulp`)}" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#cec8d6"/>
          <path d="M0 13H26" stroke="#b8b1c6" stroke-width=".7" opacity=".5"/>
          <path d="M13 0V26" stroke="#ddd8e6" stroke-width=".6" opacity=".5"/>
          <path d="M3 21h6M17 4h5" stroke="#a49cba" stroke-width="1" opacity=".35"/>
        </pattern>
        <pattern id="${t(`mixA`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <ellipse cx="7.5" cy="7.5" rx="6" ry="10" fill="#7d6fb0" opacity=".2"/>
        </pattern>
        <pattern id="${t(`mixB`)}" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(52)">
          <ellipse cx="9.5" cy="9.5" rx="8" ry="6" fill="#b0705f" opacity=".18"/>
        </pattern>
        <pattern id="${t(`mixC`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-70)">
          <path d="M0 0V23" stroke="#5f6fa8" stroke-width="5" opacity=".16"/>
        </pattern>
        <pattern id="${t(`hatch`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
          <path d="M0 0V8" stroke="#5b4f80" stroke-width="1.5" opacity=".24"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="61" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".16" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="33" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`blend`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="3" seed="67" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6d6488"/><stop offset=".32" stop-color="#443d5f"/>
          <stop offset=".7" stop-color="#302b46"/><stop offset="1" stop-color="#201d30"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f1ecf7"/>
          <stop offset=".72" stop-color="#d5cde0"/><stop offset="1" stop-color="#a89fbb"/>
        </radialGradient>
      `,boardFill:`url(#${t(`pulp`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`mixA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`mixB`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`mixC`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`hatch`)})" opacity=".6"/>
        <ellipse cx="450" cy="160" rx="220" ry="170" fill="#e5b96a" opacity=".16"/>
        <ellipse cx="140" cy="470" rx="230" ry="180" fill="#5f6fa8" opacity=".16"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="13" fill="none" stroke="#453a63" stroke-width="5.2" filter="url(#${t(`wob`)})" opacity=".95"/>
        <rect x="15" y="15" width="590" height="590" rx="10" fill="none" stroke="#e0d4f0" stroke-width="1.5" filter="url(#${t(`wob`)})" opacity=".6"/>
      `,lineStroke:`#4a4360`,lineW:1.3,lineOpacity:.68,lineFilter:t(`wob`),starFill:`#453a63`,starR:3.4,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`<circle cx="${e}" cy="${r}" r="${i}" fill="${`url(#${n(a===1?`blk`:`wht`)})`}" filter="url(#${t(`blend`)})"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(a===1?`mixC`:`mixB`)})" opacity=".85"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(`hatch`)})" opacity=".6"/><path d="M${e-i*.6} ${r-i*.46}A${i*.9} ${i*.9} 0 0 1 ${e+i*.12} ${r-i*.8}" fill="none" stroke="#efe6ff" stroke-width="${i*.14}" stroke-linecap="round" opacity="${a===1?`.45`:`.8`}"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="#2a2440" stroke-width="${i*.13}" filter="url(#${t(`blend`)})"/><circle cx="${e}" cy="${r}" r="${i*.82}" fill="none" stroke="#d9cdf0" stroke-width="${i*.035}" opacity=".5"/>`;return o&&(s+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#ffd270" stroke-width="${i*.15}"/>`),s;},css:`
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.72); opacity: .9 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.6s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-kraft`);r({name:`彩铅 · 牛皮单色`,swatch:`#9a7443`,pageBg:`#241d14`,vars:{"--bd-bg":`#c8a476`,"--bd-line":`#5f4a2c`,"--bd-star":`#4d3c22`,"--st-black":`#33291c`,"--st-white":`#efe2c8`,"--ui-accent":`#9a7443`,"--bd-radius":`10px`},defs:`
        <pattern id="${t(`kraft`)}" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#c8a476"/>
          <path d="M0 9H30M0 22H30" stroke="#b08f61" stroke-width=".8" opacity=".5"/>
          <path d="M8 0V30M22 0V30" stroke="#d6b98e" stroke-width=".6" opacity=".45"/>
          <path d="M2 3h7M21 27h7" stroke="#a07d4e" stroke-width="1.2" opacity=".35"/>
        </pattern>
        <pattern id="${t(`paleA`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <path d="M0 0V12" stroke="#8a6a3c" stroke-width="3.4" opacity=".22"/>
        </pattern>
        <pattern id="${t(`paleB`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(44)">
          <path d="M0 0V15" stroke="#6b5228" stroke-width="2" opacity=".18"/>
        </pattern>
        <pattern id="${t(`hair`)}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <path d="M0 0V6" stroke="#7a5c2e" stroke-width=".8" opacity=".28"/>
        </pattern>
        <radialGradient id="${t(`corner`)}" cx="50%" cy="50%" r="72%">
          <stop offset="0" stop-color="#4d3a1c" stop-opacity="0"/>
          <stop offset=".52" stop-color="#4d3a1c" stop-opacity="0"/>
          <stop offset="1" stop-color="#4d3a1c" stop-opacity=".42"/>
        </radialGradient>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="4" seed="71" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".2" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="43" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`rip`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" seed="77" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${n(`dark`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6b5a42"/><stop offset=".34" stop-color="#4b3d29"/>
          <stop offset=".72" stop-color="#382d1d"/><stop offset="1" stop-color="#251d12"/>
        </radialGradient>
        <radialGradient id="${n(`lamp`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#fff6e0"/><stop offset=".36" stop-color="#f2e2c4"/>
          <stop offset=".74" stop-color="#dfc79c"/><stop offset="1" stop-color="#b99a6b"/>
        </radialGradient>
      `,boardFill:`url(#${t(`kraft`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${t(`paleA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${t(`paleB`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${t(`hair`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${t(`corner`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="10" filter="url(#${t(`grain`)})" opacity=".65" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="8" fill="none" stroke="#5a462a" stroke-width="2.6" filter="url(#${t(`wob`)})" opacity=".7" stroke-dasharray="26 5 12 5"/>
      `,lineStroke:`#5f4a2c`,lineW:1.45,lineOpacity:.62,lineFilter:t(`wob`),starFill:`#4d3c22`,starR:3.6,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`<circle cx="${e}" cy="${r}" r="${i}" fill="${`url(#${n(a===1?`dark`:`lamp`)})`}"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(a===1?`paleB`:`paleA`)})" opacity=".55"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(`hair`)})" opacity=".7"/><path d="M${e-i*.58} ${r-i*.5}A${i*.92} ${i*.92} 0 0 1 ${e+i*.16} ${r-i*.8}" fill="none" stroke="#fff2d6" stroke-width="${i*.13}" stroke-linecap="round" opacity="${a===1?`.35`:`.7`}"/><path d="M${e-i*.66} ${r+i*.52}a${i} ${i} 0 0 0 ${i*1.32} 0" fill="none" stroke="#2a2014" stroke-width="${i*.16}" stroke-linecap="round" opacity="${a===1?`.5`:`.28`}" filter="url(#${t(`rip`)})"/>`;return o&&(s+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.78}" fill="none" stroke="#ffca5c" stroke-width="${i*.16}"/>`),s;},css:`
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-ocean`);r({name:`彩铅 · 海盐清透`,swatch:`#3fa8a0`,pageBg:`#17282a`,vars:{"--bd-bg":`#eaf5f6`,"--bd-line":`#4b8a92`,"--bd-star":`#2f8a86`,"--st-black":`#2b5560`,"--st-white":`#fbfefe`,"--ui-accent":`#3fa8a0`,"--bd-radius":`20px`},defs:`
        <pattern id="${t(`draw`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#eaf5f6"/>
          <path d="M0 12H24" stroke="#d3e8ea" stroke-width=".55" opacity=".55"/>
          <path d="M12 0V24" stroke="#f4fbfc" stroke-width=".5" opacity=".55"/>
        </pattern>
        <pattern id="${t(`waveA`)}" width="34" height="17" patternUnits="userSpaceOnUse">
          <path d="M0 13c4-7 12-7 17 0s13 7 17 0" fill="none" stroke="#3fa8a0" stroke-width="2" opacity=".26"/>
        </pattern>
        <pattern id="${t(`waveB`)}" width="46" height="23" patternUnits="userSpaceOnUse" patternTransform="translate(12 5)">
          <path d="M0 17c6-9 16-9 23 0s17 9 23 0" fill="none" stroke="#6fc9d6" stroke-width="2.6" opacity=".22"/>
        </pattern>
        <pattern id="${t(`hatch`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <path d="M0 0V8" stroke="#3fa8a0" stroke-width="1.5" opacity=".24"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="83" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".034" numOctaves="2" seed="57" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`wet`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="91" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`sheen`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6f9bab"/><stop offset=".32" stop-color="#3f6d7c"/>
          <stop offset=".7" stop-color="#2d5462"/><stop offset="1" stop-color="#1e3c47"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#f8feff"/>
          <stop offset=".76" stop-color="#e0f1f4"/><stop offset="1" stop-color="#b8d6dc"/>
        </radialGradient>
      `,boardFill:`url(#${t(`draw`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${t(`waveA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${t(`waveB`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${t(`hatch`)})" opacity=".75"/>
        <rect class="${t(`sheen`)}" x="-160" y="-160" width="220" height="940" fill="#ffffff" opacity=".4" filter="url(#${t(`sheen`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="20" filter="url(#${t(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="16" fill="none" stroke="#ffffff" stroke-width="5" filter="url(#${t(`wob`)})" opacity=".95"/>
        <rect x="15" y="15" width="590" height="590" rx="13" fill="none" stroke="#3fa8a0" stroke-width="1.8" filter="url(#${t(`wob`)})" opacity=".75"/>
        <path d="M40 620c26-22 60-22 86 0M494 620c26-22 60-22 86 0" fill="none" stroke="#7fd0d8" stroke-width="2.4" opacity=".5"/>
      `,lineStroke:`#4b8a92`,lineW:1.2,lineOpacity:.62,lineFilter:t(`wob`),starFill:`#2f8a86`,starR:3.4,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`<circle cx="${e}" cy="${r}" r="${i}" fill="${`url(#${n(a===1?`blk`:`wht`)})`}" filter="url(#${t(`wet`)})"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(`hatch`)})" opacity="${a===1?`.5`:`.35`}"/><circle cx="${e}" cy="${r}" r="${i*.74}" fill="none" stroke="#ffffff" stroke-width="${i*.07}" opacity="${a===1?`.4`:`.7`}"/><ellipse cx="${e-i*.32}" cy="${r-i*.34}" rx="${i*.32}" ry="${i*.19}" fill="#fff" opacity="${a===1?`.4`:`.92`}" transform="rotate(-36 ${e-i*.32} ${r-i*.34})"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="#ffffff" stroke-width="${i*.13}" filter="url(#${t(`wet`)})"/><circle cx="${e}" cy="${r}" r="${i+i*.09}" fill="none" stroke="#2d7d86" stroke-width="${i*.03}" opacity=".55"/>`;return o&&(s+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#2fd0c6" stroke-width="${i*.16}"/>`),s;},css:`
        @keyframes ${t(`sweep`)} {
          0%   { transform: translateX(0) }
          100% { transform: translateX(760px) }
        }
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board .${t(`sheen`)} { animation: ${t(`sweep`)} 16s linear infinite; }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
      `});}{let{P:t,Q:n,push:r}=e(`pencil-night`);r({name:`彩铅 · 夜色蜡笔`,swatch:`#4fd6c8`,pageBg:`#0c1116`,vars:{"--bd-bg":`#1a2230`,"--bd-line":`#7fb8c8`,"--bd-star":`#c8e8f0`,"--st-black":`#0b1018`,"--st-white":`#e8f8ff`,"--ui-accent":`#4fd6c8`,"--bd-radius":`18px`},defs:`
        <pattern id="${t(`ink`)}" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#1a2230"/>
          <path d="M0 14H28" stroke="#141b27" stroke-width=".9" opacity=".7"/>
          <path d="M14 0V28" stroke="#243044" stroke-width=".7" opacity=".7"/>
          <path d="M4 6h6M19 23h6" stroke="#2c3a50" stroke-width="1.1" opacity=".6"/>
        </pattern>
        <pattern id="${t(`crayA`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)">
          <path d="M0 0V11" stroke="#4fd6c8" stroke-width="3.6" opacity=".28"/>
        </pattern>
        <pattern id="${t(`crayB`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V14" stroke="#9b7bea" stroke-width="3.2" opacity=".3"/>
        </pattern>
        <pattern id="${t(`crayC`)}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-64)">
          <path d="M0 0V18" stroke="#ffd05c" stroke-width="2.6" opacity=".24"/>
        </pattern>
        <pattern id="${t(`crayD`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <path d="M0 0V23" stroke="#4f8ce0" stroke-width="2" opacity=".2"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="97" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".24" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="73" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`chalk`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" seed="89" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" result="g"/>
          <feColorMatrix in="g" type="saturate" values="0" result="gg"/>
          <feComponentTransfer in="gg" result="ga"><feFuncA type="linear" slope=".4" intercept=".68"/></feComponentTransfer>
          <feComposite in="d" in2="ga" operator="in"/>
        </filter>
        <radialGradient id="${n(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#3a4a63"/><stop offset=".32" stop-color="#22304a"/>
          <stop offset=".7" stop-color="#141d2e"/><stop offset="1" stop-color="#080c14"/>
        </radialGradient>
        <radialGradient id="${n(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#e6f7ff"/>
          <stop offset=".72" stop-color="#a9dcea"/><stop offset="1" stop-color="#5f93a8"/>
        </radialGradient>
      `,boardFill:`url(#${t(`ink`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`crayA`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`crayB`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`crayC`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`crayD`)})" opacity=".8"/>
        <path class="${t(`aurora`)}" d="M-140 500C40 300 220 560 400 320 520 160 640 260 760 120" fill="none" stroke="#4fd6c8" stroke-width="70" stroke-linecap="round" opacity=".2" filter="url(#${t(`wob`)})"/>
        <path class="${t(`aurora2`)}" d="M-140 380C60 220 240 470 420 240 540 90 660 180 780 60" fill="none" stroke="#9b7bea" stroke-width="52" stroke-linecap="round" opacity=".18" filter="url(#${t(`wob`)})"/>
        <circle class="${t(`twinkle`)}" cx="120" cy="140" r="2" fill="#fff8dc" opacity=".9"/>
        <circle cx="512" cy="104" r="1.8" fill="#fff8dc" opacity=".75"/>
        <circle cx="180" cy="486" r="1.9" fill="#fff8dc" opacity=".75"/>
        <circle class="${t(`twinkle`)}" cx="524" cy="498" r="2.2" fill="#fff8dc" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`grain`)})" opacity=".7" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="13" fill="none" stroke="#7fe6da" stroke-width="4" filter="url(#${t(`wob`)})" opacity=".85"/>
        <rect x="15" y="15" width="590" height="590" rx="10" fill="none" stroke="#ffd05c" stroke-width="1.4" filter="url(#${t(`wob`)})" opacity=".5"/>
      `,lineStroke:`#8fc4d4`,lineW:1.3,lineOpacity:.58,lineFilter:t(`wob`),starFill:`#cfecf6`,starR:3.4,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=`url(#${n(a===1?`blk`:`wht`)})`,c=a===1?`#4f8ce0`:`#7fe6da`,l=`<circle cx="${e}" cy="${r}" r="${i}" fill="${s}"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(a===1?`crayD`:`crayA`)})" opacity=".75"/><circle cx="${e}" cy="${r}" r="${i}" fill="url(#${t(`crayB`)})" opacity=".35"/><path d="M${e-i*.6} ${r-i*.5}A${i*.92} ${i*.92} 0 0 1 ${e+i*.14} ${r-i*.8}" fill="none" stroke="#fffdec" stroke-width="${i*.16}" stroke-linecap="round" opacity="${a===1?`.5`:`.85`}"/><circle cx="${e}" cy="${r}" r="${i}" fill="none" stroke="${c}" stroke-width="${i*.14}" filter="url(#${t(`chalk`)})" opacity=".9"/><circle cx="${e}" cy="${r}" r="${i+i*.22}" fill="none" stroke="${c}" stroke-width="${i*.07}" opacity=".4"/>`;return o&&(l+=`<circle class="${t(`pulse`)}" cx="${e}" cy="${r}" r="${i*.8}" fill="none" stroke="#8cffe8" stroke-width="${i*.18}"/>`),l;},css:`
        @keyframes ${t(`aurora`)} {
          0%   { transform: translate(-90px, 60px) scaleY(1) }
          50%  { transform: translate(60px, -40px) scaleY(1.25) }
          100% { transform: translate(190px, 30px) scaleY(.9) }
        }
        @keyframes ${t(`aurora2`)} {
          0%   { transform: translate(120px, -50px) scaleY(1.1) }
          100% { transform: translate(-160px, 50px) scaleY(.85) }
        }
        @keyframes ${t(`breathe`)} {
          0%,100% { opacity: .58 }
          50%     { opacity: .34 }
        }
        @keyframes ${t(`pulse`)} {
          0%   { transform: scale(.7); opacity: 1 }
          100% { transform: scale(1.95); opacity: 0 }
        }
        @keyframes ${t(`pulse2`)} {
          0%   { transform: scale(1); opacity: .9 }
          35%  { transform: scale(2.6); opacity: 0 }
          100% { transform: scale(2.6); opacity: 0 }
        }
        #board .${t(`aurora`)}  { animation: ${t(`aurora`)} 19s ease-in-out infinite alternate; }
        #board .${t(`aurora2`)} { animation: ${t(`aurora2`)} 24s ease-in-out infinite alternate; }
        #board .${t(`twinkle`)} { animation: ${t(`pulse2`)} 1.5s ease-out infinite; }
        #board path[stroke="#8fc4d4"] { animation: ${t(`breathe`)} 6.5s ease-in-out infinite; }
        #board #stones .${t(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${t(`pulse`)} 1.5s ease-out infinite;
        }
        #board .${t(`twinkle`)} { transform-box: fill-box; transform-origin: center; }
      `});}})(),et=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,et.push(t);}}),t=(e,t,n,r,i,a={})=>{let o=a.size||25,s=``;for(let a=0;a<n.length;a+=1)s+=`<text class="${e}" x="${t}" y="${r+a*i}" font-size="${o}">${n[a]}</text>`;return s;},n=(e,t,n,r,i,a={})=>{var o,s,c;let l=(o=a.radius)==null?2.5:o,u=r*.78,d=`<rect class="${e}" x="${t-r/2}" y="${n-r/2}" width="${r}" height="${r}" rx="${l}" fill="${a.fill||`#b8352a`}" opacity="${(s=a.opacity)==null?.9:s}"/>`;return i&&(d+=`<text class="${e} t" x="${t}" y="${n}" font-size="${u}" fill="${a.ink||`#f2e2c4`}" opacity="${(c=a.opacity)==null?.9:c}">${i}</text>`),d;},r=(e,t,n,r,i,a,o={})=>{var s,c,l;let u=r*.42;return`<rect class="${e}" x="${t-r/2}" y="${n-r/2}" width="${r}" height="${r}" rx="${(s=o.radius)==null?1.5:s}" fill="${o.fill||`#b8352a`}" opacity="${(c=o.opacity)==null?.9:c}"/><rect class="${e}" x="${t-r/2+1.8}" y="${n-r/2+1.8}" width="${r-3.6}" height="${r-3.6}" rx="1" fill="none" stroke="${o.ink||`#f2e2c4`}" stroke-width="${r*.07}" opacity="${(l=o.opacity)==null?.9:l}"/><text class="${e} t" x="${t-r*.2}" y="${n+r*.04}" font-size="${u}" fill="${o.ink||`#f2e2c4`}">${i}</text>`+(a?`<text class="${e} t" x="${t+r*.2}" y="${n+r*.04}" font-size="${u}" fill="${o.ink||`#f2e2c4`}">${a}</text>`:``)+`<text class="${e} t" x="${t-r*.2}" y="${n+r*.3}" font-size="${r*.17}" fill="${o.ink||`#f2e2c4`}" opacity=".85">甲</text>`+(a?`<text class="${e} t" x="${t+r*.2}" y="${n+r*.3}" font-size="${r*.17}" fill="${o.ink||`#f2e2c4`}" opacity=".85">子</text>`:``);},i=(e,t)=>{let n=``;for(let e of t){let[t,r,i,a,o]=e;n+=`<rect x="${t}" y="${r}" width="${i}" height="${i}" rx="1.4" fill="#b8352a" opacity="${o}"/><rect x="${t+1.6}" y="${r+1.6}" width="${i-3.2}" height="${i-3.2}" rx=".8" fill="none" stroke="#f2e2c4" stroke-width=".9" opacity="${o*.95}"/><text x="${t+i/2}" y="${r+i/2}" font-size="${i*.5}" fill="#f2e2c4" opacity="${o*.95}">${a}</text>`;}return`<pattern id="${e}" width="420" height="420" patternUnits="userSpaceOnUse">${n}</pattern>`;},a=(e,t,n,r,i,a)=>{let o=``;for(let s=0;s<n.length;s+=1)o+=`<text class="${e}" x="${t}" y="${r+s*i}" font-size="${a}">${n[s]}</text>`;return o;},o=[`<filter id="gu-wob-a" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="5" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,`<filter id="gu-wob-b" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="41" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="8" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,`<filter id="gu-wob-c" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="turbulence" baseFrequency=".06" numOctaves="2" seed="77" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`].join(`
`),s=()=>`#board text{font-family:"KaiTi","STKaiti","楷体","Kaiti SC","Kaiti TC","SimSun","Songti SC",serif;text-anchor:middle;dominant-baseline:central}`,c=e=>`@keyframes ${e}-settle{from{opacity:0;transform:scale(.6)}70%{transform:scale(1.04)}to{opacity:1;transform:scale(1)}}`,l=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,u=[`<filter id="gu-nb-a" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="113" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>`,`<filter id="gu-nb-b" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="127" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter>`,`<filter id="gu-nb-c" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="4" seed="139" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>`].join(`
`),d=(e,t,n,r)=>`<g class="${r||``}" filter="url(#${e})" fill="${t}">`+n.map(([e,t,n,r])=>`<circle cx="${e}" cy="${t}" r="${n}" opacity="${r}"/>`).join(``)+`</g>`;{let{P:n,Q:i,push:a}=e(`gu-xuanzhi`);a({name:`古风 · 陈年宣纸墨竹`,swatch:`#c9a45c`,pageBg:`#221a10`,vars:{"--bd-bg":`#e0c078`,"--bd-line":`#5a4326`,"--bd-star":`#4e3a20`,"--st-black":`#181410`,"--st-white":`#f2ead6`,"--ui-accent":`#8a6a34`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".82" y2="1">
          <stop offset="0" stop-color="#e6cb8c"/><stop offset=".34" stop-color="#dcc078"/>
          <stop offset=".68" stop-color="#cfa75e"/><stop offset="1" stop-color="#c39a50"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="48%" cy="42%" r="76%">
          <stop offset=".48" stop-color="#5a3f16" stop-opacity="0"/>
          <stop offset=".78" stop-color="#5a3f16" stop-opacity=".2"/>
          <stop offset="1" stop-color="#4a320f" stop-opacity=".46"/>
        </radialGradient>
        <radialGradient id="${n(`damp1`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a6220" stop-opacity=".3"/>
          <stop offset=".6" stop-color="#8a6220" stop-opacity=".13"/>
          <stop offset="1" stop-color="#8a6220" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`damp2`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#6f4a12" stop-opacity=".24"/>
          <stop offset=".7" stop-color="#6f4a12" stop-opacity=".07"/>
          <stop offset="1" stop-color="#6f4a12" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff3c2" stop-opacity=".5"/>
          <stop offset=".55" stop-color="#ffdf9a" stop-opacity=".2"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(6)">
          <path d="M0 0V9" stroke="#a8802f" stroke-width=".55" opacity=".3"/>
          <path d="M4.5 0V9" stroke="#f0dcaa" stroke-width=".45" opacity=".34"/>
        </pattern>
        <pattern id="${n(`fib2`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-72)">
          <path d="M0 0V23" stroke="#96702a" stroke-width="1" opacity=".16"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="280" height="280" patternUnits="userSpaceOnUse">
          <circle cx="26" cy="34" r="1.8" fill="#6b4a14" opacity=".48"/>
          <circle cx="52" cy="20" r="1" fill="#3f2a0c" opacity=".42"/>
          <circle cx="41" cy="49" r="1.4" fill="#6b4a14" opacity=".36"/>
          <circle cx="188" cy="44" r="1.3" fill="#3f2a0c" opacity=".44"/>
          <circle cx="205" cy="62" r="2" fill="#6b4a14" opacity=".33"/>
          <circle cx="96" cy="118" r="1.7" fill="#3f2a0c" opacity=".38"/>
          <circle cx="238" cy="152" r="1.1" fill="#6b4a14" opacity=".4"/>
          <circle cx="150" cy="196" r="1.9" fill="#3f2a0c" opacity=".33"/>
          <circle cx="68" cy="240" r="1.5" fill="#6b4a14" opacity=".42"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="4" seed="11" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".17" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="5" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`bleed`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="9" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.1"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".14" numOctaves="2" seed="4" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib2`)})" opacity=".45"/>
        <ellipse cx="132" cy="196" rx="176" ry="132" fill="url(#${n(`damp1`)})"/>
        <ellipse cx="470" cy="132" rx="98" ry="74" fill="url(#${n(`damp2`)})"/>
        <ellipse cx="392" cy="474" rx="146" ry="104" fill="url(#${n(`damp1`)})" opacity=".8"/>
        <ellipse cx="96" cy="486" rx="82" ry="64" fill="url(#${n(`damp2`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <path class="${n(`ink`)}" d="M118 132a17 13 0 1 0 1 0Z" fill="#2a241c" opacity=".1" filter="url(#${n(`bleed`)})"/>
        <path class="${n(`ink`)}" d="M452 402a23 15 0 1 0 1 0Z" fill="#2a241c" opacity=".09" filter="url(#${n(`bleed`)})"/>
        <path class="${n(`ink`)}" d="M214 522a14 10 0 1 0 1 0Z" fill="#2a241c" opacity=".1" filter="url(#${n(`bleed`)})"/>
        <g class="${n(`bamboo`)}" fill="#20211c" filter="url(#${n(`brush`)})">
          <path d="M74 -8C82 84 88 176 74 268 66 318 58 358 46 404" fill="none" stroke="#20211c" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M104 -6C114 62 122 132 122 200 122 250 116 296 106 336" fill="none" stroke="#2c2d26" stroke-width="3" stroke-linecap="round" opacity=".85"/>
          <g stroke="#20211c" stroke-width="1.6" stroke-linecap="round" opacity=".9">
            <path d="M78 44H100"/><path d="M82 130H110"/><path d="M66 216H98"/><path d="M56 306H82"/>
          </g>
          <g fill="#20211c">
            <path d="M100 30c30-16 62-14 78 2-24 12-56 12-78-2Z"/>
            <path d="M100 34c26 10 46 30 50 52-22-10-42-30-50-52Z" opacity=".82"/>
            <path d="M92 74c34-10 66-2 80 14-26 8-58 2-80-14Z" opacity=".74"/>
            <path d="M92 78c22 14 34 36 32 58-18-16-30-38-32-58Z" opacity=".6"/>
            <path d="M110 120c34-8 62 2 74 18-26 6-54-2-74-18Z" opacity=".68"/>
            <path d="M112 124c20 14 30 34 28 54-16-16-26-36-28-54Z" opacity=".54"/>
            <path d="M86 168c32-12 62-8 76 6-24 12-54 8-76-6Z" opacity=".62"/>
            <path d="M88 172c18 16 26 38 22 58-14-18-22-40-22-58Z" opacity=".48"/>
            <path d="M62 252c26-14 52-14 66-2-20 12-46 12-66 2Z" opacity=".44"/>
            <path d="M64 256c16 14 22 32 18 50-12-16-18-34-18-50Z" opacity=".36"/>
            <path d="M20 376c22-12 44-12 56-2-16 10-38 10-56 2Z" opacity=".3"/>
          </g>
        </g>
        <g id="gx-verse" fill="#23201a" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),520,`松下问童子`,158,30,{size:27})}
          ${t(n(`c2`),484,`言师采药去`,166,30,{size:27})}
          ${t(n(`c3`),448,`只在此山中`,174,30,{size:27})}
          ${t(n(`c4`),412,`云深不知处`,182,30,{size:27})}
        </g>
        ${r(n(`seal1`),552,470,44,`墨`,`竹`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".95"/>
        <rect class="${n(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${n(`candle`)})" opacity=".22"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".62" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#7d5c28" stroke-width="3.2" opacity=".42" filter="url(#${n(`wob`)})"/>
        <rect x="14" y="14" width="592" height="592" fill="none" stroke="#5f4419" stroke-width="1" opacity=".34" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#5a4326`,lineW:1.25,lineOpacity:.78,lineFilter:n(`wob`),starFill:`#4e3a20`,starR:3.6,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#4a3620" stroke-width="2.2" opacity=".72" filter="url(#${n(`wob`)})"/>
      `,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#181410`:`#f2ead6`}" stroke="#2a2318" stroke-width=".5" stroke-opacity=".45"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``),css:`${s()}`,boardMotions:[{id:`bmo-gu-xuanzhi`,name:`墨晕洇开 · 竹叶轻摆 · 烛影摇`,desc:`三处墨点缓缓洇开，竹叶以根部为轴轻摆，烛光忽明忽暗`,css:()=>`
        @keyframes ${n(`bleed`)} {
          0%   { transform: scale(.28); opacity: .55 }
          70%  { transform: scale(1.6);  opacity: .1 }
          100% { transform: scale(1.9);  opacity: 0 }
        }
        @keyframes ${n(`sway`)} {
          0%,100% { transform: rotate(-.6deg) }
          50%     { transform: rotate(.9deg) }
        }
        @keyframes ${n(`candle`)} {
          0%,100% { opacity: .18; transform: translate(0,0) }
          35%     { opacity: .34; transform: translate(7px,-5px) }
          70%     { opacity: .24; transform: translate(-5px,6px) }
        }
        #board .${n(`ink`)}   { transform-box: fill-box; transform-origin: center; animation: ${n(`bleed`)} 7s ease-out infinite; }
        #board .${n(`ink`)}:nth-of-type(2) { animation-delay: 2.4s }
        #board .${n(`ink`)}:nth-of-type(3) { animation-delay: 4.6s }
        #board .${n(`bamboo`)} { transform-box: fill-box; transform-origin: 12% 4%; animation: ${n(`sway`)} 6.5s ease-in-out infinite; }
        #board .${n(`candle`)} { animation: ${n(`candle`)} 4.6s ease-in-out infinite; }
        ${l(`#board .${n(`ink`)},#board .${n(`bamboo`)},#board .${n(`candle`)}`)}
      `}],stoneMotions:[{id:`smo-gu-xuanzhi`,name:`落子回弹`,desc:`子按下去时弹一下（一次性，重建旧子时不会重播）`,css:()=>`
        ${c(n(`v`))}
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
        ${l(`#board #stones circle`)}
      `}]});}{let{P:n,Q:a,push:u}=e(`gu-meihua`);u({name:`古风 · 梅花词笺`,noStone:!0,swatch:`#b8563f`,pageBg:`#241a14`,vars:{"--bd-bg":`#eee1c8`,"--bd-line":`#6b5334`,"--bd-star":`#5f4629`,"--st-black":`#1d1a17`,"--st-white":`#fbf5e8`,"--ui-accent":`#a8442f`,"--bd-radius":`5px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f3e8d2"/><stop offset=".42" stop-color="#ede0c6"/>
          <stop offset=".78" stop-color="#e4d3b2"/><stop offset="1" stop-color="#dcc8a2"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="52%" cy="46%" r="74%">
          <stop offset=".52" stop-color="#6b4a1c" stop-opacity="0"/>
          <stop offset=".82" stop-color="#6b4a1c" stop-opacity=".16"/>
          <stop offset="1" stop-color="#57381a" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${n(`damp`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#a97e34" stop-opacity=".26"/>
          <stop offset=".6" stop-color="#a97e34" stop-opacity=".1"/>
          <stop offset="1" stop-color="#a97e34" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`bloom`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#b8563f" stop-opacity=".24"/>
          <stop offset=".68" stop-color="#b8563f" stop-opacity=".08"/>
          <stop offset="1" stop-color="#b8563f" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
          <path d="M0 0V8" stroke="#b89a5e" stroke-width=".5" opacity=".28"/>
          <path d="M4 0V8" stroke="#fff8e4" stroke-width=".45" opacity=".4"/>
        </pattern>
        <pattern id="${n(`fib2`)}" width="27" height="27" patternUnits="userSpaceOnUse">
          <path d="M0 13H27" stroke="#c4a86a" stroke-width=".8" opacity=".2"/>
          <path d="M0 0V27" stroke="#fff8e4" stroke-width=".6" opacity=".26"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="260" height="260" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="40" r="1.6" fill="#7d5a22" opacity=".4"/>
          <circle cx="58" cy="18" r="1" fill="#4a3210" opacity=".34"/>
          <circle cx="182" cy="52" r="1.4" fill="#7d5a22" opacity=".36"/>
          <circle cx="214" cy="30" r="1.9" fill="#4a3210" opacity=".3"/>
          <circle cx="104" cy="140" r="1.5" fill="#7d5a22" opacity=".34"/>
          <circle cx="236" cy="168" r="1.2" fill="#4a3210" opacity=".34"/>
          <circle cx="62" cy="224" r="1.7" fill="#7d5a22" opacity=".32"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="4" seed="23" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".15" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="17" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`bleed`)}" x="-45%" y="-45%" width="190%" height="190%">
          <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="29" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.6" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".16" numOctaves="2" seed="13" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
        ${i(a(`gems`),[[186,214,20,`香`,.5],[318,296,17,`雪`,.44],[122,372,16,`春`,.4],[252,386,21,`影`,.5],[358,210,15,`月`,.42],[64,292,18,`寒`,.38],[296,92,16,`疏`,.4],[158,468,17,`暗`,.4],[386,468,19,`清`,.42]])}
        <g id="${n(`plum1`)}" fill="#9c3f2c" opacity=".5">
          <path d="M36 452c34-30 60-58 96-74 40-18 78-16 116 4" fill="none" stroke="#7d3a26" stroke-width="3.1" stroke-linecap="round"/>
          <path d="M92 408c14-24 30-38 48-44" fill="none" stroke="#7d3a26" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M158 378c12-22 28-34 46-38" fill="none" stroke="#7d3a26" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="78" cy="392" r="8"/><circle cx="94" cy="380" r="6.4"/><circle cx="64" cy="404" r="6"/>
          <circle cx="110" cy="366" r="7.2"/><circle cx="140" cy="364" r="8.4"/><circle cx="166" cy="352" r="6.6"/>
          <circle cx="190" cy="366" r="7"/><circle cx="206" cy="348" r="5.6"/><circle cx="228" cy="368" r="6.8"/>
          <circle cx="246" cy="382" r="5.2"/>
        </g>
        <g id="${n(`plum2`)}" fill="#8c4530" opacity=".34">
          <path d="M520 596c-24-44-40-84-58-124-16-38-12-72 10-100" fill="none" stroke="#7d3a26" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M462 472c-18-10-28-24-32-40" fill="none" stroke="#7d3a26" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="500" cy="512" r="6.4"/><circle cx="482" cy="488" r="5.4"/><circle cx="470" cy="516" r="4.8"/>
          <circle cx="512" cy="548" r="5.6"/><circle cx="440" cy="440" r="5"/><circle cx="524" cy="576" r="4.4"/>
        </g>
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib2`)})" opacity=".5"/>
        <ellipse cx="448" cy="164" rx="152" ry="118" fill="url(#${n(`damp`)})"/>
        <ellipse cx="118" cy="524" rx="132" ry="96" fill="url(#${n(`damp`)})" opacity=".85"/>
        <ellipse cx="300" cy="300" rx="230" ry="200" fill="url(#${n(`bloom`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${a(`gems`)})" opacity=".85"/>
        <use href="#${n(`plum1`)}"/>
        <use href="#${n(`plum2`)}"/>
        <g filter="url(#${n(`brush`)})" fill="#6b5a45" opacity=".85">
          <ellipse class="${n(`petal`)}" cx="196" cy="140" rx="5.4" ry="3.2" transform="rotate(-24 196 140)"/>
          <ellipse class="${n(`petal`)}" cx="248" cy="96"  rx="4.6" ry="2.8" transform="rotate(38 248 96)"/>
          <ellipse class="${n(`petal`)}" cx="164" cy="238" rx="6"   ry="3.4" transform="rotate(12 164 238)"/>
          <ellipse class="${n(`petal`)}" cx="300" cy="186" rx="5"   ry="3"   transform="rotate(-52 300 186)"/>
          <ellipse class="${n(`petal`)}" cx="352" cy="268" rx="5.6" ry="3.2" transform="rotate(64 352 268)"/>
          <ellipse class="${n(`petal`)}" cx="404" cy="212" rx="4.4" ry="2.6" transform="rotate(-16 404 212)"/>
        </g>
        <g id="mh-verse" fill="#241f19" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),528,`疏影横斜水清浅`,152,28,{size:24})}
          ${t(n(`c2`),494,`暗香浮动月黄昏`,160,28,{size:24})}
        </g>
        ${r(n(`seal1`),550,480,44,`梅`,`雪`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".92"/>
        <rect class="${n(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${n(`bloom`)})" opacity=".3"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#8a6a34" stroke-width="2.6" opacity=".36" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#6b5334`,lineW:1.15,lineOpacity:.74,lineFilter:n(`wob`),starFill:`#5f4629`,starR:3.4,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1d1a17`:`#fbf5e8`}" stroke="#2b2419" stroke-width=".5" stroke-opacity=".42"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#a8442f" stroke-width="1.6" opacity=".85"/>`:``),css:`${s()}`,boardMotions:[{id:`bmo-gu-meihua`,name:`梅花飘落 · 烛影摇`,desc:`六瓣梅花各自错峰落下，烛光忽明忽暗`,css:()=>`
        @keyframes ${n(`fall`)} {
          0%   { transform: translate(0,-40px) rotate(0deg); opacity: 0 }
          12%  { opacity: .92 }
          70%  { opacity: .8 }
          100% { transform: translate(74px,430px) rotate(320deg); opacity: 0 }
        }
        @keyframes ${n(`candle`)} {
          0%,100% { opacity: .2; transform: translate(0,0) scale(1) }
          40%     { opacity: .38; transform: translate(-8px,5px) scale(1.06) }
          72%     { opacity: .26; transform: translate(6px,-6px) scale(.97) }
        }
        /* mh-settle 目前没有选择器在用（原样搬过来，留着给以后要落定的装饰） */
        @keyframes ${n(`mh-settle`)} {
          from { opacity: 0; transform: scale(.55) }
          to   { opacity: 1; transform: scale(1) }
        }
        #board .${n(`petal`)} { transform-box: fill-box; transform-origin: center; animation: ${n(`fall`)} 9s linear infinite; }
        #board .${n(`petal`)}:nth-of-type(2) { animation-duration: 11s; animation-delay: 1.6s }
        #board .${n(`petal`)}:nth-of-type(3) { animation-duration: 8s;  animation-delay: 3.4s }
        #board .${n(`petal`)}:nth-of-type(4) { animation-duration: 12s; animation-delay: 5s }
        #board .${n(`petal`)}:nth-of-type(5) { animation-duration: 10s; animation-delay: 2.6s }
        #board .${n(`petal`)}:nth-of-type(6) { animation-duration: 13s; animation-delay: 6.4s }
        #board .${n(`candle`)} { animation: ${n(`candle`)} 5.4s ease-in-out infinite; }
        ${l(`#board .${n(`petal`)},#board .${n(`candle`)}`)}
      `}],stoneMotions:[{id:`smo-gu-meihua`,name:`落子回弹`,desc:`子按下去时弹一下（一次性，重建旧子时不会重播）`,css:()=>`
        ${c(n(`v`))}
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
        ${l(`#board #stones circle`)}
      `}]});}{let{P:n,Q:a,push:l}=e(`gu-lanzhu`);l({name:`古风 · 兰石朱印`,swatch:`#7d9a78`,pageBg:`#1c201a`,vars:{"--bd-bg":`#d8cfa8`,"--bd-line":`#4e5a44`,"--bd-star":`#4a563f`,"--st-black":`#1b1f1a`,"--st-white":`#f6f2e2`,"--ui-accent":`#7d9a78`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2dbb8"/><stop offset=".4" stop-color="#d9d1a6"/>
          <stop offset=".76" stop-color="#cdc296"/><stop offset="1" stop-color="#c2b687"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="46%" cy="44%" r="76%">
          <stop offset=".5" stop-color="#5c5426" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5c5426" stop-opacity=".18"/>
          <stop offset="1" stop-color="#4a441c" stop-opacity=".4"/>
        </radialGradient>
        <radialGradient id="${n(`wash`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#7f9a72" stop-opacity=".22"/>
          <stop offset=".62" stop-color="#7f9a72" stop-opacity=".09"/>
          <stop offset="1" stop-color="#7f9a72" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(2)">
          <path d="M0 0V10" stroke="#a69a63" stroke-width=".5" opacity=".32"/>
          <path d="M5 0V10" stroke="#f2ecd2" stroke-width=".45" opacity=".34"/>
        </pattern>
        <pattern id="${n(`reed`)}" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <path d="M0 0V17" stroke="#b3a86f" stroke-width="1.5" opacity=".22"/>
          <path d="M8.5 0V17" stroke="#8f8654" stroke-width=".8" opacity=".16"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="230" height="230" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="36" r="1.5" fill="#5f5726" opacity=".38"/>
          <circle cx="66" cy="20" r="1" fill="#3c3718" opacity=".32"/>
          <circle cx="158" cy="48" r="1.6" fill="#5f5726" opacity=".34"/>
          <circle cx="198" cy="140" r="1.2" fill="#3c3718" opacity=".32"/>
          <circle cx="88" cy="180" r="1.7" fill="#5f5726" opacity=".3"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="31" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".14" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="27" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".12" numOctaves="2" seed="43" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
        ${i(a(`gems`),[[178,202,26,`幽`,.5],[330,168,22,`兰`,.44],[96,322,25,`清`,.42],[268,344,30,`香`,.5],[382,296,21,`远`,.4],[148,452,24,`素`,.42],[318,468,21,`心`,.4],[40,178,22,`石`,.38],[396,412,20,`君`,.4]])}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`reed`)})" opacity=".34"/>
        <ellipse cx="140" cy="150" rx="150" ry="118" fill="url(#${n(`wash`)})"/>
        <ellipse cx="452" cy="470" rx="164" ry="122" fill="url(#${n(`wash`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${a(`gems`)})" opacity=".82"/>
        <g filter="url(#${n(`brush`)})">
          <path d="M46 232c46-42 84-64 124-64 38 0 62 16 66 46-52-10-102-4-190 18Z" fill="#7f9a72" opacity=".3"/>
          <path d="M470 196c40-30 74-40 108-30 26 8 38 24 30 40-44-18-92-20-138-10Z" fill="#6f8a68" opacity=".26"/>
          <path d="M96 372c60 6 96 28 112 66-42-16-84-38-112-66Z" fill="#7f9a72" opacity=".2"/>
        </g>
        <g id="lz-orchid" filter="url(#${n(`brush`)})" fill="none" stroke="#23281f" stroke-linecap="round">
          <path class="${n(`leaf`)}" d="M338 528C300 448 258 380 196 316" stroke-width="2.6"/>
          <path class="${n(`leaf`)}" d="M338 528C320 430 332 336 372 250" stroke-width="2.4"/>
          <path class="${n(`leaf`)}" d="M338 528C356 452 400 388 468 342" stroke-width="2.2"/>
          <path class="${n(`leaf`)}" d="M338 528C296 490 240 466 176 458" stroke-width="2"/>
          <path class="${n(`leaf`)}" d="M338 528C368 496 418 476 486 470" stroke-width="1.9"/>
          <path class="${n(`leaf`)}" d="M338 528C326 460 300 404 268 362" stroke-width="1.5" opacity=".7"/>
        </g>
        <g id="lz-flowers" fill="#4a4a34" filter="url(#${n(`brush`)})" opacity=".85">
          <path d="M378 246c10-14 22-18 30-8-6 12-18 18-30 8Z"/>
          <path d="M372 262c-14-4-20-14-14-24 12 2 20 12 14 24Z"/>
          <path d="M300 372c8-12 20-16 26-6-6 12-16 16-26 6Z"/>
        </g>
        <g id="lz-verse" fill="#22271e" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),528,`芝兰生于深谷`,166,28,{size:23})}
          ${t(n(`c2`),494,`不以无人而不芳`,174,28,{size:23})}
        </g>
        ${r(n(`sealA`),550,468,44,`幽`,`兰`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".92"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#6d7a5e" stroke-width="2.4" opacity=".34" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#4e5a44`,lineW:1.2,lineOpacity:.76,lineFilter:n(`wob`),starFill:`#4a563f`,starR:3.4,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1b1f1a`:`#f6f2e2`}" stroke="#29301f" stroke-width=".5" stroke-opacity=".42"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``),css:`${s()}
        ${c(n(`v`))}
        #board .${n(`leaf`)} { transform-box: fill-box; transform-origin: 50% 100%; animation: ${n(`leaf`)} 7.5s ease-in-out infinite; }
        #board .${n(`leaf`)}:nth-of-type(2) { animation-duration: 9s; animation-delay: -.8s }
        #board .${n(`leaf`)}:nth-of-type(3) { animation-duration: 8.4s; animation-delay: -2.2s }
        #board .${n(`leaf`)}:nth-of-type(4) { animation-duration: 10s; animation-delay: -3.5s }
        #board .${n(`leaf`)}:nth-of-type(5) { animation-duration: 8.8s; animation-delay: -1.4s }
        #board .${n(`leaf`)}:nth-of-type(6) { animation-duration: 11s; animation-delay: -4.6s }
        @keyframes ${n(`leaf`)} {
          0%,100% { transform: rotate(-1.6deg) }
          50%     { transform: rotate(2.2deg) }
        }
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:n,Q:i,push:a}=e(`gu-shanshui`);a({name:`古风 · 青绿山水江帆`,swatch:`#6f8f86`,pageBg:`#16201f`,vars:{"--bd-bg":`#dfdcc4`,"--bd-line":`#4a5a52`,"--bd-star":`#44544a`,"--st-black":`#1b2220`,"--st-white":`#f7f5e8`,"--ui-accent":`#5f8f84`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".75" y2="1">
          <stop offset="0" stop-color="#e9e6d2"/><stop offset=".4" stop-color="#e2ded0"/>
          <stop offset=".74" stop-color="#d8d4c0"/><stop offset="1" stop-color="#cec9b0"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="50%" cy="44%" r="74%">
          <stop offset=".5" stop-color="#5a5a34" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5a5a34" stop-opacity=".16"/>
          <stop offset="1" stop-color="#46461f" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${n(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0bc" stop-opacity=".42"/>
          <stop offset=".58" stop-color="#ffdc92" stop-opacity=".16"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`haze`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f6f4e2" stop-opacity=".72"/>
          <stop offset=".6" stop-color="#f6f4e2" stop-opacity=".28"/>
          <stop offset="1" stop-color="#f6f4e2" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(4)">
          <path d="M0 0V12" stroke="#a9a888" stroke-width=".5" opacity=".3"/>
          <path d="M6 0V12" stroke="#fbfaec" stroke-width=".45" opacity=".36"/>
        </pattern>
        <pattern id="${n(`wash`)}" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(-84)">
          <path d="M0 0V19" stroke="#8fa396" stroke-width="1.6" opacity=".2"/>
          <path d="M9.5 0V19" stroke="#b9c6b4" stroke-width=".8" opacity=".16"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="250" height="250" patternUnits="userSpaceOnUse">
          <circle cx="28" cy="44" r="1.5" fill="#5c5a30" opacity=".36"/>
          <circle cx="72" cy="22" r="1" fill="#3a3818" opacity=".3"/>
          <circle cx="168" cy="58" r="1.6" fill="#5c5a30" opacity=".32"/>
          <circle cx="204" cy="146" r="1.2" fill="#3a3818" opacity=".3"/>
          <circle cx="96" cy="192" r="1.7" fill="#5c5a30" opacity=".3"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="4" seed="53" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".15" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="61" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`mountain`)}" x="-8%" y="-30%" width="116%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="7" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="13" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`tree`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="23" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`haze`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16"/>
        </filter>
        ${o}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`wash`)})" opacity=".38"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <g filter="url(#${n(`mountain`)})">
          <path d="M-30 300c56-46 96-104 146-116 40-10 66 12 92 40 26 28 50 40 84 26 40-16 62-58 96-70 40-14 76 8 112 40 30 26 62 34 108 22v190H-30Z" fill="#8fa89a" opacity=".28"/>
          <path d="M-30 356c60-52 104-96 154-96 46 0 72 34 104 62 30 26 62 30 96 8 36-24 66-54 106-50 44 4 76 40 116 62 30 16 62 18 96 8v150H-30Z" fill="#6f8f86" opacity=".38"/>
          <path d="M-30 420c64-40 112-64 172-56 54 8 84 44 130 52 50 8 92-26 142-26 52 0 96 34 148 40 26 4 56 0 88-10v120H-30Z" fill="#425f5c" opacity=".5"/>
        </g>
        <path d="M0 500c90-10 160-24 250-24 96 0 160 16 250 22 46 4 90 2 120-4v126H0Z" fill="#e6e4d2" opacity=".3"/>
        <g filter="url(#${n(`tree`)})" fill="#33423c" opacity=".55">
          <path d="M104 424l10-30 10 30Z"/><path d="M118 434l12-34 12 34Z"/>
          <path d="M150 428l8-24 8 24Z"/>
          <path d="M470 428l10-28 10 28Z"/><path d="M486 438l12-32 12 32Z"/>
          <path d="M430 434l8-22 8 22Z"/>
        </g>
        <g id="ss-boat" fill="#2f3a36" opacity=".8">
          <path d="M258 196h2v52h-2Z"/>
          <path d="M262 198c22 10 34 26 38 44-16-6-30-16-38-26Z" opacity=".9"/>
          <path d="M256 200c-14 12-20 26-22 40 10-8 18-18 22-28Z" opacity=".7"/>
          <path d="M244 250c14 8 34 8 48 0-8 10-40 10-48 0Z"/>
        </g>
        <ellipse class="${n(`haze1`)}" cx="150" cy="382" rx="250" ry="46" fill="url(#${n(`haze`)})" filter="url(#${n(`haze`)})"/>
        <ellipse class="${n(`haze2`)}" cx="470" cy="424" rx="240" ry="40" fill="url(#${n(`haze`)})" filter="url(#${n(`haze`)})"/>
        <path d="M40 546c46-8 86-6 116 4 22 8 30 18 20 26" fill="none" stroke="#4a5a52" stroke-width="1.6" opacity=".4" filter="url(#gu-wob-b)"/>
        <g id="ss-verse" fill="#26302c" filter="url(#${n(`wob`)})">
          ${t(n(`c1`),528,`山色空蒙雨亦奇`,176,27,{size:22})}
          ${t(n(`c2`),496,`行到水穷处`,184,27,{size:22})}
        </g>
        ${r(n(`sealA`),550,452,42,`山`,`水`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".92"/>
        <rect class="${n(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${n(`candle`)})" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#6f8f86" stroke-width="2.6" opacity=".32" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#4a5a52`,lineW:1.15,lineOpacity:.74,lineFilter:n(`wob`),starFill:`#44544a`,starR:3.4,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1b2220`:`#f7f5e8`}" stroke="#2a3630" stroke-width=".5" stroke-opacity=".4"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".8"/>`:``),css:`${s()}
        ${c(n(`v`))}
        @keyframes ${n(`haze1`)} {
          0%   { transform: translateX(-90px); opacity: .5 }
          100% { transform: translateX(120px); opacity: .78 }
        }
        @keyframes ${n(`haze2`)} {
          0%   { transform: translateX(110px); opacity: .74 }
          100% { transform: translateX(-100px); opacity: .46 }
        }
        @keyframes ${n(`candle`)} {
          0%,100% { opacity: .16; transform: translate(0,0) }
          45%     { opacity: .32; transform: translate(8px,4px) }
          78%     { opacity: .22; transform: translate(-6px,-5px) }
        }
        #board .${n(`haze1`)} { animation: ${n(`haze1`)} 26s ease-in-out infinite alternate; }
        #board .${n(`haze2`)} { animation: ${n(`haze2`)} 33s ease-in-out infinite alternate; }
        #board .${n(`candle`)} { animation: ${n(`candle`)} 5.8s ease-in-out infinite; }
        #board #ss-boat { transform-box: fill-box; transform-origin: center; animation: ${n(`boat`)} 14s ease-in-out infinite alternate; }
        @keyframes ${n(`boat`)} {
          0%   { transform: translate(0,0) rotate(0deg) }
          100% { transform: translate(26px,10px) rotate(1.6deg) }
        }
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:n,Q:i,push:a}=e(`gu-juanshu`);a({name:`古风 · 仿古绢本竹简`,swatch:`#b09a5e`,pageBg:`#221f14`,vars:{"--bd-bg":`#d9c894`,"--bd-line":`#5c4a26`,"--bd-star":`#54421f`,"--st-black":`#1c1810`,"--st-white":`#f4ecd4`,"--ui-accent":`#8f7a36`,"--bd-radius":`3px`},defs:`
        <linearGradient id="${n(`silk`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#e3d3a4"/><stop offset=".38" stop-color="#dccb98"/>
          <stop offset=".72" stop-color="#d2bf88"/><stop offset="1" stop-color="#c8b47c"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".48" stop-color="#5f4c18" stop-opacity="0"/>
          <stop offset=".78" stop-color="#5f4c18" stop-opacity=".2"/>
          <stop offset="1" stop-color="#4a3a10" stop-opacity=".44"/>
        </radialGradient>
        <radialGradient id="${n(`damp`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#9a7a28" stop-opacity=".26"/>
          <stop offset=".64" stop-color="#9a7a28" stop-opacity=".1"/>
          <stop offset="1" stop-color="#9a7a28" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`weave`)}" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#dccb98"/>
          <path d="M0 1.5H6M0 4.5H6" stroke="#c2ae74" stroke-width=".9" opacity=".7"/>
          <path d="M1.5 0V6M4.5 0V6" stroke="#f0e2b8" stroke-width=".8" opacity=".6"/>
        </pattern>
        <pattern id="${n(`weave2`)}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <path d="M0 0V24" stroke="#b9a468" stroke-width="2.4" opacity=".26"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="240" height="240" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="40" r="1.6" fill="#5c4818" opacity=".4"/>
          <circle cx="66" cy="20" r="1" fill="#3a2c0c" opacity=".34"/>
          <circle cx="162" cy="52" r="1.5" fill="#5c4818" opacity=".34"/>
          <circle cx="196" cy="142" r="1.3" fill="#3a2c0c" opacity=".32"/>
          <circle cx="92" cy="186" r="1.7" fill="#5c4818" opacity=".32"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="67" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".13" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="71" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".1" numOctaves="2" seed="19" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
      `,boardFill:`url(#${n(`weave`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`weave2`)})" opacity=".4"/>
        <ellipse cx="152" cy="182" rx="160" ry="126" fill="url(#${n(`damp`)})"/>
        <ellipse cx="456" cy="452" rx="150" ry="112" fill="url(#${n(`damp`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <g id="js-slips" filter="url(#${n(`wob`)})">
          <rect x="0" y="0" width="36" height="620" fill="#cdb87e" opacity=".9"/>
          <rect x="584" y="0" width="36" height="620" fill="#cdb87e" opacity=".9"/>
          <path d="M36 0V620M584 0V620" stroke="#8f7638" stroke-width="1.4" opacity=".6"/>
          <path d="M4 0V620M20 0V620M600 0V620M616 0V620" stroke="#a48c4c" stroke-width=".9" opacity=".5"/>
          <path d="M0 92H36M0 300H36M0 508H36M584 92H620M584 300H620M584 508H620" stroke="#3f331a" stroke-width="4.6" opacity=".8"/>
          <path d="M0 96H36M0 304H36M0 512H36M584 96H620M584 304H620M584 512H620" stroke="#e8d9a8" stroke-width="1.1" opacity=".45"/>
        </g>
        <g filter="url(#${n(`brush`)})" fill="#4a3f22" opacity=".7">
          <path d="M96 500c40-8 84-4 118 6-40 6-82 4-118-6Z"/>
          <path d="M470 132c34-10 74-8 104 2-36 8-74 8-104-2Z"/>
        </g>
        <g id="js-verse" fill="#2a2416" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),522,`简牍有尽意无穷`,172,27,{size:22})}
          ${t(n(`c2`),490,`一枰黑白古今同`,180,27,{size:22})}
        </g>
        ${r(n(`sealA`),548,470,40,`古`,`本`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="5" y="5" width="610" height="610" fill="none" stroke="#5c4a26" stroke-width="2" opacity=".42" filter="url(#${n(`wob`)})"/>
        <rect x="40" y="40" width="540" height="540" fill="none" stroke="#5c4a26" stroke-width="1" opacity=".22" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#5c4a26`,lineW:1.2,lineOpacity:.76,lineFilter:n(`wob`),starFill:`#54421f`,starR:3.5,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1c1810`:`#f4ecd4`}" stroke="#33280f" stroke-width=".55" stroke-opacity=".45"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".82"/>`:``),css:`${s()}
        ${c(n(`v`))}
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:n,Q:i,push:a}=e(`gu-songzhi`);a({name:`古风 · 松风煮茶`,swatch:`#8a6038`,pageBg:`#241a12`,vars:{"--bd-bg":`#d8b880`,"--bd-line":`#54381c`,"--bd-star":`#4a3016`,"--st-black":`#191310`,"--st-white":`#f2e6cc`,"--ui-accent":`#8a6038`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2c994"/><stop offset=".36" stop-color="#dcc088"/>
          <stop offset=".72" stop-color="#cfa870"/><stop offset="1" stop-color="#c39c60"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="48%" cy="44%" r="74%">
          <stop offset=".46" stop-color="#54350f" stop-opacity="0"/>
          <stop offset=".76" stop-color="#54350f" stop-opacity=".22"/>
          <stop offset="1" stop-color="#432a0a" stop-opacity=".48"/>
        </radialGradient>
        <radialGradient id="${n(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff2c4" stop-opacity=".46"/>
          <stop offset=".56" stop-color="#ffe19c" stop-opacity=".18"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`steam`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff8e2" stop-opacity=".5"/>
          <stop offset=".6" stop-color="#fff8e2" stop-opacity=".16"/>
          <stop offset="1" stop-color="#fff8e2" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-5)">
          <path d="M0 0V11" stroke="#a87c38" stroke-width=".55" opacity=".3"/>
          <path d="M5.5 0V11" stroke="#f4dcae" stroke-width=".45" opacity=".3"/>
        </pattern>
        <pattern id="${n(`straw`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(80)">
          <path d="M0 0V15" stroke="#b58a44" stroke-width="1.4" opacity=".2"/>
          <path d="M7.5 0V15" stroke="#8f6a2c" stroke-width=".7" opacity=".18"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="270" height="270" patternUnits="userSpaceOnUse">
          <circle cx="32" cy="46" r="1.7" fill="#5c3c14" opacity=".42"/>
          <circle cx="70" cy="24" r="1.1" fill="#3a250a" opacity=".36"/>
          <circle cx="176" cy="60" r="1.5" fill="#5c3c14" opacity=".34"/>
          <circle cx="212" cy="152" r="1.3" fill="#3a250a" opacity=".34"/>
          <circle cx="100" cy="200" r="1.8" fill="#5c3c14" opacity=".32"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="4" seed="83" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".18" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="89" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".13" numOctaves="2" seed="31" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`pine`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="3" seed="47" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`straw`)})" opacity=".34"/>
        <ellipse cx="146" cy="200" rx="168" ry="132" fill="url(#${n(`age`)})" opacity=".3"/>
        <ellipse cx="470" cy="150" rx="110" ry="86" fill="url(#${n(`age`)})" opacity=".22"/>
        <ellipse cx="386" cy="470" rx="150" ry="110" fill="url(#${n(`age`)})" opacity=".26"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <g class="${n(`pineFar`)}" filter="url(#${n(`pine`)})" fill="none" stroke="#4a3a2c" opacity=".45" stroke-linecap="round">
          <path d="M40 40C96 76 156 108 232 132" stroke-width="2.4"/>
          <g stroke-width="1.3">
            <path d="M96 74l-16 22"/><path d="M124 92l-18 24"/><path d="M158 110l-20 24"/>
            <path d="M186 122l-18 26"/><path d="M212 130l-14 24"/>
          </g>
        </g>
        <g id="sz-pine" filter="url(#${n(`pine`)})" stroke="#1f1a13" fill="none" stroke-linecap="round">
          <path d="M-10 196C60 168 126 126 178 66" stroke-width="7"/>
          <path d="M-10 200C58 178 118 148 166 104" stroke-width="3.4" opacity=".7"/>
          <path d="M96 130c-20-6-30-18-34-34" stroke-width="3.6"/>
          <path d="M136 96c-16-8-24-20-26-36" stroke-width="3.2"/>
          <path d="M170 68c-10-12-10-26-2-40" stroke-width="3"/>
          <path d="M60 152c-22 0-36-8-44-20" stroke-width="3.2"/>
          <path d="M20 178c-18 4-32 0-44-8" stroke-width="3"/>
          <g fill="#1f1a13" stroke="none">
            <path d="M40 152c-14-18-12-38 4-52 12 16 14 36-4 52Z"/>
            <path d="M40 152c18-12 38-8 50 8-16 10-36 8-50-8Z"/>
            <path d="M94 118c-12-20-8-40 8-52 10 18 10 38-8 52Z"/>
            <path d="M94 118c18-10 36-4 46 12-16 8-34 4-46-12Z"/>
            <path d="M138 84c-10-20-4-38 12-48 8 18 6 36-12 48Z"/>
            <path d="M138 84c18-8 34 0 42 16-16 6-32 0-42-16Z"/>
            <path d="M172 56c-6-18 0-34 14-42 6 16 2 32-14 42Z"/>
            <path d="M64 138c-16-6-26-20-26-36 14 8 24 22 26 36Z" opacity=".9"/>
            <path d="M22 168c-14 0-26-8-32-20 14 2 26 10 32 20Z" opacity=".85"/>
          </g>
        </g>
        <g id="sz-fire" filter="url(#${n(`brush`)})">
          <path d="M508 512c14-8 26-4 30 8 2 8-2 14-10 18-10 4-20 0-24-8-3-8 0-14 4-18Z" fill="#4a3a2c" opacity=".6"/>
          <path d="M516 506c4-8 12-12 18-8-2 8-8 14-18 8Z" fill="#6b4a2c" opacity=".45"/>
        </g>
        <path class="${n(`steam1`)}" d="M508 496c-8-16 6-26 0-42" fill="none" stroke="#fff4d8" stroke-width="5" stroke-linecap="round" opacity=".4" filter="url(#${n(`wob`)})"/>
        <path class="${n(`steam2`)}" d="M534 498c10-16-4-28 4-44" fill="none" stroke="#fff4d8" stroke-width="4" stroke-linecap="round" opacity=".34" filter="url(#${n(`wob`)})"/>
        <g id="sz-verse" fill="#261d13" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),522,`松风吹解带`,172,28,{size:23})}
          ${t(n(`c2`),490,`山月照弹琴`,180,28,{size:23})}
        </g>
        ${r(n(`sealA`),548,452,42,`松`,`風`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".95"/>
        <rect class="${n(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${n(`candle`)})" opacity=".22"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".62" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#7a5427" stroke-width="3" opacity=".4" filter="url(#${n(`wob`)})"/>
        <rect x="13.5" y="13.5" width="593" height="593" fill="none" stroke="#5a3d18" stroke-width="1" opacity=".3" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#54381c`,lineW:1.3,lineOpacity:.78,lineFilter:n(`wob`),starFill:`#4a3016`,starR:3.6,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#191310`:`#f2e6cc`}" stroke="#2e2314" stroke-width=".5" stroke-opacity=".45"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``),css:`${s()}
        ${c(n(`v`))}
        @keyframes ${n(`swayA`)} {
          0%,100% { transform: rotate(-1.1deg) }
          50%     { transform: rotate(1.5deg) }
        }
        @keyframes ${n(`swayB`)} {
          0%,100% { transform: rotate(.8deg) }
          50%     { transform: rotate(-1deg) }
        }
        @keyframes ${n(`steam`)} {
          0%   { transform: translateY(14px) scaleY(.6); opacity: 0 }
          30%  { opacity: .5 }
          100% { transform: translateY(-72px) scaleY(1.5); opacity: 0 }
        }
        @keyframes ${n(`candle`)} {
          0%,100% { opacity: .18; transform: translate(0,0) }
          40%     { opacity: .34; transform: translate(6px,-6px) }
          74%     { opacity: .24; transform: translate(-6px,5px) }
        }
        #board #sz-pine    { transform-box: fill-box; transform-origin: 0% 34%; animation: ${n(`swayA`)} 8s ease-in-out infinite; }
        #board .${n(`pineFar`)} { transform-box: fill-box; transform-origin: 0% 10%; animation: ${n(`swayB`)} 12s ease-in-out infinite; }
        #board .${n(`steam1`)} { animation: ${n(`steam`)} 5.6s ease-out infinite; }
        #board .${n(`steam2`)} { animation: ${n(`steam`)} 7.2s ease-out infinite; animation-delay: 2.4s }
        #board .${n(`candle`)} { animation: ${n(`candle`)} 5.2s ease-in-out infinite; }
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:n,Q:a,push:l}=e(`gu-youlan`);l({name:`古风 · 朱砂落款生宣`,swatch:`#d9c8d4`,pageBg:`#231c26`,vars:{"--bd-bg":`#e7dfe0`,"--bd-line":`#584064`,"--bd-star":`#523a5c`,"--st-black":`#1c1820`,"--st-white":`#f7f1f4`,"--ui-accent":`#a8488f`,"--bd-radius":`5px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".78" y2="1">
          <stop offset="0" stop-color="#eee7e6"/><stop offset=".4" stop-color="#e8e0e0"/>
          <stop offset=".74" stop-color="#ded4d6"/><stop offset="1" stop-color="#d2c7ca"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="50%" cy="44%" r="74%">
          <stop offset=".5" stop-color="#60466a" stop-opacity="0"/>
          <stop offset=".8" stop-color="#60466a" stop-opacity=".16"/>
          <stop offset="1" stop-color="#4c3454" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${n(`bleedw`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a5f86" stop-opacity=".24"/>
          <stop offset=".62" stop-color="#8a5f86" stop-opacity=".1"/>
          <stop offset="1" stop-color="#8a5f86" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${n(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0ce" stop-opacity=".38"/>
          <stop offset=".58" stop-color="#ffe6b0" stop-opacity=".14"/>
          <stop offset="1" stop-color="#ffd894" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${n(`fib`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <path d="M0 0V13" stroke="#b4a6b0" stroke-width=".55" opacity=".34"/>
          <path d="M6.5 0V13" stroke="#fbf6f8" stroke-width=".5" opacity=".4"/>
        </pattern>
        <pattern id="${n(`wool`)}" width="21" height="21" patternUnits="userSpaceOnUse">
          <path d="M0 6H21" stroke="#c4b4c0" stroke-width="1.5" opacity=".2"/>
          <path d="M0 15H21" stroke="#f0e8ee" stroke-width="1.2" opacity=".2"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="245" height="245" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="42" r="1.6" fill="#5c4462" opacity=".36"/>
          <circle cx="68" cy="22" r="1" fill="#3a2a42" opacity=".32"/>
          <circle cx="164" cy="56" r="1.5" fill="#5c4462" opacity=".32"/>
          <circle cx="200" cy="146" r="1.2" fill="#3a2a42" opacity=".32"/>
          <circle cx="94" cy="190" r="1.7" fill="#5c4462" opacity=".3"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".76" numOctaves="4" seed="97" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".13" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="101" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`bleed`)}" x="-45%" y="-45%" width="190%" height="190%">
          <feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="37" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="4.2" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.7"/>
        </filter>
        <filter id="${n(`brush`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="turbulence" baseFrequency=".17" numOctaves="2" seed="53" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${u}
        ${o}
        ${i(a(`gems`),[[176,208,24,`朱`,.5],[326,172,20,`砂`,.44],[88,318,22,`印`,.42],[262,348,27,`記`,.5],[376,302,19,`生`,.4],[144,456,22,`宣`,.42],[312,470,20,`墨`,.4],[36,176,20,`花`,.38],[392,408,18,`香`,.4]])}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`wool`)})" opacity=".32"/>
        ${d(`gu-nb-b`,`#8a5f86`,[[206,248,62,`.1`],[176,222,40,`.09`],[256,286,34,`.08`],[420,150,40,`.08`],[390,468,52,`.09`],[430,500,30,`.07`]])}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${a(`gems`)})" opacity=".8"/>
        ${d(`gu-nb-a`,`#372a3c`,[[148,296,30,`.13`],[430,372,36,`.11`],[256,148,22,`.12`]])}
        <path class="${n(`bleedk`)}" d="M260 262a26 19 0 1 0 1 0Z" fill="#372a3c" opacity=".1" filter="url(#${n(`bleed`)})"/>
        <path class="${n(`bleedk`)}" d="M400 386a20 15 0 1 0 1 0Z" fill="#372a3c" opacity=".1" filter="url(#${n(`bleed`)})"/>
        <g id="yl-verse" filter="url(#${n(`brush`)})">
          <g fill="#c9bcd0" opacity=".5">
            ${t(n(`g1`),526,`闲敲棋子落灯花`,168,28,{size:23})}
            ${t(n(`g2`),492,`夜半清谈共一枰`,176,28,{size:23})}
          </g>
          <g fill="#2b2230">
            ${t(n(`c1`),524,`闲敲棋子落灯花`,170,28,{size:23})}
            ${t(n(`c2`),490,`夜半清谈共一枰`,178,28,{size:23})}
          </g>
        </g>
        ${r(n(`sealA`),548,456,52,`朱`,`記`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".92"/>
        <rect class="${n(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${n(`candle`)})" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#8a5f86" stroke-width="2.4" opacity=".3" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#584064`,lineW:1.15,lineOpacity:.72,lineFilter:n(`wob`),starFill:`#523a5c`,starR:3.4,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1c1820`:`#f7f1f4`}" stroke="#33283a" stroke-width=".5" stroke-opacity=".42"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.8" opacity=".9"/>`:``),css:`${s()}
        ${c(n(`v`))}
        @keyframes ${n(`breathe`)} {
          0%,100% { opacity: .78 }
          50%     { opacity: .98 }
        }
        @keyframes ${n(`candle`)} {
          0%,100% { opacity: .16; transform: translate(0,0) }
          42%     { opacity: .32; transform: translate(-7px,6px) }
          76%     { opacity: .22; transform: translate(5px,-6px) }
        }
        #board .${n(`bleedk`)} { transform-box: fill-box; transform-origin: center; animation: ${n(`ink`)} 8s ease-out infinite; }
        @keyframes ${n(`ink`)} {
          0%   { transform: scale(.4); opacity: .9 }
          75%  { transform: scale(1.7); opacity: .12 }
          100% { transform: scale(2); opacity: 0 }
        }
        #board [fill="#b8352a"] { animation: ${n(`breathe`)} 5.6s ease-in-out infinite; }
        #board text[fill="#f2e2c4"] { animation: ${n(`breathe`)} 5.6s ease-in-out infinite; }
        #board .${n(`candle`)} { animation: ${n(`candle`)} 5s ease-in-out infinite; }
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:n,Q:i,push:a}=e(`gu-tezhi`);a({name:`古风 · 茶色皮纸云子`,swatch:`#6b4a26`,pageBg:`#241a10`,vars:{"--bd-bg":`#cbb083`,"--bd-line":`#4e3517`,"--bd-star":`#463013`,"--st-black":`#15120d`,"--st-white":`#f3ead4`,"--ui-accent":`#8a6230`,"--bd-radius":`3px`},defs:`
        <linearGradient id="${n(`paper`)}" x1="0" y1="0" x2=".82" y2="1">
          <stop offset="0" stop-color="#d6bd92"/><stop offset=".36" stop-color="#cdb083"/>
          <stop offset=".72" stop-color="#bf9d6c"/><stop offset="1" stop-color="#b08e5c"/>
        </linearGradient>
        <radialGradient id="${n(`age`)}" cx="50%" cy="46%" r="72%">
          <stop offset=".44" stop-color="#4e3110" stop-opacity="0"/>
          <stop offset=".74" stop-color="#4e3110" stop-opacity=".24"/>
          <stop offset="1" stop-color="#3d2608" stop-opacity=".5"/>
        </radialGradient>
        <pattern id="${n(`hide`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <rect width="16" height="16" fill="none"/>
          <path d="M0 0V16" stroke="#9a7748" stroke-width=".8" opacity=".26"/>
          <path d="M6 0V16" stroke="#e2caa0" stroke-width=".7" opacity=".24"/>
          <path d="M12 0V16" stroke="#8a683c" stroke-width=".5" opacity=".2"/>
        </pattern>
        <pattern id="${n(`hide2`)}" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 12H34M0 26H34" stroke="#96703c" stroke-width="1.6" opacity=".14"/>
          <path d="M18 0V34" stroke="#c0a06c" stroke-width="1.2" opacity=".12"/>
        </pattern>
        <pattern id="${n(`mold`)}" width="255" height="255" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="42" r="1.8" fill="#4e3110" opacity=".42"/>
          <circle cx="70" cy="22" r="1.1" fill="#331f08" opacity=".36"/>
          <circle cx="170" cy="58" r="1.6" fill="#4e3110" opacity=".36"/>
          <circle cx="206" cy="148" r="1.3" fill="#331f08" opacity=".34"/>
          <circle cx="98" cy="194" r="1.8" fill="#4e3110" opacity=".34"/>
        </pattern>
        <filter id="${n(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="4" seed="113" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".22" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${n(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="107" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${n(`soft`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="127" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale=".8" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation=".25"/>
        </filter>
        <filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".09" numOctaves="2" seed="59" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${i(`blk`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#5c5347"/><stop offset=".3" stop-color="#332c22"/>
          <stop offset=".7" stop-color="#1d1811"/><stop offset="1" stop-color="#0e0b07"/>
        </radialGradient>
        <radialGradient id="${i(`wht`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f6efdc"/>
          <stop offset=".72" stop-color="#e2d5b6"/><stop offset="1" stop-color="#c2ad84"/>
        </radialGradient>
        ${o}
      `,boardFill:`url(#${n(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`hide`)})" opacity=".55"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`hide2`)})" opacity=".4"/>
        <ellipse cx="150" cy="196" rx="170" ry="136" fill="url(#${n(`age`)})" opacity=".3"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`mold`)})"/>
        <g filter="url(#${n(`brush`)})" fill="#3c2a15" opacity=".42">
          <path d="M-10 132c44-6 74-24 96-52 18 24 46 40 88 44-40 10-70 26-92 52-16-26-46-40-92-44Z"/>
          <path d="M400 74c34-4 58-18 76-40 14 18 36 30 68 34-30 8-54 20-72 40-12-20-36-32-72-34Z" opacity=".8"/>
          <path d="M92 530c30-2 52-14 68-32 12 16 32 26 60 28-26 8-46 18-62 34-10-16-32-28-66-30Z" opacity=".7"/>
        </g>
        <g id="tz-verse" fill="#241a0e" filter="url(#${n(`brush`)})">
          ${t(n(`c1`),524,`茶烟轻扬落花风`,172,27,{size:22})}
          ${t(n(`c2`),492,`闲对楸枰倾一壶`,180,27,{size:22})}
        </g>
        ${r(n(`sealA`),548,452,42,`雲`,`子`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${n(`age`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${n(`grain`)})" opacity=".68" pointer-events="none"/>
      `,frame:`
        <rect x="5" y="5" width="610" height="610" fill="none" stroke="#3d2608" stroke-width="4.6" opacity=".62" filter="url(#${n(`wob`)})"/>
        <rect x="12" y="12" width="596" height="596" fill="none" stroke="#8a6230" stroke-width="1.4" opacity=".42" filter="url(#${n(`wob`)})"/>
      `,lineStroke:`#4e3517`,lineW:2,lineOpacity:.84,lineFilter:n(`wob`),starFill:`#463013`,starR:4.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#3d2608" stroke-width="3.2" opacity=".8" filter="url(#${n(`wob`)})"/>
        <path d="M50 50H570V570H50Z" fill="none" stroke="#8a6230" stroke-width="1" opacity=".45" filter="url(#${n(`wob`)})"/>
      `,stone:({x:e,y:t,r,player:a,isLast:o})=>{let s=i(a===1?`blk`:`wht`),c=a===1?`.34`:`.86`,l=`<circle cx="${e}" cy="${t}" r="${r}" fill="url(#${s})" filter="url(#${n(`soft`)})"/><ellipse cx="${e-r*.32}" cy="${t-r*.38}" rx="${r*.34}" ry="${r*.21}" fill="#fffdf4" opacity="${c}" transform="rotate(-34 ${e-r*.32} ${t-r*.38})"/><circle cx="${e-r*.5}" cy="${t-r*.52}" r="${r*.1}" fill="#fff" opacity="${a===1?`.4`:`.92`}"/><circle cx="${e}" cy="${t}" r="${r}" fill="none" stroke="#231a0e" stroke-width="${r*.07}" opacity=".4"/><circle class="${n(`core`)}" cx="${e}" cy="${t}" r="${r*.82}" fill="none" stroke="${a===1?`#5a5040`:`#c2ad84`}" stroke-width="${r*.07}" opacity=".3"/><circle cx="${e}" cy="${t}" r="${r+r*.05}" fill="none" stroke="#1c1408" stroke-width="${r*.04}" opacity=".34"/>`;return o&&(l+=`<circle cx="${e}" cy="${t}" r="${r+3.4}" fill="none" stroke="#b8352a" stroke-width="1.7" opacity=".85"/>`),l;},css:`${s()}
        ${c(n(`v`))}
        @keyframes ${n(`glow`)} {
          0%,100% { opacity: .12 }
          50%     { opacity: .42 }
        }
        /* 云子温润：内圈柔光极缓地明灭，像灯下的棋子反光 */
        #board .${n(`core`)} { transform-box: fill-box; transform-origin: center; animation: ${n(`glow`)} 5.5s ease-in-out infinite; }
        #board #stones circle { animation: ${n(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:i,Q:a,push:l}=e(`gu-gupu`);l({name:`古风 · 古谱残卷`,swatch:`#9a7434`,pageBg:`#211a0f`,vars:{"--bd-bg":`#dcc79a`,"--bd-line":`#57401c`,"--bd-star":`#4d3816`,"--st-black":`#1a150e`,"--st-white":`#f4ebd6`,"--ui-accent":`#94702c`,"--bd-radius":`2px`},defs:`
        <linearGradient id="${i(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e6d3a8"/><stop offset=".34" stop-color="#dcc79a"/>
          <stop offset=".7" stop-color="#cdb482"/><stop offset="1" stop-color="#c0a56f"/>
        </linearGradient>
        <radialGradient id="${i(`age`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".4" stop-color="#4e3610" stop-opacity="0"/>
          <stop offset=".72" stop-color="#4e3610" stop-opacity=".24"/>
          <stop offset="1" stop-color="#3a2708" stop-opacity=".52"/>
        </radialGradient>
        <radialGradient id="${i(`fox`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a5a18" stop-opacity=".3"/>
          <stop offset=".58" stop-color="#8a5a18" stop-opacity=".13"/>
          <stop offset="1" stop-color="#8a5a18" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${i(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0c0" stop-opacity=".4"/>
          <stop offset=".56" stop-color="#ffe096" stop-opacity=".15"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${i(`fib`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <path d="M0 0V14" stroke="#a8802c" stroke-width=".6" opacity=".3"/>
          <path d="M7 0V14" stroke="#f2dfae" stroke-width=".5" opacity=".3"/>
        </pattern>
        <pattern id="${i(`frame`)}" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#8a6a2c" opacity=".22"/>
          <path d="M0 0H3" stroke="#5a4218" stroke-width=".5" opacity=".4"/>
        </pattern>
        <pattern id="${i(`mold`)}" width="235" height="235" patternUnits="userSpaceOnUse">
          <circle cx="26" cy="38" r="1.7" fill="#4e3610" opacity=".44"/>
          <circle cx="64" cy="20" r="1.1" fill="#331f06" opacity=".38"/>
          <circle cx="160" cy="54" r="1.6" fill="#4e3610" opacity=".38"/>
          <circle cx="196" cy="142" r="1.3" fill="#331f06" opacity=".36"/>
          <circle cx="88" cy="184" r="1.8" fill="#4e3610" opacity=".36"/>
        </pattern>
        <filter id="${i(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="4" seed="131" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".2" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${i(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="3" seed="137" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${i(`broken`)}" x="-9%" y="-9%" width="118%" height="118%">
          <feTurbulence type="turbulence" baseFrequency=".03" numOctaves="4" seed="149" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${i(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".1" numOctaves="2" seed="73" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
      `,boardFill:`url(#${i(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${i(`fib`)})" opacity=".5"/>
        <ellipse cx="160" cy="206" rx="176" ry="140" fill="url(#${i(`fox`)})"/>
        <ellipse cx="452" cy="140" rx="120" ry="92" fill="url(#${i(`fox`)})" opacity=".8"/>
        <ellipse cx="410" cy="470" rx="156" ry="118" fill="url(#${i(`fox`)})" opacity=".9"/>
        <ellipse cx="120" cy="450" rx="90" ry="70" fill="url(#${i(`fox`)})" opacity=".7"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${i(`mold`)})"/>
        <g id="gp-note" filter="url(#${i(`brush`)})" opacity=".5">
          <g fill="#3c2c14">
            <circle cx="176" cy="176" r="4.6"/><text x="176" y="152" font-size="13">一</text>
            <circle cx="300" cy="176" r="4.6"/><text x="300" y="152" font-size="13">二</text>
            <circle cx="424" cy="176" r="4.6"/><text x="424" y="152" font-size="13">三</text>
            <circle cx="176" cy="300" r="4.6"/><text x="176" y="276" font-size="13">四</text>
            <circle cx="424" cy="300" r="4.6"/><text x="424" y="276" font-size="13">五</text>
            <circle cx="176" cy="424" r="4.6"/><text x="176" y="400" font-size="13">六</text>
            <circle cx="300" cy="424" r="4.6"/><text x="300" y="400" font-size="13">七</text>
            <circle cx="424" cy="424" r="4.6"/><text x="424" y="400" font-size="13">八</text>
          </g>
        </g>
        <path d="M6 96c40 6 70-2 92-24" fill="none" stroke="#2a1c04" stroke-width="4" opacity=".5" filter="url(#gu-wob-c)"/>
        <path d="M40 566c48 4 88-6 118-30" fill="none" stroke="#2a1c04" stroke-width="3.4" opacity=".42" filter="url(#gu-wob-c)"/>
        <path d="M566 40c-40 4-72-4-96-26" fill="none" stroke="#2a1c04" stroke-width="3" opacity=".38" filter="url(#gu-wob-c)"/>
        <path d="M6 300c30 10 56 8 78-6" fill="none" stroke="#5a3c10" stroke-width="9" opacity=".2" filter="url(#gu-wob-b)"/>
        <g id="gp-title" fill="#241a0c" filter="url(#${i(`brush`)})">
          <text class="${i(`t`)}" x="120" y="452" font-size="30" opacity=".92">古</text>
          <text class="${i(`t`)}" x="120" y="488" font-size="30" opacity=".92">譜</text>
          <text class="${i(`t`)}" x="120" y="524" font-size="30" opacity=".92">殘</text>
          <text class="${i(`t`)}" x="120" y="560" font-size="30" opacity=".92">卷</text>
          <text class="${i(`t`)}" x="170" y="560" font-size="30" opacity=".92">第</text>
          <text class="${i(`t`)}" x="200" y="560" font-size="30" opacity=".92">三</text>
          <text class="${i(`t`)}" x="230" y="560" font-size="30" opacity=".92">局</text>
        </g>
        <g id="gp-verse" fill="#2a1f10" filter="url(#${i(`brush`)})">
          ${t(i(`c1`),522,`此局黑先如何取胜`,158,26,{size:20})}
          ${t(i(`c2`),494,`谱载于甲子仲秋`,166,26,{size:20})}
        </g>
        ${n(i(`s1`),556,452,30,`谱`)}
        ${r(i(`sealA`),552,508,40,`殘`,`卷`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${i(`age`)})" opacity=".96"/>
        <rect class="${i(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${i(`candle`)})" opacity=".18"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${i(`grain`)})" opacity=".7" pointer-events="none"/>
      `,frame:`
        <rect x="4.5" y="4.5" width="611" height="611" fill="none" stroke="#3a2708" stroke-width="5" opacity=".55"/>
        <rect x="11" y="11" width="598" height="598" fill="none" stroke="#3a2708" stroke-width="1.6" opacity=".45"/>
        <rect x="6" y="6" width="608" height="608" fill="none" stroke="#94702c" stroke-width=".9" opacity=".3" filter="url(#${i(`broken`)})"/>
      `,lineStroke:`#57401c`,lineW:1.5,lineOpacity:.52,lineFilter:i(`broken`),starFill:`#4d3816`,starR:3.4,starOpacity:.75,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#4d3816" stroke-width="2" opacity=".5" filter="url(#${i(`broken`)})"/>
      `,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#1a150e`:`#f4ebd6`}" stroke="#2c2212" stroke-width=".5" stroke-opacity=".42"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".8"/>`:``),css:`${s()}
        ${c(i(`v`))}
        @keyframes ${i(`flick`)} {
          0%,100% { opacity: .4 }
          46%     { opacity: .62 }
          74%     { opacity: .46 }
        }
        @keyframes ${i(`candle`)} {
          0%,100% { opacity: .14; transform: translate(0,0) }
          38%     { opacity: .3; transform: translate(-8px,-4px) }
          72%     { opacity: .2; transform: translate(6px,6px) }
        }
        #board .${i(`t`)} { animation: ${i(`flick`)} 6.4s ease-in-out infinite; }
        #board .${i(`t`)}:nth-of-type(2) { animation-delay: -1.1s }
        #board .${i(`t`)}:nth-of-type(3) { animation-delay: -2.3s }
        #board .${i(`t`)}:nth-of-type(4) { animation-delay: -3.4s }
        #board .${i(`t`)}:nth-of-type(5) { animation-delay: -4.6s }
        #board .${i(`t`)}:nth-of-type(6) { animation-delay: -5.2s }
        #board .${i(`t`)}:nth-of-type(7) { animation-delay: -2.9s }
        #board .${i(`candle`)} { animation: ${i(`candle`)} 4.4s ease-in-out infinite; }
        #board #stones circle { animation: ${i(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}{let{P:t,Q:i,push:l}=e(`gu-zhugui`);l({name:`古风 · 瘦金洒金熟宣`,swatch:`#a8842c`,pageBg:`#1f1b10`,vars:{"--bd-bg":`#e9dcb8`,"--bd-line":`#3d3117`,"--bd-star":`#33290f`,"--st-black":`#14120c`,"--st-white":`#faf4e2`,"--ui-accent":`#a8842c`,"--bd-radius":`2px`},defs:`
        <linearGradient id="${t(`paper`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f0e6c8"/><stop offset=".38" stop-color="#e9dcb8"/>
          <stop offset=".74" stop-color="#ddcda4"/><stop offset="1" stop-color="#d2c092"/>
        </linearGradient>
        <radialGradient id="${t(`sheen`)}" cx="38%" cy="30%" r="78%">
          <stop offset="0" stop-color="#fffbe8" stop-opacity=".5"/>
          <stop offset=".46" stop-color="#fff8dc" stop-opacity=".14"/>
          <stop offset="1" stop-color="#fff8dc" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${t(`age`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".52" stop-color="#5c4a12" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5c4a12" stop-opacity=".14"/>
          <stop offset="1" stop-color="#48380a" stop-opacity=".34"/>
        </radialGradient>
        <radialGradient id="${t(`gold`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#c9a13c" stop-opacity=".9"/>
          <stop offset=".6" stop-color="#c9a13c" stop-opacity=".35"/>
          <stop offset="1" stop-color="#c9a13c" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${t(`fib`)}" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-2)">
          <path d="M0 0V17" stroke="#b09a5c" stroke-width=".45" opacity=".22"/>
          <path d="M8.5 0V17" stroke="#fffbee" stroke-width=".4" opacity=".3"/>
        </pattern>
        <pattern id="${t(`silk`)}" width="23" height="23" patternUnits="userSpaceOnUse">
          <path d="M0 11.5H23" stroke="#c0a86a" stroke-width=".8" opacity=".16"/>
          <path d="M11.5 0V23" stroke="#fffbe8" stroke-width=".7" opacity=".2"/>
        </pattern>
        <pattern id="${t(`mold`)}" width="265" height="265" patternUnits="userSpaceOnUse">
          <circle cx="32" cy="44" r="1.2" fill="#5c4a12" opacity=".3"/>
          <circle cx="70" cy="22" r=".8" fill="#3a2c06" opacity=".26"/>
          <circle cx="172" cy="58" r="1.1" fill="#5c4a12" opacity=".26"/>
          <circle cx="208" cy="150" r=".9" fill="#3a2c06" opacity=".26"/>
          <circle cx="98" cy="196" r="1.3" fill="#5c4a12" opacity=".26"/>
        </pattern>
        <pattern id="${t(`golddust`)}" width="120" height="120" patternUnits="userSpaceOnUse">
          <circle class="${t(`g`)}" cx="14" cy="22" r="2.6" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="58" cy="42" r="1.9" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="92" cy="18" r="2.2" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="34" cy="72" r="1.6" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="106" cy="76" r="2.4" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="76" cy="102" r="2" fill="url(#${t(`gold`)})"/>
          <circle class="${t(`g`)}" cx="18" cy="108" r="1.4" fill="url(#${t(`gold`)})"/>
        </pattern>
        <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.05" numOctaves="3" seed="151" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".09" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${t(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="157" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale=".9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${t(`thin`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".24" numOctaves="2" seed="83" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${o}
      `,boardFill:`url(#${t(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`fib`)})" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`silk`)})" opacity=".4"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`sheen`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`golddust`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`mold`)})"/>
        <g id="zg-verse" filter="url(#${t(`thin`)})" fill="#1f1a10">
          ${a(t(`c1`),522,`天工开物一枰间`,164,27,23)}
          ${a(t(`c2`),486,`瘦金题字小如蝇`,172,27,23)}
          ${a(t(`c3`),450,`细线棋枰留白雪`,180,27,23)}
          ${a(t(`c4`),414,`一灯如豆照残编`,188,27,23)}
        </g>
        ${r(t(`sealA`),552,450,46,`金`,`石`)}
        ${n(t(`sealB`),552,506,24,`雅`,{radius:12})}
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`age`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${t(`grain`)})" opacity=".5" pointer-events="none"/>
      `,frame:`
        <rect x="4.5" y="4.5" width="611" height="611" fill="none" stroke="#3d3117" stroke-width="2.4" opacity=".62" filter="url(#${t(`wob`)})"/>
        <rect x="9.5" y="9.5" width="601" height="601" fill="none" stroke="#a8842c" stroke-width="1" opacity=".5" filter="url(#${t(`wob`)})"/>
        <rect x="14.5" y="14.5" width="591" height="591" fill="none" stroke="#3d3117" stroke-width=".6" opacity=".34" filter="url(#${t(`wob`)})"/>
      `,lineStroke:`#3d3117`,lineW:.85,lineOpacity:.88,lineFilter:t(`wob`),starFill:`#33290f`,starR:2.7,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#33290f" stroke-width="1.4" opacity=".85" filter="url(#${t(`wob`)})"/>
      `,stone:({x:e,y:t,r:n,player:r,isLast:i})=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r===1?`#14120c`:`#faf4e2`}" stroke="#2a2413" stroke-width=".45" stroke-opacity=".4"/>`+(i?`<circle cx="${e}" cy="${t}" r="${n+2.6}" fill="none" stroke="#b8352a" stroke-width="1.5" opacity=".85"/>`:``),css:`${s()}
        ${c(t(`v`))}
        @keyframes ${t(`shine`)} {
          0%,100% { opacity: .45 }
          50%     { opacity: .95 }
        }
        #board .${t(`g`)} { animation: ${t(`shine`)} 4.2s ease-in-out infinite; }
        #board .${t(`g`)}:nth-of-type(2n) { animation-delay: -1.2s }
        #board .${t(`g`)}:nth-of-type(3n) { animation-delay: -2.4s }
        #board .${t(`g`)}:nth-of-type(5n) { animation-delay: -3.1s }
        #board #stones circle { animation: ${t(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}})(),tt=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,tt.push(t);}}),t=e=>46+e*37.714285714285715,n=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},r=(e,{bf:t=`.02`,oct:n=2,seed:r=7,scale:i=3}={})=>`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${t}" numOctaves="${n}" seed="${r}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${i}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,i=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,a=(e,{slope:t=`.13`,seed:n=5,bf:r=`.8`,sat:i=0}={})=>`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="2" seed="${n}"/>
      <feColorMatrix type="saturate" values="${i}"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,o=(e,{color:t=`#fff`,op:n=.3,gap:r=7,r:i=.9}={})=>`
    <pattern id="${e(`specks`)}" width="${r}" height="${r}" patternUnits="userSpaceOnUse">
      <circle cx="${r*.2}" cy="${r*.3}" r="${i}" fill="${t}" opacity="${n}"/>
      <circle cx="${r*.72}" cy="${r*.66}" r="${(i*.75).toFixed(2)}" fill="${t}" opacity="${(n*.8).toFixed(2)}"/>
      <circle cx="${r*.45}" cy="${r*.9}" r="${(i*.6).toFixed(2)}" fill="${t}" opacity="${(n*.6).toFixed(2)}"/>
    </pattern>`,s=(e,{color:t=`#9ab`,op:n=.5,gap:r=22,w:i=1}={})=>`
    <pattern id="${e(`rules`)}" width="10" height="${r}" patternUnits="userSpaceOnUse">
      <path d="M0 ${r/2}H10" stroke="${t}" stroke-width="${i}" opacity="${n}"/>
    </pattern>`,c=e=>{let t=e.replace(`#`,``),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*n[0]+.7152*n[1]+.0722*n[2];},l=(e,t)=>{let n=c(e),r=c(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05);},u=(e,t,{tol:n=2.2}={})=>{if(l(e,t)>=n)return null;let r=c(t);return r<.18?`rgba(255,250,238,.75)`:r>.55?`rgba(30,24,16,.72)`:c(e)>r?`rgba(30,24,16,.7)`:`rgba(255,250,238,.65)`;},d=(e,t,r,i,{wob:a=.14,n:o=14}={})=>{let s=n(i),c=[];for(let n=0;n<o;n+=1){let i=n/o*Math.PI*2,l=r*(1-a/2+s()*a);c.push([e+Math.cos(i)*l,t+Math.sin(i)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},f=(e,{stroke:r=`#2a2018`,jit:i=3,w0:a=2,w1:o=1.2,seed:s=20260924,filter:c=`wob`,lean:l=0}={})=>{let u=n(s),d=(u()-.5)*i*1.6,f=``;for(let n=0;n<15;n+=1){let s=t(n),p=()=>d*.5+(u()-.5)*i;f+=`<path d="M46 ${(s+p()).toFixed(1)} Q${(310+l).toFixed(1)} ${(s+p()).toFixed(1)} 574 ${(s+p()).toFixed(1)}"
              fill="none" stroke="${r}" stroke-width="${(a+u()*o).toFixed(1)}"
              stroke-linecap="round" opacity="${(.8+u()*.2).toFixed(2)}"
              ${c?`filter="url(#${e(c)})"`:``}/>`,f+=`<path d="M${(s+d*.6+(u()-.5)*i).toFixed(1)} 46 Q${(s+d*.6).toFixed(1)} ${(310+l).toFixed(1)} ${(s+d*.6+(u()-.5)*i).toFixed(1)} 574"
              fill="none" stroke="${r}" stroke-width="${(a+u()*o).toFixed(1)}"
              stroke-linecap="round" opacity="${(.8+u()*.2).toFixed(2)}"
              ${c?`filter="url(#${e(c)})"`:``}/>`;}return f;},p=({P:e,body:t,bodyAlt:n,ink:r,inkAlt:i,ring:a,board:o,boardAlt:s,wob:c=.16,n:l=13,edge:f=.2,touch:p})=>({x:m,y:h,r:g,player:_,isLast:v})=>{let y=Math.round(m*13+h*7+_*211),b=_===1?t:n,x=_===1?r:i||r,S=u(b,_===1?o||`#fff`:s||o||`#fff`),C=``;return S&&(C+=`<path d="${d(m,h,g+1.4,y,{wob:c*.7,n:l})}" fill="none"
              stroke="${S}" stroke-width="${(g*(f+.1)).toFixed(2)}"
              filter="url(#${e(`wob2`)})"/>`),p&&(C+=p.before?p.before({x:m,y:h,r:g,player:_,seed:y,P:e}):``),C+=`<path d="${d(m,h,g,y,{wob:c,n:l})}" fill="${b}" stroke="${x}"
            stroke-width="${(g*f).toFixed(2)}" stroke-linejoin="round"
            filter="url(#${e(`wob2`)})"/>`,p&&(C+=p.after?p.after({x:m,y:h,r:g,player:_,seed:y,P:e}):``),v&&(C+=`<path d="${d(m,h,g+4.5,y+5,{wob:c*.6,n:l})}" fill="none"
              stroke="${a}" stroke-width="2.4" filter="url(#${e(`wob2`)})"/>`),C;},m=(e,t,{bodyOf:n,board:r,scale:i=1.08,w:a=.2}={})=>o=>{let{x:s,y:c,r:l,player:f}=o,p=u(n(f),r);if(!p)return t(o);let m=Math.round(s*13+c*7+f*211);return`<path d="${d(s,c,l*i,m,{wob:.1})}" fill="none"
                     stroke="${p}" stroke-width="${(l*a).toFixed(2)}"
                     filter="url(#${e(`wob2`)})"/>`+t(o);};{let{P:t,push:i}=e(`naive-crayon`),s=p({P:t,board:`#f2ead8`,boardAlt:`#f2ead8`,body:`#3a3a86`,bodyAlt:`#f0e2b4`,ink:`#22306a`,inkAlt:`#c8a44a`,ring:`#d84a3a`,wob:.2,n:12,edge:.24,touch:{after:({x:e,y:t,r,player:i,seed:a})=>{let o=n(a+3),s=``;for(let n=0;n<9;n+=1){let n=o()*Math.PI*2,a=r*(.98+o()*.2);s+=`<circle cx="${(e+Math.cos(n)*a).toFixed(1)}" cy="${(t+Math.sin(n)*a).toFixed(1)}"
                    r="${(r*(.05+o()*.06)).toFixed(2)}"
                    fill="${i===1?`#4a4a9e`:`#f8ecc4`}" opacity="${(.5+o()*.4).toFixed(2)}"/>`;}return s;}}});i({name:`手工素人 · 蜡笔粗画`,swatch:`#d84a3a`,pageBg:`#2a2620`,vars:{"--bd-bg":`#eef2f6`,"--bd-line":`#3a3a86`,"--bd-star":`#d84a3a`,"--st-black":`#3a3a86`,"--st-white":`#f0e2b4`,"--ui-accent":`#d84a3a`,"--bd-radius":`12px`},defs:`
        ${r(t(`wob`),{bf:`.022`,oct:2,seed:311,scale:4.2})}
        ${r(t(`wob2`),{bf:`.04`,oct:2,seed:322,scale:5.6})}
        ${a(t,{slope:`.14`,seed:71,bf:`.68`})}
        ${o(t,{color:`#8ab0d8`,op:.3,gap:6,r:1})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f4f8fb"/><stop offset="1" stop-color="#dfe7ef"/>
        </linearGradient>
        <!-- 练习本的蓝色竖线（与横线格不同，蜡笔在竖条格上涂色更像小孩作业） -->
        <pattern id="${t(`vlines`)}" width="31" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0V10" stroke="#a8c4e0" stroke-width=".9" opacity=".55"/>
        </pattern>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 练习本竖线 -->
        <rect width="620" height="620" fill="url(#${t(`vlines`)})" opacity=".8"/>
        <!-- 纸的涂蜡感：一层白蜡点 -->
        <rect width="620" height="620" fill="url(#${t(`specks`)})" opacity=".5"/>
        <!-- 越界涂色：四角被孩子涂出去又停下的几笔 -->
        <g opacity=".55" filter="url(#${t(`wob`)})" fill="none" stroke-linecap="round">
          <path d="M28 96c30-26 66-40 104-46" stroke="#d84a3a" stroke-width="11"/>
          <path d="M492 40c34 6 64 22 88 48" stroke="#3a3a86" stroke-width="10"/>
          <path d="M40 520c26 22 58 34 94 38" stroke="#3a8a4a" stroke-width="11"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".5"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:`#d84a3a`,starR:6,gridExtra:f(t,{stroke:`#3a3a86`,jit:4.2,w0:3.2,w1:1.6,seed:8181,filter:`wob`,lean:-18}),stone:s,css:``});}{let{P:t,push:n}=e(`naive-oilpastel`),i=m(t,({x:e,y:n,r,player:i,isLast:a})=>{let o=Math.round(e*17+n*11+i*337),s=i===1?`#2e2a3c`:`#f6e6c0`,c=u(s,`#d6c096`),l=``;c&&(l+=`<path d="${d(e,n,r+1.6,o,{wob:.12})}" fill="none" stroke="${c}"
                stroke-width="${(r*.28).toFixed(2)}"/>`),l+=`<path d="${d(e,n,r,o,{wob:.17,n:12})}" fill="${s}"
              filter="url(#${t(`wob2`)})"/>`;let f=[{dy:-.42,c:i===1?`#4a4468`:`#fff8e0`,w:.4,op:.85,len:1.3},{dy:.06,c:i===1?`#221e30`:`#e8d4a4`,w:.44,op:.9,len:1.5},{dy:.5,c:i===1?`#5a5478`:`#fffaf0`,w:.34,op:.7,len:1},{dy:.96,c:i===1?`#1a1626`:`#d8c090`,w:.3,op:.6,len:.8}];for(let i of f){let a=n+r*i.dy,o=r*i.len*.5;l+=`<path d="M${(e-o).toFixed(1)} ${a.toFixed(1)} Q${e.toFixed(1)} ${(a+(i.dy<0?r*.1:-r*.1)).toFixed(1)} ${(e+o).toFixed(1)} ${a.toFixed(1)}"
                fill="none" stroke="${i.c}" stroke-width="${(r*i.w).toFixed(2)}"
                stroke-linecap="round" opacity="${i.op}"
                filter="url(#${t(`soft`)})"/>`;}return a&&(l+=`<path d="${d(e,n,r+4.5,o+8,{wob:.1})}" fill="none"
                stroke="#c8612a" stroke-width="3.2" filter="url(#${t(`soft`)})"/>`),l;},{bodyOf:e=>e===1?`#2e2a3c`:`#f6e6c0`,board:`#d6c096`});n({name:`手工素人 · 油彩棒涂`,swatch:`#c8612a`,pageBg:`#2a2418`,vars:{"--bd-bg":`#c8b088`,"--bd-line":`#4a3a26`,"--bd-star":`#8a3a1c`,"--st-black":`#2e2a3c`,"--st-white":`#f6e6c0`,"--ui-accent":`#c8612a`,"--bd-radius":`14px`},defs:`
        ${r(t(`wob`),{bf:`.018`,oct:2,seed:411,scale:3.4})}
        ${r(t(`wob2`),{bf:`.03`,oct:2,seed:422,scale:4.6})}
        ${a(t,{slope:`.16`,seed:82,bf:`.6`})}
        <filter id="${t(`soft`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.9"/>
        </filter>
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2cfa8"/><stop offset="1" stop-color="#cbb488"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 厚涂的几大笔：压住四边，颜色互相蹭 -->
        <g filter="url(#${t(`soft`)})" opacity=".6">
          <path d="M16 74c60-22 128-30 196-24" fill="none" stroke="#1c4a5a" stroke-width="30" stroke-linecap="round"/>
          <path d="M418 34c56 4 106 20 146 48" fill="none" stroke="#8a3a1c" stroke-width="26" stroke-linecap="round"/>
          <path d="M22 542c58 20 120 26 180 20" fill="none" stroke="#6a4a1c" stroke-width="28" stroke-linecap="round"/>
          <path d="M432 578c54-8 100-26 138-54" fill="none" stroke="#4a2a5a" stroke-width="24" stroke-linecap="round"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".56"/>
      `,lineStroke:`#2a1c0e`,lineW:3.6,lineOpacity:.92,lineFilter:t(`wob`),starFill:`#8a3a1c`,starR:7,stone:i,css:``});}{let{P:t,push:i}=e(`naive-chalkboard`);i({name:`手工素人 · 黑板粉笔`,swatch:`#7ac8a8`,pageBg:`#101814`,vars:{"--bd-bg":`#22362c`,"--bd-line":`#cfe4d8`,"--bd-star":`#e8e4d8`,"--st-black":`#1a2a22`,"--st-white":`#e8e4d8`,"--ui-accent":`#7ac8a8`,"--bd-radius":`6px`},defs:`
        ${r(t(`wob`),{bf:`.024`,oct:2,seed:511,scale:3.8})}
        ${r(t(`wob2`),{bf:`.045`,oct:2,seed:522,scale:5})}
        ${a(t,{slope:`.17`,seed:93,bf:`.62`})}
        ${o(t,{color:`#e8e4d8`,op:.18,gap:9,r:1.1})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#2a4236"/><stop offset=".5" stop-color="#22362c"/>
          <stop offset="1" stop-color="#1a2a22"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 擦不干净的旧板书残迹：几道模糊的白痕 -->
        <g stroke="#d8d4c8" fill="none" stroke-linecap="round" filter="url(#${t(`wob`)})" opacity=".17">
          <path d="M60 92h180M60 118h240M300 118h96" stroke-width="13"/>
          <path d="M420 470h140M400 496h180M400 522h104" stroke-width="12"/>
          <path d="M70 300h84M40 326h116" stroke-width="11"/>
        </g>
        <!-- 粉笔灰：满版细白点 -->
        <rect width="620" height="620" fill="url(#${t(`specks`)})" opacity=".6"/>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".55"/>
      `,lineStroke:`#cfe4d8`,lineW:1.5,lineOpacity:.62,lineFilter:t(`wob`),starFill:`#e8e4d8`,starR:3.6,starOpacity:.8,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=Math.round(e*19+r*23+a*401),c=a===1?`#1a2a22`:`#e8e4d8`,l=a===1?`#7ac8a8`:`#3a3a34`,u=``,f=n(s),p=f()*Math.PI*2,m=.5+f()*.5,h=t=>{let n=p,i=p+Math.PI*2-m,a=[e+Math.cos(n)*t,r+Math.sin(n)*t],o=[e+Math.cos(i)*t,r+Math.sin(i)*t],s=+(i-n>Math.PI);return`M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${t.toFixed(1)} ${t.toFixed(1)} 0 ${s} 1 ${o[0].toFixed(1)} ${o[1].toFixed(1)}`;};return u+=`<path d="${d(e,r,i,s,{wob:.14})}" fill="${c}" opacity="${a===1?.82:.9}"
              filter="url(#${t(`wob2`)})"/>`,u+=`<path d="${h(i)}" fill="none" stroke="${l}" stroke-width="${(i*.22).toFixed(2)}"
              stroke-linecap="round" opacity=".85" filter="url(#${t(`wob2`)})"/>`,u+=`<path d="${h(i*(.84+f()*.1))}" fill="none" stroke="${l}"
              stroke-width="${(i*.14).toFixed(2)}" stroke-linecap="round" opacity=".5"
              filter="url(#${t(`wob2`)})"/>`,a===1&&(u+=`<path d="M${(e-i*.34).toFixed(1)} ${(r+i*.3).toFixed(1)}
                   l${(i*.68).toFixed(1)} ${(-i*.6).toFixed(1)}"
                fill="none" stroke="${l}" stroke-width="${(i*.16).toFixed(2)}"
                stroke-linecap="round" opacity=".7" filter="url(#${t(`wob2`)})"/>`),o&&(u+=`<path d="${d(e,r,i+5,s+6,{wob:.1})}" fill="none"
                stroke="#f0e8d0" stroke-width="3" opacity=".9" filter="url(#${t(`wob2`)})"/>`),u;},css:``});}{let{P:t,push:n}=e(`naive-whiteboard`);n({name:`手工素人 · 白板记号`,swatch:`#2a6ac8`,pageBg:`#20262c`,vars:{"--bd-bg":`#f4f7f9`,"--bd-line":`#2a6ac8`,"--bd-star":`#e0402a`,"--st-black":`#1e2436`,"--st-white":`#fbfcfd`,"--ui-accent":`#2a6ac8`,"--bd-radius":`5px`},defs:`
        ${r(t(`wob`),{bf:`.012`,oct:2,seed:611,scale:1.9})}
        ${r(t(`wob2`),{bf:`.026`,oct:2,seed:622,scale:2.6})}
        ${a(t,{slope:`.05`,seed:104,bf:`.9`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef3"/>
        </linearGradient>
        <!-- 白板的冷光：从上方打下来的一层浅灰 -->
        <linearGradient id="${t(`sheen`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dfe8f0" stop-opacity=".5"/>
          <stop offset=".4" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <rect width="620" height="620" fill="url(#${t(`sheen`)})"/>
        <!-- 记号笔的粗色带：四边各一道（像白板上随手框的边） -->
        <g fill="none" stroke-linecap="round" filter="url(#${t(`wob`)})" opacity=".9">
          <path d="M22 26h576" stroke="#2a6ac8" stroke-width="9"/>
          <path d="M22 594h576" stroke="#2a6ac8" stroke-width="9"/>
          <path d="M26 22v576" stroke="#e0402a" stroke-width="8"/>
          <path d="M594 22v576" stroke="#e0402a" stroke-width="8"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".3"/>
      `,lineStroke:`#2a6ac8`,lineW:1.9,lineOpacity:.55,lineFilter:t(`wob`),starFill:`#e0402a`,starR:4,starOpacity:.85,stone:({x:e,y:n,r,player:i,isLast:a})=>{let o=Math.round(e*23+n*29+i*457),s=i===1?`#1e2436`:`#fbfcfd`,c=u(s,`#f4f7f9`),l=``;return c&&(l+=`<path d="${d(e,n,r+1.3,o,{wob:.07})}" fill="none" stroke="${c}"
                stroke-width="${(r*.22).toFixed(2)}"/>`),l+=`<path d="${d(e,n,r,o,{wob:.08,n:16})}" fill="${s}"
              stroke="${i===1?`#0e1220`:`#8a94a6`}" stroke-width="${(r*.2).toFixed(2)}"
              filter="url(#${t(`wob2`)})"/>`,l+=`<path d="M${(e-r*.9).toFixed(1)} ${(n+r*.3).toFixed(1)}
                 a${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${(r*1.8).toFixed(1)} 0"
              fill="none" stroke="${i===1?`#3a4460`:`#dde4ec`}"
              stroke-width="${(r*.5).toFixed(2)}" stroke-linecap="round" opacity=".55"
              filter="url(#${t(`wob2`)})"/>`,a&&(l+=`<path d="${d(e,n,r+5,o+4,{wob:.06})}" fill="none"
                stroke="#e0402a" stroke-width="3.4" filter="url(#${t(`wob2`)})"/>`),l;},css:``});}{let{P:t,push:n}=e(`naive-blueprint`);n({name:`手工素人 · 工程草图`,swatch:`#4a8ad0`,pageBg:`#08182e`,vars:{"--bd-bg":`#123057`,"--bd-line":`#cfe0f2`,"--bd-star":`#f0c040`,"--st-black":`#0e2242`,"--st-white":`#eaf2fb`,"--ui-accent":`#4a8ad0`,"--bd-radius":`4px`},defs:`
        ${r(t(`wob`),{bf:`.01`,oct:1,seed:711,scale:1.2})}
        ${r(t(`wob2`),{bf:`.03`,oct:2,seed:722,scale:2})}
        ${a(t,{slope:`.09`,seed:115,bf:`.85`})}
        <clipPath id="${t(`clip`)}"><circle cx="0" cy="0" r="1"/></clipPath>
        <pattern id="${t(`hatch`)}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="#2a5a9a" stroke-width="1.6"/>
        </pattern>
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#173a66"/><stop offset="1" stop-color="#0d2444"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 图框与标题栏：工程图的规矩 -->
        <g fill="none" stroke="#cfe0f2" opacity=".8">
          <rect x="14" y="14" width="592" height="592" stroke-width="2.2"/>
          <rect x="24" y="24" width="572" height="572" stroke-width=".9" opacity=".6"/>
        </g>
        <!-- 标题栏（右下角，手写体示意） -->
        <g stroke="#cfe0f2" fill="none" opacity=".75">
          <rect x="410" y="540" width="186" height="56" stroke-width="1.6"/>
          <path d="M410 568h186M500 540v56" stroke-width="1.1"/>
        </g>
        <g fill="#cfe0f2" opacity=".62" font-size="11" font-family="KaiTi,SimSun,serif">
          <text x="420" y="560">棋枰 · 十五路</text>
          <text x="510" y="560">比例 1:1</text>
          <text x="420" y="586">图号 GP-015</text>
        </g>
        <!-- 手注尺寸：箭头 + 数字（这是"草图"而非"图纸"的关键）
             ⚠ 尺寸线要压在外框(14)与网格(PAD=46)之间，且文字不能压网格线 -->
        <g stroke="#8ab4e8" fill="none" opacity=".62" stroke-width="1.1">
          <path d="M46 596h528"/>
          <path d="M46 590v12M574 590v12M200 591l10 5-10 5M420 591l10 5-10 5"/>
        </g>
        <text x="252" y="586" fill="#8ab4e8" opacity=".7" font-size="10" font-family="KaiTi,serif">14 × 37.7 = 527.7</text>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".4"/>
      `,lineStroke:`#cfe0f2`,lineW:1.05,lineOpacity:.72,lineFilter:t(`wob`),starFill:`#f0c040`,starR:3.2,starOpacity:.9,stone:({x:e,y:n,r,player:i,isLast:a})=>{let o=Math.round(e*31+n*37+i*521),s=i===1?`#0e2242`:`#eaf2fb`,c=``;return c+=`<path d="${d(e,n,r,o,{wob:.05,n:18})}" fill="${s}"
              stroke="#dce8f6" stroke-width="${(r*.16).toFixed(2)}"
              filter="url(#${t(`wob2`)})"/>`,c+=i===2?`<g opacity=".55" clip-path="url(#${t(`clip`)})">
                <rect x="${(e-r).toFixed(1)}" y="${(n-r).toFixed(1)}"
                      width="${(r*2).toFixed(1)}" height="${(r*2).toFixed(1)}" fill="url(#${t(`hatch`)})"/>
              </g>`:`<path d="M${(e-r*.52).toFixed(1)} ${n.toFixed(1)}H${(e+r*.52).toFixed(1)}
                   M${e.toFixed(1)} ${(n-r*.52).toFixed(1)}V${(n+r*.52).toFixed(1)}"
                stroke="#8ab4e8" stroke-width="${(r*.1).toFixed(2)}" opacity=".8"/>`,a&&(c+=`<circle cx="${e.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+5).toFixed(1)}"
                fill="none" stroke="#f0c040" stroke-width="2.4" stroke-dasharray="6 4"/>`),c;},css:``});}{let{P:t,push:i}=e(`naive-napkin`);i({name:`手工素人 · 餐巾涂鸦`,swatch:`#3a4560`,pageBg:`#2c2a26`,vars:{"--bd-bg":`#fbf7ea`,"--bd-line":`#5a6076`,"--bd-star":`#c04030`,"--st-black":`#2a3448`,"--st-white":`#fdfaf0`,"--ui-accent":`#3a4560`,"--bd-radius":`8px`},defs:`
        ${r(t(`wob`),{bf:`.026`,oct:2,seed:811,scale:2.6})}
        ${r(t(`wob2`),{bf:`.05`,oct:2,seed:822,scale:3.4})}
        ${a(t,{slope:`.12`,seed:126,bf:`.55`})}
        ${s(t,{color:`#c8bfa8`,op:.5,gap:7,w:1.2})}
        <!-- 圆珠笔反复涂黑的排线：两个方向交叉，模拟笔尖来回涂 -->
        <pattern id="${t(`ink`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0V4" stroke="#1e2a44" stroke-width="1.9"/>
        </pattern>
        <pattern id="${t(`ink2`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)">
          <path d="M0 0V4" stroke="#2a3448" stroke-width="1.7" opacity=".85"/>
        </pattern>
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#f0e9d6"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 纸巾的压纹横线（凸起，笔走上去会断墨） -->
        <rect width="620" height="620" fill="url(#${t(`rules`)})" opacity=".55"/>
        <!-- 纸巾的褶皱：两三道柔和的斜痕 -->
        <g stroke="#d8cfb6" fill="none" opacity=".5" filter="url(#${t(`wob`)})">
          <path d="M0 150c140 22 300-16 620 18" stroke-width="9"/>
          <path d="M0 400c180-26 340 22 620-14" stroke-width="8"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".46"/>
      `,lineStroke:`#5a6076`,lineW:1.15,lineOpacity:.48,lineFilter:t(`wob`),starFill:`#c04030`,starR:3.2,starOpacity:.8,stone:({x:e,y:r,r:i,player:a,isLast:o})=>{let s=Math.round(e*41+r*43+a*587),c=a===1?`#2a3448`:`#fdfaf0`,l=n(s),u=``;if(a===1){let n=`${t(`sc`)}${Math.round(e)}-${Math.round(r)}`;u+=`<clipPath id="${n}"><path d="${d(e,r,i*.96,s,{wob:.1})}"/></clipPath>`,u+=`<path d="${d(e,r,i*.96,s,{wob:.1})}" fill="${c}" opacity=".92"/>`,u+=`<g clip-path="url(#${n})" opacity=".95">
                <rect x="${(e-i).toFixed(1)}" y="${(r-i).toFixed(1)}"
                      width="${(i*2).toFixed(1)}" height="${(i*2).toFixed(1)}" fill="url(#${t(`ink`)})"/>
                <rect x="${(e-i).toFixed(1)}" y="${(r-i).toFixed(1)}"
                      width="${(i*2).toFixed(1)}" height="${(i*2).toFixed(1)}" fill="url(#${t(`ink2`)})"/>
              </g>`;}else u+=`<path d="${d(e,r,i*.96,s,{wob:.12})}" fill="${c}" opacity=".95"/>`;let f=2+Math.floor(l()*2);for(let n=0;n<f;n+=1){let n=i*(.9+l()*.16),o=l()*Math.PI*2,s=1.5+l()*1.4,c=[e+Math.cos(o)*n,r+Math.sin(o)*n],d=[e+Math.cos(o+s)*n,r+Math.sin(o+s)*n],f=+(s>Math.PI);u+=`<path d="M${c[0].toFixed(1)} ${c[1].toFixed(1)} A${n.toFixed(1)} ${n.toFixed(1)} 0 ${f} 1 ${d[0].toFixed(1)} ${d[1].toFixed(1)}"
                fill="none" stroke="${a===1?`#243050`:`#3a4560`}"
                stroke-width="${(i*(.09+l()*.06)).toFixed(2)}" stroke-linecap="round"
                opacity="${(.7+l()*.3).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`;}if(l()>.45){let t=l()*Math.PI*2;u+=`<circle cx="${(e+Math.cos(t)*i*.7).toFixed(1)}" cy="${(r+Math.sin(t)*i*.7).toFixed(1)}"
                r="${(i*(.07+l()*.07)).toFixed(2)}" fill="#243050" opacity=".8"/>`;}return o&&(u+=`<path d="${d(e,r,i+5,s+3,{wob:.1})}" fill="none"
                stroke="#c04030" stroke-width="2.2" filter="url(#${t(`wob2`)})"/>`),u;},css:``});}{let{P:t,push:i}=e(`naive-outsider`),o=[`#d84a2a`,`#2a6ad8`,`#e8b420`,`#3aa04a`,`#8a3ad8`,`#d82a7a`];i({name:`手工素人 · 素人狂涂`,swatch:`#d84a2a`,pageBg:`#26241e`,vars:{"--bd-bg":`#f4ead0`,"--bd-line":`#1a1a2e`,"--bd-star":`#d84a2a`,"--st-black":`#1a1a3a`,"--st-white":`#f8f0c8`,"--ui-accent":`#2a6ad8`,"--bd-radius":`10px`},defs:`
        ${r(t(`wob`),{bf:`.024`,oct:2,seed:911,scale:4.6})}
        ${r(t(`wob2`),{bf:`.042`,oct:2,seed:922,scale:5.4})}
        ${a(t,{slope:`.13`,seed:137,bf:`.7`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8f0da"/><stop offset="1" stop-color="#eadfc0"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 素人的"满格"：四边被色块塞满，一点白都不留 -->
        <g opacity=".92" filter="url(#${t(`wob`)})">
          <rect x="0" y="0" width="42" height="620" fill="#d84a2a"/>
          <rect x="578" y="0" width="42" height="620" fill="#2a6ad8"/>
          <rect x="42" y="0" width="536" height="42" fill="#e8b420"/>
          <rect x="42" y="578" width="536" height="42" fill="#3aa04a"/>
          <!-- 角上再叠几个方块（素人不懂留白） -->
          <rect x="42" y="42" width="34" height="34" fill="#8a3ad8"/>
          <rect x="544" y="42" width="34" height="34" fill="#d82a7a"/>
          <rect x="42" y="544" width="34" height="34" fill="#d82a7a"/>
          <rect x="544" y="544" width="34" height="34" fill="#8a3ad8"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".44"/>
      `,lineStroke:`#1a1a2e`,lineW:3.4,lineOpacity:.95,lineFilter:t(`wob`),starFill:`#d84a2a`,starR:7,stone:({x:e,y:r,r:i,player:a,isLast:s})=>{let c=Math.round(e*47+r*53+a*641),l=n(c),u=o[Math.floor(l()*o.length)],f=a===1?`#1a1a3a`:`#f8f0c8`,p=a===1?u:o[Math.floor(l()*o.length)],m=`<path d="${d(e,r,i,c,{wob:.22,n:10})}" fill="${f}"
                stroke="#0e0e1c" stroke-width="${(i*.26).toFixed(2)}"
                stroke-linejoin="round" filter="url(#${t(`wob2`)})"/>`;for(let t=1;t<=3;t+=1){let n=i*(.72-t*.18);if(n<=0)break;m+=`<circle cx="${e.toFixed(1)}" cy="${r.toFixed(1)}" r="${n.toFixed(2)}"
                fill="none" stroke="${p}" stroke-width="${(i*.1).toFixed(2)}"
                opacity="${(.9-t*.15).toFixed(2)}"/>`;}for(let t=0;t<5;t+=1){let t=l()*Math.PI*2,n=i*l()*.62;m+=`<circle cx="${(e+Math.cos(t)*n).toFixed(1)}" cy="${(r+Math.sin(t)*n).toFixed(1)}"
                r="${(i*(.07+l()*.07)).toFixed(2)}"
                fill="${o[Math.floor(l()*o.length)]}" opacity=".9"/>`;}return s&&(m+=`<path d="${d(e,r,i+5,c+8,{wob:.14})}" fill="none"
                stroke="#e8b420" stroke-width="3.4" filter="url(#${t(`wob2`)})"/>`),m;},css:``});}{let{P:t,push:n}=e(`naive-papercut`),o=`#c4141c`,s=`#8e0f16`,c=`#fdf7ea`,l=`#ffffff`,u=e=>46+e*37.714285714285715,f=(e,t)=>{let n=``;for(let e=0;e<15;e+=1){let t=u(e);n+=`M46 ${t}H574M${t} 46V574`;}return`<path d="${n}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="square"/>`;},p=(e,t,n,r,i)=>{let a=Math.PI*2/r;-a/2,a/2;let o=(n,r)=>[(e+Math.cos(n)*r).toFixed(1),(t+Math.sin(n)*r).toFixed(1)],s=``;for(let e=0;e<5;e+=1){let t=n*(.3+e/5*.52),r=n*(.3+(e+.62)/5*.52),i=a*.16,[c,l]=o(-i,t),[u,d]=o(0,r),[f,p]=o(i,t);s+=`M${c} ${l}L${u} ${d}L${f} ${p}Z`;}let l=n*.86,u=n*.1,d=`M${o(-a*.3,l)[0]} ${o(-a*.3,l)[1]}
        A${l} ${l} 0 0 1 ${o(a*.3,l)[0]} ${o(a*.3,l)[1]}
        A${l-u} ${l-u} 0 0 0 ${o(-a*.3+u/l,l-u)[0]} ${o(-a*.3+u/l,l-u)[1]} Z`,[f,p]=o(0,n*.62),m=`<path d="${s}" fill="${i}"/>
        <path d="${d}" fill="${i}"/>
        <circle cx="${f}" cy="${p}" r="${(n*.055).toFixed(1)}" fill="${i}"/>
        <circle cx="${f}" cy="${p}" r="${(n*.024).toFixed(1)}" fill="${c}"/>`,h=``;for(let n=0;n<r;n+=1)h+=`<g transform="rotate(${(n*360/r).toFixed(1)} ${e} ${t})">${m}</g>`;return h+=`<circle cx="${e}" cy="${t}" r="${(n*.2).toFixed(1)}" fill="none" stroke="${i}" stroke-width="${(n*.07).toFixed(1)}"/>`,h+=`<circle cx="${e}" cy="${t}" r="${(n*.075).toFixed(1)}" fill="${i}"/>`,h+=`<circle cx="${e}" cy="${t}" r="${n.toFixed(1)}" fill="none" stroke="${i}" stroke-width="${(n*.05).toFixed(1)}"/>`,h;},m=(e,t,n,r)=>{let i=Math.PI/4,a=(n,r)=>[(e+Math.cos(n)*r).toFixed(1),(t+Math.sin(n)*r).toFixed(1)],s=``;for(let e=0;e<4;e+=1){let t=r+e*i,[o,l]=a(t,n*.72);s+=`<ellipse cx="${o}" cy="${l}" rx="${(n*.3).toFixed(1)}" ry="${(n*.15).toFixed(1)}"
                transform="rotate(${(t*180/Math.PI).toFixed(0)} ${o} ${l})"/>`;let[u,d]=a(t+i/2,n*.42);s+=`<circle cx="${u}" cy="${d}" r="${(n*.09).toFixed(1)}" fill="${c}"/>`;}return s+=`<circle cx="${e}" cy="${t}" r="${(n*.16).toFixed(1)}"/>`,s+=`<circle cx="${e}" cy="${t}" r="${(n*.28).toFixed(1)}" fill="none" stroke="${o}" stroke-width="${(n*.05).toFixed(1)}"/>`,s;};n({name:`手工素人 · 窗花剪纸`,swatch:o,pageBg:`#2a1414`,vars:{"--bd-bg":`#b49b74`,"--bd-line":o,"--bd-star":o,"--st-black":s,"--st-white":l,"--ui-accent":o,"--bd-radius":`8px`},defs:`
        ${r(t(`wob`),{bf:`.013`,oct:2,seed:1011,scale:2})}
        ${r(t(`wob2`),{bf:`.026`,oct:2,seed:1022,scale:2.6})}
        ${a(t,{slope:`.08`,seed:148,bf:`.78`})}
        <!-- 窗纸底色：用**陈年窗纸的赭黄**，不是亮米白。
             两个理由：① 白子贴米白底上实测只有 1.87，看不见；
             ② 红纸筋压在赭黄上，明度差才拉得开（红 relLum≈.11 vs 底≈.45 → 3.3:1）。 -->
        <radialGradient id="${t(`lit`)}" cx="42%" cy="36%" r="82%">
          <stop offset="0" stop-color="#c9b189"/><stop offset=".6" stop-color="#b1966f"/>
          <stop offset="1" stop-color="#8b7454"/>
        </radialGradient>
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#c2a97f"/><stop offset="1" stop-color="#98805c"/>
        </linearGradient>
      `,boardFill:`url(#${t(`lit`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`lit`)})"/>
        <!-- 切口阴影：格线（纸筋）边缘压一道淡影，显出纸的厚度 -->
        <g opacity=".17" filter="url(#${t(`wob`)})">${f(`#7a2a1e`,6.6)}</g>
        <!-- 折叠团花：棋盘正中一枚 8 折大团花。
             ⚠ 结构拆成「外层 class + 内层 filter」两层，**动画只挂外层**
               （同 dh-feitian 的团花）：直接给挂着 feTurbulence 的组做 transform，
               等于每帧重跑那张噪声图。滤镜挪进内层后内层 bbox 与原来逐字相同，
               滤镜区/渲染结果都不变 —— 只是外面多了一个能搬动的壳。 -->
        <g class="${t(`rosette`)}">
          <g filter="url(#${t(`wob`)})">${p(310,310,118,8,o)}</g>
        </g>
        <!-- 四角角花（对折剪）：同样「外层摆 / 内层滤镜」，理由见团花那段 -->
        <g class="${t(`corner`)}">
          <g fill="${o}" filter="url(#${t(`wob`)})">
            ${m(74,74,40,-Math.PI/4)}
            ${m(546,74,40,-Math.PI/4)}
            ${m(74,546,40,-Math.PI/4)}
            ${m(546,546,40,-Math.PI/4)}
          </g>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".34"/>
      `,lineStroke:o,lineW:4.4,lineOpacity:.92,lineFilter:t(`wob`),starFill:o,starR:5.6,stone:({x:e,y:n,r,player:i,isLast:a})=>{let u=Math.round(e*59+n*61+i*709),f=i===1?s:l,p=i===1?c:o,m=`<ellipse cx="${(e+r*.1).toFixed(1)}" cy="${(n+r*.14).toFixed(1)}"
                  rx="${(r*.98).toFixed(2)}" ry="${(r*.94).toFixed(2)}" fill="#3a1a10" opacity=".26"/>`;m+=`<path d="${d(e,n,r,u,{wob:.1,n:16})}" fill="${f}"
                stroke="${i===1?`#5e0a10`:o}"
                stroke-width="${(r*(i===1?.09:.16)).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`;let h=``;for(let t=0;t<6;t+=1){let i=t/6*Math.PI*2,a=e+Math.cos(i)*r*.62,o=n+Math.sin(i)*r*.62;h+=`<ellipse cx="${a.toFixed(1)}" cy="${o.toFixed(1)}" rx="${(r*.11).toFixed(2)}" ry="${(r*.055).toFixed(2)}"
                transform="rotate(${(i*180/Math.PI).toFixed(0)} ${a.toFixed(1)} ${o.toFixed(1)})"/>`;}return h+=`<circle cx="${e.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.09).toFixed(2)}"/>`,m+=`<g fill="${p}">${h}</g>`,m+=`<circle cx="${e.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.06).toFixed(2)}" fill="${f}"/>`,a&&(m+=`<path d="${d(e,n,r+5,u+4,{wob:.08,n:16})}" fill="none"
                stroke="#e8b23a" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),m;},css:``,boardMotions:[{id:`bmo-naive-papercut`,name:`窗花被风吹 · 团花缓转`,desc:`中心团花极缓自转并透光呼吸，四角剪纸反向微摆`,css:e=>`
          /* 团花是 8 折旋转对称、圆心正好落在盘心 (310,310)，所以 fill-box 的
             中心就是盘心，绕它转不会把整层甩出去。周期给到 120s —— 用户要的是
             "缓慢旋转"，不是"在转圈"。
             呼吸只在基线之下走（.86→1）：组 opacity 会**乘**在每片红纸上，
             给到 1 以上并不会更亮，只会被截断；掉到 .86 时那些 PAPER 镂孔
             透出底下的暖窗光 —— 正是剪纸"透光"该有的样子。 */
          @keyframes ${e}-spin{ from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
          @keyframes ${e}-light{ 0%,100%{opacity:.86} 50%{opacity:1} }
          #board .${t(`rosette`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-spin 120s linear infinite, ${e}-light 14s ease-in-out infinite;
          }
          /* 四角角花绕盘心**反向**摆（起点先给负角，与团花的转向相反）。
             这层四枚角花共用一个组，只能整层绕中心摆 ±3°（周期 22s）——
             角花离盘心 ~334px，3° 对应十几 px 的**弧**，不是平移，
             所以不吃"位移 ≤8px"那条：真窗花被风推就是整片纸绕着固定点晃，
             不是花瓣自己原地转。
             ⚠ 这里用 view-box 而不是 fill-box 定中心：cornerFlower 的四瓣只
               铺 -45°..90°（不是中心对称），整层 fill-box 中心实测比盘心偏
               15.8/4.1px，绕它摆会让对角的两枚一前一后歪掉。view-box 的
               center 就是 viewBox 的 (310,310) = 盘心，摆起来四角对称。 */
          @keyframes ${e}-breeze{ 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
          #board .${t(`corner`)}{
            transform-box: view-box; transform-origin: center;
            animation: ${e}-breeze 22s ease-in-out infinite;
          }
          ${i(`#board .${t(`rosette`)},#board .${t(`corner`)}`)}
        `}]});}{let{P:t,push:i}=e(`naive-tornpaper`),o=(e,t,r,i,{wob:a=.14,n:o=18,fuzz:s=.1}={})=>{let c=n(i),l=[];for(let n=0;n<o;n+=1){let i=n/o*Math.PI*2,u=r*(1-a/2+c()*(a+s));l.push([e+Math.cos(i)*u,t+Math.sin(i)*u]);}let u=`M${l[0][0].toFixed(1)} ${l[0][1].toFixed(1)}`;for(let e=1;e<o;e+=1)u+=`L${l[e][0].toFixed(1)} ${l[e][1].toFixed(1)}`;return`${u}Z`;};i({name:`手工素人 · 撕纸拼贴`,swatch:`#c8a020`,pageBg:`#2a2620`,vars:{"--bd-bg":`#c9a878`,"--bd-line":`#5a4a34`,"--bd-star":`#a8452a`,"--st-black":`#3a3428`,"--st-white":`#faf4e2`,"--ui-accent":`#a8452a`,"--bd-radius":`10px`},defs:`
        ${r(t(`wob`),{bf:`.02`,oct:2,seed:1111,scale:3})}
        ${r(t(`wob2`),{bf:`.05`,oct:2,seed:1122,scale:2.4})}
        ${a(t,{slope:`.13`,seed:159,bf:`.68`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#d8bb8c"/><stop offset="1" stop-color="#b89868"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 底纸：几张撕下来的色纸，边缘都带白绒 -->
        <g filter="url(#${t(`wob`)})">
          <path d="M18 30l70-14 78 10 24 66-40 52-96 6-44-58Z" fill="#c8503a" opacity=".85"/>
          <path d="M462 24l84-8 62 34-16 78-72 22-60-52Z" fill="#3a6a9a" opacity=".82"/>
          <path d="M26 470l92-16 54 44-22 78-88 16-52-56Z" fill="#c8a020" opacity=".85"/>
          <path d="M470 452l88-12 56 40-14 82-84 20-58-54Z" fill="#3a7a5a" opacity=".82"/>
        </g>
        <!-- 撕口的白绒边（描在色纸外缘） -->
        <g fill="none" stroke="#fffaf0" stroke-width="3" opacity=".55" filter="url(#${t(`wob`)})">
          <path d="M18 30l70-14 78 10 24 66"/>
          <path d="M462 24l84-8 62 34"/>
          <path d="M26 470l92-16 54 44"/>
          <path d="M470 452l88-12 56 40"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".46"/>
      `,lineStroke:`#5a5040`,lineW:1.6,lineOpacity:.5,lineFilter:t(`wob`),starFill:`#c8503a`,starR:4.6,starOpacity:.9,stone:({x:e,y:n,r,player:i,isLast:a})=>{let s=Math.round(e*67+n*71+i*773),c=i===1?`#3a3428`:`#faf4e2`,l=i===1?`#8a7a5a`:`#ffffff`,u=``;return u+=`<path d="${o(e,n,r+1.8,s,{wob:.16,fuzz:.16})}" fill="${l}"
              opacity=".9" filter="url(#${t(`wob2`)})"/>`,u+=`<path d="${o(e,n,r,s,{wob:.15,fuzz:.1})}" fill="${c}"
              stroke="${i===1?`#221e16`:`#d8cfb4`}"
              stroke-width="${(r*.1).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`,u+=`<path d="M${(e-r*.5).toFixed(1)} ${(n-r*.2).toFixed(1)}
                 l${(r*.9).toFixed(1)} ${(r*.06).toFixed(1)}"
              fill="none" stroke="${i===1?`#6a5a3a`:`#c8503a`}"
              stroke-width="${(r*.18).toFixed(2)}" stroke-linecap="round" opacity=".6"
              filter="url(#${t(`wob2`)})"/>`,a&&(u+=`<path d="${o(e,n,r+5.5,s+6,{wob:.12})}" fill="none"
                stroke="#c8a020" stroke-width="2.8" filter="url(#${t(`wob2`)})"/>`),u;},css:``});}{let{P:t,push:i}=e(`naive-felt`),o=(e,r,i,a,o,{n:s=20,len:c=1.16}={})=>{let l=n(a),u=``;for(let t=0;t<s;t+=1){let n=t/s*Math.PI*2+l()*.22,a=i*(1.02+l()*.06),o=i*(c+l()*.16),d=(l()-.5)*.3;u+=`M${(e+Math.cos(n)*a).toFixed(1)} ${(r+Math.sin(n)*a).toFixed(1)}Q${(e+Math.cos(n+d)*(a+o)/2).toFixed(1)} ${(r+Math.sin(n+d)*(a+o)/2).toFixed(1)} ${(e+Math.cos(n+d*1.6)*o).toFixed(1)} ${(r+Math.sin(n+d*1.6)*o).toFixed(1)}`;}return`<path d="${u}" fill="none" stroke="${o}" stroke-width="${(i*.075).toFixed(2)}"
                stroke-linecap="round" opacity=".5" filter="url(#${t(`wob2`)})"/>`;},s=(e,t,n,r,{a0:i=200,a1:a=340,n:o=9,off:s=.62}={})=>{let c=``;for(let l=0;l<o;l+=1){let u=(i+(a-i)*(l/(o-1)))*Math.PI/180,d=e+Math.cos(u)*n*s,f=t+Math.sin(u)*n*s,p=Math.cos(u+Math.PI/2)*n*.13,m=Math.sin(u+Math.PI/2)*n*.13;c+=`<path d="M${(d-p).toFixed(1)} ${(f-m).toFixed(1)} L${(d+p).toFixed(1)} ${(f+m).toFixed(1)}"
                fill="none" stroke="${r}" stroke-width="${(n*.09).toFixed(2)}"
                stroke-linecap="round" opacity=".72"/>`;}return c;};i({name:`手工素人 · 羊毛毡缝`,swatch:`#c8a878`,pageBg:`#231f1a`,vars:{"--bd-bg":`#c8b89a`,"--bd-line":`#5a4a38`,"--bd-star":`#8a5a3a`,"--st-black":`#3c3630`,"--st-white":`#f2e6cc`,"--ui-accent":`#8a6a44`,"--bd-radius":`16px`},defs:`
        ${r(t(`wob`),{bf:`.018`,oct:3,seed:933,scale:3.4})}
        ${r(t(`wob2`),{bf:`.036`,oct:2,seed:944,scale:5})}
        ${a(t,{slope:`.16`,seed:151,bf:`.55`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d4c4a6"/><stop offset="1" stop-color="#bcac8e"/>
        </linearGradient>
        <radialGradient id="${t(`vign`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".52" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#4a3c28" stop-opacity=".3"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 毡面：粗纤维噪点（比纸纹粗，因为毡是压出来的不是浆出来的） -->
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".85"/>
        <!-- 四角贴两片毡布补丁 + 缝线（手工感来自"补过"） -->
        <g filter="url(#${t(`wob`)})" opacity=".9">
          <path d="M0 0h96c8 22 4 44-10 60L0 74Z" fill="#a8886a"/>
          <path d="M620 620h-88c-6-20-2-40 12-54l76 8Z" fill="#8a9a7a"/>
        </g>
        <g stroke="#f4ead6" stroke-width="3.2" stroke-linecap="round" opacity=".62"
           filter="url(#${t(`wob`)})" fill="none">
          <path d="M16 22l14 10M34 18l12 12M52 16l10 14"/>
          <path d="M604 598l-14-10M586 602l-12-12M568 604l-10-14"/>
        </g>
        <rect width="620" height="620" fill="url(#${t(`vign`)})"/>
      `,lineStroke:`#5a4a38`,lineW:1.5,lineOpacity:.62,lineFilter:t(`wob`),starFill:`#8a5a3a`,starR:5,starOpacity:.85,stone:({x:e,y:n,r,player:i,isLast:a})=>{let c=Math.round(e*83+n*89+i*811),l=i===1?`#3c3630`:`#f2e6cc`,u=i===1?`#6a6055`:`#fffaf0`,f=i===1?`#c8b48a`:`#8a6a44`,p=``;return p+=o(e,n,r,c,u,{n:20,len:1.14}),p+=`<path d="${d(e,n,r,c,{wob:.12})}" fill="${l}"
              filter="url(#${t(`wob2`)})"/>`,p+=s(e,n,r,f,{a0:196,a1:344,n:9}),a&&(p+=`<path d="${d(e,n,r+4.5,c+9,{wob:.1})}" fill="none"
                stroke="${f}" stroke-width="2.4" filter="url(#${t(`wob2`)})"/>`),p;},css:``});}})(),nt=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,nt.push(t);}}),t=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},n=(e,{slope:t=`.07`,seed:n=5,bf:r=`.8`,key:i=`grain`}={})=>`
    <filter id="${e(i)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="2" seed="${n}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,r=(e,{std:t=2.6,key:n=`soft`}={})=>`
    <filter id="${e(n)}" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="${t}"/>
    </filter>`,i=(e,n,r,i,{wob:a=.06,n:o=16}={})=>{let s=t(i),c=[];for(let t=0;t<o;t+=1){let i=t/o*Math.PI*2,l=r*(1-a/2+s()*a);c.push([e+Math.cos(i)*l,n+Math.sin(i)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},a=(e,n,r,i,{jag:a=.18,cell:o=3}={})=>{let s=t(i),c=[],l=r*1.02,u=Math.max(2,Math.round(r*2/o));for(let t=0;t<=u;t+=1){let r=t/u;c.push([e-l+r*l*2,n-l+(s()<a?-o*s():0)]);}for(let t=0;t<=u;t+=1){let r=t/u;c.push([e+l+(s()<a?o*s():0),n-l+r*l*2]);}for(let t=u;t>=0;--t){let r=t/u;c.push([e-l+r*l*2,n+l+(s()<a?o*s():0)]);}for(let t=u;t>=0;--t){let r=t/u;c.push([e-l+(s()<a?-o*s():0),n-l+r*l*2]);}return`M${c.map(e=>`${e[0].toFixed(0)} ${e[1].toFixed(0)}`).join(`L`)}Z`;},o=(e,t,n,{flat:r=.58}={})=>{let i=n*1.06,a=n*1.06*r;return`M${e.toFixed(1)} ${(t-a).toFixed(1)}L${(e+i).toFixed(1)} ${t.toFixed(1)}L${e.toFixed(1)} ${(t+a).toFixed(1)}L${(e-i).toFixed(1)} ${t.toFixed(1)}Z`;},s=(e,t,{fg:n=`#0d0d0d`,bg:r=`#e8e4d8`,density:i=.5,cell:a=4}={})=>{let o=``,s=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],c=i*16;for(let e=0;e<a;e+=1)for(let t=0;t<a;t+=1)s[e%4][t%4]<c&&(o+=`M${t} ${e}h1v1h-1Z`);return`<pattern id="${e(t)}" width="${a}" height="${a}" patternUnits="userSpaceOnUse">
      <rect width="${a}" height="${a}" fill="${r}"/>
      <path d="${o}" fill="${n}"/>
    </pattern>`;},c=e=>{let t=e.replace(`#`,``),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4));return .2126*n[0]+.7152*n[1]+.0722*n[2];},l=(e,t)=>Math.abs(c(e)-c(t))*100,u=(e,t,{tol:n=22}={})=>l(e,t)>=n?null:c(e)>c(t)?`rgba(24,18,12,.72)`:`rgba(255,246,224,.66)`,d=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,f=[{key:`day`,label:`暖日`,dark:!1},{key:`rain`,label:`冷雨`,dark:!1},{key:`night`,label:`深宵`,dark:!0},{key:`snow`,label:`霜雪`,dark:!1},{key:`ember`,label:`炉火`,dark:!0},{key:`moss`,label:`苔原`,dark:!1},{key:`ink`,label:`墨砚`,dark:!0},{key:`dusk`,label:`暮霞`,dark:!0},{key:`sea`,label:`深海`,dark:!0},{key:`sand`,label:`漂沙`,dark:!1}],p=[{key:`journey`,build:(e,t,a,o)=>{let s=t=>`${e}-${t}`;t({name:`沙旅极简 · ${a.label}`,swatch:o.swatch,pageBg:o.pageBg,vars:{"--bd-bg":o.bd2,"--bd-line":o.ln,"--bd-star":o.star,"--st-black":o.sB,"--st-white":o.sW,"--ui-accent":o.accent,"--bd-radius":`20px`},defs:`
        ${r(s,{std:2.6})}
        ${n(s,{slope:`.09`,seed:11,bf:`.7`})}
        <linearGradient id="${s(`base`)}" x1="0" y1="1" x2=".2" y2="0">
          <stop offset="0" stop-color="${o.bd1}"/><stop offset=".45" stop-color="${o.bd2}"/>
          <stop offset="1" stop-color="${o.bd3}"/>
        </linearGradient>
        <radialGradient id="${s(`sun`)}" cx="72%" cy="24%" r="56%">
          <stop offset="0" stop-color="${o.sun}" stop-opacity=".65"/>
          <stop offset="1" stop-color="${o.sun}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${s(`vig`)}" cx="50%" cy="52%" r="76%">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${o.vig}" stop-opacity=".34"/>
        </radialGradient>
      `,boardFill:`url(#${s(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${s(`base`)})"/>
        <g fill="none" stroke="${o.dune}" stroke-width="26" opacity=".28" filter="url(#${s(`soft`)})">
          <path d="M-20 520q180-70 340-30t300-40"/>
          <path d="M-20 570q220-50 380-14t280-30"/>
        </g>
        <rect width="620" height="620" fill="url(#${s(`sun`)})"/>
        <rect width="620" height="620" filter="url(#${s(`grain`)})" opacity=".4"/>
        <rect width="620" height="620" fill="url(#${s(`vig`)})"/>
      `,lineStroke:o.ln,lineW:1.4,lineOpacity:.22,lineFilter:s(`soft`),starFill:o.star,starR:3.4,starOpacity:.55,stone:({x:e,y:t,r:n,player:r,isLast:a})=>{let c=Math.round(e*13+t*7+r*211),l=r===1?o.sB:o.sW,d=u(l,o.bd2,{tol:26}),f=``;return d&&(f+=`<path d="${i(e,t,n+1.4,c,{wob:.09})}" fill="none"
                stroke="${r===1?o.rimB:o.rimW}"
                stroke-width="${(n*.3).toFixed(2)}" filter="url(#${s(`soft`)})"/>`),f+=`<path d="${i(e,t,n,c,{wob:.09})}" fill="${l}"
              filter="url(#${s(`soft`)})"/>`,f+=`<ellipse cx="${(e-n*.3).toFixed(1)}" cy="${(t-n*.34).toFixed(1)}"
              rx="${(n*.5).toFixed(1)}" ry="${(n*.36).toFixed(1)}"
              fill="${r===1?o.sBh:o.sWh}" opacity=".5"
              filter="url(#${s(`soft`)})"/>`,a&&(f+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+3.5).toFixed(1)}"
                fill="none" stroke="${o.ring}" stroke-width="2.2" opacity=".8"
                filter="url(#${s(`soft`)})"/>`),f;},css:``});},pal:{day:{bd1:`#c98f52`,bd2:`#e8bd82`,bd3:`#f2d8a8`,ln:`#b8854a`,star:`#a8703a`,sB:`#8a5a3c`,sW:`#f0d8a8`,sBh:`#c98a4a`,sWh:`#fffbf0`,sun:`#ffd98a`,vig:`#5a3418`,dune:`#b87c42`,rimB:`rgba(60,30,10,.6)`,rimW:`rgba(90,50,20,.72)`,swatch:`#d9a05b`,pageBg:`#241a12`,accent:`#c98a4a`},rain:{bd1:`#8fa0a8`,bd2:`#b8c6cc`,bd3:`#d4dee2`,ln:`#7a8c94`,star:`#5f7178`,sB:`#46565e`,sW:`#e8f0f4`,sBh:`#6f8794`,sWh:`#ffffff`,sun:`#cfe4ee`,vig:`#3a4a54`,dune:`#8ea2ab`,rimB:`rgba(24,36,44,.6)`,rimW:`rgba(40,60,72,.7)`,swatch:`#a8bcc6`,pageBg:`#1c262c`,accent:`#7fa0b0`},night:{bd1:`#1e2a48`,bd2:`#2c3a5e`,bd3:`#3e4e78`,ln:`#5a6f9a`,star:`#8fa8d0`,sB:`#131a30`,sW:`#d8e2f4`,sBh:`#41598c`,sWh:`#ffffff`,sun:`#7f9fd8`,vig:`#0a0e1c`,dune:`#2a3a60`,rimB:`rgba(160,190,240,.5)`,rimW:`rgba(10,16,32,.7)`,swatch:`#4a5f92`,pageBg:`#0c1020`,accent:`#6f8cc8`},snow:{bd1:`#b8c8d8`,bd2:`#d8e4ee`,bd3:`#eef4f8`,ln:`#8fa2b4`,star:`#6f8496`,sB:`#3a4a5c`,sW:`#fbfdff`,sBh:`#6f8ba4`,sWh:`#ffffff`,sun:`#ffffff`,vig:`#5a6c7e`,dune:`#a8bcc8`,rimB:`rgba(30,44,58,.6)`,rimW:`rgba(60,80,96,.55)`,swatch:`#cfe0ec`,pageBg:`#28323c`,accent:`#8fb0c4`},ember:{bd1:`#4a2418`,bd2:`#6e3a20`,bd3:`#8e5030`,ln:`#a86a44`,star:`#d89050`,sB:`#1c0e08`,sW:`#f4d8b0`,sBh:`#8a4020`,sWh:`#fff4e0`,sun:`#ffb060`,vig:`#200c04`,dune:`#7a4020`,rimB:`rgba(255,180,120,.5)`,rimW:`rgba(40,16,6,.7)`,swatch:`#c96a30`,pageBg:`#1a0c06`,accent:`#d88040`},moss:{bd1:`#5a6a44`,bd2:`#7e8e5e`,bd3:`#9caa7c`,ln:`#5f6f48`,star:`#4a5a34`,sB:`#2a3420`,sW:`#e4ecd0`,sBh:`#5a7040`,sWh:`#f8fce8`,sun:`#d8e0a0`,vig:`#2a3418`,dune:`#6f8050`,rimB:`rgba(190,210,150,.5)`,rimW:`rgba(28,36,16,.7)`,swatch:`#8a9e64`,pageBg:`#1c2414`,accent:`#7a9048`},ink:{bd1:`#4a4a4c`,bd2:`#6a6a6c`,bd3:`#8c8c8e`,ln:`#565658`,star:`#3e3e40`,sB:`#141416`,sW:`#ececee`,sBh:`#5a5a5e`,sWh:`#ffffff`,sun:`#b0b0b4`,vig:`#18181a`,dune:`#5a5a5e`,rimB:`rgba(200,200,206,.5)`,rimW:`rgba(16,16,18,.72)`,swatch:`#8a8a8e`,pageBg:`#1a1a1c`,accent:`#9a9a9e`},dusk:{bd1:`#5a3a5c`,bd2:`#8a5a78`,bd3:`#c08a94`,ln:`#8a5a72`,star:`#6e4260`,sB:`#2a1830`,sW:`#f8e0e8`,sBh:`#8a4a70`,sWh:`#fff8fc`,sun:`#ffb8a0`,vig:`#2a1230`,dune:`#9a5a70`,rimB:`rgba(255,190,210,.5)`,rimW:`rgba(36,16,40,.7)`,swatch:`#c07a92`,pageBg:`#241228`,accent:`#b06a8a`},sea:{bd1:`#0e2e26`,bd2:`#14453a`,bd3:`#1e5c4a`,ln:`#2f7a62`,star:`#4fa88c`,sB:`#061a16`,sW:`#d0f4e8`,sBh:`#1a5044`,sWh:`#f0fff8`,sun:`#5fd0a8`,vig:`#03130f`,dune:`#145044`,rimB:`rgba(120,220,190,.5)`,rimW:`rgba(4,18,14,.72)`,swatch:`#1e6a56`,pageBg:`#04120e`,accent:`#2f8a6e`},sand:{bd1:`#ece0c4`,bd2:`#f6efdc`,bd3:`#fdf8ec`,ln:`#b8a888`,star:`#a09070`,sB:`#6a5844`,sW:`#fffaf0`,sBh:`#a89070`,sWh:`#ffffff`,sun:`#fff4d0`,vig:`#8a7a5e`,dune:`#dccdb0`,rimB:`rgba(80,64,44,.55)`,rimW:`rgba(120,104,80,.5)`,swatch:`#e8dcc0`,pageBg:`#3a3226`,accent:`#c0a878`}}},{key:`ori`,build:(e,t,n,a)=>{let o=t=>`${e}-${t}`;t({name:`幽光林线 · ${n.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.sB,"--st-white":a.sW,"--ui-accent":a.accent,"--bd-radius":`18px`},defs:`
        ${r(o,{std:3.2})}
        <filter id="${o(`soft2`)}" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7"/></filter>
        <filter id="${o(`wob2`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="2" seed="29" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <linearGradient id="${o(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${a.bd1}"/><stop offset=".55" stop-color="${a.bd2}"/>
          <stop offset="1" stop-color="${a.bd3}"/>
        </linearGradient>
        <radialGradient id="${o(`pool`)}" cx="30%" cy="26%" r="60%">
          <stop offset="0" stop-color="${a.gW}" stop-opacity=".34"/>
          <stop offset="1" stop-color="${a.gW}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${o(`vig`)}" cx="50%" cy="48%" r="74%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".72"/>
        </radialGradient>
      `,boardFill:`url(#${o(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${o(`base`)})"/>
        <rect width="620" height="620" fill="url(#${o(`pool`)})"/>
        <g fill="none" stroke="${a.vine}" stroke-width="2.4" opacity=".4" filter="url(#${o(`soft`)})">
          <path d="M30 40q60 120 20 240t40 280"/>
          <path d="M590 60q-70 130-24 250t-46 270"/>
          <path d="M120 600q40-90 130-120t150-140"/>
        </g>
        <rect width="620" height="620" fill="url(#${o(`vig`)})"/>
      `,lineStroke:a.ln,lineW:1.5,lineOpacity:.5,lineFilter:o(`soft`),starFill:a.star,starR:3.2,starOpacity:.9,stone:({x:e,y:t,r:n,player:r,isLast:s})=>{let c=Math.round(e*17+t*11+r*337),l=r===1?a.sB:a.sW,u=r===1?a.gB:a.gW,d=``;return d+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n*1.5).toFixed(1)}"
              fill="${u}" opacity=".2" filter="url(#${o(`soft`)})"/>`,d+=`<path d="${i(e,t,n,c,{wob:.07})}" fill="${l}"
              stroke="${u}" stroke-width="${(n*.2).toFixed(2)}"
              filter="url(#${o(`wob2`)})"/>`,d+=`<path d="${i(e-n*.1,t-n*.12,n*.4,c+9,{wob:.2})}"
              fill="${u}" opacity="${r===1?.5:.8}"
              filter="url(#${o(`soft`)})"/>`,s&&(d+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+5).toFixed(1)}"
                fill="none" stroke="${u}" stroke-width="2" opacity=".85"
                filter="url(#${o(`soft`)})"/>`),d;},css:``});},pal:{day:{bd1:`#2a4a3a`,bd2:`#1e3a2e`,bd3:`#142a20`,ln:`#5fa878`,star:`#9fe0a8`,sB:`#0d2a1c`,sW:`#e8ffe8`,gB:`#4fd87a`,gW:`#c8ffd8`,vine:`#2a7a48`,swatch:`#4fd87a`,pageBg:`#0c1a12`,accent:`#5fc87a`},rain:{bd1:`#28414a`,bd2:`#1c2e36`,bd3:`#121f26`,ln:`#5f9aaa`,star:`#9fd8e4`,sB:`#0d2630`,sW:`#e4f8ff`,gB:`#4fb8d0`,gW:`#c8eeff`,vine:`#2a6a7a`,swatch:`#4fb8d0`,pageBg:`#0a161c`,accent:`#5fa8c0`},night:{bd1:`#1e2444`,bd2:`#161a34`,bd3:`#0e1024`,ln:`#5f6fae`,star:`#a8b8f0`,sB:`#0d1030`,sW:`#e8eaff`,gB:`#6f7fe8`,gW:`#d0d8ff`,vine:`#3a4a9a`,swatch:`#6f7fe8`,pageBg:`#080a1a`,accent:`#7f8fe0`},snow:{bd1:`#3a4c56`,bd2:`#2a3842`,bd3:`#1c262e`,ln:`#8fb4c4`,star:`#d8eef8`,sB:`#1c3038`,sW:`#ffffff`,gB:`#a8d8ee`,gW:`#ffffff`,vine:`#4a7a8e`,swatch:`#a8d8ee`,pageBg:`#10181e`,accent:`#8fc4dc`},ember:{bd1:`#4a2a1e`,bd2:`#361e14`,bd3:`#24120c`,ln:`#c07048`,star:`#ffb070`,sB:`#2a1008`,sW:`#ffe8cc`,gB:`#ff8040`,gW:`#ffd8a0`,vine:`#a04a20`,swatch:`#ff8040`,pageBg:`#180a04`,accent:`#e87030`},moss:{bd1:`#2e3c24`,bd2:`#222e1a`,bd3:`#161f10`,ln:`#7a9a5a`,star:`#c0d890`,sB:`#182410`,sW:`#f0ffe0`,gB:`#8ac850`,gW:`#d8f0a8`,vine:`#4a6a2a`,swatch:`#8ac850`,pageBg:`#0e1408`,accent:`#7ab848`},ink:{bd1:`#2e2e30`,bd2:`#222224`,bd3:`#161618`,ln:`#8a8a8e`,star:`#d0d0d4`,sB:`#101012`,sW:`#f8f8fa`,gB:`#a8a8b0`,gW:`#ffffff`,vine:`#5a5a60`,swatch:`#a8a8b0`,pageBg:`#0e0e10`,accent:`#909098`},dusk:{bd1:`#3c2444`,bd2:`#2c1a32`,bd3:`#1c1024`,ln:`#b07ac0`,star:`#f0a8e0`,sB:`#20102a`,sW:`#ffe8ff`,gB:`#d060e0`,gW:`#f8c8ff`,vine:`#7a3a8a`,swatch:`#d060e0`,pageBg:`#140818`,accent:`#c050d0`},sea:{bd1:`#0e3228`,bd2:`#0a2820`,bd3:`#061a14`,ln:`#2f8a6a`,star:`#6fe0b0`,sB:`#041a14`,sW:`#d0ffe8`,gB:`#2fd096`,gW:`#a0ffd0`,vine:`#146a50`,swatch:`#2fd096`,pageBg:`#031410`,accent:`#28b884`},sand:{bd1:`#e8dcc0`,bd2:`#d4c6a4`,bd3:`#b8a888`,ln:`#a89878`,star:`#8a7a5a`,sB:`#5a4a34`,sW:`#fff8e8`,gB:`#c0a878`,gW:`#fff0d0`,vine:`#8a7a58`,swatch:`#d4c6a4`,pageBg:`#3a3226`,accent:`#b8a078`}}},{key:`hades`,build:(e,t,r,a)=>{let o=t=>`${e}-${t}`;t({name:`冥界彩绘 · ${r.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.sB,"--st-white":a.sW,"--ui-accent":a.accent,"--bd-radius":`10px`},defs:`
        <filter id="${o(`wob2`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="37" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${n(o,{slope:`.06`,seed:17})}
        <linearGradient id="${o(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="${a.bd1}"/><stop offset=".6" stop-color="${a.bd2}"/>
          <stop offset="1" stop-color="${a.bd3}"/>
        </linearGradient>
        <radialGradient id="${o(`fire`)}" cx="50%" cy="82%" r="52%">
          <stop offset="0" stop-color="${a.accent}" stop-opacity=".3"/>
          <stop offset="1" stop-color="${a.accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${o(`vig`)}" cx="50%" cy="46%" r="72%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".68"/>
        </radialGradient>
      `,boardFill:`url(#${o(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${o(`base`)})"/>
        <rect width="620" height="620" fill="url(#${o(`fire`)})"/>
        <g fill="none" stroke="${a.gold}" stroke-width="2.6" opacity=".5">
          <path d="M12 46h26v-30h30v22h-22v-12h14"/>
          <path d="M608 46h-26v-30h-30v22h22v-12h-14"/>
          <path d="M12 574h26v30h30v-22h-22v12h14"/>
          <path d="M608 574h-26v30h-30v-22h22v12h-14"/>
        </g>
        <rect width="620" height="620" filter="url(#${o(`grain`)})" opacity=".4"/>
        <rect width="620" height="620" fill="url(#${o(`vig`)})"/>
      `,lineStroke:a.ln,lineW:2.2,lineOpacity:.78,starFill:a.star,starR:5.4,starOpacity:.95,stone:({x:e,y:t,r:n,player:r,isLast:s})=>{let c=Math.round(e*19+t*23+r*401),l=r===1?a.sB:a.sW,u=`<path d="${i(e,t,n,c,{wob:.09,n:12})}" fill="${l}"
                stroke="${a.ink}" stroke-width="${(n*.34).toFixed(2)}"
                stroke-linejoin="round" filter="url(#${o(`wob2`)})"/>`;return u+=`<path d="M${(e-n*.1).toFixed(1)} ${(t+n*.92).toFixed(1)}
                 A${(n*.92).toFixed(1)} ${(n*.92).toFixed(1)} 0 0 0 ${(e+n*.86).toFixed(1)} ${(t-n*.1).toFixed(1)}
                 L${(e+n*.6).toFixed(1)} ${(t-n*.05).toFixed(1)}
                 A${(n*.66).toFixed(1)} ${(n*.66).toFixed(1)} 0 0 1 ${(e-n*.05).toFixed(1)} ${(t+n*.66).toFixed(1)}Z"
              fill="${r===1?a.shadeB:a.shadeW}" opacity=".55"/>`,u+=r===1?`<path d="M${(e-n*.34).toFixed(1)} ${(t+n*.2).toFixed(1)}
                   q${(n*.34).toFixed(1)} ${(-n*.5).toFixed(1)} ${(n*.68).toFixed(1)} 0"
                fill="none" stroke="${a.mark}" stroke-width="${(n*.14).toFixed(2)}"
                stroke-linecap="round"/>`:`<path d="M${e.toFixed(1)} ${(t-n*.42).toFixed(1)}
                   q${(n*.26).toFixed(1)} ${(n*.3).toFixed(1)} 0 ${(n*.56).toFixed(1)}
                   q${(-n*.26).toFixed(1)} ${(-n*.3).toFixed(1)} 0 ${(-n*.56).toFixed(1)}Z"
                fill="${a.mark2}" opacity=".85"/>`,s&&(u+=`<path d="${i(e,t,n+4.5,c+7,{wob:.12})}" fill="none"
                stroke="${a.ring}" stroke-width="3" filter="url(#${o(`wob2`)})"/>`),u;},css:``});},pal:{day:{bd1:`#4a3a2a`,bd2:`#332618`,bd3:`#1e1610`,ln:`#c09050`,star:`#f0c060`,sB:`#2a1c10`,sW:`#f4e4c0`,shadeB:`#5a4028`,shadeW:`#c0a070`,ink:`#140c06`,mark:`#e8a020`,mark2:`#4fd8a0`,ring:`#f0c060`,gold:`#e8a020`,swatch:`#c99040`,pageBg:`#1a1208`,accent:`#d8a040`},rain:{bd1:`#2a3a44`,bd2:`#1c2a32`,bd3:`#121c22`,ln:`#5f9ab0`,star:`#8fd0e8`,sB:`#0e1e26`,sW:`#dcf0f8`,shadeB:`#2a4a58`,shadeW:`#a8c8d8`,ink:`#060e14`,mark:`#3fb8e0`,mark2:`#8fe0ff`,ring:`#5fc0e8`,gold:`#3fa0c8`,swatch:`#3fa0c8`,pageBg:`#0a1418`,accent:`#4fb0d8`},night:{bd1:`#2a2050`,bd2:`#1c1638`,bd3:`#120e26`,ln:`#8a6ade`,star:`#c0a0ff`,sB:`#120a2a`,sW:`#e8e0ff`,shadeB:`#3a2a6a`,shadeW:`#b8a8e8`,ink:`#080418`,mark:`#a070ff`,mark2:`#70e0ff`,ring:`#c0a0ff`,gold:`#9080e0`,swatch:`#8a6ade`,pageBg:`#0a0620`,accent:`#9a7ae8`},snow:{bd1:`#3a4a58`,bd2:`#28343e`,bd3:`#1a2228`,ln:`#9fc4d8`,star:`#e0f4ff`,sB:`#18262e`,sW:`#ffffff`,shadeB:`#3a5a68`,shadeW:`#c8dce8`,ink:`#0c1418`,mark:`#7fd0f0`,mark2:`#a8e8ff`,ring:`#c0e8ff`,gold:`#8fc8e8`,swatch:`#a8d8f0`,pageBg:`#121a20`,accent:`#90c8e0`},ember:{bd1:`#4a1e14`,bd2:`#33140e`,bd3:`#1e0c08`,ln:`#d06040`,star:`#ff9060`,sB:`#20080a`,sW:`#ffdcc0`,shadeB:`#5a2418`,shadeW:`#d0a080`,ink:`#180604`,mark:`#ffb040`,mark2:`#ffe080`,ring:`#ff9060`,gold:`#ffa040`,swatch:`#e06040`,pageBg:`#1a0806`,accent:`#e86030`},moss:{bd1:`#32402a`,bd2:`#24301e`,bd3:`#161e12`,ln:`#8ab060`,star:`#c8e090`,sB:`#182410`,sW:`#eef8d8`,shadeB:`#384a26`,shadeW:`#b8c898`,ink:`#0c1208`,mark:`#a8d850`,mark2:`#e0f0a0`,ring:`#c8e090`,gold:`#90b850`,swatch:`#8ab060`,pageBg:`#121a0c`,accent:`#7aa848`},ink:{bd1:`#343438`,bd2:`#242428`,bd3:`#18181c`,ln:`#8a8a92`,star:`#d8d8e0`,sB:`#0e0e12`,sW:`#f4f4f8`,shadeB:`#3a3a42`,shadeW:`#b0b0b8`,ink:`#040406`,mark:`#c0c0c8`,mark2:`#e8e8f0`,ring:`#d8d8e0`,gold:`#a8a8b0`,swatch:`#909098`,pageBg:`#141416`,accent:`#a0a0a8`},dusk:{bd1:`#40244a`,bd2:`#2e1a36`,bd3:`#1c1022`,ln:`#c070c0`,star:`#f0a0e8`,sB:`#200c28`,sW:`#ffe0f8`,shadeB:`#54285a`,shadeW:`#d0a0c8`,ink:`#160618`,mark:`#e060c8`,mark2:`#ffb0f0`,ring:`#f0a0e8`,gold:`#d080c8`,swatch:`#c070c0`,pageBg:`#180a1c`,accent:`#c860b8`},sea:{bd1:`#102e26`,bd2:`#0a221c`,bd3:`#061612`,ln:`#30906c`,star:`#60d8a8`,sB:`#041610`,sW:`#ccf4e0`,shadeB:`#1a4a3c`,shadeW:`#88c8b0`,ink:`#02100c`,mark:`#28d098`,mark2:`#90f0c0`,ring:`#60d8a8`,gold:`#2aa87a`,swatch:`#28a078`,pageBg:`#03110e`,accent:`#28b088`},sand:{bd1:`#e4d8b8`,bd2:`#d0c2a0`,bd3:`#b4a684`,ln:`#a09070`,star:`#7a6a4a`,sB:`#4a3a26`,sW:`#fff6e0`,shadeB:`#7a6648`,shadeW:`#e0d4b8`,ink:`#241a0e`,mark:`#c0a060`,mark2:`#a0c090`,ring:`#d8c090`,gold:`#c0a868`,swatch:`#d0c2a0`,pageBg:`#3a3222`,accent:`#b8a478`}}},{key:`deadcells`,build:(e,r,i,o)=>{let s=t=>`${e}-${t}`;r({name:`囚徒残影 · ${i.label}`,swatch:o.swatch,pageBg:o.pageBg,vars:{"--bd-bg":o.bd1,"--bd-line":o.ln,"--bd-star":o.star,"--st-black":o.sB,"--st-white":o.sW,"--ui-accent":o.accent,"--bd-radius":`4px`},defs:`
        ${n(s,{slope:`.07`,seed:23,bf:`1.1`})}
        <linearGradient id="${s(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${o.bd1}"/><stop offset=".55" stop-color="${o.bd2}"/>
          <stop offset="1" stop-color="${o.bd3}"/>
        </linearGradient>
        <radialGradient id="${s(`glowA`)}" cx="22%" cy="20%" r="54%">
          <stop offset="0" stop-color="${o.glowA}" stop-opacity=".34"/>
          <stop offset="1" stop-color="${o.glowA}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${s(`glowB`)}" cx="80%" cy="84%" r="50%">
          <stop offset="0" stop-color="${o.glowB}" stop-opacity=".28"/>
          <stop offset="1" stop-color="${o.glowB}" stop-opacity="0"/>
        </radialGradient>
      `,boardFill:`url(#${s(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${s(`base`)})"/>
        <rect width="620" height="620" fill="url(#${s(`glowA`)})"/>
        <rect width="620" height="620" fill="url(#${s(`glowB`)})"/>
        <rect width="620" height="620" filter="url(#${s(`grain`)})" opacity=".5"/>
      `,lineStroke:o.ln,lineW:1.6,lineOpacity:.5,starFill:o.star,starR:4,starOpacity:.8,stone:({x:e,y:n,r,player:i,isLast:s})=>{let c=Math.round(e*23+n*29+i*419),l=i===1?o.sB:o.sW,u=i===1?o.trailB:o.trailW,d=``,f=t(c+5);for(let t=1;t<=3;t+=1){let i=-t*r*.42,o=t*r*.2+(f()-.5)*2;d+=`<path d="${a(e+i,n+o,r*(1-t*.14),c+t*31,{jag:.3,cell:4})}"
                fill="${u}" opacity="${(.34-t*.09).toFixed(2)}"/>`;}return d+=`<path d="${a(e,n,r,c,{jag:.22,cell:4})}" fill="${l}"
              stroke="${u}" stroke-width="${(r*.14).toFixed(2)}"/>`,d+=`<rect x="${(e-r*.3).toFixed(1)}" y="${(n-r*.16).toFixed(1)}"
              width="${(r*.34).toFixed(1)}" height="${(r*.32).toFixed(1)}"
              fill="${u}" opacity=".95"/>`,s&&(d+=`<path d="${a(e,n,r+3.5,c+3,{jag:.16,cell:4})}"
                fill="none" stroke="${o.ring}" stroke-width="2"/>`),d;},css:``});},pal:{day:{bd1:`#4a3a24`,bd2:`#33280f`,bd3:`#221a0a`,ln:`#b09050`,star:`#f0c060`,sB:`#2a1f10`,sW:`#f0e4c0`,trailB:`#d09030`,trailW:`#40b880`,glowA:`#c09040`,glowB:`#509060`,ring:`#f0d060`,swatch:`#c09040`,pageBg:`#1a1208`,accent:`#c09040`},rain:{bd1:`#2e3e48`,bd2:`#1e2c34`,bd3:`#141e24`,ln:`#5f96b0`,star:`#8fd0e8`,sB:`#10202a`,sW:`#d8f0f8`,trailB:`#3fa0c0`,trailW:`#60d8b0`,glowA:`#3f8098`,glowB:`#2f8068`,ring:`#60c0e0`,swatch:`#3fa0c0`,pageBg:`#0c161c`,accent:`#4fb0d0`},night:{bd1:`#241e44`,bd2:`#181234`,bd3:`#0e0a22`,ln:`#6f5ab0`,star:`#b0a0f0`,sB:`#120c2a`,sW:`#e0dcff`,trailB:`#7a50d0`,trailW:`#60d8c0`,glowA:`#5a3a9a`,glowB:`#2a6a7a`,ring:`#c0a8ff`,swatch:`#7a50d0`,pageBg:`#0a0620`,accent:`#8a60d8`},snow:{bd1:`#3a4a56`,bd2:`#26343e`,bd3:`#1a242a`,ln:`#9fc4d8`,star:`#d8f0ff`,sB:`#16262e`,sW:`#ffffff`,trailB:`#80c8e8`,trailW:`#a0e8f0`,glowA:`#5f9ab8`,glowB:`#4f88a0`,ring:`#c0e8ff`,swatch:`#8fc8e8`,pageBg:`#121a20`,accent:`#90c8e0`},ember:{bd1:`#481c12`,bd2:`#30120c`,bd3:`#1c0a06`,ln:`#c05030`,star:`#ff8050`,sB:`#1e0806`,sW:`#ffd0b0`,trailB:`#e04020`,trailW:`#ffb060`,glowA:`#c04020`,glowB:`#a06020`,ring:`#ffd060`,swatch:`#d04020`,pageBg:`#180604`,accent:`#e05030`},moss:{bd1:`#2e3c22`,bd2:`#202c18`,bd3:`#141e0e`,ln:`#7aa050`,star:`#c0e080`,sB:`#16220e`,sW:`#eaf8d0`,trailB:`#60b030`,trailW:`#a0e060`,glowA:`#4a8030`,glowB:`#608020`,ring:`#c0e080`,swatch:`#70b040`,pageBg:`#0e1608`,accent:`#70a840`},ink:{bd1:`#303034`,bd2:`#222226`,bd3:`#161618`,ln:`#8a8a92`,star:`#d0d0d8`,sB:`#0e0e12`,sW:`#f4f4f8`,trailB:`#909098`,trailW:`#c0c0c8`,glowA:`#6a6a70`,glowB:`#5a5a60`,ring:`#e0e0e8`,swatch:`#909098`,pageBg:`#121214`,accent:`#a0a0a8`},dusk:{bd1:`#3c2046`,bd2:`#2a1432`,bd3:`#1a0c20`,ln:`#b060c0`,star:`#f0a0e0`,sB:`#1e0a26`,sW:`#ffd8f8`,trailB:`#d040b0`,trailW:`#ff90d0`,glowA:`#a040a0`,glowB:`#80406a`,ring:`#ffb0f0`,swatch:`#c050b0`,pageBg:`#16081a`,accent:`#c050c0`},sea:{bd1:`#0e2e24`,bd2:`#0a201a`,bd3:`#061410`,ln:`#2f8e68`,star:`#60d8a0`,sB:`#04160e`,sW:`#ccf4dc`,trailB:`#18b878`,trailW:`#78f0b8`,glowA:`#187a58`,glowB:`#186a50`,ring:`#60e0a8`,swatch:`#18b078`,pageBg:`#03120c`,accent:`#18b878`},sand:{bd1:`#e2d6b6`,bd2:`#cec09e`,bd3:`#b2a482`,ln:`#9e8e6e`,star:`#786848`,sB:`#483822`,sW:`#fff4dc`,trailB:`#b89858`,trailW:`#d8c898`,glowA:`#c0a878`,glowB:`#a8a070`,ring:`#d8c898`,swatch:`#cec09e`,pageBg:`#38301e`,accent:`#b6a476`}}},{key:`hyperlight`,build:(e,t,r,i)=>{let o=t=>`${e}-${t}`,s=({x:e,y:t,r:n,player:r,isLast:s})=>{let c=Math.round(e*31+t*37+r*443),l=r===1?i.sB:i.sW,u=r===1?i.neonB:i.neonW,d=``;return d+=`<path d="${a(e,t,n*.92,c+2,{jag:.1,cell:3})}"
              fill="${u}" opacity=".3" filter="url(#${o(`bloom`)})"/>`,d+=`<path d="${a(e,t,n,c,{jag:.2,cell:3})}" fill="${l}"
              stroke="${u}" stroke-width="${(n*.16).toFixed(2)}"/>`,d+=`<rect x="${(e-n*.44).toFixed(1)}" y="${(t-n*.06).toFixed(1)}"
              width="${(n*.88).toFixed(1)}" height="${(n*.14).toFixed(1)}"
              fill="${u}" opacity=".85"/>`,s&&(d+=`<path d="${a(e,t,n+4,c+4,{jag:.08,cell:3})}"
                fill="none" stroke="${u}" stroke-width="2.2" filter="url(#${o(`bloom`)})"/>`),d;},c=r.key===`dusk`?e=>` class="${o(e)}"`:()=>``;t({name:`霓虹遗迹 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.sB,"--st-white":i.sW,"--ui-accent":i.accent,"--bd-radius":`6px`},defs:`
        <filter id="${o(`bloom`)}" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4.5"/></filter>
        <filter id="${o(`bloom2`)}" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="9"/></filter>
        ${n(o,{slope:`.06`,seed:31,bf:`1.2`})}
        <linearGradient id="${o(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="${i.bd1}"/><stop offset=".6" stop-color="${i.bd2}"/>
          <stop offset="1" stop-color="${i.bd3}"/>
        </linearGradient>
        <radialGradient id="${o(`haze`)}" cx="50%" cy="60%" r="60%">
          <stop offset="0" stop-color="${i.haze}" stop-opacity=".22"/>
          <stop offset="1" stop-color="${i.haze}" stop-opacity="0"/>
        </radialGradient>
      `,boardFill:`url(#${o(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${o(`base`)})"/>
        <rect width="620" height="620" fill="url(#${o(`haze`)})"/>
        <g${c(`ruin`)} fill="${i.bd3}" opacity=".8">
          <rect x="34" y="470" width="26" height="120"/>
          <rect x="70" y="500" width="18" height="90"/>
          <rect x="556" y="452" width="30" height="138"/>
          <rect x="520" y="498" width="20" height="92"/>
          <path d="M240 620v-70h40v70Z"/>
          <path d="M360 620v-56h32v56Z"/>
        </g>
        <g${c(`roof`)} stroke="${i.neonW}" stroke-width="1.6" opacity=".4" fill="none">
          <path d="M34 470h26M556 452h30"/>
        </g>
        <rect width="620" height="620" filter="url(#${o(`grain`)})" opacity=".42"/>
      `,lineStroke:i.ln,lineW:1.4,lineOpacity:.55,starFill:i.star,starR:3.6,starOpacity:.95,stone:s,css:``,boardMotions:r.key===`dusk`?[{id:`bmo-indie-hyperlight-dusk`,name:`霓虹辉光 · 远景视差`,desc:`遗迹轮廓上的霓虹错峰呼吸，远景极缓横移`,css:e=>`
          /* 剪影和屋顶那道霓虹亮线**共用同一条 drift**：亮线本来就压在建筑顶边上
             （M34 470h26 / M556 452h30），两层各走各的会让高光从屋顶滑下去。
             只有横移同步、脉冲错开，才既脱开"整块板在动"又不散架。 */
          @keyframes ${e}-drift{
            0%,100% { transform: translate(0,0) }
            50%     { transform: translate(-5px,2px) }
          }
          /* 呼吸只在原值之下走（.8→.6 / .4→.18）：这两个 opacity 是原画配好的上限，
             往上加就是把画改亮了。周期 6~9s —— 霓虹是"闪"的东西，比雾快一档就够。 */
          @keyframes ${e}-pulse-a{ 0%,100%{opacity:.8}  50%{opacity:.6} }
          @keyframes ${e}-pulse-b{ 0%,100%{opacity:.4}  50%{opacity:.18} }
          #board .${o(`ruin`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-drift 21s ease-in-out infinite,
                       ${e}-pulse-a 8s ease-in-out infinite;
          }
          #board .${o(`roof`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-drift 21s ease-in-out infinite,
                       ${e}-pulse-b 6.2s ease-in-out infinite;
            animation-delay: 0s, -2.6s;   /* 只错开脉冲，横移必须同相位 */
          }
          ${d(`#board .${o(`ruin`)},#board .${o(`roof`)}`)}
        `}]:[]});},pal:{day:{bd1:`#3a3220`,bd2:`#28220f`,bd3:`#1a1608`,ln:`#b09050`,star:`#ffd060`,sB:`#3a2a10`,sW:`#fff0d0`,neonB:`#ffb020`,neonW:`#60e0a0`,haze:`#c09040`,swatch:`#ffb020`,pageBg:`#181208`,accent:`#ffb020`},rain:{bd1:`#1e2e3a`,bd2:`#141f28`,bd3:`#0a1218`,ln:`#4a7a9a`,star:`#70d0f0`,sB:`#102030`,sW:`#d8f0ff`,neonB:`#40c0f0`,neonW:`#90e0ff`,haze:`#3a7aa0`,swatch:`#40c0f0`,pageBg:`#08101a`,accent:`#40c0f0`},night:{bd1:`#1a1438`,bd2:`#120e28`,bd3:`#0a0818`,ln:`#5a4a9a`,star:`#b0a0ff`,sB:`#1c1240`,sW:`#e0dcff`,neonB:`#9a70ff`,neonW:`#70d0ff`,haze:`#5a4aa8`,swatch:`#9a70ff`,pageBg:`#080618`,accent:`#9a70ff`},snow:{bd1:`#2a3a46`,bd2:`#1c2830`,bd3:`#101a20`,ln:`#7aa8c0`,star:`#d0f0ff`,sB:`#182830`,sW:`#ffffff`,neonB:`#70d0f0`,neonW:`#b0f0ff`,haze:`#5a9ab8`,swatch:`#70d0f0`,pageBg:`#0c161c`,accent:`#70d0f0`},ember:{bd1:`#38160e`,bd2:`#260e08`,bd3:`#160804`,ln:`#b04020`,star:`#ff7040`,sB:`#2a0e06`,sW:`#ffc8a0`,neonB:`#ff5010`,neonW:`#ffb060`,haze:`#c04018`,swatch:`#ff5010`,pageBg:`#140604`,accent:`#ff5010`},moss:{bd1:`#1e2c14`,bd2:`#141e0c`,bd3:`#0c1406`,ln:`#5a8a30`,star:`#a0e060`,sB:`#14220a`,sW:`#e8ffd0`,neonB:`#70d020`,neonW:`#c0ff70`,haze:`#4a7a20`,swatch:`#70d020`,pageBg:`#081004`,accent:`#70d020`},ink:{bd1:`#26262a`,bd2:`#1a1a1e`,bd3:`#101012`,ln:`#7a7a82`,star:`#d0d0d8`,sB:`#0e0e12`,sW:`#f8f8fc`,neonB:`#b0b0b8`,neonW:`#e8e8f0`,haze:`#6a6a72`,swatch:`#b0b0b8`,pageBg:`#0e0e10`,accent:`#b0b0b8`},dusk:{bd1:`#2c1438`,bd2:`#1e0e28`,bd3:`#120818`,ln:`#a040b0`,star:`#ff80e0`,sB:`#280e30`,sW:`#ffd8f8`,neonB:`#ff40c0`,neonW:`#c080ff`,haze:`#a040a0`,swatch:`#ff40c0`,pageBg:`#100614`,accent:`#ff40c0`},sea:{bd1:`#0a2820`,bd2:`#061c16`,bd3:`#041210`,ln:`#208868`,star:`#40e0a0`,sB:`#041c14`,sW:`#c8ffe4`,neonB:`#00e090`,neonW:`#50f0b0`,haze:`#187a58`,swatch:`#00e090`,pageBg:`#031008`,accent:`#00e090`},sand:{bd1:`#e0d4b4`,bd2:`#ccbe9c`,bd3:`#b0a280`,ln:`#9c8c6c`,star:`#766646`,sB:`#463620`,sW:`#fff2d8`,neonB:`#c0a050`,neonW:`#a8c888`,haze:`#b8a478`,swatch:`#ccbe9c`,pageBg:`#362e1c`,accent:`#b4a274`}}},{key:`monument`,build:(e,r,i,a)=>{let s=t=>`${e}-${t}`,c=({x:e,y:n,r,player:i,isLast:s})=>{let c=Math.round(e*41+n*43+i*461),l=i===1?a.topB:a.topW,d=i===1?a.leftB:a.leftW,f=i===1?a.rightB:a.rightW,p=t(c),m=()=>(p()-.5)*r*.16,h=e+m(),g=n+m(),_=r*1.05,v=r*.6,y=r*.5,b=``;b+=`<path d="M${h} ${g-v-y*.5}L${h+_} ${g-y*.5}L${h} ${g+y*.5}L${h-_} ${g-y*.5}Z"
              fill="${l}"/>`,b+=`<path d="M${h-_} ${g-y*.5}L${h} ${g+y*.5}L${h} ${g+y*.5+v}L${h-_} ${g-y*.5+v}Z"
              fill="${d}"/>`,b+=`<path d="M${h+_} ${g-y*.5}L${h} ${g+y*.5}L${h} ${g+y*.5+v}L${h+_} ${g-y*.5+v}Z"
              fill="${f}"/>`,b+=`<path d="M${h} ${g-v-y*.5}L${h+_} ${g-y*.5}L${h+_} ${g-y*.5+v}L${h} ${g+y*.5+v}L${h-_} ${g-y*.5+v}L${h-_} ${g-y*.5}Z"
              fill="none" stroke="${a.edge}" stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round" opacity=".7"/>`,b+=`<path d="M${h} ${g+y*.5}V${g+y*.5+v}M${h} ${g-v-y*.5}V${g+y*.5}"
              stroke="${a.edge}" stroke-width="${(r*.07).toFixed(2)}" opacity=".5" fill="none"/>`;let x=u(l,a.bd2,{tol:20});return x&&(b+=`<path d="M${h} ${g-v-y*.5}L${h+_} ${g-y*.5}L${h+_} ${g-y*.5+v}L${h} ${g+y*.5+v}L${h-_} ${g-y*.5+v}L${h-_} ${g-y*.5}Z"
                fill="none" stroke="${x}" stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="round"/>`),s&&(b+=`<path d="${o(h,g+y*.5+v,r+3)}" fill="none"
                stroke="${a.ring}" stroke-width="2.2"/>`),b;},l=i.key===`ink`?e=>` class="${s(e)}"`:()=>``;r({name:`等距迷失 · ${i.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.topB,"--st-white":a.topW,"--ui-accent":a.accent,"--bd-radius":`10px`},defs:`
        ${n(s,{slope:`.05`,seed:41,bf:`.75`})}
        <linearGradient id="${s(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="${a.bd1}"/><stop offset=".55" stop-color="${a.bd2}"/>
          <stop offset="1" stop-color="${a.bd3}"/>
        </linearGradient>
        <radialGradient id="${s(`sun`)}" cx="70%" cy="18%" r="56%">
          <stop offset="0" stop-color="${a.sun}" stop-opacity=".42"/>
          <stop offset="1" stop-color="${a.sun}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${s(`vig`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${a.vig}" stop-opacity=".3"/>
        </radialGradient>
      `,boardFill:`url(#${s(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${s(`base`)})"/>
        <rect width="620" height="620" fill="url(#${s(`sun`)})"/>
        <g${l(`float`)} opacity=".5">
          <path d="M30 620V540l30-18v-40l30 18v120Z" fill="${a.block1}"/>
          <path d="M560 620V520l34-20v-34l30 18v136Z" fill="${a.block2}"/>
          <path d="M250 620v-46l26-15v-30l26 15v76Z" fill="${a.block1}"/>
        </g>
        <rect width="620" height="620" filter="url(#${s(`grain`)})" opacity=".35"/>
        <rect${l(`bleed`)} width="620" height="620" fill="url(#${s(`vig`)})"/>
      `,lineStroke:a.ln,lineW:1.4,lineOpacity:.5,starFill:a.star,starR:3.6,starOpacity:.8,stone:c,css:``,boardMotions:i.key===`ink`?[{id:`bmo-indie-monument-ink`,name:`墨晕呼吸 · 浮城`,desc:`等距塔极缓上下浮，盘缘的墨晕一明一暗地洇开`,css:e=>`
          /* 塔只**往下**浮（0→3px），不走 −3px：这三座塔的底边正好压在盘底 y=620 上，
             抬起来会在脚下露出一道底色缝，塔就"塌"了；压下去被 viewBox 裁掉，无痕。
             幅度仍是 ±3px 量级，只是把零点放在原位、往安全的半边偏。 */
          @keyframes ${e}-float{
            0%,100% { transform: translateY(0) }
            50%     { transform: translateY(3px) }
          }
          /* 呼吸只在原值之下走（.66→1）：1 就是原画配好的最深墨。
             6s —— 墨洇得快慢是这版的"呼吸"，比位移那一层快一档正好分得开。 */
          @keyframes ${e}-bleed{ 0%,100%{opacity:.66} 50%{opacity:1} }
          #board .${s(`float`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-float 19s ease-in-out infinite;
          }
          #board .${s(`bleed`)}{
            animation: ${e}-bleed 6s ease-in-out infinite;
          }
          ${d(`#board .${s(`float`)},#board .${s(`bleed`)}`)}
        `}]:[]});},pal:{day:{bd1:`#f0e4cc`,bd2:`#ddd0b4`,bd3:`#c4b494`,ln:`#b0a080`,star:`#8a7a5a`,topB:`#4a5a8a`,leftB:`#2a3560`,rightB:`#1c2450`,topW:`#f8f0e0`,leftW:`#d0c0a8`,rightW:`#b0a088`,edge:`#3a2c1a`,block1:`#c0b094`,block2:`#cdbd9e`,sun:`#ffe0b0`,vig:`#5a4a30`,ring:`#c08020`,swatch:`#8a7a5a`,pageBg:`#2a2418`,accent:`#8a7ab8`},rain:{bd1:`#dce4ea`,bd2:`#c4d0d8`,bd3:`#a8b8c4`,ln:`#8fa2b0`,star:`#5f7484`,topB:`#3a4a66`,leftB:`#243450`,rightB:`#162440`,topW:`#eef4f8`,leftW:`#c0ccd8`,rightW:`#a0b0c0`,edge:`#2a3844`,block1:`#a8b8c4`,block2:`#b8c6d0`,sun:`#e0f0ff`,vig:`#3a4a58`,ring:`#40a0c0`,swatch:`#5f7484`,pageBg:`#1c262c`,accent:`#5a8ab8`},night:{bd1:`#2a2a4a`,bd2:`#20203c`,bd3:`#161630`,ln:`#5a5a8a`,star:`#9090c8`,topB:`#4a5a9a`,leftB:`#2a3568`,rightB:`#1a2450`,topW:`#c8d0f0`,leftW:`#8a94c0`,rightW:`#6a74a0`,edge:`#0e0e22`,block1:`#2a2a4a`,block2:`#32325a`,sun:`#8090d0`,vig:`#0a0a1c`,ring:`#c0a0ff`,swatch:`#5a5a9a`,pageBg:`#101024`,accent:`#7a7ac8`},snow:{bd1:`#e4ecf2`,bd2:`#ccd9e2`,bd3:`#b0c0cc`,ln:`#93a8b8`,star:`#6a8090`,topB:`#4a5c70`,leftB:`#2e4054`,rightB:`#1e3044`,topW:`#ffffff`,leftW:`#ccd8e2`,rightW:`#aabac8`,edge:`#2e3c48`,block1:`#b0c0cc`,block2:`#c0ced8`,sun:`#ffffff`,vig:`#4a5a68`,ring:`#50a8d0`,swatch:`#6a8090`,pageBg:`#222c34`,accent:`#6a9ac0`},ember:{bd1:`#e0c0a0`,bd2:`#c8a480`,bd3:`#ac8860`,ln:`#a07850`,star:`#7a5838`,topB:`#5a3a4a`,leftB:`#38202e`,rightB:`#241420`,topW:`#f8e0c0`,leftW:`#d0ac88`,rightW:`#b08c68`,edge:`#3a2014`,block1:`#ac8860`,block2:`#bc9870`,sun:`#ffc070`,vig:`#5a3018`,ring:`#ffb040`,swatch:`#a07850`,pageBg:`#2a1c12`,accent:`#d08040`},moss:{bd1:`#dce4c8`,bd2:`#c4d0ac`,bd3:`#a8b890`,ln:`#8fa078`,star:`#64784e`,topB:`#3a4a30`,leftB:`#243220`,rightB:`#162414`,topW:`#eef4dc`,leftW:`#c0ccaa`,rightW:`#a0b08c`,edge:`#2a3418`,block1:`#a8b890`,block2:`#b8c4a0`,sun:`#e8f0b0`,vig:`#3a4428`,ring:`#80c040`,swatch:`#64784e`,pageBg:`#1e2416`,accent:`#7a9a50`},ink:{bd1:`#d8d8da`,bd2:`#c0c0c4`,bd3:`#a4a4a8`,ln:`#8a8a90`,star:`#606066`,topB:`#3a3a40`,leftB:`#26262c`,rightB:`#18181e`,topW:`#ececee`,leftW:`#c0c0c4`,rightW:`#a0a0a6`,edge:`#222226`,block1:`#a4a4a8`,block2:`#b4b4b8`,sun:`#f0f0f2`,vig:`#3a3a3e`,ring:`#909098`,swatch:`#606066`,pageBg:`#1e1e20`,accent:`#8a8a90`},dusk:{bd1:`#e8d4e0`,bd2:`#d0b4c8`,bd3:`#b496ac`,ln:`#9a7c92`,star:`#705a72`,topB:`#5a3a5c`,leftB:`#38203c`,rightB:`#241428`,topW:`#f8e4f0`,leftW:`#d0aec0`,rightW:`#b08ea4`,edge:`#3a1c30`,block1:`#b496ac`,block2:`#c4a6bc`,sun:`#ffc0d8`,vig:`#4a2840`,ring:`#e060b0`,swatch:`#9a7c92`,pageBg:`#241826`,accent:`#c060a0`},sea:{bd1:`#c2e0d2`,bd2:`#a2c8b6`,bd3:`#84ae9c`,ln:`#6b9682`,star:`#466e5c`,topB:`#1e5442`,leftB:`#103828`,rightB:`#0a261a`,topW:`#d4eede`,leftW:`#a2c4b2`,rightW:`#84a894`,edge:`#122e22`,block1:`#84ae9c`,block2:`#94bcaa`,sun:`#a0f0c8`,vig:`#264a3a`,ring:`#20c090`,swatch:`#466e5c`,pageBg:`#14261e`,accent:`#28a878`},sand:{bd1:`#e2d6b8`,bd2:`#cec0a0`,bd3:`#b2a482`,ln:`#9e8e6e`,star:`#786848`,topB:`#5a4c34`,leftB:`#3a301e`,rightB:`#241c10`,topW:`#fff8e4`,leftW:`#dcd0b4`,rightW:`#bcae92`,edge:`#342a18`,block1:`#b2a482`,block2:`#c2b492`,sun:`#fff4d0`,vig:`#544830`,ring:`#d8b060`,swatch:`#7e6e4e`,pageBg:`#3a3222`,accent:`#b8a478`}}},{key:`spire`,build:(e,t,r,i)=>{let a=t=>`${e}-${t}`,o=({x:e,y:t,r:n,player:r,isLast:a})=>{let o=r===1?i.cardB:i.cardW,s=r===1?i.inkB:i.inkW,c=n*.94,l=``;return l+=`<rect x="${(e-c).toFixed(1)}" y="${(t-c*1.12).toFixed(1)}"
              width="${(c*2).toFixed(1)}" height="${(c*2.24).toFixed(1)}"
              rx="${(n*.16).toFixed(1)}" fill="${o}" stroke="${s}" stroke-width="${(n*.15).toFixed(2)}"/>`,l+=`<rect x="${(e-c*.84).toFixed(1)}" y="${(t-c*.94).toFixed(1)}"
              width="${(c*1.68).toFixed(1)}" height="${(c*1.88).toFixed(1)}"
              rx="${(n*.1).toFixed(1)}" fill="none" stroke="${i.gold}"
              stroke-width="${(n*.08).toFixed(2)}" opacity=".85"/>`,l+=r===1?`<path d="M${e.toFixed(1)} ${(t-c*.56).toFixed(1)}v${(c*.9).toFixed(1)}
                   M${(e-c*.3).toFixed(1)} ${(t-c*.2).toFixed(1)}h${(c*.6).toFixed(1)}"
                stroke="${i.gold}" stroke-width="${(n*.11).toFixed(2)}" stroke-linecap="round" fill="none"/>`:`<path d="M${e.toFixed(1)} ${(t-c*.5).toFixed(1)}
                   l${(c*.46).toFixed(1)} ${(c*.3).toFixed(1)}
                   v${(c*.42).toFixed(1)}
                   l${(-c*.46).toFixed(1)} ${(c*.3).toFixed(1)}
                   l${(-c*.46).toFixed(1)} ${(-c*.3).toFixed(1)}
                   v${(-c*.42).toFixed(1)}Z"
                fill="none" stroke="${s}" stroke-width="${(n*.1).toFixed(2)}" stroke-linejoin="round"/>`,a&&(l+=`<rect x="${(e-c-3).toFixed(1)}" y="${(t-c*1.12-3).toFixed(1)}"
                width="${(c*2+6).toFixed(1)}" height="${(c*2.24+6).toFixed(1)}"
                rx="${(n*.2).toFixed(1)}" fill="none" stroke="${i.ring}" stroke-width="2.6"/>`),l;},s=r.key===`day`?e=>` class="${a(e)}"`:()=>``;t({name:`纸牌木刻 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.cardB,"--st-white":i.cardW,"--ui-accent":i.accent,"--bd-radius":`8px`},defs:`
        <filter id="${a(`wob2`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="53" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${n(a,{slope:`.1`,seed:47,bf:`.7`})}
        <linearGradient id="${a(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${i.bd1}"/><stop offset=".6" stop-color="${i.bd2}"/>
          <stop offset="1" stop-color="${i.bd3}"/>
        </linearGradient>
        <radialGradient id="${a(`torch`)}" cx="50%" cy="34%" r="58%">
          <stop offset="0" stop-color="${i.gold}" stop-opacity=".26"/>
          <stop offset="1" stop-color="${i.gold}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`vig`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".7"/>
        </radialGradient>
      `,boardFill:`url(#${a(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${a(`base`)})"/>
        <rect${s(`sweep`)} width="620" height="620" fill="url(#${a(`torch`)})"/>
        <rect x="14" y="14" width="592" height="592" rx="6" fill="none"
              stroke="${i.gold}" stroke-width="3" opacity=".55"/>
        <rect x="24" y="24" width="572" height="572" rx="4" fill="none"
              stroke="${i.gold2}" stroke-width="1.4" opacity=".45"/>
        <rect width="620" height="620" filter="url(#${a(`grain`)})" opacity=".55"/>
        <rect width="620" height="620" fill="url(#${a(`vig`)})"/>
      `,lineStroke:i.gold,lineW:1.8,lineOpacity:.34,lineFilter:a(`wob2`),starFill:i.star,starR:5,starOpacity:.85,stone:o,css:``,boardMotions:r.key===`day`?[{id:`bmo-indie-spire-day`,name:`暖日横扫`,desc:`一团日光从牌桌这侧缓缓掠到那侧，来回不停`,css:e=>`
          /* 光斑的位移**可以大于常规 8px**：它没有形、只有亮，边界是径向渐变自己糊
             出来的（r=58% 处已归零），横扫时不会像"物体挪位"那样露馅。
             真正兜住"不抢戏"的是速度：24s 走完 80px ≈ 3.3px/s，一眼看不出在跑。
             ⚠ 别学物体那样 ±0 起跳——alternate 从 -40px 起步，均值正好是原画位置。 */
          @keyframes ${e}-sweep{
            from { transform: translateX(-40px) }
            to   { transform: translateX(40px) }
          }
          #board .${a(`sweep`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-sweep 24s ease-in-out infinite alternate;
          }
          ${d(`#board .${a(`sweep`)}`)}
        `}]:[]});},pal:{day:{bd1:`#5a4630`,bd2:`#3d2f1e`,bd3:`#2a2014`,ln:`#c9a24a`,star:`#e8c060`,cardB:`#2a1c14`,cardW:`#f0e4c8`,inkB:`#0f0a06`,inkW:`#3a2c1c`,gold:`#c9a24a`,gold2:`#8a6a2a`,ring:`#e8a020`,swatch:`#c9a24a`,pageBg:`#181008`,accent:`#c9a24a`},rain:{bd1:`#3a4a54`,bd2:`#28343c`,bd3:`#1a242a`,ln:`#8fb0c0`,star:`#b8d8e8`,cardB:`#1c2830`,cardW:`#e0ecf2`,inkB:`#0a1218`,inkW:`#2a3a44`,gold:`#7fa8c0`,gold2:`#4a6a80`,ring:`#a0d0e8`,swatch:`#8fb0c0`,pageBg:`#101820`,accent:`#8fb0c0`},night:{bd1:`#3a3050`,bd2:`#28203a`,bd3:`#1a1428`,ln:`#9a8ad0`,star:`#d0c0ff`,cardB:`#1e1638`,cardW:`#e4e0f8`,inkB:`#0c0820`,inkW:`#2e2a50`,gold:`#a090e0`,gold2:`#5a5090`,ring:`#c0b0ff`,swatch:`#9a8ad0`,pageBg:`#12102a`,accent:`#9a8ad0`},snow:{bd1:`#5a6470`,bd2:`#3e4650`,bd3:`#2a3038`,ln:`#c0d0dc`,star:`#f0f8ff`,cardB:`#28323a`,cardW:`#ffffff`,inkB:`#101820`,inkW:`#3a4650`,gold:`#a8c0d4`,gold2:`#5f7888`,ring:`#e0f0ff`,swatch:`#c0d0dc`,pageBg:`#1a2026`,accent:`#c0d0dc`},ember:{bd1:`#5a3020`,bd2:`#3d2014`,bd3:`#2a140c`,ln:`#e08050`,star:`#ffb070`,cardB:`#2a0e08`,cardW:`#ffd8b8`,inkB:`#140604`,inkW:`#4a2418`,gold:`#ffa040`,gold2:`#a06020`,ring:`#ffc060`,swatch:`#e08050`,pageBg:`#180a06`,accent:`#e08050`},moss:{bd1:`#46543a`,bd2:`#303c28`,bd3:`#1e2818`,ln:`#a0d060`,star:`#d0f090`,cardB:`#1e2c16`,cardW:`#e8f4d0`,inkB:`#0c1408`,inkW:`#2e4020`,gold:`#90c050`,gold2:`#4a6a28`,ring:`#c0e080`,swatch:`#a0d060`,pageBg:`#121a0c`,accent:`#a0d060`},ink:{bd1:`#4a4a4e`,bd2:`#323236`,bd3:`#222226`,ln:`#c0c0c8`,star:`#e8e8f0`,cardB:`#1a1a1e`,cardW:`#f4f4f8`,inkB:`#08080a`,inkW:`#323238`,gold:`#a8a8b0`,gold2:`#5a5a62`,ring:`#d8d8e0`,swatch:`#c0c0c8`,pageBg:`#161618`,accent:`#c0c0c8`},dusk:{bd1:`#54324e`,bd2:`#382038`,bd3:`#261428`,ln:`#e070c0`,star:`#ffa8e0`,cardB:`#2a0e28`,cardW:`#ffe0f4`,inkB:`#140418`,inkW:`#4a1e44`,gold:`#e060b0`,gold2:`#8a3068`,ring:`#ff90d0`,swatch:`#e070c0`,pageBg:`#1a0c1e`,accent:`#e070c0`},sea:{bd1:`#1a3a30`,bd2:`#122a22`,bd3:`#0a1c16`,ln:`#40b088`,star:`#70e0a8`,cardB:`#08221a`,cardW:`#d4f4e4`,inkB:`#041410`,inkW:`#1e4034`,gold:`#30a878`,gold2:`#1a5f48`,ring:`#70e0a8`,swatch:`#40b088`,pageBg:`#061612`,accent:`#40b088`},sand:{bd1:`#e6dabc`,bd2:`#d2c4a2`,bd3:`#b8aa88`,ln:`#a49474`,star:`#7e6e4e`,cardB:`#3a2e1c`,cardW:`#fff6e0`,inkB:`#1c1408`,inkW:`#4a3e28`,gold:`#c0a868`,gold2:`#8a7a4a`,ring:`#e0c890`,swatch:`#d2c4a2`,pageBg:`#3a3220`,accent:`#c0a868`}}},{key:`papers`,build:(e,t,r,i)=>{let a=t=>`${e}-${t}`;t({name:`灰证词卷 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.photoB,"--st-white":i.photoW,"--ui-accent":i.stamp,"--bd-radius":`4px`},defs:`
        ${n(a,{slope:`.08`,seed:59,bf:`.9`})}
        <linearGradient id="${a(`base`)}" x1="0" y1="0" x2=".3" y2="1">
          <stop offset="0" stop-color="${i.bd1}"/><stop offset=".6" stop-color="${i.bd2}"/>
          <stop offset="1" stop-color="${i.bd3}"/>
        </linearGradient>
        <radialGradient id="${a(`vig`)}" cx="50%" cy="50%" r="78%">
          <stop offset=".58" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${i.vig}" stop-opacity=".3"/>
        </radialGradient>
      `,boardFill:`url(#${a(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${a(`base`)})"/>
        <rect x="16" y="16" width="588" height="588" fill="none"
              stroke="${i.rule}" stroke-width="2" opacity=".6"/>
        <rect x="26" y="26" width="568" height="568" fill="none"
              stroke="${i.rule2}" stroke-width="1" opacity=".5"/>
        <g stroke="${i.rule2}" stroke-width="1" opacity=".55">
          <path d="M470 26v56M470 82h124"/>
          <path d="M26 560h150M26 578h110"/>
        </g>
        <rect width="620" height="620" filter="url(#${a(`grain`)})" opacity=".48"/>
        <rect width="620" height="620" fill="url(#${a(`vig`)})"/>
      `,lineStroke:i.ln,lineW:1.2,lineOpacity:.62,starFill:i.star,starR:3,starOpacity:.7,stone:({x:e,y:t,r:n,player:r,isLast:a})=>{let o=n*.96,s=r===1?i.photoB:i.photoW,c=r===1?i.silhB:i.silhW,l=``;l+=`<rect x="${(e-o*.82).toFixed(1)}" y="${(t-o).toFixed(1)}"
              width="${(o*1.64).toFixed(1)}" height="${(o*2).toFixed(1)}"
              fill="${i.frame}" stroke="${i.ink}" stroke-width="${(n*.1).toFixed(2)}"/>`,l+=`<rect x="${(e-o*.66).toFixed(1)}" y="${(t-o*.84).toFixed(1)}"
              width="${(o*1.32).toFixed(1)}" height="${(o*1.5).toFixed(1)}"
              fill="${s}"/>`;let u=t-o*.3,d=o*.22;return l+=`<circle cx="${e.toFixed(1)}" cy="${u.toFixed(1)}" r="${d.toFixed(2)}" fill="${c}"/>`,l+=`<path d="M${(e-o*.42).toFixed(1)} ${(t+o*.66).toFixed(1)}
                 q${(o*.42).toFixed(1)} ${(-o*.5).toFixed(1)} ${(o*.84).toFixed(1)} 0Z"
              fill="${c}"/>`,l+=`<path d="M${(e-o*.6).toFixed(1)} ${(t+o*.78).toFixed(1)}
                 h${(o*1.2).toFixed(1)}
                 M${(e-o*.6).toFixed(1)} ${(t+o*.9).toFixed(1)}h${(o*.8).toFixed(1)}"
              stroke="${i.rule}" stroke-width="${(n*.06).toFixed(2)}" fill="none"/>`,r===2&&(l+=`<circle cx="${(e+o*.3).toFixed(1)}" cy="${(t+o*.36).toFixed(1)}"
                r="${(o*.3).toFixed(2)}" fill="none" stroke="${i.stamp}"
                stroke-width="${(n*.11).toFixed(2)}" opacity=".8"/>`),a&&(l+=`<rect x="${(e-o*.82-3).toFixed(1)}" y="${(t-o-3).toFixed(1)}"
                width="${(o*1.64+6).toFixed(1)}" height="${(o*2+6).toFixed(1)}"
                fill="none" stroke="${i.stamp}" stroke-width="2.4"/>`),l;},css:``});},pal:{day:{bd1:`#e8e2d0`,bd2:`#d6cfba`,bd3:`#c2b9a0`,ln:`#8a8674`,star:`#4a4a40`,frame:`#f4f2e8`,photoB:`#6a6458`,photoW:`#d4cec0`,silhB:`#2a2820`,silhW:`#74705f`,rule:`#a09a86`,rule2:`#b4ae9a`,ink:`#3a382e`,stamp:`#b8352a`,vig:`#3a382c`,swatch:`#8a8674`,pageBg:`#262420`,accent:`#b8352a`},rain:{bd1:`#ccd6dc`,bd2:`#b4c2ca`,bd3:`#9aaab4`,ln:`#6f8494`,star:`#3a4a58`,frame:`#e4ecf0`,photoB:`#4a5a66`,photoW:`#c0ccd4`,silhB:`#1c2a34`,silhW:`#5f7482`,rule:`#8fa2b0`,rule2:`#a4b6c2`,ink:`#28343c`,stamp:`#a83828`,vig:`#2a3a44`,swatch:`#6f8494`,pageBg:`#1c262c`,accent:`#a83828`},night:{bd1:`#4a4c60`,bd2:`#3a3c4e`,bd3:`#2c2e3e`,ln:`#7a7c94`,star:`#c0c4dc`,frame:`#5a5c70`,photoB:`#2e3044`,photoW:`#8a8ea8`,silhB:`#181a2a`,silhW:`#5f6480`,rule:`#6a6c84`,rule2:`#7a7c94`,ink:`#181a26`,stamp:`#c04030`,vig:`#0e1018`,swatch:`#7a7c94`,pageBg:`#181a24`,accent:`#c04030`},snow:{bd1:`#eef2f6`,bd2:`#dde4ea`,bd3:`#c8d2da`,ln:`#93a4b0`,star:`#4a5a66`,frame:`#ffffff`,photoB:`#5a6670`,photoW:`#dce4ea`,silhB:`#2a323a`,silhW:`#6a7680`,rule:`#a8b6c0`,rule2:`#bcc8d2`,ink:`#3a444c`,stamp:`#b03828`,vig:`#3a4650`,swatch:`#93a4b0`,pageBg:`#28323a`,accent:`#b03828`},ember:{bd1:`#dcc4a8`,bd2:`#c6a888`,bd3:`#ae8c68`,ln:`#8a6c4c`,star:`#4a3020`,frame:`#ecd8c0`,photoB:`#6a4a34`,photoW:`#d8be9e`,silhB:`#2a1a10`,silhW:`#7a5c40`,rule:`#a08360`,rule2:`#b4987a`,ink:`#3a2618`,stamp:`#c03820`,vig:`#3a2414`,swatch:`#8a6c4c`,pageBg:`#2a1e14`,accent:`#c03820`},moss:{bd1:`#d4dcc4`,bd2:`#bec8ac`,bd3:`#a4b090`,ln:`#7a8a68`,star:`#3e4a30`,frame:`#e6ecd8`,photoB:`#546048`,photoW:`#c8d0b8`,silhB:`#242c1a`,silhW:`#64705a`,rule:`#93a080`,rule2:`#a6b294`,ink:`#323a28`,stamp:`#a83a28`,vig:`#2e381f`,swatch:`#7a8a68`,pageBg:`#20261a`,accent:`#a83a28`},ink:{bd1:`#d8d8d8`,bd2:`#c4c4c4`,bd3:`#aaaaaa`,ln:`#7a7a7a`,star:`#3a3a3a`,frame:`#ececec`,photoB:`#5a5a5a`,photoW:`#c8c8c8`,silhB:`#1e1e1e`,silhW:`#6a6a6a`,rule:`#8e8e8e`,rule2:`#a2a2a2`,ink:`#2e2e2e`,stamp:`#b03030`,vig:`#2a2a2a`,swatch:`#7a7a7a`,pageBg:`#1e1e1e`,accent:`#b03030`},dusk:{bd1:`#e0d0dc`,bd2:`#cbb8c8`,bd3:`#b4a0b0`,ln:`#8f7a8a`,star:`#4a3446`,frame:`#f0e4ee`,photoB:`#6a5060`,photoW:`#d4c2d0`,silhB:`#2c1c28`,silhW:`#76607a`,rule:`#a08c9c`,rule2:`#b49eae`,ink:`#3c2c38`,stamp:`#b03040`,vig:`#3a2834`,swatch:`#8f7a8a`,pageBg:`#241a22`,accent:`#b03040`},sea:{bd1:`#c2ded0`,bd2:`#a4c4b4`,bd3:`#86a896`,ln:`#6c9280`,star:`#2e4a3c`,frame:`#d6ece0`,photoB:`#3a5a4a`,photoW:`#b8ccbe`,silhB:`#142e22`,silhW:`#507868`,rule:`#84a494`,rule2:`#98b8a8`,ink:`#243c30`,stamp:`#a83830`,vig:`#22402f`,swatch:`#6c9280`,pageBg:`#16281f`,accent:`#a83830`},sand:{bd1:`#f0ead8`,bd2:`#e4dcc4`,bd3:`#d0c6ac`,ln:`#a89c80`,star:`#6a5e48`,frame:`#fbf7ec`,photoB:`#7a6c54`,photoW:`#e0d6c0`,silhB:`#3a3020`,silhW:`#8a7c64`,rule:`#b8ac94`,rule2:`#c8bca6`,ink:`#4a3e2c`,stamp:`#b03428`,vig:`#4a4030`,swatch:`#a89c80`,pageBg:`#3a3428`,accent:`#b03428`}}},{key:`obradinn`,build:(e,t,n,r)=>{let i=t=>`${e}-${t}`;t({name:`一比特抖动 · ${n.label}`,swatch:r.fg,pageBg:r.pageBg,vars:{"--bd-bg":r.bg,"--bd-line":r.fg,"--bd-star":r.fg,"--st-black":r.fg,"--st-white":r.paper,"--ui-accent":r.fg,"--bd-radius":`2px`},defs:`
        ${s(i,`d1`,{fg:r.fg,bg:r.bg,density:.14,cell:4})}
        ${s(i,`d2`,{fg:r.fg,bg:r.bg,density:.3,cell:4})}
        ${s(i,`d3`,{fg:r.fg,bg:r.bg,density:.5,cell:4})}
        ${s(i,`d4`,{fg:r.fg,bg:r.bg,density:.68,cell:4})}
        ${s(i,`d9`,{fg:r.fg,bg:r.fg,density:1,cell:4})}
        
        ${s(i,`sw`,{fg:r.fg,bg:r.paper,density:.18,cell:4})}
        ${s(i,`swIn`,{fg:r.fg,bg:r.paper,density:.36,cell:4})}
      `,boardFill:`url(#${i(`d1`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${i(`d1`)})"/>
        <rect x="0" y="0" width="620" height="150" fill="url(#${i(`d3`)})" opacity=".8"/>
        <rect x="0" y="470" width="620" height="150" fill="url(#${i(`d3`)})" opacity=".8"/>
        <rect x="0" y="0" width="150" height="620" fill="url(#${i(`d3`)})" opacity=".8"/>
        <rect x="470" y="0" width="150" height="620" fill="url(#${i(`d3`)})" opacity=".8"/>
      `,lineStroke:r.fg,lineW:1,lineOpacity:1,starFill:r.fg,starR:2.6,starOpacity:1,stone:({x:e,y:t,r:n,player:a,isLast:o})=>{let s=a===1,c=``;return c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n.toFixed(1)}"
              fill="url(#${i(s?`d9`:`sw`)})"/>`,s||(c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n*.58).toFixed(1)}"
                fill="url(#${i(`swIn`)})"/>`),c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n.toFixed(1)}"
              fill="none" stroke="${r.fg}" stroke-width="${(n*(s?.1:.14)).toFixed(2)}"/>`,o&&(c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+3.5).toFixed(1)}"
                fill="none" stroke="${r.fg}" stroke-width="2" stroke-dasharray="3 3"/>`),c;},css:``});},pal:{day:{fg:`#1a1206`,bg:`#e8dcc0`,paper:`#fdf8ec`,pageBg:`#181210`},rain:{fg:`#0e1a22`,bg:`#ccdae2`,paper:`#f2f8fb`,pageBg:`#101a20`},night:{fg:`#080c1e`,bg:`#1a2246`,paper:`#c8d4f4`,pageBg:`#06081a`},snow:{fg:`#1c2a34`,bg:`#f0f6fa`,paper:`#ffffff`,pageBg:`#161e24`},ember:{fg:`#240c04`,bg:`#e8c0a0`,paper:`#fff0dc`,pageBg:`#1a0c08`},moss:{fg:`#141f0c`,bg:`#d0dcb8`,paper:`#f4fae4`,pageBg:`#121a0e`},ink:{fg:`#0d0d0d`,bg:`#e8e4d8`,paper:`#ffffff`,pageBg:`#141414`},dusk:{fg:`#2a0e28`,bg:`#e4c8dc`,paper:`#fdf0f8`,pageBg:`#1c0e1a`},sea:{fg:`#04181f`,bg:`#bcdce4`,paper:`#ecf8fb`,pageBg:`#08161c`},sand:{fg:`#241a08`,bg:`#e4d4b0`,paper:`#fbf4e0`,pageBg:`#1a1408`}}},{key:`pentiment`,build:(e,t,r,i)=>{let a=t=>`${e}-${t}`;t({name:`手抄谜案 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.crestA,"--st-white":i.crestB,"--ui-accent":i.crestB,"--bd-radius":`6px`},defs:`
        <filter id="${a(`wob2`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="67" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${n(a,{slope:`.11`,seed:71,bf:`.65`})}
        <linearGradient id="${a(`base`)}" x1="0" y1="0" x2=".3" y2="1">
          <stop offset="0" stop-color="${i.bd1}"/><stop offset=".6" stop-color="${i.bd2}"/>
          <stop offset="1" stop-color="${i.bd3}"/>
        </linearGradient>
        <radialGradient id="${a(`vig`)}" cx="50%" cy="48%" r="76%">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${i.vig}" stop-opacity=".34"/>
        </radialGradient>
      `,boardFill:`url(#${a(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${a(`base`)})"/>
        <rect x="20" y="20" width="580" height="580" fill="none"
              stroke="${i.rule}" stroke-width="2.4" opacity=".7"/>
        <rect x="30" y="30" width="560" height="560" fill="none"
              stroke="${i.rule2}" stroke-width="1" opacity=".55"/>
        <g>
          <rect x="30" y="30" width="46" height="46" fill="${i.initA}" opacity=".78"/>
          <rect x="544" y="30" width="46" height="46" fill="${i.initB}" opacity=".78"/>
          <rect x="30" y="544" width="46" height="46" fill="${i.initB}" opacity=".78"/>
          <rect x="544" y="544" width="46" height="46" fill="${i.initA}" opacity=".78"/>
          <path d="M42 66V44h10M66 42h10v22M554 66V44h10M578 42h10v22
                   M42 554v22h10M66 578h10v-22M554 554v22h10M578 578h10v-22"
                stroke="${i.gold}" stroke-width="2.4" fill="none"/>
        </g>
        <g stroke="${i.initB}" stroke-width="1.4" opacity=".5" fill="none">
          <path d="M96 40h34M140 40h22M172 40h46"/>
          <path d="M96 582h28M134 582h40"/>
        </g>
        <rect width="620" height="620" filter="url(#${a(`grain`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${a(`vig`)})"/>
      `,lineStroke:i.ln,lineW:1.2,lineOpacity:.6,starFill:i.star,starR:3.4,starOpacity:.8,stone:({x:e,y:t,r:n,player:r,isLast:a})=>{let o=r===1?i.crestA:i.crestB,s=r===1?i.markA:i.markB,c=r===1?i.rimA:i.rimB,l=``;return l+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n.toFixed(1)}"
              fill="${o}" stroke="${c}" stroke-width="${(n*.14).toFixed(2)}"/>`,l+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n*.82).toFixed(1)}"
              fill="none" stroke="${s}" stroke-width="${(n*.06).toFixed(2)}" opacity=".7"/>`,l+=r===1?`<path d="M${e.toFixed(1)} ${(t-n*.5).toFixed(1)}v${(n*1).toFixed(1)}
                   M${(e-n*.4).toFixed(1)} ${(t-n*.08).toFixed(1)}h${(n*.8).toFixed(1)}"
                stroke="${s}" stroke-width="${(n*.17).toFixed(2)}" stroke-linecap="square" fill="none"/>`:`<path d="M${e.toFixed(1)} ${(t-n*.5).toFixed(1)}
                   q${(n*.3).toFixed(1)} ${(n*.16).toFixed(1)} ${(n*.22).toFixed(1)} ${(n*.44).toFixed(1)}
                   q${(n*.02).toFixed(1)} ${(n*.26).toFixed(1)} ${(-n*.22).toFixed(1)} ${(n*.4).toFixed(1)}
                   q${(-n*.24).toFixed(1)} ${(-n*.14).toFixed(1)} ${(-n*.22).toFixed(1)} ${(-n*.4).toFixed(1)}
                   q${(-n*.08).toFixed(1)} ${(-n*.28).toFixed(1)} ${(n*.22).toFixed(1)} ${(-n*.44).toFixed(1)}Z"
                fill="${s}" opacity=".98"/>`,a&&(l+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+4).toFixed(1)}"
                fill="none" stroke="${i.gold}" stroke-width="2.4"/>`),l;},css:``});},pal:{day:{bd1:`#ece0c6`,bd2:`#e0d2b4`,bd3:`#cdbd9c`,ln:`#9a8a68`,star:`#7a6a4a`,crestA:`#5a1c12`,crestB:`#7f9cd8`,markA:`#c9a24a`,markB:`#fbfdff`,rimA:`#3a1208`,rimB:`#2a3a68`,gold:`#c9a24a`,initA:`#3a4a72`,initB:`#8a3a2a`,rule:`#8a7a5a`,rule2:`#a89468`,vig:`#4a3a20`,swatch:`#b8352a`,pageBg:`#2a2418`,accent:`#b8352a`},rain:{bd1:`#d6dce0`,bd2:`#c2ccd2`,bd3:`#aab8c0`,ln:`#7a8c98`,star:`#5a6c78`,crestA:`#1e3a4a`,crestB:`#8fb8cc`,markA:`#a8d0e0`,markB:`#ffffff`,rimA:`#0e2430`,rimB:`#3a5a6c`,gold:`#7fa8bc`,initA:`#2a4a5c`,initB:`#8a4a3a`,rule:`#8fa2ae`,rule2:`#a4b6c0`,vig:`#3a4a54`,swatch:`#4a7a94`,pageBg:`#1e2a30`,accent:`#4a7a94`},night:{bd1:`#3c3a52`,bd2:`#302e44`,bd3:`#242236`,ln:`#7a7698`,star:`#c0bce0`,crestA:`#5a1c3a`,crestB:`#a8b4e8`,markA:`#e8b0c8`,markB:`#ffffff`,rimA:`#38101f`,rimB:`#5a6494`,gold:`#c0a860`,initA:`#3a3a68`,initB:`#7a3a5a`,rule:`#6a6688`,rule2:`#7a7698`,vig:`#141228`,swatch:`#a8b4e8`,pageBg:`#1a1828`,accent:`#c07090`},snow:{bd1:`#f0f4f6`,bd2:`#e2e8ec`,bd3:`#d0dae0`,ln:`#93a4b0`,star:`#5a6c78`,crestA:`#4a2418`,crestB:`#96b4d0`,markA:`#d8c090`,markB:`#ffffff`,rimA:`#2e140c`,rimB:`#44607a`,gold:`#b8c4a8`,initA:`#3a5470`,initB:`#8a4238`,rule:`#a8b6c0`,rule2:`#bcc8d2`,vig:`#4a5a64`,swatch:`#6a94b8`,pageBg:`#28343c`,accent:`#6a94b8`},ember:{bd1:`#e0c8a8`,bd2:`#d0b490`,bd3:`#ba9c78`,ln:`#9a7a54`,star:`#7a5a38`,crestA:`#5a1c10`,crestB:`#c89a6a`,markA:`#f0c060`,markB:`#fff4dc`,rimA:`#380e06`,rimB:`#8a6038`,gold:`#e8b050`,initA:`#7a4a2a`,initB:`#9a3a20`,rule:`#a08760`,rule2:`#b89c78`,vig:`#4a2c14`,swatch:`#c05a28`,pageBg:`#2c1c10`,accent:`#c05a28`},moss:{bd1:`#dfe4ce`,bd2:`#cdd4b8`,bd3:`#b8c2a0`,ln:`#8a9670`,star:`#66744e`,crestA:`#2a3018`,crestB:`#a8c088`,markA:`#d8e0a0`,markB:`#ffffff`,rimA:`#161c0c`,rimB:`#5f7450`,gold:`#b0b868`,initA:`#3e5434`,initB:`#8a4838`,rule:`#94a07c`,rule2:`#a8b490`,vig:`#39442a`,swatch:`#6a8a4a`,pageBg:`#1e2416`,accent:`#6a8a4a`},ink:{bd1:`#dedede`,bd2:`#cccccc`,bd3:`#b4b4b4`,ln:`#8a8a8a`,star:`#666666`,crestA:`#26262a`,crestB:`#b4b4ba`,markA:`#d8d8dc`,markB:`#ffffff`,rimA:`#121214`,rimB:`#6a6a70`,gold:`#a0a0a4`,initA:`#3a3a40`,initB:`#6a6a70`,rule:`#969696`,rule2:`#a8a8a8`,vig:`#3a3a3e`,swatch:`#6a6a70`,pageBg:`#1e1e20`,accent:`#8a8a90`},dusk:{bd1:`#ecd8e4`,bd2:`#dcc4d4`,bd3:`#c6aebe`,ln:`#a07f94`,star:`#7a5a70`,crestA:`#4a1230`,crestB:`#c0a4d0`,markA:`#e8b0c0`,markB:`#ffffff`,rimA:`#2e0a20`,rimB:`#6f5480`,gold:`#c8a860`,initA:`#4a3a68`,initB:`#8a3a58`,rule:`#a890a0`,rule2:`#bca4b4`,vig:`#4a2a3e`,swatch:`#a05a84`,pageBg:`#26182a`,accent:`#a05a84`},sea:{bd1:`#c6e2d4`,bd2:`#a8c8b8`,bd3:`#8cac9a`,ln:`#6e9480`,star:`#465e50`,crestA:`#0a3428`,crestB:`#8cc8a8`,markA:`#a8e4cc`,markB:`#ffffff`,rimA:`#04201a`,rimB:`#3c6a56`,gold:`#78b098`,initA:`#1e5442`,initB:`#8a4a3a`,rule:`#84a494`,rule2:`#98b8a8`,vig:`#264438`,swatch:`#2e8060`,pageBg:`#122420`,accent:`#2e8060`},sand:{bd1:`#e8dcc0`,bd2:`#d6c8a8`,bd3:`#bfae8c`,ln:`#947f5e`,star:`#6e5c40`,crestA:`#4a2410`,crestB:`#b09c6c`,markA:`#e0b860`,markB:`#fff6e0`,rimA:`#2c1408`,rimB:`#6f5f3c`,gold:`#d0a848`,initA:`#5a4a2e`,initB:`#8e3f28`,rule:`#a08c68`,rule2:`#b4a080`,vig:`#443620`,swatch:`#9a7038`,pageBg:`#241c0e`,accent:`#9a7038`}}}];for(let t of p)for(let n of f){let r=`indie-${t.key}-${n.key}`,i=t.pal[n.key];if(!i)continue;let{push:a}=e(r);t.build(r,a,n,i);}})(),rt=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,rt.push(t);}}),t=e=>46+e*37.714285714285715,n=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},r=(e,{bf:t=`.016`,oct:n=2,seed:r=7,scale:i=2.4}={})=>`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${t}" numOctaves="${n}" seed="${r}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${i}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,i=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,a=(e,{slope:t=`.14`,seed:n=5,bf:r=`.8`}={})=>`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="2" seed="${n}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,o=(e,{color:t=`#2a2a3a`,gap:n=7,r=1.5,op:i=.5,fill:a=`circle`}={})=>`
    <pattern id="${e}" width="${n}" height="${n}" patternUnits="userSpaceOnUse">
      ${a===`circle`?`<circle cx="${n/2}" cy="${n/2}" r="${r}" fill="${t}" opacity="${i}"/>`:`<rect x="0" y="0" width="${n/2}" height="${n/2}" fill="${t}" opacity="${i}"/>`}
    </pattern>`,s=(e,{stroke:t=`#0d0d10`,w:n=1.1,op:r=.5,gap:i=6,angle:a=38,n:o=`hatch`}={})=>`
    <pattern id="${e(o)}" width="${i}" height="${i}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">
      <path d="M0 0V${i}" stroke="${t}" stroke-width="${n}" opacity="${r}"/>
    </pattern>`,c=(e,{color:t=`#f2efe6`,w:r=1.4,op:i=.55,gap:a=9,len:o=5,seed:s=17}={})=>{let c=n(s),l=``;for(let e=0;e<5;e+=1){let e=c()*a,n=c()*a,s=o*(.5+c());l+=`<path d="M${e.toFixed(1)} ${n.toFixed(1)}h${s.toFixed(1)}" stroke="${t}" stroke-width="${r}" opacity="${i}" stroke-linecap="round"/>`;}return`<pattern id="${e(`knife`)}" width="${a}" height="${a}" patternUnits="userSpaceOnUse">${l}</pattern>`;},l=e=>{let t=e.replace(`#`,``),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*n[0]+.7152*n[1]+.0722*n[2];},u=(e,t)=>Math.abs(l(e)-l(t))*100,d=(e,t,{tol:n=24}={})=>u(e,t)>=n?null:l(e)>l(t)?`rgba(18,20,26,.78)`:`rgba(240,238,230,.76)`,f=(e,t,r,i,{wob:a=.14,n:o=14}={})=>{let s=n(i),c=[];for(let n=0;n<o;n+=1){let i=n/o*Math.PI*2,l=r*(1-a/2+s()*a);c.push([e+Math.cos(i)*l,t+Math.sin(i)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},p=(e,t,r,i,a=.16,o=22)=>{let s=n(i),c=[];for(let n=0;n<o;n+=1){let i=n/o*Math.PI*2,l=r*(1-a/2+s()*a);c.push([e+Math.cos(i)*l,t+Math.sin(i)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},m=(e,t,r,i,a,o,{taper:s=.7}={})=>{let c=n(o),l=r-e,u=i-t,d=Math.hypot(l,u)||1,f=-u/d,p=l/d,m=[],h=[];for(let n=0;n<=14;n+=1){let r=n/14,i=a*(.25+.75*Math.sin(Math.PI*r)**s)*(.85+c()*.3),o=e+l*r,d=t+u*r,g=(c()-.5)*2.4,_=(c()-.5)*2.4;m.push([o+f*i+g,d+p*i+_]),h.push([o-f*i+g,d-p*i+_]);}let g=`M${m[0][0].toFixed(1)} ${m[0][1].toFixed(1)}`;for(let e=1;e<=14;e+=1)g+=`L${m[e][0].toFixed(1)} ${m[e][1].toFixed(1)}`;for(let e=14;e>=0;--e)g+=`L${h[e][0].toFixed(1)} ${h[e][1].toFixed(1)}`;return`${g}Z`;},h=(e=[70117,90221],{stroke:r=`#22222a`,jit:i=1.2,w0:a=1.5,w1:o=.7,tag:s=null,over:c=null}={})=>{let[l,u]=e,d=``,f=0;for(let[e,p]of[[l,!1],[u,!0]]){let l=n(e),u=()=>(l()-.5)*i;for(let e=0;e<15;e+=1){let n=t(e),i=p?46:n+u(),m=p?n+u():46,h=p?310+u():310,g=p?n+u():310+u(),_=p?n+u():574,v=p?574:n+u(),y=a+l()*o,b=.82+l()*.18,x=`M${i.toFixed(1)} ${m.toFixed(1)} Q${h.toFixed(1)} ${g.toFixed(1)} ${_.toFixed(1)} ${v.toFixed(1)}`;d+=`<path d="${x}" fill="none" stroke="${r}" stroke-width="${y.toFixed(2)}"
                stroke-linecap="round" opacity="${b.toFixed(2)}"${s?s(f,b):``}/>`;for(let e of c||[])d+=`<path d="${x}" fill="none" stroke="${r}" stroke-width="${(y+e.w).toFixed(2)}"
                  stroke-linecap="round" opacity="${e.op}"${e.tag(f)}/>`;f+=1;}}return d;};{let{P:t,push:n}=e(`print-woodengrave`),o=`#0e0e12`,l=`#d8d2c4`,u=`#ece7dc`;n({name:`版画印刷 · 木口木刻`,swatch:`#1a1a22`,pageBg:`#141418`,vars:{"--bd-bg":o,"--bd-line":u,"--bd-star":u,"--st-black":`#05050a`,"--st-white":`#f2ede2`,"--ui-accent":`#8a8478`,"--bd-radius":`4px`},defs:`
        ${r(t(`wob`),{bf:`.022`,oct:2,seed:411,scale:1.6})}
        ${r(t(`wob2`),{bf:`.04`,oct:2,seed:433,scale:2.6})}
        ${a(t,{slope:`.12`,seed:71,bf:`.7`})}
        ${c(t,{color:u,w:1.1,op:.5,gap:8,len:5,seed:19})}
        ${s(t,{stroke:u,w:1,op:.42,gap:5,angle:30,n:`fine`})}
        <!-- 白线密度：三层不同疏密，叠出明暗层次 -->
        <pattern id="${t(`densA`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V4" stroke="${u}" stroke-width="0.8" opacity=".34"/>
        </pattern>
        <pattern id="${t(`densB`)}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V2.6" stroke="${u}" stroke-width="0.75" opacity=".42"/>
        </pattern>
        <pattern id="${t(`densC`)}" width="1.8" height="1.8" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V1.8" stroke="${u}" stroke-width="0.7" opacity=".5"/>
        </pattern>
        <radialGradient id="${t(`vig`)}" cx="48%" cy="46%" r="76%">
          <stop offset=".4" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".55"/>
        </radialGradient>
      `,boardFill:o,boardOverlay:`
        <rect width="620" height="620" fill="${o}"/>
        <!-- 四边留白：木口木刻常留一条纸边，压住整块的"闷" -->
        <rect x="14" y="14" width="592" height="592" fill="none" stroke="${l}" stroke-width="1.2" opacity=".22"/>
        <!-- 白线排布：外圈疏、中圈密、内圈更密 —— 造出向心的明暗 -->
        <rect x="30" y="30" width="560" height="560" fill="url(#${t(`densA`)})"/>
        <rect x="70" y="70" width="480" height="480" fill="url(#${t(`densB`)})"/>
        <!-- ⚠ plateFine：套色动效要搬它，故必须是**不带 filter** 的一层（见 boardMotions） -->
        <rect class="${t(`plateFine`)}" x="120" y="120" width="380" height="380" fill="url(#${t(`densC`)})" opacity=".7"/>
        <!-- 刀痕：不均匀的短白划，打破 pattern 的规整感 -->
        <rect class="${t(`plateKnife`)}" x="30" y="30" width="560" height="560" fill="url(#${t(`knife`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".4"/>
      `,lineStroke:u,lineW:.95,lineOpacity:.58,lineFilter:t(`wob`),starFill:u,starR:2.6,starOpacity:.72,frame:`<rect x="8" y="8" width="604" height="604" fill="none" stroke="${l}" stroke-width="2.4" opacity=".3"/>`,gridExtra:h([7011,9023],{stroke:u,jit:1,w0:.9,w1:.5,tag:(e,n)=>` class="${t(`contour`)}" style="--i:${e};--o:${n.toFixed(2)}"`,over:[{w:.7,op:0,tag:e=>` class="${t(`inkrun`)}" style="--i:${e}"`},{w:.45,op:0,tag:e=>` class="${t(`inkrun2`)}" style="--i:${e}"`},{w:.28,op:0,tag:e=>` class="${t(`inkrun3`)}" style="--i:${e}"`}]}),noStone:!0,stone:({x:e,y:n,r,player:i,isLast:a})=>{let s=Math.round(e*13+n*7+i*211),c=Math.round(e*13+n*7),p=i===1?`#05050a`:`#f2ede2`,m=d(p,o,{tol:26}),h=``;if(m&&(h+=`<path d="${f(e,n,r+1.2,c,{wob:.08})}" fill="none"
                  stroke="${m}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),h+=`<path d="${f(e,n,r,c,{wob:.1})}" fill="${p}"
                stroke="${i===1?`rgba(236,231,220,.55)`:`rgba(58,44,30,.4)`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,i===2)h+=`<path d="${f(e,n,r*.88,s+11,{wob:.14})}" fill="url(#${t(`densC`)})" opacity=".3"/>`;else for(let i=0;i<3;i+=1){let a=r*(.3+i*.2);h+=`<path d="M${(e-a).toFixed(1)} ${(n-a*.35).toFixed(1)}
                       a${a.toFixed(1)} ${a.toFixed(1)} 0 0 1 ${(a*.5).toFixed(1)} ${(-a*.72).toFixed(1)}"
                    fill="none" stroke="${u}" stroke-width="${(r*.07).toFixed(2)}"
                    opacity=".34" stroke-linecap="round" filter="url(#${t(`wob2`)})"/>`;}return a&&(h+=`<path d="${f(e,n,r+4.2,s+5,{wob:.1})}" fill="none"
                  stroke="${l}" stroke-width="2.1" opacity=".9" filter="url(#${t(`wob2`)})"/>`),h;},css:``,boardMotions:[{id:`bmo-print-woodengrave-flow`,name:`重墨缓走（线不断）`,desc:`30 条拓扑线保持连贯，只有一截下得更重的墨沿各自轨道爬过`,css:e=>`
          /* 轨道压淡到各线自身浓淡的 72%（--o 是 printGrid 逐条给的随机值，
             所以淡得均匀，不会把原来浓的线淡得比淡的线还淡）。
             只有这一档动效开着才生效：关掉/选「无」时这条规则不存在，画面回到原值。
             72% 而不是更狠的 62%：对比留小一点，轨道本身就不容易被看成断口。 */
          #board .${t(`contour`)}{ opacity: calc(var(--o) * .72) }
          /* 三层同心亮段，周期都是 300，所以速度一致、永远叠在一起。
             dashoffset 的**起点各差半个身位**（-身长/2），三层的中点才对得齐：
               核心 120 长 → 从 -60 起；中层 190 → -95；外层 250 → -125。
             对不齐的话三层一头对齐，凸起就是斜的，看着还是硬边。
             叠出来的强度剖面：250px 范围 +22% → 190px +45% → 120px 满，
             两端是渐强渐弱，不是一刀切 —— 这才是"墨的轻重在走"。 */
          @keyframes ${e}-run1{ from{stroke-dashoffset:-60}  to{stroke-dashoffset:-360} }
          @keyframes ${e}-run2{ from{stroke-dashoffset:-95}  to{stroke-dashoffset:-395} }
          @keyframes ${e}-run3{ from{stroke-dashoffset:-125} to{stroke-dashoffset:-425} }
          #board .${t(`inkrun`)},#board .${t(`inkrun2`)},#board .${t(`inkrun3`)}{
            opacity: 1;   /* 属性上是 0，靠这条点亮 —— 关动效就退回"没有这层" */
          }
          #board .${t(`inkrun`)} { stroke-dasharray: 120 180; animation: ${e}-run1 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          #board .${t(`inkrun2`)}{ stroke-dasharray: 190 110; animation: ${e}-run2 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          #board .${t(`inkrun3`)}{ stroke-dasharray: 250 50;  animation: ${e}-run3 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          /* 减少动态效果：撤掉三层亮段、轨道还原成原浓淡。
             ⚠ 不能只写 animation:none —— 那会留下三截冻住的粗墨，比不动更难看。 */
          @media (prefers-reduced-motion:reduce){
            #board .${t(`inkrun`)},#board .${t(`inkrun2`)},#board .${t(`inkrun3`)}{animation:none;opacity:0}
            #board .${t(`contour`)}{opacity:var(--o)}
          }
        `},{id:`bmo-print-woodengrave`,name:`套色微错位 · 呼吸`,desc:`刀痕与细白线两版各自极缓漂移，像印刷套准在呼吸`,css:e=>`
          @keyframes ${e}-regKnife{
            0%,100% { transform: translate(0,0) }
            32%     { transform: translate(1.2px,-0.8px) }
            66%     { transform: translate(-1.1px,0.9px) }
          }
          @keyframes ${e}-regFine{
            0%,100% { transform: translate(0,0) }
            38%     { transform: translate(-0.9px,0.6px) }
            72%     { transform: translate(0.8px,-0.5px) }
          }
          #board .${t(`plateKnife`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-regKnife 9s ease-in-out infinite;
          }
          #board .${t(`plateFine`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-regFine 11s ease-in-out infinite;
          }
          ${i(`#board .${t(`plateKnife`)},#board .${t(`plateFine`)}`)}
        `}]});}{let{P:t,push:n}=e(`print-nianhua`),i=`#f0e2c4`,o=`#1c1a16`,s=`#c8322a`,c=`#2f7a5a`;n({name:`版画印刷 · 木板年画`,swatch:`#c8322a`,pageBg:`#2a1e16`,vars:{"--bd-bg":i,"--bd-line":o,"--bd-star":s,"--st-black":`#241c14`,"--st-white":`#fbf3e2`,"--ui-accent":`#c8322a`,"--bd-radius":`6px`},defs:`
        ${r(t(`wob`),{bf:`.018`,oct:2,seed:511,scale:2})}
        ${r(t(`wob2`),{bf:`.035`,oct:2,seed:533,scale:3})}
        ${a(t,{slope:`.15`,seed:81,bf:`.68`})}
        <radialGradient id="${t(`vig`)}" cx="50%" cy="50%" r="74%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#3a2a18" stop-opacity=".42"/>
        </radialGradient>
      `,boardFill:i,boardOverlay:`
        <rect width="620" height="620" fill="${i}"/>
        <!-- 色块套印：四角吉祥色块。刻意偏移 2px 模拟"套印没对准" -->
        <g opacity=".92">
          <rect x="28" y="28" width="150" height="86" fill="${s}" transform="translate(1.8 -1.4)"/>
          <rect x="442" y="28" width="150" height="86" fill="${c}" transform="translate(-2.2 1.6)"/>
          <rect x="28" y="506" width="150" height="86" fill="#2a5a9a" transform="translate(-1.6 -1.8)"/>
          <rect x="442" y="506" width="150" height="86" fill="#e8b033" transform="translate(2.0 1.4)"/>
        </g>
        <!-- 吉祥纹：云纹与回纹，用粗线勾（年画的"开脸"线） -->
        <g fill="none" stroke="${o}" stroke-width="3.4" stroke-linecap="round" filter="url(#${t(`wob`)})">
          <!-- 左上云纹 -->
          <path d="M52 96c10-16 30-18 38-6 6-12 24-12 30 0 8-10 26-6 26 8"/>
          <path d="M52 112c14 10 34 10 48 2"/>
          <!-- 右上回纹 -->
          <path d="M470 60h84v40h-64v-20h44"/>
          <!-- 左下水纹 -->
          <path d="M48 552c12-12 28-12 40 0s28 12 40 0 28-12 40 0"/>
          <!-- 右下缠枝 -->
          <path d="M470 552c14-16 36-16 50 0M520 552c0-16 12-26 28-26"/>
        </g>
        <!-- 粗黑外框：年画的版框 -->
        <rect x="20" y="20" width="580" height="580" fill="none" stroke="${o}" stroke-width="5.5" filter="url(#${t(`wob`)})"/>
        <rect x="32" y="32" width="556" height="556" fill="none" stroke="${o}" stroke-width="2" opacity=".8" filter="url(#${t(`wob`)})"/>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:o,lineW:2.6,lineOpacity:.9,lineFilter:t(`wob`),starFill:s,starR:5.5,stone:({x:e,y:n,r,player:a,isLast:l})=>{let u=Math.round(e*13+n*7+a*211),p=a===1?`#241c14`:`#fbf3e2`,m=a===1?s:c,h=d(p,i,{tol:24}),g=``;return g+=`<path d="${f(e,n,r*1.06,u+3,{wob:.16})}" fill="${m}"
                opacity=".72" transform="translate(2.2 -1.8)"/>`,h&&(g+=`<path d="${f(e,n,r+1.2,u,{wob:.08})}" fill="none"
                  stroke="${h}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),g+=`<path d="${f(e,n,r,u,{wob:.11})}" fill="${p}"
                stroke="${o}" stroke-width="${(r*.26).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,g+=`<path d="M${(e-r*.38).toFixed(1)} ${(n+r*.46).toFixed(1)}
                   q${(r*.38).toFixed(1)} ${(r*.24).toFixed(1)} ${(r*.76).toFixed(1)} 0"
                fill="none" stroke="${m}"
                stroke-width="${(r*.17).toFixed(2)}" stroke-linecap="round"
                opacity=".9" filter="url(#${t(`wob2`)})"/>`,l&&(g+=`<path d="${f(e,n,r+4.5,u+5,{wob:.1})}" fill="none"
                  stroke="${s}" stroke-width="2.8" filter="url(#${t(`wob2`)})"/>`),g;},css:``});}{let{P:t,push:n}=e(`print-lianhuanhua`),i=`#e8dcc0`,o=`#3a342a`;n({name:`版画印刷 · 连环画册`,swatch:`#8a7a5a`,pageBg:`#241f18`,vars:{"--bd-bg":i,"--bd-line":o,"--bd-star":`#5a4a32`,"--st-black":`#2a241c`,"--st-white":`#faf4e6`,"--ui-accent":`#7a6a4a`,"--bd-radius":`3px`},defs:`
        ${r(t(`wob`),{bf:`.014`,oct:2,seed:611,scale:1.5})}
        ${r(t(`wob2`),{bf:`.03`,oct:2,seed:633,scale:2.2})}
        ${a(t,{slope:`.17`,seed:91,bf:`.62`})}
        <!-- 旧纸的斑：淡褐圆斑，模拟纸受潮 -->
        <radialGradient id="${t(`foxing`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#a08050" stop-opacity=".22"/>
          <stop offset="1" stop-color="#a08050" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${t(`wash`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#f2e8d0"/><stop offset=".55" stop-color="${i}"/>
          <stop offset="1" stop-color="#d8c8a4"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#4a3a22" stop-opacity=".38"/>
        </radialGradient>
      `,boardFill:`url(#${t(`wash`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`wash`)})"/>
        <!-- 纸受潮的"霉斑"：三块不规则淡褐 -->
        <ellipse cx="120" cy="150" rx="70" ry="52" fill="url(#${t(`foxing`)})"/>
        <ellipse cx="510" cy="470" rx="86" ry="60" fill="url(#${t(`foxing`)})"/>
        <ellipse cx="320" cy="560" rx="58" ry="38" fill="url(#${t(`foxing`)})" opacity=".7"/>
        <!-- 淡墨渲染：几笔远山似的淡影，只压在边角，不侵入落子区 -->
        <g fill="none" stroke="#7a6a4a" stroke-width="2.2" opacity=".2" filter="url(#${t(`wob`)})">
          <path d="M40 470c26-30 54-46 84-48 24 22 40 44 48 66"/>
          <path d="M470 96c22 24 34 48 36 72-24 6-48 4-72-6"/>
        </g>
        <!-- 页角编号：小人书右下角都有页码，这是它的签名之一 -->
        <g opacity=".5">
          <rect x="524" y="524" width="64" height="26" rx="2" fill="none" stroke="${o}" stroke-width="1.4"/>
          <text x="556" y="542" text-anchor="middle" font-size="15"
                font-family="Georgia,serif" fill="${o}">17</text>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".55"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:o,lineW:1,lineOpacity:.62,lineFilter:t(`wob`),starFill:`#5a4a32`,starR:3,starOpacity:.8,frame:`
        <rect x="10" y="10" width="600" height="600" fill="none" stroke="${o}" stroke-width="1.6" opacity=".42"/>
      `,gridExtra:h([7301,9407],{stroke:o,jit:1.4,w0:1,w1:.6}),stone:({x:e,y:n,r,player:a,isLast:s})=>{let c=Math.round(e*13+n*7+a*211),l=a===1?`#2a241c`:`#faf4e6`,u=d(l,i,{tol:24}),p=``;return u&&(p+=`<path d="${f(e,n,r+1.1,c,{wob:.08})}" fill="none"
                  stroke="${u}" stroke-width="${(r*.19).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),p+=`<path d="${f(e,n,r,c,{wob:.09})}" fill="${l}"
                stroke="${o}" stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,p+=`<path d="M${(e-r*.52).toFixed(1)} ${(n+r*.42).toFixed(1)}
                   q${(r*.5).toFixed(1)} ${(r*.22).toFixed(1)} ${(r*.96).toFixed(1)} ${(-r*.12).toFixed(1)}"
                fill="none" stroke="${a===1?`#8a7a5a`:`#b0a084`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linecap="round"
                opacity=".38" filter="url(#${t(`wob2`)})"/>`,s&&(p+=`<path d="${f(e,n,r+4.2,c+5,{wob:.1})}" fill="none"
                  stroke="#9a3a2a" stroke-width="2.2" opacity=".85" filter="url(#${t(`wob2`)})"/>`),p;},css:``});}{let{P:t,push:n}=e(`print-screenprint`),i=`#eeeae0`,o=`#e2483a`,s=`#1f3f8a`,c=`#e8b93a`;n({name:`版画印刷 · 丝网平色`,swatch:`#e2483a`,pageBg:`#1a1a1e`,vars:{"--bd-bg":i,"--bd-line":`#22222a`,"--bd-star":s,"--st-black":`#16161c`,"--st-white":`#faf7f0`,"--ui-accent":`#e2483a`,"--bd-radius":`2px`},defs:`
        ${r(t(`wob`),{bf:`.026`,oct:2,seed:711,scale:1.4})}
        ${r(t(`wob2`),{bf:`.045`,oct:2,seed:733,scale:2})}
        ${a(t,{slope:`.08`,seed:101,bf:`.85`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f4f1e8"/><stop offset="1" stop-color="#e6e1d4"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 大块纯色几何：丝网海报就是几个色版叠出来的。
             每块都偏移 2-3px —— 这就是"套印没对准"的签名。 -->
        <g>
          <path d="M0 0h620v150L0 96Z" fill="${o}" transform="translate(2.4 -1.8)"/>
          <path d="M0 620V470l180 46v104Z" fill="${s}" transform="translate(-2.8 2.2)"/>
          <path d="M620 620H430l52-130h138Z" fill="${c}" transform="translate(1.8 2.6)"/>
        </g>
        <!-- 色块硬边上的一线"漏印"：留白缝，是丝网最常见的瑕疵 -->
        <path d="M0 96L620 150" fill="none" stroke="${i}" stroke-width="2.4"/>
        <path d="M180 516L0 470" fill="none" stroke="${i}" stroke-width="2.2"/>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".3"/>
      `,lineStroke:`#22222a`,lineW:1.3,lineOpacity:.78,lineFilter:t(`wob`),starFill:s,starR:4.4,stone:({x:e,y:n,r,player:a,isLast:l})=>{let u=Math.round(e*13+n*7+a*211),p=a===1?`#16161c`:`#faf7f0`,m=a===1?o:s,h=d(p,i,{tol:22}),g=``;return g+=`<path d="${f(e,n,r*1.05,u+2,{wob:.12})}" fill="${m}"
                transform="translate(2.6 -2.0)" opacity=".9"/>`,h&&(g+=`<path d="${f(e,n,r+1,u,{wob:.07})}" fill="none"
                  stroke="${h}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),g+=`<path d="${f(e,n,r,u,{wob:.08})}" fill="${p}"
                stroke="${p===`#16161c`?`rgba(238,234,224,.4)`:`rgba(22,22,28,.5)`}"
                stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,g+=a===1?`<circle cx="${(e+r*.44).toFixed(1)}" cy="${(n+r*.4).toFixed(1)}"
                  r="${(r*.2).toFixed(2)}"
                  fill="${c}" transform="translate(1.4 -1.2)"/>`:`<path d="M${(e+r*.44).toFixed(1)} ${(n+r*.22).toFixed(1)}
                     L${(e+r*.66).toFixed(1)} ${(n+r*.6).toFixed(1)}
                     L${(e+r*.22).toFixed(1)} ${(n+r*.6).toFixed(1)}Z"
                  fill="${o}" transform="translate(-1.4 1.2)"/>`,l&&(g+=`<path d="${f(e,n,r+4.2,u+5,{wob:.09})}" fill="none"
                  stroke="${c}" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),g;},css:``});}{let{P:t,push:n}=e(`print-risograph`),i=`#f4f1e6`,s=`#ff5a4a`,c=`#2a5aa0`,l=`#3a9a6a`;n({name:`版画印刷 · 孔版噪点`,swatch:`#ff5a4a`,pageBg:`#1e1e22`,vars:{"--bd-bg":i,"--bd-line":`#3a3a48`,"--bd-star":c,"--st-black":`#1c1c26`,"--st-white":`#fbf8f0`,"--ui-accent":`#ff5a4a`,"--bd-radius":`3px`},defs:`
        ${r(t(`wob`),{bf:`.02`,oct:2,seed:811,scale:1.8})}
        ${r(t(`wob2`),{bf:`.04`,oct:2,seed:833,scale:2.8})}
        ${a(t,{slope:`.2`,seed:111,bf:`.9`})}
        <!-- 油墨颗粒：riso 的墨是"点"上去的，不是平的 -->
        ${o(t(`inkDot`),{color:`#3a3a48`,gap:4,r:.75,op:.3})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#f8f5ec"/><stop offset="1" stop-color="#ece7da"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 两色叠印：红块与蓝块交叠处变紫（用 multiply 模拟叠印混色） -->
        <g style="mix-blend-mode:multiply">
          <ellipse cx="130" cy="130" rx="150" ry="130" fill="${s}" opacity=".8" transform="translate(3 -2)"/>
          <ellipse cx="150" cy="140" rx="130" ry="112" fill="${c}" opacity=".62" transform="translate(-3 2)"/>
          <ellipse cx="500" cy="500" rx="160" ry="140" fill="${c}" opacity=".68" transform="translate(-2.5 -2)"/>
          <ellipse cx="486" cy="512" rx="138" ry="120" fill="${l}" opacity=".6" transform="translate(2.5 2)"/>
        </g>
        <!-- 颗粒：整版点一层油墨颗粒 -->
        <rect width="620" height="620" fill="url(#${t(`inkDot`)})" opacity=".7"/>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".5"/>
      `,lineStroke:`#3a3a48`,lineW:1.35,lineOpacity:.72,lineFilter:t(`wob`),starFill:c,starR:4.2,stone:({x:e,y:n,r,player:a,isLast:o})=>{let u=Math.round(e*13+n*7+a*211),p=a===1?`#1c1c26`:`#fbf8f0`,m=a===1?s:c,h=d(p,i,{tol:22}),g=``;return g+=`<path d="${f(e,n,r*1.08,u+2,{wob:.14})}" fill="${m}"
                opacity=".78" transform="translate(3.4 -2.8)" style="mix-blend-mode:multiply"/>`,h&&(g+=`<path d="${f(e,n,r+1.1,u,{wob:.07})}" fill="none"
                  stroke="${h}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),g+=`<path d="${f(e,n,r,u,{wob:.1})}" fill="${p}"
                stroke="${p===`#1c1c26`?`rgba(244,241,230,.36)`:`rgba(28,28,38,.46)`}"
                stroke-width="${(r*.11).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,g+=`<path d="${f(e,n,r*.92,u+7,{wob:.1})}" fill="url(#${t(`inkDot`)})"
                opacity="${a===1?`.34`:`.22`}"/>`,g+=`<circle cx="${(e+r*.46).toFixed(1)}" cy="${(n+r*.42).toFixed(1)}"
                r="${(r*.19).toFixed(2)}" fill="${a===1?c:s}"
                opacity=".42" transform="translate(2 -1.6)" style="mix-blend-mode:multiply"/>`,o&&(g+=`<path d="${f(e,n,r+4.2,u+5,{wob:.09})}" fill="none"
                  stroke="${l}" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),g;},css:``});}{let{P:t,push:n}=e(`print-constructivism`),i=`#e6dfd0`,o=`#c81e1e`,s=`#141416`;n({name:`版画印刷 · 苏构红黑`,swatch:`#c81e1e`,pageBg:`#17171a`,vars:{"--bd-bg":i,"--bd-line":s,"--bd-star":o,"--st-black":`#141416`,"--st-white":`#f4efe4`,"--ui-accent":`#c81e1e`,"--bd-radius":`2px`},defs:`
        ${r(t(`wob`),{bf:`.02`,oct:2,seed:911,scale:1.3})}
        ${r(t(`wob2`),{bf:`.04`,oct:2,seed:933,scale:2.2})}
        ${a(t,{slope:`.12`,seed:121,bf:`.75`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stop-color="#f0eade"/><stop offset="1" stop-color="#ddd5c2"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 斜切：构成主义的命脉。一条粗红斜带贯穿画面 -->
        <path d="M0 430L330 0h130L0 560Z" fill="${o}" opacity=".92" transform="translate(2 -1.6)"/>
        <!-- 黑斜块压住一角，制造重量 -->
        <path d="M620 0v210L360 0Z" fill="${s}"/>
        <path d="M620 620H330l290-250Z" fill="${s}" opacity=".9" transform="translate(-1.6 1.8)"/>
        <!-- 圆：构成主义爱用的几何对位 -->
        <circle cx="470" cy="392" r="72" fill="${s}" opacity=".88"/>
        <circle cx="470" cy="392" r="46" fill="${i}" opacity=".9"/>
        <!-- 粗无衬线"字"：用几何块拼，不依赖字体
             （渲染器不保证有 condensed sans，画成块最稳） -->
        <g fill="${s}" opacity=".9">
          <rect x="52" y="52" width="70" height="13"/>
          <rect x="52" y="72" width="44" height="13"/>
          <rect x="52" y="92" width="58" height="13"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".4"/>
      `,lineStroke:s,lineW:1.5,lineOpacity:.8,lineFilter:t(`wob`),starFill:o,starR:5,stone:({x:e,y:n,r,player:a,isLast:c})=>{let l=Math.round(e*13+n*7+a*211),u=a===1?`#141416`:`#f4efe4`,p=d(u,i,{tol:22}),m=``,h=f(e,n,r,l,{wob:.06,n:8}),g=`${t(`clip`)}${l}`;return m+=`<clipPath id="${g}"><path d="${h}"/></clipPath>`,m+=`<g clip-path="url(#${g})">`,p&&(m+=`<path d="${f(e,n,r+1.1,l,{wob:.07})}" fill="none"
                  stroke="${p}" stroke-width="${(r*.19).toFixed(2)}"/>`),m+=`<path d="${h}" fill="${u}"/>`,m+=`<path d="M${(e-r).toFixed(1)} ${(n+r*.72).toFixed(1)}
                   L${(e+r).toFixed(1)} ${(n+r*.3).toFixed(1)}
                   L${(e+r).toFixed(1)} ${(n+r*.52).toFixed(1)}
                   L${(e-r).toFixed(1)} ${(n+r*.94).toFixed(1)}Z"
                fill="${o}" opacity="${a===1?`.7`:`.55`}"/>`,m+=`</g>`,m+=`<path d="${h}" fill="none"
                stroke="${a===1?`rgba(230,223,208,.42)`:s}"
                stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,c&&(m+=`<path d="${f(e,n,r+4.2,l+5,{wob:.08})}" fill="none"
                  stroke="${o}" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),m;},css:``});}{let{P:t,push:n}=e(`print-saulbass`),i=`#eae4d6`,o=`#e2622a`,s=`#1f6a72`,c=`#17171a`;n({name:`版画印刷 · 巴萨几何`,swatch:`#e2622a`,pageBg:`#191919`,vars:{"--bd-bg":i,"--bd-line":`#17171a`,"--bd-star":o,"--st-black":`#17171a`,"--st-white":`#f6f1e6`,"--ui-accent":`#e2622a`,"--bd-radius":`2px`},defs:`
        ${r(t(`wob`),{bf:`.03`,oct:2,seed:1011,scale:1.1})}
        ${r(t(`wob2`),{bf:`.05`,oct:2,seed:1033,scale:1.6})}
        ${a(t,{slope:`.09`,seed:131,bf:`.8`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f0ebdf"/><stop offset="1" stop-color="#e2dbca"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 剪纸式剪影：每个形状一个纯色，硬边，彼此不叠 -->
        <path d="M62 62h96l-16 46H78Z" fill="${o}"/>
        <path d="M556 62c-30 8-52 30-58 60 30-6 54-26 64-52Z" fill="${s}"/>
        <circle cx="104" cy="540" r="42" fill="${c}"/>
        <path d="M420 578c22-30 56-44 92-40-16 32-50 52-92 54Z" fill="${o}"/>
        <!-- 几道硬边短线，Bass 片头常见的"动作线" -->
        <g stroke="${c}" stroke-width="5" stroke-linecap="butt" opacity=".9">
          <path d="M300 44h96M300 56h64"/>
          <path d="M404 576h84M404 588h56"/>
        </g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".35"/>
      `,lineStroke:`#17171a`,lineW:1.1,lineOpacity:.62,lineFilter:t(`wob`),starFill:o,starR:4.4,stone:({x:e,y:n,r,player:a,isLast:c})=>{let l=Math.round(e*13+n*7+a*211),u=a===1?`#17171a`:`#f6f1e6`,p=d(u,i,{tol:22}),m=``;return p&&(m+=`<path d="${f(e,n,r+1,l,{wob:.06})}" fill="none"
                  stroke="${p}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),m+=`<path d="${f(e,n,r,l,{wob:.05,n:7})}" fill="${u}"
                stroke="${a===1?`rgba(234,228,214,.35)`:`rgba(23,23,26,.55)`}"
                stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,m+=a===1?`<path d="M${(e+r*.28).toFixed(1)} ${(n+r*.62).toFixed(1)}
                     L${(e+r*.66).toFixed(1)} ${(n+r*.32).toFixed(1)}
                     L${(e+r*.6).toFixed(1)} ${(n+r*.66).toFixed(1)}Z" fill="${o}"/>`:`<path d="M${(e+r*.2).toFixed(1)} ${(n+r*.52).toFixed(1)}
                     A${(r*.3).toFixed(2)} ${(r*.3).toFixed(2)} 0 0 1 ${(e+r*.62).toFixed(1)} ${(n+r*.24).toFixed(1)}"
                  fill="none" stroke="${s}" stroke-width="${(r*.15).toFixed(2)}" stroke-linecap="butt"/>`,c&&(m+=`<path d="${f(e,n,r+4,l+5,{wob:.08})}" fill="none"
                  stroke="${o}" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),m;},css:``});}{let{P:t,push:n}=e(`print-suminagashi`),i=`#f0e9da`,o=`#2f4a66`;n({name:`版画印刷 · 墨流细纹`,swatch:`#2f4a66`,pageBg:`#22201c`,vars:{"--bd-bg":i,"--bd-line":`#2a3a4a`,"--bd-star":o,"--st-black":`#1a2430`,"--st-white":`#fbf7ee`,"--ui-accent":`#3a5a7a`,"--bd-radius":`4px`},defs:`
        ${r(t(`wob`),{bf:`.01`,oct:2,seed:781,scale:6})}
        ${r(t(`wob2`),{bf:`.03`,oct:2,seed:783,scale:3})}
        ${a(t,{slope:`.14`,seed:141,bf:`.78`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f4eee0"/><stop offset="1" stop-color="#e6dcc8"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <!-- 墨流：两团同心细丝。每圈半径略不规则，所以看着"活着" -->
        <g filter="url(#${t(`wob`)})">${(()=>{let e=``;for(let[t,n,r,i]of[[196,208,o,7801],[428,418,`#5a3f52`,7802]]){for(let a=1;a<=22;a+=1){let o=a*8.4+3,s=Math.max(.5,2.2-a*.075),c=Math.max(.13,.58-a*.018);e+=`<path d="${p(t,n,o,i+a*97)}" fill="none"
                  stroke="${r}" stroke-width="${s.toFixed(2)}" opacity="${c.toFixed(2)}"/>`;}e+=`<path d="${p(t,n,8,i,.42)}" fill="${r}" opacity=".72"/>`;}return e;})()}</g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".55"/>
      `,lineStroke:`#2a3a4a`,lineW:1.05,lineOpacity:.48,lineFilter:t(`wob`),starFill:o,starR:3.2,starOpacity:.7,stone:({x:e,y:n,r,player:a,isLast:o})=>{let s=Math.round(e*13+n*7+a*211),c=a===1?`#1a2430`:`#fbf7ee`,l=d(c,i,{tol:26}),u=``;return l&&(u+=`<path d="${p(e,n,r+1.3,s,.08)}" fill="none"
                  stroke="${l}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),u+=`<path d="${p(e,n,r,s,.1)}" fill="${c}"
                stroke="${a===1?`rgba(150,180,210,.42)`:`rgba(42,58,74,.5)`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,u+=`<path d="${p(e,n,r*.58,s+13,.24)}" fill="none"
                stroke="${a===1?`#5a7a9a`:`#9aa8b4`}"
                stroke-width="${(r*.1).toFixed(2)}" opacity=".42"
                filter="url(#${t(`wob2`)})"/>`,a===1&&(u+=`<path d="${p(e,n,r*.78,s+29,.3)}" fill="none"
                  stroke="#4a6a8a" stroke-width="${(r*.07).toFixed(2)}" opacity=".3"
                  filter="url(#${t(`wob2`)})"/>`),o&&(u+=`<path d="${p(e,n,r+4.5,s+5,.1)}" fill="none"
                  stroke="#a8842a" stroke-width="2.3" filter="url(#${t(`wob2`)})"/>`),u;},css:``});}{let{P:t,push:i}=e(`print-pastepaper`),o=`#e9e0c8`,s=`#3f6a8a`,c=`#a05a3a`;i({name:`版画印刷 · 糊染刷纹`,swatch:`#3f6a8a`,pageBg:`#221f1a`,vars:{"--bd-bg":o,"--bd-line":`#4a4238`,"--bd-star":s,"--st-black":`#26221c`,"--st-white":`#faf5e8`,"--ui-accent":`#3f6a8a`,"--bd-radius":`4px`},defs:`
        ${r(t(`wob`),{bf:`.012`,oct:2,seed:881,scale:3.4})}
        ${r(t(`wob2`),{bf:`.035`,oct:2,seed:883,scale:3})}
        ${a(t,{slope:`.16`,seed:151,bf:`.72`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#efe7d2"/><stop offset="1" stop-color="#ded4b8"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#3a3428" stop-opacity=".36"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <g filter="url(#${t(`wob`)})">${(()=>{let e=n(8801),t=``;for(let n=0;n<7;n+=1){let r=40+n/7*540+(e()-.5)*26,i=r-150+(e()-.5)*40,a=7+e()*5;t+=`<path d="${m(-20,r,640,i,a,9e3+n*137)}"
                fill="${s}" opacity="${(.2+e()*.14).toFixed(2)}"/>`;}for(let n=0;n<5;n+=1){let r=80+n/5*520+(e()-.5)*30,i=r+120+(e()-.5)*46,a=6+e()*6;t+=`<path d="${m(640,r,-20,i,a,9500+n*211)}"
                fill="${c}" opacity="${(.16+e()*.13).toFixed(2)}"/>`;}for(let n=0;n<26;n+=1){let n=30+e()*560,r=30+e()*560,i=10+e()*26;t+=`<path d="M${n.toFixed(1)} ${r.toFixed(1)}l${i.toFixed(1)} ${(e()*8-4).toFixed(1)}"
                stroke="${e()>.5?s:c}" stroke-width="${(1+e()*1.6).toFixed(1)}"
                opacity="${(.22+e()*.2).toFixed(2)}" stroke-linecap="round"/>`;}return t;})()}</g>
        <rect width="620" height="620" filter="url(#${t(`grain`)})" opacity=".55"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`#4a4238`,lineW:1.15,lineOpacity:.55,lineFilter:t(`wob`),starFill:`#5a5244`,starR:3.2,starOpacity:.8,stone:({x:e,y:n,r,player:i,isLast:a})=>{let l=Math.round(e*13+n*7+i*211),u=i===1?`#26221c`:`#faf5e8`,p=d(u,o,{tol:24}),h=``;return p&&(h+=`<path d="${f(e,n,r+1.1,l,{wob:.08})}" fill="none"
                  stroke="${p}" stroke-width="${(r*.19).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`),h+=`<path d="${f(e,n,r,l,{wob:.18})}" fill="${u}"
                stroke="${i===1?`rgba(233,224,200,.34)`:`rgba(38,34,28,.5)`}"
                stroke-width="${(r*.13).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,h+=`<path d="${m(e-r*.5,n+r*.52,e+r*.5,n+r*.34,r*.1,l+31)}"
                fill="${s}" opacity=".34"/>`,i===2&&(h+=`<path d="${m(e-r*.46,n+r*.66,e+r*.42,n+r*.56,r*.07,l+47)}"
                  fill="${c}" opacity=".24"/>`),a&&(h+=`<path d="${f(e,n,r+4.2,l+5,{wob:.09})}" fill="none"
                  stroke="${c}" stroke-width="2.5" filter="url(#${t(`wob2`)})"/>`),h;},css:``});}})(),it=[],(()=>{let e=`jade`,t=t=>`${e}-${t}`;it.push({id:e,name:`翡翠琉璃 · 淡翠云絮`,swatch:`#7fb894`,pageBg:`#24382e`,vars:{"--bd-bg":`#b8d8c0`,"--bd-line":`#2e6b42`,"--bd-star":`#24583a`,"--st-black":`#1a1814`,"--st-white":`#f2ebd8`,"--ui-accent":`#3a8a5c`,"--bd-radius":`18px`},defs:`
      <!-- 盘底主渐变：中心亮翠 → 边缘稍深（琉璃温润） -->
      <radialGradient id="${t(`base`)}" cx="50%" cy="46%" r="74%">
        <stop offset="0" stop-color="#cfe6d4"/>
        <stop offset=".55" stop-color="#b8d8c0"/>
        <stop offset="1" stop-color="#9cc2aa"/>
      </radialGradient>

      <!-- 顶部釉面反光：玻璃质感的一抹柔光 -->
      <linearGradient id="${t(`sheen`)}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".2"/>
        <stop offset=".32" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>

      <!-- 边缘压暗：琉璃板四周略深，增加厚度感 -->
      <radialGradient id="${t(`edge`)}" cx="50%" cy="50%" r="72%">
        <stop offset="0" stop-color="#0a2a18" stop-opacity="0"/>
        <stop offset=".8" stop-color="#0a2a18" stop-opacity="0"/>
        <stop offset="1" stop-color="#0a2a18" stop-opacity=".3"/>
      </radialGradient>

      <!-- 奶白云絮：低频噪声 → 半透奶白，像翡翠内部的棉絮 -->
      <filter id="${t(`cloud`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.011 0.019" numOctaves="4" seed="11" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.96
          0 0 0 0 1.00
          0 0 0 0 0.97
          0 0 0 0.75 0"/>
      </filter>

      <!-- 深绿丝絮脉络：稍高频、略拉伸的噪声 → 暗绿丝絮纹理 -->
      <filter id="${t(`vein`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="turbulence" baseFrequency="0.016 0.032" numOctaves="3" seed="5" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.08
          0 0 0 0 0.30
          0 0 0 0 0.16
          0 0 0 0.8 0"/>
      </filter>

      <!-- 细颗粒：琉璃表面微磨砂，极低透明度 -->
      <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope=".06" intercept="0"/></feComponentTransfer>
      </filter>

      <!-- 棋子落地投影：稍大偏移 + 柔模糊，让子"浮"在盘上 -->
      <filter id="${t(`drop`)}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.8"/>
      </filter>

      <!-- 黑子：墨玉/黑翡翠，深墨绿近黑，穹顶曲面，左上宽柔高光 -->
      <!-- 0% 点在左上 1/3，形成穹顶亮面；边缘压近黑交代圆柱侧壁厚度 -->
      <radialGradient id="${t(`blackStone`)}" cx="36%" cy="30%" r="80%">
        <stop offset="0" stop-color="#5a4d3e"/>
        <stop offset=".12" stop-color="#332b22"/>
        <stop offset=".32" stop-color="#181512"/>
        <stop offset=".6" stop-color="#0a0908"/>
        <stop offset=".88" stop-color="#050505"/>
        <stop offset="1" stop-color="#000000"/>
      </radialGradient>

      <!-- 白子：珍珠/白瓷/象牙，暖米白，穹顶曲面，边缘暖棕过渡 -->
      <radialGradient id="${t(`whiteStone`)}" cx="36%" cy="30%" r="80%">
        <stop offset="0" stop-color="#fffdf4"/>
        <stop offset=".18" stop-color="#fbf1d8"/>
        <stop offset=".45" stop-color="#ecd9b4"/>
        <stop offset=".75" stop-color="#d2b98a"/>
        <stop offset=".93" stop-color="#b39a68"/>
        <stop offset="1" stop-color="#8f7848"/>
      </radialGradient>

      <!-- 子面柔光高光：白→透明径向渐变，叠在左上，形成玻璃/珍珠光泽 -->
      <radialGradient id="${t(`spec`)}" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#ffffff" stop-opacity=".35"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`cloud`)})" opacity=".55" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`vein`)})" opacity=".5" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${t(`grain`)})" opacity=".45" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`sheen`)})" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${t(`edge`)})" pointer-events="none"/>
    `,frame:`
      <rect x="2" y="2" width="616" height="616" rx="18" fill="none" stroke="#2e5a3a" stroke-width="2.5" opacity=".55"/>
      <rect x="7" y="7" width="606" height="606" rx="14" fill="none" stroke="#5a8a6c" stroke-width="1" opacity=".5"/>
    `,gridExtra:`
      <rect x="46" y="46" width="528" height="528" fill="none" stroke="#2e6b42" stroke-width="1.6" opacity=".8"/>
    `,lineStroke:`#2e6b42`,lineW:1.2,lineOpacity:.72,starFill:`#24583a`,starR:3.2,stone:({x:e,y:n,r,player:i,isLast:a,isWin:o})=>{let s=t(i===1?`blackStone`:`whiteStone`),c=i===1?`#000000`:`#7a6538`,l=i===1?.42:.34,u=i===1?.5:.28,d=`<circle cx="${e}" cy="${n}" r="${r}" fill="#0a1a10" opacity="${l}" filter="url(#${t(`drop`)})" transform="translate(2.2, 3.4)"/>`;return d+=`<circle cx="${e}" cy="${n}" r="${r}" fill="url(#${s})" stroke="${c}" stroke-width="0.7" stroke-opacity=".6"/>`,d+=`<ellipse cx="${e-r*.26}" cy="${n-r*.32}" rx="${r*.34}" ry="${r*.22}" fill="url(#${t(`spec`)})" opacity="${u}"/>`,a&&(d+=`<circle cx="${e}" cy="${n}" r="${r+1.8}" fill="none" stroke="#3a8a5c" stroke-width="1" opacity=".7"/>`),o&&(d+=`<circle cx="${e}" cy="${n}" r="${r+3.2}" fill="none" stroke="#5cb87e" stroke-width="1.6" opacity=".95"/>`),d;}});})(),at=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},ot=(e,t,n,r,{wob:i=.14,n:a=14}={})=>{let o=at(r),s=[];for(let r=0;r<a;r+=1){let c=r/a*Math.PI*2,l=n*(1-i/2+o()*i);s.push([e+Math.cos(c)*l,t+Math.sin(c)*l]);}let c=`M${s[0][0].toFixed(1)} ${s[0][1].toFixed(1)}`;for(let e=0;e<a;e+=1){let t=s[(e+1)%a],n=s[(e+2)%a];c+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${c}Z`;},st=(e,t)=>Math.round(e*13+t*7),ct=[],lt=e=>ct.push(e),lt({id:`st-ns-lacquer`,name:`大漆`,group:`材质 · 漆器`,swatch:`#191416`,selfRim:!0,defs:`<radialGradient id="ns-lacquer-black-face" cx="37%" cy="27%" r="76%">
        <stop stop-color="#504644"/><stop offset=".4" stop-color="#2b2629"/>
        <stop offset=".74" stop-color="#151316"/><stop offset="1" stop-color="#09080a"/>
      </radialGradient>
      <radialGradient id="ns-lacquer-red-face" cx="40%" cy="29%" r="75%">
        <stop stop-color="#d95139"/><stop offset=".38" stop-color="#b93626"/>
        <stop offset=".75" stop-color="#8c201c"/><stop offset="1" stop-color="#551015"/>
      </radialGradient>
      <linearGradient id="ns-lacquer-black-edge" x2="0" y2="1">
        <stop stop-color="#524441"/><stop offset=".48" stop-color="#1e191d"/>
        <stop offset=".83" stop-color="#311f20"/><stop offset="1" stop-color="#110c10"/>
      </linearGradient>
      <linearGradient id="ns-lacquer-red-edge" x2="0" y2="1">
        <stop stop-color="#a4382d"/><stop offset=".48" stop-color="#501317"/>
        <stop offset=".83" stop-color="#7e2a23"/><stop offset="1" stop-color="#310d13"/>
      </linearGradient>
      <linearGradient id="ns-lacquer-gloss" x1=".4" y1="0" x2=".66" y2="1">
        <stop stop-color="#fff1d7" stop-opacity=".9"/>
        <stop offset=".52" stop-color="#ffddbb" stop-opacity=".44"/>
        <stop offset="1" stop-color="#f5b999" stop-opacity=".04"/>
      </linearGradient>
      <radialGradient id="ns-lacquer-shadow">
        <stop offset=".48" stop-color="#150909" stop-opacity=".38"/>
        <stop offset="1" stop-color="#150909" stop-opacity="0"/>
      </radialGradient>`,stone:({x:e,y:t,r:n,player:r,isLast:i})=>{let a=r===1?`black`:`red`;return`<g transform="translate(${e} ${t}) scale(${n})">
        <ellipse cy=".17" rx="1.055" ry=".97" fill="url(#ns-lacquer-shadow)"/>
        <circle r=".985" fill="url(#ns-lacquer-${a}-edge)" stroke="${r===1?`#171013`:`#4c1116`}" stroke-width=".03"/>
        <circle cy="-.035" r=".943" fill="url(#ns-lacquer-${a}-face)"/>
        <path d="M-.782-.315C-.692-.575-.427-.753-.114-.809.013-.831.134-.816.228-.773.065-.765-.081-.729-.237-.65-.464-.538-.604-.379-.706-.297-.747-.263-.799-.267-.782-.315Z"
          fill="url(#ns-lacquer-gloss)" opacity="${r===1?.79:.72}"/>
        <path d="M-.724.495C-.529.706-.248.811.046.813.299.817.523.725.712.557.551.744.31.866.046.88-.283.889-.551.761-.724.495Z"
          fill="${r===1?`#c59176`:`#f98b67`}" opacity=".35"/>
        ${i?`<circle r="1.085" fill="none" stroke="#ffba71" stroke-width=".085"/>`:``}
      </g>`;}}),X={gold:`#e0ac46`,goldHi:`#ffd97a`,azurite:`#2c5f8a`,malachite:`#2e7d5a`,tuRed:`#8f3a28`,cinnabar:`#c2492f`,purple:`#7c4258`,clay:`#6b4a30`,blk:`#241009`,wht:`#f4ecda`},ut=e=>e===1?{body:X.blk,line:X.gold,line2:X.goldHi,edge:`rgba(0,0,0,.55)`}:{body:X.wht,line:X.azurite,line2:X.malachite,edge:`rgba(90,50,20,.35)`},lt({id:`st-dh-lianzhu`,name:`敦煌候选 · 联珠莲瓣`,group:`敦煌 · 候选`,swatch:X.gold,vars:{"--st-black":X.blk,"--st-white":X.wht},stone:({x:e,y:t,r:n,player:r,isLast:i})=>{let a=Math.round(e*11+t*17+r*307),o=ut(r),s=at(a+3),c=`<path d="${ot(e,t,n*.98,st(e,t),{wob:.07,n:16})}" fill="${o.body}" stroke="${o.edge}" stroke-width="${(n*.05).toFixed(2)}"/>`,l=``;for(let r=0;r<12;r+=1){let i=r/12*Math.PI*2+.13,a=n*(.072+s()*.026),o=e+Math.cos(i)*n*.79,c=t+Math.sin(i)*n*.79;l+=`M${(o-a).toFixed(1)} ${c.toFixed(1)}a${a.toFixed(2)} ${a.toFixed(2)} 0 1 0 ${(a*2).toFixed(2)} 0a${a.toFixed(2)} ${a.toFixed(2)} 0 1 0 ${(-a*2).toFixed(2)} 0`;}c+=`<path d="${l}" fill="none" stroke="${o.line}" stroke-width="${(n*.045).toFixed(2)}"/>`;let u=``,d=(n*.32).toFixed(2);for(let r=0;r<6;r+=1){let i=r/6*Math.PI*2+.21,a=Math.cos(i),o=Math.sin(i),s=e+a*n*.17,c=t+o*n*.17,l=e+a*n*.57,f=t+o*n*.57;u+=`M${s.toFixed(1)} ${c.toFixed(1)}A${d} ${d} 0 0 1 ${l.toFixed(1)} ${f.toFixed(1)}A${d} ${d} 0 0 1 ${s.toFixed(1)} ${c.toFixed(1)}`;}return c+=`<path d="${u}" fill="none" stroke="${o.line}" stroke-width="${(n*.042).toFixed(2)}" opacity=".92"/>`,c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n*.11).toFixed(2)}" fill="${o.line2}" opacity=".85"/>`,i&&(c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n*.99).toFixed(2)}" fill="none" stroke="${X.goldHi}" stroke-width="${(n*.14).toFixed(2)}"/>`),c;}}),dt=ct.map(e=>({id:String(e.id).replace(/^st-/,``),name:e.name,group:e.group,swatch:e.swatch,defs:e.defs,vars:e.vars,selfRim:e.selfRim,stone:e.stone,stoneMotions:e.stoneMotions})),ft=[],(()=>{let e=`mist-glass`,t=t=>`${e}-${t}`;ft.push({id:e,name:`雾纱玻璃 · 丝光折面`,swatch:`#e6dbe8`,pageBg:`#f3e9f2`,radius:20,sub:`磨砂玻璃 + 一道会走的丝光`,vars:{"--bd-bg":`#e6d3e4`,"--bd-line":`#6f7484`,"--bd-star":`#5d6273`,"--st-black":`#221d2b`,"--st-white":`#f6eff7`,"--ui-accent":`#8a5570`,"--bd-radius":`20px`},defs:`
      <!-- 盘底：粉 → 冰青的对角渐变（玻璃背面透出来的光） -->
      <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#eed0e5"/>
        <stop offset=".2" stop-color="#eac8de"/>
        <stop offset=".44" stop-color="#ddd0e6"/>
        <stop offset=".66" stop-color="#c6dcea"/>
        <stop offset=".84" stop-color="#b6d8e7"/>
        <stop offset="1" stop-color="#cfe7f1"/>
      </linearGradient>

      <!-- 丝纹：斜向细发丝。
           ⚠ 周期 13 单位、线宽 1.1 —— 620 单位的盘在手机上只有约 430px，缩放 0.7，
             线宽再细就不到 1 个物理像素、被抗锯齿抹平，"丝"就彻底看不见了。
             周期太密又会在缩放比变化时起摩尔纹，13 是实测的折中。 -->
      <pattern id="${t(`fiber`)}" width="13" height="13" patternUnits="userSpaceOnUse"
               patternTransform="rotate(115)">
        <line x1="0" y1="0" x2="0" y2="13" stroke="#ffffff" stroke-width="1.1" stroke-opacity=".42"/>
        <line x1="4.5" y1="0" x2="4.5" y2="13" stroke="#b18fa6" stroke-width="1" stroke-opacity=".2"/>
        <line x1="9" y1="0" x2="9" y2="13" stroke="#ffffff" stroke-width=".8" stroke-opacity=".26"/>
      </pattern>

      <!-- 折面用的重模糊：折边必须化开，硬边就成"条纹"了 -->
      <filter id="${t(`soft`)}" x="-20%" y="-40%" width="140%" height="180%">
        <feGaussianBlur stdDeviation="17"/>
      </filter>
      <!-- 折边高光用的小模糊：只够把"划痕"化掉，还留得住一道锐意 -->
      <filter id="${t(`edgeBlur`)}" x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <!-- 折刃用的中模糊：σ=6 只化锯齿、保住"一道边"的读音。
           浅底上白带和灰带都太软就会糊成一幅渐变，必须有这么一层"紧核" -->
      <filter id="${t(`mid`)}" x="-20%" y="-40%" width="140%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>

      <!-- 会走的那道丝光：一条很长的柔光，两端都在盘外，循环处天然无缝 -->
      <linearGradient id="${t(`sheen`)}" x1="0" y1=".2" x2="1" y2=".95">
        <stop offset=".3" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".47" stop-color="#ffffff" stop-opacity=".55"/>
        <stop offset=".55" stop-color="#eafbff" stop-opacity=".34"/>
        <stop offset=".66" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>

      <!-- 边缘压深：玻璃板四周略厚，交代厚度 -->
      <radialGradient id="${t(`edge`)}" cx="50%" cy="50%" r="72%">
        <stop offset="0" stop-color="#3a3040" stop-opacity="0"/>
        <stop offset=".76" stop-color="#3a3040" stop-opacity="0"/>
        <stop offset="1" stop-color="#3a3040" stop-opacity=".24"/>
      </radialGradient>

      <!-- 顶部釉面反光：一抹很淡的柔光 -->
      <linearGradient id="${t(`glaze`)}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".2"/>
        <stop offset=".26" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>

      <!-- 磨砂颗粒：玻璃表面极细的雾面，alpha 只有 4% -->
      <filter id="${t(`frost`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope=".05" intercept="0"/></feComponentTransfer>
      </filter>

      <clipPath id="${t(`clip`)}"><rect x="0" y="0" width="620" height="620" rx="20"/></clipPath>

      <!-- 落地投影：玻璃子是有厚度的，影要短、要沉 -->
      <filter id="${t(`drop`)}" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="2.6"/>
      </filter>

      <!-- 黑子：烟熏玻璃。中心不是纯黑而是深紫，左上冷光镜面，边缘一道亮 fresnel -->
      <radialGradient id="${t(`kb`)}" cx="34%" cy="28%" r="80%">
        <stop offset="0" stop-color="#b9c2d6" stop-opacity=".92"/>
        <stop offset=".07" stop-color="#6d6478"/>
        <stop offset=".19" stop-color="#443b52"/>
        <stop offset=".44" stop-color="#312a40"/>
        <stop offset=".7" stop-color="#241f30"/>
        <stop offset=".87" stop-color="#1b1725"/>
        <stop offset=".95" stop-color="#4b4260"/>
        <stop offset="1" stop-color="#8e82a6"/>
      </radialGradient>

      <!-- 白子：霜白玻璃。近白 → 粉紫内透 → 边缘略深 → 亮 fresnel -->
      <radialGradient id="${t(`kw`)}" cx="34%" cy="28%" r="80%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".12" stop-color="#fdf9fe"/>
        <stop offset=".34" stop-color="#f6eef7"/>
        <stop offset=".58" stop-color="#ecdff0"/>
        <stop offset=".79" stop-color="#ddcfe3"/>
        <stop offset=".92" stop-color="#cfc0d7"/>
        <stop offset=".98" stop-color="#f4e9f5"/>
        <stop offset="1" stop-color="#ffffff"/>
      </radialGradient>

      <!-- 子面镜面高光 -->
      <radialGradient id="${t(`spec`)}" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
        <stop offset=".42" stop-color="#ffffff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
      <g clip-path="url(#${t(`clip`)})">
        <!-- 丝纹：极淡的斜向发丝，只交代"运笔方向"，不画具体管子 -->
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`fiber`)})" opacity=".7" pointer-events="none"/>
        <!-- 折面：一宽一窄两层。
             ⚠ **亮带必须紧贴着暗带**。第一版灰带 .24 / 白带 .34、两条相隔 56 单位，
               各自都被 σ=17 化开，结果在浅粉底上糊成一幅渐变，等于白画。
               浅色底上的"玻璃感"不靠白，靠**白紧贴一道冷灰**这个组合；
               所以这里再加一层 σ=6 的"折刃"（暗刃在下、亮刃在上，只隔 12 单位）。
             ⚠ 仍然是**弯带**：直线斜带读作"条纹"，弯带才读作"玻璃弯了一下"。 -->
        <g filter="url(#${t(`soft`)})" pointer-events="none">
          <path d="M-40 386 C 150 344 330 280 660 176" stroke="#a5869f" stroke-width="96" stroke-opacity=".30" fill="none"/>
          <path d="M-40 336 C 150 294 330 230 660 126" stroke="#ffffff" stroke-width="58" stroke-opacity=".44" fill="none"/>
        </g>
        <g filter="url(#${t(`mid`)})" pointer-events="none">
          <path d="M-40 368 C 150 326 330 262 660 158" stroke="#8e93a8" stroke-width="9" stroke-opacity=".26" fill="none"/>
          <path d="M-40 356 C 150 314 330 250 660 146" stroke="#ffffff" stroke-width="6" stroke-opacity=".5" fill="none"/>
        </g>
        <rect x="0" y="0" width="620" height="620" filter="url(#${t(`frost`)})" pointer-events="none"/>
        <g class="${t(`glide`)}" opacity=".22">
          <rect class="${t(`sheen`)}" x="-640" y="-40" width="1280" height="700" fill="url(#${t(`sheen`)})" pointer-events="none"/>
        </g>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`glaze`)})" pointer-events="none"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${t(`edge`)})" pointer-events="none"/>
      </g>
    `,frame:`
      <rect x="2" y="2" width="616" height="616" rx="20" fill="none" stroke="#b7a4b6" stroke-width="2.2" opacity=".6"/>
      <rect x="7.5" y="7.5" width="605" height="605" rx="15" fill="none" stroke="#ffffff" stroke-width="1" opacity=".8"/>
    `,gridExtra:`
      <rect x="46" y="46" width="528" height="528" fill="none" stroke="#6f7484" stroke-width="1.4" opacity=".55"/>
    `,lineStroke:`#6f7484`,lineW:1.25,lineOpacity:.72,starFill:`#5d6273`,starR:3.1,stone:({x:e,y:n,r,player:i,isLast:a,isWin:o})=>{let s=i===1,c=t(s?`kb`:`kw`),l=s?`#191424`:`#ab9bb2`,u=s?.58:.34,d=`<circle cx="${e}" cy="${n}" r="${r}" fill="${s?`#1d1826`:`#7d6e86`}" opacity="${s?.34:.26}" filter="url(#${t(`drop`)})" transform="translate(1.8,2.8)"/>`;return d+=`<circle cx="${e}" cy="${n}" r="${r}" fill="url(#${c})" stroke="${l}" stroke-width=".7" stroke-opacity=".55"/>`,d+=`<ellipse cx="${e-r*.3}" cy="${n-r*.34}" rx="${r*.3}" ry="${r*.19}" fill="url(#${t(`spec`)})" opacity="${u}"/>`,d+=`<path d="M${(e+r*.52).toFixed(2)} ${(n+r*.34).toFixed(2)} A${(r*.62).toFixed(2)} ${(r*.62).toFixed(2)} 0 0 1 ${(e+r*.1).toFixed(2)} ${(n+r*.66).toFixed(2)}" fill="none" stroke="${s?`#9c8fb8`:`#ffffff`}" stroke-width="${(r*.1).toFixed(2)}" stroke-opacity="${s?.38:.6}" stroke-linecap="round"/>`,a&&(d+=`<circle cx="${e}" cy="${n}" r="${r+1.8}" fill="none" stroke="#8a5570" stroke-width="1" opacity=".62"/>`),o&&(d+=`<circle cx="${e}" cy="${n}" r="${r+3.2}" fill="none" stroke="#4e6e76" stroke-width="1.6" opacity=".9"/>`),d;},boardMotions:[{id:`bmo-mist-glass-sheen`,name:`丝光缓行`,desc:`一道冷白丝光从右下斜扫到左上，慢到像光自己在动`,css:e=>`
        @keyframes ${e}-glide{ from{ transform:translate(700px,0) } to{ transform:translate(-700px,0) } }
        @keyframes ${e}-breath{ 0%{ opacity:.14 } 50%{ opacity:.3 } 100%{ opacity:.14 } }
        #board .${t(`sheen`)}{ animation: ${e}-glide 26s ease-in-out infinite }
        #board .${t(`glide`)}{ animation: ${e}-breath 26s ease-in-out infinite }
        @media (prefers-reduced-motion:reduce){
          #board .${t(`sheen`)},#board .${t(`glide`)}{ animation:none }
          #board .${t(`glide`)}{ opacity:.18 }
        }
      `}]});})(),pt=[],(()=>{let e=({x:e,y:t,r:n,player:r,isLast:i,cfg:a})=>{let o=a,s=o.p,c=r===1?`url(#${s}Black)`:`url(#${s}White)`,l=``;if(l+=`<ellipse cx="${e}" cy="${t+n*.26}" rx="${n*1.02}" ry="${n*.84}" fill="${o.shadow}" opacity="${o.shadowOpacity}"/>`,l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="${c}" filter="url(#${s}Wet)"/>`,r===1?(l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${o.blackEdge}" stroke-width="${o.edgeW}" opacity="${o.edgeOpacity}" filter="url(#${s}Wet)"/>`,l+=`<ellipse cx="${e-n*.32}" cy="${t-n*.36}" rx="${n*.3}" ry="${n*.18}" fill="${o.blackGlaze}" opacity="${o.blackGlazeOpacity}" transform="rotate(-34 ${e-n*.32} ${t-n*.36})"/>`,l+=`<ellipse cx="${e+n*.1}" cy="${t+n*.54}" rx="${n*.44}" ry="${n*.15}" fill="${o.bounce}" opacity="${o.bounceOpacity}"/>`):(l+=`<circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${o.whiteEdge}" stroke-width="${o.edgeW}" opacity="${o.edgeOpacity}" filter="url(#${s}Wet)"/>`,l+=`<ellipse cx="${e-n*.31}" cy="${t-n*.35}" rx="${n*.27}" ry="${n*.16}" fill="#ffffff" opacity="${o.whiteGlazeOpacity}" transform="rotate(-34 ${e-n*.31} ${t-n*.35})"/>`,l+=`<ellipse cx="${e+n*.14}" cy="${t+n*.48}" rx="${n*.4}" ry="${n*.18}" fill="${o.bounce}" opacity="${o.bounceOpacity}"/>`),o.arc!==!1){let r=n*.78,i=-n*.34;l+=`<path d="M${e-r} ${t+i}Q${e} ${t+i-n*1.02} ${e+r} ${t+i}" fill="none" stroke="${o.arcColor}" stroke-width="${n*.115}" opacity="${o.arcOpacity}" stroke-linecap="round"/>`;}return i&&(l+=`<circle class="${s}Last" cx="${e}" cy="${t}" r="${n+1.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.9"/><circle class="${s}Last2" cx="${e}" cy="${t}" r="${n+3.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.2" opacity=".6"/><circle class="${s}LastCore" cx="${e}" cy="${t}" r="${n*.42}" fill="${o.lastCore}" opacity=".5"/>`),l;},t=(e,t=`.26/.7`)=>{let[n,r]=t.split(`/`);return`
#board .${e}-Last{transform-box:fill-box;transform-origin:center;animation:${e}-RippleOut 2.6s ease-out infinite}
#board .${e}-Last2{transform-box:fill-box;transform-origin:center;animation:${e}-RippleOut2 2.6s ease-out infinite .65s}
#board .${e}-LastCore{animation:${e}-core 1.8s ease-in-out infinite}
@keyframes ${e}-core{0%,100%{opacity:${n}}50%{opacity:${r}}}
@media (prefers-reduced-motion:reduce){#board .${e}-Last,#board .${e}-Last2,#board .${e}-LastCore{animation:none}}
`;},n=e=>`
@keyframes ${e}-RippleOut{
  0%  {transform:scale(.90);opacity:.92}
  55% {transform:scale(1.30);opacity:.34}
  100%{transform:scale(1.52);opacity:0}
}
@keyframes ${e}-RippleOut2{
  0%  {transform:scale(.86);opacity:.70}
  60% {transform:scale(1.44);opacity:.20}
  100%{transform:scale(1.66);opacity:0}
}`,r=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,i=t=>{let n=t.id,r=e=>`${n}-${e}`,i=Object.assign({p:r(``),shadow:`#02141c`,shadowOpacity:.34,edgeW:.9,edgeOpacity:.7,blackEdge:`rgba(160,215,235,.32)`,blackGlaze:`#e6fbff`,blackGlazeOpacity:.7,whiteEdge:`rgba(110,170,200,.46)`,whiteGlazeOpacity:.95,bounce:`#6fc4dd`,bounceOpacity:.24,arcColor:`#ffffff`,arcOpacity:.5,arc:!0,lastRing:`#cdf3ff`,lastCore:`#eafcff`},t.stone||{}),a=(t.boardMotion||t.stoneMotion?t.css||``:(t.css||``)+`
@keyframes %P%RippleOut{
  0%  {transform:scale(.90);opacity:.92}
  55% {transform:scale(1.30);opacity:.34}
  100%{transform:scale(1.52);opacity:0}
}
@keyframes %P%RippleOut2{
  0%  {transform:scale(.86);opacity:.70}
  60% {transform:scale(1.44);opacity:.20}
  100%{transform:scale(1.66);opacity:0}
}
@keyframes %P%Glint{
  0%  {transform:translate(-150px,-150px);opacity:0}
  18% {opacity:.9}
  82% {opacity:.9}
  100%{transform:translate(160px,160px);opacity:0}
}`).replace(/%P%/g,r(``)),o={id:n,name:t.name,swatch:t.swatch,pageBg:t.pageBg,vars:t.vars,defs:t.defs||``,boardFill:t.boardFill,lineStroke:t.lineStroke,lineW:t.lineW,lineOpacity:t.lineOpacity,lineFilter:t.lineFilter,starFill:t.starFill,starR:t.starR,starOpacity:t.starOpacity,boardOverlay:t.boardOverlay,frame:t.frame,gridExtra:t.gridExtra,stone:t=>e(Object.assign({},t,{cfg:i})),css:a,boardMotions:t.boardMotion?[{id:`bmo-${n}`,...t.boardMotion}]:[],stoneMotions:t.stoneMotion?[{id:`smo-${n}-ripple`,...t.stoneMotion}]:[]};return pt.push(o),o;},a=(e,t)=>`<rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${e})"${t||``}/>`;i({id:`ripple-calm`,name:`水波 · 浅溪晴光`,swatch:`#3fa9bd`,pageBg:`#dfeeed`,vars:{"--bd-bg":`#cfe9e6`,"--bd-line":`#2c6f7c`,"--bd-star":`#1e5a66`,"--st-black":`#2b4a52`,"--st-white":`#fbfefd`,"--ui-accent":`#2f8fa3`,"--bd-radius":`16px`},defs:`
      <linearGradient id="ripple-calm-base" x1="0" y1="0" x2=".6" y2="1">
        <stop offset="0" stop-color="#e7f6f2"/><stop offset=".42" stop-color="#cfeae6"/>
        <stop offset=".78" stop-color="#b7dcdc"/><stop offset="1" stop-color="#a3cfd4"/>
      </linearGradient>
      <!-- 溪底亮斑：太阳透过水面打在沙上的光池 -->
      <radialGradient id="ripple-calm-pool" cx="30%" cy="24%" r="60%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".68"/>
        <stop offset=".55" stop-color="#eafaf6" stop-opacity=".22"/>
        <stop offset="1" stop-color="#b7dcdc" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-calm-pool2" cx="76%" cy="80%" r="52%">
        <stop offset="0" stop-color="#8fd0c4" stop-opacity=".30"/>
        <stop offset="1" stop-color="#a8d4d6" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 折射：整张网格过这个滤镜，线弯成水下的样子（scale 5.4，安全的量级） -->
      <filter id="ripple-calm-refract" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency=".016 .042" numOctaves="3" seed="17" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 平行水波：横向长条纹（不是同心环，避开「靶环」感），带虚线缺口打散 -->
      <pattern id="ripple-calm-wave" width="120" height="34" patternUnits="userSpaceOnUse">
        <path d="M0 9Q30 1 60 9T120 9" fill="none" stroke="#ffffff" stroke-width="5.2" opacity=".17" stroke-dasharray="42 22"/>
        <path d="M0 22Q30 14 60 22T120 22" fill="none" stroke="#7fc4bd" stroke-width="4.4" opacity=".15" stroke-dasharray="30 28"/>
        <path d="M0 30Q30 24 60 30T120 30" fill="none" stroke="#ffffff" stroke-width="3" opacity=".13" stroke-dasharray="24 32"/>
      </pattern>
      <!-- 水面高光带：斜向柔亮 -->
      <linearGradient id="ripple-calm-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".40" stop-color="#ffffff" stop-opacity=".34"/>
        <stop offset=".52" stop-color="#eafcff" stop-opacity=".44"/>
        <stop offset=".66" stop-color="#ffffff" stop-opacity=".10"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-calm-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="5" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-calm-Black" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#6d99a2"/><stop offset=".30" stop-color="#3b6069"/>
        <stop offset=".68" stop-color="#274850"/><stop offset="1" stop-color="#17333b"/>
      </radialGradient>
      <radialGradient id="ripple-calm-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f4fdfb"/>
        <stop offset=".70" stop-color="#d6efea"/><stop offset="1" stop-color="#a9d2ce"/>
      </radialGradient>
    `,boardFill:`url(#ripple-calm-base)`,boardOverlay:`
      ${a(`ripple-calm-pool`)}
      ${a(`ripple-calm-pool2`)}
      <g class="rp-calm-waves">
        <rect x="-140" y="-40" width="900" height="720" fill="url(#ripple-calm-wave)"/>
      </g>
      <rect class="rp-calm-glint" x="-160" y="-160" width="300" height="300" rx="60" fill="url(#ripple-calm-glint)" transform="rotate(28 310 310)"/>
    `,gridExtra:`<path d="M46 46H574M46 111.7H574M46 177.4H574M46 243.1H574M46 308.8H574M46 374.5H574M46 440.2H574M46 505.9H574M46 571.6H574" fill="none" stroke="#7fc4bd" stroke-width="2.6" opacity=".16" filter="url(#ripple-calm-refract)"/>`,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#3f9fae" stroke-width="1.2" opacity=".44"/>`,lineStroke:`#2c6f7c`,lineW:1.2,lineOpacity:.6,lineFilter:`ripple-calm-refract`,starFill:`#1e5a66`,starR:3.4,stone:{shadow:`#3d7a86`,shadowOpacity:.2,blackGlaze:`#ffffff`,bounce:`#7fd6e4`,arcColor:`#ffffff`,arcOpacity:.62,lastRing:`#1f7c8c`,lastCore:`#d8f6ff`},css:`
/* ★ 平行水波横移：整条波带缓慢向左流（幅度 46px，明显但不像抖动） */
#board .rp-calm-waves{animation:ripple-calm-flow 6s linear infinite}
@keyframes ripple-calm-flow{
  0%  {transform:translateX(0)}
  100%{transform:translateX(-120px)}
}
/* ★ 水面高光带扫过：从左上扫到右下，7s 一轮 */
#board .rp-calm-glint{animation:ripple-calm-glint 7s ease-in-out infinite}
@keyframes ripple-calm-glint{
  0%  {transform:translate(-120px,-120px) rotate(28deg);opacity:.25}
  45% {opacity:.95}
  100%{transform:translate(440px,440px) rotate(28deg);opacity:.25}
}
#board .ripple-calm-Last{transform-box:fill-box;transform-origin:center;animation:ripple-calm-RippleOut 2.3s ease-out infinite}
#board .ripple-calm-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-calm-RippleOut2 2.3s ease-out infinite .5s}
#board .ripple-calm-LastCore{animation:ripple-calm-core 1.5s ease-in-out infinite}
@keyframes ripple-calm-core{0%,100%{opacity:.28}50%{opacity:.7}}
`}),i({id:`ripple-spring`,name:`水波 · 雨后天光`,swatch:`#7fb3d8`,pageBg:`#edf5f9`,vars:{"--bd-bg":`#e2eff5`,"--bd-line":`#3a6d90`,"--bd-star":`#2a5674`,"--st-black":`#2f4b5e`,"--st-white":`#ffffff`,"--ui-accent":`#4b8fbf`,"--bd-radius":`18px`},defs:`
      <linearGradient id="ripple-spring-base" x1=".1" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#f6fbfe"/><stop offset=".40" stop-color="#e4f1f7"/>
        <stop offset=".74" stop-color="#d2e6f0"/><stop offset="1" stop-color="#bcd8e8"/>
      </linearGradient>
      <radialGradient id="ripple-spring-light" cx="34%" cy="20%" r="66%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".92"/>
        <stop offset=".48" stop-color="#f2fafe" stop-opacity=".30"/>
        <stop offset="1" stop-color="#cfe4ef" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-spring-cool" cx="80%" cy="86%" r="54%">
        <stop offset="0" stop-color="#8fb6d4" stop-opacity=".26"/>
        <stop offset="1" stop-color="#bcd8e8" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 天光被水波切碎的折射（比 calms 更细密一点） -->
      <filter id="ripple-spring-refract" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency=".019 .038" numOctaves="3" seed="23" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 雨滴落点：同心涟漪一律「淡、粗」——粗线 + 低透明度，被位移打散成碎光而不是靶环 -->
      <pattern id="ripple-spring-drops" width="88" height="88" patternUnits="userSpaceOnUse">
        <circle cx="44" cy="44" r="30" fill="none" stroke="#7fb3d8" stroke-width="4.6" opacity=".13"/>
        <circle cx="44" cy="44" r="17" fill="none" stroke="#a9cfe6" stroke-width="3.4" opacity=".11"/>
        <circle cx="44" cy="44" r="6"  fill="#ffffff" opacity=".30"/>
      </pattern>
      <pattern id="ripple-spring-drops2" width="118" height="118" patternUnits="userSpaceOnUse">
        <circle cx="59" cy="59" r="42" fill="none" stroke="#5f9dc4" stroke-width="5.4" opacity=".10"/>
        <circle cx="20" cy="94" r="14" fill="none" stroke="#a9cfe6" stroke-width="3" opacity=".10"/>
      </pattern>
      <!-- 水面天光带 -->
      <linearGradient id="ripple-spring-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".46" stop-color="#ffffff" stop-opacity=".55"/>
        <stop offset=".56" stop-color="#f4fcff" stop-opacity=".62"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-spring-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="12" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-spring-Black" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#7898ab"/><stop offset=".30" stop-color="#476b80"/>
        <stop offset=".68" stop-color="#2f4f63"/><stop offset="1" stop-color="#223c4c"/>
      </radialGradient>
      <radialGradient id="ripple-spring-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".38" stop-color="#fbfdff"/>
        <stop offset=".72" stop-color="#e2eef7"/><stop offset="1" stop-color="#b9d2e2"/>
      </radialGradient>
    `,boardFill:`url(#ripple-spring-base)`,boardOverlay:`
      ${a(`ripple-spring-light`)}
      ${a(`ripple-spring-cool`)}
      <g class="rp-spring-drops">
        <rect x="-120" y="-120" width="880" height="880" fill="url(#ripple-spring-drops)"/>
      </g>
      <g class="rp-spring-drops2">
        <rect x="-120" y="-120" width="880" height="880" fill="url(#ripple-spring-drops2)"/>
      </g>
      <rect class="rp-spring-glint" x="-140" y="-140" width="280" height="280" rx="50" fill="url(#ripple-spring-glint)" transform="rotate(26 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="17" fill="none" stroke="#6aa6cc" stroke-width="1.3" opacity=".5"/>`,lineStroke:`#3a6d90`,lineW:1.15,lineOpacity:.64,lineFilter:`ripple-spring-refract`,starFill:`#2a5674`,starR:3.4,stone:{shadow:`#4d7d96`,shadowOpacity:.2,blackGlaze:`#ffffff`,bounce:`#9fd8ef`,arcColor:`#ffffff`,arcOpacity:.66,lastRing:`#2f6f9c`,lastCore:`#eaf7ff`},css:`
/* ★ 雨滴同心波：两层错位、反向极其缓慢地扩散/收拢，制造落雨感 */
#board .rp-spring-drops{animation:ripple-spring-rain 9s ease-in-out infinite}
@keyframes ripple-spring-rain{
  0%  {transform:translate(0,0) scale(1);opacity:.85}
  50% {transform:translate(-10px,-14px) scale(1.06);opacity:1}
  100%{transform:translate(0,0) scale(1);opacity:.85}
}
#board .rp-spring-drops2{animation:ripple-spring-rain2 13s ease-in-out infinite}
@keyframes ripple-spring-rain2{
  0%  {transform:translate(0,0) scale(1.04);opacity:.7}
  50% {transform:translate(14px,10px) scale(1);opacity:1}
  100%{transform:translate(0,0) scale(1.04);opacity:.7}
}
/* ★ 天光带缓慢扫过（幅度大，一眼看得出来） */
#board .rp-spring-glint{animation:ripple-spring-glint 8s ease-in-out infinite}
@keyframes ripple-spring-glint{
  0%  {transform:translate(-110px,-110px) rotate(26deg);opacity:.34}
  50% {opacity:.9}
  100%{transform:translate(430px,430px) rotate(26deg);opacity:.34}
}
#board .ripple-spring-Last{transform-box:fill-box;transform-origin:center;animation:ripple-spring-RippleOut 2.1s ease-out infinite}
#board .ripple-spring-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-spring-RippleOut2 2.1s ease-out infinite .45s}
#board .ripple-spring-LastCore{animation:ripple-spring-core 1.4s ease-in-out infinite}
@keyframes ripple-spring-core{0%,100%{opacity:.3}50%{opacity:.75}}
`}),i({id:`ripple-pool`,name:`水波 · 深潭墨绿`,swatch:`#1f7a6a`,pageBg:`#07100f`,vars:{"--bd-bg":`#0b2422`,"--bd-line":`#7fd0c0`,"--bd-star":`#cdf3e8`,"--st-black":`#123330`,"--st-white":`#e8fbf6`,"--ui-accent":`#1f7a6a`,"--bd-radius":`14px`},defs:`
      <linearGradient id="ripple-pool-base" x1=".1" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#12403a"/><stop offset=".42" stop-color="#0e312e"/>
        <stop offset=".74" stop-color="#0a2523"/><stop offset="1" stop-color="#061716"/>
      </linearGradient>
      <!-- 潭心的两点柔光：暗底绝不填成一块纯色 -->
      <radialGradient id="ripple-pool-glowA" cx="38%" cy="32%" r="58%">
        <stop offset="0" stop-color="#4fb8a4" stop-opacity=".38"/>
        <stop offset=".55" stop-color="#1f7a6a" stop-opacity=".14"/>
        <stop offset="1" stop-color="#08201e" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-pool-glowB" cx="80%" cy="82%" r="60%">
        <stop offset="0" stop-color="#2a8f86" stop-opacity=".26"/>
        <stop offset="1" stop-color="#051413" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-pool-deep" cx="52%" cy="56%" r="72%">
        <stop offset="0" stop-color="#12564d" stop-opacity=".42"/>
        <stop offset="1" stop-color="#04100f" stop-opacity=".66"/>
      </radialGradient>
      <!-- ★ 核心折射：低频 + scale 5.5（上一版被认可的量级） -->
      <filter id="ripple-pool-refract" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="9" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- ★ 涟漪：淡 + 粗 + 低对比。stroke-width 大（3.6~5），opacity 只 .07~.12，
           经折射滤镜打散后是水光碎点，不是一圈实线靶环 -->
      <pattern id="ripple-pool-ringA" width="64" height="64" patternUnits="userSpaceOnUse">
        <circle cx="32" cy="32" r="24" fill="none" stroke="#7fd4e8" stroke-width="4.2" opacity=".12" stroke-dasharray="22 18"/>
        <circle cx="32" cy="32" r="13" fill="none" stroke="#9ae2f0" stroke-width="3.2" opacity=".1" stroke-dasharray="13 11"/>
      </pattern>
      <pattern id="ripple-pool-ringB" width="92" height="92" patternUnits="userSpaceOnUse">
        <circle cx="46" cy="46" r="37" fill="none" stroke="#5fc3dd" stroke-width="5" opacity=".1" stroke-dasharray="34 26"/>
        <circle cx="46" cy="46" r="21" fill="none" stroke="#8adcee" stroke-width="3.4" opacity=".082" stroke-dasharray="20 16"/>
      </pattern>
      <linearGradient id="ripple-pool-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#cdf3ff" stop-opacity="0"/>
        <stop offset=".42" stop-color="#cdf3ff" stop-opacity=".14"/>
        <stop offset=".54" stop-color="#eafcff" stop-opacity=".18"/>
        <stop offset="1" stop-color="#cdf3ff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-pool-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-pool-Black" cx="32%" cy="26%" r="74%">
        <stop offset="0" stop-color="#3f7f72"/><stop offset=".28" stop-color="#1b4f47"/>
        <stop offset=".68" stop-color="#0c302c"/><stop offset="1" stop-color="#041715"/>
      </radialGradient>
      <radialGradient id="ripple-pool-White" cx="32%" cy="26%" r="74%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#e8fbf6"/>
        <stop offset=".68" stop-color="#b3e2d8"/><stop offset="1" stop-color="#74b6ad"/>
      </radialGradient>
    `,boardFill:`url(#ripple-pool-base)`,boardOverlay:`
      ${a(`ripple-pool-glowA`)}
      ${a(`ripple-pool-glowB`)}
      ${a(`ripple-pool-deep`)}
      <g class="rp-pool-ringA">
        <rect x="-140" y="-140" width="900" height="900" fill="url(#ripple-pool-ringA)"/>
      </g>
      <g class="rp-pool-ringB">
        <rect x="-140" y="-140" width="900" height="900" fill="url(#ripple-pool-ringB)"/>
      </g>
      <rect class="rp-pool-glint" x="-150" y="-150" width="300" height="300" rx="60" fill="url(#ripple-pool-glint)" transform="rotate(30 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#7fd0c0" stroke-width="1.2" opacity=".34"/>`,lineStroke:`#8fd8ea`,lineW:1.05,lineOpacity:.48,lineFilter:`ripple-pool-refract`,starFill:`#d8f6ff`,starR:3.2,starOpacity:.88,stone:{shadow:`#02181a`,shadowOpacity:.4,blackGlaze:`#dcfaff`,blackGlazeOpacity:.74,blackEdge:`rgba(140,225,205,.34)`,whiteEdge:`rgba(90,180,175,.46)`,bounce:`#5fc9bd`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#cdf3ff`,lastCore:`#eafcff`},css:`
/* ★ 两层涟漪反向漂移：干涉感来自「错位 + 反向」，不是靠画得更密 */
#board .rp-pool-ringA{animation:ripple-pool-driftA 17s linear infinite}
@keyframes ripple-pool-driftA{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-64px,-64px)}
}
#board .rp-pool-ringB{animation:ripple-pool-driftB 23s linear infinite}
@keyframes ripple-pool-driftB{
  0%  {transform:translate(0,0)}
  100%{transform:translate(92px,46px)}
}
/* ★ 水面高光带扫过 */
#board .rp-pool-glint{animation:ripple-pool-glint 9s ease-in-out infinite}
@keyframes ripple-pool-glint{
  0%  {transform:translate(-130px,-130px) rotate(30deg);opacity:.3}
  50% {opacity:.85}
  100%{transform:translate(450px,450px) rotate(30deg);opacity:.3}
}
#board .ripple-pool-Last{transform-box:fill-box;transform-origin:center;animation:ripple-pool-RippleOut 2.4s ease-out infinite}
#board .ripple-pool-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-pool-RippleOut2 2.4s ease-out infinite .55s}
#board .ripple-pool-LastCore{animation:ripple-pool-core 1.6s ease-in-out infinite}
@keyframes ripple-pool-core{0%,100%{opacity:.25}50%{opacity:.68}}
`}),i({id:`ripple-sea`,name:`水波 · 海面长浪`,swatch:`#1d7fa8`,pageBg:`#0a1a24`,vars:{"--bd-bg":`#12415c`,"--bd-line":`#9fd6ea`,"--bd-star":`#e0f6ff`,"--st-black":`#123a4e`,"--st-white":`#eefbff`,"--ui-accent":`#1d7fa8`,"--bd-radius":`14px`},defs:`
      <linearGradient id="ripple-sea-base" x1=".2" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#1a5c7a"/><stop offset=".38" stop-color="#134a66"/>
        <stop offset=".74" stop-color="#0e3a52"/><stop offset="1" stop-color="#092838"/>
      </linearGradient>
      <radialGradient id="ripple-sea-horizon" cx="50%" cy="6%" r="72%">
        <stop offset="0" stop-color="#bfe8f8" stop-opacity=".40"/>
        <stop offset=".4" stop-color="#5fa8c8" stop-opacity=".16"/>
        <stop offset="1" stop-color="#0e3a52" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-sea-near" cx="50%" cy="96%" r="58%">
        <stop offset="0" stop-color="#061d2a" stop-opacity=".62"/>
        <stop offset="1" stop-color="#0a2e42" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 海面折射：横向频率更快（长浪是横向拉长的） -->
      <filter id="ripple-sea-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".011 .034" numOctaves="3" seed="41" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="6.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 长浪带：斜向、长波长、粗带（不是圈） -->
      <pattern id="ripple-sea-swell" width="200" height="76" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
        <path d="M0 14Q50 0 100 14T200 14" fill="none" stroke="#cdf0fb" stroke-width="7" opacity=".13"/>
        <path d="M0 40Q50 26 100 40T200 40" fill="none" stroke="#8fd0e6" stroke-width="5.6" opacity=".11"/>
        <path d="M0 62Q50 50 100 62T200 62" fill="none" stroke="#cdf0fb" stroke-width="4" opacity=".09"/>
      </pattern>
      <pattern id="ripple-sea-foam" width="150" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
        <path d="M0 26Q37 14 75 26T150 26" fill="none" stroke="#ffffff" stroke-width="3.4" opacity=".10" stroke-dasharray="18 26"/>
      </pattern>
      <linearGradient id="ripple-sea-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".44" stop-color="#d8f4ff" stop-opacity=".26"/>
        <stop offset=".56" stop-color="#eafcff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-sea-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="8" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-sea-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#4a94b4"/><stop offset=".28" stop-color="#1d5c7c"/>
        <stop offset=".68" stop-color="#0e3a52"/><stop offset="1" stop-color="#07202e"/>
      </radialGradient>
      <radialGradient id="ripple-sea-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#eefbff"/>
        <stop offset=".70" stop-color="#bce4f2"/><stop offset="1" stop-color="#80bed6"/>
      </radialGradient>
    `,boardFill:`url(#ripple-sea-base)`,boardOverlay:`
      ${a(`ripple-sea-horizon`)}
      <g class="rp-sea-swell">
        <rect x="-220" y="-160" width="1100" height="1000" fill="url(#ripple-sea-swell)"/>
      </g>
      <g class="rp-sea-foam">
        <rect x="-220" y="-160" width="1100" height="1000" fill="url(#ripple-sea-foam)"/>
      </g>
      ${a(`ripple-sea-near`)}
      <rect class="rp-sea-glint" x="-160" y="-160" width="320" height="320" rx="70" fill="url(#ripple-sea-glint)" transform="rotate(32 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#9fd6ea" stroke-width="1.2" opacity=".3"/>`,lineStroke:`#a8dcee`,lineW:1.05,lineOpacity:.5,lineFilter:`ripple-sea-refract`,starFill:`#e0f6ff`,starR:3.3,starOpacity:.9,stone:{shadow:`#041c28`,shadowOpacity:.42,blackGlaze:`#e6fbff`,blackGlazeOpacity:.72,bounce:`#4fa8ca`,arcColor:`#ffffff`,arcOpacity:.54,lastRing:`#d6f6ff`,lastCore:`#eafcff`},css:`
/* ★ 长浪斜向流动：8s 位移 (-90,+70)，是整个棋盘级的明显移动 */
#board .rp-sea-swell{animation:ripple-sea-flow 8s linear infinite}
@keyframes ripple-sea-flow{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-90px,72px)}
}
/* 泡沫层反方向流，两层交错才有海面感 */
#board .rp-sea-foam{animation:ripple-sea-foam 11s linear infinite}
@keyframes ripple-sea-foam{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-150px,58px)}
}
/* ★ 海面高光带扫过 */
#board .rp-sea-glint{animation:ripple-sea-glint 10s ease-in-out infinite}
@keyframes ripple-sea-glint{
  0%  {transform:translate(-140px,-140px) rotate(32deg);opacity:.28}
  50% {opacity:.8}
  100%{transform:translate(470px,470px) rotate(32deg);opacity:.28}
}
#board .ripple-sea-Last{transform-box:fill-box;transform-origin:center;animation:ripple-sea-RippleOut 2.5s ease-out infinite}
#board .ripple-sea-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-sea-RippleOut2 2.5s ease-out infinite .6s}
#board .ripple-sea-LastCore{animation:ripple-sea-core 1.6s ease-in-out infinite}
@keyframes ripple-sea-core{0%,100%{opacity:.26}50%{opacity:.7}}
`}),i({id:`ripple-rain`,name:`水波 · 雨落水面`,swatch:`#4a7fa8`,pageBg:`#080f16`,vars:{"--bd-bg":`#0f2534`,"--bd-line":`#8ec2dd`,"--bd-star":`#dcf2ff`,"--st-black":`#10303f`,"--st-white":`#e9f7ff`,"--ui-accent":`#3d7ba0`,"--bd-radius":`13px`},defs:`
      <linearGradient id="ripple-rain-base" x1=".1" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#173c52"/><stop offset=".42" stop-color="#112d3f"/>
        <stop offset=".76" stop-color="#0c2130"/><stop offset="1" stop-color="#071620"/>
      </linearGradient>
      <radialGradient id="ripple-rain-glow" cx="66%" cy="18%" r="62%">
        <stop offset="0" stop-color="#7fc4e0" stop-opacity=".30"/>
        <stop offset=".55" stop-color="#2f6d90" stop-opacity=".12"/>
        <stop offset="1" stop-color="#0a1c28" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-rain-deep" cx="40%" cy="72%" r="66%">
        <stop offset="0" stop-color="#061620" stop-opacity=".55"/>
        <stop offset="1" stop-color="#0c2230" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 雨点把水面打得全是碎波，折射频率比深潭更高、位移略小 -->
      <filter id="ripple-rain-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".022 .046" numOctaves="3" seed="63" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 密集小落点：很小的同心环（r 只有 5~11），且带虚线缺口，
           经折射后是碎光点阵，而不是满地小图章 -->
      <pattern id="ripple-rain-hit" width="46" height="46" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="14" r="9" fill="none" stroke="#a8dcf0" stroke-width="3.2" opacity=".12" stroke-dasharray="10 7"/>
        <circle cx="34" cy="33" r="6" fill="none" stroke="#cdeaf8" stroke-width="2.4" opacity=".11" stroke-dasharray="7 5"/>
        <circle cx="12" cy="14" r="1.8" fill="#eafcff" opacity=".2"/>
      </pattern>
      <pattern id="ripple-rain-hit2" width="71" height="71" patternUnits="userSpaceOnUse">
        <circle cx="22" cy="24" r="13" fill="none" stroke="#6fb0cc" stroke-width="3.6" opacity=".10" stroke-dasharray="14 10"/>
        <circle cx="56" cy="55" r="8" fill="none" stroke="#a8dcf0" stroke-width="2.6" opacity=".09" stroke-dasharray="9 6"/>
      </pattern>
      <!-- 雨丝：斜向细短线 -->
      <pattern id="ripple-rain-streak" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
        <path d="M6 0V13" stroke="#cdeaf8" stroke-width="1.3" opacity=".16" stroke-linecap="round"/>
        <path d="M26 14V22" stroke="#a8dcf0" stroke-width="1.1" opacity=".13" stroke-linecap="round"/>
      </pattern>
      <filter id="ripple-rain-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="15" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-rain-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#3d7f9e"/><stop offset=".28" stop-color="#17455c"/>
        <stop offset=".68" stop-color="#0b2838"/><stop offset="1" stop-color="#05131c"/>
      </radialGradient>
      <radialGradient id="ripple-rain-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#e9f7ff"/>
        <stop offset=".70" stop-color="#b6dcef"/><stop offset="1" stop-color="#78aec9"/>
      </radialGradient>
    `,boardFill:`url(#ripple-rain-base)`,boardOverlay:`
      ${a(`ripple-rain-glow`)}
      ${a(`ripple-rain-deep`)}
      <g class="rp-rain-hit">
        <rect x="-100" y="-160" width="860" height="960" fill="url(#ripple-rain-hit)"/>
      </g>
      <g class="rp-rain-hit2">
        <rect x="-100" y="-160" width="860" height="960" fill="url(#ripple-rain-hit2)"/>
      </g>
      <g class="rp-rain-streak">
        <rect x="-100" y="-160" width="860" height="960" fill="url(#ripple-rain-streak)"/>
      </g>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="14" fill="none" stroke="#8ec2dd" stroke-width="1.2" opacity=".3"/>`,lineStroke:`#9ccde6`,lineW:1.05,lineOpacity:.46,lineFilter:`ripple-rain-refract`,starFill:`#dcf2ff`,starR:3.1,starOpacity:.86,stone:{shadow:`#03121b`,shadowOpacity:.44,blackGlaze:`#dcf7ff`,blackGlazeOpacity:.7,bounce:`#4d95b5`,arcColor:`#ffffff`,arcOpacity:.48,lastRing:`#cdefff`,lastCore:`#eafcff`},css:`
/* ★ 雨点层斜向下落：3.5s 位移 (-22,+46)，循环无缝（pattern 高度 46 的倍数） */
#board .rp-rain-hit{animation:ripple-rain-fall 3.5s linear infinite}
@keyframes ripple-rain-fall{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-23px,46px)}
}
#board .rp-rain-hit2{animation:ripple-rain-fall2 6s linear infinite}
@keyframes ripple-rain-fall2{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-35.5px,71px)}
}
/* ★ 雨丝下落更快，斜度更大（这是「在下雨」而不是「有纹理」的关键） */
#board .rp-rain-streak{animation:ripple-rain-streakfall 1.6s linear infinite}
@keyframes ripple-rain-streakfall{
  0%  {transform:translate(0,0)}
  100%{transform:translate(11px,40px)}
}
#board .ripple-rain-Last{transform-box:fill-box;transform-origin:center;animation:ripple-rain-RippleOut 2s ease-out infinite}
#board .ripple-rain-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-rain-RippleOut2 2s ease-out infinite .4s}
#board .ripple-rain-LastCore{animation:ripple-rain-core 1.2s ease-in-out infinite}
@keyframes ripple-rain-core{0%,100%{opacity:.3}50%{opacity:.8}}
`}),i({id:`ripple-ice`,name:`水波 · 冰面银灰`,swatch:`#8fb6cc`,pageBg:`#e6eef2`,vars:{"--bd-bg":`#dbe7ee`,"--bd-line":`#42647a`,"--bd-star":`#33566c`,"--st-black":`#33495a`,"--st-white":`#fdfeff`,"--ui-accent":`#5c8aa6`,"--bd-radius":`10px`},defs:`
      <linearGradient id="ripple-ice-base" x1=".15" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#eaf3f8"/><stop offset=".38" stop-color="#d5e3ec"/>
        <stop offset=".74" stop-color="#bfd2e0"/><stop offset="1" stop-color="#aabfce"/>
      </linearGradient>
      <radialGradient id="ripple-ice-sheen" cx="36%" cy="22%" r="64%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".56"/>
        <stop offset=".52" stop-color="#eaf4f9" stop-opacity=".16"/>
        <stop offset="1" stop-color="#c8dae4" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-ice-blue" cx="78%" cy="84%" r="56%">
        <stop offset="0" stop-color="#8fb6cc" stop-opacity=".30"/>
        <stop offset="1" stop-color="#c2d5e0" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 冰的折射比水硬、比水浅（位移小一点、频率高一点），线是「碎折」不是「软弯」 -->
      <filter id="ripple-ice-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".026 .021" numOctaves="3" seed="37" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 冰裂：直折线而不是同心圆（避免靶环） -->
      <g id="ripple-ice-cracks">
        <path d="M78 154L186 208L214 320L352 356L430 470" fill="none" stroke="#8fb6cc" stroke-width="2.6" opacity=".22"/>
        <path d="M186 208L292 176L340 96" fill="none" stroke="#a8c6d8" stroke-width="2.2" opacity=".19"/>
        <path d="M214 320L128 396L96 520" fill="none" stroke="#a8c6d8" stroke-width="2" opacity=".17"/>
        <path d="M352 356L470 314L556 344" fill="none" stroke="#8fb6cc" stroke-width="2.4" opacity=".2"/>
        <path d="M418 92L470 168L570 196" fill="none" stroke="#b6d0de" stroke-width="2" opacity=".16"/>
        <path d="M136 96L96 200L62 236" fill="none" stroke="#b6d0de" stroke-width="1.8" opacity=".15"/>
        <path d="M292 176L316 262L430 296" fill="none" stroke="#8fb6cc" stroke-width="1.9" opacity=".16"/>
      </g>
      <!-- 冰面的泛白气泡/霜斑（压得很淡：它在网格之上，太亮会把网格糊掉） -->
      <pattern id="ripple-ice-frost" width="58" height="58" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="18" r="7" fill="#ffffff" opacity=".09"/>
        <circle cx="44" cy="42" r="5" fill="#ffffff" opacity=".07"/>
        <circle cx="12" cy="46" r="3.4" fill="#ffffff" opacity=".06"/>
      </pattern>
      <linearGradient id="ripple-ice-cold" x1="0" y1="0" x2="1" y2=".8">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".42" stop-color="#ffffff" stop-opacity=".24"/>
        <stop offset=".56" stop-color="#f4fbff" stop-opacity=".28"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-ice-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="19" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-ice-Black" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#7e97a8"/><stop offset=".30" stop-color="#4d6879"/>
        <stop offset=".68" stop-color="#33495a"/><stop offset="1" stop-color="#243645"/>
      </radialGradient>
      <radialGradient id="ripple-ice-White" cx="34%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".40" stop-color="#fbfdff"/>
        <stop offset=".74" stop-color="#e4eef4"/><stop offset="1" stop-color="#bdd0dc"/>
      </radialGradient>
    `,boardFill:`url(#ripple-ice-base)`,boardOverlay:`
      ${a(`ripple-ice-sheen`)}
      ${a(`ripple-ice-blue`)}
      <g class="rp-ice-cracks" filter="url(#ripple-ice-refract)">
        <use href="#ripple-ice-cracks"/>
      </g>
      <rect class="rp-ice-cold" x="-150" y="-150" width="300" height="300" rx="60" fill="url(#ripple-ice-cold)" transform="rotate(24 310 310)"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#ripple-ice-frost)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="11" fill="none" stroke="#7fa4bc" stroke-width="1.4" opacity=".5"/>
      <rect x="9" y="9" width="602" height="602" rx="8" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".5"/>`,lineStroke:`#33556e`,lineW:1.25,lineOpacity:.7,lineFilter:`ripple-ice-refract`,starFill:`#2a4a60`,starR:3.4,stone:{shadow:`#5c7c90`,shadowOpacity:.22,blackGlaze:`#ffffff`,blackGlazeOpacity:.8,blackEdge:`rgba(120,165,195,.4)`,whiteEdge:`rgba(90,130,160,.5)`,bounce:`#a8cede`,arcColor:`#ffffff`,arcOpacity:.72,lastRing:`#3d6d8c`,lastCore:`#eef8ff`},css:`
/* ★ 冰下寒光带游走：14s 很慢，但位移 480px，是「冰在动」而不是「有个亮点」 */
#board .rp-ice-cold{animation:ripple-ice-cold 14s ease-in-out infinite}
@keyframes ripple-ice-cold{
  0%  {transform:translate(-70px,-90px) rotate(24deg);opacity:.4}
  50% {transform:translate(360px,300px) rotate(24deg);opacity:.86}
  100%{transform:translate(-70px,-90px) rotate(24deg);opacity:.4}
}
/* ★ 冰裂纹微微起伏（scale + 极轻旋转），像冰在应力下呼吸 */
#board .rp-ice-cracks{transform-box:fill-box;transform-origin:center;animation:ripple-ice-breathe 12s ease-in-out infinite}
@keyframes ripple-ice-breathe{
  0%  {transform:scale(1) rotate(0deg);opacity:.72}
  50% {transform:scale(1.035) rotate(.7deg);opacity:1}
  100%{transform:scale(1) rotate(0deg);opacity:.72}
}
#board .ripple-ice-Last{transform-box:fill-box;transform-origin:center;animation:ripple-ice-RippleOut 2.2s ease-out infinite}
#board .ripple-ice-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-ice-RippleOut2 2.2s ease-out infinite .5s}
#board .ripple-ice-LastCore{animation:ripple-ice-core 1.5s ease-in-out infinite}
@keyframes ripple-ice-core{0%,100%{opacity:.3}50%{opacity:.72}}
`}),i({id:`ripple-onsen`,name:`水波 · 温泉水汽`,swatch:`#4d9a9a`,pageBg:`#0f1d1d`,vars:{"--bd-bg":`#2c4f4f`,"--bd-line":`#bce8e2`,"--bd-star":`#f0fffc`,"--st-black":`#26484a`,"--st-white":`#fbfefd`,"--ui-accent":`#4d9a9a`,"--bd-radius":`16px`},defs:`
      <linearGradient id="ripple-onsen-base" x1=".15" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#3f736e"/><stop offset=".38" stop-color="#325f5e"/>
        <stop offset=".74" stop-color="#224a4c"/><stop offset="1" stop-color="#173638"/>
      </linearGradient>
      <radialGradient id="ripple-onsen-warm" cx="42%" cy="30%" r="62%">
        <stop offset="0" stop-color="#d8f0e8" stop-opacity=".3"/>
        <stop offset=".5" stop-color="#8fc4bc" stop-opacity=".11"/>
        <stop offset="1" stop-color="#2b5658" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-onsen-deep" cx="62%" cy="82%" r="58%">
        <stop offset="0" stop-color="#173638" stop-opacity=".55"/>
        <stop offset="1" stop-color="#2b5658" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 温泉水比溪水浑，折射更「软」、位移略大 -->
      <filter id="ripple-onsen-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".013 .026" numOctaves="3" seed="51" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.8" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 水面暖雾：大团、极淡的柔光斑（不是圈） -->
      <pattern id="ripple-onsen-haze" width="130" height="130" patternUnits="userSpaceOnUse">
        <ellipse cx="40" cy="46" rx="34" ry="24" fill="#ffffff" opacity=".05"/>
        <ellipse cx="94" cy="98" rx="28" ry="19" fill="#eafaf6" opacity=".042"/>
      </pattern>
      <pattern id="ripple-onsen-haze2" width="180" height="180" patternUnits="userSpaceOnUse">
        <ellipse cx="64" cy="70" rx="48" ry="32" fill="#d8f2ec" opacity=".042"/>
        <ellipse cx="140" cy="28" rx="34" ry="22" fill="#ffffff" opacity=".036"/>
      </pattern>
      <!-- 蒸汽上升的竖条（极淡） -->
      <pattern id="ripple-onsen-steam" width="54" height="120" patternUnits="userSpaceOnUse">
        <path d="M14 120Q26 90 14 62T14 0" fill="none" stroke="#ffffff" stroke-width="6" opacity=".05"/>
        <path d="M40 120Q28 88 40 58T40 0" fill="none" stroke="#eafaf6" stroke-width="4.4" opacity=".04"/>
      </pattern>
      <linearGradient id="ripple-onsen-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".44" stop-color="#f4fffb" stop-opacity=".18"/>
        <stop offset=".58" stop-color="#ffffff" stop-opacity=".20"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-onsen-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-onsen-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#6fa8a2"/><stop offset=".30" stop-color="#3a6a68"/>
        <stop offset=".68" stop-color="#26484a"/><stop offset="1" stop-color="#183638"/>
      </radialGradient>
      <radialGradient id="ripple-onsen-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".38" stop-color="#f6fffd"/>
        <stop offset=".72" stop-color="#d8efea"/><stop offset="1" stop-color="#a8cfc9"/>
      </radialGradient>
    `,boardFill:`url(#ripple-onsen-base)`,boardOverlay:`
      ${a(`ripple-onsen-warm`)}
      ${a(`ripple-onsen-deep`)}
      <g class="rp-onsen-haze">
        <rect x="-160" y="-160" width="940" height="940" fill="url(#ripple-onsen-haze)"/>
      </g>
      <g class="rp-onsen-haze2">
        <rect x="-160" y="-160" width="940" height="940" fill="url(#ripple-onsen-haze2)"/>
      </g>
      <g class="rp-onsen-steam">
        <rect x="-120" y="-180" width="900" height="1000" fill="url(#ripple-onsen-steam)"/>
      </g>
      <rect class="rp-onsen-glint" x="-150" y="-150" width="300" height="300" rx="60" fill="url(#ripple-onsen-glint)" transform="rotate(20 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#bce8e2" stroke-width="1.2" opacity=".34"/>`,lineStroke:`#cdf0ea`,lineW:1.15,lineOpacity:.56,lineFilter:`ripple-onsen-refract`,starFill:`#f0fffc`,starR:3.2,starOpacity:.86,stone:{shadow:`#0d2324`,shadowOpacity:.42,blackGlaze:`#eafff9`,blackGlazeOpacity:.7,bounce:`#6fc0b4`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#dcfff6`,lastCore:`#f0fffc`},css:``,boardMotion:{name:`水汽上升 · 暖光扫过`,desc:`两层水汽与蒸汽缓缓上飘，一团的暖光斜着扫过水面`,css:()=>`
#board .rp-onsen-haze{animation:ripple-onsen-rise 9s linear infinite}
@keyframes ripple-onsen-rise{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-18px,-130px)}
}
#board .rp-onsen-haze2{animation:ripple-onsen-rise2 14s linear infinite}
@keyframes ripple-onsen-rise2{
  0%  {transform:translate(0,0)}
  100%{transform:translate(26px,-180px)}
}
#board .rp-onsen-steam{animation:ripple-onsen-steam 11s linear infinite}
@keyframes ripple-onsen-steam{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-14px,-240px)}
}
#board .rp-onsen-glint{animation:ripple-onsen-glint 11s ease-in-out infinite}
@keyframes ripple-onsen-glint{
  0%  {transform:translate(-120px,-120px) rotate(20deg);opacity:.3}
  50% {opacity:.82}
  100%{transform:translate(420px,420px) rotate(20deg);opacity:.3}
}
${r(`#board .rp-onsen-haze,#board .rp-onsen-haze2,#board .rp-onsen-steam,#board .rp-onsen-glint`)}
`},stoneMotion:{name:`当前手涟漪`,desc:`最后一手外两圈错相位的水纹扩散 + 核心光斑呼吸`,css:()=>n(`ripple-onsen`)+t(`ripple-onsen`,`.24/.62`)}}),i({id:`ripple-tide`,name:`水波 · 潮汐月银`,swatch:`#6f8fc4`,pageBg:`#0a0e1a`,vars:{"--bd-bg":`#141d33`,"--bd-line":`#a8bce6`,"--bd-star":`#e6eeff`,"--st-black":`#1a2540`,"--st-white":`#f0f5ff`,"--ui-accent":`#5b7bb4`,"--bd-radius":`14px`},defs:`
      <linearGradient id="ripple-tide-base" x1=".1" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#1e2b4a"/><stop offset=".40" stop-color="#172138"/>
        <stop offset=".76" stop-color="#101828"/><stop offset="1" stop-color="#0a0f1c"/>
      </linearGradient>
      <radialGradient id="ripple-tide-moon" cx="28%" cy="16%" r="58%">
        <stop offset="0" stop-color="#cfe0ff" stop-opacity=".38"/>
        <stop offset=".46" stop-color="#7f96d0" stop-opacity=".14"/>
        <stop offset="1" stop-color="#101828" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-tide-deep" cx="70%" cy="86%" r="60%">
        <stop offset="0" stop-color="#080d1a" stop-opacity=".6"/>
        <stop offset="1" stop-color="#141d33" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 潮水的折射是「一排排」的：横向频率高、纵向低，位移 5.6 -->
      <filter id="ripple-tide-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".017 .009" numOctaves="3" seed="71" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="5.6" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 潮线：一排排水平长波（不是同心环） -->
      <pattern id="ripple-tide-line" width="160" height="48" patternUnits="userSpaceOnUse">
        <path d="M0 8Q40 -2 80 8T160 8" fill="none" stroke="#cfdcff" stroke-width="5" opacity=".1" stroke-dasharray="66 30"/>
        <path d="M0 26Q40 16 80 26T160 26" fill="none" stroke="#9fb4e8" stroke-width="4.4" opacity=".085" stroke-dasharray="52 36"/>
        <path d="M0 41Q40 33 80 41T160 41" fill="none" stroke="#cfdcff" stroke-width="3" opacity=".07" stroke-dasharray="40 44"/>
      </pattern>
      <pattern id="ripple-tide-foam" width="120" height="32" patternUnits="userSpaceOnUse">
        <path d="M0 16Q30 6 60 16T120 16" fill="none" stroke="#ffffff" stroke-width="2.6" opacity=".10" stroke-dasharray="14 22"/>
      </pattern>
      <linearGradient id="ripple-tide-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e6eeff" stop-opacity="0"/>
        <stop offset=".44" stop-color="#e6eeff" stop-opacity=".15"/>
        <stop offset=".56" stop-color="#ffffff" stop-opacity=".18"/>
        <stop offset="1" stop-color="#e6eeff" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-tide-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="27" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-tide-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#5872ad"/><stop offset=".28" stop-color="#26386a"/>
        <stop offset=".68" stop-color="#172043"/><stop offset="1" stop-color="#0c1226"/>
      </radialGradient>
      <radialGradient id="ripple-tide-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f0f5ff"/>
        <stop offset=".70" stop-color="#ccd8f4"/><stop offset="1" stop-color="#94a8da"/>
      </radialGradient>
    `,boardFill:`url(#ripple-tide-base)`,boardOverlay:`
      ${a(`ripple-tide-moon`)}
      ${a(`ripple-tide-deep`)}
      <g class="rp-tide-line">
        <rect x="-160" y="-200" width="940" height="1020" fill="url(#ripple-tide-line)"/>
      </g>
      <g class="rp-tide-foam">
        <rect x="-160" y="-200" width="940" height="1020" fill="url(#ripple-tide-foam)"/>
      </g>
      <rect class="rp-tide-glint" x="-150" y="-150" width="300" height="300" rx="60" fill="url(#ripple-tide-glint)" transform="rotate(36 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#a8bce6" stroke-width="1.2" opacity=".3"/>`,lineStroke:`#b4c6ec`,lineW:1.05,lineOpacity:.48,lineFilter:`ripple-tide-refract`,starFill:`#e6eeff`,starR:3.2,starOpacity:.9,stone:{shadow:`#050913`,shadowOpacity:.46,blackGlaze:`#e6eeff`,blackGlazeOpacity:.7,bounce:`#6f8fc4`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#dbe6ff`,lastCore:`#f0f5ff`},css:`
/* ★ 潮线整体上下推移：9s 位移 96px（pattern 高 48 的倍数，接缝不着痕迹） */
#board .rp-tide-line{animation:ripple-tide-ebb 9s ease-in-out infinite}
@keyframes ripple-tide-ebb{
  0%  {transform:translate(0,0)}
  50% {transform:translate(-16px,-96px)}
  100%{transform:translate(0,0)}
}
/* 泡沫层反向、错相位，像潮水拍到又退回去 */
#board .rp-tide-foam{animation:ripple-tide-foam 6.5s ease-in-out infinite}
@keyframes ripple-tide-foam{
  0%  {transform:translate(0,64px);opacity:.6}
  50% {transform:translate(12px,0);opacity:1}
  100%{transform:translate(0,64px);opacity:.6}
}
/* ★ 月光带扫过 */
#board .rp-tide-glint{animation:ripple-tide-glint 12s ease-in-out infinite}
@keyframes ripple-tide-glint{
  0%  {transform:translate(-130px,-130px) rotate(36deg);opacity:.24}
  50% {opacity:.78}
  100%{transform:translate(440px,440px) rotate(36deg);opacity:.24}
}
#board .ripple-tide-Last{transform-box:fill-box;transform-origin:center;animation:ripple-tide-RippleOut 2.4s ease-out infinite}
#board .ripple-tide-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-tide-RippleOut2 2.4s ease-out infinite .55s}
#board .ripple-tide-LastCore{animation:ripple-tide-core 1.6s ease-in-out infinite}
@keyframes ripple-tide-core{0%,100%{opacity:.24}50%{opacity:.66}}
`}),i({id:`ripple-shaft`,name:`水波 · 水下光柱`,swatch:`#4a3a8c`,pageBg:`#0b0816`,vars:{"--bd-bg":`#1d1440`,"--bd-line":`#b0a0e8`,"--bd-star":`#e8e0ff`,"--st-black":`#231a44`,"--st-white":`#f2ecff`,"--ui-accent":`#5a48a8`,"--bd-radius":`14px`},defs:`
      <linearGradient id="ripple-shaft-base" x1=".15" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#42308c"/><stop offset=".38" stop-color="#2e2262"/>
        <stop offset=".74" stop-color="#1e1542"/><stop offset="1" stop-color="#110b28"/>
      </linearGradient>
      <radialGradient id="ripple-shaft-top" cx="30%" cy="8%" r="66%">
        <stop offset="0" stop-color="#b0a0f0" stop-opacity=".5"/>
        <stop offset=".46" stop-color="#5a48a8" stop-opacity=".2"/>
        <stop offset="1" stop-color="#181034" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-shaft-deep" cx="62%" cy="88%" r="62%">
        <stop offset="0" stop-color="#07040f" stop-opacity=".55"/>
        <stop offset="1" stop-color="#1d1440" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 深水的折射更慢更软（低频、位移 6.0） -->
      <filter id="ripple-shaft-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".012 .019" numOctaves="3" seed="83" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="6.0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 光柱：三道斜的柔亮楔形 -->
      <g id="ripple-shaft-beams">
        <path d="M150 -40L214 -40L438 660L286 660Z" fill="#d8ccff" opacity=".17"/>
        <path d="M286 -40L330 -40L500 660L400 660Z" fill="#c8b8ff" opacity=".14"/>
        <path d="M74 -40L110 -40L250 660L160 660Z" fill="#e0d8ff" opacity=".11"/>
      </g>
      <!-- ★ 焦散：水底被光柱打出的网状亮斑（弧线交错，不是同心圆） -->
      <pattern id="ripple-shaft-caustic" width="52" height="52" patternUnits="userSpaceOnUse">
        <path d="M0 20Q13 6 26 20T52 20" fill="none" stroke="#d8ccff" stroke-width="3.6" opacity=".13"/>
        <path d="M0 42Q13 28 26 42T52 42" fill="none" stroke="#b0a0f0" stroke-width="3" opacity=".10"/>
      </pattern>
      <pattern id="ripple-shaft-caustic2" width="78" height="78" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
        <path d="M0 30Q19 14 39 30T78 30" fill="none" stroke="#e0d8ff" stroke-width="4" opacity=".09"/>
        <path d="M0 60Q19 44 39 60T78 60" fill="none" stroke="#b0a0f0" stroke-width="3.2" opacity=".08"/>
      </pattern>
      <filter id="ripple-shaft-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="33" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-shaft-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#7a63c8"/><stop offset=".28" stop-color="#3d2c78"/>
        <stop offset=".68" stop-color="#231a44"/><stop offset="1" stop-color="#120c28"/>
      </radialGradient>
      <radialGradient id="ripple-shaft-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f2ecff"/>
        <stop offset=".70" stop-color="#d0c4f6"/><stop offset="1" stop-color="#9a86d8"/>
      </radialGradient>
    `,boardFill:`url(#ripple-shaft-base)`,boardOverlay:`
      ${a(`ripple-shaft-top`)}
      ${a(`ripple-shaft-deep`)}
      <g class="rp-shaft-beams">
        <use href="#ripple-shaft-beams"/>
      </g>
      <g class="rp-shaft-caustic">
        <rect x="-140" y="-140" width="900" height="900" fill="url(#ripple-shaft-caustic)"/>
      </g>
      <g class="rp-shaft-caustic2">
        <rect x="-140" y="-140" width="900" height="900" fill="url(#ripple-shaft-caustic2)"/>
      </g>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#b0a0e8" stroke-width="1.2" opacity=".34"/>`,lineStroke:`#d0c4f8`,lineW:1.15,lineOpacity:.58,lineFilter:`ripple-shaft-refract`,starFill:`#e8e0ff`,starR:3.2,starOpacity:.88,stone:{shadow:`#05030d`,shadowOpacity:.48,blackGlaze:`#e8e0ff`,blackGlazeOpacity:.72,bounce:`#7a63c8`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#e0d8ff`,lastCore:`#f4f0ff`},css:`
/* ★ 光柱摇曳：12s，translateX ±24px + 不同 skew，肉眼一定看得见 */
#board .rp-shaft-beams{transform-box:fill-box;transform-origin:50% 0%;animation:ripple-shaft-sway 12s ease-in-out infinite}
@keyframes ripple-shaft-sway{
  0%  {transform:translateX(-24px) skewX(-4deg);opacity:.7}
  32% {transform:translateX(16px) skewX(3deg);opacity:1}
  66% {transform:translateX(-8px) skewX(-1.5deg);opacity:.85}
  100%{transform:translateX(-24px) skewX(-4deg);opacity:.7}
}
/* ★ 焦散水面下缓慢游动，两层不同向 */
#board .rp-shaft-caustic{animation:ripple-shaft-caustic 13s linear infinite}
@keyframes ripple-shaft-caustic{
  0%  {transform:translate(0,0)}
  100%{transform:translate(52px,52px)}
}
#board .rp-shaft-caustic2{animation:ripple-shaft-caustic2 17s linear infinite}
@keyframes ripple-shaft-caustic2{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-39px,39px)}
}
#board .ripple-shaft-Last{transform-box:fill-box;transform-origin:center;animation:ripple-shaft-RippleOut 2.5s ease-out infinite}
#board .ripple-shaft-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-shaft-RippleOut2 2.5s ease-out infinite .6s}
#board .ripple-shaft-LastCore{animation:ripple-shaft-core 1.6s ease-in-out infinite}
@keyframes ripple-shaft-core{0%,100%{opacity:.26}50%{opacity:.72}}
`}),i({id:`ripple-mud`,name:`水波 · 琥珀浑水`,swatch:`#b07a34`,pageBg:`#1a1108`,vars:{"--bd-bg":`#523716`,"--bd-line":`#f0d8a8`,"--bd-star":`#fff4dc`,"--st-black":`#4a3218`,"--st-white":`#fff8ec`,"--ui-accent":`#a8742f`,"--bd-radius":`14px`},defs:`
      <linearGradient id="ripple-mud-base" x1=".15" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#a2762c"/><stop offset=".38" stop-color="#805a22"/>
        <stop offset=".74" stop-color="#5c4118"/><stop offset="1" stop-color="#3d2b0f"/>
      </linearGradient>
      <radialGradient id="ripple-mud-sun" cx="38%" cy="24%" r="62%">
        <stop offset="0" stop-color="#ffe0a0" stop-opacity=".56"/>
        <stop offset=".5" stop-color="#c8934a" stop-opacity=".2"/>
        <stop offset="1" stop-color="#4d3514" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ripple-mud-deep" cx="68%" cy="84%" r="58%">
        <stop offset="0" stop-color="#241806" stop-opacity=".5"/>
        <stop offset="1" stop-color="#4d3514" stop-opacity="0"/>
      </radialGradient>
      <!-- ★ 浑水的折射更「粘」：位移 6.0、低频，线被揉得比较明显 -->
      <filter id="ripple-mud-refract" x="-7%" y="-7%" width="114%" height="114%">
        <feTurbulence type="fractalNoise" baseFrequency=".013 .022" numOctaves="3" seed="97" result="w"/>
        <feDisplacementMap in="SourceGraphic" in2="w" scale="6.0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <!-- 浑水悬浮物：不规则团块（不是圈） -->
      <pattern id="ripple-mud-silt" width="96" height="96" patternUnits="userSpaceOnUse">
        <ellipse cx="30" cy="34" rx="22" ry="14" fill="#e8c88a" opacity=".075" transform="rotate(18 30 34)"/>
        <ellipse cx="70" cy="70" rx="16" ry="11" fill="#c8a060" opacity=".07" transform="rotate(-24 70 70)"/>
      </pattern>
      <pattern id="ripple-mud-silt2" width="142" height="142" patternUnits="userSpaceOnUse">
        <ellipse cx="46" cy="52" rx="32" ry="18" fill="#f0d8a8" opacity=".065" transform="rotate(-14 46 52)"/>
        <ellipse cx="108" cy="112" rx="24" ry="15" fill="#d8b478" opacity=".06" transform="rotate(22 108 112)"/>
      </pattern>
      <!-- 浑水的油亮反光：顺着水流方向的粗亮带 -->
      <pattern id="ripple-mud-sheen" width="140" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
        <path d="M0 12Q35 2 70 12T140 12" fill="none" stroke="#ffe8c0" stroke-width="4.6" opacity=".10"/>
        <path d="M0 32Q35 24 70 32T140 32" fill="none" stroke="#f0d098" stroke-width="3.2" opacity=".08"/>
      </pattern>
      <linearGradient id="ripple-mud-glint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0d0" stop-opacity="0"/>
        <stop offset=".44" stop-color="#fff0d0" stop-opacity=".26"/>
        <stop offset=".58" stop-color="#ffffff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#fff0d0" stop-opacity="0"/>
      </linearGradient>
      <filter id="ripple-mud-Wet" x="-40%" y="-40%" width="180%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency=".048" numOctaves="2" seed="45" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <radialGradient id="ripple-mud-Black" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#b08a4a"/><stop offset=".28" stop-color="#6a4c1e"/>
        <stop offset=".68" stop-color="#4a3218"/><stop offset="1" stop-color="#2a1c0a"/>
      </radialGradient>
      <radialGradient id="ripple-mud-White" cx="32%" cy="24%" r="76%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#fff8ec"/>
        <stop offset=".72" stop-color="#f0dfc0"/><stop offset="1" stop-color="#c8ac7c"/>
      </radialGradient>
    `,boardFill:`url(#ripple-mud-base)`,boardOverlay:`
      ${a(`ripple-mud-sun`)}
      ${a(`ripple-mud-deep`)}
      <g class="rp-mud-silt">
        <rect x="-160" y="-160" width="940" height="940" fill="url(#ripple-mud-silt)"/>
      </g>
      <g class="rp-mud-silt2">
        <rect x="-160" y="-160" width="940" height="940" fill="url(#ripple-mud-silt2)"/>
      </g>
      <g class="rp-mud-sheen">
        <rect x="-160" y="-160" width="940" height="940" fill="url(#ripple-mud-sheen)"/>
      </g>
      <rect class="rp-mud-glint" x="-150" y="-150" width="300" height="300" rx="60" fill="url(#ripple-mud-glint)" transform="rotate(22 310 310)"/>
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#f0d8a8" stroke-width="1.2" opacity=".34"/>`,lineStroke:`#f5e0b4`,lineW:1.2,lineOpacity:.6,lineFilter:`ripple-mud-refract`,starFill:`#fff4dc`,starR:3.3,starOpacity:.88,stone:{shadow:`#1c1206`,shadowOpacity:.44,blackGlaze:`#ffeccf`,blackGlazeOpacity:.72,bounce:`#c8924a`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#ffe8c0`,lastCore:`#fff6e6`},css:`
/* ★ 浑浊悬浮物缓慢旋流：两个方向相反，18s/24s，位移 96px（pattern 尺寸的倍数） */
#board .rp-mud-silt{animation:ripple-mud-swirl 18s linear infinite}
@keyframes ripple-mud-swirl{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-96px,96px)}
}
#board .rp-mud-silt2{animation:ripple-mud-swirl2 24s linear infinite}
@keyframes ripple-mud-swirl2{
  0%  {transform:translate(0,0)}
  100%{transform:translate(142px,-71px)}
}
/* ★ 油亮反光层顺着水流横向挪动 */
#board .rp-mud-sheen{animation:ripple-mud-sheen 10s linear infinite}
@keyframes ripple-mud-sheen{
  0%  {transform:translate(0,0)}
  100%{transform:translate(-140px,12px)}
}
/* ★ 浑水上的日头反光带扫过 */
#board .rp-mud-glint{animation:ripple-mud-glint 10s ease-in-out infinite}
@keyframes ripple-mud-glint{
  0%  {transform:translate(-130px,-130px) rotate(22deg);opacity:.3}
  50% {opacity:.84}
  100%{transform:translate(430px,430px) rotate(22deg);opacity:.3}
}
#board .ripple-mud-Last{transform-box:fill-box;transform-origin:center;animation:ripple-mud-RippleOut 2.4s ease-out infinite}
#board .ripple-mud-Last2{transform-box:fill-box;transform-origin:center;animation:ripple-mud-RippleOut2 2.4s ease-out infinite .55s}
#board .ripple-mud-LastCore{animation:ripple-mud-core 1.6s ease-in-out infinite}
@keyframes ripple-mud-core{0%,100%{opacity:.24}50%{opacity:.66}}
`});})(),mt=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,mt.push(t);}}),t=e=>46+e*37.714285714285715,n=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},r=(e,{bf:t=`.016`,oct:n=2,seed:r=7,scale:i=1.8}={})=>`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${t}" numOctaves="${n}" seed="${r}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${i}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,i=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,a=(e,{slope:t=`.08`,seed:n=5,bf:r=`.8`}={})=>`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="2" seed="${n}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,o=(e,t,{color:n=`#3a5a8a`,op:r=.5}={})=>`
    <pattern id="${e(t)}" width="46" height="46" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="${n}" stroke-width="1.5" opacity="${r}">
        <circle cx="23" cy="23" r="13"/>
        <circle cx="23" cy="23" r="6"/>
        <path d="M10 23q13 -14 26 0q-13 14 -26 0"/>
      </g>
      <circle cx="23" cy="23" r="1.8" fill="${n}" opacity="${r*1.3}"/>
    </pattern>`,s=(e,t,{lit:n,mid:r,dark:i,cx:a=`32%`,cy:o=`24%`,r:s=`76%`})=>`
    <radialGradient id="${e(t)}" cx="${a}" cy="${o}" r="${s}">
      <stop offset="0" stop-color="${n}"/>
      <stop offset=".38" stop-color="${r}"/>
      <stop offset="1" stop-color="${i}"/>
    </radialGradient>`,c=e=>{let t=e.replace(`#`,``),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4));return .2126*n[0]+.7152*n[1]+.0722*n[2];},l=(e,t,n,{n:r=22,ease:i=1}={})=>{let a=t=>{let n=t*(e.length-1),r=Math.min(Math.floor(n),e.length-2),i=n-r,a=e[r],o=e[r+1],s=(a.x+o.x)/2,c=(a.y+o.y)/2;return[a.x+(s-a.x)*2*i+(o.x-s)*i*i,a.y+(c-a.y)*2*i+(o.y-c)*i*i];},o=[],s=[];for(let e=0;e<=r;e+=1){let c=e/r,[l,u]=a(c),[d,f]=a(Math.min(1,c+.004)),p=d-l,m=f-u,h=Math.hypot(p,m)||1;p/=h,m/=h;let g=(t+(n-t)*Math.pow(c,i))/2;o.push([l-m*g,u+p*g]),s.push([l+m*g,u-p*g]);}let c=e=>e.toFixed(1),l=`M${c(o[0][0])} ${c(o[0][1])}`;for(let e=1;e<=r;e+=1)l+=`L${c(o[e][0])} ${c(o[e][1])}`;for(let e=r;e>=0;--e)l+=`L${c(s[e][0])} ${c(s[e][1])}`;return`${l}Z`;},u=(e,r,{stroke:i=`#2a2018`,w0:a=3,w1:o=1.2,jit:s=1.8,op:c=.92,ext:u=3}={})=>{let d=``;for(let[f,p]of[[r[0],!1],[r[1],!0]]){let r=n(f);for(let n=0;n<15;n+=1){let f=t(n),m=()=>(r()-.5)*s,h=u*(.4+r()*.9),g=p?[f+m(),46-h]:[46-h,f+m()],_=p?[f+m()*.6,310]:[310,f+m()*.6],v=p?[f+m(),574+h]:[574+h,f+m()],y=l([{x:g[0],y:g[1]},{x:_[0],y:_[1]},{x:v[0],y:v[1]}],a+r()*.8,o+r()*.5);d+=`<path d="${y}" fill="${i}" opacity="${(c-r()*.12).toFixed(2)}"
                filter="url(#${e(`wob`)})"/>`;}}return d;},d=(e,n,{tag:r=()=>``}={})=>{let i=``;for(let a=0;a<15;a+=1){let o=t(a).toFixed(1);i+=`<path d="M38 ${o}H582" stroke="${e}" stroke-width="${n}" fill="none"${r(a*2)}/>`,i+=`<path d="M${o} 38V582" stroke="${e}" stroke-width="${n}" fill="none"${r(a*2+1)}/>`;}return i;},f=(e,t,r,i,{wob:a=.07,n:o=14}={})=>{let s=n(i),c=[];for(let n=0;n<o;n+=1){let i=n/o*Math.PI*2,l=r*(1-a/2+s()*a);c.push([e+Math.cos(i)*l,t+Math.sin(i)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},p=({P:e,lit:t,mid:n,dark:r,ink:i,hi:a=`#ffffff`,hiOp:o=.85,ring:s,rim:l,lx:u=-.34,ly:d=-.38,board:p,bodyHex:m})=>({x:t,y:n,r,player:h,isLast:g})=>{let _=Math.round(t*13+n*7+h*211),v=e(h===1?`sb`:`sw`),y=``;if(y+=`<ellipse cx="${t.toFixed(1)}" cy="${(n+r*.14).toFixed(1)}"
            rx="${(r*.98).toFixed(1)}" ry="${(r*.9).toFixed(1)}" fill="#000" opacity=".22"/>`,y+=`<path d="${f(t,n,r,_)}" fill="url(#${v})"
            stroke="${i}" stroke-width="${(r*.11).toFixed(2)}"
            stroke-linejoin="round" filter="url(#${e(`wob2`)})"/>`,p&&m&&Math.abs(c(m)-c(p))*100<22){let i=c(m)>c(p)?`rgba(24,18,12,.72)`:`rgba(255,246,224,.66)`;y+=`<path d="${f(t,n,r+1.1,_)}" fill="none" stroke="${i}"
              stroke-width="${(r*.2).toFixed(2)}" stroke-linejoin="round"
              filter="url(#${e(`wob2`)})"/>`;}return y+=`<ellipse cx="${(t+r*u).toFixed(1)}" cy="${(n+r*d).toFixed(1)}"
            rx="${(r*.26).toFixed(2)}" ry="${(r*.17).toFixed(2)}" fill="${a}" opacity="${o}"
            transform="rotate(-32 ${(t+r*u).toFixed(1)} ${(n+r*d).toFixed(1)})"/>`,y+=`<ellipse cx="${(t+r*.14).toFixed(1)}" cy="${(n+r*.5).toFixed(1)}"
            rx="${(r*.4).toFixed(2)}" ry="${(r*.15).toFixed(2)}" fill="${l}" opacity=".32"/>`,g&&(y+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+4).toFixed(1)}"
              fill="none" stroke="${s}" stroke-width="2.2" opacity=".9"/>`),y;},m=[[`-01`,`暖黄纸`,{b0:`#f4e6c6`,b1:`#ecd9b2`,b2:`#dcc79c`,page:`#2a2118`,sw:`#c9902f`}],[`-02`,`冷灰纸`,{b0:`#f2f2ee`,b1:`#e6e6e0`,b2:`#d2d2ca`,page:`#22242a`,sw:`#7a8a9a`}],[`-03`,`暖米纸`,{b0:`#fbf3e2`,b1:`#f4e8ce`,b2:`#e6d5b4`,page:`#2c2418`,sw:`#c08a40`}],[`-04`,`樱粉纸`,{b0:`#fdf2f0`,b1:`#f8e2de`,b2:`#eed0ca`,page:`#302428`,sw:`#d07878`}],[`-05`,`青瓷纸`,{b0:`#f0f6f2`,b1:`#e0eae4`,b2:`#c8d8d0`,page:`#1e2a28`,sw:`#5a9a86`}],[`-06`,`夜蓝纸`,{b0:`#26344a`,b1:`#1c283a`,b2:`#121c2a`,page:`#0c1420`,sw:`#6a9ad8`}],[`-07`,`苔绿纸`,{b0:`#2a3424`,b1:`#20281c`,b2:`#161c12`,page:`#141a10`,sw:`#8aa860`}],[`-08`,`铁锈纸`,{b0:`#3a2620`,b1:`#2c1c16`,b2:`#1e120e`,page:`#1a100c`,sw:`#c86838`}],[`-09`,`墨黑纸`,{b0:`#222226`,b1:`#18181c`,b2:`#0e0e12`,page:`#0a0a0e`,sw:`#b0b0c0`}],[`-10`,`雪青纸`,{b0:`#eef0f8`,b1:`#dde2f0`,b2:`#c4cce0`,page:`#242438`,sw:`#7a7ac8`}]],h=e=>c(e)<.2,g=e=>h(e)?{blLit:`#5a6478`,blMid:`#1a2030`,blDark:`#080c14`,wDark:`#5a6a80`}:{blLit:`#7a6a58`,blMid:`#3a2e24`,blDark:`#1c1610`,wDark:`#b8a67e`},_=[`#6a4a2c`,`#4a4a52`,`#6a5030`,`#7a4a4a`,`#3a5a50`,`#8ab0d8`,`#a8c088`,`#c08a60`,`#c8c8d0`,`#5a5a8a`],v=[`#c26a4a`,`#7a8a9a`,`#c08a40`,`#d07878`,`#5a9a86`,`#6a9ad8`,`#8aa860`,`#c86838`,`#b0b0c0`,`#7a7ac8`];m.forEach(([t,n,i],o)=>{let{P:c,push:l}=e(`crayon${t}`),d=h(i.b1),f=g(i.b1),m=_[o],y=v[o],b=u(c,[4203+o,4204+o],{stroke:y,w0:1.6,w1:.7,op:.3}),x=u(c,[4201+o,4202+o],{stroke:m,w0:2,w1:.9,op:.8});l({name:`蜡笔起稿 · ${n}`,swatch:i.sw,pageBg:i.page,vars:{"--bd-bg":i.b0,"--bd-line":m,"--bd-star":m,"--st-black":f.blMid,"--st-white":d?`#e8e4dc`:`#fdfaf0`,"--ui-accent":y,"--bd-radius":`14px`},defs:`
        ${r(c(`wob`),{bf:`.022`,oct:2,seed:41,scale:2.6})}
        ${r(c(`wob2`),{bf:`.045`,oct:2,seed:53,scale:3.6})}
        ${a(c,{slope:d?`.12`:`.10`,seed:13,bf:`.65`})}
        ${s(c,`sb`,{lit:f.blLit,mid:f.blMid,dark:f.blDark})}
        ${s(c,`sw`,{lit:`#ffffff`,mid:d?`#e8e4dc`:`#fdfaf0`,dark:f.wDark})}
        <linearGradient id="${c(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${i.b0}"/><stop offset="1" stop-color="${i.b2}"/>
        </linearGradient>
      `,boardFill:`url(#${c(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${c(`base`)})"/>
        <rect width="620" height="620" filter="url(#${c(`grain`)})" opacity="${d?`.5`:`.62`}"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:m,starR:3.4,gridExtra:`<g transform="translate(${(3+o*.5).toFixed(1)},${(-2.5+o*.4).toFixed(1)})">${b}</g>${x}`,stone:p({P:c,lit:f.blLit,mid:f.blMid,dark:f.blDark,ink:f.blDark,rim:f.wDark,ring:y,hi:d?`#f0f4ff`:`#fff6e0`,hiOp:.75,board:i.b1,bodyHex:d?`#e8e4dc`:`#fdfaf0`}),css:``});}),[[`-01`,`晴空`,{b0:`#fbfdff`,b1:`#eef5fa`,b2:`#dce8f2`,page:`#242c34`,wA:`#a8c8e0`,wB:`#c8d8e0`,sw:`#6a9ac0`,inkLight:`#3a5a72`,inkDark:`#a8c8e0`}],[`-02`,`薄云`,{b0:`#fdfdfb`,b1:`#f4f4f0`,b2:`#e4e4de`,page:`#2c2e30`,wA:`#c8c8c0`,wB:`#d8d8d0`,sw:`#8a9aa0`,inkLight:`#5a5a54`,inkDark:`#c0c0b8`}],[`-03`,`黄昏`,{b0:`#fdf4e8`,b1:`#f8e4d0`,b2:`#ecccb0`,page:`#3a2a20`,wA:`#e8b088`,wB:`#f0c8a0`,sw:`#d09050`,inkLight:`#7a4a28`,inkDark:`#e0b080`}],[`-04`,`雨灰`,{b0:`#f2f4f6`,b1:`#e2e6ea`,b2:`#ccd2d8`,page:`#262a2e`,wA:`#9aa8b4`,wB:`#b8c2cc`,sw:`#6a7a88`,inkLight:`#3a4a58`,inkDark:`#9aa8b8`}],[`-05`,`月夜`,{b0:`#2a3448`,b1:`#202838`,b2:`#161c28`,page:`#0e1218`,wA:`#6a88b8`,wB:`#4a6088`,sw:`#8aa8d8`,inkLight:`#2a3448`,inkDark:`#b8cce8`}],[`-06`,`晨雾`,{b0:`#f6f8f4`,b1:`#e8ece4`,b2:`#d4dcd0`,page:`#2a3028`,wA:`#a8bca8`,wB:`#c8d4c0`,sw:`#7a9a7a`,inkLight:`#3e5a3e`,inkDark:`#a8c0a8`}],[`-07`,`暮紫`,{b0:`#f4f0f8`,b1:`#e4dcee`,b2:`#cec2e0`,page:`#2c2438`,wA:`#b098d0`,wB:`#c8b8e0`,sw:`#9a7ac0`,inkLight:`#4e3a6a`,inkDark:`#c0a8e0`}],[`-08`,`沙尘`,{b0:`#f8f2e4`,b1:`#ece0c8`,b2:`#dcccb0`,page:`#302818`,wA:`#c8ac78`,wB:`#dcc8a0`,sw:`#b09050`,inkLight:`#6a5028`,inkDark:`#d8c090`}],[`-09`,`深夜`,{b0:`#1c2230`,b1:`#141a26`,b2:`#0c1018`,page:`#06080c`,wA:`#3a4a68`,wB:`#26344a`,sw:`#5a78a8`,inkLight:`#1c2230`,inkDark:`#8aa0c8`}],[`-10`,`极地`,{b0:`#f4fbff`,b1:`#e4f2fa`,b2:`#c8e0ee`,page:`#20303a`,wA:`#88c0d8`,wB:`#a8d0e0`,sw:`#5aa0c0`,inkLight:`#2a5a72`,inkDark:`#9ad0e8`}]].forEach(([t,n,i],o)=>{let{P:c,push:l}=e(`ghibli${t}`),d=h(i.b1),f=g(i.b1),m=d?i.inkDark:i.inkLight;l({name:`云上白描 · ${n}`,swatch:i.sw,pageBg:i.page,vars:{"--bd-bg":i.b0,"--bd-line":m,"--bd-star":m,"--st-black":f.blMid,"--st-white":d?`#e4eaf2`:`#fcfdff`,"--ui-accent":i.sw,"--bd-radius":`10px`},defs:`
        ${r(c(`wob`),{bf:`.024`,oct:2,seed:171,scale:1.5})}
        ${r(c(`wob2`),{bf:`.04`,oct:2,seed:181,scale:1.8})}
        ${a(c,{slope:`.05`,seed:37,bf:`.9`})}
        ${s(c,`sb`,{lit:f.blLit,mid:f.blMid,dark:f.blDark})}
        ${s(c,`sw`,{lit:`#ffffff`,mid:d?`#e4eaf2`:`#fcfdff`,dark:f.wDark})}
        <linearGradient id="${c(`base`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${i.b0}"/><stop offset=".55" stop-color="${i.b1}"/>
          <stop offset="1" stop-color="${i.b2}"/>
        </linearGradient>
        <radialGradient id="${c(`washA`)}" cx="30%" cy="34%" r="52%">
          <stop offset="0" stop-color="${i.wA}" stop-opacity="${d?`.3`:`.38`}"/>
          <stop offset="1" stop-color="${i.wA}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`washB`)}" cx="72%" cy="68%" r="48%">
          <stop offset="0" stop-color="${i.wB}" stop-opacity="${d?`.24`:`.3`}"/>
          <stop offset="1" stop-color="${i.wB}" stop-opacity="0"/>
        </radialGradient>
      `,boardFill:`url(#${c(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${c(`base`)})"/>
        <rect width="620" height="620" fill="url(#${c(`washA`)})"/>
        <rect width="620" height="620" fill="url(#${c(`washB`)})"/>
        <rect width="620" height="620" filter="url(#${c(`grain`)})" opacity=".3"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:m,starR:2.6,gridExtra:u(c,[4901+o,4902+o],{stroke:m,w0:1.4,w1:.7,op:.8}),stone:p({P:c,lit:f.blLit,mid:f.blMid,dark:f.blDark,ink:f.blDark,rim:f.wDark,ring:i.sw,hi:`#ffffff`,hiOp:.8,board:i.b1,bodyHex:d?`#e4eaf2`:`#fcfdff`}),css:``});}),[[`-01`,`凯尔蓝`,{b0:`#f4ecd8`,b1:`#e4d8bc`,b2:`#d0c0a0`,knot:`#3a5a8a`,accent:`#b8562e`,sw:`#3a5a8a`,page:`#22282e`}],[`-02`,`苔绿`,{b0:`#eef0e0`,b1:`#dce0c8`,b2:`#c4c8a8`,knot:`#3a6a40`,accent:`#c07830`,sw:`#3a6a40`,page:`#1e2a1e`}],[`-03`,`绯红`,{b0:`#f8ece4`,b1:`#ecd4c8`,b2:`#d8b8a8`,knot:`#9a3228`,accent:`#2e6a5a`,sw:`#9a3228`,page:`#2e1e1a`}],[`-04`,`葡萄紫`,{b0:`#f0eaf4`,b1:`#ded2e8`,b2:`#c4b4d4`,knot:`#5a3a7a`,accent:`#c09030`,sw:`#5a3a7a`,page:`#281e32`}],[`-05`,`赭金`,{b0:`#f6eedc`,b1:`#e8d8b8`,b2:`#d0bc94`,knot:`#8a6420`,accent:`#3a6a8a`,sw:`#8a6420`,page:`#2e2618`}],[`-06`,`墨青`,{b0:`#1e2a30`,b1:`#162026`,b2:`#0e161a`,knot:`#6aa0b0`,accent:`#d09040`,sw:`#6aa0b0`,page:`#0a1014`}],[`-07`,`深绛`,{b0:`#301e22`,b1:`#24161a`,b2:`#180e12`,knot:`#c07a80`,accent:`#c0a050`,sw:`#c07a80`,page:`#140a0e`}],[`-08`,`深林`,{b0:`#1c2820`,b1:`#141e18`,b2:`#0c1410`,knot:`#7aaa78`,accent:`#c8a050`,sw:`#7aaa78`,page:`#0a100c`}],[`-09`,`夜蓝`,{b0:`#1c2438`,b1:`#141a2a`,b2:`#0c1018`,knot:`#88a8e0`,accent:`#e0a850`,sw:`#88a8e0`,page:`#080c14`}],[`-10`,`灰陶`,{b0:`#e8e4dc`,b1:`#d4cfc4`,b2:`#bcb6a8`,knot:`#5a5248`,accent:`#a05038`,sw:`#5a5248`,page:`#242220`}]].forEach(([t,n,i],c)=>{let{P:l,push:d}=e(`kells${t}`),f=h(i.b1),m=f?`#c8d0dc`:`#2e3a46`,g=h(i.b1)?{blLit:`#5a6878`,blMid:`#1a2230`,blDark:`#080c14`,wDark:`#5a6878`}:{blLit:`#4a5a72`,blMid:`#243040`,blDark:`#121a24`,wDark:`#d8ccb0`};d({name:`墨彩凯尔 · ${n}`,swatch:i.sw,pageBg:i.page,vars:{"--bd-bg":i.b0,"--bd-line":m,"--bd-star":i.accent,"--st-black":g.blMid,"--st-white":f?`#e4e8f0`:`#fbf6e8`,"--ui-accent":i.knot,"--bd-radius":`12px`},defs:`
        ${r(l(`wob`),{bf:`.013`,oct:2,seed:111,scale:1.4})}
        ${r(l(`wob2`),{bf:`.03`,oct:2,seed:121,scale:2.2})}
        ${a(l,{slope:`.08`,seed:23})}
        ${o(l,`knot`,{color:i.knot,op:f?.42:.5})}
        ${s(l,`sb`,{lit:g.blLit,mid:g.blMid,dark:g.blDark})}
        ${s(l,`sw`,{lit:`#ffffff`,mid:f?`#e4e8f0`:`#fbf6e8`,dark:g.wDark})}
        <linearGradient id="${l(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${i.b0}"/><stop offset="1" stop-color="${i.b2}"/>
        </linearGradient>
      `,boardFill:`url(#${l(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${l(`base`)})"/>
        <rect width="620" height="620" filter="url(#${l(`grain`)})" opacity=".5"/>
        <g opacity="${f?`.4`:`.55`}">
          <rect x="6" y="6" width="120" height="120" fill="url(#${l(`knot`)})"/>
          <rect x="494" y="6" width="120" height="120" fill="url(#${l(`knot`)})"/>
          <rect x="6" y="494" width="120" height="120" fill="url(#${l(`knot`)})"/>
          <rect x="494" y="494" width="120" height="120" fill="url(#${l(`knot`)})"/>
        </g>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:i.accent,starR:4.4,gridExtra:u(l,[4601+c,4602+c],{stroke:m,w0:2.4,w1:1.1,op:.9}),stone:p({P:l,lit:g.blLit,mid:g.blMid,dark:g.blDark,ink:g.blDark,rim:g.wDark,ring:i.accent,hi:f?`#c8d8ff`:`#e8f0ff`,hiOp:.75,board:i.b1,bodyHex:f?`#e4e8f0`:`#fbf6e8`}),css:``});}),[[`-01`,`血红`,{b0:`#141414`,b1:`#0d0d0d`,line:`#f0ece2`,accent:`#c8321e`,page:`#0a0a0a`}],[`-02`,`血橙`,{b0:`#1a1008`,b1:`#0e0806`,line:`#f0e8d8`,accent:`#e06028`,page:`#0e0806`}],[`-03`,`冰原`,{b0:`#182028`,b1:`#0e141a`,line:`#e8f0f8`,accent:`#40a8d8`,page:`#0e141a`}],[`-04`,`苔骨`,{b0:`#1c2018`,b1:`#10140c`,line:`#e4e8d4`,accent:`#8ab040`,page:`#10140c`}],[`-05`,`靛夜`,{b0:`#141830`,b1:`#0a0c1e`,line:`#e0e4f8`,accent:`#e0b020`,page:`#0a0c1e`}],[`-06`,`赭石`,{b0:`#38241a`,b1:`#241610`,line:`#f0dcc0`,accent:`#f0a020`,page:`#241610`}],[`-07`,`灰烬`,{b0:`#282828`,b1:`#181818`,line:`#e8e8e8`,accent:`#d84828`,page:`#181818`}],[`-08`,`翡翠`,{b0:`#0e2420`,b1:`#061412`,line:`#e0f4ee`,accent:`#28c090`,page:`#061412`}],[`-09`,`骨白`,{b0:`#e8e4d8`,b1:`#d4cfc0`,line:`#181818`,accent:`#b83020`,page:`#2a2820`}],[`-10`,`沙岩`,{b0:`#e0d0b8`,b1:`#c8b498`,line:`#2a1c10`,accent:`#c05018`,page:`#2c2014`}]].forEach(([t,n,i],o)=>{let{P:s,push:c}=e(`primal${t}`),l=h(i.b1);c({name:`怒潮黑白 · ${n}`,swatch:i.accent,pageBg:i.page,vars:{"--bd-bg":i.b0,"--bd-line":i.line,"--bd-star":i.accent,"--st-black":l?`#f0ece2`:`#000000`,"--st-white":`#f4f0e6`,"--ui-accent":i.accent,"--bd-radius":`6px`},defs:`
        ${r(s(`wob`),{bf:`.012`,oct:2,seed:191+o,scale:1.2})}
        ${r(s(`wob2`),{bf:`.03`,oct:2,seed:201+o,scale:2})}
        ${a(s,{slope:`.10`,seed:41,bf:`.85`})}
        <linearGradient id="${s(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="${i.b0}"/><stop offset="1" stop-color="${i.b1}"/>
        </linearGradient>
        <radialGradient id="${s(`vig`)}" cx="50%" cy="50%" r="68%">
          <stop offset=".5" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity="${l?`.6`:`.34`}"/>
        </radialGradient>
      `,boardFill:`url(#${s(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${s(`base`)})"/>
        <rect width="620" height="620" filter="url(#${s(`grain`)})" opacity=".58"/>
        <path d="M0 620L120 470l40 60 70-90 30 80 60-70 40 170Z" fill="${i.accent}" opacity=".62"
              filter="url(#${s(`wob`)})"/>
        <rect width="620" height="620" fill="url(#${s(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:i.accent,starR:5.6,gridExtra:d(i.line,3.4),stone:({x:e,y:t,r:n,player:r,isLast:a})=>{let o=r===1?`#000000`:`#f4f0e6`,c=Math.round(e*13+t*7+r*211),u=`<path d="${f(e,t,n,c,{wob:.06})}" fill="${o}"
                  stroke="#000000" stroke-width="${(n*.28).toFixed(2)}" stroke-linejoin="round"
                  filter="url(#${s(`wob2`)})"/>`;return r===1&&l&&(u+=`<path d="${f(e,t,n,c,{wob:.06})}" fill="none"
                  stroke="${i.line}" stroke-width="${(n*.1).toFixed(2)}" opacity=".62"
                  filter="url(#${s(`wob2`)})"/>`),a&&(u+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+5).toFixed(1)}"
                  fill="none" stroke="${i.accent}" stroke-width="3.6"/>`),u;},css:``});}),[[`-01`,`砖红`,{b0:`#e8e4d8`,b1:`#ddd7c8`,line:`#20242a`,accent:`#d8452e`,black:`#1a1e24`,white:`#faf8f2`,page:`#20242a`}],[`-02`,`石墨`,{b0:`#dcdcda`,b1:`#c8c8c6`,line:`#181a1e`,accent:`#e04a30`,black:`#14161a`,white:`#fafafa`,page:`#1a1c20`}],[`-03`,`钴蓝`,{b0:`#dce8f4`,b1:`#c4d6e8`,line:`#14304e`,accent:`#e8a020`,black:`#102538`,white:`#f8fcff`,page:`#16283a`}],[`-04`,`森绿`,{b0:`#e2ecdc`,b1:`#c8dcc0`,line:`#1c3a22`,accent:`#d84a20`,black:`#16301c`,white:`#f6fbf2`,page:`#182c1e`}],[`-05`,`芥末`,{b0:`#f0e8c8`,b1:`#ded2a4`,line:`#3a3210`,accent:`#a03060`,black:`#2c260c`,white:`#fdfaec`,page:`#2a2410`}],[`-06`,`紫罗兰`,{b0:`#e8e0f0`,b1:`#d0c4e0`,line:`#2c1a48`,accent:`#f0c020`,black:`#221438`,white:`#faf6ff`,page:`#241838`}],[`-07`,`藏青`,{b0:`#1c2440`,b1:`#141a30`,line:`#e8ecf8`,accent:`#f0a830`,black:`#080c18`,white:`#f0f4ff`,page:`#080c18`}],[`-08`,`纯黑`,{b0:`#181818`,b1:`#0e0e0e`,line:`#f0f0f0`,accent:`#e03020`,black:`#000000`,white:`#f8f8f8`,page:`#000000`}],[`-09`,`奶白`,{b0:`#faf7f0`,b1:`#eee9dc`,line:`#2a2620`,accent:`#c04828`,black:`#22201c`,white:`#ffffff`,page:`#2a2620`}],[`-10`,`青灰`,{b0:`#e4ecec`,b1:`#ccd8d8`,line:`#1e3434`,accent:`#c06030`,black:`#16282a`,white:`#f4fafa`,page:`#182c2e`}]].forEach(([t,n,o],s)=>{let{P:c,push:l}=e(`hard${t}`);l({name:`逐帧硬线 · ${n}`,swatch:o.accent,pageBg:o.page,vars:{"--bd-bg":o.b0,"--bd-line":o.line,"--bd-star":o.accent,"--st-black":o.black,"--st-white":o.white,"--ui-accent":o.accent,"--bd-radius":`4px`},defs:`
        ${r(c(`wob`),{bf:`.01`,oct:1,seed:101,scale:.8})}
        ${a(c,{slope:`.06`,seed:19,bf:`.95`})}
        <linearGradient id="${c(`base`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${o.b0}"/><stop offset="1" stop-color="${o.b1}"/>
        </linearGradient>
      `,boardFill:`url(#${c(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${c(`base`)})"/>
        <rect width="620" height="620" filter="url(#${c(`grain`)})" opacity=".4"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:o.accent,starR:5.2,gridExtra:d(o.line,2.6,t===`-08`?{tag:e=>` class="${c(`line`)}" style="--i:${e}"`}:{}),stone:({x:e,y:t,r:n,player:r,isLast:i})=>{let a=r===1?o.black:o.white,s=Math.round(e*13+t*7+r*211),c=`<path d="${f(e,t,n,s,{wob:.05})}" fill="${a}"
                  stroke="${o.line}" stroke-width="${(n*.16).toFixed(2)}" stroke-linejoin="miter"/>`;return i&&(c+=`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${(n+4.5).toFixed(1)}"
                  fill="none" stroke="${o.accent}" stroke-width="3.4"/>`),c;},css:``,boardMotions:t===`-08`?[{id:`bmo-hard-08`,name:`硬线扫描`,desc:`一道亮带沿 30 条硬线缓缓走过，纯黑盘面上唯一的动`,css:e=>`
          /* 横竖共用一个序号（第 i 行与第 i 列挨着），所以同一相位上是一横一竖
             一起亮 —— 看到的是一枚"+" 的交点沿对角线从左上爬到右下，比"整片线
             一起闪"更像逐帧动画里的那道扫描。30 条各差 -.5s，爬完一遍正好 15s
             = 一个周期，接得上不过头。周期再短就不是"扫描"而是"闪屏"了。
             只动 stroke-opacity：hardGrid 画的是纯描边线、身上没有滤镜，
             stroke-width 一个像素都没动（红线 2）。 */
          @keyframes ${e}-sweep{ 0%,100%{stroke-opacity:.7} 50%{stroke-opacity:1} }
          #board .${c(`line`)}{
            animation: ${e}-sweep 15s ease-in-out infinite;
            animation-delay: calc(var(--i) * -.5s);
          }
          ${i(`#board .${c(`line`)}`)}
        `}]:[]});});})(),ht=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,push:t=>{t.id=e,ht.push(t);}}),t=528/14,n=e=>46+e*t,r=t/19,i={tuRed:`#8f3a28`,tuRedHi:`#a8492f`,cinnabar:`#c2492f`,azurite:`#2c5f8a`,azuriteHi:`#3d7ba8`,malachite:`#2e7d5a`,malachiteHi:`#4f9d69`,chalk:`#ece4d2`,chalkDim:`#d8ceb8`,ochre:`#8a5a38`,gold:`#e0ac46`,goldHi:`#ffd97a`,ink:`#1f1a14`,umber:`#2b2118`,purple:`#7c4258`,clay:`#6b4a30`},a=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},o=(e,{bf:t=`.018`,oct:n=2,seed:r=7,scale:i=2.2,m:a=30}={})=>`<filter id="${e}" x="-${a}%" y="-${a}%" width="${100+a*2}%" height="${100+a*2}%">
       <feTurbulence type="fractalNoise" baseFrequency="${t}" numOctaves="${n}" seed="${r}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${i}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,s=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,c=(e,{slope:t=`.2`,seed:n=5,bf:r=`.7`}={})=>`
    <filter id="${e(`wall`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="3" seed="${n}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,l=(e,{color:t=i.clay,op:n=.55}={})=>`
    <pattern id="${e(`clay`)}" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="${t}"/>
      <circle cx="2.4" cy="3.1" r="1.1" fill="#000" opacity="${n*.5}"/>
      <circle cx="6.6" cy="6.4" r="1.3" fill="#fff" opacity="${n*.18}"/>
      <circle cx="7.2" cy="1.8" r=".8" fill="#000" opacity="${n*.4}"/>
    </pattern>`,u=(e,{stroke:t,seed:i=20260928,jit:o=1.4,bow:s=2.6,w:c=r,wJit:l=.5,op:u=.9,taper:d=!1,broken:f=0,filter:p=`wob`}={})=>{let m=``;for(let[e,r]of[[i,!1],[i+137,!0]]){let i=a(e);for(let e=0;e<15;e+=1){let a=n(e),p=()=>(i()-.5)*o,h=r?a+p():46,g=r?46:a+p(),_=r?a+p():574,v=r?574:a+p(),y=(h+_)/2,b=(g+v)/2,x=Math.hypot(_-h,v-g)||1,S=-(v-g)/x,C=(_-h)/x,w=(i()-.5)*s*2,T=c+(i()-.5)*l;if(d){let e=``;for(let n=0;n<6;n+=1){let r=n/6,i=(n+1)/6,a=h+(_-h)*r,o=g+(v-g)*r,s=h+(_-h)*i,c=g+(v-g)*i,l=Math.sin(Math.PI*(r+i)/2),d=(a+s)/2+S*w*l,f=(o+c)/2+C*w*l;e+=`<path d="M${a.toFixed(1)} ${o.toFixed(1)}Q${d.toFixed(1)} ${f.toFixed(1)} ${s.toFixed(1)} ${c.toFixed(1)}" fill="none" stroke="${t}" stroke-width="${(T*(.72+l*.62)).toFixed(2)}" stroke-linecap="round" opacity="${u}"/>`;}m+=e;continue;}let ee=y+S*w,E=b+C*w;if(f>0&&i()<f){let e=2+Math.floor(i()*2),n=0;for(let r=1;r<=e;r+=1){let a=r===e?1:n+(.5+i()*.45)/e;if(a-n>.12){let e=h+(_-h)*n,r=g+(v-g)*n,i=h+(_-h)*a,o=g+(v-g)*a,s=(n+a)/2;m+=`<path d="M${e.toFixed(1)} ${r.toFixed(1)}Q${(y+S*w*Math.sin(Math.PI*s)).toFixed(1)} ${(b+C*w*Math.sin(Math.PI*s)).toFixed(1)} ${i.toFixed(1)} ${o.toFixed(1)}" fill="none" stroke="${t}" stroke-width="${T.toFixed(2)}" stroke-linecap="round" opacity="${(u*.94).toFixed(2)}"/>`;}n=a+.05;}continue;}m+=`<path d="M${h.toFixed(1)} ${g.toFixed(1)}Q${ee.toFixed(1)} ${E.toFixed(1)} ${_.toFixed(1)} ${v.toFixed(1)}" fill="none" stroke="${t}" stroke-width="${T.toFixed(2)}" stroke-linecap="round" opacity="${u}"/>`;}}return p?`<g filter="url(#${e(p)})">${m}</g>`:m;},d=(e,{stroke:t=i.gold,layers:n=4,gap:r=7,op:a=.8,w:o=2.2,inset:s=5}={})=>{let c=``;for(let i=0;i<n;i+=1){let n=s+i*r;c+=`<rect x="${n}" y="${n}" width="${620-n*2}" height="${620-n*2}" rx="${Math.max(2,10-i*2)}"
              fill="none" stroke="${t}" stroke-width="${(o*(1-i*.12)).toFixed(2)}"
              opacity="${(a*(1-i*.13)).toFixed(2)}" filter="url(#${e(`wob`)})"/>`;}return c;},f=(e,{color:t=i.gold,op:n=.72,step:r=26}={})=>{let a=``;for(let e=12+r/2;e<608;e+=r)a+=`<circle cx="${e.toFixed(1)}" cy="12" r="3.4" fill="none" stroke="${t}" stroke-width="1.5" opacity="${n}"/>`,a+=`<circle cx="${e.toFixed(1)}" cy="${608 .toFixed(1)}" r="3.4" fill="none" stroke="${t}" stroke-width="1.5" opacity="${n}"/>`,a+=`<circle cx="12" cy="${e.toFixed(1)}" r="3.4" fill="none" stroke="${t}" stroke-width="1.5" opacity="${n}"/>`,a+=`<circle cx="${608 .toFixed(1)}" cy="${e.toFixed(1)}" r="3.4" fill="none" stroke="${t}" stroke-width="1.5" opacity="${n}"/>`;return`<g filter="url(#${e(`wob`)})">${a}</g>`;},p=(e,{seed:t=1,amp:n=2.4,steps:r=8}={})=>{let i=a(t),o=Array.from({length:6},()=>i()*2-1),s=e=>{let t=e*5,n=Math.min(4,Math.floor(t)),r=t-n,i=(1-Math.cos(r*Math.PI))/2;return o[n]*(1-i)+o[n+1]*i;},c=[];e.forEach(([t,i,a,o,l,u,d,f],p)=>{for(let m=p===0?0:1;m<=r;m+=1){let h=m/r,g=1-h,_=g**3*t+3*g*g*h*a+3*g*h*h*l+h**3*d,v=g**3*i+3*g*g*h*o+3*g*h*h*u+h**3*f,y=3*g*g*(a-t)+6*g*h*(l-a)+3*h*h*(d-l),b=3*g*g*(o-i)+6*g*h*(u-o)+3*h*h*(f-u),x=Math.hypot(y,b)||1,S=s((p+h)/e.length)*n;c.push([_-b/x*S,v+y/x*S]);}});let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=1;e<c.length-1;e+=1)l+=`Q${c[e][0].toFixed(1)} ${c[e][1].toFixed(1)} ${((c[e][0]+c[e+1][0])/2).toFixed(1)} ${((c[e][1]+c[e+1][1])/2).toFixed(1)}`;let u=c[c.length-1];return`${l}L${u[0].toFixed(1)} ${u[1].toFixed(1)}`;},m=(e,{cx:t=310,cy:n=310,r=96,color:a=i.gold,op:o=.5,petals:s=8,wob:c=`wob`}={})=>{let l=`<circle cx="${t}" cy="${n}" r="${(r*.2).toFixed(1)}" fill="none" stroke="${a}" stroke-width="2" opacity="${o}"/>`;for(let e=0;e<s;e+=1){let i=e/s*Math.PI*2,c=t+Math.cos(i)*r*.62,u=n+Math.sin(i)*r*.62;l+=`<ellipse cx="${c.toFixed(1)}" cy="${u.toFixed(1)}" rx="${(r*.26).toFixed(1)}" ry="${(r*.13).toFixed(1)}"
              fill="none" stroke="${a}" stroke-width="1.8" opacity="${o}"
              transform="rotate(${(i*180/Math.PI).toFixed(0)} ${c.toFixed(1)} ${u.toFixed(1)})"/>`;}return l+=`<circle cx="${t}" cy="${n}" r="${r.toFixed(1)}" fill="none" stroke="${a}" stroke-width="1.4" opacity="${o*.8}"/>`,`<g class="${e(`rosette`)}"><g filter="url(#${e(c)})">${l}</g></g>`;},h=[[[18,150,120,96,210,178,300,120],[300,120,390,62,470,40,604,118]],[[16,178,126,128,214,206,306,148],[306,148,398,90,478,70,606,146]],[[18,470,118,528,224,452,320,508],[320,508,416,564,486,586,604,502]],[[20,496,124,552,226,478,322,532],[322,532,418,586,488,606,602,528]]],g=[7,3.2,6.4,3],_=(e,{color:t=i.chalk,op:n=.3,seed:r=4701}={})=>{let a=h.map((e,t)=>p(e,{seed:r+t*137}));return`
    <g class="${e(`ribbon`)}" fill="none" stroke="${t}" stroke-linecap="round" opacity="${n}">
      ${a.map((t,n)=>`<path class="${e(`ribbon-p`)}" style="--i:${n}" d="${t}" stroke-width="${g[n]}"/>`).join(``)}
    </g>`;},v=(e,{seed:t=991,n=9,color:r=`clay`,op:i=.85}={})=>{let o=a(t),s=``;for(let t=0;t<n;t+=1){let t=o()<.5?30+o()*120:470+o()*120,n=40+o()*540,a=6+o()*17;s+=`<path d="${y(t,n,a,Math.round(t*7+n*3),{wob:.34,n:9})}"
              fill="url(#${e(r)})" opacity="${(i*(.6+o()*.4)).toFixed(2)}"
              stroke="#00000030" stroke-width=".8"/>`;}return`<g filter="url(#${e(`wob`)})">${s}</g>`;},y=(e,t,n,r,{wob:i=.14,n:o=14}={})=>{let s=a(r),c=[];for(let r=0;r<o;r+=1){let a=r/o*Math.PI*2,l=n*(1-i/2+s()*i);c.push([e+Math.cos(a)*l,t+Math.sin(a)*l]);}let l=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`;for(let e=0;e<o;e+=1){let t=c[(e+1)%o],n=c[(e+2)%o];l+=`Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${((t[0]+n[0])/2).toFixed(1)} ${((t[1]+n[1])/2).toFixed(1)}`;}return`${l}Z`;},b=e=>{let t=String(e).replace(`#`,``),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*n[0]+.7152*n[1]+.0722*n[2];},x=(e,t)=>(e?b(e):t)<.4?`rgba(246,238,218,.95)`:`rgba(28,15,6,.9)`,S=({P:e,body:t,bodyAlt:n,glow:r,glowAlt:i,ring:a,board:o,boardLum:s})=>({x:c,y:l,r:u,player:d,isLast:f})=>{let p=Math.round(c*13+l*7+d*211),m=d===1?t:n,h=d===1?r:i,g=x(o,s),_=``;return _+=`<path d="${y(c,l,u,p,{wob:.15,n:12})}" fill="${m}"
                stroke="${d===1?`rgba(0,0,0,.5)`:`rgba(0,0,0,.25)`}"
                stroke-width="${(u*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${e(`wob2`)})"/>`,_+=`<path d="${y(c,l,u*.93,p,{wob:.15,n:12})}" fill="none"
              stroke="${g}" stroke-width="${(u*.26).toFixed(2)}" filter="url(#${e(`wob2`)})"/>`,_+=`<path d="M${(c-u*.68).toFixed(1)} ${(l+u*.12).toFixed(1)}
                 A${u.toFixed(1)} ${u.toFixed(1)} 0 0 1 ${(c+u*.1).toFixed(1)} ${(l-u*.66).toFixed(1)}"
              fill="none" stroke="${h}" stroke-width="${(u*.14).toFixed(2)}"
              stroke-linecap="round" opacity=".6" filter="url(#${e(`wob2`)})"/>`,f&&(_+=`<path d="${y(c,l,u+4.5,p+5,{wob:.1})}" fill="none"
                stroke="${a}" stroke-width="2.6" filter="url(#${e(`wob2`)})"/>`),_;},C=(e,{color:t,r=4.2,seed:i=313})=>{let o=a(i);return[[3,3],[3,11],[11,3],[11,11],[7,7]].map(([i,a])=>{let s=n(a)+(o()-.5)*1.6,c=n(i)+(o()-.5)*1.6;return`<path d="${y(s,c,r*(.9+o()*.2),Math.round(s*5+c),{wob:.18,n:9})}"
              fill="${t}" filter="url(#${e(`wob2`)})"/>`;}).join(``);};{let{P:t,push:n}=e(`dh-tured`);n({group:`敦煌土红地`,name:`敦煌 · 土红地`,swatch:i.tuRed,pageBg:`#1a0e0a`,vars:{"--bd-bg":i.tuRed,"--bd-line":i.chalk,"--bd-star":i.chalk,"--st-black":`#241009`,"--st-white":i.chalk,"--ui-accent":i.gold,"--bd-radius":`8px`},defs:`
        ${o(t(`wob`),{bf:`.016`,oct:2,seed:21,scale:2.4})}
        ${o(t(`wob2`),{bf:`.034`,oct:2,seed:33,scale:4.6})}
        ${c(t,{slope:`.22`,seed:7,bf:`.66`})}
        ${l(t)}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#9c4229"/><stop offset=".55" stop-color="${i.tuRed}"/>
          <stop offset="1" stop-color="#6f2c1d"/>
        </linearGradient>
        <radialGradient id="${t(`lit`)}" cx="42%" cy="34%" r="62%">
          <stop offset="0" stop-color="${i.tuRedHi}" stop-opacity=".5"/>
          <stop offset="1" stop-color="#4a1c12" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="48%" r="76%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#2a0f08" stop-opacity=".66"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <rect width="620" height="620" fill="url(#${t(`lit`)})"/>
        ${v(t,{seed:771,n:8})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".62"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:i.chalk,seed:20260928,op:.88,taper:!1})+`<g>${C(t,{color:i.chalk})}</g>`,frame:d(t,{stroke:i.gold,layers:4,op:.8})+`<rect x="34" y="34" width="552" height="552" fill="none" stroke="${i.chalk}" stroke-width="1.2" opacity=".34" filter="url(#${t(`wob`)})"/>`,starFill:i.chalk,starR:0,stone:S({P:t,body:`#241009`,bodyAlt:i.chalk,line:`#0f0603`,lineAlt:`#5a2a1a`,glow:`#8a5a3a`,glowAlt:`#c2b49a`,ring:i.goldHi,boardLum:.13}),css:``});}{let{P:t,push:n}=e(`dh-azurite`);n({group:`敦煌土红地`,name:`敦煌 · 石青地`,swatch:i.azurite,pageBg:`#08111c`,vars:{"--bd-bg":i.azurite,"--bd-line":i.gold,"--bd-star":i.goldHi,"--st-black":`#0a1826`,"--st-white":`#f2ead6`,"--ui-accent":i.gold,"--bd-radius":`8px`},defs:`
        ${o(t(`wob`),{bf:`.014`,oct:2,seed:41,scale:2.2})}
        ${o(t(`wob2`),{bf:`.03`,oct:2,seed:53,scale:4.2})}
        ${c(t,{slope:`.18`,seed:11,bf:`.72`})}
        ${l(t,{color:`#1a2f45`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#3a729f"/><stop offset=".5" stop-color="${i.azurite}"/>
          <stop offset="1" stop-color="#1a3d5c"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#060f1a" stop-opacity=".62"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${v(t,{seed:883,n:7})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".54"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:i.gold,seed:40506,op:.9,w:r*1.15,wJit:.3,jit:1})+`<g>${C(t,{color:i.goldHi,seed:707})}</g>`,frame:d(t,{stroke:i.goldHi,layers:3,gap:8,op:.72})+f(t,{color:i.gold,op:.6}),starFill:i.goldHi,starR:0,stone:S({P:t,body:`#0a1826`,bodyAlt:`#f2ead6`,line:`#040a12`,lineAlt:`#8a7a52`,glow:`#4a7ba8`,glowAlt:`#c8bfa4`,ring:i.goldHi,boardLum:.12}),css:``});}{let{P:t,push:n}=e(`dh-feitian`);n({group:`敦煌土红地`,name:`敦煌 · 飞天飘带`,swatch:i.cinnabar,pageBg:`#1c0f0c`,vars:{"--bd-bg":`#9a4630`,"--bd-line":i.chalk,"--bd-star":i.goldHi,"--st-black":`#2a1208`,"--st-white":`#f4ecda`,"--ui-accent":i.gold,"--bd-radius":`10px`},defs:`
        ${o(t(`wob`),{bf:`.018`,oct:3,seed:61,scale:3})}
        ${o(t(`wobR`),{bf:`.018`,oct:2,seed:61,scale:3,m:6})}
        ${o(t(`wob2`),{bf:`.036`,oct:2,seed:73,scale:5})}
        ${c(t,{slope:`.2`,seed:13,bf:`.68`})}
        ${l(t,{color:`#5e2a18`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2=".8">
          <stop offset="0" stop-color="#a8543a"/><stop offset=".5" stop-color="#94402a"/>
          <stop offset="1" stop-color="#6e2a1a"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="50%" r="74%">
          <stop offset=".46" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#2c1008" stop-opacity=".58"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${_(t,{color:i.chalk,op:.26})}
        ${v(t,{seed:991,n:6})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".58"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:m(t,{color:i.gold,op:.46,r:104,wob:`wobR`})+u(t,{stroke:i.chalk,seed:70809,op:.86,taper:!0,jit:1.6,bow:3.4})+`<g>${C(t,{color:i.goldHi,seed:808})}</g>`,frame:`<rect x="8" y="8" width="604" height="604" rx="10" fill="none" stroke="${i.gold}" stroke-width="3" opacity=".7" filter="url(#${t(`wob`)})"/><rect x="17" y="17" width="586" height="586" rx="6" fill="none" stroke="${i.chalk}" stroke-width="1.1" opacity=".32" filter="url(#${t(`wob`)})"/>`,starFill:i.goldHi,starR:0,stone:S({P:t,body:`#2a1208`,bodyAlt:`#f4ecda`,line:`#120702`,lineAlt:`#6a3a22`,glow:`#9a6a44`,glowAlt:`#cfc4a8`,ring:i.goldHi,boardLum:.14}),css:``,boardMotions:[{id:`bmo-dh-feitian`,name:`飘带起伏 · 团花缓转`,desc:`四条飘带各自错相位随风起伏，团花极缓自转`,css:e=>`
          /* 四条飘带各自起伏，--i 给相位差。同步平移会一眼看出是"整块板在动"。
             ⚠ 动画挂在**没有滤镜**的 path 上（飘带的手抖已烘进几何，见 ribbons()）。 */
          @keyframes ${e}-sway{
            0%,100% { transform: translate(0,0)        rotate(0deg) }
            40%     { transform: translate(-4px,-5px)  rotate(-.45deg) }
            75%     { transform: translate(3px,3px)    rotate(.3deg) }
          }
          #board .${t(`ribbon-p`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-sway 13s ease-in-out infinite;
            animation-delay: calc(var(--i) * -3.1s);
          }
          /* 团花：盘心对称，fill-box 中心就是盘心，绕它转正好。
             周期给到 120s —— 用户要的是"缓慢旋转"，不是"在转圈"。
             呼吸只在基线之下走（.8→1）：组 opacity 会**乘**在每根线的 opacity 上，
             给到 1 以上并不会更亮，只会被截断。 */
          @keyframes ${e}-spin{ from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
          @keyframes ${e}-breath{ 0%,100%{opacity:.8} 50%{opacity:1} }
          #board .${t(`rosette`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-spin 120s linear infinite, ${e}-breath 18s ease-in-out infinite;
          }
          ${s(`#board .${t(`ribbon-p`)},#board .${t(`rosette`)}`)}
        `}]});}{let{P:t,push:n}=e(`dh-zaojing`);n({group:`敦煌土红地`,name:`敦煌 · 藻井叠框`,swatch:i.chalkDim,pageBg:`#241a12`,vars:{"--bd-bg":`#e8dcc4`,"--bd-line":i.tuRed,"--bd-star":i.azurite,"--st-black":`#3a2010`,"--st-white":`#fbf6ea`,"--ui-accent":i.cinnabar,"--bd-radius":`6px`},defs:`
        ${o(t(`wob`),{bf:`.015`,oct:2,seed:81,scale:2})}
        ${o(t(`wob2`),{bf:`.032`,oct:2,seed:93,scale:4})}
        ${c(t,{slope:`.14`,seed:17,bf:`.78`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f2e8d4"/><stop offset="1" stop-color="#ddd0b4"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".5"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:i.tuRed,seed:11213,op:.8,w:r*.95})+m(t,{color:i.azurite,op:.3,r:132,petals:12})+`<g>${C(t,{color:i.cinnabar,seed:909})}</g>`,frame:d(t,{stroke:i.tuRed,layers:8,gap:4.2,op:.82,w:2.6,inset:5})+d(t,{stroke:i.gold,layers:3,gap:4.2,op:.5,inset:42}),starFill:i.cinnabar,starR:0,stone:S({P:t,body:`#3a2010`,bodyAlt:`#fbf6ea`,line:`#1c0e04`,lineAlt:`#8a6a44`,glow:`#8a6248`,glowAlt:`#e8e0cc`,ring:i.cinnabar,boardLum:.74}),css:``});}{let{P:t,push:n}=e(`dh-peel`);n({group:`敦煌土红地`,name:`敦煌 · 虫洞剥落`,swatch:i.ochre,pageBg:`#181208`,vars:{"--bd-bg":`#7a5236`,"--bd-line":`#e4d8bc`,"--bd-star":`#e4d8bc`,"--st-black":`#241608`,"--st-white":`#efe4c8`,"--ui-accent":`#b06a34`,"--bd-radius":`4px`},defs:`
        ${o(t(`wob`),{bf:`.02`,oct:3,seed:101,scale:3.4})}
        ${o(t(`wob2`),{bf:`.04`,oct:2,seed:113,scale:5.4})}
        ${c(t,{slope:`.26`,seed:19,bf:`.6`})}
        ${l(t,{color:`#3f2c18`,op:.7})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#8a5f3c"/><stop offset=".55" stop-color="#6f4a2c"/>
          <stop offset="1" stop-color="#4e3320"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="46%" cy="44%" r="72%">
          <stop offset=".4" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#1c1008" stop-opacity=".68"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${v(t,{seed:1201,n:16})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".72"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:`#e4d8bc`,seed:13141,op:.82,broken:.55,jit:1.8,bow:3,w:r*1.05})+`<g>${C(t,{color:`#e4d8bc`,seed:1515})}</g>`,frame:`
        <path d="M10 10h236M10 10v214" fill="none" stroke="#c9a870" stroke-width="4" opacity=".6" stroke-linecap="round" filter="url(#${t(`wob`)})"/>
        <path d="M610 610H398M610 610V402" fill="none" stroke="#c9a870" stroke-width="4" opacity=".52" stroke-linecap="round" filter="url(#${t(`wob`)})"/>
      `,starFill:`#e4d8bc`,starR:0,stone:S({P:t,body:`#241608`,bodyAlt:`#efe4c8`,line:`#100a04`,lineAlt:`#6a4a28`,glow:`#8a6a44`,glowAlt:`#d4c8ac`,ring:`#e0ac46`,boardLum:.11}),css:``});}{let{P:t,push:n}=e(`dh-malachite`);n({group:`敦煌土红地`,name:`敦煌 · 石绿浅绛`,swatch:i.malachite,pageBg:`#0c1814`,vars:{"--bd-bg":i.malachite,"--bd-line":`#f0ead4`,"--bd-star":i.goldHi,"--st-black":`#0e2018`,"--st-white":`#f4f0dc`,"--ui-accent":i.gold,"--bd-radius":`10px`},defs:`
        ${o(t(`wob`),{bf:`.017`,oct:2,seed:121,scale:2.6})}
        ${o(t(`wob2`),{bf:`.033`,oct:2,seed:133,scale:4.4})}
        ${c(t,{slope:`.19`,seed:23,bf:`.7`})}
        ${l(t,{color:`#1d3a2c`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#3f9070"/><stop offset=".5" stop-color="${i.malachite}"/>
          <stop offset="1" stop-color="#1c5540"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#08201a" stop-opacity=".6"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${v(t,{seed:1403,n:6})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".56"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:`#f0ead4`,seed:16171,op:.85,taper:!0,jit:1.5,bow:2.8})+((e,n)=>{let r=a(2468),i=``;for(let t=0;t<7;t+=1){let a=40+t*90+(r()-.5)*20;i+=`<path d="M${a.toFixed(1)} 30c14 16 6 34-8 40 16 4 26-8 26-24"
                fill="none" stroke="${e}" stroke-width="2.6" opacity="${n}" stroke-linecap="round"/>`,i+=`<path d="M${(a+12).toFixed(1)} 590c-14-16-6-34 8-40-16-4-26 8-26 24"
                fill="none" stroke="${e}" stroke-width="2.6" opacity="${n}" stroke-linecap="round"/>`;}return`<g filter="url(#${t(`wob`)})">${i}</g>`;})(i.gold,.5)+`<g>${C(t,{color:i.goldHi,seed:1717})}</g>`,frame:f(t,{color:i.gold,op:.66,step:24})+`<rect x="20" y="20" width="580" height="580" rx="8" fill="none" stroke="${i.chalk}" stroke-width="1.2" opacity=".3" filter="url(#${t(`wob`)})"/>`,starFill:i.goldHi,starR:0,stone:S({P:t,body:`#0e2018`,bodyAlt:`#f4f0dc`,line:`#04100a`,lineAlt:`#3a6a52`,glow:`#4a8a6c`,glowAlt:`#c8c0a4`,ring:i.goldHi,boardLum:.19}),css:``});}{let{P:t,push:n}=e(`dh-sutra`);n({group:`敦煌土红地`,name:`敦煌 · 经变白地`,swatch:`#e6dcc2`,pageBg:`#2a2418`,vars:{"--bd-bg":`#eae1cb`,"--bd-line":`#7a4028`,"--bd-star":i.cinnabar,"--st-black":`#33200f`,"--st-white":`#fdfaf0`,"--ui-accent":i.cinnabar,"--bd-radius":`6px`},defs:`
        ${o(t(`wob`),{bf:`.013`,oct:2,seed:141,scale:2})}
        ${o(t(`wob2`),{bf:`.028`,oct:2,seed:153,scale:3.6})}
        ${c(t,{slope:`.12`,seed:29,bf:`.8`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#f4ecd8"/><stop offset="1" stop-color="#e0d4b8"/>
        </linearGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".46"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:`#7a4028`,seed:18192,op:.74,w:r*.9,jit:1.2})+m(t,{color:i.cinnabar,op:.22,r:88,petals:6})+`<g>${C(t,{color:i.azurite,r:3.8,seed:1919})}</g>`,frame:`<rect x="12" y="12" width="596" height="596" rx="6" fill="none" stroke="#7a4028" stroke-width="2.4" opacity=".62" filter="url(#${t(`wob`)})"/><rect x="19" y="19" width="582" height="582" rx="4" fill="none" stroke="#7a4028" stroke-width=".9" opacity=".3" filter="url(#${t(`wob`)})"/>`,starFill:i.azurite,starR:0,stone:S({P:t,body:`#33200f`,bodyAlt:`#fdfaf0`,line:`#180d04`,lineAlt:`#8a5a38`,glow:`#7a5a3c`,glowAlt:`#d8ccb0`,ring:i.cinnabar,boardLum:.71}),css:``});}{let{P:t,push:n}=e(`dh-wei`);n({group:`敦煌土红地`,name:`敦煌 · 北魏浓重`,swatch:i.umber,pageBg:`#0a0806`,vars:{"--bd-bg":`#2b2118`,"--bd-line":`#a8703c`,"--bd-star":`#e8dcc0`,"--st-black":`#100c08`,"--st-white":`#e8dcc0`,"--ui-accent":`#a8703c`,"--bd-radius":`4px`},defs:`
        ${o(t(`wob`),{bf:`.019`,oct:3,seed:161,scale:3.2})}
        ${o(t(`wob2`),{bf:`.037`,oct:2,seed:173,scale:5.2})}
        ${c(t,{slope:`.24`,seed:31,bf:`.62`})}
        ${l(t,{color:`#1a1410`,op:.8})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#3a2c1e"/><stop offset=".5" stop-color="${i.umber}"/>
          <stop offset="1" stop-color="#181008"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="44%" r="70%">
          <stop offset=".36" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".74"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${v(t,{seed:2021,n:10})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".7"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:`#a8703c`,seed:22232,op:.9,w:r*1.2,jit:1.6,bow:2.8})+`<g>${C(t,{color:`#e8dcc0`,r:4.6,seed:2323})}</g>`,frame:`<rect x="9" y="9" width="602" height="602" rx="4" fill="none" stroke="#6a4a28" stroke-width="5" opacity=".72" filter="url(#${t(`wob`)})"/>`,starFill:`#e8dcc0`,starR:0,stone:S({P:t,body:`#100c08`,bodyAlt:`#e8dcc0`,line:`#000000`,lineAlt:`#4a3420`,glow:`#6a4a2c`,glowAlt:`#c0b494`,ring:`#d99a4a`,boardLum:.055}),css:``});}{let{P:t,push:n}=e(`dh-purple`);n({group:`敦煌土红地`,name:`敦煌 · 绛紫氧化`,swatch:i.purple,pageBg:`#140a10`,vars:{"--bd-bg":i.purple,"--bd-line":`#efe4d0`,"--bd-star":i.goldHi,"--st-black":`#20101c`,"--st-white":`#f2e8d8`,"--ui-accent":i.gold,"--bd-radius":`12px`},defs:`
        ${o(t(`wob`),{bf:`.016`,oct:2,seed:181,scale:2.6})}
        ${o(t(`wob2`),{bf:`.031`,oct:2,seed:193,scale:4.4})}
        ${c(t,{slope:`.2`,seed:37,bf:`.68`})}
        ${l(t,{color:`#3a1e2c`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#8e5068"/><stop offset=".5" stop-color="${i.purple}"/>
          <stop offset="1" stop-color="#52283a"/>
        </linearGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#1a0a14" stop-opacity=".62"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        ${v(t,{seed:2425,n:8})}
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".58"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:`#efe4d0`,seed:26272,op:.84,taper:!0,jit:1.4,bow:2.6})+m(t,{color:i.gold,op:.34,r:112,petals:10})+`<g>${C(t,{color:i.goldHi,seed:2727})}</g>`,frame:f(t,{color:i.chalk,op:.5,step:30})+d(t,{stroke:i.gold,layers:2,gap:9,op:.55}),starFill:i.goldHi,starR:0,stone:S({P:t,body:`#20101c`,bodyAlt:`#f2e8d8`,line:`#0c0408`,lineAlt:`#5a3048`,glow:`#8a5a78`,glowAlt:`#c8bc9e`,ring:i.goldHi,boardLum:.1}),css:``});}{let{P:t,push:n}=e(`dh-gold`);n({group:`敦煌土红地`,name:`敦煌 · 泥金联珠`,swatch:i.gold,pageBg:`#14100a`,vars:{"--bd-bg":`#3d2f18`,"--bd-line":i.goldHi,"--bd-star":i.goldHi,"--st-black":`#191207`,"--st-white":`#f6eac4`,"--ui-accent":i.goldHi,"--bd-radius":`6px`},defs:`
        ${o(t(`wob`),{bf:`.01`,oct:1,seed:201,scale:1.2})}
        ${o(t(`wob2`),{bf:`.026`,oct:2,seed:213,scale:3.2})}
        ${c(t,{slope:`.16`,seed:41,bf:`.74`})}
        <linearGradient id="${t(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#54401f"/><stop offset=".5" stop-color="#3d2f18"/>
          <stop offset="1" stop-color="#241a0c"/>
        </linearGradient>
        <radialGradient id="${t(`sheen`)}" cx="34%" cy="26%" r="64%">
          <stop offset="0" stop-color="${i.goldHi}" stop-opacity=".26"/>
          <stop offset="1" stop-color="${i.gold}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${t(`vig`)}" cx="50%" cy="46%" r="72%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#100a04" stop-opacity=".7"/>
        </radialGradient>
      `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${t(`base`)})"/>
        <rect width="620" height="620" fill="url(#${t(`sheen`)})"/>
        <rect width="620" height="620" filter="url(#${t(`wall`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${t(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:u(t,{stroke:i.goldHi,seed:28293,op:.88,w:r*1.1,jit:.7,bow:1.1,wJit:.25})+m(t,{color:i.gold,op:.4,r:92,petals:8})+`<g>${C(t,{color:i.goldHi,seed:2929})}</g>`,frame:f(t,{color:i.goldHi,op:.8,step:22})+d(t,{stroke:i.gold,layers:3,gap:6,op:.7,w:2.6}),starFill:i.goldHi,starR:0,stone:S({P:t,body:`#191207`,bodyAlt:`#f6eac4`,line:`#060402`,lineAlt:`#7a5a24`,glow:`#8a6a34`,glowAlt:`#d8c894`,ring:`#fff0b0`,boardLum:.06}),css:``});}})(),gt=[],(()=>{let e=e=>({ID:e,P:t=>`${e}-${t}`,Q:t=>`${e}--${t}`,push:t=>{t.id=e,gt.push(t);}}),t=e=>46+e*37.714285714285715,n=e=>{let t=e|0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);},r=(e,t,n,r=`even`)=>{let i=e.length,a=e=>{let a=i===1?0:e/(i-1);switch(r){case`taper`:return t+(n-t)*a;case`swell`:return n+(t-n)*Math.pow(Math.sin(Math.PI*a),.7);case`thin`:return t;default:return t;}},o=[],s=[];for(let t=0;t<i;t+=1){let[n,r]=e[t],[c,l]=e[Math.max(0,t-1)],[u,d]=e[Math.min(i-1,t+1)],f=u-c,p=d-l,m=Math.hypot(f,p)||1;f/=m,p/=m;let h=a(t)/2;o.push([n-p*h,r+f*h]),s.push([n+p*h,r-f*h]);}let c=e=>e.map(([e,t])=>`${e.toFixed(1)} ${t.toFixed(1)}`).join(`L`);return`M${c(o)}L${c(s.reverse())}Z`;},i=(e,t,r,i,a,{bow:o=2.4,steps:s=6}={})=>{let c=n(a),l=[];(e+r)/2,(t+i)/2;let u=r-e,d=i-t,f=Math.hypot(u,d)||1,p=-d/f,m=u/f,h=(c()-.5)*o*2;for(let n=0;n<=s;n+=1){let r=n/s,i=e+u*r,a=t+d*r;l.push([i+p*h*Math.sin(Math.PI*r)+(c()-.5)*1.1,a+m*h*Math.sin(Math.PI*r)+(c()-.5)*1.1]);}return l;},a=(e,{bf:t=`.018`,oct:n=2,seed:r=7,scale:i=1.8}={})=>`<filter id="${e}" x="-25%" y="-25%" width="150%" height="150%">
       <feTurbulence type="fractalNoise" baseFrequency="${t}" numOctaves="${n}" seed="${r}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${i}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,o=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`,s=(e,{slope:t=`.10`,seed:n=5,bf:r=`.7`}={})=>`
    <filter id="${e(`paper`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="3" seed="${n}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${t}"/></feComponentTransfer>
    </filter>`,c=(e,{seed:t=21,op:n=.16,scale:r=1}={})=>`
    <filter id="${e(`fiber`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${(.006*r).toFixed(4)} ${(.5*r).toFixed(2)}"
        numOctaves="2" seed="${t}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${n}"/></feComponentTransfer>
    </filter>`,l=(e,t,n,r,{fill:i=`#b8352a`,ink:a=`#f2e2c4`,op:o=.88}={})=>`<rect x="${(e-n/2).toFixed(1)}" y="${(t-n/2).toFixed(1)}"
       width="${n}" height="${n}" rx="1.6" fill="${i}" opacity="${o}"/>
     <text x="${e.toFixed(1)}" y="${(t+n*.3).toFixed(1)}" font-size="${(n*.72).toFixed(1)}"
       fill="${a}" opacity="${o}" text-anchor="middle">${r}</text>`,u=()=>`#board text{font-family:"KaiTi","STKaiti","楷体","Kaiti SC","SimSun","Songti SC",serif;
      text-anchor:middle;dominant-baseline:central}`,d=(e,a,{stroke:o=`#1d1a14`,jit:s=1.2,w:c=2.1,wVar:l=.35,op:u=1,dens:d=1,wrap:f=null}={})=>{let p=``,m=0;for(let[d,h]of[[a[0],!1],[a[1],!0]]){let a=n(d);for(let n=0;n<15;n+=1){let g=t(n),_=()=>(a()-.5)*s,v=h?g+_():46,y=h?46:g+_(),b=h?g+_():574,x=h?574:g+_(),S=i(v,y,b,x,d+n*37,{bow:1.4,steps:5}),C=(c+(a()-.5)*l).toFixed(2),w=`<path d="${r(S,+C,+C,`even`)}" fill="${o}"
                opacity="${(u*(.88+a()*.12)).toFixed(2)}"
                filter="url(#${e(`wob`)})"/>`;p+=f?f(w,m):w,m+=1;}}return p;},f=({P:e,dark:t,light:r,ink:i,ring:a,shape:o=`round`,seg:s=13,edge:c=.14,sharp:l=!1})=>({x:s,y:u,r:d,player:f,isLast:p})=>{let m=n(Math.round(s*13+u*7+f*211)),h=``;if(o===`square`){let e=d*1.16,t=[[-e,-e],[e,-e],[e,e],[-e,e]].map(([e,t])=>[s+e+(m()-.5)*d*.1,u+t+(m()-.5)*d*.1]);h=`M${t[0][0].toFixed(1)} ${t[0][1].toFixed(1)}`+t.slice(1).map(([e,t])=>`L${e.toFixed(1)} ${t.toFixed(1)}`).join(``)+`Z`;}else if(o===`facet`){let e=[];for(let t=0;t<6;t+=1){let n=t/6*Math.PI*2;e.push([s+Math.cos(n)*d*1.1,u+Math.sin(n)*d*1.1]);let r=n+Math.PI/6;e.push([s+Math.cos(r)*d*.74,u+Math.sin(r)*d*.74]);}h=`M${e[0][0].toFixed(1)} ${e[0][1].toFixed(1)}`+e.slice(1).map(([e,t])=>`L${e.toFixed(1)} ${t.toFixed(1)}`).join(``)+`Z`;}else{let e=[];for(let t=0;t<13;t+=1){let n=t/13*Math.PI*2,r=d*(.93+m()*.14);e.push([s+Math.cos(n)*r,u+Math.sin(n)*r]);}h=`M${e[0][0].toFixed(1)} ${e[0][1].toFixed(1)}`;for(let t=0;t<13;t+=1){let n=e[(t+1)%13],r=e[(t+2)%13];h+=`Q${n[0].toFixed(1)} ${n[1].toFixed(1)} ${((n[0]+r[0])/2).toFixed(1)} ${((n[1]+r[1])/2).toFixed(1)}`;}h+=`Z`;}let g=`<path d="${h}" fill="${f===1?t:r}" stroke="${i}"
                stroke-width="${(d*c).toFixed(2)}"
                stroke-linejoin="${l?`miter`:`round`}"
                filter="url(#${e(`wob`)})"/>`;return p&&(g+=`<circle cx="${s.toFixed(1)}" cy="${u.toFixed(1)}" r="${(d+4).toFixed(1)}"
                fill="none" stroke="${a}" stroke-width="1.9" opacity=".82"
                filter="url(#${e(`wob`)})"/>`),g;},p=({id:t,name:n,swatch:r,pageBg:i,base0:p,base1:m,paperSlope:h=`.045`,paperBf:g=`.78`,fiberKey:_,fiberOp:v=0,inkColor:y,starColor:b,lineW:x=2.1,lineVar:S=.35,jit:C=1.2,gridOp:w=1,shape:T=`round`,seg:ee=13,edge:E=.14,sharp:D=!1,stBlack:O,stWhite:k,stoneInk:A,ring:j,noStone:te=!1,frame:ne=!1,doubleLine:re=!1,sealCh:ie=`描`,sealFill:ae=`#b8352a`,label:M,radius:oe=`3px`,fontInk:N,breathe:se=!1})=>{let{P,push:ce}=e(t),le=`
      <rect width="620" height="620" fill="url(#${P(`base`)})"/>
      ${v?`<rect width="620" height="620" filter="url(#${P(_)})" opacity="${v}"/>`:``}
      <rect width="620" height="620" filter="url(#${P(`paper`)})" opacity=".5"/>
      ${ne?`<g fill="none" stroke="${y}" opacity=".5" filter="url(#${P(`wob`)})">
        <path d="M34 34H586V586H34Z" stroke-width="3.2"/>
        ${re?`<path d="M44 44H576V576H44Z" stroke-width="1.2" opacity=".75"/>`:``}
      </g>`:``}
      <rect width="620" height="620" fill="url(#${P(`vign`)})"/>
    `;ce({name:n,swatch:r,pageBg:i,vars:{"--bd-bg":m,"--bd-line":y,"--bd-star":b,"--st-black":O,"--st-white":k,"--ui-accent":ae,"--bd-radius":oe},defs:`
        ${a(P(`wob`),{bf:`.02`,oct:2,seed:13,scale:1.4})}
        ${s(P,{slope:h,seed:9,bf:g})}
        ${v?c(P,{seed:21,op:v,scale:1}):``}
        <linearGradient id="${P(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${p}"/><stop offset="1" stop-color="${m}"/>
        </linearGradient>
        <radialGradient id="${P(`vign`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".66" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${y}" stop-opacity=".09"/>
        </radialGradient>
      `,boardFill:`url(#${P(`base`)})`,boardOverlay:le,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:b,starR:4.4,gridExtra:d(P,[3101,3102],{stroke:y,jit:C,w:x,wVar:S,op:w,wrap:se?(e,t)=>`<g class="${P(`line`)}" style="--i:${t}">${e}</g>`:null})+`<text x="112" y="576" font-size="17" fill="${N||y}" opacity=".72">${M||`铁线白描`}</text>`+l(556,574,30,ie,{fill:ae}),stone:te?null:f({P,dark:O,light:k,ink:A,ring:j,shape:T,seg:ee,edge:E,sharp:D}),css:u(),boardMotions:se?[{id:`bmo-tx-zhusha`,name:`朱砂呼吸`,desc:`白描线按序号错相位，一呼一吸的墨色在纸上明灭`,css:e=>`
          /* 一根线都不许位移 —— 白描是一张网，错半像素网就散了。只让朱砂的浓淡
             起伏：序号按 ironGrid 的生成顺序走（横 15 条再竖 15 条），各差 -.35s，
             从第一条到最后一条约 10s，比 12s 的周期短一截 —— 于是一道淡入淡出的
             带子先自上而下过一遍横线、再自左而右过一遍竖线，接得上又不齐，
             看不出"整块板在闪"。
             呼吸走 opacity 而不是 stroke-opacity：这些线是 brush() 烘成**填充**
             path 的（白描要有提按，SVG 等粗描边做不出来），根本没有描边。 */
          @keyframes ${e}-breath{ 0%,100%{opacity:.55} 50%{opacity:.95} }
          #board .${P(`line`)}{
            animation: ${e}-breath 12s ease-in-out infinite;
            animation-delay: calc(var(--i) * -.35s);
          }
          ${o(`#board .${P(`line`)}`)}
        `}]:[]});};p({id:`tx-su`,name:`铁线白描 · 素纸`,swatch:`#2b2620`,pageBg:`#c8ccd0`,base0:`#fafaf4`,base1:`#eaeae2`,inkColor:`#2b2620`,starColor:`#2b2620`,stBlack:`#1d1a14`,stWhite:`#fbf7ee`,stoneInk:`#14110c`,ring:`#8a6b3a`}),p({id:`tx-juan`,name:`铁线白描 · 古绢`,swatch:`#b89a5e`,pageBg:`#3a2e1c`,base0:`#e4d2a8`,base1:`#d2bc8c`,paperSlope:`.06`,paperBf:`.55`,fiberKey:`fiber`,fiberOp:`.24`,inkColor:`#3a3020`,starColor:`#3a3020`,stBlack:`#241c12`,stWhite:`#fdf8ec`,stoneInk:`#1a1408`,ring:`#a8823e`,sealCh:`绢`,sealFill:`#a8541e`,radius:`8px`}),p({id:`tx-ma`,name:`铁线白描 · 麻纸`,swatch:`#a89468`,pageBg:`#3a3428`,base0:`#ded0ac`,base1:`#c6b48c`,paperSlope:`.14`,paperBf:`.42`,fiberKey:`fiber`,fiberOp:`.34`,inkColor:`#3e3422`,starColor:`#3e3422`,lineW:2.3,lineVar:.5,jit:1.9,stBlack:`#241e12`,stWhite:`#f8f0d8`,stoneInk:`#1a160c`,ring:`#8a7440`,sealCh:`麻`,radius:`6px`}),p({id:`tx-cangjing`,name:`铁线白描 · 藏经纸`,swatch:`#8a6a3e`,pageBg:`#2a2016`,base0:`#c9a870`,base1:`#ab8a54`,paperSlope:`.13`,paperBf:`.5`,fiberKey:`fiber`,fiberOp:`.2`,inkColor:`#2e2214`,starColor:`#2e2214`,lineW:2.4,lineVar:.4,stBlack:`#1a1208`,stWhite:`#f2e4c4`,stoneInk:`#100a04`,ring:`#c9a45e`,sealCh:`经`,sealFill:`#9c3a1e`,radius:`6px`}),p({id:`tx-danmo`,name:`铁线白描 · 淡墨`,swatch:`#8a8880`,pageBg:`#d0d4d8`,base0:`#fdfcf8`,base1:`#f2f0ea`,inkColor:`#9a9890`,starColor:`#9a9890`,lineW:1.6,lineVar:.22,jit:1,gridOp:.62,stBlack:`#5a5852`,stWhite:`#fefdfa`,stoneInk:`#6a6860`,ring:`#a8a69e`,sealCh:`淡`,sealFill:`#b06a54`,radius:`3px`,fontInk:`#7a786e`,label:`淡墨减笔`}),p({id:`tx-zhusha`,name:`铁线白描 · 朱砂线`,swatch:`#b8352a`,pageBg:`#d8d2c4`,base0:`#faf6ec`,base1:`#eee4d2`,inkColor:`#a8321e`,starColor:`#a8321e`,lineW:2.1,lineVar:.35,stBlack:`#1d1a14`,stWhite:`#fdfaf2`,stoneInk:`#14110c`,ring:`#b8352a`,noStone:!0,sealCh:`朱`,sealFill:`#8a2418`,radius:`3px`,fontInk:`#a8321e`,label:`朱砂线`,breathe:!0}),p({id:`tx-zheshi`,name:`铁线白描 · 赭石线`,swatch:`#9c6a3a`,pageBg:`#cdc4b0`,base0:`#f6efe0`,base1:`#e6dac4`,inkColor:`#8a5a2e`,starColor:`#8a5a2e`,lineW:2.2,lineVar:.4,jit:1.5,stBlack:`#2a2016`,stWhite:`#fdf8ec`,stoneInk:`#1e160e`,ring:`#9c6a3a`,sealCh:`赭`,sealFill:`#a8541e`,radius:`4px`,fontInk:`#8a5a2e`,label:`赭石线`}),p({id:`tx-jiege`,name:`铁线白描 · 界格`,swatch:`#6a5a3e`,pageBg:`#a89c84`,base0:`#f2ead6`,base1:`#dfd2b4`,paperSlope:`.08`,paperBf:`.6`,inkColor:`#332e26`,starColor:`#332e26`,lineW:2,lineVar:.3,stBlack:`#1d1a14`,stWhite:`#fdf9f0`,stoneInk:`#14110c`,ring:`#8a6b3a`,frame:!0,doubleLine:!0,sealCh:`格`,radius:`0px`,label:`界格`}),p({id:`tx-fangzi`,name:`铁线白描 · 方子`,swatch:`#3a3630`,pageBg:`#c0c4c0`,base0:`#f7f7f1`,base1:`#e8e8e0`,inkColor:`#2e2a24`,starColor:`#2e2a24`,lineW:2.1,lineVar:.35,shape:`square`,sharp:!0,stBlack:`#1d1a14`,stWhite:`#fbf7ee`,stoneInk:`#14110c`,ring:`#8a6b3a`,sealCh:`方`,radius:`2px`,label:`方子`}),p({id:`tx-lengzi`,name:`铁线白描 · 棱子`,swatch:`#4a5250`,pageBg:`#b4bcbc`,base0:`#f5f7f5`,base1:`#e4e8e4`,inkColor:`#2a3230`,starColor:`#2a3230`,lineW:2.1,lineVar:.35,shape:`facet`,seg:12,sharp:!0,edge:.13,stBlack:`#1a201e`,stWhite:`#fafbf8`,stoneInk:`#121816`,ring:`#5a6a66`,sealCh:`棱`,radius:`2px`,label:`棱子`});})(),Z=[],(()=>{let e=`M2 40 C2 21 10 4 40 0 C36 30 19 40 2 40 Z`,t=(e,t,n,r,i)=>`<path d="M4 38.5C15 30 28 17 38.4 1.4" fill="none" stroke="${e}" stroke-width="${n}" opacity="${i}"/><path d="M11 31Q18 30 24 25M19 21.5Q26 20.5 31.4 15.6M26 14Q31.6 12.8 36 8.8M8.4 36.4Q14 36 18.6 32.4" fill="none" stroke="${t}" stroke-width="${r}" stroke-linecap="round" opacity="${i*.9}"/>`;function n(e,t,n,r){return`<circle cx="${e}" cy="${t}" r="${n}" fill="url(#${r.bg})"/><circle cx="${e}" cy="${t}" r="${n-.9}" fill="url(#${r.seed})" opacity=".92"/><ellipse cx="${e-n*.27}" cy="${t-n*.31}" rx="${n*.31}" ry="${n*.19}" fill="${r.hl}" opacity=".5" transform="rotate(-32 ${e-n*.27} ${t-n*.31})"/><circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${r.edge}" stroke-width=".75" opacity=".6"/>`;}function r(e,t,n,r){return`<circle cx="${e}" cy="${t}" r="${n+.9}" fill="${r.rim||`#8aa86a`}" opacity=".72"/><circle cx="${e}" cy="${t}" r="${n}" fill="url(#${r.bg})"/><path d="M${e} ${t} A ${n} ${n} 0 0 0 ${e-n*.97} ${t+n*.24} A ${n*.82} ${n*.82} 0 0 1 ${e} ${t} Z" fill="${r.sheen}" opacity="${r.sheenOp}"/><ellipse cx="${e-n*.3}" cy="${t-n*.34}" rx="${n*.36}" ry="${n*.23}" fill="#ffffff" opacity=".88" transform="rotate(-30 ${e-n*.3} ${t-n*.34})"/><circle cx="${e}" cy="${t}" r="${n-.3}" fill="none" stroke="${r.edge}" stroke-width="1.1" opacity=".62"/>`;}function i(e,t,n,r){return`<circle class="gd-pulse" cx="${e}" cy="${t}" r="${n*1.26}" fill="none" stroke="${r}" stroke-width="1.6" style="transform-box:fill-box;transform-origin:center"/>`;}function a(e,t,n,r){return`<g class="gd-sway" style="transform-box:fill-box;transform-origin:center;pointer-events:none"><path d="M${e+n*.35} ${t-n*.8}Q${e+n*1.5} ${t-n*1.7} ${e+n*2.1} ${t-n*1.3}" fill="none" stroke="${r}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/><path d="M${e+n*.1} ${t-n*.95}Q${e+n*.7} ${t-n*2.1} ${e+n*1.6} ${t-n*2.2}" fill="none" stroke="${r}" stroke-width=".9" stroke-linecap="round" opacity=".42"/></g>`;}function o(e,t,n,r,i){return`<circle cx="${e}" cy="${t}" r="${n*1.5}" fill="${r}" opacity="${i}"/>`;}let s={drift:(e,t,n,r,i=``)=>`
  @keyframes ${e}{
    0%  {transform:translate(0,0) scale(1)}
    50% {transform:translate(${t}px,${n}px) scale(1.06)}
    100%{transform:translate(0,0) scale(1)}
  }
  #board > .gd-sun{animation:${e} ${r}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${i}`,drift2:(e,t,n)=>`
  @keyframes ${e}-a{0%{transform:translate(0,0)}50%{transform:translate(26px,20px) scale(1.05)}100%{transform:translate(0,0)}}
  @keyframes ${e}-b{0%{transform:translate(0,0)}50%{transform:translate(-22px,-16px)}100%{transform:translate(0,0)}}
  #board > .gd-sun-a{animation:${e}-a ${t}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  #board > .gd-sun-b{animation:${e}-b ${n}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`,pulse:e=>`
  @keyframes ${e}{0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.28;transform:scale(1.14)}}
  #board #stones circle.gd-pulse{animation:${e} 2.6s ease-in-out infinite}`,sway:e=>`
  @keyframes ${e}{0%{opacity:0;transform:rotate(0deg)}12%{opacity:.9}45%{transform:rotate(-11deg)}100%{opacity:0;transform:rotate(0deg)}}
  #board #stones .gd-sway{animation:${e} 1.5s ease-out 1}
  #board #stones .gd-sway path{animation:${e} 1.5s ease-out 1}`,flow:(e,t,n)=>`
  @keyframes ${e}{from{transform:translateX(0)}to{transform:translateX(${n}px)}}
  #board > .gd-flow{animation:${e} ${t}s linear infinite;transform-box:fill-box;transform-origin:center}`},c=e=>`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;(()=>{let e=`verdant-fern`,c=t=>`${e}-${t}`;Z.push({id:e,name:`蕨类 · 晨光透叶`,swatch:`#6d9448`,pageBg:`#243122`,vars:{"--bd-bg":`#f0f7e6`,"--bd-line":`#6e8f4c`,"--bd-line2":`#bcd29c`,"--bd-star":`#4e6f34`,"--bd-frame":`#8fae6a`,"--st-black":`#26401f`,"--st-white":`#f4faea`,"--ui-accent":`#5f8a3f`,"--ui-bg":`#f6fbee`,"--ui-ink":`#26361c`,"--ui-muted":`#6d7f5c`,"--ui-line":`#cfdcbc`,"--bd-radius":`16px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".85" y2="1">
          <stop offset="0" stop-color="#fbfdf4"/><stop offset=".42" stop-color="#eef6e0"/>
          <stop offset="1" stop-color="#d9e9c4"/>
        </linearGradient>
        <pattern id="${c(`vein`)}" width="62" height="62" patternUnits="userSpaceOnUse">
          <g transform="translate(0,0) scale(1.55)">${t(`#7fa055`,`#96b56c`,1.5,.85,.34)}</g>
          <g transform="translate(31,31) scale(1.55)">${t(`#87a95c`,`#9dbc72`,1.4,.8,.3)}</g>
        </pattern>
        <pattern id="${c(`frond`)}" width="96" height="104" patternUnits="userSpaceOnUse">
          <path d="M12 104C10 74 20 44 34 18" fill="none" stroke="#7ca052" stroke-width="1.5" opacity=".24"/>
          <path d="M34 18C26 24 20 34 17 46M34 18C31 28 27 38 21 48M34 18C38 26 42 34 47 40M34 18C39 24 45 29 52 32"
                fill="none" stroke="#8cb260" stroke-width="1.1" opacity=".21"/>
          <path d="M62 104C64 78 58 52 48 32" fill="none" stroke="#6f9648" stroke-width="1.2" opacity=".17"/>
          <path d="M48 32C44 42 41 52 40 64M48 32C52 42 53 50 51 60" fill="none" stroke="#84a95a" stroke-width=".9" opacity=".16"/>
        </pattern>
        <radialGradient id="${c(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fffce4" stop-opacity=".78"/>
          <stop offset=".45" stop-color="#fdf8d8" stop-opacity=".32"/>
          <stop offset="1" stop-color="#fdf8d8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#4a6436"/><stop offset=".3" stop-color="#33512a"/>
          <stop offset=".68" stop-color="#1f3819"/><stop offset="1" stop-color="#14250f"/>
        </radialGradient>
        <radialGradient id="${c(`blIn`)}" cx="30%" cy="26%" r="66%">
          <stop offset="0" stop-color="#6b4d26"/><stop offset=".5" stop-color="#4a4423" stop-opacity=".6"/>
          <stop offset="1" stop-color="#2b3d1c" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#fefff8"/><stop offset=".42" stop-color="#f0f7e2"/>
          <stop offset=".78" stop-color="#d5e7bb"/><stop offset="1" stop-color="#b3cd92"/>
        </radialGradient>
        <linearGradient id="${c(`whIn`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e3f0cd" stop-opacity="0"/><stop offset="1" stop-color="#a9c785" stop-opacity=".55"/>
        </linearGradient>`,boardFill:`url(#${c(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${c(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${c(`frond`)})" opacity=".9"/>
        <rect class="gd-sun" x="-120" y="-140" width="620" height="620" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#6e8f4c`,lineW:1.05,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#54763a" stroke-width="2.1" opacity=".42"/>`,starFill:`#4e6f34`,starR:3.4,stone:({x:e,y:t,r:s,player:l,isLast:u,isWin:d})=>(d?o(e,t,s,`#ffe9a0`,.3):``)+(l===1?n(e,t,s,{bg:c(`bl`),seed:c(`blIn`),hl:`#8a6a38`,edge:`#101d0c`}):r(e,t,s,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.85,rim:`#6f9450`,edge:`#93ad72`}))+(u?i(e,t,s,`#f2ffd8`):``)+(u?a(e,t,s,`#6d9448`):``),css:s.drift(`${e}-drift`,46,34,14,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});})(),(()=>{let e=`verdant-bamboo`,c=t=>`${e}-${t}`;Z.push({id:e,name:`竹林 · 林间斑驳`,swatch:`#6f9a4e`,pageBg:`#1d2a1a`,vars:{"--bd-bg":`#dcebca`,"--bd-line":`#57793f`,"--bd-line2":`#a8c489`,"--bd-star":`#3d5c2c`,"--bd-frame":`#6f9a4e`,"--st-black":`#1e3319`,"--st-white":`#eef6de`,"--ui-accent":`#4f7a38`,"--ui-bg":`#eef5e2`,"--ui-ink":`#22331a`,"--ui-muted":`#657a55`,"--ui-line":`#c4d6ac`,"--bd-radius":`12px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".2" y2="1">
          <stop offset="0" stop-color="#e9f3da"/><stop offset=".5" stop-color="#d6e7c0"/>
          <stop offset="1" stop-color="#c2d8a8"/>
        </linearGradient>
        <pattern id="${c(`culm`)}" width="46" height="620" patternUnits="userSpaceOnUse">
          <rect x="6" y="0" width="19" height="620" fill="#9cbc72" opacity=".2"/>
          <rect x="6" y="0" width="5" height="620" fill="#8aae60" opacity=".18"/>
          <path d="M6 0V620M25 0V620" stroke="#7d9e56" stroke-width="1.1" opacity=".22"/>
          <path d="M6 96H25M6 214H25M6 332H25M6 450H25M6 568H25" stroke="#7d9e56" stroke-width="2.4" opacity=".26"/>
          <path d="M25 120C36 112 42 104 44 92M25 300C37 292 44 282 46 268" fill="none" stroke="#7ba152" stroke-width="1.6" opacity=".2"/>
          <path d="M6 400C-6 392 -12 384 -14 370" fill="none" stroke="#83a85a" stroke-width="1.6" opacity=".18"/>
        </pattern>
        <pattern id="${c(`leaf`)}" width="88" height="88" patternUnits="userSpaceOnUse">
          <g transform="translate(4,4) scale(1.9)">${t(`#74a04b`,`#8db263`,1.5,.8,.3)}</g>
          <g transform="translate(-36,46) scale(1.9)">${t(`#7ea653`,`#95b968`,1.3,.75,.24)}</g>
        </pattern>
        <radialGradient id="${c(`shaft`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fffaDC" stop-opacity=".68"/>
          <stop offset=".55" stop-color="#fff8d0" stop-opacity=".24"/>
          <stop offset="1" stop-color="#fff8d0" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fffce0" stop-opacity=".55"/><stop offset="1" stop-color="#fffce0" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#435e30"/><stop offset=".3" stop-color="#2c4a23"/>
          <stop offset=".7" stop-color="#1a2e16"/><stop offset="1" stop-color="#101f0d"/>
        </radialGradient>
        <radialGradient id="${c(`blIn`)}" cx="30%" cy="26%" r="64%">
          <stop offset="0" stop-color="#6f5227"/><stop offset="1" stop-color="#31421f" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#fdfff6"/><stop offset=".44" stop-color="#ecf5da"/>
          <stop offset=".78" stop-color="#cfe3b2"/><stop offset="1" stop-color="#a9c487"/>
        </radialGradient>
        <linearGradient id="${c(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#dcebc2" stop-opacity="0"/><stop offset="1" stop-color="#9bbc74" stop-opacity=".5"/>
        </linearGradient>`,boardFill:`url(#${c(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${c(`culm`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${c(`leaf`)})"/>
        <rect class="gd-sun-a" x="-60" y="-40" width="420" height="380" fill="url(#${c(`shaft`)})" pointer-events="none"/>
        <rect class="gd-sun-b" x="300" y="250" width="380" height="420" fill="url(#${c(`shaft`)})" opacity=".8" pointer-events="none"/>
        <rect class="gd-sun" x="-150" y="-170" width="880" height="880" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#57793f`,lineW:1.25,lineOpacity:.52,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#3d5c2c" stroke-width="2.6" opacity=".5"/>`,starFill:`#3d5c2c`,starR:3.6,stone:({x:e,y:t,r:s,player:l,isLast:u,isWin:d})=>(d?o(e,t,s,`#ffe9a0`,.3):``)+(l===1?n(e,t,s,{bg:c(`bl`),seed:c(`blIn`),hl:`#84603a`,edge:`#0c1a0a`}):r(e,t,s,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.8,rim:`#83a35e`,edge:`#8fa96d`}))+(u?i(e,t,s,`#eaffc8`):``)+(u?a(e,t,s,`#5f8a3f`):``),css:s.drift2(`${e}-d`,11,15)+s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`)+s.drift(`${e}-drift`,34,26,17)});})(),(()=>{let e=`verdant-moss`,a=t=>`${e}-${t}`;Z.push({id:e,name:`苔藓 · 雨后湿润`,swatch:`#3f5c2c`,pageBg:`#1b2618`,vars:{"--bd-bg":`#b6cd9d`,"--bd-line":`#3f5c2c`,"--bd-line2":`#8aa870`,"--bd-star":`#2c4420`,"--bd-frame":`#4e7038`,"--st-black":`#182c12`,"--st-white":`#e6f0d4`,"--ui-accent":`#46662f`,"--ui-bg":`#e9f1dd`,"--ui-ink":`#1f2e17`,"--ui-muted":`#5f7350`,"--ui-line":`#b8caa2`,"--bd-radius":`18px`},defs:`
        <radialGradient id="${a(`bg`)}" cx="30%" cy="22%" r="78%">
          <stop offset="0" stop-color="#cfe2b5"/><stop offset=".5" stop-color="#b3ca98"/>
          <stop offset="1" stop-color="#93ad78"/>
        </radialGradient>
        <pattern id="${a(`moss`)}" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="2.3" fill="#5d7f42" opacity=".22"/>
          <circle cx="11" cy="9" r="1.7" fill="#456630" opacity=".2"/>
          <circle cx="15" cy="15" r="2.6" fill="#6d9150" opacity=".18"/>
          <circle cx="7" cy="15" r="1.3" fill="#3a5a28" opacity=".2"/>
          <circle cx="16" cy="3" r="1.2" fill="#7ba25c" opacity=".22"/>
        </pattern>
        <pattern id="${a(`vein`)}" width="72" height="72" patternUnits="userSpaceOnUse">
          <g transform="translate(2,2) scale(1.7)">${t(`#67874a`,`#7d9e5e`,1.5,.85,.3)}</g>
          <g transform="translate(-32,40) scale(1.7)">${t(`#6f8f50`,`#86a665`,1.3,.8,.26)}</g>
        </pattern>
        <pattern id="${a(`rain`)}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <path d="M6 -20V60" stroke="#eef7e2" stroke-width="1.1" opacity=".16"/>
          <path d="M22 -20V60" stroke="#eef7e2" stroke-width=".7" opacity=".11"/>
          <path d="M34 -20V60" stroke="#fff" stroke-width=".9" opacity=".13"/>
        </pattern>
        <radialGradient id="${a(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#f6ffe6" stop-opacity=".5"/><stop offset="1" stop-color="#f6ffe6" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#3a5530"/><stop offset=".3" stop-color="#26401f"/>
          <stop offset=".7" stop-color="#152511"/><stop offset="1" stop-color="#0d1a0b"/>
        </radialGradient>
        <radialGradient id="${a(`blIn`)}" cx="30%" cy="26%" r="62%">
          <stop offset="0" stop-color="#684a28"/><stop offset="1" stop-color="#2a3a19" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#fbfff4"/><stop offset=".44" stop-color="#e3efd0"/>
          <stop offset=".78" stop-color="#c2d8a4"/><stop offset="1" stop-color="#9bb87c"/>
        </radialGradient>
        <linearGradient id="${a(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d3e5b8" stop-opacity="0"/><stop offset="1" stop-color="#8dae68" stop-opacity=".52"/>
        </linearGradient>`,boardFill:`url(#${a(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${a(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${a(`moss`)})"/>
        <rect class="gd-flow" x="-60" y="0" width="800" height="620" fill="url(#${a(`rain`)})" pointer-events="none"/>
        <rect class="gd-sun" x="-120" y="-130" width="640" height="640" fill="url(#${a(`sun`)})" pointer-events="none"/>`,lineStroke:`#3f5c2c`,lineW:1.15,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#2c4420" stroke-width="2" opacity=".45"/>`,starFill:`#2c4420`,starR:3.5,stone:({x:e,y:t,r:s,player:c,isLast:l,isWin:u})=>(u?o(e,t,s,`#ffe9a0`,.3):``)+(c===1?n(e,t,s,{bg:a(`bl`),seed:a(`blIn`),hl:`#7d5a30`,edge:`#0a1708`}):r(e,t,s,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.82,rim:`#79975a`,edge:`#8aa568`}))+(l?i(e,t,s,`#e4ffc4`):``),css:s.flow(`${e}-flow`,9,40)+s.pulse(`${e}-pulse`)+s.drift(`${e}-drift`,30,22,13)});})(),(()=>{let e=`verdant-ivy`,a=t=>`${e}-${t}`;Z.push({id:e,name:`藤蔓 · 逆光边缘`,swatch:`#4a6b34`,pageBg:`#111a0f`,vars:{"--bd-bg":`#8fae72`,"--bd-line":`#2e4a24`,"--bd-line2":`#a8c489`,"--bd-star":`#22381a`,"--bd-frame":`#b9d69c`,"--st-black":`#122110`,"--st-white":`#f2f8e6`,"--ui-accent":`#5d8a42`,"--ui-bg":`#eaf2de`,"--ui-ink":`#1c2a15`,"--ui-muted":`#5b6f4c`,"--ui-line":`#b4c69e`,"--bd-radius":`14px`},defs:`
        <linearGradient id="${a(`bg`)}" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#a3c084"/><stop offset=".5" stop-color="#8aa96c"/>
          <stop offset="1" stop-color="#6f8f56"/>
        </linearGradient>
        <pattern id="${a(`ivy`)}" width="78" height="78" patternUnits="userSpaceOnUse">
          <path d="M-6 34C16 18 38 50 84 30" fill="none" stroke="#5c7b42" stroke-width="2.2" opacity=".28"/>
          <path d="M14 88C32 62 52 66 70 40" fill="none" stroke="#54703c" stroke-width="1.7" opacity=".24"/>
          <g transform="translate(20,16) rotate(-24) scale(1.15)">${t(`#5f7f44`,`#7a9a5c`,1.7,.9,.36)}</g>
          <g transform="translate(58,52) rotate(140) scale(1.05)">${t(`#68884c`,`#84a464`,1.6,.85,.32)}</g>
          <g transform="translate(-6,60) rotate(58) scale(.95)">${t(`#587641`,`#75955a`,1.6,.85,.28)}</g>
        </pattern>
        <pattern id="${a(`rim`)}" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M-8 24C12 8 34 40 68 18" fill="none" stroke="#fffbe0" stroke-width="1.6" opacity=".3"/>
          <path d="M-8 52C10 38 30 66 68 46" fill="none" stroke="#fff8d4" stroke-width="1.1" opacity=".2"/>
        </pattern>
        <radialGradient id="${a(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fff4c8" stop-opacity=".66"/>
          <stop offset=".55" stop-color="#ffeeb4" stop-opacity=".2"/>
          <stop offset="1" stop-color="#ffeeb4" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#31502a"/><stop offset=".3" stop-color="#1e3618"/>
          <stop offset=".7" stop-color="#0f1e0c"/><stop offset="1" stop-color="#08130a"/>
        </radialGradient>
        <radialGradient id="${a(`blIn`)}" cx="30%" cy="26%" r="60%">
          <stop offset="0" stop-color="#5e4423"/><stop offset="1" stop-color="#233414" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#eef6de"/>
          <stop offset=".78" stop-color="#cfe3ae"/><stop offset="1" stop-color="#a2bf7c"/>
        </radialGradient>
        <linearGradient id="${a(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d8e9bb" stop-opacity="0"/><stop offset="1" stop-color="#8fb068" stop-opacity=".5"/>
        </linearGradient>`,boardFill:`url(#${a(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${a(`ivy`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${a(`rim`)})" opacity=".85"/>
        <rect x="-140" y="-150" width="640" height="640" rx="14" fill="url(#${a(`sun`)})" pointer-events="none"/>
        <rect x="1.5" y="1.5" width="617" height="617" rx="13" fill="none" stroke="#e6f7cc" stroke-width="2" opacity=".22"/>`,lineStroke:`#2e4a24`,lineW:1.2,lineOpacity:.58,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#24401c" stroke-width="2.4" opacity=".5"/>`,starFill:`#22381a`,starR:3.5,stone:({x:e,y:t,r:s,player:c,isLast:l,isWin:u})=>(u?o(e,t,s,`#ffe9a0`,.3):``)+(c===1?n(e,t,s,{bg:a(`bl`),seed:a(`blIn`),hl:`#7a5830`,edge:`#060f06`}):r(e,t,s,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.8,rim:`#7d9c5e`,edge:`#8ba968`}))+(l?i(e,t,s,`#fff2c4`):``),css:s.pulse(`${e}-pulse`)});})(),(()=>{let e=`verdant-lotus`,a=t=>`${e}-${t}`;Z.push({id:e,name:`荷叶 · 正午水面`,swatch:`#5d8f56`,pageBg:`#22301f`,vars:{"--bd-bg":`#e4f2e2`,"--bd-line":`#4d7a51`,"--bd-line2":`#a9cfae`,"--bd-star":`#35663d`,"--bd-frame":`#8fbf95`,"--st-black":`#22402a`,"--st-white":`#f3fbf2`,"--ui-accent":`#3f7a4a`,"--ui-bg":`#f0f8f0`,"--ui-ink":`#1d3322`,"--ui-muted":`#5c7a62`,"--ui-line":`#c6dcc8`,"--bd-radius":`20px`},defs:`
        <radialGradient id="${a(`bg`)}" cx="34%" cy="26%" r="82%">
          <stop offset="0" stop-color="#f2fbf1"/><stop offset=".5" stop-color="#dcefdd"/>
          <stop offset="1" stop-color="#bcdcc0"/>
        </radialGradient>
        <pattern id="${a(`pad`)}" width="112" height="112" patternUnits="userSpaceOnUse">
          <circle cx="56" cy="56" r="50" fill="none" stroke="#7fae83" stroke-width="1" opacity=".3"/>
          <circle cx="56" cy="56" r="44" fill="#a9cfae" opacity=".13"/>
          <path d="M56 6V106M6 56H106M20 20L92 92M92 20L20 92" stroke="#87b78c" stroke-width=".55" opacity=".22"/>
          <circle cx="56" cy="56" r="5" fill="#6fa074" opacity=".22"/>
        </pattern>
        <pattern id="${a(`vein`)}" width="66" height="66" patternUnits="userSpaceOnUse">
          <g transform="translate(3,3) scale(1.6)">${t(`#6b9c6e`,`#84b587`,1.5,.85,.3)}</g>
          <g transform="translate(-28,36) scale(1.6)">${t(`#74a577`,`#8dbd91`,1.3,.8,.25)}</g>
        </pattern>
        <pattern id="${a(`ripple`)}" width="120" height="120" patternUnits="userSpaceOnUse">
          <ellipse cx="30" cy="30" rx="26" ry="12" fill="none" stroke="#fff" stroke-width="1.3" opacity=".3"/>
          <ellipse cx="30" cy="30" rx="15" ry="7" fill="none" stroke="#fff" stroke-width=".9" opacity=".24"/>
          <ellipse cx="90" cy="84" rx="24" ry="11" fill="none" stroke="#fff" stroke-width="1.1" opacity=".26"/>
          <ellipse cx="90" cy="84" rx="11" ry="5" fill="none" stroke="#fff" stroke-width=".8" opacity=".2"/>
        </pattern>
        <radialGradient id="${a(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".62"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#3f6040"/><stop offset=".3" stop-color="#28482d"/>
          <stop offset=".7" stop-color="#17301c"/><stop offset="1" stop-color="#0f2013"/>
        </radialGradient>
        <radialGradient id="${a(`blIn`)}" cx="30%" cy="26%" r="62%">
          <stop offset="0" stop-color="#6a5028"/><stop offset="1" stop-color="#2b3f21" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#eef8ee"/>
          <stop offset=".78" stop-color="#cde5cf"/><stop offset="1" stop-color="#a6c9ab"/>
        </radialGradient>
        <linearGradient id="${a(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#dbeddd" stop-opacity="0"/><stop offset="1" stop-color="#8fbd97" stop-opacity=".5"/>
        </linearGradient>`,boardFill:`url(#${a(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${a(`pad`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${a(`vein`)})" opacity=".9"/>
        <rect class="gd-flow" x="-60" y="0" width="760" height="620" fill="url(#${a(`ripple`)})" pointer-events="none"/>
        <rect class="gd-sun" x="-130" y="-140" width="660" height="660" fill="url(#${a(`sun`)})" pointer-events="none"/>`,lineStroke:`#4d7a51`,lineW:1.05,lineOpacity:.46,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#35663d" stroke-width="2" opacity=".4"/>`,starFill:`#35663d`,starR:3.4,stone:({x:e,y:t,r:s,player:c,isLast:l,isWin:u})=>(u?o(e,t,s,`#ffe9a0`,.3):``)+(c===1?n(e,t,s,{bg:a(`bl`),seed:a(`blIn`),hl:`#87653a`,edge:`#0b1a0e`}):r(e,t,s,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.82,rim:`#7fa87e`,edge:`#8fb896`}))+(l?i(e,t,s,`#e8ffea`):``),css:s.flow(`${e}-flow`,13,60)+s.drift(`${e}-drift`,38,30,16)+s.pulse(`${e}-pulse`)});})(),(()=>{let e=`verdant-pine`,a=t=>`${e}-${t}`;Z.push({id:e,name:`松针 · 阴天柔光`,swatch:`#37552f`,pageBg:`#0f1a10`,vars:{"--bd-bg":`#54704a`,"--bd-line":`#c3d6ae`,"--bd-line2":`#7d9a6c`,"--bd-star":`#e0ecd2`,"--bd-frame":`#89a67a`,"--st-black":`#16281a`,"--st-white":`#f4f8ee`,"--ui-accent":`#456b45`,"--ui-bg":`#e8efe0`,"--ui-ink":`#1b2a1d`,"--ui-muted":`#5f7562`,"--ui-line":`#adc0a4`,"--bd-radius":`10px`},defs:`
        <linearGradient id="${a(`bg`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#5d7b52"/><stop offset=".5" stop-color="#4e6a45"/>
          <stop offset="1" stop-color="#3c5636"/>
        </linearGradient>
        <pattern id="${a(`needle`)}" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M0 32H64" stroke="#2f4a2a" stroke-width="1.4" opacity=".3"/>
          <path d="M4 32L24 8M12 32L30 10M20 32L36 12M28 32L42 14M36 32L46 16M44 32L50 18M52 32L54 20"
                stroke="#819c6f" stroke-width="1.1" opacity=".42" stroke-linecap="round"/>
          <path d="M10 32L26 50M18 32L32 52M26 32L38 54M34 32L44 56M42 32L48 58M50 32L52 60"
                stroke="#6d8a5f" stroke-width="1" opacity=".34" stroke-linecap="round"/>
          <circle cx="20" cy="16" r="1.5" fill="#9ab387" opacity=".4"/>
          <circle cx="46" cy="46" r="1.3" fill="#89a477" opacity=".36"/>
        </pattern>
        <pattern id="${a(`vein`)}" width="86" height="86" patternUnits="userSpaceOnUse">
          <g transform="translate(4,4) scale(2)">${t(`#3d5c37`,`#4e7046`,1.6,.9,.34)}</g>
          <g transform="translate(-40,44) scale(2)">${t(`#456440`,`#577a4e`,1.4,.85,.28)}</g>
        </pattern>
        <radialGradient id="${a(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#eef6e4" stop-opacity=".34"/><stop offset="1" stop-color="#eef6e4" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#2c4a32"/><stop offset=".3" stop-color="#1a3020"/>
          <stop offset=".7" stop-color="#0d1c11"/><stop offset="1" stop-color="#07110a"/>
        </radialGradient>
        <radialGradient id="${a(`blIn`)}" cx="30%" cy="26%" r="60%">
          <stop offset="0" stop-color="#57421f"/><stop offset="1" stop-color="#20301a" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#f1f6ea"/>
          <stop offset=".78" stop-color="#d6e2c8"/><stop offset="1" stop-color="#adbe9d"/>
        </radialGradient>
        <linearGradient id="${a(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#dbe6cb" stop-opacity="0"/><stop offset="1" stop-color="#93a883" stop-opacity=".45"/>
        </linearGradient>`,boardFill:`url(#${a(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${a(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${a(`needle`)})" opacity=".85"/>
        <rect class="${a(`sunspot`)}" x="-120" y="-130" width="640" height="640" rx="10" fill="url(#${a(`sun`)})" pointer-events="none"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="none" stroke="#22381f" stroke-width="6" opacity=".34"/>`,lineStroke:`#c3d6ae`,lineW:1.15,lineOpacity:.62,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#e2eed4" stroke-width="1.8" opacity=".3"/>`,starFill:`#e0ecd2`,starR:3.6,starOpacity:.85,stone:({x:e,y:t,r:s,player:c,isLast:l,isWin:u})=>(u?o(e,t,s,`#ffe9a0`,.3):``)+(c===1?n(e,t,s,{bg:a(`bl`),seed:a(`blIn`),hl:`#7a5c32`,edge:`#050e07`}):r(e,t,s,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.7,rim:`#849e72`,edge:`#93a686`}))+(l?i(e,t,s,`#f2ffe0`):``),css:``,boardMotions:[{id:`bmo-verdant-pine`,name:`阴天光斑缓移`,desc:`一层柔光在松针上缓慢游走，像云影过林`,css:()=>`
  @keyframes ${e}-drift{
    0%  {transform:translate(0,0) scale(1)}
    50% {transform:translate(34px,26px) scale(1.05)}
    100%{transform:translate(0,0) scale(1)}
  }
  #board .${a(`sunspot`)}{animation:${e}-drift 22s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${c(`#board .${a(`sunspot`)}`)}
`}],stoneMotions:[{id:`smo-verdant-pine`,name:`当前手柔光脉冲`,desc:`最后一手底下那团光一明一暗（常驻）`,css:()=>s.pulse(`${e}-pulse`)+`
  ${c(`#board #stones circle.gd-pulse`)}`}]});})(),(()=>{let e=`verdant-wheat`,c=t=>`${e}-${t}`;Z.push({id:e,name:`麦田 · 黄昏侧光`,swatch:`#a8b95c`,pageBg:`#2b2a1a`,vars:{"--bd-bg":`#f6f2d8`,"--bd-line":`#77803c`,"--bd-line2":`#c8cd94`,"--bd-star":`#5c6528`,"--bd-frame":`#c2c47a`,"--st-black":`#33401d`,"--st-white":`#fdfbe8`,"--ui-accent":`#7d8a36`,"--ui-bg":`#faf7e2`,"--ui-ink":`#2f3318`,"--ui-muted":`#79794f`,"--ui-line":`#dedcb4`,"--bd-radius":`14px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#fdfbe4"/><stop offset=".45" stop-color="#f2f0cf"/>
          <stop offset="1" stop-color="#dfe2b0"/>
        </linearGradient>
        <pattern id="${c(`ear`)}" width="46" height="96" patternUnits="userSpaceOnUse">
          <path d="M10 96C8 66 12 40 20 12" fill="none" stroke="#7e8a3a" stroke-width="2" opacity=".3"/>
          <path d="M20 12C16 20 14 28 14 36M20 12C25 20 27 28 26 36M17 26C13 34 12 40 13 46M23 26C28 32 30 38 29 44"
                fill="none" stroke="#98a44e" stroke-width="1.2" opacity=".34"/>
          <path d="M20 12L14 8M20 12L26 8M14 22L7 20M26 22L33 20" stroke="#b4bd6c" stroke-width=".8" opacity=".34"/>
          <path d="M32 96C34 74 32 54 26 38" fill="none" stroke="#8b9646" stroke-width="1.3" opacity=".22"/>
          <path d="M4 96C2 80 4 66 10 52" fill="none" stroke="#a6b05f" stroke-width="1" opacity=".2"/>
        </pattern>
        <pattern id="${c(`vein`)}" width="78" height="78" patternUnits="userSpaceOnUse">
          <g transform="translate(2,2) scale(1.7)">${t(`#8f9a4e`,`#a7b168`,1.4,.8,.24)}</g>
          <g transform="translate(-34,40) scale(1.7)">${t(`#99a456`,`#b0ba72`,1.2,.75,.19)}</g>
        </pattern>
        <radialGradient id="${c(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fff2c0" stop-opacity=".66"/>
          <stop offset=".5" stop-color="#ffe9a4" stop-opacity=".22"/>
          <stop offset="1" stop-color="#ffe9a4" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#54622f"/><stop offset=".3" stop-color="#3b4a22"/>
          <stop offset=".7" stop-color="#26341a"/><stop offset="1" stop-color="#1a2512"/>
        </radialGradient>
        <radialGradient id="${c(`blIn`)}" cx="30%" cy="26%" r="62%">
          <stop offset="0" stop-color="#84622d"/><stop offset="1" stop-color="#3b4520" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#fdfcec"/>
          <stop offset=".78" stop-color="#eae7c0"/><stop offset="1" stop-color="#c9cb95"/>
        </radialGradient>
        <linearGradient id="${c(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#eeebc6" stop-opacity="0"/><stop offset="1" stop-color="#b7ba7c" stop-opacity=".45"/>
        </linearGradient>`,boardFill:`url(#${c(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${c(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${c(`ear`)})" opacity=".95"/>
        <rect class="gd-sun" x="150" y="-160" width="620" height="620" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#77803c`,lineW:1.1,lineOpacity:.48,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#5c6528" stroke-width="2.1" opacity=".42"/>`,starFill:`#5c6528`,starR:3.4,stone:({x:e,y:t,r:s,player:l,isLast:u,isWin:d})=>(d?o(e,t,s,`#ffe9a0`,.34):``)+(l===1?n(e,t,s,{bg:c(`bl`),seed:c(`blIn`),hl:`#9a7430`,edge:`#141c0d`}):r(e,t,s,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.78,rim:`#7d8547`,edge:`#a2a566`}))+(u?i(e,t,s,`#fff6cc`):``)+(u?a(e,t,s,`#94a04c`):``),css:s.drift(`${e}-drift`,-42,24,12,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});})(),(()=>{let e=`verdant-clover`,c=t=>`${e}-${t}`;Z.push({id:e,name:`三叶草 · 斑驳树荫`,swatch:`#5f9445`,pageBg:`#1e2a1a`,vars:{"--bd-bg":`#e6f2d8`,"--bd-line":`#5b8046`,"--bd-line2":`#b6ce9e`,"--bd-star":`#3f6132`,"--bd-frame":`#8fb173`,"--st-black":`#26401f`,"--st-white":`#f6fbe9`,"--ui-accent":`#54853e`,"--ui-bg":`#f2f8e8`,"--ui-ink":`#22331a`,"--ui-muted":`#657a55`,"--ui-line":`#cadcba`,"--bd-radius":`16px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#f2f9e6"/><stop offset=".5" stop-color="#e2efd0"/>
          <stop offset="1" stop-color="#cadfb4"/>
        </linearGradient>
        <pattern id="${c(`clover`)}" width="96" height="96" patternUnits="userSpaceOnUse">
          <!-- 三叶草：三片心形小叶，用真实叶脉收边，避免变成「儿童风车」 -->
          ${[0,120,240].map((e,t)=>`<g transform="translate(46,44) rotate(${e}) scale(.86)">
               <path d="M0 0C-13 -3 -17 -13 -12 -21C-7 -29 3 -25 4 -14C5 -3 4 -1 0 0Z"
                     fill="${[`#86b164`,`#7aa858`,`#93bc70`][t]}" opacity=".26"/>
               <path d="M0 0C-8 -6 -12 -14 -12 -21" fill="none" stroke="#5f8a3f" stroke-width=".9" opacity=".3"/>
               <path d="M-3 -12L-10 -14M-4 -18L-10 -21" fill="none" stroke="#5f8a3f" stroke-width=".7" opacity=".26"/>
             </g>`).join(``)}
          <path d="M46 44V88" stroke="#6d9448" stroke-width="1.5" opacity=".28"/>
          <circle cx="46" cy="44" r="2.4" fill="#5f8a3f" opacity=".3"/>
          <g transform="translate(4,84) scale(.6)"><path d="M0 0C-13 -3 -17 -13 -12 -21C-7 -29 3 -25 4 -14C5 -3 4 -1 0 0Z" fill="#8bb469" opacity=".18" transform="rotate(-34)"/></g>
        </pattern>
        <pattern id="${c(`vein`)}" width="70" height="70" patternUnits="userSpaceOnUse">
          <g transform="translate(2,2) scale(1.65)">${t(`#6d9448`,`#86ac62`,1.5,.85,.3)}</g>
          <g transform="translate(-30,36) scale(1.65)">${t(`#77a052`,`#8fb76c`,1.3,.8,.25)}</g>
        </pattern>
        <radialGradient id="${c(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#fbfff0" stop-opacity=".6"/><stop offset="1" stop-color="#fbfff0" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#4a6436"/><stop offset=".3" stop-color="#33512a"/>
          <stop offset=".7" stop-color="#1f3819"/><stop offset="1" stop-color="#14250f"/>
        </radialGradient>
        <radialGradient id="${c(`blIn`)}" cx="30%" cy="26%" r="62%">
          <stop offset="0" stop-color="#6f4f26"/><stop offset="1" stop-color="#2b3d1c" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#f2f9e6"/>
          <stop offset=".78" stop-color="#d8eac0"/><stop offset="1" stop-color="#b0cc92"/>
        </radialGradient>
        <linearGradient id="${c(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e0f0ca" stop-opacity="0"/><stop offset="1" stop-color="#9cc079" stop-opacity=".5"/>
        </linearGradient>`,boardFill:`url(#${c(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${c(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${c(`clover`)})"/>
        <rect class="gd-sun" x="-140" y="-150" width="680" height="680" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#5b8046`,lineW:1.1,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#3f6132" stroke-width="2.2" opacity=".45"/>`,starFill:`#3f6132`,starR:3.4,stone:({x:e,y:t,r:s,player:l,isLast:u,isWin:d})=>(d?o(e,t,s,`#ffe9a0`,.3):``)+(l===1?n(e,t,s,{bg:c(`bl`),seed:c(`blIn`),hl:`#876038`,edge:`#101d0c`}):r(e,t,s,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.82,rim:`#6b8f4d`,edge:`#93b074`}))+(u?i(e,t,s,`#f4ffdc`):``)+(u?a(e,t,s,`#6d9448`):``),css:s.drift(`${e}-drift`,52,-30,13,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});})(),(()=>{let e=`verdant-lichen`,a=t=>`${e}-${t}`;Z.push({id:e,name:`地衣 · 林下幽光`,swatch:`#2c4a34`,pageBg:`#0b120d`,vars:{"--bd-bg":`#3a5540`,"--bd-line":`#b8d4b4`,"--bd-line2":`#5e7d63`,"--bd-star":`#d6ecce`,"--bd-frame":`#6b8f6e`,"--st-black":`#0d1c13`,"--st-white":`#f2f8ee`,"--ui-accent":`#3e6a4a`,"--ui-bg":`#e7efe4`,"--ui-ink":`#182219`,"--ui-muted":`#5c6f5e`,"--ui-line":`#a8bca6`,"--bd-radius":`8px`},defs:`
        <radialGradient id="${a(`bg`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#48624c"/><stop offset=".5" stop-color="#3a5540"/>
          <stop offset="1" stop-color="#2a4030"/>
        </radialGradient>
        <pattern id="${a(`etch`)}" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M3 5H27M3 11H27M3 17H27M3 23H27M3 29H27" stroke="#22381f" stroke-width="1.2" opacity=".19"/>
          <path d="M6 3V29M12 3V29M18 3V29M24 3V29" stroke="#22381f" stroke-width=".75" opacity=".11"/>
          <circle cx="8" cy="8" r="2.2" fill="#1a2c18" opacity=".23"/>
          <circle cx="23" cy="20" r="2.8" fill="#1a2c18" opacity=".19"/>
          <circle cx="14" cy="26" r="1.5" fill="#16240f" opacity=".23"/>
        </pattern>
        <pattern id="${a(`haz`)}" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M24 4V44M4 24H44M10 10L38 38M38 10L10 38" stroke="#bfe0b0" stroke-width=".8" opacity=".3"/>
          <circle cx="24" cy="24" r="4" fill="#cdeec0" opacity=".2"/>
          <circle cx="24" cy="24" r="10" fill="none" stroke="#cdeec0" stroke-width=".6" opacity=".16"/>
        </pattern>
        <pattern id="${a(`vein`)}" width="92" height="92" patternUnits="userSpaceOnUse">
          <g transform="translate(4,4) scale(2.1)">${t(`#1e3220`,`#2a4229`,1.8,1,.42)}</g>
          <g transform="translate(-42,46) scale(2.1)">${t(`#243a26`,`#314b2e`,1.6,.95,.34)}</g>
        </pattern>
        <radialGradient id="${a(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#d8f2c4" stop-opacity=".46"/>
          <stop offset=".5" stop-color="#c2e6ac" stop-opacity=".16"/>
          <stop offset="1" stop-color="#c2e6ac" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#2a4632"/><stop offset=".3" stop-color="#152a1c"/>
          <stop offset=".7" stop-color="#0a1710"/><stop offset="1" stop-color="#050d09"/>
        </radialGradient>
        <radialGradient id="${a(`blIn`)}" cx="30%" cy="26%" r="58%">
          <stop offset="0" stop-color="#5c4620"/><stop offset="1" stop-color="#1a2a18" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${a(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".44" stop-color="#eef6ea"/>
          <stop offset=".78" stop-color="#cdddc8"/><stop offset="1" stop-color="#a0b89e"/>
        </radialGradient>
        <linearGradient id="${a(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d8e8d2" stop-opacity="0"/><stop offset="1" stop-color="#87a486" stop-opacity=".45"/>
        </linearGradient>`,boardFill:`url(#${a(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="8" fill="url(#${a(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="8" fill="url(#${a(`etch`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="8" fill="url(#${a(`haz`)})" opacity=".5"/>
        <rect class="gd-sun" x="-130" y="-140" width="660" height="660" fill="url(#${a(`sun`)})" pointer-events="none"/>
        <rect x="0" y="0" width="620" height="620" rx="8" fill="none" stroke="#0a140c" stroke-width="7" opacity=".4"/>`,lineStroke:`#b8d4b4`,lineW:1.1,lineOpacity:.55,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#d8eecd" stroke-width="1.7" opacity=".3"/>`,starFill:`#d6ecce`,starR:3.5,starOpacity:.8,stone:({x:e,y:t,r:s,player:c,isLast:l,isWin:u})=>(u?o(e,t,s,`#ffe9a0`,.34):``)+(c===1?n(e,t,s,{bg:a(`bl`),seed:a(`blIn`),hl:`#6f5426`,edge:`#030a06`}):r(e,t,s,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.7,rim:`#7d9679`,edge:`#8ba389`}))+(l?i(e,t,s,`#e2ffd4`):``),css:s.drift(`${e}-drift`,34,26,19)+s.pulse(`${e}-pulse`)});})(),(()=>{let a=`verdant-sprout`,c=e=>`${a}-${e}`;Z.push({id:a,name:`嫩芽 · 温室漫射`,swatch:`#8fc46a`,pageBg:`#2c3a28`,vars:{"--bd-bg":`#f7fcf1`,"--bd-line":`#7ea662`,"--bd-line2":`#cfe4bc`,"--bd-star":`#5f8a44`,"--bd-frame":`#a9cd8c`,"--st-black":`#2c4a24`,"--st-white":`#fefff9`,"--ui-accent":`#6aa348`,"--ui-bg":`#f9fdf4`,"--ui-ink":`#2a3823`,"--ui-muted":`#71866a`,"--ui-line":`#d8e6cc`,"--bd-radius":`20px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#fdfff8"/><stop offset=".5" stop-color="#f5fbea"/>
          <stop offset="1" stop-color="#e6f2d6"/>
        </linearGradient>
        <pattern id="${c(`sprout`)}" width="112" height="112" patternUnits="userSpaceOnUse">
          <path d="M56 100V56" stroke="#8db76a" stroke-width="2" opacity=".3"/>
          <path d="M56 56C50 40 36 32 20 34" fill="none" stroke="#93bd70" stroke-width="1.6" opacity=".26"/>
          <path d="M56 56C62 40 76 32 92 34" fill="none" stroke="#9cc479" stroke-width="1.6" opacity=".26"/>
          <g transform="translate(20,28) scale(1.05)"><path d="${e}" fill="#9fca78" opacity=".26"/></g>
          <g transform="translate(74,28) scale(1.05)"><path d="${e}" fill="#95c26e" opacity=".24" transform="translate(40,0) scale(-1,1)"/></g>
          <path d="M56 56C54 76 48 90 40 100M56 56C60 76 66 88 74 98" fill="none" stroke="#8ab866" stroke-width="1" opacity=".2"/>
        </pattern>
        <pattern id="${c(`vein`)}" width="46" height="46" patternUnits="userSpaceOnUse">
          <g transform="translate(1,1) scale(1.15)">${t(`#6f9c4c`,`#87b262`,1.6,.95,.52)}</g>
          <g transform="translate(-19,24) scale(1.15)">${t(`#7ba757`,`#93bd6e`,1.4,.9,.44)}</g>
        </pattern>
        <radialGradient id="${c(`sun`)}" cx="32%" cy="26%" r="72%" gradientUnits="objectBoundingBox">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".7"/>
          <stop offset=".5" stop-color="#f6ffe8" stop-opacity=".26"/>
          <stop offset="1" stop-color="#f6ffe8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`bl`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#4e6c3c"/><stop offset=".3" stop-color="#38542c"/>
          <stop offset=".7" stop-color="#243c1d"/><stop offset="1" stop-color="#182a13"/>
        </radialGradient>
        <radialGradient id="${c(`blIn`)}" cx="30%" cy="26%" r="62%">
          <stop offset="0" stop-color="#7a5c30"/><stop offset="1" stop-color="#33461f" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${c(`wh`)}" cx="33%" cy="27%" r="76%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#fbfff4"/>
          <stop offset=".82" stop-color="#e2f0d0"/><stop offset="1" stop-color="#c2dcaa"/>
        </radialGradient>
        <linearGradient id="${c(`whIn`)}" x1=".1" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#eaf6dc" stop-opacity="0"/><stop offset="1" stop-color="#a4c985" stop-opacity=".42"/>
        </linearGradient>`,boardFill:`url(#${c(`bg`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${c(`vein`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${c(`sprout`)})" opacity=".95"/>
        <rect x="-140" y="-150" width="680" height="680" rx="20" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#7ea662`,lineW:1,lineOpacity:.42,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#5f8a44" stroke-width="1.9" opacity=".38"/>`,starFill:`#5f8a44`,starR:3.3,stone:({x:e,y:t,r:a,player:s,isLast:l,isWin:u})=>(u?o(e,t,a,`#ffe9a0`,.3):``)+(s===1?n(e,t,a,{bg:c(`bl`),seed:c(`blIn`),hl:`#8d6a36`,edge:`#132310`}):r(e,t,a,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.8,rim:`#7a9f57`,edge:`#a3c489`}))+(l?i(e,t,a,`#f6ffea`):``),css:s.pulse(`${a}-pulse`)});})();})(),_t=[],(()=>{let e=`walnut`,t=t=>`${e}-${t}`;_t.push({id:e,name:`胡桃木棋墩 · 温润实木`,swatch:`#a06038`,pageBg:`#2a1a0e`,vars:{"--bd-bg":`#a06038`,"--bd-line":`#4a2810`,"--bd-star":`#3a1f0c`,"--st-black":`#1a1d24`,"--st-white":`#f0e8d8`,"--ui-accent":`#8b5a2b`,"--bd-radius":`14px`},defs:`
      <!-- 盘底主渐变：中心略亮（木面受光）→ 边缘深（棋墩侧边阴影） -->
      <radialGradient id="${t(`base`)}" cx="50%" cy="46%" r="75%">
        <stop offset="0" stop-color="#b07040"/>
        <stop offset=".5" stop-color="#a06038"/>
        <stop offset="1" stop-color="#7a4420"/>
      </radialGradient>

      <!-- 边缘压暗：棋墩四周自然阴影 -->
      <radialGradient id="${t(`edge`)}" cx="50%" cy="50%" r="72%">
        <stop offset="0" stop-color="#000000" stop-opacity="0"/>
        <stop offset=".8" stop-color="#2a1408" stop-opacity="0"/>
        <stop offset="1" stop-color="#1a0c04" stop-opacity=".5"/>
      </radialGradient>

      <!-- 木纹主层：垂直长条木纤维。
           baseFreq x=0.005（横向变化极慢 → 长条竖纹），y=0.1（纵向有节奏 → 木纤维纹理）。
           映射成深棕半透明色块，叠在暖底上形成深浅相间的木纹。 -->
      <filter id="${t(`grain`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.005 0.1" numOctaves="4" seed="12" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.22
          0 0 0 0 0.10
          0 0 0 0 0.03
          0 0 0 0.75 0"/>
      </filter>

      <!-- 细孔层：更细的木纹孔隙，低透明度增加质感 -->
      <filter id="${t(`pore`)}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.015 0.22" numOctaves="2" seed="5" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          0 0 0 0 0.18
          0 0 0 0 0.08
          0 0 0 0 0.02
          0 0 0 0.4 0"/>
      </filter>

      <!-- 黑子：墨蓝灰/深炭，左上柔和高光（不是死黑） -->
      <radialGradient id="${t(`blackStone`)}" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#5a6272"/>
        <stop offset=".2" stop-color="#3a4050"/>
        <stop offset=".5" stop-color="#222630"/>
        <stop offset=".8" stop-color="#14161c"/>
        <stop offset="1" stop-color="#0c0e12"/>
      </radialGradient>

      <!-- 白子：暖白/象牙白，左上柔和高光，边缘微暖 -->
      <radialGradient id="${t(`whiteStone`)}" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#fffdf5"/>
        <stop offset=".25" stop-color="#f8f2e4"/>
        <stop offset=".6" stop-color="#e8dcc4"/>
        <stop offset="1" stop-color="#c8b898"/>
      </radialGradient>

      <!-- 棋子投影：高斯模糊柔边 -->
      <filter id="${t(`shadow`)}" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.2"/>
      </filter>
    `,boardFill:`url(#${t(`base`)})`,boardOverlay:`
      <rect x="0" y="0" width="620" height="620" rx="14" filter="url(#${t(`grain`)})" opacity=".55" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="14" filter="url(#${t(`pore`)})" opacity=".35" pointer-events="none"/>
      <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${t(`edge`)})" pointer-events="none"/>
    `,frame:`
      <!-- 外圈宽边：稍深木色，模拟棋墩边缘 -->
      <rect x="1" y="1" width="618" height="618" rx="14" fill="none" stroke="#5a2e10" stroke-width="8" opacity=".5"/>
      <!-- 内圈细线凹槽 -->
      <rect x="20" y="20" width="580" height="580" rx="8" fill="none" stroke="#3a1f0c" stroke-width="1.2" opacity=".45"/>
    `,gridExtra:`
      <!-- 棋盘区域内边框：凹槽线围住整个 15 路 -->
      <rect x="46" y="46" width="528" height="528" fill="none" stroke="#3a1f0c" stroke-width="1.2" opacity=".5"/>
    `,lineStroke:`#4a2810`,lineW:1.1,lineOpacity:.75,starFill:`#3a1f0c`,starR:3.2,stone:({x:e,y:n,r,player:i,isLast:a,isWin:o})=>{let s=t(i===1?`blackStone`:`whiteStone`),c=i===1?`#0a0c10`:`#a89878`,l=`<circle cx="${e+2.2}" cy="${n+3}" r="${r}" fill="#1a0a00" opacity=".4" filter="url(#${t(`shadow`)})"/>`;return l+=`<circle cx="${e}" cy="${n}" r="${r}" fill="url(#${s})" stroke="${c}" stroke-width="0.6" stroke-opacity=".5"/>`,a&&(l+=`<circle cx="${e}" cy="${n}" r="${r+1.5}" fill="none" stroke="#d4a060" stroke-width="1" opacity=".5"/>`),o&&(l+=`<circle cx="${e}" cy="${n}" r="${r+3}" fill="none" stroke="#e8b870" stroke-width="1.5" opacity=".9"/>`),l;}});})(),vt=`app-wood.app-classic.app-amberboard.app-flatstone.pencil-forest.pencil-berry.blue-midnight.blue-enamel.verdant-pine.ripple-onsen.gu-xuanzhi.gu-meihua.tx-zhusha.hard-08.indie-hyperlight-dusk.indie-monument-ink.indie-spire-day.print-woodengrave.naive-papercut.dh-feitian.soul-inkflame.bronze.app-jade.app-notebook.app-porcelain.app-blackgold.app-pale.app-kawaii.app-aurora.app-emerald.app-whitejade.app-walnut.app-circuit.app-minimal.app-yun.app-ink.app-mono.app-snow.app-terminal.app-diamond.app-golddiamond.mist-glass`.split(`.`),yt=[...Ze,...Qe,...Ne,...$e,...et,...tt,...nt,...rt,...it,...ft,...pt,...mt,...ht,...Pe,...gt,...Z,..._t],bt=[...dt],e(`v`,xt=[...vt.map(e=>yt.find(t=>t.id===e)).filter(e=>!!e).map(e=>e.id===`bronze`?Wn(e):e.id===`soul-inkflame`?Kn(e):e),...bt.map(e=>e.id===`ns-lacquer`?Gn(e):e),...pe,Ke,...Be]),Q=(e,t)=>{let n=e?`#64314e`:`#4e887a`,r=e?`#ffb5be`:`#f68e91`,i=e?`#fffaf1`:`#094f4d`;return{paint:qn(t,e?[`#d96c96`,`#9a3464`,`#742749`]:[`#f8fffb`,`#dcf8e9`,`#94d9c3`]),body:`<path d="M-12-4Q-15-17-10-15L-3-10L3-10L10-15Q15-17 12-4Z" fill="${e?`#b54579`:`#cef4df`}" stroke="${n}" stroke-width=".85"/>
      <path d="M-11-7L-11-13L-6-10M11-7L11-13L6-10" fill="${r}"/>
      <ellipse cy="1" rx="14.65" ry="13.35" fill="${n}"/>
      <ellipse cy="1" rx="13.7" ry="12.52" fill="url(#${t})"/>
      <ellipse cx="-9" cy="6" rx="2.65" ry="1.4" fill="${r}"/>
      <ellipse cx="9" cy="6" rx="2.65" ry="1.4" fill="${r}"/>`,plain:`<ellipse cx="-5" cy="-.7" rx="1.35" ry="2.16" fill="${i}"/>
      <ellipse cx="5" cy="-.7" rx="1.35" ry="2.16" fill="${i}"/>
      <path d="M-3 2Q-1.8 5 0 2Q1.6 5 3 2" fill="none" stroke="${i}" stroke-width="1.15"/>`,numbered:`<path d="M-4 9Q0 11 4 9" fill="none" stroke="${i}" stroke-width="1.1"/>`};},St=(e,t)=>Array.from({length:e},(n,r)=>`<g transform="rotate(${r*360/e})">${t}</g>`).join(``),Ct=(e,t)=>{let n=e?`#edc677`:`#99542d`;return{paint:qn(t,e?[`#5f3d2c`,`#392013`,`#271611`]:[`#fffdf2`,`#fff4d9`,`#eed3a0`]),body:`<circle r="14.85" fill="url(#${t})" stroke="${n}" stroke-width=".93"/>`+St(12,`<circle cy="-12.15" r="1" fill="none" stroke="${n}" stroke-width=".67"/>`),plain:St(6,`<path d="M0-2C-4-3-3-7 0-9C3-7 4-3 0-2Z" stroke="${n}" stroke-width=".82" fill="none"/>`)+`<circle r="1.95" fill="${n}"/>`};},wt=e=>({body:`<rect x="-13.55" y="-14" width="27.1" height="28" rx="1.5" fill="${e?`#382517`:`#fff1c7`}" stroke="#251711" stroke-width="1.2"/>
    <rect x="-11" y="-11.8" width="22" height="23.6" rx=".7" fill="none" stroke="${e?`#f3d294`:`#56331f`}" stroke-width=".76"/>`,plain:e?`<path d="M0-8V8M-5-2H5" fill="none" stroke="#eec56a" stroke-width="1.56"/>`:`<path d="M0-7L6-3.5V3.5L0 7L-6 3.5V-3.5Z" fill="none" stroke="#56331f" stroke-width="1.65"/>`}),Tt=(e,t)=>Array.isArray(e[t])?e[t]:[],Et=e=>{var t;return!!(e.boardFill||e.frame||e.lineStroke||e.gridExtra||e.boardOverlay||(t=e.boardMotions)!=null&&t.length);},Dt=e=>!e.noStone&&typeof e.stone==`function`,Ot=620,kt=572,At=46,jt=528/14,Mt=kt/Ot,Nt=(e,t)=>{let n=t/jt;return`translate(${(e-At*n).toFixed(3)} ${(e-At*n).toFixed(3)}) scale(${n.toFixed(5)})`;},Pt=15,Ft=null,It=null,Lt=e=>{let t=new Map();for(let n of e)t.set(n.src,n);return t;},Rt=null,zt=null,e(`r`,Bt={"folio-b25":`wood`,"folio-b18":`wood`,"folio-b20":`wood`,notebook:`wood`,porcelain:`wood`,frosted:`wood`,"pale-maple":`wood`,"plain-tan":`wood`,"smoked-walnut":`wood`,"birch-tide":`wood`,"bamboo-inlay":`wood`,"apricot-clay":`wood`,"indigo-slate":`wood`}),e(`i`,Vt={"folio-s22":`classic`,gold:`classic`,"press-disc":`classic`,"salt-china":`classic`,"brass-edge":`classic`,"glacier-drop":`classic`,"flat-ink":`app-flatstone`,"round-biconvex":`classic`}),e(`h`,e=>{var t;return(t=Bt[e])==null?e:t;}),e(`g`,e=>{var t;return(t=Vt[e])==null?e:t;}),e(`t`,Ht=[`wood`,`jade`,`emerald`,`whitejade`,`walnut`,`circuit`,`minimal`,`pale`,`kawaii`,`aurora`,...Object.keys(Bt)]),e(`n`,Ut=[`classic`,`jade`,`yun`,`ink`,`mono`,`notebook`,`porcelain`,`snow`,`terminal`,`gold-diamond`,`diamond`,`blackgold`,`pale`,`aurora`,...Object.keys(Vt)]);}};});})();