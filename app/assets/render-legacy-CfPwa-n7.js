(function(){function e(t){"@babel/helpers - typeof";return e=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e;}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e;},e(t);}function t(e){return i(e)||r(e)||s(e)||n();}function n(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);}function r(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e);}function i(e){if(Array.isArray(e))return c(e);}function a(e,t){return u(e)||l(e,t)||s(e,t)||o();}function o(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);}function s(e,t){if(e){if(typeof e==`string`)return c(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?c(e,t):void 0;}}function c(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r;}function l(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1;}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e;}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return;}finally{if(l)throw i;}}return s;}}function u(e){if(Array.isArray(e))return e;}function d(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable;})),n.push.apply(n,r);}return n;}function f(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?d(Object(n),!0).forEach(function(t){p(e,t,n[t]);}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):d(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t));});}return e;}function p(e,t,n){return(t=m(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e;}function m(t){var n=h(t,`string`);return e(n)==`symbol`?n:n+``;}function h(t,n){if(e(t)!=`object`||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var i=r.call(t,n||`default`);if(e(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`);}return(n===`string`?String:Number)(t);}function g(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=_(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]};},e:function(e){throw e;},f:i};}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);}var a,o=!0,s=!1;return{s:function(){n=n.call(e);},n:function(){var e=n.next();return o=e.done,e;},e:function(e){s=!0,a=e;},f:function(){try{o||n.return==null||n.return();}finally{if(s)throw a;}}};}function _(e,t){if(e){if(typeof e==`string`)return v(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?v(e,t):void 0;}}function v(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r;}System.register([`./i18n-legacy-DYABb_l2.js`],function(e,n){var r,i,o,s,c,l,u,d,p,m,h,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,ee,K,te,q,J,Y,ne,X,re,ie;function Z(e){var t=[],n=g(e),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;!(i!=null&&i.id)||!R(i)||t.push({id:`bd-${i.id}`,src:i.id,name:i.name,group:i.group||``,sub:i.sub,swatch:i.swatch,pageBg:i.pageBg,radius:i.radius,fill:i.boardFill,overlay:i.boardOverlay,frame:i.frame,gridExtra:i.gridExtra,lineStroke:i.lineStroke,lineW:i.lineW,lineOpacity:i.lineOpacity,lineFilter:i.lineFilter,starFill:i.starFill,starR:i.starR,starOpacity:i.starOpacity,defs:i.defs,vars:i.vars,css:i.css,motions:L(i,`boardMotions`)});}}catch(e){n.e(e);}finally{n.f();}return t;}function ae(e){var t=[],n=g(e),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;!(i!=null&&i.id)||!z(i)||t.push({id:`st-${i.id}`,src:i.id,name:i.name,group:i.group||``,sub:i.sub,swatch:i.swatch,stone:i.stone,defs:i.defs,vars:i.vars,selfRim:!!i.selfRim,motions:L(i,`stoneMotions`)});}}catch(e){n.e(e);}finally{n.f();}return t;}function oe(e){var t=`material.name.${e.src}`;return r(t)?i(t):e.name;}function Q(){return K||(K=Z(I)),K;}function se(){return te||(te=ae(I)),te;}function ce(e){var t,n;return J||(J=q(Q())),(t=(n=J.get(e))==null?J.get(`app-${e}`):n)==null?null:t;}function $(e){var t,n;return Y||(Y=q(se())),(t=(n=Y.get(e))==null?Y.get(`app-${e}`):n)==null?null:t;}function le(e,t,n,r){var i,a,o=e,s=o.overlay,c=o.frame,l=o.gridExtra,u=[];return e.defs&&u.push(`<defs>${e.defs}</defs>`),u.push(`<rect x="4" y="4" width="564" height="564" rx="${(i=e.radius)==null?18:i}" fill="${(a=e.fill)==null?`none`:a}"/>`),s&&u.push(`<g transform="scale(${W.toFixed(4)})">${s}</g>`),c&&u.push(`<g transform="scale(${W.toFixed(4)})">${c}</g>`),l&&t===ee&&u.push(`<g transform="${G(n,r)}">${l}</g>`),u.join(``);}function ue(e){var t,n;return{stroke:e.lineStroke||`#594a36`,width:(t=e.lineW)==null?1.25:t,opacity:(n=e.lineOpacity)==null?.86:n,star:e.starFill||e.lineStroke||`#594a36`,starOpacity:e.starOpacity};}function de(e,t,n,r,i,a,o){return e.stone({x:t,y:n,r,player:i,isLast:a,isWin:o});}function fe(e,t,n){return!n||!e.length?``:e.map(function(e){return e.css(t);}).join(`
`);}function pe(e){return ne.includes(e)?null:ce(e);}function me(e){return X.includes(e)?null:$(e);}return e({_:de,a:le,c:$,d:se,f:fe,l:Q,m:me,o:ue,p:pe,s:ce,u:oe}),{setters:[function(e){r=e.i,i=e.l;}],execute:function(){o=[],function(){var e=528/14,t=function(e,t,n,r,i){return`<radialGradient id="${e}" cx="${t}" cy="${n}"${r?` r="${r}"`:``}>`+i.map(function(e){return`<stop offset="${e[0]}" stop-color="${e[1]}"${e[2]==null?``:` stop-opacity="${e[2]}"`}/>`;}).join(``)+`</radialGradient>`;},n=function(e,t,n,r,i,a){return`<linearGradient id="${e}" x1="${t}" y1="${n}" x2="${r}" y2="${i}">`+a.map(function(e){return`<stop offset="${e[0]}" stop-color="${e[1]}"${e[2]==null?``:` stop-opacity="${e[2]}"`}/>`;}).join(``)+`</linearGradient>`;},r=function(e){return`<filter id="${e}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity=".38"/></filter>`;},i=function(e){return`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.1" stdDeviation=".85" flood-opacity=".28"/></filter>`;},a=function(e,t){var n=t.dx,r=n===void 0?0:n,i=t.dy,a=i===void 0?0:i,o=t.std,s=o===void 0?2:o,c=t.color,l=c===void 0?`#000`:c,u=t.op;return`<filter id="${e}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="${r}" dy="${a}" stdDeviation="${s}" flood-color="${l}" flood-opacity="${u===void 0?1:u}"/></filter>`;},s=`软件本体材质`,c=function(e){return{id:e,P:function(t){return`${e}-${t}`;},push:function(t){return o.push(Object.assign({id:e,group:s},t));}};},l=function(e,t,n){return`<rect x="${(e/2).toFixed(1)}" y="${(e/2).toFixed(1)}" width="${(620-e).toFixed(1)}" height="${(620-e).toFixed(1)}" rx="${n}" fill="none" stroke="${t}" stroke-width="${e}"/>`;},u=4.2,d=c(`app-wood`);d.P;var f=d.push;f({name:`原木棋盘`,sub:`默认盘：暖黄木色 + 深棕网格`,swatch:`#d8ad69`,pageBg:`#141009`,radius:18,vars:{"--bd-bg":`#d8ad69`,"--bd-line":`#594a36`,"--bd-star":`#53432f`,"--ui-accent":`#c8875a`},boardFill:`#d8ad69`,frame:l(2,`#b38343`,18),lineStroke:`#594a36`,lineW:1.25,lineOpacity:.86,starFill:`#53432f`,starR:u});var p=c(`app-emerald`);p.P;var m=p.push;m({name:`翡翠棋盘`,sub:`深翠底 + 金色网格`,swatch:`#1f604b`,pageBg:`#0a1712`,radius:18,vars:{"--bd-bg":`#1f604b`,"--bd-line":`#e6c778`,"--bd-star":`#f3d68a`,"--ui-accent":`#e6c778`},boardFill:`#1f604b`,frame:l(2,`#b68a42`,18),lineStroke:`#e6c778`,lineW:1.25,lineOpacity:.78,starFill:`#f3d68a`,starR:u});var h=c(`app-whitejade`);h.P;var g=h.push;g({name:`白玉棋盘`,sub:`柔白底 + 灰绿网格`,swatch:`#e7eee8`,pageBg:`#12160f`,radius:18,vars:{"--bd-bg":`#e7eee8`,"--bd-line":`#567565`,"--bd-star":`#6b8d76`,"--ui-accent":`#8cae9a`},boardFill:`#e7eee8`,frame:l(2,`#8cae9a`,18),lineStroke:`#567565`,lineW:1.25,lineOpacity:.76,starFill:`#6b8d76`,starR:u});var _=c(`app-walnut`);_.P;var v=_.push;v({name:`深胡桃木`,sub:`深棕木色 + 暖金网格`,swatch:`#68452f`,pageBg:`#120b06`,radius:18,vars:{"--bd-bg":`#68452f`,"--bd-line":`#e5bd7a`,"--bd-star":`#edcf8b`,"--ui-accent":`#bd8754`},boardFill:`#68452f`,frame:l(2,`#bd8754`,18),lineStroke:`#e5bd7a`,lineW:1.25,lineOpacity:.82,starFill:`#edcf8b`,starR:u});var y=c(`app-frosted`),b=y.P,x=y.push;x({name:`磨砂玻璃`,sub:`半透雾面，透出页面背景`,swatch:`#cfe3e6`,pageBg:`#0d1417`,radius:18,vars:{"--bd-bg":`#e2f0f1`,"--bd-line":`#51777c`,"--bd-star":`#628f91`,"--ui-accent":`#8fb3b6`},defs:n(b(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#dceef0`],[`1`,`#f9ffff`]]),boardFill:`url(#${b(`bg`)})`,boardOverlay:`<rect x="0" y="0" width="620" height="620" rx="18" fill="#edf5f3" opacity=".5"/>`,frame:l(2,`#8fb3b6`,18),lineStroke:`#51777c`,lineW:1.25,lineOpacity:.7,starFill:`#628f91`,starR:u});var S=c(`app-circuit`);S.P;var C=S.push;C({name:`电路棋盘`,sub:`暗蓝底 + 青色描边网格`,swatch:`#101b2a`,pageBg:`#05080d`,radius:18,vars:{"--bd-bg":`#101b2a`,"--bd-line":`#47bfae`,"--bd-star":`#f2c65e`,"--ui-accent":`#4ed3c2`},boardFill:`#101b2a`,frame:l(2,`#4ed3c2`,18),lineStroke:`#47bfae`,lineW:1.25,lineOpacity:.76,starFill:`#f2c65e`,starR:u});var w=c(`app-minimal`);w.P;var T=w.push;T({name:`极简棋盘`,sub:`浅灰底 + 细灰网格`,swatch:`#f4f4f1`,pageBg:`#111110`,radius:18,vars:{"--bd-bg":`#f4f4f1`,"--bd-line":`#30312f`,"--bd-star":`#30312f`,"--ui-accent":`#8a8a86`},boardFill:`#f4f4f1`,frame:l(2,`#c8c8c3`,18),lineStroke:`#30312f`,lineW:1.1,lineOpacity:.78,starFill:`#30312f`,starR:u});var E=c(`app-classic`),D=E.P,O=E.push;O({name:`经典棋子`,swatch:`#3a3a3a`,pageBg:`#141009`,sub:`默认子：黑白云面 + 轻投影`,vars:{"--st-black":`#242420`,"--st-white":`#e8e2d5`,"--ui-accent":`#c8875a`},defs:t(D(`kb`),`30%`,`24%`,null,[[`0`,`#5b5a55`],[`.42`,`#242420`],[`1`,`#090a09`]])+t(D(`kw`),`30%`,`24%`,null,[[`0`,`#fffef8`],[`.6`,`#e8e2d5`],[`1`,`#aaa397`]])+r(D(`sh`)),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player;return`<g filter="url(#${D(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${D(i===1?`kb`:`kw`)})" stroke="#000" stroke-opacity=".2" stroke-width=".6"/></g>`;}});var k=c(`app-amberboard`);k.P;var A=k.push;A({name:`琥珀木盘`,swatch:`#e8c987`,pageBg:`#e8c987`,radius:12,sub:`暖琥珀盘 + 细棕格线（VCF 挑战同款）`,vars:{"--bd-bg":`#e8c987`,"--bd-line":`#7a5a28`,"--bd-star":`#7a5a28`,"--ui-accent":`#c8875a`},boardFill:`#e8c987`,lineStroke:`#7a5a28`,lineW:1,lineOpacity:1,starFill:`#7a5a28`,starR:3.2,starOpacity:1});var j=c(`app-flatstone`);j.P;var M=j.push;M({name:`经典黑白`,swatch:`#16161a`,pageBg:`#141009`,sub:`纯平涂黑白、不留高光（VCF 挑战同款）`,vars:{"--st-black":`#16161a`,"--st-white":`#fdfdf8`,"--ui-accent":`#c8875a`},stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player;return`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="${i===1?`#16161a`:`#fdfdf8`}" stroke="${i===1?`#000000`:`#8a8a84`}" stroke-width=".6"/>`;}});var N=c(`app-yun`),P=N.P,F=N.push;F({name:`云子棋子`,swatch:`#3a4038`,pageBg:`#12140f`,sub:`温润黑白，边缘回光`,vars:{"--st-black":`#272e29`,"--st-white":`#efedde`,"--ui-accent":`#8a9a86`},defs:t(P(`kb`),`43%`,`38%`,`65%`,[[`0`,`#343a35`],[`.46`,`#272e29`],[`.76`,`#18221c`],[`.9`,`#111a14`],[`1`,`#3c5140`]])+t(P(`kw`),`43%`,`38%`,`65%`,[[`0`,`#f6f4e7`],[`.46`,`#efedde`],[`.76`,`#e5e2cd`],[`.9`,`#d5d2bb`],[`1`,`#aaa992`]])+i(P(`sh`)),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player===1,a=i?{c:`#46574a`,w:.65}:{c:`#a5a58f`,w:.8};return`<g filter="url(#${P(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${P(i?`kb`:`kw`)})" stroke="${a.c}" stroke-width="${a.w}"/></g>`;}});var I=c(`app-ink`),L=I.P,R=I.push;R({name:`墨蓝棋子`,swatch:`#2b4870`,pageBg:`#0d1219`,sub:`蓝黑墨水色 + 蓝描边`,vars:{"--st-black":`#173662`,"--st-white":`#c5d5ee`,"--ui-accent":`#4a6fa5`},defs:t(L(`kb`),`35%`,`28%`,`76%`,[[`0`,`#6886b1`],[`.24`,`#355a8b`],[`.56`,`#173662`],[`.84`,`#0b203f`],[`1`,`#06152b`]])+t(L(`kw`),`35%`,`28%`,`76%`,[[`0`,`#f9fcff`],[`.3`,`#e7effc`],[`.6`,`#c5d5ee`],[`.84`,`#9bb1d1`],[`1`,`#637eab`]])+r(L(`sh`)),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player===1,a=i?{c:`#2b4870`,w:.8}:{c:`#6e89b0`,w:.9};return`<g filter="url(#${L(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${L(i?`kb`:`kw`)})" stroke="${a.c}" stroke-width="${a.w}"/></g>`;}});var z=c(`app-mono`),B=z.P,V=z.push;V({name:`黑白极简`,swatch:`#868a90`,pageBg:`#101011`,sub:`纯平涂，无高光无反射`,vars:{"--st-black":`#000000`,"--st-white":`#ffffff`,"--ui-accent":`#868a90`},defs:n(B(`kb`),`0`,`0`,`0`,`1`,[[`0`,`#000`],[`1`,`#000`]])+n(B(`kw`),`0`,`0`,`0`,`1`,[[`0`,`#fff`],[`1`,`#fff`]]),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player===1,a=i?{c:`#868a90`,w:1.35}:{c:`#434851`,w:1.65};return`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${B(i?`kb`:`kw`)})" stroke="${a.c}" stroke-width="${a.w}"/>`;}});var H=c(`app-snow`),U=H.P,W=H.push;W({name:`雪晶棋子`,swatch:`#73d7ef`,pageBg:`#0a1622`,sub:`八边切面 + 内芯雪花`,vars:{"--st-black":`#2479aa`,"--st-white":`#e9fbff`,"--ui-accent":`#8bdfff`},defs:t(U(`kb`),`25%`,`18%`,null,[[`0`,`#d9fbff`],[`.2`,`#73d7ef`],[`.52`,`#2479aa`],[`.8`,`#0d416c`],[`1`,`#051c38`]])+t(U(`kw`),`25%`,`18%`,null,[[`0`,`#fff`],[`.25`,`#e9fbff`],[`.56`,`#bfe7fa`],[`.82`,`#83b7da`],[`1`,`#537da8`]])+r(U(`sh`))+`<filter id="${U(`glow`)}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#8de7ff" flood-opacity="1"/><feDropShadow dx="0" dy="2" stdDeviation="1.2" flood-color="#174e74" flood-opacity=".67"/></filter>`,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player===1,a=r/15.8,o=function(e){return e.toFixed(2);},s=function(e){return t+e*a;},c=function(e){return n+e*a;},l=i?`#6ad4ff`:`#d9f8ff`,u=i?`#a9efff`:`#d9f9ff`,d={fill:i?`#e8fbff`:`#477fb3`,fo:i?.14:.12,stroke:i?`#f3fdff`:`#3978ad`,so:i?.42:.3},f={stroke:i?`#eafdff`:`#3977a8`,op:i?.78:.72},p={fill:i?`#fff`:`#f8ffff`,op:i?.82:.92};return`<g filter="url(#${U(`sh`)})"><g filter="url(#${U(`glow`)})"><circle cx="${o(t)}" cy="${o(n)}" r="${o(r)}" fill="url(#${U(i?`kb`:`kw`)})" stroke="${l}" stroke-width="1"/><path d="M ${o(s(0))} ${o(c(-15))} L ${o(s(10.8))} ${o(c(-10.8))} L ${o(s(15))} ${o(c(0))} L ${o(s(10.2))} ${o(c(11.2))} L ${o(s(0))} ${o(c(15.4))} L ${o(s(-10.8))} ${o(c(10.8))} L ${o(s(-15.2))} ${o(c(0))} L ${o(s(-10.4))} ${o(c(-11.1))} Z" fill="none" stroke="${u}" stroke-width="1.25" stroke-linejoin="round" opacity=".92"/><path d="M ${o(s(0))} ${o(c(-14))} L ${o(s(-4.2))} ${o(c(-2))} L ${o(s(-13))} ${o(c(0))} L ${o(s(-3.5))} ${o(c(3.2))} L ${o(s(0))} ${o(c(14))} L ${o(s(3.8))} ${o(c(3))} L ${o(s(13.4))} ${o(c(0))} L ${o(s(3.6))} ${o(c(-2.8))} Z" fill="${d.fill}" fill-opacity="${d.fo}" stroke="${d.stroke}" stroke-opacity="${d.so}" stroke-width=".55"/><path d="M ${o(s(0))} ${o(c(-10))} V ${o(c(10))} M ${o(s(-8.7))} ${o(c(-5))} L ${o(s(8.7))} ${o(c(5))} M ${o(s(8.7))} ${o(c(-5))} L ${o(s(-8.7))} ${o(c(5))}" fill="none" stroke="${f.stroke}" stroke-width="1.05" stroke-linecap="round" opacity="${f.op}"/><path d="M ${o(s(-9))} ${o(c(-10))} L ${o(s(-4))} ${o(c(-13.2))} L ${o(s(-1))} ${o(c(-9.5))} L ${o(s(-5.5))} ${o(c(-6.5))} Z" fill="${p.fill}" opacity="${p.op}"/></g></g>`;}});var G=c(`app-terminal`),ee=G.P,K=G.push;K({name:`终端字符棋子`,swatch:`#5bd4c4`,pageBg:`#0b0f16`,sub:`荧光描边圆片（终端配色）`,vars:{"--st-black":`#10151d`,"--st-white":`#e6f5f0`,"--ui-accent":`#5bd4c4`},defs:r(ee(`sh`)),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player===1;return`<g filter="url(#${ee(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="${i?`#10151d`:`#e6f5f0`}" stroke="${i?`#5bd4c4`:`#3a9f9a`}" stroke-width="1.5"/></g>`;}});var te=function(e){return t(e(`goldB`),`28%`,`22%`,null,[[`0`,`#fff0a8`],[`.42`,`#d59a22`],[`1`,`#6c3d08`]])+t(e(`goldW`),`28%`,`22%`,null,[[`0`,`#fff9d7`],[`.5`,`#f1c95d`],[`1`,`#a96813`]])+t(e(`diaB`),`32%`,`24%`,`82%`,[[`0`,`#c8dce8`],[`.22`,`#657b8b`],[`.48`,`#26313e`],[`.76`,`#0d1520`],[`1`,`#02060b`]])+t(e(`diaW`),`32%`,`24%`,`82%`,[[`0`,`#ffffff`],[`.3`,`#f8fcff`],[`.56`,`#e2eaf1`],[`.8`,`#adbfce`],[`1`,`#728c9e`]])+r(e(`sh`));},q=function(e,t,n,r,i){return function(a){for(var o=a.x,s=a.y,c=a.r,l=a.player===1,u=l?t:n,d=e(u===`gold`?l?`goldB`:`goldW`:l?`diaB`:`diaW`),f=l?r:i,p=u===`gold`?`#71450c`:`#233344`,m=u===`gold`?`#fff0ad`:`#d9edfa`,h=u===`gold`?`#fff2be`:`#fff`,g=c/15.6,_=function(e){return e.toFixed(1);},v=function(e,t){return`${_(o+Math.cos(e)*t*g)} ${_(s+Math.sin(e)*t*g)}`;},y=[.48,.27,.16,.1,.3,.45,.22,.12,.4,.2,.12,.5],b=``,x=0;x<12;x+=1){var S=x*Math.PI/6,C=(x+1)*Math.PI/6,w=x%3==0?`#fff`:x%3==1?p:m;b+=`<polygon points="${v(S,14.6)} ${v(C,14.6)} ${v(C,7.5)} ${v(S,7.5)}" fill="${w}" opacity="${y[x]}"/>`;}var T=`stroke="${f.c}" stroke-width="1"${f.o==null?``:` stroke-opacity="${f.o}"`}`;return`<g filter="url(#${e(`sh`)})"><circle cx="${_(o)}" cy="${_(s)}" r="${_(c)}" fill="url(#${d})" ${T}/>`+b+`<circle cx="${_(o)}" cy="${_(s)}" r="${_(7.5*g)}" fill="none" stroke="${h}" stroke-width=".55" opacity=".3"/><path d="M ${_(o-11*g)} ${_(s-8*g)} L ${_(o-5*g)} ${_(s-12*g)} M ${_(o+9*g)} ${_(s+7*g)} L ${_(o+6*g)} ${_(s+11*g)}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".85"/></g>`;};},J={c:`#9b6817`,o:.7},Y={c:`#a2b5c8`,o:.72},ne={c:`#688595`,o:.9};(function(){var e=c(`app-diamond`),t=e.P,n=e.push;n({name:`钻石棋子`,swatch:`#8fb8cc`,pageBg:`#0c1219`,sub:`冷色切面 + 折射高光`,vars:{"--st-black":`#26313e`,"--st-white":`#e2eaf1`,"--ui-accent":`#6faec4`},defs:te(t),stone:q(t,`diamond`,`diamond`,Y,ne)});})(),function(){var e=c(`app-golddiamond`),t=e.P,n=e.push;n({name:`黑钻白金棋子`,swatch:`#c8a24a`,pageBg:`#0c1016`,sub:`黑用钻石、白用鎏金`,vars:{"--st-black":`#26313e`,"--st-white":`#f1c95d`,"--ui-accent":`#d8b45f`},defs:te(t),stone:q(t,`diamond`,`gold`,Y,J)});}(),function(){var e=c(`app-jade`),n=e.P,i=e.push;i({name:`玉石`,swatch:`#6e9d89`,pageBg:`#0c1512`,radius:18,sub:`青玉盘 + 青白玉子`,vars:{"--bd-bg":`#6e9d89`,"--bd-line":`#d5e7d8`,"--bd-star":`#e9d39a`,"--st-black":`#1f5943`,"--st-white":`#b8dfcd`,"--ui-accent":`#8cae9a`},defs:t(n(`kb`),`30%`,`24%`,null,[[`0`,`#6ba98a`],[`.45`,`#1f5943`],[`1`,`#0e2b22`]])+t(n(`kw`),`30%`,`24%`,null,[[`0`,`#f8fffb`],[`.55`,`#b8dfcd`],[`1`,`#6fa88d`]])+r(n(`sh`)),boardFill:`#6e9d89`,frame:l(2,`#416b59`,18),lineStroke:`#d5e7d8`,lineW:1.25,lineOpacity:.82,starFill:`#e9d39a`,starR:u,stone:function(e){var t=e.x,r=e.y,i=e.r,a=e.player;return`<g filter="url(#${n(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${r.toFixed(1)}" r="${i.toFixed(2)}" fill="url(#${n(a===1?`kb`:`kw`)})" stroke="#000" stroke-opacity=".2" stroke-width=".6"/></g>`;}});}(),function(){var t=c(`app-notebook`),n=t.P,i=t.push;i({name:`练习本子`,swatch:`#b92f39`,pageBg:`#17140d`,sub:`墨水色子，像写在练习本上`,vars:{"--st-black":`#202832`,"--st-white":`#b92f39`,"--ui-accent":`#c96e70`},defs:`<filter id="${n(`brush`)}" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".035 .12" numOctaves="2" seed="7" result="inkNoise"/><feDisplacementMap in="SourceGraphic" in2="inkNoise" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter>`+r(n(`sh`)),stone:function(t){var r=t.x,i=t.y,a=t.r,o=t.player,s=Math.round((r-46)/e),c=(Math.round((i-46)/e)*7+s*11)%9-4,l=(a/15.6).toFixed(3),u=o===1?`#202832`:`#b92f39`,d=o===1?`<path d="M-14-10C-12-13-10-14-8-12C-1-5 6 3 14 10C16 12 14 15 11 14C3 8-5 1-13-7C-15-8-15-9-14-10Z"/><path d="M11-14C14-15 16-12 14-9C8-2 1 5-8 13C-10 15-14 13-13 10C-5 2 3-6 11-14Z"/><path d="M-11-9C-5-3 3 5 11 10M10-11C4-4-3 4-10 11" fill="none" stroke="${u}" stroke-width="1.25" stroke-linecap="round" opacity=".3"/>`:`<path d="M-15-2C-16-4-13-6-11-4L-2 5C3-3 8-12 13-17C15-19 18-17 16-13C11-4 6 7 1 14C0 16-3 16-5 13L-15 2C-16 1-16 0-15-2Z"/><path d="M-12-1C-8 3-4 8-1 11C4 2 9-8 14-15" fill="none" stroke="${u}" stroke-width="1.25" stroke-linecap="round" opacity=".3"/>`;return`<g filter="url(#${n(`sh`)})"><g transform="translate(${r.toFixed(1)} ${i.toFixed(1)}) rotate(${c}) scale(${l})" fill="${u}" filter="url(#${n(`brush`)})">${d}</g></g>`;}});}(),function(){var e=c(`app-porcelain`),n=e.P,i=e.push;i({name:`青花瓷子`,swatch:`#f7f3e9`,pageBg:`#0d1418`,sub:`青白瓷釉 + 蓝描边`,vars:{"--st-black":`#123f73`,"--st-white":`#f3f2ea`,"--ui-accent":`#2e648f`},defs:t(n(`kb`),`28%`,`22%`,null,[[`0`,`#315f91`],[`.48`,`#123f73`],[`1`,`#071b36`]])+t(n(`kw`),`28%`,`22%`,null,[[`0`,`#fffdf8`],[`.58`,`#f3f2ea`],[`1`,`#9fbaca`]])+r(n(`sh`)),stone:function(e){var t=e.x,r=e.y,i=e.r,a=e.player;return`<g filter="url(#${n(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${r.toFixed(1)}" r="${i.toFixed(2)}" fill="url(#${n(a===1?`kb`:`kw`)})" stroke="#7594a2" stroke-width=".7"/></g>`;}});}(),function(){var e=c(`app-blackgold`),r=e.P,i=e.push;i({name:`尊贵黑金`,swatch:`#14110c`,pageBg:`#080705`,radius:18,sub:`黑曜渐变 + 香槟金网格`,vars:{"--bd-bg":`#100e0b`,"--bd-line":`#c7a653`,"--bd-star":`#f0d27c`,"--st-black":`#25231f`,"--st-white":`#d8b45f`,"--ui-accent":`#d1ae57`},defs:n(r(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#1d1a16`],[`.48`,`#080807`],[`1`,`#21190f`]])+t(r(`kb`),`27%`,`20%`,null,[[`0`,`#6f6a5d`],[`.25`,`#25231f`],[`.67`,`#090909`],[`1`,`#010101`]])+t(r(`kw`),`30%`,`24%`,null,[[`0`,`#fff9d9`],[`.24`,`#f4df9a`],[`.58`,`#d8b45f`],[`.84`,`#bd8e35`],[`1`,`#96651d`]])+a(r(`shB`),{dy:2,std:1.7,color:`#000`,op:.667})+a(r(`shW`),{dy:1,std:.65,color:`#372204`,op:.658})+`<clipPath id="${r(`clip`)}"><rect x="0" y="0" width="620" height="620" rx="18"/></clipPath>`+t(r(`dot`),`50%`,`50%`,`50%`,[[`0.5`,`#f2cf72`],[`1`,`#f2cf72`,0]])+`<pattern id="${r(`dots`)}" width="83" height="91" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.7" fill="url(#${r(`dot`)})"/></pattern><linearGradient id="${r(`sheen`)}" x1="0" y1=".16" x2="1" y2=".84"><stop offset=".32" stop-color="#f4d980" stop-opacity="0"/><stop offset=".49" stop-color="#f4d980" stop-opacity=".196"/><stop offset=".66" stop-color="#f4d980" stop-opacity="0"/></linearGradient>`,boardFill:`url(#${r(`bg`)})`,boardOverlay:`<g class="${r(`lustre`)}" clip-path="url(#${r(`clip`)})" opacity="0"><rect class="${r(`dots`)}" x="-90" y="-90" width="800" height="800" fill="url(#${r(`dots`)})"/><rect class="${r(`sheen`)}" x="-620" y="0" width="1240" height="620" fill="url(#${r(`sheen`)})"/></g>`,frame:l(2.4,`#d1ae57`,18),lineStroke:`#c7a653`,lineW:1.25,lineOpacity:.78,starFill:`#f0d27c`,starR:u,stone:function(e){var t=e.x,n=e.y,i=e.r,a=e.player===1;return`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${i.toFixed(2)}" fill="url(#${r(a?`kb`:`kw`)})" stroke="${a?`#d5b35e`:`#efd481`}" stroke-width="${a?.9:.75}" filter="url(#${r(a?`shB`:`shW`)})"/>`;},boardMotions:[{id:`bmo-app-blackgold-lustre`,name:`金漆流光`,desc:`金点阵缓缓移位、一道斜向漆光从右扫到左，整层明度跟着呼吸`,css:function(e){return`
          @keyframes ${e}-breath{ 0%,12%{ opacity:.22 } 48%{ opacity:.42 } 82%,100%{ opacity:.26 } }
          @keyframes ${e}-dots{ from{ transform:translate(0,0) } to{ transform:translate(24px,-18px) } }
          @keyframes ${e}-sheen{ from{ transform:translateX(744px) } to{ transform:translateX(-744px) } }
          #board .${r(`lustre`)}{ animation: ${e}-breath 8s ease-in-out infinite alternate }
          #board .${r(`dots`)}{ animation: ${e}-dots 8s ease-in-out infinite alternate }
          #board .${r(`sheen`)}{ animation: ${e}-sheen 8s ease-in-out infinite }
          /* 减少动态效果：整层退回"不存在"，而不是冻住一道斜光在盘中间。 */
          @media (prefers-reduced-motion:reduce){
            #board .${r(`lustre`)},#board .${r(`dots`)},#board .${r(`sheen`)}{ animation:none }
            #board .${r(`lustre`)}{ opacity:0 }
          }
        `;}}]});}(),function(){var e=c(`app-pale`),i=e.P,a=e.push;a({name:`苍白世界`,swatch:`#e9ecf1`,pageBg:`#14161a`,radius:18,sub:`月白矿石 + 矿脉叠层`,vars:{"--bd-bg":`#eef0f3`,"--bd-line":`#46484c`,"--bd-star":`#5f6266`,"--st-black":`#41434b`,"--st-white":`#eceae4`,"--ui-accent":`#8f9296`},defs:n(i(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#fff`],[`.2`,`#e9ecf1`],[`.38`,`#fafafa`],[`.57`,`#e5e3e6`],[`.73`,`#f4f3ef`],[`.9`,`#d6dce2`],[`1`,`#f8f9fa`]])+`<pattern id="${i(`strata`)}" width="620" height="142" patternUnits="userSpaceOnUse"><path d="M0 30 Q152 8 310 38 T620 26 M0 34 Q152 12 310 42 T620 30" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/><path d="M0 98 Q195 58 358 102 T620 94" fill="none" stroke="#7d8794" stroke-width=".65" opacity=".13"/></pattern>`+t(i(`kb`),`32%`,`26%`,`78%`,[[`0`,`#bfc3c8`],[`.2`,`#777c86`],[`.48`,`#41434b`],[`.7`,`#555650`],[`.86`,`#292d34`],[`1`,`#91969d`]])+t(i(`kw`),`32%`,`26%`,`78%`,[[`0`,`#fff`],[`.28`,`#f8f9fc`],[`.52`,`#e2e3e8`],[`.7`,`#eceae4`],[`.86`,`#adb4bd`],[`1`,`#f5f6f8`]])+r(i(`sh`))+`<clipPath id="${i(`clip`)}"><rect x="0" y="0" width="620" height="620" rx="18"/></clipPath>`,boardFill:`url(#${i(`bg`)})`,boardOverlay:`<g clip-path="url(#${i(`clip`)})"><rect class="${i(`strata-l`)}" x="-40" y="-40" width="700" height="700" fill="url(#${i(`strata`)})" pointer-events="none"/></g>`,frame:l(2,`#8f9296`,18),lineStroke:`#46484c`,lineW:1.25,lineOpacity:.72,starFill:`#5f6266`,starR:u,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player;return`<g filter="url(#${i(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#${i(a===1?`kb`:`kw`)})" stroke="#777a7e" stroke-width=".8"/></g>`;},boardMotions:[{id:`bmo-app-pale-strata`,name:`矿脉缓漂`,desc:`盘上那层白色矿脉纹按本体的三点路径慢慢游走，回到起点不跳`,css:function(e){return`
          @keyframes ${e}-d{
            0%{ transform:translate(-12px,8px) }
            55%{ transform:translate(8px,-10px) }
            100%{ transform:translate(-12px,8px) }
          }
          #board .${i(`strata-l`)}{ animation: ${e}-d 26s ease-in-out infinite }
          @media (prefers-reduced-motion:reduce){
            #board .${i(`strata-l`)}{ animation:none; transform:none }
          }
        `;}}]});}(),function(){var e=c(`app-kawaii`),i=e.P,a=e.push;a({name:`卡哇伊`,swatch:`#f7dbe9`,pageBg:`#180f16`,radius:18,sub:`奶油莓粉 + 柔紫网格`,vars:{"--bd-bg":`#f7dbe9`,"--bd-line":`#965a82`,"--bd-star":`#b64e86`,"--st-black":`#bc628e`,"--st-white":`#e5faf1`,"--ui-accent":`#bd7ca5`},defs:n(i(`bg`),`0`,`0`,`1`,`1`,[[`0`,`#fff8f2`],[`.48`,`#f7dbe9`],[`1`,`#decdf0`]])+t(i(`kb`),`35%`,`28%`,`75%`,[[`0`,`#eeb0cf`],[`.35`,`#bc628e`],[`.76`,`#84345e`],[`1`,`#652341`]])+t(i(`kw`),`35%`,`28%`,`75%`,[[`0`,`#fffefa`],[`.4`,`#e5faf1`],[`.78`,`#b5dfd2`],[`1`,`#70aa9a`]])+r(i(`sh`)),boardFill:`url(#${i(`bg`)})`,frame:l(2,`#bd7ca5`,18),lineStroke:`#965a82`,lineW:1.25,lineOpacity:.68,starFill:`#b64e86`,starR:u,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player===1,o=r/15.6,s=function(e){return e.toFixed(1);},c=function(e){return t+e*o;},l=function(e){return n+e*o;},u=a?`#6f2e50`:`#588b7d`,d=a?{fill:`#d998b8`,stroke:`#743454`}:{fill:`#f9dce5`,stroke:`#78a995`},f=a?`#fff2f8`:`#164f54`,p=a?`#fff2f8`:`#195c60`,m=a?`#ffccdb`:`#ffb4c9`;return`<g filter="url(#${i(`sh`)})"><circle cx="${s(t)}" cy="${s(n)}" r="${s(r)}" fill="url(#${i(a?`kb`:`kw`)})" stroke="${u}" stroke-width="1"/><path d="M ${s(c(-11))} ${s(l(-6))} Q ${s(c(-13))} ${s(l(-16))} ${s(c(-8))} ${s(l(-13))} L ${s(c(-4))} ${s(l(-9))} M ${s(c(11))} ${s(l(-6))} Q ${s(c(13))} ${s(l(-16))} ${s(c(8))} ${s(l(-13))} L ${s(c(4))} ${s(l(-9))}" fill="${d.fill}" stroke="${d.stroke}" stroke-width="1" stroke-linejoin="round"/><ellipse cx="${s(c(-5.2))}" cy="${s(l(-1.1))}" rx="${s(1.55*o)}" ry="${s(2.15*o)}" fill="${f}"/><ellipse cx="${s(c(5.2))}" cy="${s(l(-1.1))}" rx="${s(1.55*o)}" ry="${s(2.15*o)}" fill="${f}"/><path d="M ${s(c(-3))} ${s(l(3))} Q ${s(c(-1.5))} ${s(l(6))} ${s(c(0))} ${s(l(3.5))} Q ${s(c(1.5))} ${s(l(6))} ${s(c(3))} ${s(l(3))}" fill="none" stroke="${p}" stroke-width="1.15" stroke-linecap="round"/><ellipse cx="${s(c(-9))}" cy="${s(l(4))}" rx="${s(2.6*o)}" ry="${s(1.25*o)}" fill="${m}" opacity=".92"/><ellipse cx="${s(c(9))}" cy="${s(l(4))}" rx="${s(2.6*o)}" ry="${s(1.25*o)}" fill="${m}" opacity=".92"/><path d="M ${s(c(-6))} ${s(l(-11))} Q ${s(c(0))} ${s(l(-14))} ${s(c(5))} ${s(l(-11))}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/></g>`;}});}(),function(){var e=c(`app-aurora`),n=e.P,i=e.push;i({name:`极光`,swatch:`#164e5b`,pageBg:`#04080e`,radius:18,sub:`极夜玻璃 + 流彩网格`,vars:{"--bd-bg":`#0d2632`,"--bd-line":`#9ee7dc`,"--bd-star":`#d9fff8`,"--st-black":`#173f49`,"--st-white":`#75ead3`,"--ui-accent":`#73dcc8`},defs:`<linearGradient id="${n(`bg`)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#061928"/><stop class="${n(`ac`)}" offset=".36" stop-color="#164e5b"/><stop class="${n(`ag`)}" offset=".64" stop-color="#236458"/><stop class="${n(`av`)}" offset="1" stop-color="#322b62"/></linearGradient>`+t(n(`kb`),`27%`,`20%`,null,[[`0`,`#527d86`],[`.28`,`#173f49`],[`.68`,`#071e2b`],[`1`,`#020914`]])+`<radialGradient id="${n(`kw`)}" cx="27%" cy="24%"><stop class="${n(`sl`)}" offset="0" stop-color="#f1ffff"/><stop class="${n(`sm`)}" offset=".44" stop-color="#75ead3"/><stop class="${n(`se`)}" offset=".76" stop-color="#6987e8"/><stop offset="1" stop-color="#443d91"/></radialGradient>`+r(n(`sh`))+a(n(`glow`),{std:2,color:`#67dfca`,op:1}),boardFill:`url(#${n(`bg`)})`,frame:l(2.2,`#73dcc8`,18),lineStroke:`#9ee7dc`,lineW:1.25,lineOpacity:.64,starFill:`#d9fff8`,starR:u,stone:function(e){var t=e.x,r=e.y,i=e.r,a=e.player;return`<g filter="url(#${n(`sh`)})"><circle cx="${t.toFixed(1)}" cy="${r.toFixed(1)}" r="${i.toFixed(2)}" fill="url(#${n(a===1?`kb`:`kw`)})" stroke="#8ff3df" stroke-width="1" filter="url(#${n(`glow`)})"/></g>`;},boardMotions:[{id:`bmo-app-aurora-shift`,name:`极光换色`,desc:`盘底那三个色标按本体的 7s/9s/8s 来回缓移（本体原样，非新增光层）`,css:function(e){return`
          @keyframes ${e}-c{ to{ stop-color:#2e7989 } }
          @keyframes ${e}-g{ to{ stop-color:#4367a6 } }
          @keyframes ${e}-v{ to{ stop-color:#553a79 } }
          #board .${n(`ac`)}{ animation: ${e}-c 7s ease-in-out infinite alternate }
          #board .${n(`ag`)}{ animation: ${e}-g 9s ease-in-out infinite alternate }
          #board .${n(`av`)}{ animation: ${e}-v 8s ease-in-out infinite alternate }
          @media (prefers-reduced-motion:reduce){
            #board .${n(`ac`)},#board .${n(`ag`)},#board .${n(`av`)}{ animation:none }
          }
        `;}}],stoneMotions:[]});}();}(),s=[],function(){var e=function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=e.cfg,s=o.prefix,c=i===1?`url(#${s}Black)`:`url(#${s}White)`,l=``;return l+=`<ellipse cx="${t}" cy="${n+r*.2}" rx="${r*.98}" ry="${r*.92}" fill="#000" opacity="${o.shadowOpacity}"/>`,l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="${c}"/>`,i===1?(l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${o.blackEdge}" stroke-width="${o.edgeW}"/>`,l+=`<ellipse cx="${t-r*.34}" cy="${n-r*.38}" rx="${r*.3}" ry="${r*.19}" fill="${o.blackGlaze}" opacity="${o.blackGlazeOpacity}" transform="rotate(-32 ${t-r*.34} ${n-r*.38})"/>`,l+=`<ellipse cx="${t+r*.12}" cy="${n+r*.52}" rx="${r*.42}" ry="${r*.16}" fill="${o.blackBounce}" opacity="${o.blackBounceOpacity}"/>`):(l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${o.whiteEdge}" stroke-width="${o.edgeW}"/>`,l+=`<ellipse cx="${t-r*.33}" cy="${n-r*.36}" rx="${r*.26}" ry="${r*.17}" fill="#ffffff" opacity="${o.whiteGlazeOpacity}" transform="rotate(-32 ${t-r*.33} ${n-r*.36})"/>`,l+=`<ellipse cx="${t+r*.16}" cy="${n+r*.46}" rx="${r*.4}" ry="${r*.2}" fill="${o.whiteBounce}" opacity="${o.whiteBounceOpacity}"/>`),a&&(l+=`<circle class="${o.lastClass}" cx="${t}" cy="${n}" r="${r+2.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.8" opacity=".95"/><circle class="${o.lastClass}" cx="${t}" cy="${n}" r="${r+6}" fill="none" stroke="${o.lastRing}" stroke-width="1" opacity=".45"/>`),l;},t=function(e){return`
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
`;},n=function(n){var r=n.id,i=function(e){return`${r}-${e}`;},a=Object.assign({prefix:i(``),lastClass:i(`last`),lastRing:n.lastRing||`#cfe6ff`,edgeW:.9,shadowOpacity:.34,blackEdge:`rgba(150,190,240,.30)`,blackGlaze:`#dcecff`,blackGlazeOpacity:.72,blackBounce:`#4a7fc0`,blackBounceOpacity:.22,whiteEdge:`rgba(120,160,215,.42)`,whiteGlazeOpacity:.95,whiteBounce:`#a8c8ec`,whiteBounceOpacity:.5},n.stone||{}),o=n.css||``;s.push({id:r,name:n.name,swatch:n.swatch,pageBg:n.pageBg,vars:n.vars,defs:n.defs||``,boardFill:n.boardFill,lineStroke:n.lineStroke,lineW:n.lineW,lineOpacity:n.lineOpacity,lineFilter:n.lineFilter,starFill:n.starFill,starR:n.starR,starOpacity:n.starOpacity,boardOverlay:n.boardOverlay,frame:n.frame,gridExtra:n.gridExtra,stone:function(t){return e(Object.assign({},t,{cfg:a}));},css:o,boardMotions:n.boardMotion?[f({id:`bmo-${r}`},n.boardMotion)]:[],stoneMotions:[{id:`smo-${r}-last`,name:`冷光当前手环`,desc:`最后一手挂两圈冷色光环，反复胀开`,css:function(){return t(r);}}]});},r=.46;n({id:`blue-nocturne`,name:`蓝调 · 夜曲绸缎`,swatch:`#3f6ea8`,pageBg:`#080f1c`,vars:{"--bd-bg":`#0d1b30`,"--bd-line":`#7ba6d6`,"--bd-star":`#cfe4fa`,"--st-black":`#16294a`,"--st-white":`#eaf2fb`,"--ui-accent":`#35619a`,"--bd-radius":`16px`},defs:`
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
      ${[1,2,4,5,7,8,10,12,13].map(function(e){return[1,2,4,5,7,8,10,12,13].map(function(t){return`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="1.5"/>`;}).join(``);}).join(``)}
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
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#9faeee" stroke-width="1.1" opacity=".3"/>`,lineStroke:`#7c90dc`,lineW:.95,lineOpacity:.44,starFill:`#dbe4ff`,starR:3.1,starOpacity:.75,stone:{blackGlaze:`#d8deff`,blackBounce:`#4a54c0`,whiteBounce:`#a4aee8`,lastRing:`#cfd8ff`},css:``,boardMotion:{name:`银河漂移`,desc:`一条斜向的星河光带在夜空中缓缓游过`,css:function(){return`
#board .blue-midnight-milky{animation:blue-midnight-drift 12s ease-in-out infinite}
@keyframes blue-midnight-drift{
  0%  {transform:translate(-120px,-70px);opacity:.55}
  50% {transform:translate(90px,52px);opacity:1}
  100%{transform:translate(-120px,-70px);opacity:.55}
}
@media (prefers-reduced-motion:reduce){#board .blue-midnight-milky{animation:none}}
`;}}}),n({id:`blue-enamel`,name:`蓝调 · 珐琅青花`,swatch:`#3567c4`,pageBg:`#0a1228`,vars:{"--bd-bg":`#16367a`,"--bd-line":`#a8c4f0`,"--bd-star":`#eef3ff`,"--st-black":`#0e2450`,"--st-white":`#f2f6ff`,"--ui-accent":`#3567c4`,"--bd-radius":`16px`},defs:`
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
            <rect x="8" y="8" width="604" height="604" rx="11" fill="none" stroke="#6f96e0" stroke-width=".9" opacity=".28"/>`,lineStroke:`#b4ccf2`,lineW:1.1,lineOpacity:.5,starFill:`#eef3ff`,starR:3.5,starOpacity:.9,stone:{blackGlaze:`#e0ecff`,blackBounce:`#3a68e0`,whiteBounce:`#a8c2f4`,lastRing:`#e4eeff`,blackGlazeOpacity:.82},css:``,boardMotion:{name:`釉光横扫`,desc:`器面上的高光带从左到右缓缓扫过`,css:function(){return`
#board .blue-enamel-glaze{transform-box:fill-box;transform-origin:center;animation:blue-enamel-sheen 14s ease-in-out infinite alternate}
@keyframes blue-enamel-sheen{
  from{transform:translateX(-46px)}
  to  {transform:translateX(46px)}
}
@media (prefers-reduced-motion:reduce){#board .blue-enamel-glaze{animation:none}}
`;}}}),n({id:`blue-rimlight`,name:`蓝调 · 边缘光夜航`,swatch:`#4d8fd6`,pageBg:`#050a14`,vars:{"--bd-bg":`#17334d`,"--bd-line":`#7fb0dc`,"--bd-star":`#cfe6fa`,"--st-black":`#132538`,"--st-white":`#e9f2fa`,"--ui-accent":`#33689e`,"--bd-radius":`16px`},defs:`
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
      ${[0,1,3,4,5,7,9,10,11,13,14].map(function(e){return[0,1,3,4,5,7,9,10,11,13,14].map(function(t){return`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="1.6"/>`;}).join(``);}).join(``)}
    </g>
    <g fill="none" stroke="#8fb4cf" stroke-width=".5" opacity=".4">
      ${[2,6,8,12].map(function(e){return[2,6,8,12].map(function(t){return`<circle cx="${46+528/14*e}" cy="${46+528/14*t}" r="2.6"/>`;}).join(``);}).join(``)}
    </g>`,stone:{shadowOpacity:.3,blackEdge:`rgba(30,70,115,.6)`,blackGlaze:`#dcefff`,blackGlazeOpacity:.6,blackBounce:`#7aa8cc`,blackBounceOpacity:.42,whiteEdge:`rgba(80,130,175,.55)`,whiteBounce:`#a8c8dd`,whiteBounceOpacity:.6,lastRing:`#2c5578`},css:`
`});}(),c=[],function(){var e=`bronze`,t=function(t){return`${e}-${t}`;};c.push({id:e,name:`青铜锈绿 · 出土铜镜`,swatch:`#2a4a3f`,pageBg:`#141f1b`,vars:{"--bd-bg":`#2a4a3f`,"--bd-line":`#8a7a3a`,"--bd-star":`#b89a4a`,"--st-black":`#14141a`,"--st-white":`#ece3cc`,"--ui-accent":`#8a7a3a`,"--bd-radius":`14px`},defs:`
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
    `,lineStroke:`#8a7a3a`,lineW:1.3,lineOpacity:.78,starFill:`#b89a4a`,starR:3.2,stone:function(e){var n=e.x,r=e.y,i=e.r,a=e.player,o=e.isLast,s=e.isWin,c=`<circle cx="${n}" cy="${r}" r="${i}" fill="url(#${t(a===1?`blackStone`:`whiteStone`)})" stroke="${a===1?`#08080c`:`#8a7442`}" stroke-width="0.8" stroke-opacity=".7"/>`;return o&&(c+=`<circle cx="${n}" cy="${r}" r="${i+1.8}" fill="none" stroke="#d4af5a" stroke-width="1" opacity=".6"/>`),s&&(c+=`<circle cx="${n}" cy="${r}" r="${i+3.2}" fill="none" stroke="#e8c870" stroke-width="1.6" opacity=".95"/>`),c;}});}(),l=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,l.push(t);}};},t=[[3,3],[3,11],[11,3],[11,11],[7,7]],n=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},r=e(`pencil-forest`),i=r.P,o=r.Q,s=r.push;s({name:`彩铅 · 森林厚涂`,swatch:`#6f9b4e`,pageBg:`#20241a`,vars:{"--bd-bg":`#d9c49a`,"--bd-line":`#3f3423`,"--bd-star":`#3a3020`,"--st-black":`#2f3226`,"--st-white":`#f3ead6`,"--ui-accent":`#6f9b4e`,"--bd-radius":`18px`},defs:`
        <pattern id="${i(`kraft`)}" width="34" height="34" patternUnits="userSpaceOnUse">
          <rect width="34" height="34" fill="#d9c49a"/>
          <path d="M0 11H34M0 25H34" stroke="#bfa476" stroke-width=".7" opacity=".55"/>
          <path d="M9 0V34M23 0V34" stroke="#e3d0a8" stroke-width=".5" opacity=".45"/>
          <path d="M2 4h5M20 30h6" stroke="#b1935f" stroke-width="1" opacity=".3"/>
        </pattern>
        <pattern id="${i(`hatchA`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <path d="M0 0V9" stroke="#6f9b4e" stroke-width="3" opacity=".34"/>
        </pattern>
        <pattern id="${i(`hatchB`)}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(17)">
          <path d="M0 0V10" stroke="#c8892f" stroke-width="2.4" opacity=".26"/>
        </pattern>
        <pattern id="${i(`hatchC`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-63)">
          <path d="M0 0V13" stroke="#4f7f3c" stroke-width="2" opacity=".2"/>
        </pattern>
        <pattern id="${i(`hatchD`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
          <path d="M0 0V16" stroke="#8b6f3e" stroke-width="1.2" opacity=".18"/>
        </pattern>
        <filter id="${i(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" seed="7" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".16" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${i(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="13" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${i(`edge`)}" x="-14%" y="-14%" width="128%" height="128%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="5.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${i(`crayon`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="31" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="3" result="g"/>
          <feColorMatrix in="g" type="saturate" values="0" result="gg"/>
          <feComponentTransfer in="gg" result="ga"><feFuncA type="linear" slope=".34" intercept=".72"/></feComponentTransfer>
          <feComposite in="d" in2="ga" operator="in"/>
        </filter>
        <radialGradient id="${o(`blk`)}" cx="34%" cy="24%" r="78%">
          <stop offset="0" stop-color="#7d8272"/><stop offset=".3" stop-color="#4b5044"/>
          <stop offset=".68" stop-color="#31362b"/><stop offset="1" stop-color="#1d2018"/>
        </radialGradient>
        <radialGradient id="${o(`wht`)}" cx="34%" cy="24%" r="78%">
          <stop offset="0" stop-color="#fffdf4"/><stop offset=".32" stop-color="#f6efd9"/>
          <stop offset=".68" stop-color="#ddceac"/><stop offset="1" stop-color="#b0a07c"/>
        </radialGradient>
      `,boardFill:`url(#${i(`kraft`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${i(`hatchA`)})" opacity=".72"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${i(`hatchB`)})" opacity=".6"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${i(`hatchC`)})" opacity=".55"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${i(`hatchD`)})" opacity=".5"/>
        <ellipse class="${i(`glow`)}" cx="170" cy="200" rx="300" ry="240" fill="#fff3c4" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${i(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="15" fill="none" stroke="#6b5738" stroke-width="5.5" filter="url(#${i(`edge`)})" opacity=".95"/>
        <rect x="14" y="14" width="592" height="592" rx="11" fill="none" stroke="#f2e4bf" stroke-width="2" filter="url(#${i(`wob`)})" opacity=".7"/>
      `,lineStroke:`#3f3423`,lineW:1.9,lineOpacity:.8,lineFilter:i(`wob`),starFill:`#3a3020`,starR:4.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#2f2717" stroke-width="3.4" filter="url(#${i(`wob`)})" opacity=".85"/>
        <path d="M46 46H574V574H46Z" fill="none" stroke="#f6e9c6" stroke-width="1.1" filter="url(#${i(`wob`)})" opacity=".55"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player,s=e.isLast,c=`url(#${o(a===1?`blk`:`wht`)})`,l=a===1?`#241f16`:`#9c8b64`,u=`<circle cx="${t}" cy="${n}" r="${r}" fill="${c}"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${i(a===1?`hatchC`:`hatchB`)})" opacity=".3"/><path d="M${t-r*.62} ${n-r*.5}A${r*.92} ${r*.92} 0 0 1 ${t+r*.2} ${n-r*.78}" fill="none" stroke="#fff6dc" stroke-width="${r*.17}" stroke-linecap="round" opacity="${a===1?`.42`:`.72`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${l}" stroke-width="${r*.13}" filter="url(#${i(`crayon`)})"/>`;return s&&(u+=`<circle class="${i(`pulse`)}" cx="${t}" cy="${n}" r="${r*.78}" fill="none" stroke="#ffcf4d" stroke-width="${r*.17}"/>`),u;},css:``,boardMotions:[{id:`bmo-pencil-forest`,name:`光晕漂移`,desc:`一团透过树冠的光在纸面上缓慢游走`,css:function(){return`
        @keyframes ${i(`glowmove`)} {
          0%   { transform: translate(-150px, 90px) }
          100% { transform: translate(430px, -40px) }
        }
        #board .${i(`glow`)} { animation: ${i(`glowmove`)} 15s ease-in-out infinite alternate; }
        ${n(`#board .${i(`glow`)}`)}
      `;}}],stoneMotions:[{id:`smo-pencil-forest`,name:`当前手蜡笔脉冲`,desc:`最后一手外圈一圈蜡笔色反复胀开（常驻）`,css:function(){return`
        @keyframes ${i(`pulse`)} {
          0%   { transform: scale(.66); opacity: .9 }
          70%  { transform: scale(1.75); opacity: 0 }
          100% { transform: scale(1.75); opacity: 0 }
        }
        #board #stones .${i(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${i(`pulse`)} 1.5s ease-out infinite;
        }
        ${n(`#board #stones .${i(`pulse`)}`)}
      `;}}]});var c=e(`pencil-berry`),u=c.P,d=c.Q,f=c.push;f({name:`彩铅 · 甜点奶油`,swatch:`#e08aa0`,pageBg:`#2c2124`,vars:{"--bd-bg":`#fbeedd`,"--bd-line":`#a9765f`,"--bd-star":`#c9808f`,"--st-black":`#5a3f45`,"--st-white":`#fffaf0`,"--ui-accent":`#e08aa0`,"--bd-radius":`20px`},defs:`
        <pattern id="${u(`paper`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#fbeedd"/>
          <path d="M0 7H24M0 18H24" stroke="#e8d3b8" stroke-width=".5" opacity=".5"/>
          <path d="M12 0V24" stroke="#f1e0c8" stroke-width=".45" opacity=".45"/>
        </pattern>
        <pattern id="${u(`ring`)}" width="19" height="19" patternUnits="userSpaceOnUse">
          <path d="M9.5 2.5a3 3 0 1 0 .001 0M9.5 7.2a2 2 0 1 0 .001 0" fill="none" stroke="#e894aa" stroke-width="3" opacity=".34"/>
        </pattern>
        <pattern id="${u(`swirl`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M3 21c0-8 4-12 9-12s9 4 9 12" fill="none" stroke="#a8cbe0" stroke-width="3" opacity=".28"/>
        </pattern>
        <pattern id="${u(`hatch`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V9" stroke="#dd9db0" stroke-width="2.6" opacity=".2"/>
        </pattern>
        <filter id="${u(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="19" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${u(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="9" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${u(`soft`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="23" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${u(`lace`)}" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency=".12" numOctaves="2" seed="6" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${d(`blk`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#9c7a78"/><stop offset=".3" stop-color="#6d4f52"/>
          <stop offset=".7" stop-color="#543b41"/><stop offset="1" stop-color="#3a2830"/>
        </radialGradient>
        <radialGradient id="${d(`wht`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#fff6ef"/>
          <stop offset=".72" stop-color="#f4dddc"/><stop offset="1" stop-color="#d9b7b8"/>
        </radialGradient>
      `,boardFill:`url(#${u(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${u(`ring`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${u(`swirl`)})" opacity=".7"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${u(`hatch`)})" opacity=".6"/>
        <circle class="${u(`berry`)}" style="--i:0" cx="120" cy="120" r="9" fill="#f2a9b8" opacity=".45"/>
        <circle class="${u(`berry`)}" style="--i:1" cx="500" cy="150" r="7" fill="#a8cbe0" opacity=".45"/>
        <circle class="${u(`berry`)}" style="--i:2" cx="140" cy="500" r="8" fill="#f5cf94" opacity=".45"/>
        <circle class="${u(`berry`)}" style="--i:3" cx="510" cy="500" r="6" fill="#b7dca6" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" rx="20" filter="url(#${u(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="16" fill="none" stroke="#e08aa0" stroke-width="5" filter="url(#${u(`lace`)})" opacity=".9" stroke-dasharray="9 4"/>
        <rect x="15" y="15" width="590" height="590" rx="13" fill="none" stroke="#b8768a" stroke-width="1.6" filter="url(#${u(`wob`)})" opacity=".7"/>
      `,lineStroke:`#b07e66`,lineW:1.15,lineOpacity:.66,lineFilter:u(`wob`),starFill:`#c9808f`,starR:3.6,gridExtra:t.map(function(e){var t=a(e,2),n=t[0];return`<circle cx="${46+528/14*t[1]}" cy="${46+528/14*n}" r="8.2" fill="none" stroke="#e6a7b6" stroke-width="1.2" opacity=".55"/>`;}).join(``),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`url(#${d(i===1?`blk`:`wht`)})`,s=i===1?`#4a3237`:`#c08e97`,c=`<circle cx="${t}" cy="${n}" r="${r}" fill="${o}" filter="url(#${u(`soft`)})"/><circle cx="${t}" cy="${n}" r="${r*.74}" fill="url(#${u(`ring`)})" opacity="${i===1?`.22`:`.4`}"/><ellipse cx="${t-r*.34}" cy="${n-r*.36}" rx="${r*.3}" ry="${r*.21}" fill="#fff" opacity="${i===1?`.3`:`.85`}" transform="rotate(-32 ${t-r*.34} ${n-r*.36})"/><circle cx="${t-r*.52}" cy="${n-r*.52}" r="${r*.1}" fill="#fff" opacity="${i===1?`.45`:`.95`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${s}" stroke-width="${r*.1}" opacity=".8"/>`;return a&&(c+=`<circle class="${u(`pulse`)}" cx="${t}" cy="${n}" r="${r*.82}" fill="none" stroke="#ff9fb6" stroke-width="${r*.16}" stroke-dasharray="${r*.5} ${r*.3}"/>`),c;},css:``,boardMotions:[{id:`bmo-pencil-berry`,name:`糖粒浮动`,desc:`四颗糖珠各自缓慢浮游，按索引错开相位`,css:function(){return`
        /* 四颗各走各的：同步平移会一眼看成"整块板在动"。
           位移收到 5px 以内、周期 14s —— 背景级的动，不抢棋。 */
        @keyframes ${u(`float`)} {
          0%,100% { transform: translate(0,0) }
          25%     { transform: translate(3px,-4px) }
          50%     { transform: translate(5px,1px) }
          75%     { transform: translate(2px,4px) }
        }
        #board .${u(`berry`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${u(`float`)} 14s ease-in-out infinite;
          animation-delay: calc(var(--i) * -3.7s);
        }
        ${n(`#board .${u(`berry`)}`)}
      `;}}],stoneMotions:[{id:`smo-pencil-berry`,name:`当前手糖霜脉冲 · 自转`,desc:`最后一手的虚线圈一边胀开一边转（常驻）`,css:function(){return`
        @keyframes ${u(`spin`)} { to { transform: rotate(360deg) } }
        @keyframes ${u(`pulse`)} {
          0%   { transform: scale(.7); opacity: .95 }
          100% { transform: scale(1.9); opacity: 0 }
        }
        #board #stones .${u(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${u(`pulse`)} 1.6s ease-out infinite, ${u(`spin`)} 5s linear infinite;
        }
        ${n(`#board #stones .${u(`pulse`)}`)}
      `;}}]});var p=e(`pencil-mint`),m=p.P,h=p.Q,g=p.push;g({name:`彩铅 · 薄荷花园`,swatch:`#5fa98a`,pageBg:`#1e2823`,vars:{"--bd-bg":`#dfe4d6`,"--bd-line":`#4b6553`,"--bd-star":`#3f6b52`,"--st-black":`#31463c`,"--st-white":`#f7f7ee`,"--ui-accent":`#5fa98a`,"--bd-radius":`16px`},defs:`
        <pattern id="${m(`card`)}" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#dfe4d6"/>
          <path d="M0 14H28" stroke="#c8d0bc" stroke-width=".6" opacity=".5"/>
          <path d="M14 0V28" stroke="#eef1e6" stroke-width=".5" opacity=".5"/>
          <path d="M3 24h4M21 5h4" stroke="#b9c2ae" stroke-width=".9" opacity=".4"/>
        </pattern>
        <pattern id="${m(`fineA`)}" width="5.5" height="5.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)">
          <path d="M0 0V5.5" stroke="#5fa98a" stroke-width="1.1" opacity=".38"/>
        </pattern>
        <pattern id="${m(`fineB`)}" width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
          <path d="M0 0V6.5" stroke="#8ba86a" stroke-width="1" opacity=".3"/>
        </pattern>
        <pattern id="${m(`fineC`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(84)">
          <path d="M0 0V12" stroke="#3f6b52" stroke-width=".9" opacity=".2"/>
        </pattern>
        <filter id="${m(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.05" numOctaves="3" seed="27" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".12" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${m(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="17" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${m(`pencil`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="41" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${h(`blk`)}" cx="34%" cy="25%" r="78%">
          <stop offset="0" stop-color="#77907f"/><stop offset=".32" stop-color="#4b6455"/>
          <stop offset=".7" stop-color="#33473c"/><stop offset="1" stop-color="#22322a"/>
        </radialGradient>
        <radialGradient id="${h(`wht`)}" cx="34%" cy="25%" r="78%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f7f8ee"/>
          <stop offset=".7" stop-color="#e0e5d4"/><stop offset="1" stop-color="#bcc4ab"/>
        </radialGradient>
      `,boardFill:`url(#${m(`card`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${m(`fineA`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${m(`fineB`)})" opacity=".75"/>
        <rect x="0" y="0" width="620" height="620" rx="16" fill="url(#${m(`fineC`)})" opacity=".6"/>
        <path d="M96 96c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M494 96c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M96 494c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M494 494c0-30 30-30 30 0s-30 30-30 0Z" fill="none" stroke="#7fae7a" stroke-width="1.3" opacity=".5"/>
        <path d="M310 84c22-14 40-6 44 10-18 8-36 4-44-10Z" fill="#8fc188" opacity=".45"/>
        <path d="M310 536c22 14 40 6 44-10-18-8-36-4-44 10Z" fill="#8fc188" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" rx="16" filter="url(#${m(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="11" fill="none" stroke="#3f6b52" stroke-width="4.6" filter="url(#${m(`wob`)})"/>
        <rect x="14.5" y="14.5" width="591" height="591" rx="8" fill="none" stroke="#f4f7ea" stroke-width="2" filter="url(#${m(`wob`)})" opacity=".85"/>
        <rect x="19" y="19" width="582" height="582" rx="6" fill="none" stroke="#6f9a7c" stroke-width="1" filter="url(#${m(`wob`)})" opacity=".6"/>
      `,lineStroke:`#4b6553`,lineW:1,lineOpacity:.72,lineFilter:m(`wob`),starFill:`#3f6b52`,starR:3.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#2f5340" stroke-width="2.6" filter="url(#${m(`wob`)})" opacity=".9"/>
        <path d="M51 51H569V569H51Z" fill="none" stroke="#ffffff" stroke-width="1" filter="url(#${m(`wob`)})" opacity=".7"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`<circle cx="${t}" cy="${n}" r="${r}" fill="${`url(#${h(i===1?`blk`:`wht`)})`}" filter="url(#${m(`pencil`)})"/><circle cx="${t}" cy="${n}" r="${r*.8}" fill="url(#${m(i===1?`fineA`:`fineB`)})" opacity=".55"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="none"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#24382c" stroke-width="${r*.1}" filter="url(#${m(`pencil`)})"/><circle cx="${t}" cy="${n}" r="${r-r*.16}" fill="none" stroke="#ffffff" stroke-width="${r*.035}" opacity="${i===1?`.55`:`.9`}"/><path d="M${t-r*.5} ${n-r*.58}q${r*.5} -${r*.34} ${r*.95} 0" fill="none" stroke="#fff" stroke-width="${r*.1}" stroke-linecap="round" opacity="${i===1?`.35`:`.8`}"/>`;return a&&(o+=`<circle class="${m(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#8fe0b4" stroke-width="${r*.14}"/>`),o;},css:`
        @keyframes ${m(`pulse`)} {
          0%   { transform: scale(.75); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        @keyframes ${m(`line`)} { to { stroke-dashoffset: -289.02628 } }
        #board #stones .${m(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${m(`pulse`)} 1.5s ease-out infinite;
        }
      `});var _=e(`pencil-sky`),v=_.P,y=_.Q,b=_.push;b({name:`彩铅 · 晴空叠涂`,swatch:`#5b93d6`,pageBg:`#1b2436`,vars:{"--bd-bg":`#e8eef7`,"--bd-line":`#3f5f92`,"--bd-star":`#3f6fb5`,"--st-black":`#2f4a70`,"--st-white":`#fbfcff`,"--ui-accent":`#5b93d6`,"--bd-radius":`22px`},defs:`
        <pattern id="${v(`wc`)}" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#e8eef7"/>
          <path d="M0 15H30" stroke="#cfdaeb" stroke-width=".8" opacity=".55"/>
          <path d="M15 0V30" stroke="#f4f8ff" stroke-width=".7" opacity=".55"/>
          <path d="M4 25a3 3 0 0 1 4-4" fill="none" stroke="#c2cfe4" stroke-width="1" opacity=".5"/>
        </pattern>
        <pattern id="${v(`lay1`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <ellipse cx="7" cy="7" rx="6" ry="9" fill="#5b93d6" opacity=".16"/>
        </pattern>
        <pattern id="${v(`lay2`)}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(47)">
          <ellipse cx="9" cy="9" rx="8" ry="6" fill="#8fc0ea" opacity=".2"/>
        </pattern>
        <pattern id="${v(`lay3`)}" width="26" height="26" patternUnits="userSpaceOnUse">
          <ellipse cx="13" cy="13" rx="11" ry="8" fill="#ffd97a" opacity=".13"/>
        </pattern>
        <pattern id="${v(`hatch`)}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(62)">
          <path d="M0 0V7" stroke="#4a7fc4" stroke-width="1.6" opacity=".22"/>
        </pattern>
        <filter id="${v(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".4" numOctaves="4" seed="5" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".14" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${v(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="29" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${v(`mix`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="3" seed="11" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${v(`cloud`)}" x="-60%" y="-60%" width="220%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="3" seed="8" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="42" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feGaussianBlur in="d" stdDeviation="13" result="b"/>
          <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="15" result="m"/>
          <feColorMatrix in="m" type="saturate" values="0" result="mm"/>
          <feComponentTransfer in="mm" result="ma"><feFuncA type="linear" slope=".55" intercept=".5"/></feComponentTransfer>
          <feComposite in="b" in2="ma" operator="in"/>
        </filter>
        <radialGradient id="${y(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6f8cb8"/><stop offset=".32" stop-color="#456596"/>
          <stop offset=".7" stop-color="#2f4a74"/><stop offset="1" stop-color="#20334f"/>
        </radialGradient>
        <radialGradient id="${y(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#f9fbff"/>
          <stop offset=".72" stop-color="#dfe8f7"/><stop offset="1" stop-color="#b6c6e0"/>
        </radialGradient>
      `,boardFill:`url(#${v(`wc`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${v(`lay1`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${v(`lay2`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${v(`lay3`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${v(`hatch`)})" opacity=".55"/>
        <path class="${v(`cloud`)}" d="M60 190c26-30 70-26 84-4 16-22 58-20 68 6 20-8 44 10 38 30-8 22-52 24-96 18-52-6-108-20-94-50Z" fill="#ffffff" opacity=".85" filter="url(#${v(`cloud`)})"/>
        <path class="${v(`cloud`)}" d="M300 130c22-26 60-22 72-3 14-19 50-17 58 5 17-7 38 8 33 26-7 19-45 21-83 16-45-5-92-17-80-44Z" fill="#eef5ff" opacity=".8" filter="url(#${v(`cloud`)})"/>
        <path class="${v(`cloud2`)}" d="M320 430c24-28 66-24 78-4 15-20 54-18 64 6 18-8 40 9 35 28-8 20-48 22-90 17-48-6-100-19-87-47Z" fill="#ffffff" opacity=".7" filter="url(#${v(`cloud`)})"/>
        <path class="${v(`cloud2`)}" d="M40 470c22-26 58-22 70-3 13-18 48-16 56 5 16-7 36 8 31 25-7 18-43 20-80 15-43-5-88-16-77-42Z" fill="#eef5ff" opacity=".65" filter="url(#${v(`cloud`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="22" filter="url(#${v(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="18" fill="none" stroke="#3f6fb5" stroke-width="5" filter="url(#${v(`wob`)})" opacity=".92"/>
        <path d="M20 46c14-16 34-14 42-2 10-12 30-10 34 4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
        <path d="M520 590c14-16 34-14 42-2" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      `,lineStroke:`#3f5f92`,lineW:1.35,lineOpacity:.7,lineFilter:v(`wob`),starFill:`#3f6fb5`,starR:3.3,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`<circle cx="${t}" cy="${n}" r="${r}" fill="${`url(#${y(i===1?`blk`:`wht`)})`}" filter="url(#${v(`mix`)})"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${v(i===1?`lay2`:`lay3`)})" opacity=".8"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${v(`hatch`)})" opacity=".5"/><ellipse cx="${t-r*.3}" cy="${n-r*.32}" rx="${r*.34}" ry="${r*.2}" fill="#fff" opacity="${i===1?`.35`:`.9`}" transform="rotate(-35 ${t-r*.3} ${n-r*.32})"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#2f6fc4" stroke-width="${r*.12}" filter="url(#${v(`mix`)})" opacity=".9"/><circle cx="${t}" cy="${n}" r="${r*.84}" fill="none" stroke="#ffffff" stroke-width="${r*.04}" opacity=".5"/>`;return a&&(o+=`<circle class="${v(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#3f86e0" stroke-width="${r*.16}"/>`),o;},css:`
        @keyframes ${v(`drift`)} {
          0%   { transform: translate(-120px, 40px) }
          100% { transform: translate(420px, -30px) }
        }
        @keyframes ${v(`drift2`)} {
          0%   { transform: translate(140px, -60px) }
          100% { transform: translate(-360px, 50px) }
        }
        @keyframes ${v(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.8); opacity: 0 }
        }
        #board .${v(`cloud`)}  { animation: ${v(`drift`)} 21s ease-in-out infinite alternate; }
        #board .${v(`cloud2`)} { animation: ${v(`drift2`)} 27s ease-in-out infinite alternate; }
        #board #stones .${v(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${v(`pulse`)} 1.5s ease-out infinite;
        }
      `});var x=e(`pencil-candy`),S=x.P,C=x.Q,w=x.push;w({name:`彩铅 · 糖果糖球`,swatch:`#f2879f`,pageBg:`#2a1f2b`,vars:{"--bd-bg":`#fdf6f0`,"--bd-line":`#9a6b7e`,"--bd-star":`#e0748f`,"--st-black":`#5d3a58`,"--st-white":`#fff8fb`,"--ui-accent":`#f2879f`,"--bd-radius":`22px`},defs:`
        <pattern id="${S(`pad`)}" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#fdf6f0"/>
          <path d="M0 10H20" stroke="#efe0d6" stroke-width=".45" opacity=".55"/>
          <path d="M10 0V20" stroke="#f6eae2" stroke-width=".4" opacity=".5"/>
        </pattern>
        <pattern id="${S(`candy1`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <circle cx="4" cy="4" r="3" fill="#f24f7a" opacity=".3"/>
          <circle cx="11" cy="11" r="2.4" fill="#ffb02e" opacity=".3"/>
        </pattern>
        <pattern id="${S(`candy2`)}" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.4" fill="#3fc1b6" opacity=".26"/>
          <circle cx="16" cy="15" r="2.6" fill="#9b6fe0" opacity=".26"/>
          <circle cx="3" cy="17" r="2" fill="#ffd94a" opacity=".3"/>
        </pattern>
        <pattern id="${S(`fine`)}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V5" stroke="#e093ab" stroke-width=".9" opacity=".3"/>
        </pattern>
        <filter id="${S(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="37" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".09" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${S(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="3" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${S(`sugar`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.9" numOctaves="2" seed="47" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <linearGradient id="${C(`sheen`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffd9e6" stop-opacity=".75"/>
          <stop offset=".5" stop-color="#fffbe8" stop-opacity=".25"/>
          <stop offset="1" stop-color="#a8e4f0" stop-opacity=".6"/>
        </linearGradient>
        <radialGradient id="${C(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#b07ea4"/><stop offset=".3" stop-color="#835076"/>
          <stop offset=".7" stop-color="#613a58"/><stop offset="1" stop-color="#432840"/>
        </radialGradient>
        <radialGradient id="${C(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".32" stop-color="#fff6fa"/>
          <stop offset=".7" stop-color="#f7dbec"/><stop offset="1" stop-color="#d5aec7"/>
        </radialGradient>
      `,boardFill:`url(#${S(`pad`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${S(`candy1`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${S(`candy2`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="22" fill="url(#${S(`fine`)})" opacity=".7"/>
        <ellipse class="${S(`sheen`)}" cx="150" cy="200" rx="300" ry="230" fill="url(#${C(`sheen`)})" opacity=".35"/>
        <rect x="0" y="0" width="620" height="620" rx="22" filter="url(#${S(`grain`)})" opacity=".5" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="18" fill="none" stroke="#f2879f" stroke-width="5.4" filter="url(#${S(`wob`)})"/>
        <rect x="15.5" y="15.5" width="589" height="589" rx="14" fill="none" stroke="#ffd94a" stroke-width="2.2" filter="url(#${S(`wob`)})" opacity=".85"/>
        <circle cx="34" cy="34" r="4" fill="#3fc1b6" opacity=".7"/>
        <circle cx="586" cy="34" r="4" fill="#9b6fe0" opacity=".7"/>
        <circle cx="34" cy="586" r="4" fill="#ffb02e" opacity=".7"/>
        <circle cx="586" cy="586" r="4" fill="#f24f7a" opacity=".7"/>
      `,lineStroke:`#9a6b7e`,lineW:1.05,lineOpacity:.68,lineFilter:S(`wob`),starFill:`#e0748f`,starR:3.5,gridExtra:t.map(function(e){var t=a(e,2),n=t[0],r=46+528/14*t[1],i=46+528/14*n;return`<path d="M${r} ${i-7.5}L${r+2.2} ${i-2.2}L${r+7.5} ${i}L${r+2.2} ${i+2.2}L${r} ${i+7.5}L${r-2.2} ${i+2.2}L${r-7.5} ${i}L${r-2.2} ${i-2.2}Z" fill="#e0748f" opacity=".5"/>`;}).join(``),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`url(#${C(i===1?`blk`:`wht`)})`,s=i===1?`#3f2440`:`#c07fa2`,c=`<circle cx="${t}" cy="${n}" r="${r}" fill="${o}" filter="url(#${S(`sugar`)})"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${S(i===1?`candy2`:`candy1`)})" opacity=".5"/><ellipse cx="${t-r*.34}" cy="${n-r*.34}" rx="${r*.3}" ry="${r*.2}" fill="#fff" opacity="${i===1?`.42`:`.95`}" transform="rotate(-38 ${t-r*.34} ${n-r*.34})"/><circle cx="${t-r*.56}" cy="${n-r*.54}" r="${r*.09}" fill="#fff" opacity="${i===1?`.55`:`.95`}"/><circle cx="${t+r*.4}" cy="${n+r*.46}" r="${r*.065}" fill="#fff" opacity=".5"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${s}" stroke-width="${r*.1}" filter="url(#${S(`sugar`)})"/>`;return a&&(c+=`<circle class="${S(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#ff7ea6" stroke-width="${r*.15}"/>`),c;},css:`
        @keyframes ${S(`sheenmove`)} {
          0%   { transform: translate(-160px, 60px) scale(1) }
          100% { transform: translate(400px, -40px) scale(1.15) }
        }
        @keyframes ${S(`pulse`)} {
          0%   { transform: scale(.7); opacity: 1 }
          100% { transform: scale(1.9); opacity: 0 }
        }
        #board .${S(`sheen`)} { animation: ${S(`sheenmove`)} 13s ease-in-out infinite alternate; }
        #board #stones .${S(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${S(`pulse`)} 1.4s ease-out infinite;
        }
      `});var T=e(`pencil-stationer`),E=T.P,D=T.Q,O=T.push;O({name:`彩铅 · 文具手账`,swatch:`#4f6fd0`,pageBg:`#20222b`,vars:{"--bd-bg":`#eff2f7`,"--bd-line":`#54617e`,"--bd-star":`#3f5390`,"--st-black":`#333c52`,"--st-white":`#fafbff`,"--ui-accent":`#4f6fd0`,"--bd-radius":`12px`},defs:`
        <pattern id="${E(`note`)}" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#eff2f7"/>
          <path d="M0 7H22M0 16H22" stroke="#ccd6e6" stroke-width=".5" opacity=".55"/>
          <path d="M8 0V22M19 0V22" stroke="#e4eaf4" stroke-width=".4" opacity=".5"/>
        </pattern>
        <pattern id="${E(`pale`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
          <path d="M0 0V11" stroke="#4f6fd0" stroke-width="2.4" opacity=".16"/>
        </pattern>
        <pattern id="${E(`pale2`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(41)">
          <path d="M0 0V13" stroke="#7a8fbf" stroke-width="1.8" opacity=".16"/>
        </pattern>
        <linearGradient id="${E(`vign`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3d4a72" stop-opacity=".26"/>
          <stop offset=".38" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset=".62" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset="1" stop-color="#3d4a72" stop-opacity=".3"/>
        </linearGradient>
        <linearGradient id="${E(`vign2`)}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#3d4a72" stop-opacity=".22"/>
          <stop offset=".32" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset=".68" stop-color="#3d4a72" stop-opacity="0"/>
          <stop offset="1" stop-color="#3d4a72" stop-opacity=".26"/>
        </linearGradient>
        <filter id="${E(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="53" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${E(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".038" numOctaves="2" seed="21" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${E(`hard`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="59" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.15" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${D(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#7b87a5"/><stop offset=".32" stop-color="#4d5871"/>
          <stop offset=".7" stop-color="#374158"/><stop offset="1" stop-color="#252c3d"/>
        </radialGradient>
        <radialGradient id="${D(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".36" stop-color="#f8faff"/>
          <stop offset=".72" stop-color="#e2e8f4"/><stop offset="1" stop-color="#b9c3d8"/>
        </radialGradient>
      `,boardFill:`url(#${E(`note`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${E(`pale`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${E(`pale2`)})" opacity=".75"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${E(`vign`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="12" fill="url(#${E(`vign2`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="12" filter="url(#${E(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="8" fill="none" stroke="#3f5390" stroke-width="3.6" filter="url(#${E(`wob`)})"/>
        <rect x="15" y="15" width="590" height="590" rx="6" fill="none" stroke="#8d9dc4" stroke-width="1.4" filter="url(#${E(`wob`)})" opacity=".8"/>
        <path d="M52 32h64M52 588h64M452 32h64M452 588h64" stroke="#4f6fd0" stroke-width="1.6" opacity=".35" filter="url(#${E(`wob`)})"/>
      `,lineStroke:`#54617e`,lineW:1.05,lineOpacity:.72,lineFilter:E(`wob`),starFill:`#3f5390`,starR:3.2,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#3b4a78" stroke-width="2.2" filter="url(#${E(`wob`)})" opacity=".85"/>
        <path d="M49 49H571V571H49Z" fill="none" stroke="#a9b6d6" stroke-width=".9" filter="url(#${E(`wob`)})" opacity=".7"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`url(#${D(i===1?`blk`:`wht`)})`,s=E(i===1?`pale`:`pale2`),c=`<circle cx="${t}" cy="${n}" r="${r}" fill="${o}" filter="url(#${E(`hard`)})"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${s})" opacity=".7"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#1f2740" stroke-width="${r*.11}" filter="url(#${E(`hard`)})" opacity="${i===1?`.95`:`.55`}"/><circle cx="${t}" cy="${n}" r="${r-r*.18}" fill="none" stroke="#c9d3ea" stroke-width="${r*.03}" opacity="${i===1?`.5`:`.85`}"/><path d="M${t-r*.48} ${n-r*.6}a${r*.72} ${r*.72} 0 0 1 ${r*.9} -.1" fill="none" stroke="#fff" stroke-width="${r*.08}" stroke-linecap="round" opacity="${i===1?`.3`:`.75`}"/>`;return a&&(c+=`<circle class="${E(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#6f8fe8" stroke-width="${r*.14}"/>`),c;},css:`
        @keyframes ${E(`pulse`)} {
          0%   { transform: scale(.74); opacity: .9 }
          100% { transform: scale(1.8); opacity: 0 }
        }
        #board #stones .${E(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${E(`pulse`)} 1.5s ease-out infinite;
        }
      `});var k=e(`pencil-dusk`),A=k.P,j=k.Q,M=k.push;M({name:`彩铅 · 暮色混色`,swatch:`#7d6fb0`,pageBg:`#1c1a26`,vars:{"--bd-bg":`#cec8d6`,"--bd-line":`#4a4360`,"--bd-star":`#453a63`,"--st-black":`#2b2740`,"--st-white":`#efeaf5`,"--ui-accent":`#7d6fb0`,"--bd-radius":`18px`},defs:`
        <pattern id="${A(`pulp`)}" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#cec8d6"/>
          <path d="M0 13H26" stroke="#b8b1c6" stroke-width=".7" opacity=".5"/>
          <path d="M13 0V26" stroke="#ddd8e6" stroke-width=".6" opacity=".5"/>
          <path d="M3 21h6M17 4h5" stroke="#a49cba" stroke-width="1" opacity=".35"/>
        </pattern>
        <pattern id="${A(`mixA`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <ellipse cx="7.5" cy="7.5" rx="6" ry="10" fill="#7d6fb0" opacity=".2"/>
        </pattern>
        <pattern id="${A(`mixB`)}" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(52)">
          <ellipse cx="9.5" cy="9.5" rx="8" ry="6" fill="#b0705f" opacity=".18"/>
        </pattern>
        <pattern id="${A(`mixC`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-70)">
          <path d="M0 0V23" stroke="#5f6fa8" stroke-width="5" opacity=".16"/>
        </pattern>
        <pattern id="${A(`hatch`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
          <path d="M0 0V8" stroke="#5b4f80" stroke-width="1.5" opacity=".24"/>
        </pattern>
        <filter id="${A(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="61" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".16" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${A(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="33" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${A(`blend`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="3" seed="67" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${j(`blk`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6d6488"/><stop offset=".32" stop-color="#443d5f"/>
          <stop offset=".7" stop-color="#302b46"/><stop offset="1" stop-color="#201d30"/>
        </radialGradient>
        <radialGradient id="${j(`wht`)}" cx="33%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f1ecf7"/>
          <stop offset=".72" stop-color="#d5cde0"/><stop offset="1" stop-color="#a89fbb"/>
        </radialGradient>
      `,boardFill:`url(#${A(`pulp`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${A(`mixA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${A(`mixB`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${A(`mixC`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${A(`hatch`)})" opacity=".6"/>
        <ellipse cx="450" cy="160" rx="220" ry="170" fill="#e5b96a" opacity=".16"/>
        <ellipse cx="140" cy="470" rx="230" ry="180" fill="#5f6fa8" opacity=".16"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${A(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="13" fill="none" stroke="#453a63" stroke-width="5.2" filter="url(#${A(`wob`)})" opacity=".95"/>
        <rect x="15" y="15" width="590" height="590" rx="10" fill="none" stroke="#e0d4f0" stroke-width="1.5" filter="url(#${A(`wob`)})" opacity=".6"/>
      `,lineStroke:`#4a4360`,lineW:1.3,lineOpacity:.68,lineFilter:A(`wob`),starFill:`#453a63`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`<circle cx="${t}" cy="${n}" r="${r}" fill="${`url(#${j(i===1?`blk`:`wht`)})`}" filter="url(#${A(`blend`)})"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${A(i===1?`mixC`:`mixB`)})" opacity=".85"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${A(`hatch`)})" opacity=".6"/><path d="M${t-r*.6} ${n-r*.46}A${r*.9} ${r*.9} 0 0 1 ${t+r*.12} ${n-r*.8}" fill="none" stroke="#efe6ff" stroke-width="${r*.14}" stroke-linecap="round" opacity="${i===1?`.45`:`.8`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#2a2440" stroke-width="${r*.13}" filter="url(#${A(`blend`)})"/><circle cx="${t}" cy="${n}" r="${r*.82}" fill="none" stroke="#d9cdf0" stroke-width="${r*.035}" opacity=".5"/>`;return a&&(o+=`<circle class="${A(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#ffd270" stroke-width="${r*.15}"/>`),o;},css:`
        @keyframes ${A(`pulse`)} {
          0%   { transform: scale(.72); opacity: .9 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board #stones .${A(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${A(`pulse`)} 1.6s ease-out infinite;
        }
      `});var N=e(`pencil-kraft`),P=N.P,F=N.Q,I=N.push;I({name:`彩铅 · 牛皮单色`,swatch:`#9a7443`,pageBg:`#241d14`,vars:{"--bd-bg":`#c8a476`,"--bd-line":`#5f4a2c`,"--bd-star":`#4d3c22`,"--st-black":`#33291c`,"--st-white":`#efe2c8`,"--ui-accent":`#9a7443`,"--bd-radius":`10px`},defs:`
        <pattern id="${P(`kraft`)}" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#c8a476"/>
          <path d="M0 9H30M0 22H30" stroke="#b08f61" stroke-width=".8" opacity=".5"/>
          <path d="M8 0V30M22 0V30" stroke="#d6b98e" stroke-width=".6" opacity=".45"/>
          <path d="M2 3h7M21 27h7" stroke="#a07d4e" stroke-width="1.2" opacity=".35"/>
        </pattern>
        <pattern id="${P(`paleA`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <path d="M0 0V12" stroke="#8a6a3c" stroke-width="3.4" opacity=".22"/>
        </pattern>
        <pattern id="${P(`paleB`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(44)">
          <path d="M0 0V15" stroke="#6b5228" stroke-width="2" opacity=".18"/>
        </pattern>
        <pattern id="${P(`hair`)}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <path d="M0 0V6" stroke="#7a5c2e" stroke-width=".8" opacity=".28"/>
        </pattern>
        <radialGradient id="${P(`corner`)}" cx="50%" cy="50%" r="72%">
          <stop offset="0" stop-color="#4d3a1c" stop-opacity="0"/>
          <stop offset=".52" stop-color="#4d3a1c" stop-opacity="0"/>
          <stop offset="1" stop-color="#4d3a1c" stop-opacity=".42"/>
        </radialGradient>
        <filter id="${P(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="4" seed="71" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".2" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${P(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="43" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${P(`rip`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" seed="77" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${F(`dark`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6b5a42"/><stop offset=".34" stop-color="#4b3d29"/>
          <stop offset=".72" stop-color="#382d1d"/><stop offset="1" stop-color="#251d12"/>
        </radialGradient>
        <radialGradient id="${F(`lamp`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#fff6e0"/><stop offset=".36" stop-color="#f2e2c4"/>
          <stop offset=".74" stop-color="#dfc79c"/><stop offset="1" stop-color="#b99a6b"/>
        </radialGradient>
      `,boardFill:`url(#${P(`kraft`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${P(`paleA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${P(`paleB`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${P(`hair`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="10" fill="url(#${P(`corner`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="10" filter="url(#${P(`grain`)})" opacity=".65" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="8" fill="none" stroke="#5a462a" stroke-width="2.6" filter="url(#${P(`wob`)})" opacity=".7" stroke-dasharray="26 5 12 5"/>
      `,lineStroke:`#5f4a2c`,lineW:1.45,lineOpacity:.62,lineFilter:P(`wob`),starFill:`#4d3c22`,starR:3.6,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`<circle cx="${t}" cy="${n}" r="${r}" fill="${`url(#${F(i===1?`dark`:`lamp`)})`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${P(i===1?`paleB`:`paleA`)})" opacity=".55"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${P(`hair`)})" opacity=".7"/><path d="M${t-r*.58} ${n-r*.5}A${r*.92} ${r*.92} 0 0 1 ${t+r*.16} ${n-r*.8}" fill="none" stroke="#fff2d6" stroke-width="${r*.13}" stroke-linecap="round" opacity="${i===1?`.35`:`.7`}"/><path d="M${t-r*.66} ${n+r*.52}a${r} ${r} 0 0 0 ${r*1.32} 0" fill="none" stroke="#2a2014" stroke-width="${r*.16}" stroke-linecap="round" opacity="${i===1?`.5`:`.28`}" filter="url(#${P(`rip`)})"/>`;return a&&(o+=`<circle class="${P(`pulse`)}" cx="${t}" cy="${n}" r="${r*.78}" fill="none" stroke="#ffca5c" stroke-width="${r*.16}"/>`),o;},css:`
        @keyframes ${P(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board #stones .${P(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${P(`pulse`)} 1.5s ease-out infinite;
        }
      `});var L=e(`pencil-ocean`),R=L.P,z=L.Q,B=L.push;B({name:`彩铅 · 海盐清透`,swatch:`#3fa8a0`,pageBg:`#17282a`,vars:{"--bd-bg":`#eaf5f6`,"--bd-line":`#4b8a92`,"--bd-star":`#2f8a86`,"--st-black":`#2b5560`,"--st-white":`#fbfefe`,"--ui-accent":`#3fa8a0`,"--bd-radius":`20px`},defs:`
        <pattern id="${R(`draw`)}" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#eaf5f6"/>
          <path d="M0 12H24" stroke="#d3e8ea" stroke-width=".55" opacity=".55"/>
          <path d="M12 0V24" stroke="#f4fbfc" stroke-width=".5" opacity=".55"/>
        </pattern>
        <pattern id="${R(`waveA`)}" width="34" height="17" patternUnits="userSpaceOnUse">
          <path d="M0 13c4-7 12-7 17 0s13 7 17 0" fill="none" stroke="#3fa8a0" stroke-width="2" opacity=".26"/>
        </pattern>
        <pattern id="${R(`waveB`)}" width="46" height="23" patternUnits="userSpaceOnUse" patternTransform="translate(12 5)">
          <path d="M0 17c6-9 16-9 23 0s17 9 23 0" fill="none" stroke="#6fc9d6" stroke-width="2.6" opacity=".22"/>
        </pattern>
        <pattern id="${R(`hatch`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <path d="M0 0V8" stroke="#3fa8a0" stroke-width="1.5" opacity=".24"/>
        </pattern>
        <filter id="${R(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="83" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".1" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${R(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".034" numOctaves="2" seed="57" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${R(`wet`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="91" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${R(`sheen`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
        <radialGradient id="${z(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#6f9bab"/><stop offset=".32" stop-color="#3f6d7c"/>
          <stop offset=".7" stop-color="#2d5462"/><stop offset="1" stop-color="#1e3c47"/>
        </radialGradient>
        <radialGradient id="${z(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#f8feff"/>
          <stop offset=".76" stop-color="#e0f1f4"/><stop offset="1" stop-color="#b8d6dc"/>
        </radialGradient>
      `,boardFill:`url(#${R(`draw`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${R(`waveA`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${R(`waveB`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="20" fill="url(#${R(`hatch`)})" opacity=".75"/>
        <rect class="${R(`sheen`)}" x="-160" y="-160" width="220" height="940" fill="#ffffff" opacity=".4" filter="url(#${R(`sheen`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="20" filter="url(#${R(`grain`)})" opacity=".55" pointer-events="none"/>
      `,frame:`
        <rect x="9" y="9" width="602" height="602" rx="16" fill="none" stroke="#ffffff" stroke-width="5" filter="url(#${R(`wob`)})" opacity=".95"/>
        <rect x="15" y="15" width="590" height="590" rx="13" fill="none" stroke="#3fa8a0" stroke-width="1.8" filter="url(#${R(`wob`)})" opacity=".75"/>
        <path d="M40 620c26-22 60-22 86 0M494 620c26-22 60-22 86 0" fill="none" stroke="#7fd0d8" stroke-width="2.4" opacity=".5"/>
      `,lineStroke:`#4b8a92`,lineW:1.2,lineOpacity:.62,lineFilter:R(`wob`),starFill:`#2f8a86`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`<circle cx="${t}" cy="${n}" r="${r}" fill="${`url(#${z(i===1?`blk`:`wht`)})`}" filter="url(#${R(`wet`)})"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${R(`hatch`)})" opacity="${i===1?`.5`:`.35`}"/><circle cx="${t}" cy="${n}" r="${r*.74}" fill="none" stroke="#ffffff" stroke-width="${r*.07}" opacity="${i===1?`.4`:`.7`}"/><ellipse cx="${t-r*.32}" cy="${n-r*.34}" rx="${r*.32}" ry="${r*.19}" fill="#fff" opacity="${i===1?`.4`:`.92`}" transform="rotate(-36 ${t-r*.32} ${n-r*.34})"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#ffffff" stroke-width="${r*.13}" filter="url(#${R(`wet`)})"/><circle cx="${t}" cy="${n}" r="${r+r*.09}" fill="none" stroke="#2d7d86" stroke-width="${r*.03}" opacity=".55"/>`;return a&&(o+=`<circle class="${R(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#2fd0c6" stroke-width="${r*.16}"/>`),o;},css:`
        @keyframes ${R(`sweep`)} {
          0%   { transform: translateX(0) }
          100% { transform: translateX(760px) }
        }
        @keyframes ${R(`pulse`)} {
          0%   { transform: scale(.72); opacity: .95 }
          100% { transform: scale(1.85); opacity: 0 }
        }
        #board .${R(`sheen`)} { animation: ${R(`sweep`)} 16s linear infinite; }
        #board #stones .${R(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${R(`pulse`)} 1.5s ease-out infinite;
        }
      `});var V=e(`pencil-night`),H=V.P,U=V.Q,W=V.push;W({name:`彩铅 · 夜色蜡笔`,swatch:`#4fd6c8`,pageBg:`#0c1116`,vars:{"--bd-bg":`#1a2230`,"--bd-line":`#7fb8c8`,"--bd-star":`#c8e8f0`,"--st-black":`#0b1018`,"--st-white":`#e8f8ff`,"--ui-accent":`#4fd6c8`,"--bd-radius":`18px`},defs:`
        <pattern id="${H(`ink`)}" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#1a2230"/>
          <path d="M0 14H28" stroke="#141b27" stroke-width=".9" opacity=".7"/>
          <path d="M14 0V28" stroke="#243044" stroke-width=".7" opacity=".7"/>
          <path d="M4 6h6M19 23h6" stroke="#2c3a50" stroke-width="1.1" opacity=".6"/>
        </pattern>
        <pattern id="${H(`crayA`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)">
          <path d="M0 0V11" stroke="#4fd6c8" stroke-width="3.6" opacity=".28"/>
        </pattern>
        <pattern id="${H(`crayB`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V14" stroke="#9b7bea" stroke-width="3.2" opacity=".3"/>
        </pattern>
        <pattern id="${H(`crayC`)}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-64)">
          <path d="M0 0V18" stroke="#ffd05c" stroke-width="2.6" opacity=".24"/>
        </pattern>
        <pattern id="${H(`crayD`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <path d="M0 0V23" stroke="#4f8ce0" stroke-width="2" opacity=".2"/>
        </pattern>
        <filter id="${H(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="97" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".24" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${H(`wob`)}" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="73" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${H(`chalk`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" seed="89" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" result="g"/>
          <feColorMatrix in="g" type="saturate" values="0" result="gg"/>
          <feComponentTransfer in="gg" result="ga"><feFuncA type="linear" slope=".4" intercept=".68"/></feComponentTransfer>
          <feComposite in="d" in2="ga" operator="in"/>
        </filter>
        <radialGradient id="${U(`blk`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#3a4a63"/><stop offset=".32" stop-color="#22304a"/>
          <stop offset=".7" stop-color="#141d2e"/><stop offset="1" stop-color="#080c14"/>
        </radialGradient>
        <radialGradient id="${U(`wht`)}" cx="34%" cy="24%" r="80%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#e6f7ff"/>
          <stop offset=".72" stop-color="#a9dcea"/><stop offset="1" stop-color="#5f93a8"/>
        </radialGradient>
      `,boardFill:`url(#${H(`ink`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${H(`crayA`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${H(`crayB`)})" opacity=".85"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${H(`crayC`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" rx="18" fill="url(#${H(`crayD`)})" opacity=".8"/>
        <path class="${H(`aurora`)}" d="M-140 500C40 300 220 560 400 320 520 160 640 260 760 120" fill="none" stroke="#4fd6c8" stroke-width="70" stroke-linecap="round" opacity=".2" filter="url(#${H(`wob`)})"/>
        <path class="${H(`aurora2`)}" d="M-140 380C60 220 240 470 420 240 540 90 660 180 780 60" fill="none" stroke="#9b7bea" stroke-width="52" stroke-linecap="round" opacity=".18" filter="url(#${H(`wob`)})"/>
        <circle class="${H(`twinkle`)}" cx="120" cy="140" r="2" fill="#fff8dc" opacity=".9"/>
        <circle cx="512" cy="104" r="1.8" fill="#fff8dc" opacity=".75"/>
        <circle cx="180" cy="486" r="1.9" fill="#fff8dc" opacity=".75"/>
        <circle class="${H(`twinkle`)}" cx="524" cy="498" r="2.2" fill="#fff8dc" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" rx="18" filter="url(#${H(`grain`)})" opacity=".7" pointer-events="none"/>
      `,frame:`
        <rect x="8.5" y="8.5" width="603" height="603" rx="13" fill="none" stroke="#7fe6da" stroke-width="4" filter="url(#${H(`wob`)})" opacity=".85"/>
        <rect x="15" y="15" width="590" height="590" rx="10" fill="none" stroke="#ffd05c" stroke-width="1.4" filter="url(#${H(`wob`)})" opacity=".5"/>
      `,lineStroke:`#8fc4d4`,lineW:1.3,lineOpacity:.58,lineFilter:H(`wob`),starFill:`#cfecf6`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=`url(#${U(i===1?`blk`:`wht`)})`,s=i===1?`#4f8ce0`:`#7fe6da`,c=`<circle cx="${t}" cy="${n}" r="${r}" fill="${o}"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${H(i===1?`crayD`:`crayA`)})" opacity=".75"/><circle cx="${t}" cy="${n}" r="${r}" fill="url(#${H(`crayB`)})" opacity=".35"/><path d="M${t-r*.6} ${n-r*.5}A${r*.92} ${r*.92} 0 0 1 ${t+r*.14} ${n-r*.8}" fill="none" stroke="#fffdec" stroke-width="${r*.16}" stroke-linecap="round" opacity="${i===1?`.5`:`.85`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${s}" stroke-width="${r*.14}" filter="url(#${H(`chalk`)})" opacity=".9"/><circle cx="${t}" cy="${n}" r="${r+r*.22}" fill="none" stroke="${s}" stroke-width="${r*.07}" opacity=".4"/>`;return a&&(c+=`<circle class="${H(`pulse`)}" cx="${t}" cy="${n}" r="${r*.8}" fill="none" stroke="#8cffe8" stroke-width="${r*.18}"/>`),c;},css:`
        @keyframes ${H(`aurora`)} {
          0%   { transform: translate(-90px, 60px) scaleY(1) }
          50%  { transform: translate(60px, -40px) scaleY(1.25) }
          100% { transform: translate(190px, 30px) scaleY(.9) }
        }
        @keyframes ${H(`aurora2`)} {
          0%   { transform: translate(120px, -50px) scaleY(1.1) }
          100% { transform: translate(-160px, 50px) scaleY(.85) }
        }
        @keyframes ${H(`breathe`)} {
          0%,100% { opacity: .58 }
          50%     { opacity: .34 }
        }
        @keyframes ${H(`pulse`)} {
          0%   { transform: scale(.7); opacity: 1 }
          100% { transform: scale(1.95); opacity: 0 }
        }
        @keyframes ${H(`pulse2`)} {
          0%   { transform: scale(1); opacity: .9 }
          35%  { transform: scale(2.6); opacity: 0 }
          100% { transform: scale(2.6); opacity: 0 }
        }
        #board .${H(`aurora`)}  { animation: ${H(`aurora`)} 19s ease-in-out infinite alternate; }
        #board .${H(`aurora2`)} { animation: ${H(`aurora2`)} 24s ease-in-out infinite alternate; }
        #board .${H(`twinkle`)} { animation: ${H(`pulse2`)} 1.5s ease-out infinite; }
        #board path[stroke="#8fc4d4"] { animation: ${H(`breathe`)} 6.5s ease-in-out infinite; }
        #board #stones .${H(`pulse`)} {
          transform-box: fill-box; transform-origin: center;
          animation: ${H(`pulse`)} 1.5s ease-out infinite;
        }
        #board .${H(`twinkle`)} { transform-box: fill-box; transform-origin: center; }
      `});}(),u=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,u.push(t);}};},t=function(e,t,n,r,i){for(var a=(arguments.length>5&&arguments[5]!==void 0?arguments[5]:{}).size||25,o=``,s=0;s<n.length;s+=1)o+=`<text class="${e}" x="${t}" y="${r+s*i}" font-size="${a}">${n[s]}</text>`;return o;},n=function(e,t,n,r,i){var a,o,s,c=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},l=(a=c.radius)==null?2.5:a,u=r*.78,d=`<rect class="${e}" x="${t-r/2}" y="${n-r/2}" width="${r}" height="${r}" rx="${l}" fill="${c.fill||`#b8352a`}" opacity="${(o=c.opacity)==null?.9:o}"/>`;return i&&(d+=`<text class="${e} t" x="${t}" y="${n}" font-size="${u}" fill="${c.ink||`#f2e2c4`}" opacity="${(s=c.opacity)==null?.9:s}">${i}</text>`),d;},r=function(e,t,n,r,i,a){var o,s,c,l=arguments.length>6&&arguments[6]!==void 0?arguments[6]:{},u=r*.42;return`<rect class="${e}" x="${t-r/2}" y="${n-r/2}" width="${r}" height="${r}" rx="${(o=l.radius)==null?1.5:o}" fill="${l.fill||`#b8352a`}" opacity="${(s=l.opacity)==null?.9:s}"/><rect class="${e}" x="${t-r/2+1.8}" y="${n-r/2+1.8}" width="${r-3.6}" height="${r-3.6}" rx="1" fill="none" stroke="${l.ink||`#f2e2c4`}" stroke-width="${r*.07}" opacity="${(c=l.opacity)==null?.9:c}"/><text class="${e} t" x="${t-r*.2}" y="${n+r*.04}" font-size="${u}" fill="${l.ink||`#f2e2c4`}">${i}</text>`+(a?`<text class="${e} t" x="${t+r*.2}" y="${n+r*.04}" font-size="${u}" fill="${l.ink||`#f2e2c4`}">${a}</text>`:``)+`<text class="${e} t" x="${t-r*.2}" y="${n+r*.3}" font-size="${r*.17}" fill="${l.ink||`#f2e2c4`}" opacity=".85">甲</text>`+(a?`<text class="${e} t" x="${t+r*.2}" y="${n+r*.3}" font-size="${r*.17}" fill="${l.ink||`#f2e2c4`}" opacity=".85">子</text>`:``);},i=function(e,t){var n=``,r=g(t),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=a(o,5),c=s[0],l=s[1],u=s[2],d=s[3],f=s[4];n+=`<rect x="${c}" y="${l}" width="${u}" height="${u}" rx="1.4" fill="#b8352a" opacity="${f}"/><rect x="${c+1.6}" y="${l+1.6}" width="${u-3.2}" height="${u-3.2}" rx=".8" fill="none" stroke="#f2e2c4" stroke-width=".9" opacity="${f*.95}"/><text x="${c+u/2}" y="${l+u/2}" font-size="${u*.5}" fill="#f2e2c4" opacity="${f*.95}">${d}</text>`;}}catch(e){r.e(e);}finally{r.f();}return`<pattern id="${e}" width="420" height="420" patternUnits="userSpaceOnUse">${n}</pattern>`;},o=function(e,t,n,r,i,a){for(var o=``,s=0;s<n.length;s+=1)o+=`<text class="${e}" x="${t}" y="${r+s*i}" font-size="${a}">${n[s]}</text>`;return o;},s=[`<filter id="gu-wob-a" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="5" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,`<filter id="gu-wob-b" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="41" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="8" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`,`<filter id="gu-wob-c" x="-9%" y="-9%" width="118%" height="118%">
       <feTurbulence type="turbulence" baseFrequency=".06" numOctaves="2" seed="77" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`].join(`
`),c=function(){return`#board text{font-family:"KaiTi","STKaiti","楷体","Kaiti SC","Kaiti TC","SimSun","Songti SC",serif;text-anchor:middle;dominant-baseline:central}`;},l=function(e){return`@keyframes ${e}-settle{from{opacity:0;transform:scale(.6)}70%{transform:scale(1.04)}to{opacity:1;transform:scale(1)}}`;},d=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},f=[`<filter id="gu-nb-a" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="113" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>`,`<filter id="gu-nb-b" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="127" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter>`,`<filter id="gu-nb-c" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="4" seed="139" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>`].join(`
`),p=function(e,t,n,r){return`<g class="${r||``}" filter="url(#${e})" fill="${t}">`+n.map(function(e){var t=a(e,4);return`<circle cx="${t[0]}" cy="${t[1]}" r="${t[2]}" opacity="${t[3]}"/>`;}).join(``)+`</g>`;},m=e(`gu-xuanzhi`),h=m.P;m.Q;var _=m.push;_({name:`古风 · 陈年宣纸墨竹`,swatch:`#c9a45c`,pageBg:`#221a10`,vars:{"--bd-bg":`#e0c078`,"--bd-line":`#5a4326`,"--bd-star":`#4e3a20`,"--st-black":`#181410`,"--st-white":`#f2ead6`,"--ui-accent":`#8a6a34`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${h(`paper`)}" x1="0" y1="0" x2=".82" y2="1">
          <stop offset="0" stop-color="#e6cb8c"/><stop offset=".34" stop-color="#dcc078"/>
          <stop offset=".68" stop-color="#cfa75e"/><stop offset="1" stop-color="#c39a50"/>
        </linearGradient>
        <radialGradient id="${h(`age`)}" cx="48%" cy="42%" r="76%">
          <stop offset=".48" stop-color="#5a3f16" stop-opacity="0"/>
          <stop offset=".78" stop-color="#5a3f16" stop-opacity=".2"/>
          <stop offset="1" stop-color="#4a320f" stop-opacity=".46"/>
        </radialGradient>
        <radialGradient id="${h(`damp1`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a6220" stop-opacity=".3"/>
          <stop offset=".6" stop-color="#8a6220" stop-opacity=".13"/>
          <stop offset="1" stop-color="#8a6220" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${h(`damp2`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#6f4a12" stop-opacity=".24"/>
          <stop offset=".7" stop-color="#6f4a12" stop-opacity=".07"/>
          <stop offset="1" stop-color="#6f4a12" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${h(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff3c2" stop-opacity=".5"/>
          <stop offset=".55" stop-color="#ffdf9a" stop-opacity=".2"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${h(`fib`)}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(6)">
          <path d="M0 0V9" stroke="#a8802f" stroke-width=".55" opacity=".3"/>
          <path d="M4.5 0V9" stroke="#f0dcaa" stroke-width=".45" opacity=".34"/>
        </pattern>
        <pattern id="${h(`fib2`)}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-72)">
          <path d="M0 0V23" stroke="#96702a" stroke-width="1" opacity=".16"/>
        </pattern>
        <pattern id="${h(`mold`)}" width="280" height="280" patternUnits="userSpaceOnUse">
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
        <filter id="${h(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="4" seed="11" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".17" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${h(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="5" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${h(`bleed`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="9" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.1"/>
        </filter>
        <filter id="${h(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".14" numOctaves="2" seed="4" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
      `,boardFill:`url(#${h(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${h(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${h(`fib2`)})" opacity=".45"/>
        <ellipse cx="132" cy="196" rx="176" ry="132" fill="url(#${h(`damp1`)})"/>
        <ellipse cx="470" cy="132" rx="98" ry="74" fill="url(#${h(`damp2`)})"/>
        <ellipse cx="392" cy="474" rx="146" ry="104" fill="url(#${h(`damp1`)})" opacity=".8"/>
        <ellipse cx="96" cy="486" rx="82" ry="64" fill="url(#${h(`damp2`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${h(`mold`)})"/>
        <path class="${h(`ink`)}" d="M118 132a17 13 0 1 0 1 0Z" fill="#2a241c" opacity=".1" filter="url(#${h(`bleed`)})"/>
        <path class="${h(`ink`)}" d="M452 402a23 15 0 1 0 1 0Z" fill="#2a241c" opacity=".09" filter="url(#${h(`bleed`)})"/>
        <path class="${h(`ink`)}" d="M214 522a14 10 0 1 0 1 0Z" fill="#2a241c" opacity=".1" filter="url(#${h(`bleed`)})"/>
        <g class="${h(`bamboo`)}" fill="#20211c" filter="url(#${h(`brush`)})">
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
        <g id="gx-verse" fill="#23201a" filter="url(#${h(`brush`)})">
          ${t(h(`c1`),520,`松下问童子`,158,30,{size:27})}
          ${t(h(`c2`),484,`言师采药去`,166,30,{size:27})}
          ${t(h(`c3`),448,`只在此山中`,174,30,{size:27})}
          ${t(h(`c4`),412,`云深不知处`,182,30,{size:27})}
        </g>
        ${r(h(`seal1`),552,470,44,`墨`,`竹`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${h(`age`)})" opacity=".95"/>
        <rect class="${h(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${h(`candle`)})" opacity=".22"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${h(`grain`)})" opacity=".62" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#7d5c28" stroke-width="3.2" opacity=".42" filter="url(#${h(`wob`)})"/>
        <rect x="14" y="14" width="592" height="592" fill="none" stroke="#5f4419" stroke-width="1" opacity=".34" filter="url(#${h(`wob`)})"/>
      `,lineStroke:`#5a4326`,lineW:1.25,lineOpacity:.78,lineFilter:h(`wob`),starFill:`#4e3a20`,starR:3.6,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#4a3620" stroke-width="2.2" opacity=".72" filter="url(#${h(`wob`)})"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#181410`:`#f2ead6`}" stroke="#2a2318" stroke-width=".5" stroke-opacity=".45"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``);},css:`${c()}`,boardMotions:[{id:`bmo-gu-xuanzhi`,name:`墨晕洇开 · 竹叶轻摆 · 烛影摇`,desc:`三处墨点缓缓洇开，竹叶以根部为轴轻摆，烛光忽明忽暗`,css:function(){return`
        @keyframes ${h(`bleed`)} {
          0%   { transform: scale(.28); opacity: .55 }
          70%  { transform: scale(1.6);  opacity: .1 }
          100% { transform: scale(1.9);  opacity: 0 }
        }
        @keyframes ${h(`sway`)} {
          0%,100% { transform: rotate(-.6deg) }
          50%     { transform: rotate(.9deg) }
        }
        @keyframes ${h(`candle`)} {
          0%,100% { opacity: .18; transform: translate(0,0) }
          35%     { opacity: .34; transform: translate(7px,-5px) }
          70%     { opacity: .24; transform: translate(-5px,6px) }
        }
        #board .${h(`ink`)}   { transform-box: fill-box; transform-origin: center; animation: ${h(`bleed`)} 7s ease-out infinite; }
        #board .${h(`ink`)}:nth-of-type(2) { animation-delay: 2.4s }
        #board .${h(`ink`)}:nth-of-type(3) { animation-delay: 4.6s }
        #board .${h(`bamboo`)} { transform-box: fill-box; transform-origin: 12% 4%; animation: ${h(`sway`)} 6.5s ease-in-out infinite; }
        #board .${h(`candle`)} { animation: ${h(`candle`)} 4.6s ease-in-out infinite; }
        ${d(`#board .${h(`ink`)},#board .${h(`bamboo`)},#board .${h(`candle`)}`)}
      `;}}],stoneMotions:[{id:`smo-gu-xuanzhi`,name:`落子回弹`,desc:`子按下去时弹一下（一次性，重建旧子时不会重播）`,css:function(){return`
        ${l(h(`v`))}
        #board #stones circle { animation: ${h(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
        ${d(`#board #stones circle`)}
      `;}}]});var v=e(`gu-meihua`),y=v.P,b=v.Q,x=v.push;x({name:`古风 · 梅花词笺`,noStone:!0,swatch:`#b8563f`,pageBg:`#241a14`,vars:{"--bd-bg":`#eee1c8`,"--bd-line":`#6b5334`,"--bd-star":`#5f4629`,"--st-black":`#1d1a17`,"--st-white":`#fbf5e8`,"--ui-accent":`#a8442f`,"--bd-radius":`5px`},defs:`
        <linearGradient id="${y(`paper`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f3e8d2"/><stop offset=".42" stop-color="#ede0c6"/>
          <stop offset=".78" stop-color="#e4d3b2"/><stop offset="1" stop-color="#dcc8a2"/>
        </linearGradient>
        <radialGradient id="${y(`age`)}" cx="52%" cy="46%" r="74%">
          <stop offset=".52" stop-color="#6b4a1c" stop-opacity="0"/>
          <stop offset=".82" stop-color="#6b4a1c" stop-opacity=".16"/>
          <stop offset="1" stop-color="#57381a" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${y(`damp`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#a97e34" stop-opacity=".26"/>
          <stop offset=".6" stop-color="#a97e34" stop-opacity=".1"/>
          <stop offset="1" stop-color="#a97e34" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${y(`bloom`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#b8563f" stop-opacity=".24"/>
          <stop offset=".68" stop-color="#b8563f" stop-opacity=".08"/>
          <stop offset="1" stop-color="#b8563f" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${y(`fib`)}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
          <path d="M0 0V8" stroke="#b89a5e" stroke-width=".5" opacity=".28"/>
          <path d="M4 0V8" stroke="#fff8e4" stroke-width=".45" opacity=".4"/>
        </pattern>
        <pattern id="${y(`fib2`)}" width="27" height="27" patternUnits="userSpaceOnUse">
          <path d="M0 13H27" stroke="#c4a86a" stroke-width=".8" opacity=".2"/>
          <path d="M0 0V27" stroke="#fff8e4" stroke-width=".6" opacity=".26"/>
        </pattern>
        <pattern id="${y(`mold`)}" width="260" height="260" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="40" r="1.6" fill="#7d5a22" opacity=".4"/>
          <circle cx="58" cy="18" r="1" fill="#4a3210" opacity=".34"/>
          <circle cx="182" cy="52" r="1.4" fill="#7d5a22" opacity=".36"/>
          <circle cx="214" cy="30" r="1.9" fill="#4a3210" opacity=".3"/>
          <circle cx="104" cy="140" r="1.5" fill="#7d5a22" opacity=".34"/>
          <circle cx="236" cy="168" r="1.2" fill="#4a3210" opacity=".34"/>
          <circle cx="62" cy="224" r="1.7" fill="#7d5a22" opacity=".32"/>
        </pattern>
        <filter id="${y(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="4" seed="23" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".15" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${y(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="17" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${y(`bleed`)}" x="-45%" y="-45%" width="190%" height="190%">
          <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="29" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.6" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="${y(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".16" numOctaves="2" seed="13" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
        ${i(b(`gems`),[[186,214,20,`香`,.5],[318,296,17,`雪`,.44],[122,372,16,`春`,.4],[252,386,21,`影`,.5],[358,210,15,`月`,.42],[64,292,18,`寒`,.38],[296,92,16,`疏`,.4],[158,468,17,`暗`,.4],[386,468,19,`清`,.42]])}
        <g id="${y(`plum1`)}" fill="#9c3f2c" opacity=".5">
          <path d="M36 452c34-30 60-58 96-74 40-18 78-16 116 4" fill="none" stroke="#7d3a26" stroke-width="3.1" stroke-linecap="round"/>
          <path d="M92 408c14-24 30-38 48-44" fill="none" stroke="#7d3a26" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M158 378c12-22 28-34 46-38" fill="none" stroke="#7d3a26" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="78" cy="392" r="8"/><circle cx="94" cy="380" r="6.4"/><circle cx="64" cy="404" r="6"/>
          <circle cx="110" cy="366" r="7.2"/><circle cx="140" cy="364" r="8.4"/><circle cx="166" cy="352" r="6.6"/>
          <circle cx="190" cy="366" r="7"/><circle cx="206" cy="348" r="5.6"/><circle cx="228" cy="368" r="6.8"/>
          <circle cx="246" cy="382" r="5.2"/>
        </g>
        <g id="${y(`plum2`)}" fill="#8c4530" opacity=".34">
          <path d="M520 596c-24-44-40-84-58-124-16-38-12-72 10-100" fill="none" stroke="#7d3a26" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M462 472c-18-10-28-24-32-40" fill="none" stroke="#7d3a26" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="500" cy="512" r="6.4"/><circle cx="482" cy="488" r="5.4"/><circle cx="470" cy="516" r="4.8"/>
          <circle cx="512" cy="548" r="5.6"/><circle cx="440" cy="440" r="5"/><circle cx="524" cy="576" r="4.4"/>
        </g>
      `,boardFill:`url(#${y(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${y(`fib`)})" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${y(`fib2`)})" opacity=".5"/>
        <ellipse cx="448" cy="164" rx="152" ry="118" fill="url(#${y(`damp`)})"/>
        <ellipse cx="118" cy="524" rx="132" ry="96" fill="url(#${y(`damp`)})" opacity=".85"/>
        <ellipse cx="300" cy="300" rx="230" ry="200" fill="url(#${y(`bloom`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${y(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${b(`gems`)})" opacity=".85"/>
        <use href="#${y(`plum1`)}"/>
        <use href="#${y(`plum2`)}"/>
        <g filter="url(#${y(`brush`)})" fill="#6b5a45" opacity=".85">
          <ellipse class="${y(`petal`)}" cx="196" cy="140" rx="5.4" ry="3.2" transform="rotate(-24 196 140)"/>
          <ellipse class="${y(`petal`)}" cx="248" cy="96"  rx="4.6" ry="2.8" transform="rotate(38 248 96)"/>
          <ellipse class="${y(`petal`)}" cx="164" cy="238" rx="6"   ry="3.4" transform="rotate(12 164 238)"/>
          <ellipse class="${y(`petal`)}" cx="300" cy="186" rx="5"   ry="3"   transform="rotate(-52 300 186)"/>
          <ellipse class="${y(`petal`)}" cx="352" cy="268" rx="5.6" ry="3.2" transform="rotate(64 352 268)"/>
          <ellipse class="${y(`petal`)}" cx="404" cy="212" rx="4.4" ry="2.6" transform="rotate(-16 404 212)"/>
        </g>
        <g id="mh-verse" fill="#241f19" filter="url(#${y(`brush`)})">
          ${t(y(`c1`),528,`疏影横斜水清浅`,152,28,{size:24})}
          ${t(y(`c2`),494,`暗香浮动月黄昏`,160,28,{size:24})}
        </g>
        ${r(y(`seal1`),550,480,44,`梅`,`雪`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${y(`age`)})" opacity=".92"/>
        <rect class="${y(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${y(`bloom`)})" opacity=".3"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${y(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#8a6a34" stroke-width="2.6" opacity=".36" filter="url(#${y(`wob`)})"/>
      `,lineStroke:`#6b5334`,lineW:1.15,lineOpacity:.74,lineFilter:y(`wob`),starFill:`#5f4629`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1d1a17`:`#fbf5e8`}" stroke="#2b2419" stroke-width=".5" stroke-opacity=".42"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#a8442f" stroke-width="1.6" opacity=".85"/>`:``);},css:`${c()}`,boardMotions:[{id:`bmo-gu-meihua`,name:`梅花飘落 · 烛影摇`,desc:`六瓣梅花各自错峰落下，烛光忽明忽暗`,css:function(){return`
        @keyframes ${y(`fall`)} {
          0%   { transform: translate(0,-40px) rotate(0deg); opacity: 0 }
          12%  { opacity: .92 }
          70%  { opacity: .8 }
          100% { transform: translate(74px,430px) rotate(320deg); opacity: 0 }
        }
        @keyframes ${y(`candle`)} {
          0%,100% { opacity: .2; transform: translate(0,0) scale(1) }
          40%     { opacity: .38; transform: translate(-8px,5px) scale(1.06) }
          72%     { opacity: .26; transform: translate(6px,-6px) scale(.97) }
        }
        /* mh-settle 目前没有选择器在用（原样搬过来，留着给以后要落定的装饰） */
        @keyframes ${y(`mh-settle`)} {
          from { opacity: 0; transform: scale(.55) }
          to   { opacity: 1; transform: scale(1) }
        }
        #board .${y(`petal`)} { transform-box: fill-box; transform-origin: center; animation: ${y(`fall`)} 9s linear infinite; }
        #board .${y(`petal`)}:nth-of-type(2) { animation-duration: 11s; animation-delay: 1.6s }
        #board .${y(`petal`)}:nth-of-type(3) { animation-duration: 8s;  animation-delay: 3.4s }
        #board .${y(`petal`)}:nth-of-type(4) { animation-duration: 12s; animation-delay: 5s }
        #board .${y(`petal`)}:nth-of-type(5) { animation-duration: 10s; animation-delay: 2.6s }
        #board .${y(`petal`)}:nth-of-type(6) { animation-duration: 13s; animation-delay: 6.4s }
        #board .${y(`candle`)} { animation: ${y(`candle`)} 5.4s ease-in-out infinite; }
        ${d(`#board .${y(`petal`)},#board .${y(`candle`)}`)}
      `;}}],stoneMotions:[{id:`smo-gu-meihua`,name:`落子回弹`,desc:`子按下去时弹一下（一次性，重建旧子时不会重播）`,css:function(){return`
        ${l(y(`v`))}
        #board #stones circle { animation: ${y(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
        ${d(`#board #stones circle`)}
      `;}}]});var S=e(`gu-lanzhu`),C=S.P,w=S.Q,T=S.push;T({name:`古风 · 兰石朱印`,swatch:`#7d9a78`,pageBg:`#1c201a`,vars:{"--bd-bg":`#d8cfa8`,"--bd-line":`#4e5a44`,"--bd-star":`#4a563f`,"--st-black":`#1b1f1a`,"--st-white":`#f6f2e2`,"--ui-accent":`#7d9a78`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${C(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2dbb8"/><stop offset=".4" stop-color="#d9d1a6"/>
          <stop offset=".76" stop-color="#cdc296"/><stop offset="1" stop-color="#c2b687"/>
        </linearGradient>
        <radialGradient id="${C(`age`)}" cx="46%" cy="44%" r="76%">
          <stop offset=".5" stop-color="#5c5426" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5c5426" stop-opacity=".18"/>
          <stop offset="1" stop-color="#4a441c" stop-opacity=".4"/>
        </radialGradient>
        <radialGradient id="${C(`wash`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#7f9a72" stop-opacity=".22"/>
          <stop offset=".62" stop-color="#7f9a72" stop-opacity=".09"/>
          <stop offset="1" stop-color="#7f9a72" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${C(`fib`)}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(2)">
          <path d="M0 0V10" stroke="#a69a63" stroke-width=".5" opacity=".32"/>
          <path d="M5 0V10" stroke="#f2ecd2" stroke-width=".45" opacity=".34"/>
        </pattern>
        <pattern id="${C(`reed`)}" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <path d="M0 0V17" stroke="#b3a86f" stroke-width="1.5" opacity=".22"/>
          <path d="M8.5 0V17" stroke="#8f8654" stroke-width=".8" opacity=".16"/>
        </pattern>
        <pattern id="${C(`mold`)}" width="230" height="230" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="36" r="1.5" fill="#5f5726" opacity=".38"/>
          <circle cx="66" cy="20" r="1" fill="#3c3718" opacity=".32"/>
          <circle cx="158" cy="48" r="1.6" fill="#5f5726" opacity=".34"/>
          <circle cx="198" cy="140" r="1.2" fill="#3c3718" opacity=".32"/>
          <circle cx="88" cy="180" r="1.7" fill="#5f5726" opacity=".3"/>
        </pattern>
        <filter id="${C(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="31" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".14" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${C(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="27" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${C(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".12" numOctaves="2" seed="43" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
        ${i(w(`gems`),[[178,202,26,`幽`,.5],[330,168,22,`兰`,.44],[96,322,25,`清`,.42],[268,344,30,`香`,.5],[382,296,21,`远`,.4],[148,452,24,`素`,.42],[318,468,21,`心`,.4],[40,178,22,`石`,.38],[396,412,20,`君`,.4]])}
      `,boardFill:`url(#${C(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${C(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${C(`reed`)})" opacity=".34"/>
        <ellipse cx="140" cy="150" rx="150" ry="118" fill="url(#${C(`wash`)})"/>
        <ellipse cx="452" cy="470" rx="164" ry="122" fill="url(#${C(`wash`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${C(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${w(`gems`)})" opacity=".82"/>
        <g filter="url(#${C(`brush`)})">
          <path d="M46 232c46-42 84-64 124-64 38 0 62 16 66 46-52-10-102-4-190 18Z" fill="#7f9a72" opacity=".3"/>
          <path d="M470 196c40-30 74-40 108-30 26 8 38 24 30 40-44-18-92-20-138-10Z" fill="#6f8a68" opacity=".26"/>
          <path d="M96 372c60 6 96 28 112 66-42-16-84-38-112-66Z" fill="#7f9a72" opacity=".2"/>
        </g>
        <g id="lz-orchid" filter="url(#${C(`brush`)})" fill="none" stroke="#23281f" stroke-linecap="round">
          <path class="${C(`leaf`)}" d="M338 528C300 448 258 380 196 316" stroke-width="2.6"/>
          <path class="${C(`leaf`)}" d="M338 528C320 430 332 336 372 250" stroke-width="2.4"/>
          <path class="${C(`leaf`)}" d="M338 528C356 452 400 388 468 342" stroke-width="2.2"/>
          <path class="${C(`leaf`)}" d="M338 528C296 490 240 466 176 458" stroke-width="2"/>
          <path class="${C(`leaf`)}" d="M338 528C368 496 418 476 486 470" stroke-width="1.9"/>
          <path class="${C(`leaf`)}" d="M338 528C326 460 300 404 268 362" stroke-width="1.5" opacity=".7"/>
        </g>
        <g id="lz-flowers" fill="#4a4a34" filter="url(#${C(`brush`)})" opacity=".85">
          <path d="M378 246c10-14 22-18 30-8-6 12-18 18-30 8Z"/>
          <path d="M372 262c-14-4-20-14-14-24 12 2 20 12 14 24Z"/>
          <path d="M300 372c8-12 20-16 26-6-6 12-16 16-26 6Z"/>
        </g>
        <g id="lz-verse" fill="#22271e" filter="url(#${C(`brush`)})">
          ${t(C(`c1`),528,`芝兰生于深谷`,166,28,{size:23})}
          ${t(C(`c2`),494,`不以无人而不芳`,174,28,{size:23})}
        </g>
        ${r(C(`sealA`),550,468,44,`幽`,`兰`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${C(`age`)})" opacity=".92"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${C(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#6d7a5e" stroke-width="2.4" opacity=".34" filter="url(#${C(`wob`)})"/>
      `,lineStroke:`#4e5a44`,lineW:1.2,lineOpacity:.76,lineFilter:C(`wob`),starFill:`#4a563f`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1b1f1a`:`#f6f2e2`}" stroke="#29301f" stroke-width=".5" stroke-opacity=".42"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``);},css:`${c()}
        ${l(C(`v`))}
        #board .${C(`leaf`)} { transform-box: fill-box; transform-origin: 50% 100%; animation: ${C(`leaf`)} 7.5s ease-in-out infinite; }
        #board .${C(`leaf`)}:nth-of-type(2) { animation-duration: 9s; animation-delay: -.8s }
        #board .${C(`leaf`)}:nth-of-type(3) { animation-duration: 8.4s; animation-delay: -2.2s }
        #board .${C(`leaf`)}:nth-of-type(4) { animation-duration: 10s; animation-delay: -3.5s }
        #board .${C(`leaf`)}:nth-of-type(5) { animation-duration: 8.8s; animation-delay: -1.4s }
        #board .${C(`leaf`)}:nth-of-type(6) { animation-duration: 11s; animation-delay: -4.6s }
        @keyframes ${C(`leaf`)} {
          0%,100% { transform: rotate(-1.6deg) }
          50%     { transform: rotate(2.2deg) }
        }
        #board #stones circle { animation: ${C(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var E=e(`gu-shanshui`),D=E.P;E.Q;var O=E.push;O({name:`古风 · 青绿山水江帆`,swatch:`#6f8f86`,pageBg:`#16201f`,vars:{"--bd-bg":`#dfdcc4`,"--bd-line":`#4a5a52`,"--bd-star":`#44544a`,"--st-black":`#1b2220`,"--st-white":`#f7f5e8`,"--ui-accent":`#5f8f84`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${D(`paper`)}" x1="0" y1="0" x2=".75" y2="1">
          <stop offset="0" stop-color="#e9e6d2"/><stop offset=".4" stop-color="#e2ded0"/>
          <stop offset=".74" stop-color="#d8d4c0"/><stop offset="1" stop-color="#cec9b0"/>
        </linearGradient>
        <radialGradient id="${D(`age`)}" cx="50%" cy="44%" r="74%">
          <stop offset=".5" stop-color="#5a5a34" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5a5a34" stop-opacity=".16"/>
          <stop offset="1" stop-color="#46461f" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${D(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0bc" stop-opacity=".42"/>
          <stop offset=".58" stop-color="#ffdc92" stop-opacity=".16"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${D(`haze`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f6f4e2" stop-opacity=".72"/>
          <stop offset=".6" stop-color="#f6f4e2" stop-opacity=".28"/>
          <stop offset="1" stop-color="#f6f4e2" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${D(`fib`)}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(4)">
          <path d="M0 0V12" stroke="#a9a888" stroke-width=".5" opacity=".3"/>
          <path d="M6 0V12" stroke="#fbfaec" stroke-width=".45" opacity=".36"/>
        </pattern>
        <pattern id="${D(`wash`)}" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(-84)">
          <path d="M0 0V19" stroke="#8fa396" stroke-width="1.6" opacity=".2"/>
          <path d="M9.5 0V19" stroke="#b9c6b4" stroke-width=".8" opacity=".16"/>
        </pattern>
        <pattern id="${D(`mold`)}" width="250" height="250" patternUnits="userSpaceOnUse">
          <circle cx="28" cy="44" r="1.5" fill="#5c5a30" opacity=".36"/>
          <circle cx="72" cy="22" r="1" fill="#3a3818" opacity=".3"/>
          <circle cx="168" cy="58" r="1.6" fill="#5c5a30" opacity=".32"/>
          <circle cx="204" cy="146" r="1.2" fill="#3a3818" opacity=".3"/>
          <circle cx="96" cy="192" r="1.7" fill="#5c5a30" opacity=".3"/>
        </pattern>
        <filter id="${D(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="4" seed="53" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".15" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${D(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="61" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${D(`mountain`)}" x="-8%" y="-30%" width="116%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="7" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="13" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${D(`tree`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="23" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${D(`haze`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16"/>
        </filter>
        ${s}
      `,boardFill:`url(#${D(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${D(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${D(`wash`)})" opacity=".38"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${D(`mold`)})"/>
        <g filter="url(#${D(`mountain`)})">
          <path d="M-30 300c56-46 96-104 146-116 40-10 66 12 92 40 26 28 50 40 84 26 40-16 62-58 96-70 40-14 76 8 112 40 30 26 62 34 108 22v190H-30Z" fill="#8fa89a" opacity=".28"/>
          <path d="M-30 356c60-52 104-96 154-96 46 0 72 34 104 62 30 26 62 30 96 8 36-24 66-54 106-50 44 4 76 40 116 62 30 16 62 18 96 8v150H-30Z" fill="#6f8f86" opacity=".38"/>
          <path d="M-30 420c64-40 112-64 172-56 54 8 84 44 130 52 50 8 92-26 142-26 52 0 96 34 148 40 26 4 56 0 88-10v120H-30Z" fill="#425f5c" opacity=".5"/>
        </g>
        <path d="M0 500c90-10 160-24 250-24 96 0 160 16 250 22 46 4 90 2 120-4v126H0Z" fill="#e6e4d2" opacity=".3"/>
        <g filter="url(#${D(`tree`)})" fill="#33423c" opacity=".55">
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
        <ellipse class="${D(`haze1`)}" cx="150" cy="382" rx="250" ry="46" fill="url(#${D(`haze`)})" filter="url(#${D(`haze`)})"/>
        <ellipse class="${D(`haze2`)}" cx="470" cy="424" rx="240" ry="40" fill="url(#${D(`haze`)})" filter="url(#${D(`haze`)})"/>
        <path d="M40 546c46-8 86-6 116 4 22 8 30 18 20 26" fill="none" stroke="#4a5a52" stroke-width="1.6" opacity=".4" filter="url(#gu-wob-b)"/>
        <g id="ss-verse" fill="#26302c" filter="url(#${D(`wob`)})">
          ${t(D(`c1`),528,`山色空蒙雨亦奇`,176,27,{size:22})}
          ${t(D(`c2`),496,`行到水穷处`,184,27,{size:22})}
        </g>
        ${r(D(`sealA`),550,452,42,`山`,`水`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${D(`age`)})" opacity=".92"/>
        <rect class="${D(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${D(`candle`)})" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${D(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#6f8f86" stroke-width="2.6" opacity=".32" filter="url(#${D(`wob`)})"/>
      `,lineStroke:`#4a5a52`,lineW:1.15,lineOpacity:.74,lineFilter:D(`wob`),starFill:`#44544a`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1b2220`:`#f7f5e8`}" stroke="#2a3630" stroke-width=".5" stroke-opacity=".4"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".8"/>`:``);},css:`${c()}
        ${l(D(`v`))}
        @keyframes ${D(`haze1`)} {
          0%   { transform: translateX(-90px); opacity: .5 }
          100% { transform: translateX(120px); opacity: .78 }
        }
        @keyframes ${D(`haze2`)} {
          0%   { transform: translateX(110px); opacity: .74 }
          100% { transform: translateX(-100px); opacity: .46 }
        }
        @keyframes ${D(`candle`)} {
          0%,100% { opacity: .16; transform: translate(0,0) }
          45%     { opacity: .32; transform: translate(8px,4px) }
          78%     { opacity: .22; transform: translate(-6px,-5px) }
        }
        #board .${D(`haze1`)} { animation: ${D(`haze1`)} 26s ease-in-out infinite alternate; }
        #board .${D(`haze2`)} { animation: ${D(`haze2`)} 33s ease-in-out infinite alternate; }
        #board .${D(`candle`)} { animation: ${D(`candle`)} 5.8s ease-in-out infinite; }
        #board #ss-boat { transform-box: fill-box; transform-origin: center; animation: ${D(`boat`)} 14s ease-in-out infinite alternate; }
        @keyframes ${D(`boat`)} {
          0%   { transform: translate(0,0) rotate(0deg) }
          100% { transform: translate(26px,10px) rotate(1.6deg) }
        }
        #board #stones circle { animation: ${D(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var k=e(`gu-juanshu`),A=k.P;k.Q;var j=k.push;j({name:`古风 · 仿古绢本竹简`,swatch:`#b09a5e`,pageBg:`#221f14`,vars:{"--bd-bg":`#d9c894`,"--bd-line":`#5c4a26`,"--bd-star":`#54421f`,"--st-black":`#1c1810`,"--st-white":`#f4ecd4`,"--ui-accent":`#8f7a36`,"--bd-radius":`3px`},defs:`
        <linearGradient id="${A(`silk`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#e3d3a4"/><stop offset=".38" stop-color="#dccb98"/>
          <stop offset=".72" stop-color="#d2bf88"/><stop offset="1" stop-color="#c8b47c"/>
        </linearGradient>
        <radialGradient id="${A(`age`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".48" stop-color="#5f4c18" stop-opacity="0"/>
          <stop offset=".78" stop-color="#5f4c18" stop-opacity=".2"/>
          <stop offset="1" stop-color="#4a3a10" stop-opacity=".44"/>
        </radialGradient>
        <radialGradient id="${A(`damp`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#9a7a28" stop-opacity=".26"/>
          <stop offset=".64" stop-color="#9a7a28" stop-opacity=".1"/>
          <stop offset="1" stop-color="#9a7a28" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${A(`weave`)}" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#dccb98"/>
          <path d="M0 1.5H6M0 4.5H6" stroke="#c2ae74" stroke-width=".9" opacity=".7"/>
          <path d="M1.5 0V6M4.5 0V6" stroke="#f0e2b8" stroke-width=".8" opacity=".6"/>
        </pattern>
        <pattern id="${A(`weave2`)}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <path d="M0 0V24" stroke="#b9a468" stroke-width="2.4" opacity=".26"/>
        </pattern>
        <pattern id="${A(`mold`)}" width="240" height="240" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="40" r="1.6" fill="#5c4818" opacity=".4"/>
          <circle cx="66" cy="20" r="1" fill="#3a2c0c" opacity=".34"/>
          <circle cx="162" cy="52" r="1.5" fill="#5c4818" opacity=".34"/>
          <circle cx="196" cy="142" r="1.3" fill="#3a2c0c" opacity=".32"/>
          <circle cx="92" cy="186" r="1.7" fill="#5c4818" opacity=".32"/>
        </pattern>
        <filter id="${A(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="67" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".13" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${A(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="3" seed="71" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.3" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${A(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".1" numOctaves="2" seed="19" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
      `,boardFill:`url(#${A(`weave`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${A(`weave2`)})" opacity=".4"/>
        <ellipse cx="152" cy="182" rx="160" ry="126" fill="url(#${A(`damp`)})"/>
        <ellipse cx="456" cy="452" rx="150" ry="112" fill="url(#${A(`damp`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${A(`mold`)})"/>
        <g id="js-slips" filter="url(#${A(`wob`)})">
          <rect x="0" y="0" width="36" height="620" fill="#cdb87e" opacity=".9"/>
          <rect x="584" y="0" width="36" height="620" fill="#cdb87e" opacity=".9"/>
          <path d="M36 0V620M584 0V620" stroke="#8f7638" stroke-width="1.4" opacity=".6"/>
          <path d="M4 0V620M20 0V620M600 0V620M616 0V620" stroke="#a48c4c" stroke-width=".9" opacity=".5"/>
          <path d="M0 92H36M0 300H36M0 508H36M584 92H620M584 300H620M584 508H620" stroke="#3f331a" stroke-width="4.6" opacity=".8"/>
          <path d="M0 96H36M0 304H36M0 512H36M584 96H620M584 304H620M584 512H620" stroke="#e8d9a8" stroke-width="1.1" opacity=".45"/>
        </g>
        <g filter="url(#${A(`brush`)})" fill="#4a3f22" opacity=".7">
          <path d="M96 500c40-8 84-4 118 6-40 6-82 4-118-6Z"/>
          <path d="M470 132c34-10 74-8 104 2-36 8-74 8-104-2Z"/>
        </g>
        <g id="js-verse" fill="#2a2416" filter="url(#${A(`brush`)})">
          ${t(A(`c1`),522,`简牍有尽意无穷`,172,27,{size:22})}
          ${t(A(`c2`),490,`一枰黑白古今同`,180,27,{size:22})}
        </g>
        ${r(A(`sealA`),548,470,40,`古`,`本`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${A(`age`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${A(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="5" y="5" width="610" height="610" fill="none" stroke="#5c4a26" stroke-width="2" opacity=".42" filter="url(#${A(`wob`)})"/>
        <rect x="40" y="40" width="540" height="540" fill="none" stroke="#5c4a26" stroke-width="1" opacity=".22" filter="url(#${A(`wob`)})"/>
      `,lineStroke:`#5c4a26`,lineW:1.2,lineOpacity:.76,lineFilter:A(`wob`),starFill:`#54421f`,starR:3.5,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1c1810`:`#f4ecd4`}" stroke="#33280f" stroke-width=".55" stroke-opacity=".45"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".82"/>`:``);},css:`${c()}
        ${l(A(`v`))}
        #board #stones circle { animation: ${A(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var M=e(`gu-songzhi`),N=M.P;M.Q;var P=M.push;P({name:`古风 · 松风煮茶`,swatch:`#8a6038`,pageBg:`#241a12`,vars:{"--bd-bg":`#d8b880`,"--bd-line":`#54381c`,"--bd-star":`#4a3016`,"--st-black":`#191310`,"--st-white":`#f2e6cc`,"--ui-accent":`#8a6038`,"--bd-radius":`4px`},defs:`
        <linearGradient id="${N(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2c994"/><stop offset=".36" stop-color="#dcc088"/>
          <stop offset=".72" stop-color="#cfa870"/><stop offset="1" stop-color="#c39c60"/>
        </linearGradient>
        <radialGradient id="${N(`age`)}" cx="48%" cy="44%" r="74%">
          <stop offset=".46" stop-color="#54350f" stop-opacity="0"/>
          <stop offset=".76" stop-color="#54350f" stop-opacity=".22"/>
          <stop offset="1" stop-color="#432a0a" stop-opacity=".48"/>
        </radialGradient>
        <radialGradient id="${N(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff2c4" stop-opacity=".46"/>
          <stop offset=".56" stop-color="#ffe19c" stop-opacity=".18"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${N(`steam`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff8e2" stop-opacity=".5"/>
          <stop offset=".6" stop-color="#fff8e2" stop-opacity=".16"/>
          <stop offset="1" stop-color="#fff8e2" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${N(`fib`)}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-5)">
          <path d="M0 0V11" stroke="#a87c38" stroke-width=".55" opacity=".3"/>
          <path d="M5.5 0V11" stroke="#f4dcae" stroke-width=".45" opacity=".3"/>
        </pattern>
        <pattern id="${N(`straw`)}" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(80)">
          <path d="M0 0V15" stroke="#b58a44" stroke-width="1.4" opacity=".2"/>
          <path d="M7.5 0V15" stroke="#8f6a2c" stroke-width=".7" opacity=".18"/>
        </pattern>
        <pattern id="${N(`mold`)}" width="270" height="270" patternUnits="userSpaceOnUse">
          <circle cx="32" cy="46" r="1.7" fill="#5c3c14" opacity=".42"/>
          <circle cx="70" cy="24" r="1.1" fill="#3a250a" opacity=".36"/>
          <circle cx="176" cy="60" r="1.5" fill="#5c3c14" opacity=".34"/>
          <circle cx="212" cy="152" r="1.3" fill="#3a250a" opacity=".34"/>
          <circle cx="100" cy="200" r="1.8" fill="#5c3c14" opacity=".32"/>
        </pattern>
        <filter id="${N(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="4" seed="83" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".18" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${N(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="89" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${N(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".13" numOctaves="2" seed="31" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${N(`pine`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="3" seed="47" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
      `,boardFill:`url(#${N(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${N(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${N(`straw`)})" opacity=".34"/>
        <ellipse cx="146" cy="200" rx="168" ry="132" fill="url(#${N(`age`)})" opacity=".3"/>
        <ellipse cx="470" cy="150" rx="110" ry="86" fill="url(#${N(`age`)})" opacity=".22"/>
        <ellipse cx="386" cy="470" rx="150" ry="110" fill="url(#${N(`age`)})" opacity=".26"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${N(`mold`)})"/>
        <g class="${N(`pineFar`)}" filter="url(#${N(`pine`)})" fill="none" stroke="#4a3a2c" opacity=".45" stroke-linecap="round">
          <path d="M40 40C96 76 156 108 232 132" stroke-width="2.4"/>
          <g stroke-width="1.3">
            <path d="M96 74l-16 22"/><path d="M124 92l-18 24"/><path d="M158 110l-20 24"/>
            <path d="M186 122l-18 26"/><path d="M212 130l-14 24"/>
          </g>
        </g>
        <g id="sz-pine" filter="url(#${N(`pine`)})" stroke="#1f1a13" fill="none" stroke-linecap="round">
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
        <g id="sz-fire" filter="url(#${N(`brush`)})">
          <path d="M508 512c14-8 26-4 30 8 2 8-2 14-10 18-10 4-20 0-24-8-3-8 0-14 4-18Z" fill="#4a3a2c" opacity=".6"/>
          <path d="M516 506c4-8 12-12 18-8-2 8-8 14-18 8Z" fill="#6b4a2c" opacity=".45"/>
        </g>
        <path class="${N(`steam1`)}" d="M508 496c-8-16 6-26 0-42" fill="none" stroke="#fff4d8" stroke-width="5" stroke-linecap="round" opacity=".4" filter="url(#${N(`wob`)})"/>
        <path class="${N(`steam2`)}" d="M534 498c10-16-4-28 4-44" fill="none" stroke="#fff4d8" stroke-width="4" stroke-linecap="round" opacity=".34" filter="url(#${N(`wob`)})"/>
        <g id="sz-verse" fill="#261d13" filter="url(#${N(`brush`)})">
          ${t(N(`c1`),522,`松风吹解带`,172,28,{size:23})}
          ${t(N(`c2`),490,`山月照弹琴`,180,28,{size:23})}
        </g>
        ${r(N(`sealA`),548,452,42,`松`,`風`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${N(`age`)})" opacity=".95"/>
        <rect class="${N(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${N(`candle`)})" opacity=".22"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${N(`grain`)})" opacity=".62" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#7a5427" stroke-width="3" opacity=".4" filter="url(#${N(`wob`)})"/>
        <rect x="13.5" y="13.5" width="593" height="593" fill="none" stroke="#5a3d18" stroke-width="1" opacity=".3" filter="url(#${N(`wob`)})"/>
      `,lineStroke:`#54381c`,lineW:1.3,lineOpacity:.78,lineFilter:N(`wob`),starFill:`#4a3016`,starR:3.6,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#191310`:`#f2e6cc`}" stroke="#2e2314" stroke-width=".5" stroke-opacity=".45"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".85"/>`:``);},css:`${c()}
        ${l(N(`v`))}
        @keyframes ${N(`swayA`)} {
          0%,100% { transform: rotate(-1.1deg) }
          50%     { transform: rotate(1.5deg) }
        }
        @keyframes ${N(`swayB`)} {
          0%,100% { transform: rotate(.8deg) }
          50%     { transform: rotate(-1deg) }
        }
        @keyframes ${N(`steam`)} {
          0%   { transform: translateY(14px) scaleY(.6); opacity: 0 }
          30%  { opacity: .5 }
          100% { transform: translateY(-72px) scaleY(1.5); opacity: 0 }
        }
        @keyframes ${N(`candle`)} {
          0%,100% { opacity: .18; transform: translate(0,0) }
          40%     { opacity: .34; transform: translate(6px,-6px) }
          74%     { opacity: .24; transform: translate(-6px,5px) }
        }
        #board #sz-pine    { transform-box: fill-box; transform-origin: 0% 34%; animation: ${N(`swayA`)} 8s ease-in-out infinite; }
        #board .${N(`pineFar`)} { transform-box: fill-box; transform-origin: 0% 10%; animation: ${N(`swayB`)} 12s ease-in-out infinite; }
        #board .${N(`steam1`)} { animation: ${N(`steam`)} 5.6s ease-out infinite; }
        #board .${N(`steam2`)} { animation: ${N(`steam`)} 7.2s ease-out infinite; animation-delay: 2.4s }
        #board .${N(`candle`)} { animation: ${N(`candle`)} 5.2s ease-in-out infinite; }
        #board #stones circle { animation: ${N(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var F=e(`gu-youlan`),I=F.P,L=F.Q,R=F.push;R({name:`古风 · 朱砂落款生宣`,swatch:`#d9c8d4`,pageBg:`#231c26`,vars:{"--bd-bg":`#e7dfe0`,"--bd-line":`#584064`,"--bd-star":`#523a5c`,"--st-black":`#1c1820`,"--st-white":`#f7f1f4`,"--ui-accent":`#a8488f`,"--bd-radius":`5px`},defs:`
        <linearGradient id="${I(`paper`)}" x1="0" y1="0" x2=".78" y2="1">
          <stop offset="0" stop-color="#eee7e6"/><stop offset=".4" stop-color="#e8e0e0"/>
          <stop offset=".74" stop-color="#ded4d6"/><stop offset="1" stop-color="#d2c7ca"/>
        </linearGradient>
        <radialGradient id="${I(`age`)}" cx="50%" cy="44%" r="74%">
          <stop offset=".5" stop-color="#60466a" stop-opacity="0"/>
          <stop offset=".8" stop-color="#60466a" stop-opacity=".16"/>
          <stop offset="1" stop-color="#4c3454" stop-opacity=".38"/>
        </radialGradient>
        <radialGradient id="${I(`bleedw`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a5f86" stop-opacity=".24"/>
          <stop offset=".62" stop-color="#8a5f86" stop-opacity=".1"/>
          <stop offset="1" stop-color="#8a5f86" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${I(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0ce" stop-opacity=".38"/>
          <stop offset=".58" stop-color="#ffe6b0" stop-opacity=".14"/>
          <stop offset="1" stop-color="#ffd894" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${I(`fib`)}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <path d="M0 0V13" stroke="#b4a6b0" stroke-width=".55" opacity=".34"/>
          <path d="M6.5 0V13" stroke="#fbf6f8" stroke-width=".5" opacity=".4"/>
        </pattern>
        <pattern id="${I(`wool`)}" width="21" height="21" patternUnits="userSpaceOnUse">
          <path d="M0 6H21" stroke="#c4b4c0" stroke-width="1.5" opacity=".2"/>
          <path d="M0 15H21" stroke="#f0e8ee" stroke-width="1.2" opacity=".2"/>
        </pattern>
        <pattern id="${I(`mold`)}" width="245" height="245" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="42" r="1.6" fill="#5c4462" opacity=".36"/>
          <circle cx="68" cy="22" r="1" fill="#3a2a42" opacity=".32"/>
          <circle cx="164" cy="56" r="1.5" fill="#5c4462" opacity=".32"/>
          <circle cx="200" cy="146" r="1.2" fill="#3a2a42" opacity=".32"/>
          <circle cx="94" cy="190" r="1.7" fill="#5c4462" opacity=".3"/>
        </pattern>
        <filter id="${I(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".76" numOctaves="4" seed="97" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".13" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${I(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".026" numOctaves="3" seed="101" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${I(`bleed`)}" x="-45%" y="-45%" width="190%" height="190%">
          <feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="37" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="4.2" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="1.7"/>
        </filter>
        <filter id="${I(`brush`)}" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="turbulence" baseFrequency=".17" numOctaves="2" seed="53" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${f}
        ${s}
        ${i(L(`gems`),[[176,208,24,`朱`,.5],[326,172,20,`砂`,.44],[88,318,22,`印`,.42],[262,348,27,`記`,.5],[376,302,19,`生`,.4],[144,456,22,`宣`,.42],[312,470,20,`墨`,.4],[36,176,20,`花`,.38],[392,408,18,`香`,.4]])}
      `,boardFill:`url(#${I(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${I(`fib`)})" opacity=".5"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${I(`wool`)})" opacity=".32"/>
        ${p(`gu-nb-b`,`#8a5f86`,[[206,248,62,`.1`],[176,222,40,`.09`],[256,286,34,`.08`],[420,150,40,`.08`],[390,468,52,`.09`],[430,500,30,`.07`]])}
        <rect x="0" y="0" width="620" height="620" fill="url(#${I(`mold`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${L(`gems`)})" opacity=".8"/>
        ${p(`gu-nb-a`,`#372a3c`,[[148,296,30,`.13`],[430,372,36,`.11`],[256,148,22,`.12`]])}
        <path class="${I(`bleedk`)}" d="M260 262a26 19 0 1 0 1 0Z" fill="#372a3c" opacity=".1" filter="url(#${I(`bleed`)})"/>
        <path class="${I(`bleedk`)}" d="M400 386a20 15 0 1 0 1 0Z" fill="#372a3c" opacity=".1" filter="url(#${I(`bleed`)})"/>
        <g id="yl-verse" filter="url(#${I(`brush`)})">
          <g fill="#c9bcd0" opacity=".5">
            ${t(I(`g1`),526,`闲敲棋子落灯花`,168,28,{size:23})}
            ${t(I(`g2`),492,`夜半清谈共一枰`,176,28,{size:23})}
          </g>
          <g fill="#2b2230">
            ${t(I(`c1`),524,`闲敲棋子落灯花`,170,28,{size:23})}
            ${t(I(`c2`),490,`夜半清谈共一枰`,178,28,{size:23})}
          </g>
        </g>
        ${r(I(`sealA`),548,456,52,`朱`,`記`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${I(`age`)})" opacity=".92"/>
        <rect class="${I(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${I(`candle`)})" opacity=".2"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${I(`grain`)})" opacity=".6" pointer-events="none"/>
      `,frame:`
        <rect x="6.5" y="6.5" width="607" height="607" fill="none" stroke="#8a5f86" stroke-width="2.4" opacity=".3" filter="url(#${I(`wob`)})"/>
      `,lineStroke:`#584064`,lineW:1.15,lineOpacity:.72,lineFilter:I(`wob`),starFill:`#523a5c`,starR:3.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1c1820`:`#f7f1f4`}" stroke="#33283a" stroke-width=".5" stroke-opacity=".42"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.8" opacity=".9"/>`:``);},css:`${c()}
        ${l(I(`v`))}
        @keyframes ${I(`breathe`)} {
          0%,100% { opacity: .78 }
          50%     { opacity: .98 }
        }
        @keyframes ${I(`candle`)} {
          0%,100% { opacity: .16; transform: translate(0,0) }
          42%     { opacity: .32; transform: translate(-7px,6px) }
          76%     { opacity: .22; transform: translate(5px,-6px) }
        }
        #board .${I(`bleedk`)} { transform-box: fill-box; transform-origin: center; animation: ${I(`ink`)} 8s ease-out infinite; }
        @keyframes ${I(`ink`)} {
          0%   { transform: scale(.4); opacity: .9 }
          75%  { transform: scale(1.7); opacity: .12 }
          100% { transform: scale(2); opacity: 0 }
        }
        #board [fill="#b8352a"] { animation: ${I(`breathe`)} 5.6s ease-in-out infinite; }
        #board text[fill="#f2e2c4"] { animation: ${I(`breathe`)} 5.6s ease-in-out infinite; }
        #board .${I(`candle`)} { animation: ${I(`candle`)} 5s ease-in-out infinite; }
        #board #stones circle { animation: ${I(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var z=e(`gu-tezhi`),B=z.P,V=z.Q,H=z.push;H({name:`古风 · 茶色皮纸云子`,swatch:`#6b4a26`,pageBg:`#241a10`,vars:{"--bd-bg":`#cbb083`,"--bd-line":`#4e3517`,"--bd-star":`#463013`,"--st-black":`#15120d`,"--st-white":`#f3ead4`,"--ui-accent":`#8a6230`,"--bd-radius":`3px`},defs:`
        <linearGradient id="${B(`paper`)}" x1="0" y1="0" x2=".82" y2="1">
          <stop offset="0" stop-color="#d6bd92"/><stop offset=".36" stop-color="#cdb083"/>
          <stop offset=".72" stop-color="#bf9d6c"/><stop offset="1" stop-color="#b08e5c"/>
        </linearGradient>
        <radialGradient id="${B(`age`)}" cx="50%" cy="46%" r="72%">
          <stop offset=".44" stop-color="#4e3110" stop-opacity="0"/>
          <stop offset=".74" stop-color="#4e3110" stop-opacity=".24"/>
          <stop offset="1" stop-color="#3d2608" stop-opacity=".5"/>
        </radialGradient>
        <pattern id="${B(`hide`)}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <rect width="16" height="16" fill="none"/>
          <path d="M0 0V16" stroke="#9a7748" stroke-width=".8" opacity=".26"/>
          <path d="M6 0V16" stroke="#e2caa0" stroke-width=".7" opacity=".24"/>
          <path d="M12 0V16" stroke="#8a683c" stroke-width=".5" opacity=".2"/>
        </pattern>
        <pattern id="${B(`hide2`)}" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 12H34M0 26H34" stroke="#96703c" stroke-width="1.6" opacity=".14"/>
          <path d="M18 0V34" stroke="#c0a06c" stroke-width="1.2" opacity=".12"/>
        </pattern>
        <pattern id="${B(`mold`)}" width="255" height="255" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="42" r="1.8" fill="#4e3110" opacity=".42"/>
          <circle cx="70" cy="22" r="1.1" fill="#331f08" opacity=".36"/>
          <circle cx="170" cy="58" r="1.6" fill="#4e3110" opacity=".36"/>
          <circle cx="206" cy="148" r="1.3" fill="#331f08" opacity=".34"/>
          <circle cx="98" cy="194" r="1.8" fill="#4e3110" opacity=".34"/>
        </pattern>
        <filter id="${B(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="4" seed="113" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".22" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${B(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="107" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${B(`soft`)}" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="127" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale=".8" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation=".25"/>
        </filter>
        <filter id="${B(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".09" numOctaves="2" seed="59" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="${V(`blk`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#5c5347"/><stop offset=".3" stop-color="#332c22"/>
          <stop offset=".7" stop-color="#1d1811"/><stop offset="1" stop-color="#0e0b07"/>
        </radialGradient>
        <radialGradient id="${V(`wht`)}" cx="34%" cy="26%" r="78%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#f6efdc"/>
          <stop offset=".72" stop-color="#e2d5b6"/><stop offset="1" stop-color="#c2ad84"/>
        </radialGradient>
        ${s}
      `,boardFill:`url(#${B(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${B(`hide`)})" opacity=".55"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${B(`hide2`)})" opacity=".4"/>
        <ellipse cx="150" cy="196" rx="170" ry="136" fill="url(#${B(`age`)})" opacity=".3"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${B(`mold`)})"/>
        <g filter="url(#${B(`brush`)})" fill="#3c2a15" opacity=".42">
          <path d="M-10 132c44-6 74-24 96-52 18 24 46 40 88 44-40 10-70 26-92 52-16-26-46-40-92-44Z"/>
          <path d="M400 74c34-4 58-18 76-40 14 18 36 30 68 34-30 8-54 20-72 40-12-20-36-32-72-34Z" opacity=".8"/>
          <path d="M92 530c30-2 52-14 68-32 12 16 32 26 60 28-26 8-46 18-62 34-10-16-32-28-66-30Z" opacity=".7"/>
        </g>
        <g id="tz-verse" fill="#241a0e" filter="url(#${B(`brush`)})">
          ${t(B(`c1`),524,`茶烟轻扬落花风`,172,27,{size:22})}
          ${t(B(`c2`),492,`闲对楸枰倾一壶`,180,27,{size:22})}
        </g>
        ${r(B(`sealA`),548,452,42,`雲`,`子`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${B(`age`)})" opacity=".95"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${B(`grain`)})" opacity=".68" pointer-events="none"/>
      `,frame:`
        <rect x="5" y="5" width="610" height="610" fill="none" stroke="#3d2608" stroke-width="4.6" opacity=".62" filter="url(#${B(`wob`)})"/>
        <rect x="12" y="12" width="596" height="596" fill="none" stroke="#8a6230" stroke-width="1.4" opacity=".42" filter="url(#${B(`wob`)})"/>
      `,lineStroke:`#4e3517`,lineW:2,lineOpacity:.84,lineFilter:B(`wob`),starFill:`#463013`,starR:4.1,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#3d2608" stroke-width="3.2" opacity=".8" filter="url(#${B(`wob`)})"/>
        <path d="M50 50H570V570H50Z" fill="none" stroke="#8a6230" stroke-width="1" opacity=".45" filter="url(#${B(`wob`)})"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=V(i===1?`blk`:`wht`),s=i===1?`.34`:`.86`,c=`<circle cx="${t}" cy="${n}" r="${r}" fill="url(#${o})" filter="url(#${B(`soft`)})"/><ellipse cx="${t-r*.32}" cy="${n-r*.38}" rx="${r*.34}" ry="${r*.21}" fill="#fffdf4" opacity="${s}" transform="rotate(-34 ${t-r*.32} ${n-r*.38})"/><circle cx="${t-r*.5}" cy="${n-r*.52}" r="${r*.1}" fill="#fff" opacity="${i===1?`.4`:`.92`}"/><circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="#231a0e" stroke-width="${r*.07}" opacity=".4"/><circle class="${B(`core`)}" cx="${t}" cy="${n}" r="${r*.82}" fill="none" stroke="${i===1?`#5a5040`:`#c2ad84`}" stroke-width="${r*.07}" opacity=".3"/><circle cx="${t}" cy="${n}" r="${r+r*.05}" fill="none" stroke="#1c1408" stroke-width="${r*.04}" opacity=".34"/>`;return a&&(c+=`<circle cx="${t}" cy="${n}" r="${r+3.4}" fill="none" stroke="#b8352a" stroke-width="1.7" opacity=".85"/>`),c;},css:`${c()}
        ${l(B(`v`))}
        @keyframes ${B(`glow`)} {
          0%,100% { opacity: .12 }
          50%     { opacity: .42 }
        }
        /* 云子温润：内圈柔光极缓地明灭，像灯下的棋子反光 */
        #board .${B(`core`)} { transform-box: fill-box; transform-origin: center; animation: ${B(`glow`)} 5.5s ease-in-out infinite; }
        #board #stones circle { animation: ${B(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var U=e(`gu-gupu`),W=U.P;U.Q;var G=U.push;G({name:`古风 · 古谱残卷`,swatch:`#9a7434`,pageBg:`#211a0f`,vars:{"--bd-bg":`#dcc79a`,"--bd-line":`#57401c`,"--bd-star":`#4d3816`,"--st-black":`#1a150e`,"--st-white":`#f4ebd6`,"--ui-accent":`#94702c`,"--bd-radius":`2px`},defs:`
        <linearGradient id="${W(`paper`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e6d3a8"/><stop offset=".34" stop-color="#dcc79a"/>
          <stop offset=".7" stop-color="#cdb482"/><stop offset="1" stop-color="#c0a56f"/>
        </linearGradient>
        <radialGradient id="${W(`age`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".4" stop-color="#4e3610" stop-opacity="0"/>
          <stop offset=".72" stop-color="#4e3610" stop-opacity=".24"/>
          <stop offset="1" stop-color="#3a2708" stop-opacity=".52"/>
        </radialGradient>
        <radialGradient id="${W(`fox`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#8a5a18" stop-opacity=".3"/>
          <stop offset=".58" stop-color="#8a5a18" stop-opacity=".13"/>
          <stop offset="1" stop-color="#8a5a18" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${W(`candle`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff0c0" stop-opacity=".4"/>
          <stop offset=".56" stop-color="#ffe096" stop-opacity=".15"/>
          <stop offset="1" stop-color="#ffcf78" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${W(`fib`)}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <path d="M0 0V14" stroke="#a8802c" stroke-width=".6" opacity=".3"/>
          <path d="M7 0V14" stroke="#f2dfae" stroke-width=".5" opacity=".3"/>
        </pattern>
        <pattern id="${W(`frame`)}" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#8a6a2c" opacity=".22"/>
          <path d="M0 0H3" stroke="#5a4218" stroke-width=".5" opacity=".4"/>
        </pattern>
        <pattern id="${W(`mold`)}" width="235" height="235" patternUnits="userSpaceOnUse">
          <circle cx="26" cy="38" r="1.7" fill="#4e3610" opacity=".44"/>
          <circle cx="64" cy="20" r="1.1" fill="#331f06" opacity=".38"/>
          <circle cx="160" cy="54" r="1.6" fill="#4e3610" opacity=".38"/>
          <circle cx="196" cy="142" r="1.3" fill="#331f06" opacity=".36"/>
          <circle cx="88" cy="184" r="1.8" fill="#4e3610" opacity=".36"/>
        </pattern>
        <filter id="${W(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="4" seed="131" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".2" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${W(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="3" seed="137" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${W(`broken`)}" x="-9%" y="-9%" width="118%" height="118%">
          <feTurbulence type="turbulence" baseFrequency=".03" numOctaves="4" seed="149" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${W(`brush`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".1" numOctaves="2" seed="73" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
      `,boardFill:`url(#${W(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${W(`fib`)})" opacity=".5"/>
        <ellipse cx="160" cy="206" rx="176" ry="140" fill="url(#${W(`fox`)})"/>
        <ellipse cx="452" cy="140" rx="120" ry="92" fill="url(#${W(`fox`)})" opacity=".8"/>
        <ellipse cx="410" cy="470" rx="156" ry="118" fill="url(#${W(`fox`)})" opacity=".9"/>
        <ellipse cx="120" cy="450" rx="90" ry="70" fill="url(#${W(`fox`)})" opacity=".7"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${W(`mold`)})"/>
        <g id="gp-note" filter="url(#${W(`brush`)})" opacity=".5">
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
        <g id="gp-title" fill="#241a0c" filter="url(#${W(`brush`)})">
          <text class="${W(`t`)}" x="120" y="452" font-size="30" opacity=".92">古</text>
          <text class="${W(`t`)}" x="120" y="488" font-size="30" opacity=".92">譜</text>
          <text class="${W(`t`)}" x="120" y="524" font-size="30" opacity=".92">殘</text>
          <text class="${W(`t`)}" x="120" y="560" font-size="30" opacity=".92">卷</text>
          <text class="${W(`t`)}" x="170" y="560" font-size="30" opacity=".92">第</text>
          <text class="${W(`t`)}" x="200" y="560" font-size="30" opacity=".92">三</text>
          <text class="${W(`t`)}" x="230" y="560" font-size="30" opacity=".92">局</text>
        </g>
        <g id="gp-verse" fill="#2a1f10" filter="url(#${W(`brush`)})">
          ${t(W(`c1`),522,`此局黑先如何取胜`,158,26,{size:20})}
          ${t(W(`c2`),494,`谱载于甲子仲秋`,166,26,{size:20})}
        </g>
        ${n(W(`s1`),556,452,30,`谱`)}
        ${r(W(`sealA`),552,508,40,`殘`,`卷`)}
        <rect x="0" y="0" width="620" height="620" fill="url(#${W(`age`)})" opacity=".96"/>
        <rect class="${W(`candle`)}" x="0" y="0" width="620" height="620" fill="url(#${W(`candle`)})" opacity=".18"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${W(`grain`)})" opacity=".7" pointer-events="none"/>
      `,frame:`
        <rect x="4.5" y="4.5" width="611" height="611" fill="none" stroke="#3a2708" stroke-width="5" opacity=".55"/>
        <rect x="11" y="11" width="598" height="598" fill="none" stroke="#3a2708" stroke-width="1.6" opacity=".45"/>
        <rect x="6" y="6" width="608" height="608" fill="none" stroke="#94702c" stroke-width=".9" opacity=".3" filter="url(#${W(`broken`)})"/>
      `,lineStroke:`#57401c`,lineW:1.5,lineOpacity:.52,lineFilter:W(`broken`),starFill:`#4d3816`,starR:3.4,starOpacity:.75,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#4d3816" stroke-width="2" opacity=".5" filter="url(#${W(`broken`)})"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#1a150e`:`#f4ebd6`}" stroke="#2c2212" stroke-width=".5" stroke-opacity=".42"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+3}" fill="none" stroke="#b8352a" stroke-width="1.6" opacity=".8"/>`:``);},css:`${c()}
        ${l(W(`v`))}
        @keyframes ${W(`flick`)} {
          0%,100% { opacity: .4 }
          46%     { opacity: .62 }
          74%     { opacity: .46 }
        }
        @keyframes ${W(`candle`)} {
          0%,100% { opacity: .14; transform: translate(0,0) }
          38%     { opacity: .3; transform: translate(-8px,-4px) }
          72%     { opacity: .2; transform: translate(6px,6px) }
        }
        #board .${W(`t`)} { animation: ${W(`flick`)} 6.4s ease-in-out infinite; }
        #board .${W(`t`)}:nth-of-type(2) { animation-delay: -1.1s }
        #board .${W(`t`)}:nth-of-type(3) { animation-delay: -2.3s }
        #board .${W(`t`)}:nth-of-type(4) { animation-delay: -3.4s }
        #board .${W(`t`)}:nth-of-type(5) { animation-delay: -4.6s }
        #board .${W(`t`)}:nth-of-type(6) { animation-delay: -5.2s }
        #board .${W(`t`)}:nth-of-type(7) { animation-delay: -2.9s }
        #board .${W(`candle`)} { animation: ${W(`candle`)} 4.4s ease-in-out infinite; }
        #board #stones circle { animation: ${W(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});var ee=e(`gu-zhugui`),K=ee.P;ee.Q;var te=ee.push;te({name:`古风 · 瘦金洒金熟宣`,swatch:`#a8842c`,pageBg:`#1f1b10`,vars:{"--bd-bg":`#e9dcb8`,"--bd-line":`#3d3117`,"--bd-star":`#33290f`,"--st-black":`#14120c`,"--st-white":`#faf4e2`,"--ui-accent":`#a8842c`,"--bd-radius":`2px`},defs:`
        <linearGradient id="${K(`paper`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f0e6c8"/><stop offset=".38" stop-color="#e9dcb8"/>
          <stop offset=".74" stop-color="#ddcda4"/><stop offset="1" stop-color="#d2c092"/>
        </linearGradient>
        <radialGradient id="${K(`sheen`)}" cx="38%" cy="30%" r="78%">
          <stop offset="0" stop-color="#fffbe8" stop-opacity=".5"/>
          <stop offset=".46" stop-color="#fff8dc" stop-opacity=".14"/>
          <stop offset="1" stop-color="#fff8dc" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${K(`age`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".52" stop-color="#5c4a12" stop-opacity="0"/>
          <stop offset=".8" stop-color="#5c4a12" stop-opacity=".14"/>
          <stop offset="1" stop-color="#48380a" stop-opacity=".34"/>
        </radialGradient>
        <radialGradient id="${K(`gold`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#c9a13c" stop-opacity=".9"/>
          <stop offset=".6" stop-color="#c9a13c" stop-opacity=".35"/>
          <stop offset="1" stop-color="#c9a13c" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${K(`fib`)}" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-2)">
          <path d="M0 0V17" stroke="#b09a5c" stroke-width=".45" opacity=".22"/>
          <path d="M8.5 0V17" stroke="#fffbee" stroke-width=".4" opacity=".3"/>
        </pattern>
        <pattern id="${K(`silk`)}" width="23" height="23" patternUnits="userSpaceOnUse">
          <path d="M0 11.5H23" stroke="#c0a86a" stroke-width=".8" opacity=".16"/>
          <path d="M11.5 0V23" stroke="#fffbe8" stroke-width=".7" opacity=".2"/>
        </pattern>
        <pattern id="${K(`mold`)}" width="265" height="265" patternUnits="userSpaceOnUse">
          <circle cx="32" cy="44" r="1.2" fill="#5c4a12" opacity=".3"/>
          <circle cx="70" cy="22" r=".8" fill="#3a2c06" opacity=".26"/>
          <circle cx="172" cy="58" r="1.1" fill="#5c4a12" opacity=".26"/>
          <circle cx="208" cy="150" r=".9" fill="#3a2c06" opacity=".26"/>
          <circle cx="98" cy="196" r="1.3" fill="#5c4a12" opacity=".26"/>
        </pattern>
        <pattern id="${K(`golddust`)}" width="120" height="120" patternUnits="userSpaceOnUse">
          <circle class="${K(`g`)}" cx="14" cy="22" r="2.6" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="58" cy="42" r="1.9" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="92" cy="18" r="2.2" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="34" cy="72" r="1.6" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="106" cy="76" r="2.4" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="76" cy="102" r="2" fill="url(#${K(`gold`)})"/>
          <circle class="${K(`g`)}" cx="18" cy="108" r="1.4" fill="url(#${K(`gold`)})"/>
        </pattern>
        <filter id="${K(`grain`)}" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.05" numOctaves="3" seed="151" result="n"/>
          <feColorMatrix in="n" type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".09" intercept="0"/></feComponentTransfer>
        </filter>
        <filter id="${K(`wob`)}" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="157" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale=".9" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="${K(`thin`)}" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="turbulence" baseFrequency=".24" numOctaves="2" seed="83" result="w"/>
          <feDisplacementMap in="SourceGraphic" in2="w" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        ${s}
      `,boardFill:`url(#${K(`paper`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`fib`)})" opacity=".45"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`silk`)})" opacity=".4"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`sheen`)})"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`golddust`)})" opacity=".8"/>
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`mold`)})"/>
        <g id="zg-verse" filter="url(#${K(`thin`)})" fill="#1f1a10">
          ${o(K(`c1`),522,`天工开物一枰间`,164,27,23)}
          ${o(K(`c2`),486,`瘦金题字小如蝇`,172,27,23)}
          ${o(K(`c3`),450,`细线棋枰留白雪`,180,27,23)}
          ${o(K(`c4`),414,`一灯如豆照残编`,188,27,23)}
        </g>
        ${r(K(`sealA`),552,450,46,`金`,`石`)}
        ${n(K(`sealB`),552,506,24,`雅`,{radius:12})}
        <rect x="0" y="0" width="620" height="620" fill="url(#${K(`age`)})" opacity=".9"/>
        <rect x="0" y="0" width="620" height="620" filter="url(#${K(`grain`)})" opacity=".5" pointer-events="none"/>
      `,frame:`
        <rect x="4.5" y="4.5" width="611" height="611" fill="none" stroke="#3d3117" stroke-width="2.4" opacity=".62" filter="url(#${K(`wob`)})"/>
        <rect x="9.5" y="9.5" width="601" height="601" fill="none" stroke="#a8842c" stroke-width="1" opacity=".5" filter="url(#${K(`wob`)})"/>
        <rect x="14.5" y="14.5" width="591" height="591" fill="none" stroke="#3d3117" stroke-width=".6" opacity=".34" filter="url(#${K(`wob`)})"/>
      `,lineStroke:`#3d3117`,lineW:.85,lineOpacity:.88,lineFilter:K(`wob`),starFill:`#33290f`,starR:2.7,gridExtra:`
        <path d="M46 46H574V574H46Z" fill="none" stroke="#33290f" stroke-width="1.4" opacity=".85" filter="url(#${K(`wob`)})"/>
      `,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast;return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i===1?`#14120c`:`#faf4e2`}" stroke="#2a2413" stroke-width=".45" stroke-opacity=".4"/>`+(a?`<circle cx="${t}" cy="${n}" r="${r+2.6}" fill="none" stroke="#b8352a" stroke-width="1.5" opacity=".85"/>`:``);},css:`${c()}
        ${l(K(`v`))}
        @keyframes ${K(`shine`)} {
          0%,100% { opacity: .45 }
          50%     { opacity: .95 }
        }
        #board .${K(`g`)} { animation: ${K(`shine`)} 4.2s ease-in-out infinite; }
        #board .${K(`g`)}:nth-of-type(2n) { animation-delay: -1.2s }
        #board .${K(`g`)}:nth-of-type(3n) { animation-delay: -2.4s }
        #board .${K(`g`)}:nth-of-type(5n) { animation-delay: -3.1s }
        #board #stones circle { animation: ${K(`v`)}-settle .22s cubic-bezier(.34,1.56,.64,1) both; }
      `});}(),d=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,d.push(t);}};},t=15,n=46,r=528/14,i=function(e){return n+e*r;},o=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},s=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.bf,r=n===void 0?`.02`:n,i=t.oct,a=i===void 0?2:i,o=t.seed,s=o===void 0?7:o,c=t.scale;return`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="${a}" seed="${s}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${c===void 0?3:c}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`;},c=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},l=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.13`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.8`:o,c=t.sat,l=c===void 0?0:c;return`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="2" seed="${a}"/>
      <feColorMatrix type="saturate" values="${l}"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},u=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?`#fff`:n,i=t.op,a=i===void 0?.3:i,o=t.gap,s=o===void 0?7:o,c=t.r,l=c===void 0?.9:c;return`
    <pattern id="${e(`specks`)}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">
      <circle cx="${s*.2}" cy="${s*.3}" r="${l}" fill="${r}" opacity="${a}"/>
      <circle cx="${s*.72}" cy="${s*.66}" r="${(l*.75).toFixed(2)}" fill="${r}" opacity="${(a*.8).toFixed(2)}"/>
      <circle cx="${s*.45}" cy="${s*.9}" r="${(l*.6).toFixed(2)}" fill="${r}" opacity="${(a*.6).toFixed(2)}"/>
    </pattern>`;},f=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?`#9ab`:n,i=t.op,a=i===void 0?.5:i,o=t.gap,s=o===void 0?22:o,c=t.w,l=c===void 0?1:c;return`
    <pattern id="${e(`rules`)}" width="10" height="${s}" patternUnits="userSpaceOnUse">
      <path d="M0 ${s/2}H10" stroke="${r}" stroke-width="${l}" opacity="${a}"/>
    </pattern>`;},p=function(e){var t=e.replace(`#`,``),n=[0,2,4].map(function(e){return parseInt(t.slice(e,e+2),16)/255;}).map(function(e){return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4);});return .2126*n[0]+.7152*n[1]+.0722*n[2];},m=function(e,t){var n=p(e),r=p(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05);},h=function(e,t){var n=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).tol,r=n===void 0?2.2:n;if(m(e,t)>=r)return null;var i=p(t);return i<.18?`rgba(255,250,238,.75)`:i>.55?`rgba(30,24,16,.72)`:p(e)>i?`rgba(30,24,16,.7)`:`rgba(255,250,238,.65)`;},g=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,s=a===void 0?.14:a,c=i.n,l=c===void 0?14:c,u=o(r),d=[],f=0;f<l;f+=1){var p=f/l*Math.PI*2,m=n*(1-s/2+u()*s);d.push([e+Math.cos(p)*m,t+Math.sin(p)*m]);}for(var h=`M${d[0][0].toFixed(1)} ${d[0][1].toFixed(1)}`,g=0;g<l;g+=1){var _=d[(g+1)%l],v=d[(g+2)%l];h+=`Q${_[0].toFixed(1)} ${_[1].toFixed(1)} ${((_[0]+v[0])/2).toFixed(1)} ${((_[1]+v[1])/2).toFixed(1)}`;}return`${h}Z`;},_=function(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.stroke,s=a===void 0?`#2a2018`:a,c=r.jit,l=c===void 0?3:c,u=r.w0,d=u===void 0?2:u,f=r.w1,p=f===void 0?1.2:f,m=r.seed,h=m===void 0?20260924:m,g=r.filter,_=g===void 0?`wob`:g,v=r.lean,y=v===void 0?0:v,b=o(h),x=(b()-.5)*l*1.6,S=``,C=0;C<t;C+=1){var w=i(C),T=function(){return x*.5+(b()-.5)*l;};S+=`<path d="M${n} ${(w+T()).toFixed(1)} Q${(310+y).toFixed(1)} ${(w+T()).toFixed(1)} 574 ${(w+T()).toFixed(1)}"
              fill="none" stroke="${s}" stroke-width="${(d+b()*p).toFixed(1)}"
              stroke-linecap="round" opacity="${(.8+b()*.2).toFixed(2)}"
              ${_?`filter="url(#${e(_)})"`:``}/>`,S+=`<path d="M${(w+x*.6+(b()-.5)*l).toFixed(1)} ${n} Q${(w+x*.6).toFixed(1)} ${(310+y).toFixed(1)} ${(w+x*.6+(b()-.5)*l).toFixed(1)} 574"
              fill="none" stroke="${s}" stroke-width="${(d+b()*p).toFixed(1)}"
              stroke-linecap="round" opacity="${(.8+b()*.2).toFixed(2)}"
              ${_?`filter="url(#${e(_)})"`:``}/>`;}return S;},v=function(e){var t=e.P,n=e.body,r=e.bodyAlt,i=e.ink,a=e.inkAlt,o=e.ring,s=e.board,c=e.boardAlt,l=e.wob,u=l===void 0?.16:l,d=e.n,f=d===void 0?13:d,p=e.edge,m=p===void 0?.2:p,_=e.touch;return function(e){var l=e.x,d=e.y,p=e.r,v=e.player,y=e.isLast,b=Math.round(l*13+d*7+v*211),x=v===1?n:r,S=v===1?i:a||i,C=h(x,v===1?s||`#fff`:c||s||`#fff`),w=``;return C&&(w+=`<path d="${g(l,d,p+1.4,b,{wob:u*.7,n:f})}" fill="none"
              stroke="${C}" stroke-width="${(p*(m+.1)).toFixed(2)}"
              filter="url(#${t(`wob2`)})"/>`),_&&(w+=_.before?_.before({x:l,y:d,r:p,player:v,seed:b,P:t}):``),w+=`<path d="${g(l,d,p,b,{wob:u,n:f})}" fill="${x}" stroke="${S}"
            stroke-width="${(p*m).toFixed(2)}" stroke-linejoin="round"
            filter="url(#${t(`wob2`)})"/>`,_&&(w+=_.after?_.after({x:l,y:d,r:p,player:v,seed:b,P:t}):``),y&&(w+=`<path d="${g(l,d,p+4.5,b+5,{wob:u*.6,n:f})}" fill="none"
              stroke="${o}" stroke-width="2.4" filter="url(#${t(`wob2`)})"/>`),w;};},y=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.bodyOf,i=n.board,a=n.scale,o=a===void 0?1.08:a,s=n.w,c=s===void 0?.2:s;return function(n){var a=n.x,s=n.y,l=n.r,u=n.player,d=h(r(u),i);if(!d)return t(n);var f=Math.round(a*13+s*7+u*211);return`<path d="${g(a,s,l*o,f,{wob:.1})}" fill="none"
                     stroke="${d}" stroke-width="${(l*c).toFixed(2)}"
                     filter="url(#${e(`wob2`)})"/>`+t(n);};},b=e(`naive-crayon`),x=b.P,S=b.push,C=v({P:x,board:`#f2ead8`,boardAlt:`#f2ead8`,body:`#3a3a86`,bodyAlt:`#f0e2b4`,ink:`#22306a`,inkAlt:`#c8a44a`,ring:`#d84a3a`,wob:.2,n:12,edge:.24,touch:{after:function(e){for(var t=e.x,n=e.y,r=e.r,i=e.player,a=e.seed,s=o(a+3),c=``,l=0;l<9;l+=1){var u=s()*Math.PI*2,d=r*(.98+s()*.2);c+=`<circle cx="${(t+Math.cos(u)*d).toFixed(1)}" cy="${(n+Math.sin(u)*d).toFixed(1)}"
                    r="${(r*(.05+s()*.06)).toFixed(2)}"
                    fill="${i===1?`#4a4a9e`:`#f8ecc4`}" opacity="${(.5+s()*.4).toFixed(2)}"/>`;}return c;}}});S({name:`手工素人 · 蜡笔粗画`,swatch:`#d84a3a`,pageBg:`#2a2620`,vars:{"--bd-bg":`#eef2f6`,"--bd-line":`#3a3a86`,"--bd-star":`#d84a3a`,"--st-black":`#3a3a86`,"--st-white":`#f0e2b4`,"--ui-accent":`#d84a3a`,"--bd-radius":`12px`},defs:`
        ${s(x(`wob`),{bf:`.022`,oct:2,seed:311,scale:4.2})}
        ${s(x(`wob2`),{bf:`.04`,oct:2,seed:322,scale:5.6})}
        ${l(x,{slope:`.14`,seed:71,bf:`.68`})}
        ${u(x,{color:`#8ab0d8`,op:.3,gap:6,r:1})}
        <linearGradient id="${x(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f4f8fb"/><stop offset="1" stop-color="#dfe7ef"/>
        </linearGradient>
        <!-- 练习本的蓝色竖线（与横线格不同，蜡笔在竖条格上涂色更像小孩作业） -->
        <pattern id="${x(`vlines`)}" width="31" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0V10" stroke="#a8c4e0" stroke-width=".9" opacity=".55"/>
        </pattern>
      `,boardFill:`url(#${x(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${x(`base`)})"/>
        <!-- 练习本竖线 -->
        <rect width="620" height="620" fill="url(#${x(`vlines`)})" opacity=".8"/>
        <!-- 纸的涂蜡感：一层白蜡点 -->
        <rect width="620" height="620" fill="url(#${x(`specks`)})" opacity=".5"/>
        <!-- 越界涂色：四角被孩子涂出去又停下的几笔 -->
        <g opacity=".55" filter="url(#${x(`wob`)})" fill="none" stroke-linecap="round">
          <path d="M28 96c30-26 66-40 104-46" stroke="#d84a3a" stroke-width="11"/>
          <path d="M492 40c34 6 64 22 88 48" stroke="#3a3a86" stroke-width="10"/>
          <path d="M40 520c26 22 58 34 94 38" stroke="#3a8a4a" stroke-width="11"/>
        </g>
        <rect width="620" height="620" filter="url(#${x(`grain`)})" opacity=".5"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:`#d84a3a`,starR:6,gridExtra:_(x,{stroke:`#3a3a86`,jit:4.2,w0:3.2,w1:1.6,seed:8181,filter:`wob`,lean:-18}),stone:C,css:``});var w=e(`naive-oilpastel`),T=w.P,E=w.push,D=y(T,function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*17+n*11+i*337),s=i===1?`#2e2a3c`:`#f6e6c0`,c=h(s,`#d6c096`),l=``;c&&(l+=`<path d="${g(t,n,r+1.6,o,{wob:.12})}" fill="none" stroke="${c}"
                stroke-width="${(r*.28).toFixed(2)}"/>`),l+=`<path d="${g(t,n,r,o,{wob:.17,n:12})}" fill="${s}"
              filter="url(#${T(`wob2`)})"/>`;for(var u=[{dy:-.42,c:i===1?`#4a4468`:`#fff8e0`,w:.4,op:.85,len:1.3},{dy:.06,c:i===1?`#221e30`:`#e8d4a4`,w:.44,op:.9,len:1.5},{dy:.5,c:i===1?`#5a5478`:`#fffaf0`,w:.34,op:.7,len:1},{dy:.96,c:i===1?`#1a1626`:`#d8c090`,w:.3,op:.6,len:.8}],d=0,f=u;d<f.length;d++){var p=f[d],m=n+r*p.dy,_=r*p.len*.5;l+=`<path d="M${(t-_).toFixed(1)} ${m.toFixed(1)} Q${t.toFixed(1)} ${(m+(p.dy<0?r*.1:-r*.1)).toFixed(1)} ${(t+_).toFixed(1)} ${m.toFixed(1)}"
                fill="none" stroke="${p.c}" stroke-width="${(r*p.w).toFixed(2)}"
                stroke-linecap="round" opacity="${p.op}"
                filter="url(#${T(`soft`)})"/>`;}return a&&(l+=`<path d="${g(t,n,r+4.5,o+8,{wob:.1})}" fill="none"
                stroke="#c8612a" stroke-width="3.2" filter="url(#${T(`soft`)})"/>`),l;},{bodyOf:function(e){return e===1?`#2e2a3c`:`#f6e6c0`;},board:`#d6c096`});E({name:`手工素人 · 油彩棒涂`,swatch:`#c8612a`,pageBg:`#2a2418`,vars:{"--bd-bg":`#c8b088`,"--bd-line":`#4a3a26`,"--bd-star":`#8a3a1c`,"--st-black":`#2e2a3c`,"--st-white":`#f6e6c0`,"--ui-accent":`#c8612a`,"--bd-radius":`14px`},defs:`
        ${s(T(`wob`),{bf:`.018`,oct:2,seed:411,scale:3.4})}
        ${s(T(`wob2`),{bf:`.03`,oct:2,seed:422,scale:4.6})}
        ${l(T,{slope:`.16`,seed:82,bf:`.6`})}
        <filter id="${T(`soft`)}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.9"/>
        </filter>
        <linearGradient id="${T(`base`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#e2cfa8"/><stop offset="1" stop-color="#cbb488"/>
        </linearGradient>
      `,boardFill:`url(#${T(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${T(`base`)})"/>
        <!-- 厚涂的几大笔：压住四边，颜色互相蹭 -->
        <g filter="url(#${T(`soft`)})" opacity=".6">
          <path d="M16 74c60-22 128-30 196-24" fill="none" stroke="#1c4a5a" stroke-width="30" stroke-linecap="round"/>
          <path d="M418 34c56 4 106 20 146 48" fill="none" stroke="#8a3a1c" stroke-width="26" stroke-linecap="round"/>
          <path d="M22 542c58 20 120 26 180 20" fill="none" stroke="#6a4a1c" stroke-width="28" stroke-linecap="round"/>
          <path d="M432 578c54-8 100-26 138-54" fill="none" stroke="#4a2a5a" stroke-width="24" stroke-linecap="round"/>
        </g>
        <rect width="620" height="620" filter="url(#${T(`grain`)})" opacity=".56"/>
      `,lineStroke:`#2a1c0e`,lineW:3.6,lineOpacity:.92,lineFilter:T(`wob`),starFill:`#8a3a1c`,starR:7,stone:D,css:``});var O=e(`naive-chalkboard`),k=O.P,A=O.push;A({name:`手工素人 · 黑板粉笔`,swatch:`#7ac8a8`,pageBg:`#101814`,vars:{"--bd-bg":`#22362c`,"--bd-line":`#cfe4d8`,"--bd-star":`#e8e4d8`,"--st-black":`#1a2a22`,"--st-white":`#e8e4d8`,"--ui-accent":`#7ac8a8`,"--bd-radius":`6px`},defs:`
        ${s(k(`wob`),{bf:`.024`,oct:2,seed:511,scale:3.8})}
        ${s(k(`wob2`),{bf:`.045`,oct:2,seed:522,scale:5})}
        ${l(k,{slope:`.17`,seed:93,bf:`.62`})}
        ${u(k,{color:`#e8e4d8`,op:.18,gap:9,r:1.1})}
        <linearGradient id="${k(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#2a4236"/><stop offset=".5" stop-color="#22362c"/>
          <stop offset="1" stop-color="#1a2a22"/>
        </linearGradient>
      `,boardFill:`url(#${k(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${k(`base`)})"/>
        <!-- 擦不干净的旧板书残迹：几道模糊的白痕 -->
        <g stroke="#d8d4c8" fill="none" stroke-linecap="round" filter="url(#${k(`wob`)})" opacity=".17">
          <path d="M60 92h180M60 118h240M300 118h96" stroke-width="13"/>
          <path d="M420 470h140M400 496h180M400 522h104" stroke-width="12"/>
          <path d="M70 300h84M40 326h116" stroke-width="11"/>
        </g>
        <!-- 粉笔灰：满版细白点 -->
        <rect width="620" height="620" fill="url(#${k(`specks`)})" opacity=".6"/>
        <rect width="620" height="620" filter="url(#${k(`grain`)})" opacity=".55"/>
      `,lineStroke:`#cfe4d8`,lineW:1.5,lineOpacity:.62,lineFilter:k(`wob`),starFill:`#e8e4d8`,starR:3.6,starOpacity:.8,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,s=Math.round(t*19+n*23+i*401),c=i===1?`#1a2a22`:`#e8e4d8`,l=i===1?`#7ac8a8`:`#3a3a34`,u=``,d=o(s),f=d()*Math.PI*2,p=.5+d()*.5,m=function(e){var r=f,i=f+Math.PI*2-p,a=[t+Math.cos(r)*e,n+Math.sin(r)*e],o=[t+Math.cos(i)*e,n+Math.sin(i)*e],s=+(i-r>Math.PI);return`M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${e.toFixed(1)} ${e.toFixed(1)} 0 ${s} 1 ${o[0].toFixed(1)} ${o[1].toFixed(1)}`;};return u+=`<path d="${g(t,n,r,s,{wob:.14})}" fill="${c}" opacity="${i===1?.82:.9}"
              filter="url(#${k(`wob2`)})"/>`,u+=`<path d="${m(r)}" fill="none" stroke="${l}" stroke-width="${(r*.22).toFixed(2)}"
              stroke-linecap="round" opacity=".85" filter="url(#${k(`wob2`)})"/>`,u+=`<path d="${m(r*(.84+d()*.1))}" fill="none" stroke="${l}"
              stroke-width="${(r*.14).toFixed(2)}" stroke-linecap="round" opacity=".5"
              filter="url(#${k(`wob2`)})"/>`,i===1&&(u+=`<path d="M${(t-r*.34).toFixed(1)} ${(n+r*.3).toFixed(1)}
                   l${(r*.68).toFixed(1)} ${(-r*.6).toFixed(1)}"
                fill="none" stroke="${l}" stroke-width="${(r*.16).toFixed(2)}"
                stroke-linecap="round" opacity=".7" filter="url(#${k(`wob2`)})"/>`),a&&(u+=`<path d="${g(t,n,r+5,s+6,{wob:.1})}" fill="none"
                stroke="#f0e8d0" stroke-width="3" opacity=".9" filter="url(#${k(`wob2`)})"/>`),u;},css:``});var j=e(`naive-whiteboard`),M=j.P,N=j.push;N({name:`手工素人 · 白板记号`,swatch:`#2a6ac8`,pageBg:`#20262c`,vars:{"--bd-bg":`#f4f7f9`,"--bd-line":`#2a6ac8`,"--bd-star":`#e0402a`,"--st-black":`#1e2436`,"--st-white":`#fbfcfd`,"--ui-accent":`#2a6ac8`,"--bd-radius":`5px`},defs:`
        ${s(M(`wob`),{bf:`.012`,oct:2,seed:611,scale:1.9})}
        ${s(M(`wob2`),{bf:`.026`,oct:2,seed:622,scale:2.6})}
        ${l(M,{slope:`.05`,seed:104,bf:`.9`})}
        <linearGradient id="${M(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef3"/>
        </linearGradient>
        <!-- 白板的冷光：从上方打下来的一层浅灰 -->
        <linearGradient id="${M(`sheen`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dfe8f0" stop-opacity=".5"/>
          <stop offset=".4" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      `,boardFill:`url(#${M(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${M(`base`)})"/>
        <rect width="620" height="620" fill="url(#${M(`sheen`)})"/>
        <!-- 记号笔的粗色带：四边各一道（像白板上随手框的边） -->
        <g fill="none" stroke-linecap="round" filter="url(#${M(`wob`)})" opacity=".9">
          <path d="M22 26h576" stroke="#2a6ac8" stroke-width="9"/>
          <path d="M22 594h576" stroke="#2a6ac8" stroke-width="9"/>
          <path d="M26 22v576" stroke="#e0402a" stroke-width="8"/>
          <path d="M594 22v576" stroke="#e0402a" stroke-width="8"/>
        </g>
        <rect width="620" height="620" filter="url(#${M(`grain`)})" opacity=".3"/>
      `,lineStroke:`#2a6ac8`,lineW:1.9,lineOpacity:.55,lineFilter:M(`wob`),starFill:`#e0402a`,starR:4,starOpacity:.85,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*23+n*29+i*457),s=i===1?`#1e2436`:`#fbfcfd`,c=h(s,`#f4f7f9`),l=``;return c&&(l+=`<path d="${g(t,n,r+1.3,o,{wob:.07})}" fill="none" stroke="${c}"
                stroke-width="${(r*.22).toFixed(2)}"/>`),l+=`<path d="${g(t,n,r,o,{wob:.08,n:16})}" fill="${s}"
              stroke="${i===1?`#0e1220`:`#8a94a6`}" stroke-width="${(r*.2).toFixed(2)}"
              filter="url(#${M(`wob2`)})"/>`,l+=`<path d="M${(t-r*.9).toFixed(1)} ${(n+r*.3).toFixed(1)}
                 a${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${(r*1.8).toFixed(1)} 0"
              fill="none" stroke="${i===1?`#3a4460`:`#dde4ec`}"
              stroke-width="${(r*.5).toFixed(2)}" stroke-linecap="round" opacity=".55"
              filter="url(#${M(`wob2`)})"/>`,a&&(l+=`<path d="${g(t,n,r+5,o+4,{wob:.06})}" fill="none"
                stroke="#e0402a" stroke-width="3.4" filter="url(#${M(`wob2`)})"/>`),l;},css:``});var P=e(`naive-blueprint`),F=P.P,I=P.push;I({name:`手工素人 · 工程草图`,swatch:`#4a8ad0`,pageBg:`#08182e`,vars:{"--bd-bg":`#123057`,"--bd-line":`#cfe0f2`,"--bd-star":`#f0c040`,"--st-black":`#0e2242`,"--st-white":`#eaf2fb`,"--ui-accent":`#4a8ad0`,"--bd-radius":`4px`},defs:`
        ${s(F(`wob`),{bf:`.01`,oct:1,seed:711,scale:1.2})}
        ${s(F(`wob2`),{bf:`.03`,oct:2,seed:722,scale:2})}
        ${l(F,{slope:`.09`,seed:115,bf:`.85`})}
        <clipPath id="${F(`clip`)}"><circle cx="0" cy="0" r="1"/></clipPath>
        <pattern id="${F(`hatch`)}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="#2a5a9a" stroke-width="1.6"/>
        </pattern>
        <linearGradient id="${F(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#173a66"/><stop offset="1" stop-color="#0d2444"/>
        </linearGradient>
      `,boardFill:`url(#${F(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${F(`base`)})"/>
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
        <rect width="620" height="620" filter="url(#${F(`grain`)})" opacity=".4"/>
      `,lineStroke:`#cfe0f2`,lineW:1.05,lineOpacity:.72,lineFilter:F(`wob`),starFill:`#f0c040`,starR:3.2,starOpacity:.9,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*31+n*37+i*521),s=i===1?`#0e2242`:`#eaf2fb`,c=``;return c+=`<path d="${g(t,n,r,o,{wob:.05,n:18})}" fill="${s}"
              stroke="#dce8f6" stroke-width="${(r*.16).toFixed(2)}"
              filter="url(#${F(`wob2`)})"/>`,c+=i===2?`<g opacity=".55" clip-path="url(#${F(`clip`)})">
                <rect x="${(t-r).toFixed(1)}" y="${(n-r).toFixed(1)}"
                      width="${(r*2).toFixed(1)}" height="${(r*2).toFixed(1)}" fill="url(#${F(`hatch`)})"/>
              </g>`:`<path d="M${(t-r*.52).toFixed(1)} ${n.toFixed(1)}H${(t+r*.52).toFixed(1)}
                   M${t.toFixed(1)} ${(n-r*.52).toFixed(1)}V${(n+r*.52).toFixed(1)}"
                stroke="#8ab4e8" stroke-width="${(r*.1).toFixed(2)}" opacity=".8"/>`,a&&(c+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+5).toFixed(1)}"
                fill="none" stroke="#f0c040" stroke-width="2.4" stroke-dasharray="6 4"/>`),c;},css:``});var L=e(`naive-napkin`),R=L.P,z=L.push;z({name:`手工素人 · 餐巾涂鸦`,swatch:`#3a4560`,pageBg:`#2c2a26`,vars:{"--bd-bg":`#fbf7ea`,"--bd-line":`#5a6076`,"--bd-star":`#c04030`,"--st-black":`#2a3448`,"--st-white":`#fdfaf0`,"--ui-accent":`#3a4560`,"--bd-radius":`8px`},defs:`
        ${s(R(`wob`),{bf:`.026`,oct:2,seed:811,scale:2.6})}
        ${s(R(`wob2`),{bf:`.05`,oct:2,seed:822,scale:3.4})}
        ${l(R,{slope:`.12`,seed:126,bf:`.55`})}
        ${f(R,{color:`#c8bfa8`,op:.5,gap:7,w:1.2})}
        <!-- 圆珠笔反复涂黑的排线：两个方向交叉，模拟笔尖来回涂 -->
        <pattern id="${R(`ink`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0V4" stroke="#1e2a44" stroke-width="1.9"/>
        </pattern>
        <pattern id="${R(`ink2`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)">
          <path d="M0 0V4" stroke="#2a3448" stroke-width="1.7" opacity=".85"/>
        </pattern>
        <linearGradient id="${R(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#f0e9d6"/>
        </linearGradient>
      `,boardFill:`url(#${R(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${R(`base`)})"/>
        <!-- 纸巾的压纹横线（凸起，笔走上去会断墨） -->
        <rect width="620" height="620" fill="url(#${R(`rules`)})" opacity=".55"/>
        <!-- 纸巾的褶皱：两三道柔和的斜痕 -->
        <g stroke="#d8cfb6" fill="none" opacity=".5" filter="url(#${R(`wob`)})">
          <path d="M0 150c140 22 300-16 620 18" stroke-width="9"/>
          <path d="M0 400c180-26 340 22 620-14" stroke-width="8"/>
        </g>
        <rect width="620" height="620" filter="url(#${R(`grain`)})" opacity=".46"/>
      `,lineStroke:`#5a6076`,lineW:1.15,lineOpacity:.48,lineFilter:R(`wob`),starFill:`#c04030`,starR:3.2,starOpacity:.8,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,s=Math.round(t*41+n*43+i*587),c=i===1?`#2a3448`:`#fdfaf0`,l=o(s),u=``;if(i===1){var d=`${R(`sc`)}${Math.round(t)}-${Math.round(n)}`;u+=`<clipPath id="${d}"><path d="${g(t,n,r*.96,s,{wob:.1})}"/></clipPath>`,u+=`<path d="${g(t,n,r*.96,s,{wob:.1})}" fill="${c}" opacity=".92"/>`,u+=`<g clip-path="url(#${d})" opacity=".95">
                <rect x="${(t-r).toFixed(1)}" y="${(n-r).toFixed(1)}"
                      width="${(r*2).toFixed(1)}" height="${(r*2).toFixed(1)}" fill="url(#${R(`ink`)})"/>
                <rect x="${(t-r).toFixed(1)}" y="${(n-r).toFixed(1)}"
                      width="${(r*2).toFixed(1)}" height="${(r*2).toFixed(1)}" fill="url(#${R(`ink2`)})"/>
              </g>`;}else u+=`<path d="${g(t,n,r*.96,s,{wob:.12})}" fill="${c}" opacity=".95"/>`;for(var f=2+Math.floor(l()*2),p=0;p<f;p+=1){var m=r*(.9+l()*.16),h=l()*Math.PI*2,_=1.5+l()*1.4,v=[t+Math.cos(h)*m,n+Math.sin(h)*m],y=[t+Math.cos(h+_)*m,n+Math.sin(h+_)*m],b=+(_>Math.PI);u+=`<path d="M${v[0].toFixed(1)} ${v[1].toFixed(1)} A${m.toFixed(1)} ${m.toFixed(1)} 0 ${b} 1 ${y[0].toFixed(1)} ${y[1].toFixed(1)}"
                fill="none" stroke="${i===1?`#243050`:`#3a4560`}"
                stroke-width="${(r*(.09+l()*.06)).toFixed(2)}" stroke-linecap="round"
                opacity="${(.7+l()*.3).toFixed(2)}" filter="url(#${R(`wob2`)})"/>`;}if(l()>.45){var x=l()*Math.PI*2;u+=`<circle cx="${(t+Math.cos(x)*r*.7).toFixed(1)}" cy="${(n+Math.sin(x)*r*.7).toFixed(1)}"
                r="${(r*(.07+l()*.07)).toFixed(2)}" fill="#243050" opacity=".8"/>`;}return a&&(u+=`<path d="${g(t,n,r+5,s+3,{wob:.1})}" fill="none"
                stroke="#c04030" stroke-width="2.2" filter="url(#${R(`wob2`)})"/>`),u;},css:``});var B=e(`naive-outsider`),V=B.P,H=B.push,U=[`#d84a2a`,`#2a6ad8`,`#e8b420`,`#3aa04a`,`#8a3ad8`,`#d82a7a`];H({name:`手工素人 · 素人狂涂`,swatch:`#d84a2a`,pageBg:`#26241e`,vars:{"--bd-bg":`#f4ead0`,"--bd-line":`#1a1a2e`,"--bd-star":`#d84a2a`,"--st-black":`#1a1a3a`,"--st-white":`#f8f0c8`,"--ui-accent":`#2a6ad8`,"--bd-radius":`10px`},defs:`
        ${s(V(`wob`),{bf:`.024`,oct:2,seed:911,scale:4.6})}
        ${s(V(`wob2`),{bf:`.042`,oct:2,seed:922,scale:5.4})}
        ${l(V,{slope:`.13`,seed:137,bf:`.7`})}
        <linearGradient id="${V(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8f0da"/><stop offset="1" stop-color="#eadfc0"/>
        </linearGradient>
      `,boardFill:`url(#${V(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${V(`base`)})"/>
        <!-- 素人的"满格"：四边被色块塞满，一点白都不留 -->
        <g opacity=".92" filter="url(#${V(`wob`)})">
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
        <rect width="620" height="620" filter="url(#${V(`grain`)})" opacity=".44"/>
      `,lineStroke:`#1a1a2e`,lineW:3.4,lineOpacity:.95,lineFilter:V(`wob`),starFill:`#d84a2a`,starR:7,stone:function(e){for(var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,s=Math.round(t*47+n*53+i*641),c=o(s),l=U[Math.floor(c()*U.length)],u=i===1?`#1a1a3a`:`#f8f0c8`,d=i===1?l:U[Math.floor(c()*U.length)],f=`<path d="${g(t,n,r,s,{wob:.22,n:10})}" fill="${u}"
                stroke="#0e0e1c" stroke-width="${(r*.26).toFixed(2)}"
                stroke-linejoin="round" filter="url(#${V(`wob2`)})"/>`,p=1;p<=3;p+=1){var m=r*(.72-p*.18);if(m<=0)break;f+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${m.toFixed(2)}"
                fill="none" stroke="${d}" stroke-width="${(r*.1).toFixed(2)}"
                opacity="${(.9-p*.15).toFixed(2)}"/>`;}for(var h=0;h<5;h+=1){var _=c()*Math.PI*2,v=r*c()*.62;f+=`<circle cx="${(t+Math.cos(_)*v).toFixed(1)}" cy="${(n+Math.sin(_)*v).toFixed(1)}"
                r="${(r*(.07+c()*.07)).toFixed(2)}"
                fill="${U[Math.floor(c()*U.length)]}" opacity=".9"/>`;}return a&&(f+=`<path d="${g(t,n,r+5,s+8,{wob:.14})}" fill="none"
                stroke="#e8b420" stroke-width="3.4" filter="url(#${V(`wob2`)})"/>`),f;},css:``});var W=e(`naive-papercut`),G=W.P,ee=W.push,K=`#c4141c`,te=`#8e0f16`,q=`#fdf7ea`,J=`#ffffff`,Y=15,ne=46,X=528/14,re=function(e){return ne+e*X;},ie=function(e,t){for(var n=``,r=0;r<Y;r+=1){var i=re(r);n+=`M${ne} ${i}H574M${i} ${ne}V574`;}return`<path d="${n}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="square"/>`;},Z=function(e,t,n,r,i){var o=Math.PI*2/r;-o/2,o/2;for(var s=function(n,r){return[(e+Math.cos(n)*r).toFixed(1),(t+Math.sin(n)*r).toFixed(1)];},c=``,l=5,u=0;u<l;u+=1){var d=n*(.3+u/l*.52),f=n*(.3+(u+.62)/l*.52),p=o*.16,m=a(s(-p,d),2),h=m[0],g=m[1],_=a(s(0,f),2),v=_[0],y=_[1],b=a(s(p,d),2),x=b[0],S=b[1];c+=`M${h} ${g}L${v} ${y}L${x} ${S}Z`;}for(var C=n*.86,w=n*.1,T=`M${s(-o*.3,C)[0]} ${s(-o*.3,C)[1]}
        A${C} ${C} 0 0 1 ${s(o*.3,C)[0]} ${s(o*.3,C)[1]}
        A${C-w} ${C-w} 0 0 0 ${s(-o*.3+w/C,C-w)[0]} ${s(-o*.3+w/C,C-w)[1]} Z`,E=a(s(0,n*.62),2),D=E[0],O=E[1],k=`<path d="${c}" fill="${i}"/>
        <path d="${T}" fill="${i}"/>
        <circle cx="${D}" cy="${O}" r="${(n*.055).toFixed(1)}" fill="${i}"/>
        <circle cx="${D}" cy="${O}" r="${(n*.024).toFixed(1)}" fill="${q}"/>`,A=``,j=0;j<r;j+=1)A+=`<g transform="rotate(${(j*360/r).toFixed(1)} ${e} ${t})">${k}</g>`;return A+=`<circle cx="${e}" cy="${t}" r="${(n*.2).toFixed(1)}" fill="none" stroke="${i}" stroke-width="${(n*.07).toFixed(1)}"/>`,A+=`<circle cx="${e}" cy="${t}" r="${(n*.075).toFixed(1)}" fill="${i}"/>`,A+=`<circle cx="${e}" cy="${t}" r="${n.toFixed(1)}" fill="none" stroke="${i}" stroke-width="${(n*.05).toFixed(1)}"/>`,A;},ae=function(e,t,n,r){for(var i=Math.PI/4,o=function(n,r){return[(e+Math.cos(n)*r).toFixed(1),(t+Math.sin(n)*r).toFixed(1)];},s=``,c=0;c<4;c+=1){var l=r+c*i,u=a(o(l,n*.72),2),d=u[0],f=u[1];s+=`<ellipse cx="${d}" cy="${f}" rx="${(n*.3).toFixed(1)}" ry="${(n*.15).toFixed(1)}"
                transform="rotate(${(l*180/Math.PI).toFixed(0)} ${d} ${f})"/>`;var p=a(o(l+i/2,n*.42),2),m=p[0],h=p[1];s+=`<circle cx="${m}" cy="${h}" r="${(n*.09).toFixed(1)}" fill="${q}"/>`;}return s+=`<circle cx="${e}" cy="${t}" r="${(n*.16).toFixed(1)}"/>`,s+=`<circle cx="${e}" cy="${t}" r="${(n*.28).toFixed(1)}" fill="none" stroke="${K}" stroke-width="${(n*.05).toFixed(1)}"/>`,s;};ee({name:`手工素人 · 窗花剪纸`,swatch:K,pageBg:`#2a1414`,vars:{"--bd-bg":`#b49b74`,"--bd-line":K,"--bd-star":K,"--st-black":te,"--st-white":J,"--ui-accent":K,"--bd-radius":`8px`},defs:`
        ${s(G(`wob`),{bf:`.013`,oct:2,seed:1011,scale:2})}
        ${s(G(`wob2`),{bf:`.026`,oct:2,seed:1022,scale:2.6})}
        ${l(G,{slope:`.08`,seed:148,bf:`.78`})}
        <!-- 窗纸底色：用**陈年窗纸的赭黄**，不是亮米白。
             两个理由：① 白子贴米白底上实测只有 1.87，看不见；
             ② 红纸筋压在赭黄上，明度差才拉得开（红 relLum≈.11 vs 底≈.45 → 3.3:1）。 -->
        <radialGradient id="${G(`lit`)}" cx="42%" cy="36%" r="82%">
          <stop offset="0" stop-color="#c9b189"/><stop offset=".6" stop-color="#b1966f"/>
          <stop offset="1" stop-color="#8b7454"/>
        </radialGradient>
        <linearGradient id="${G(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#c2a97f"/><stop offset="1" stop-color="#98805c"/>
        </linearGradient>
      `,boardFill:`url(#${G(`lit`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${G(`lit`)})"/>
        <!-- 切口阴影：格线（纸筋）边缘压一道淡影，显出纸的厚度 -->
        <g opacity=".17" filter="url(#${G(`wob`)})">${ie(`#7a2a1e`,6.6)}</g>
        <!-- 折叠团花：棋盘正中一枚 8 折大团花。
             ⚠ 结构拆成「外层 class + 内层 filter」两层，**动画只挂外层**
               （同 dh-feitian 的团花）：直接给挂着 feTurbulence 的组做 transform，
               等于每帧重跑那张噪声图。滤镜挪进内层后内层 bbox 与原来逐字相同，
               滤镜区/渲染结果都不变 —— 只是外面多了一个能搬动的壳。 -->
        <g class="${G(`rosette`)}">
          <g filter="url(#${G(`wob`)})">${Z(310,310,118,8,K)}</g>
        </g>
        <!-- 四角角花（对折剪）：同样「外层摆 / 内层滤镜」，理由见团花那段 -->
        <g class="${G(`corner`)}">
          <g fill="${K}" filter="url(#${G(`wob`)})">
            ${ae(74,74,40,-Math.PI/4)}
            ${ae(546,74,40,-Math.PI/4)}
            ${ae(74,546,40,-Math.PI/4)}
            ${ae(546,546,40,-Math.PI/4)}
          </g>
        </g>
        <rect width="620" height="620" filter="url(#${G(`grain`)})" opacity=".34"/>
      `,lineStroke:K,lineW:4.4,lineOpacity:.92,lineFilter:G(`wob`),starFill:K,starR:5.6,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*59+n*61+i*709),s=i===1?te:J,c=i===1?q:K,l=`<ellipse cx="${(t+r*.1).toFixed(1)}" cy="${(n+r*.14).toFixed(1)}"
                  rx="${(r*.98).toFixed(2)}" ry="${(r*.94).toFixed(2)}" fill="#3a1a10" opacity=".26"/>`;l+=`<path d="${g(t,n,r,o,{wob:.1,n:16})}" fill="${s}"
                stroke="${i===1?`#5e0a10`:K}"
                stroke-width="${(r*(i===1?.09:.16)).toFixed(2)}" filter="url(#${G(`wob2`)})"/>`;for(var u=``,d=0;d<6;d+=1){var f=d/6*Math.PI*2,p=t+Math.cos(f)*r*.62,m=n+Math.sin(f)*r*.62;u+=`<ellipse cx="${p.toFixed(1)}" cy="${m.toFixed(1)}" rx="${(r*.11).toFixed(2)}" ry="${(r*.055).toFixed(2)}"
                transform="rotate(${(f*180/Math.PI).toFixed(0)} ${p.toFixed(1)} ${m.toFixed(1)})"/>`;}return u+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.09).toFixed(2)}"/>`,l+=`<g fill="${c}">${u}</g>`,l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.06).toFixed(2)}" fill="${s}"/>`,a&&(l+=`<path d="${g(t,n,r+5,o+4,{wob:.08,n:16})}" fill="none"
                stroke="#e8b23a" stroke-width="2.6" filter="url(#${G(`wob2`)})"/>`),l;},css:``,boardMotions:[{id:`bmo-naive-papercut`,name:`窗花被风吹 · 团花缓转`,desc:`中心团花极缓自转并透光呼吸，四角剪纸反向微摆`,css:function(e){return`
          /* 团花是 8 折旋转对称、圆心正好落在盘心 (310,310)，所以 fill-box 的
             中心就是盘心，绕它转不会把整层甩出去。周期给到 120s —— 用户要的是
             "缓慢旋转"，不是"在转圈"。
             呼吸只在基线之下走（.86→1）：组 opacity 会**乘**在每片红纸上，
             给到 1 以上并不会更亮，只会被截断；掉到 .86 时那些 PAPER 镂孔
             透出底下的暖窗光 —— 正是剪纸"透光"该有的样子。 */
          @keyframes ${e}-spin{ from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
          @keyframes ${e}-light{ 0%,100%{opacity:.86} 50%{opacity:1} }
          #board .${G(`rosette`)}{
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
          #board .${G(`corner`)}{
            transform-box: view-box; transform-origin: center;
            animation: ${e}-breeze 22s ease-in-out infinite;
          }
          ${c(`#board .${G(`rosette`)},#board .${G(`corner`)}`)}
        `;}}]});var oe=e(`naive-tornpaper`),Q=oe.P,se=oe.push,ce=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,s=a===void 0?.14:a,c=i.n,l=c===void 0?18:c,u=i.fuzz,d=u===void 0?.1:u,f=o(r),p=[],m=0;m<l;m+=1){var h=m/l*Math.PI*2,g=n*(1-s/2+f()*(s+d));p.push([e+Math.cos(h)*g,t+Math.sin(h)*g]);}for(var _=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`,v=1;v<l;v+=1)_+=`L${p[v][0].toFixed(1)} ${p[v][1].toFixed(1)}`;return`${_}Z`;};se({name:`手工素人 · 撕纸拼贴`,swatch:`#c8a020`,pageBg:`#2a2620`,vars:{"--bd-bg":`#c9a878`,"--bd-line":`#5a4a34`,"--bd-star":`#a8452a`,"--st-black":`#3a3428`,"--st-white":`#faf4e2`,"--ui-accent":`#a8452a`,"--bd-radius":`10px`},defs:`
        ${s(Q(`wob`),{bf:`.02`,oct:2,seed:1111,scale:3})}
        ${s(Q(`wob2`),{bf:`.05`,oct:2,seed:1122,scale:2.4})}
        ${l(Q,{slope:`.13`,seed:159,bf:`.68`})}
        <linearGradient id="${Q(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#d8bb8c"/><stop offset="1" stop-color="#b89868"/>
        </linearGradient>
      `,boardFill:`url(#${Q(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${Q(`base`)})"/>
        <!-- 底纸：几张撕下来的色纸，边缘都带白绒 -->
        <g filter="url(#${Q(`wob`)})">
          <path d="M18 30l70-14 78 10 24 66-40 52-96 6-44-58Z" fill="#c8503a" opacity=".85"/>
          <path d="M462 24l84-8 62 34-16 78-72 22-60-52Z" fill="#3a6a9a" opacity=".82"/>
          <path d="M26 470l92-16 54 44-22 78-88 16-52-56Z" fill="#c8a020" opacity=".85"/>
          <path d="M470 452l88-12 56 40-14 82-84 20-58-54Z" fill="#3a7a5a" opacity=".82"/>
        </g>
        <!-- 撕口的白绒边（描在色纸外缘） -->
        <g fill="none" stroke="#fffaf0" stroke-width="3" opacity=".55" filter="url(#${Q(`wob`)})">
          <path d="M18 30l70-14 78 10 24 66"/>
          <path d="M462 24l84-8 62 34"/>
          <path d="M26 470l92-16 54 44"/>
          <path d="M470 452l88-12 56 40"/>
        </g>
        <rect width="620" height="620" filter="url(#${Q(`grain`)})" opacity=".46"/>
      `,lineStroke:`#5a5040`,lineW:1.6,lineOpacity:.5,lineFilter:Q(`wob`),starFill:`#c8503a`,starR:4.6,starOpacity:.9,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*67+n*71+i*773),s=i===1?`#3a3428`:`#faf4e2`,c=i===1?`#8a7a5a`:`#ffffff`,l=``;return l+=`<path d="${ce(t,n,r+1.8,o,{wob:.16,fuzz:.16})}" fill="${c}"
              opacity=".9" filter="url(#${Q(`wob2`)})"/>`,l+=`<path d="${ce(t,n,r,o,{wob:.15,fuzz:.1})}" fill="${s}"
              stroke="${i===1?`#221e16`:`#d8cfb4`}"
              stroke-width="${(r*.1).toFixed(2)}" filter="url(#${Q(`wob2`)})"/>`,l+=`<path d="M${(t-r*.5).toFixed(1)} ${(n-r*.2).toFixed(1)}
                 l${(r*.9).toFixed(1)} ${(r*.06).toFixed(1)}"
              fill="none" stroke="${i===1?`#6a5a3a`:`#c8503a`}"
              stroke-width="${(r*.18).toFixed(2)}" stroke-linecap="round" opacity=".6"
              filter="url(#${Q(`wob2`)})"/>`,a&&(l+=`<path d="${ce(t,n,r+5.5,o+6,{wob:.12})}" fill="none"
                stroke="#c8a020" stroke-width="2.8" filter="url(#${Q(`wob2`)})"/>`),l;},css:``});var $=e(`naive-felt`),le=$.P,ue=$.push,de=function(e,t,n,r,i){for(var a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},s=a.n,c=s===void 0?20:s,l=a.len,u=l===void 0?1.16:l,d=o(r),f=``,p=0;p<c;p+=1){var m=p/c*Math.PI*2+d()*.22,h=n*(1.02+d()*.06),g=n*(u+d()*.16),_=(d()-.5)*.3;f+=`M${(e+Math.cos(m)*h).toFixed(1)} ${(t+Math.sin(m)*h).toFixed(1)}Q${(e+Math.cos(m+_)*(h+g)/2).toFixed(1)} ${(t+Math.sin(m+_)*(h+g)/2).toFixed(1)} ${(e+Math.cos(m+_*1.6)*g).toFixed(1)} ${(t+Math.sin(m+_*1.6)*g).toFixed(1)}`;}return`<path d="${f}" fill="none" stroke="${i}" stroke-width="${(n*.075).toFixed(2)}"
                stroke-linecap="round" opacity=".5" filter="url(#${le(`wob2`)})"/>`;},fe=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.a0,o=a===void 0?200:a,s=i.a1,c=s===void 0?340:s,l=i.n,u=l===void 0?9:l,d=i.off,f=d===void 0?.62:d,p=``,m=0;m<u;m+=1){var h=(o+(c-o)*(m/(u-1)))*Math.PI/180,g=e+Math.cos(h)*n*f,_=t+Math.sin(h)*n*f,v=Math.cos(h+Math.PI/2)*n*.13,y=Math.sin(h+Math.PI/2)*n*.13;p+=`<path d="M${(g-v).toFixed(1)} ${(_-y).toFixed(1)} L${(g+v).toFixed(1)} ${(_+y).toFixed(1)}"
                fill="none" stroke="${r}" stroke-width="${(n*.09).toFixed(2)}"
                stroke-linecap="round" opacity=".72"/>`;}return p;};ue({name:`手工素人 · 羊毛毡缝`,swatch:`#c8a878`,pageBg:`#231f1a`,vars:{"--bd-bg":`#c8b89a`,"--bd-line":`#5a4a38`,"--bd-star":`#8a5a3a`,"--st-black":`#3c3630`,"--st-white":`#f2e6cc`,"--ui-accent":`#8a6a44`,"--bd-radius":`16px`},defs:`
        ${s(le(`wob`),{bf:`.018`,oct:3,seed:933,scale:3.4})}
        ${s(le(`wob2`),{bf:`.036`,oct:2,seed:944,scale:5})}
        ${l(le,{slope:`.16`,seed:151,bf:`.55`})}
        <linearGradient id="${le(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d4c4a6"/><stop offset="1" stop-color="#bcac8e"/>
        </linearGradient>
        <radialGradient id="${le(`vign`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".52" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#4a3c28" stop-opacity=".3"/>
        </radialGradient>
      `,boardFill:`url(#${le(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${le(`base`)})"/>
        <!-- 毡面：粗纤维噪点（比纸纹粗，因为毡是压出来的不是浆出来的） -->
        <rect width="620" height="620" filter="url(#${le(`grain`)})" opacity=".85"/>
        <!-- 四角贴两片毡布补丁 + 缝线（手工感来自"补过"） -->
        <g filter="url(#${le(`wob`)})" opacity=".9">
          <path d="M0 0h96c8 22 4 44-10 60L0 74Z" fill="#a8886a"/>
          <path d="M620 620h-88c-6-20-2-40 12-54l76 8Z" fill="#8a9a7a"/>
        </g>
        <g stroke="#f4ead6" stroke-width="3.2" stroke-linecap="round" opacity=".62"
           filter="url(#${le(`wob`)})" fill="none">
          <path d="M16 22l14 10M34 18l12 12M52 16l10 14"/>
          <path d="M604 598l-14-10M586 602l-12-12M568 604l-10-14"/>
        </g>
        <rect width="620" height="620" fill="url(#${le(`vign`)})"/>
      `,lineStroke:`#5a4a38`,lineW:1.5,lineOpacity:.62,lineFilter:le(`wob`),starFill:`#8a5a3a`,starR:5,starOpacity:.85,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*83+n*89+i*811),s=i===1?`#3c3630`:`#f2e6cc`,c=i===1?`#6a6055`:`#fffaf0`,l=i===1?`#c8b48a`:`#8a6a44`,u=``;return u+=de(t,n,r,o,c,{n:20,len:1.14}),u+=`<path d="${g(t,n,r,o,{wob:.12})}" fill="${s}"
              filter="url(#${le(`wob2`)})"/>`,u+=fe(t,n,r,l,{a0:196,a1:344,n:9}),a&&(u+=`<path d="${g(t,n,r+4.5,o+9,{wob:.1})}" fill="none"
                stroke="${l}" stroke-width="2.4" filter="url(#${le(`wob2`)})"/>`),u;},css:``});}(),p=[],function(){for(var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,p.push(t);}};},t=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},n=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.07`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.8`:o,c=t.key;return`
    <filter id="${e(c===void 0?`grain`:c)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="2" seed="${a}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},r=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.std,r=n===void 0?2.6:n,i=t.key;return`
    <filter id="${e(i===void 0?`soft`:i)}" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="${r}"/>
    </filter>`;},i=function(e,n,r,i){for(var a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},o=a.wob,s=o===void 0?.06:o,c=a.n,l=c===void 0?16:c,u=t(i),d=[],f=0;f<l;f+=1){var p=f/l*Math.PI*2,m=r*(1-s/2+u()*s);d.push([e+Math.cos(p)*m,n+Math.sin(p)*m]);}for(var h=`M${d[0][0].toFixed(1)} ${d[0][1].toFixed(1)}`,g=0;g<l;g+=1){var _=d[(g+1)%l],v=d[(g+2)%l];h+=`Q${_[0].toFixed(1)} ${_[1].toFixed(1)} ${((_[0]+v[0])/2).toFixed(1)} ${((_[1]+v[1])/2).toFixed(1)}`;}return`${h}Z`;},a=function(e,n,r,i){for(var a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},o=a.jag,s=o===void 0?.18:o,c=a.cell,l=c===void 0?3:c,u=t(i),d=[],f=r*1.02,p=Math.max(2,Math.round(r*2/l)),m=0;m<=p;m+=1){var h=m/p;d.push([e-f+h*f*2,n-f+(u()<s?-l*u():0)]);}for(var g=0;g<=p;g+=1){var _=g/p;d.push([e+f+(u()<s?l*u():0),n-f+_*f*2]);}for(var v=p;v>=0;--v){var y=v/p;d.push([e-f+y*f*2,n+f+(u()<s?l*u():0)]);}for(var b=p;b>=0;--b){var x=b/p;d.push([e-f+(u()<s?-l*u():0),n-f+x*f*2]);}return`M${d.map(function(e){return`${e[0].toFixed(0)} ${e[1].toFixed(0)}`;}).join(`L`)}Z`;},o=function(e,t,n){var r=(arguments.length>3&&arguments[3]!==void 0?arguments[3]:{}).flat,i=r===void 0?.58:r,a=n*1.06,o=n*1.06*i;return`M${e.toFixed(1)} ${(t-o).toFixed(1)}L${(e+a).toFixed(1)} ${t.toFixed(1)}L${e.toFixed(1)} ${(t+o).toFixed(1)}L${(e-a).toFixed(1)} ${t.toFixed(1)}Z`;},s=function(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.fg,i=r===void 0?`#0d0d0d`:r,a=n.bg,o=a===void 0?`#e8e4d8`:a,s=n.density,c=s===void 0?.5:s,l=n.cell,u=l===void 0?4:l,d=``,f=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],p=c*16,m=0;m<u;m+=1)for(var h=0;h<u;h+=1)f[m%4][h%4]<p&&(d+=`M${h} ${m}h1v1h-1Z`);return`<pattern id="${e(t)}" width="${u}" height="${u}" patternUnits="userSpaceOnUse">
      <rect width="${u}" height="${u}" fill="${o}"/>
      <path d="${d}" fill="${i}"/>
    </pattern>`;},c=function(e){var t=e.replace(`#`,``),n=[0,2,4].map(function(e){return parseInt(t.slice(e,e+2),16)/255;}).map(function(e){return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4);});return .2126*n[0]+.7152*n[1]+.0722*n[2];},l=function(e,t){return Math.abs(c(e)-c(t))*100;},u=function(e,t){var n=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).tol,r=n===void 0?22:n;return l(e,t)>=r?null:c(e)>c(t)?`rgba(24,18,12,.72)`:`rgba(255,246,224,.66)`;},d=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},f=[{key:`day`,label:`暖日`,dark:!1},{key:`rain`,label:`冷雨`,dark:!1},{key:`night`,label:`深宵`,dark:!0},{key:`snow`,label:`霜雪`,dark:!1},{key:`ember`,label:`炉火`,dark:!0},{key:`moss`,label:`苔原`,dark:!1},{key:`ink`,label:`墨砚`,dark:!0},{key:`dusk`,label:`暮霞`,dark:!0},{key:`sea`,label:`深海`,dark:!0},{key:`sand`,label:`漂沙`,dark:!1}],m=[{key:`journey`,build:function(e,t,a,o){var s=function(t){return`${e}-${t}`;};t({name:`沙旅极简 · ${a.label}`,swatch:o.swatch,pageBg:o.pageBg,vars:{"--bd-bg":o.bd2,"--bd-line":o.ln,"--bd-star":o.star,"--st-black":o.sB,"--st-white":o.sW,"--ui-accent":o.accent,"--bd-radius":`20px`},defs:`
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
      `,lineStroke:o.ln,lineW:1.4,lineOpacity:.22,lineFilter:s(`soft`),starFill:o.star,starR:3.4,starOpacity:.55,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player,c=e.isLast,l=Math.round(t*13+n*7+a*211),d=a===1?o.sB:o.sW,f=u(d,o.bd2,{tol:26}),p=``;return f&&(p+=`<path d="${i(t,n,r+1.4,l,{wob:.09})}" fill="none"
                stroke="${a===1?o.rimB:o.rimW}"
                stroke-width="${(r*.3).toFixed(2)}" filter="url(#${s(`soft`)})"/>`),p+=`<path d="${i(t,n,r,l,{wob:.09})}" fill="${d}"
              filter="url(#${s(`soft`)})"/>`,p+=`<ellipse cx="${(t-r*.3).toFixed(1)}" cy="${(n-r*.34).toFixed(1)}"
              rx="${(r*.5).toFixed(1)}" ry="${(r*.36).toFixed(1)}"
              fill="${a===1?o.sBh:o.sWh}" opacity=".5"
              filter="url(#${s(`soft`)})"/>`,c&&(p+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+3.5).toFixed(1)}"
                fill="none" stroke="${o.ring}" stroke-width="2.2" opacity=".8"
                filter="url(#${s(`soft`)})"/>`),p;},css:``});},pal:{day:{bd1:`#c98f52`,bd2:`#e8bd82`,bd3:`#f2d8a8`,ln:`#b8854a`,star:`#a8703a`,sB:`#8a5a3c`,sW:`#f0d8a8`,sBh:`#c98a4a`,sWh:`#fffbf0`,sun:`#ffd98a`,vig:`#5a3418`,dune:`#b87c42`,rimB:`rgba(60,30,10,.6)`,rimW:`rgba(90,50,20,.72)`,swatch:`#d9a05b`,pageBg:`#241a12`,accent:`#c98a4a`},rain:{bd1:`#8fa0a8`,bd2:`#b8c6cc`,bd3:`#d4dee2`,ln:`#7a8c94`,star:`#5f7178`,sB:`#46565e`,sW:`#e8f0f4`,sBh:`#6f8794`,sWh:`#ffffff`,sun:`#cfe4ee`,vig:`#3a4a54`,dune:`#8ea2ab`,rimB:`rgba(24,36,44,.6)`,rimW:`rgba(40,60,72,.7)`,swatch:`#a8bcc6`,pageBg:`#1c262c`,accent:`#7fa0b0`},night:{bd1:`#1e2a48`,bd2:`#2c3a5e`,bd3:`#3e4e78`,ln:`#5a6f9a`,star:`#8fa8d0`,sB:`#131a30`,sW:`#d8e2f4`,sBh:`#41598c`,sWh:`#ffffff`,sun:`#7f9fd8`,vig:`#0a0e1c`,dune:`#2a3a60`,rimB:`rgba(160,190,240,.5)`,rimW:`rgba(10,16,32,.7)`,swatch:`#4a5f92`,pageBg:`#0c1020`,accent:`#6f8cc8`},snow:{bd1:`#b8c8d8`,bd2:`#d8e4ee`,bd3:`#eef4f8`,ln:`#8fa2b4`,star:`#6f8496`,sB:`#3a4a5c`,sW:`#fbfdff`,sBh:`#6f8ba4`,sWh:`#ffffff`,sun:`#ffffff`,vig:`#5a6c7e`,dune:`#a8bcc8`,rimB:`rgba(30,44,58,.6)`,rimW:`rgba(60,80,96,.55)`,swatch:`#cfe0ec`,pageBg:`#28323c`,accent:`#8fb0c4`},ember:{bd1:`#4a2418`,bd2:`#6e3a20`,bd3:`#8e5030`,ln:`#a86a44`,star:`#d89050`,sB:`#1c0e08`,sW:`#f4d8b0`,sBh:`#8a4020`,sWh:`#fff4e0`,sun:`#ffb060`,vig:`#200c04`,dune:`#7a4020`,rimB:`rgba(255,180,120,.5)`,rimW:`rgba(40,16,6,.7)`,swatch:`#c96a30`,pageBg:`#1a0c06`,accent:`#d88040`},moss:{bd1:`#5a6a44`,bd2:`#7e8e5e`,bd3:`#9caa7c`,ln:`#5f6f48`,star:`#4a5a34`,sB:`#2a3420`,sW:`#e4ecd0`,sBh:`#5a7040`,sWh:`#f8fce8`,sun:`#d8e0a0`,vig:`#2a3418`,dune:`#6f8050`,rimB:`rgba(190,210,150,.5)`,rimW:`rgba(28,36,16,.7)`,swatch:`#8a9e64`,pageBg:`#1c2414`,accent:`#7a9048`},ink:{bd1:`#4a4a4c`,bd2:`#6a6a6c`,bd3:`#8c8c8e`,ln:`#565658`,star:`#3e3e40`,sB:`#141416`,sW:`#ececee`,sBh:`#5a5a5e`,sWh:`#ffffff`,sun:`#b0b0b4`,vig:`#18181a`,dune:`#5a5a5e`,rimB:`rgba(200,200,206,.5)`,rimW:`rgba(16,16,18,.72)`,swatch:`#8a8a8e`,pageBg:`#1a1a1c`,accent:`#9a9a9e`},dusk:{bd1:`#5a3a5c`,bd2:`#8a5a78`,bd3:`#c08a94`,ln:`#8a5a72`,star:`#6e4260`,sB:`#2a1830`,sW:`#f8e0e8`,sBh:`#8a4a70`,sWh:`#fff8fc`,sun:`#ffb8a0`,vig:`#2a1230`,dune:`#9a5a70`,rimB:`rgba(255,190,210,.5)`,rimW:`rgba(36,16,40,.7)`,swatch:`#c07a92`,pageBg:`#241228`,accent:`#b06a8a`},sea:{bd1:`#0e2e26`,bd2:`#14453a`,bd3:`#1e5c4a`,ln:`#2f7a62`,star:`#4fa88c`,sB:`#061a16`,sW:`#d0f4e8`,sBh:`#1a5044`,sWh:`#f0fff8`,sun:`#5fd0a8`,vig:`#03130f`,dune:`#145044`,rimB:`rgba(120,220,190,.5)`,rimW:`rgba(4,18,14,.72)`,swatch:`#1e6a56`,pageBg:`#04120e`,accent:`#2f8a6e`},sand:{bd1:`#ece0c4`,bd2:`#f6efdc`,bd3:`#fdf8ec`,ln:`#b8a888`,star:`#a09070`,sB:`#6a5844`,sW:`#fffaf0`,sBh:`#a89070`,sWh:`#ffffff`,sun:`#fff4d0`,vig:`#8a7a5e`,dune:`#dccdb0`,rimB:`rgba(80,64,44,.55)`,rimW:`rgba(120,104,80,.5)`,swatch:`#e8dcc0`,pageBg:`#3a3226`,accent:`#c0a878`}}},{key:`ori`,build:function(e,t,n,a){var o=function(t){return`${e}-${t}`;};t({name:`幽光林线 · ${n.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.sB,"--st-white":a.sW,"--ui-accent":a.accent,"--bd-radius":`18px`},defs:`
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
      `,lineStroke:a.ln,lineW:1.5,lineOpacity:.5,lineFilter:o(`soft`),starFill:a.star,starR:3.2,starOpacity:.9,stone:function(e){var t=e.x,n=e.y,r=e.r,s=e.player,c=e.isLast,l=Math.round(t*17+n*11+s*337),u=s===1?a.sB:a.sW,d=s===1?a.gB:a.gW,f=``;return f+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*1.5).toFixed(1)}"
              fill="${d}" opacity=".2" filter="url(#${o(`soft`)})"/>`,f+=`<path d="${i(t,n,r,l,{wob:.07})}" fill="${u}"
              stroke="${d}" stroke-width="${(r*.2).toFixed(2)}"
              filter="url(#${o(`wob2`)})"/>`,f+=`<path d="${i(t-r*.1,n-r*.12,r*.4,l+9,{wob:.2})}"
              fill="${d}" opacity="${s===1?.5:.8}"
              filter="url(#${o(`soft`)})"/>`,c&&(f+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+5).toFixed(1)}"
                fill="none" stroke="${d}" stroke-width="2" opacity=".85"
                filter="url(#${o(`soft`)})"/>`),f;},css:``});},pal:{day:{bd1:`#2a4a3a`,bd2:`#1e3a2e`,bd3:`#142a20`,ln:`#5fa878`,star:`#9fe0a8`,sB:`#0d2a1c`,sW:`#e8ffe8`,gB:`#4fd87a`,gW:`#c8ffd8`,vine:`#2a7a48`,swatch:`#4fd87a`,pageBg:`#0c1a12`,accent:`#5fc87a`},rain:{bd1:`#28414a`,bd2:`#1c2e36`,bd3:`#121f26`,ln:`#5f9aaa`,star:`#9fd8e4`,sB:`#0d2630`,sW:`#e4f8ff`,gB:`#4fb8d0`,gW:`#c8eeff`,vine:`#2a6a7a`,swatch:`#4fb8d0`,pageBg:`#0a161c`,accent:`#5fa8c0`},night:{bd1:`#1e2444`,bd2:`#161a34`,bd3:`#0e1024`,ln:`#5f6fae`,star:`#a8b8f0`,sB:`#0d1030`,sW:`#e8eaff`,gB:`#6f7fe8`,gW:`#d0d8ff`,vine:`#3a4a9a`,swatch:`#6f7fe8`,pageBg:`#080a1a`,accent:`#7f8fe0`},snow:{bd1:`#3a4c56`,bd2:`#2a3842`,bd3:`#1c262e`,ln:`#8fb4c4`,star:`#d8eef8`,sB:`#1c3038`,sW:`#ffffff`,gB:`#a8d8ee`,gW:`#ffffff`,vine:`#4a7a8e`,swatch:`#a8d8ee`,pageBg:`#10181e`,accent:`#8fc4dc`},ember:{bd1:`#4a2a1e`,bd2:`#361e14`,bd3:`#24120c`,ln:`#c07048`,star:`#ffb070`,sB:`#2a1008`,sW:`#ffe8cc`,gB:`#ff8040`,gW:`#ffd8a0`,vine:`#a04a20`,swatch:`#ff8040`,pageBg:`#180a04`,accent:`#e87030`},moss:{bd1:`#2e3c24`,bd2:`#222e1a`,bd3:`#161f10`,ln:`#7a9a5a`,star:`#c0d890`,sB:`#182410`,sW:`#f0ffe0`,gB:`#8ac850`,gW:`#d8f0a8`,vine:`#4a6a2a`,swatch:`#8ac850`,pageBg:`#0e1408`,accent:`#7ab848`},ink:{bd1:`#2e2e30`,bd2:`#222224`,bd3:`#161618`,ln:`#8a8a8e`,star:`#d0d0d4`,sB:`#101012`,sW:`#f8f8fa`,gB:`#a8a8b0`,gW:`#ffffff`,vine:`#5a5a60`,swatch:`#a8a8b0`,pageBg:`#0e0e10`,accent:`#909098`},dusk:{bd1:`#3c2444`,bd2:`#2c1a32`,bd3:`#1c1024`,ln:`#b07ac0`,star:`#f0a8e0`,sB:`#20102a`,sW:`#ffe8ff`,gB:`#d060e0`,gW:`#f8c8ff`,vine:`#7a3a8a`,swatch:`#d060e0`,pageBg:`#140818`,accent:`#c050d0`},sea:{bd1:`#0e3228`,bd2:`#0a2820`,bd3:`#061a14`,ln:`#2f8a6a`,star:`#6fe0b0`,sB:`#041a14`,sW:`#d0ffe8`,gB:`#2fd096`,gW:`#a0ffd0`,vine:`#146a50`,swatch:`#2fd096`,pageBg:`#031410`,accent:`#28b884`},sand:{bd1:`#e8dcc0`,bd2:`#d4c6a4`,bd3:`#b8a888`,ln:`#a89878`,star:`#8a7a5a`,sB:`#5a4a34`,sW:`#fff8e8`,gB:`#c0a878`,gW:`#fff0d0`,vine:`#8a7a58`,swatch:`#d4c6a4`,pageBg:`#3a3226`,accent:`#b8a078`}}},{key:`hades`,build:function(e,t,r,a){var o=function(t){return`${e}-${t}`;};t({name:`冥界彩绘 · ${r.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.sB,"--st-white":a.sW,"--ui-accent":a.accent,"--bd-radius":`10px`},defs:`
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
      `,lineStroke:a.ln,lineW:2.2,lineOpacity:.78,starFill:a.star,starR:5.4,starOpacity:.95,stone:function(e){var t=e.x,n=e.y,r=e.r,s=e.player,c=e.isLast,l=Math.round(t*19+n*23+s*401),u=s===1?a.sB:a.sW,d=`<path d="${i(t,n,r,l,{wob:.09,n:12})}" fill="${u}"
                stroke="${a.ink}" stroke-width="${(r*.34).toFixed(2)}"
                stroke-linejoin="round" filter="url(#${o(`wob2`)})"/>`;return d+=`<path d="M${(t-r*.1).toFixed(1)} ${(n+r*.92).toFixed(1)}
                 A${(r*.92).toFixed(1)} ${(r*.92).toFixed(1)} 0 0 0 ${(t+r*.86).toFixed(1)} ${(n-r*.1).toFixed(1)}
                 L${(t+r*.6).toFixed(1)} ${(n-r*.05).toFixed(1)}
                 A${(r*.66).toFixed(1)} ${(r*.66).toFixed(1)} 0 0 1 ${(t-r*.05).toFixed(1)} ${(n+r*.66).toFixed(1)}Z"
              fill="${s===1?a.shadeB:a.shadeW}" opacity=".55"/>`,d+=s===1?`<path d="M${(t-r*.34).toFixed(1)} ${(n+r*.2).toFixed(1)}
                   q${(r*.34).toFixed(1)} ${(-r*.5).toFixed(1)} ${(r*.68).toFixed(1)} 0"
                fill="none" stroke="${a.mark}" stroke-width="${(r*.14).toFixed(2)}"
                stroke-linecap="round"/>`:`<path d="M${t.toFixed(1)} ${(n-r*.42).toFixed(1)}
                   q${(r*.26).toFixed(1)} ${(r*.3).toFixed(1)} 0 ${(r*.56).toFixed(1)}
                   q${(-r*.26).toFixed(1)} ${(-r*.3).toFixed(1)} 0 ${(-r*.56).toFixed(1)}Z"
                fill="${a.mark2}" opacity=".85"/>`,c&&(d+=`<path d="${i(t,n,r+4.5,l+7,{wob:.12})}" fill="none"
                stroke="${a.ring}" stroke-width="3" filter="url(#${o(`wob2`)})"/>`),d;},css:``});},pal:{day:{bd1:`#4a3a2a`,bd2:`#332618`,bd3:`#1e1610`,ln:`#c09050`,star:`#f0c060`,sB:`#2a1c10`,sW:`#f4e4c0`,shadeB:`#5a4028`,shadeW:`#c0a070`,ink:`#140c06`,mark:`#e8a020`,mark2:`#4fd8a0`,ring:`#f0c060`,gold:`#e8a020`,swatch:`#c99040`,pageBg:`#1a1208`,accent:`#d8a040`},rain:{bd1:`#2a3a44`,bd2:`#1c2a32`,bd3:`#121c22`,ln:`#5f9ab0`,star:`#8fd0e8`,sB:`#0e1e26`,sW:`#dcf0f8`,shadeB:`#2a4a58`,shadeW:`#a8c8d8`,ink:`#060e14`,mark:`#3fb8e0`,mark2:`#8fe0ff`,ring:`#5fc0e8`,gold:`#3fa0c8`,swatch:`#3fa0c8`,pageBg:`#0a1418`,accent:`#4fb0d8`},night:{bd1:`#2a2050`,bd2:`#1c1638`,bd3:`#120e26`,ln:`#8a6ade`,star:`#c0a0ff`,sB:`#120a2a`,sW:`#e8e0ff`,shadeB:`#3a2a6a`,shadeW:`#b8a8e8`,ink:`#080418`,mark:`#a070ff`,mark2:`#70e0ff`,ring:`#c0a0ff`,gold:`#9080e0`,swatch:`#8a6ade`,pageBg:`#0a0620`,accent:`#9a7ae8`},snow:{bd1:`#3a4a58`,bd2:`#28343e`,bd3:`#1a2228`,ln:`#9fc4d8`,star:`#e0f4ff`,sB:`#18262e`,sW:`#ffffff`,shadeB:`#3a5a68`,shadeW:`#c8dce8`,ink:`#0c1418`,mark:`#7fd0f0`,mark2:`#a8e8ff`,ring:`#c0e8ff`,gold:`#8fc8e8`,swatch:`#a8d8f0`,pageBg:`#121a20`,accent:`#90c8e0`},ember:{bd1:`#4a1e14`,bd2:`#33140e`,bd3:`#1e0c08`,ln:`#d06040`,star:`#ff9060`,sB:`#20080a`,sW:`#ffdcc0`,shadeB:`#5a2418`,shadeW:`#d0a080`,ink:`#180604`,mark:`#ffb040`,mark2:`#ffe080`,ring:`#ff9060`,gold:`#ffa040`,swatch:`#e06040`,pageBg:`#1a0806`,accent:`#e86030`},moss:{bd1:`#32402a`,bd2:`#24301e`,bd3:`#161e12`,ln:`#8ab060`,star:`#c8e090`,sB:`#182410`,sW:`#eef8d8`,shadeB:`#384a26`,shadeW:`#b8c898`,ink:`#0c1208`,mark:`#a8d850`,mark2:`#e0f0a0`,ring:`#c8e090`,gold:`#90b850`,swatch:`#8ab060`,pageBg:`#121a0c`,accent:`#7aa848`},ink:{bd1:`#343438`,bd2:`#242428`,bd3:`#18181c`,ln:`#8a8a92`,star:`#d8d8e0`,sB:`#0e0e12`,sW:`#f4f4f8`,shadeB:`#3a3a42`,shadeW:`#b0b0b8`,ink:`#040406`,mark:`#c0c0c8`,mark2:`#e8e8f0`,ring:`#d8d8e0`,gold:`#a8a8b0`,swatch:`#909098`,pageBg:`#141416`,accent:`#a0a0a8`},dusk:{bd1:`#40244a`,bd2:`#2e1a36`,bd3:`#1c1022`,ln:`#c070c0`,star:`#f0a0e8`,sB:`#200c28`,sW:`#ffe0f8`,shadeB:`#54285a`,shadeW:`#d0a0c8`,ink:`#160618`,mark:`#e060c8`,mark2:`#ffb0f0`,ring:`#f0a0e8`,gold:`#d080c8`,swatch:`#c070c0`,pageBg:`#180a1c`,accent:`#c860b8`},sea:{bd1:`#102e26`,bd2:`#0a221c`,bd3:`#061612`,ln:`#30906c`,star:`#60d8a8`,sB:`#041610`,sW:`#ccf4e0`,shadeB:`#1a4a3c`,shadeW:`#88c8b0`,ink:`#02100c`,mark:`#28d098`,mark2:`#90f0c0`,ring:`#60d8a8`,gold:`#2aa87a`,swatch:`#28a078`,pageBg:`#03110e`,accent:`#28b088`},sand:{bd1:`#e4d8b8`,bd2:`#d0c2a0`,bd3:`#b4a684`,ln:`#a09070`,star:`#7a6a4a`,sB:`#4a3a26`,sW:`#fff6e0`,shadeB:`#7a6648`,shadeW:`#e0d4b8`,ink:`#241a0e`,mark:`#c0a060`,mark2:`#a0c090`,ring:`#d8c090`,gold:`#c0a868`,swatch:`#d0c2a0`,pageBg:`#3a3222`,accent:`#b8a478`}}},{key:`deadcells`,build:function(e,r,i,o){var s=function(t){return`${e}-${t}`;};r({name:`囚徒残影 · ${i.label}`,swatch:o.swatch,pageBg:o.pageBg,vars:{"--bd-bg":o.bd1,"--bd-line":o.ln,"--bd-star":o.star,"--st-black":o.sB,"--st-white":o.sW,"--ui-accent":o.accent,"--bd-radius":`4px`},defs:`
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
      `,lineStroke:o.ln,lineW:1.6,lineOpacity:.5,starFill:o.star,starR:4,starOpacity:.8,stone:function(e){for(var n=e.x,r=e.y,i=e.r,s=e.player,c=e.isLast,l=Math.round(n*23+r*29+s*419),u=s===1?o.sB:o.sW,d=s===1?o.trailB:o.trailW,f=``,p=t(l+5),m=1;m<=3;m+=1){var h=-m*i*.42,g=m*i*.2+(p()-.5)*2;f+=`<path d="${a(n+h,r+g,i*(1-m*.14),l+m*31,{jag:.3,cell:4})}"
                fill="${d}" opacity="${(.34-m*.09).toFixed(2)}"/>`;}return f+=`<path d="${a(n,r,i,l,{jag:.22,cell:4})}" fill="${u}"
              stroke="${d}" stroke-width="${(i*.14).toFixed(2)}"/>`,f+=`<rect x="${(n-i*.3).toFixed(1)}" y="${(r-i*.16).toFixed(1)}"
              width="${(i*.34).toFixed(1)}" height="${(i*.32).toFixed(1)}"
              fill="${d}" opacity=".95"/>`,c&&(f+=`<path d="${a(n,r,i+3.5,l+3,{jag:.16,cell:4})}"
                fill="none" stroke="${o.ring}" stroke-width="2"/>`),f;},css:``});},pal:{day:{bd1:`#4a3a24`,bd2:`#33280f`,bd3:`#221a0a`,ln:`#b09050`,star:`#f0c060`,sB:`#2a1f10`,sW:`#f0e4c0`,trailB:`#d09030`,trailW:`#40b880`,glowA:`#c09040`,glowB:`#509060`,ring:`#f0d060`,swatch:`#c09040`,pageBg:`#1a1208`,accent:`#c09040`},rain:{bd1:`#2e3e48`,bd2:`#1e2c34`,bd3:`#141e24`,ln:`#5f96b0`,star:`#8fd0e8`,sB:`#10202a`,sW:`#d8f0f8`,trailB:`#3fa0c0`,trailW:`#60d8b0`,glowA:`#3f8098`,glowB:`#2f8068`,ring:`#60c0e0`,swatch:`#3fa0c0`,pageBg:`#0c161c`,accent:`#4fb0d0`},night:{bd1:`#241e44`,bd2:`#181234`,bd3:`#0e0a22`,ln:`#6f5ab0`,star:`#b0a0f0`,sB:`#120c2a`,sW:`#e0dcff`,trailB:`#7a50d0`,trailW:`#60d8c0`,glowA:`#5a3a9a`,glowB:`#2a6a7a`,ring:`#c0a8ff`,swatch:`#7a50d0`,pageBg:`#0a0620`,accent:`#8a60d8`},snow:{bd1:`#3a4a56`,bd2:`#26343e`,bd3:`#1a242a`,ln:`#9fc4d8`,star:`#d8f0ff`,sB:`#16262e`,sW:`#ffffff`,trailB:`#80c8e8`,trailW:`#a0e8f0`,glowA:`#5f9ab8`,glowB:`#4f88a0`,ring:`#c0e8ff`,swatch:`#8fc8e8`,pageBg:`#121a20`,accent:`#90c8e0`},ember:{bd1:`#481c12`,bd2:`#30120c`,bd3:`#1c0a06`,ln:`#c05030`,star:`#ff8050`,sB:`#1e0806`,sW:`#ffd0b0`,trailB:`#e04020`,trailW:`#ffb060`,glowA:`#c04020`,glowB:`#a06020`,ring:`#ffd060`,swatch:`#d04020`,pageBg:`#180604`,accent:`#e05030`},moss:{bd1:`#2e3c22`,bd2:`#202c18`,bd3:`#141e0e`,ln:`#7aa050`,star:`#c0e080`,sB:`#16220e`,sW:`#eaf8d0`,trailB:`#60b030`,trailW:`#a0e060`,glowA:`#4a8030`,glowB:`#608020`,ring:`#c0e080`,swatch:`#70b040`,pageBg:`#0e1608`,accent:`#70a840`},ink:{bd1:`#303034`,bd2:`#222226`,bd3:`#161618`,ln:`#8a8a92`,star:`#d0d0d8`,sB:`#0e0e12`,sW:`#f4f4f8`,trailB:`#909098`,trailW:`#c0c0c8`,glowA:`#6a6a70`,glowB:`#5a5a60`,ring:`#e0e0e8`,swatch:`#909098`,pageBg:`#121214`,accent:`#a0a0a8`},dusk:{bd1:`#3c2046`,bd2:`#2a1432`,bd3:`#1a0c20`,ln:`#b060c0`,star:`#f0a0e0`,sB:`#1e0a26`,sW:`#ffd8f8`,trailB:`#d040b0`,trailW:`#ff90d0`,glowA:`#a040a0`,glowB:`#80406a`,ring:`#ffb0f0`,swatch:`#c050b0`,pageBg:`#16081a`,accent:`#c050c0`},sea:{bd1:`#0e2e24`,bd2:`#0a201a`,bd3:`#061410`,ln:`#2f8e68`,star:`#60d8a0`,sB:`#04160e`,sW:`#ccf4dc`,trailB:`#18b878`,trailW:`#78f0b8`,glowA:`#187a58`,glowB:`#186a50`,ring:`#60e0a8`,swatch:`#18b078`,pageBg:`#03120c`,accent:`#18b878`},sand:{bd1:`#e2d6b6`,bd2:`#cec09e`,bd3:`#b2a482`,ln:`#9e8e6e`,star:`#786848`,sB:`#483822`,sW:`#fff4dc`,trailB:`#b89858`,trailW:`#d8c898`,glowA:`#c0a878`,glowB:`#a8a070`,ring:`#d8c898`,swatch:`#cec09e`,pageBg:`#38301e`,accent:`#b6a476`}}},{key:`hyperlight`,build:function(e,t,r,i){var o=function(t){return`${e}-${t}`;},s=function(e){var t=e.x,n=e.y,r=e.r,s=e.player,c=e.isLast,l=Math.round(t*31+n*37+s*443),u=s===1?i.sB:i.sW,d=s===1?i.neonB:i.neonW,f=``;return f+=`<path d="${a(t,n,r*.92,l+2,{jag:.1,cell:3})}"
              fill="${d}" opacity=".3" filter="url(#${o(`bloom`)})"/>`,f+=`<path d="${a(t,n,r,l,{jag:.2,cell:3})}" fill="${u}"
              stroke="${d}" stroke-width="${(r*.16).toFixed(2)}"/>`,f+=`<rect x="${(t-r*.44).toFixed(1)}" y="${(n-r*.06).toFixed(1)}"
              width="${(r*.88).toFixed(1)}" height="${(r*.14).toFixed(1)}"
              fill="${d}" opacity=".85"/>`,c&&(f+=`<path d="${a(t,n,r+4,l+4,{jag:.08,cell:3})}"
                fill="none" stroke="${d}" stroke-width="2.2" filter="url(#${o(`bloom`)})"/>`),f;},c=r.key===`dusk`?function(e){return` class="${o(e)}"`;}:function(){return``;};t({name:`霓虹遗迹 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.sB,"--st-white":i.sW,"--ui-accent":i.accent,"--bd-radius":`6px`},defs:`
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
      `,lineStroke:i.ln,lineW:1.4,lineOpacity:.55,starFill:i.star,starR:3.6,starOpacity:.95,stone:s,css:``,boardMotions:r.key===`dusk`?[{id:`bmo-indie-hyperlight-dusk`,name:`霓虹辉光 · 远景视差`,desc:`遗迹轮廓上的霓虹错峰呼吸，远景极缓横移`,css:function(e){return`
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
        `;}}]:[]});},pal:{day:{bd1:`#3a3220`,bd2:`#28220f`,bd3:`#1a1608`,ln:`#b09050`,star:`#ffd060`,sB:`#3a2a10`,sW:`#fff0d0`,neonB:`#ffb020`,neonW:`#60e0a0`,haze:`#c09040`,swatch:`#ffb020`,pageBg:`#181208`,accent:`#ffb020`},rain:{bd1:`#1e2e3a`,bd2:`#141f28`,bd3:`#0a1218`,ln:`#4a7a9a`,star:`#70d0f0`,sB:`#102030`,sW:`#d8f0ff`,neonB:`#40c0f0`,neonW:`#90e0ff`,haze:`#3a7aa0`,swatch:`#40c0f0`,pageBg:`#08101a`,accent:`#40c0f0`},night:{bd1:`#1a1438`,bd2:`#120e28`,bd3:`#0a0818`,ln:`#5a4a9a`,star:`#b0a0ff`,sB:`#1c1240`,sW:`#e0dcff`,neonB:`#9a70ff`,neonW:`#70d0ff`,haze:`#5a4aa8`,swatch:`#9a70ff`,pageBg:`#080618`,accent:`#9a70ff`},snow:{bd1:`#2a3a46`,bd2:`#1c2830`,bd3:`#101a20`,ln:`#7aa8c0`,star:`#d0f0ff`,sB:`#182830`,sW:`#ffffff`,neonB:`#70d0f0`,neonW:`#b0f0ff`,haze:`#5a9ab8`,swatch:`#70d0f0`,pageBg:`#0c161c`,accent:`#70d0f0`},ember:{bd1:`#38160e`,bd2:`#260e08`,bd3:`#160804`,ln:`#b04020`,star:`#ff7040`,sB:`#2a0e06`,sW:`#ffc8a0`,neonB:`#ff5010`,neonW:`#ffb060`,haze:`#c04018`,swatch:`#ff5010`,pageBg:`#140604`,accent:`#ff5010`},moss:{bd1:`#1e2c14`,bd2:`#141e0c`,bd3:`#0c1406`,ln:`#5a8a30`,star:`#a0e060`,sB:`#14220a`,sW:`#e8ffd0`,neonB:`#70d020`,neonW:`#c0ff70`,haze:`#4a7a20`,swatch:`#70d020`,pageBg:`#081004`,accent:`#70d020`},ink:{bd1:`#26262a`,bd2:`#1a1a1e`,bd3:`#101012`,ln:`#7a7a82`,star:`#d0d0d8`,sB:`#0e0e12`,sW:`#f8f8fc`,neonB:`#b0b0b8`,neonW:`#e8e8f0`,haze:`#6a6a72`,swatch:`#b0b0b8`,pageBg:`#0e0e10`,accent:`#b0b0b8`},dusk:{bd1:`#2c1438`,bd2:`#1e0e28`,bd3:`#120818`,ln:`#a040b0`,star:`#ff80e0`,sB:`#280e30`,sW:`#ffd8f8`,neonB:`#ff40c0`,neonW:`#c080ff`,haze:`#a040a0`,swatch:`#ff40c0`,pageBg:`#100614`,accent:`#ff40c0`},sea:{bd1:`#0a2820`,bd2:`#061c16`,bd3:`#041210`,ln:`#208868`,star:`#40e0a0`,sB:`#041c14`,sW:`#c8ffe4`,neonB:`#00e090`,neonW:`#50f0b0`,haze:`#187a58`,swatch:`#00e090`,pageBg:`#031008`,accent:`#00e090`},sand:{bd1:`#e0d4b4`,bd2:`#ccbe9c`,bd3:`#b0a280`,ln:`#9c8c6c`,star:`#766646`,sB:`#463620`,sW:`#fff2d8`,neonB:`#c0a050`,neonW:`#a8c888`,haze:`#b8a478`,swatch:`#ccbe9c`,pageBg:`#362e1c`,accent:`#b4a274`}}},{key:`monument`,build:function(e,r,i,a){var s=function(t){return`${e}-${t}`;},c=function(e){var n=e.x,r=e.y,i=e.r,s=e.player,c=e.isLast,l=Math.round(n*41+r*43+s*461),d=s===1?a.topB:a.topW,f=s===1?a.leftB:a.leftW,p=s===1?a.rightB:a.rightW,m=t(l),h=function(){return(m()-.5)*i*.16;},g=n+h(),_=r+h(),v=i*1.05,y=i*.6,b=i*.5,x=``;x+=`<path d="M${g} ${_-y-b*.5}L${g+v} ${_-b*.5}L${g} ${_+b*.5}L${g-v} ${_-b*.5}Z"
              fill="${d}"/>`,x+=`<path d="M${g-v} ${_-b*.5}L${g} ${_+b*.5}L${g} ${_+b*.5+y}L${g-v} ${_-b*.5+y}Z"
              fill="${f}"/>`,x+=`<path d="M${g+v} ${_-b*.5}L${g} ${_+b*.5}L${g} ${_+b*.5+y}L${g+v} ${_-b*.5+y}Z"
              fill="${p}"/>`,x+=`<path d="M${g} ${_-y-b*.5}L${g+v} ${_-b*.5}L${g+v} ${_-b*.5+y}L${g} ${_+b*.5+y}L${g-v} ${_-b*.5+y}L${g-v} ${_-b*.5}Z"
              fill="none" stroke="${a.edge}" stroke-width="${(i*.1).toFixed(2)}" stroke-linejoin="round" opacity=".7"/>`,x+=`<path d="M${g} ${_+b*.5}V${_+b*.5+y}M${g} ${_-y-b*.5}V${_+b*.5}"
              stroke="${a.edge}" stroke-width="${(i*.07).toFixed(2)}" opacity=".5" fill="none"/>`;var S=u(d,a.bd2,{tol:20});return S&&(x+=`<path d="M${g} ${_-y-b*.5}L${g+v} ${_-b*.5}L${g+v} ${_-b*.5+y}L${g} ${_+b*.5+y}L${g-v} ${_-b*.5+y}L${g-v} ${_-b*.5}Z"
                fill="none" stroke="${S}" stroke-width="${(i*.16).toFixed(2)}" stroke-linejoin="round"/>`),c&&(x+=`<path d="${o(g,_+b*.5+y,i+3)}" fill="none"
                stroke="${a.ring}" stroke-width="2.2"/>`),x;},l=i.key===`ink`?function(e){return` class="${s(e)}"`;}:function(){return``;};r({name:`等距迷失 · ${i.label}`,swatch:a.swatch,pageBg:a.pageBg,vars:{"--bd-bg":a.bd1,"--bd-line":a.ln,"--bd-star":a.star,"--st-black":a.topB,"--st-white":a.topW,"--ui-accent":a.accent,"--bd-radius":`10px`},defs:`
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
      `,lineStroke:a.ln,lineW:1.4,lineOpacity:.5,starFill:a.star,starR:3.6,starOpacity:.8,stone:c,css:``,boardMotions:i.key===`ink`?[{id:`bmo-indie-monument-ink`,name:`墨晕呼吸 · 浮城`,desc:`等距塔极缓上下浮，盘缘的墨晕一明一暗地洇开`,css:function(e){return`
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
        `;}}]:[]});},pal:{day:{bd1:`#f0e4cc`,bd2:`#ddd0b4`,bd3:`#c4b494`,ln:`#b0a080`,star:`#8a7a5a`,topB:`#4a5a8a`,leftB:`#2a3560`,rightB:`#1c2450`,topW:`#f8f0e0`,leftW:`#d0c0a8`,rightW:`#b0a088`,edge:`#3a2c1a`,block1:`#c0b094`,block2:`#cdbd9e`,sun:`#ffe0b0`,vig:`#5a4a30`,ring:`#c08020`,swatch:`#8a7a5a`,pageBg:`#2a2418`,accent:`#8a7ab8`},rain:{bd1:`#dce4ea`,bd2:`#c4d0d8`,bd3:`#a8b8c4`,ln:`#8fa2b0`,star:`#5f7484`,topB:`#3a4a66`,leftB:`#243450`,rightB:`#162440`,topW:`#eef4f8`,leftW:`#c0ccd8`,rightW:`#a0b0c0`,edge:`#2a3844`,block1:`#a8b8c4`,block2:`#b8c6d0`,sun:`#e0f0ff`,vig:`#3a4a58`,ring:`#40a0c0`,swatch:`#5f7484`,pageBg:`#1c262c`,accent:`#5a8ab8`},night:{bd1:`#2a2a4a`,bd2:`#20203c`,bd3:`#161630`,ln:`#5a5a8a`,star:`#9090c8`,topB:`#4a5a9a`,leftB:`#2a3568`,rightB:`#1a2450`,topW:`#c8d0f0`,leftW:`#8a94c0`,rightW:`#6a74a0`,edge:`#0e0e22`,block1:`#2a2a4a`,block2:`#32325a`,sun:`#8090d0`,vig:`#0a0a1c`,ring:`#c0a0ff`,swatch:`#5a5a9a`,pageBg:`#101024`,accent:`#7a7ac8`},snow:{bd1:`#e4ecf2`,bd2:`#ccd9e2`,bd3:`#b0c0cc`,ln:`#93a8b8`,star:`#6a8090`,topB:`#4a5c70`,leftB:`#2e4054`,rightB:`#1e3044`,topW:`#ffffff`,leftW:`#ccd8e2`,rightW:`#aabac8`,edge:`#2e3c48`,block1:`#b0c0cc`,block2:`#c0ced8`,sun:`#ffffff`,vig:`#4a5a68`,ring:`#50a8d0`,swatch:`#6a8090`,pageBg:`#222c34`,accent:`#6a9ac0`},ember:{bd1:`#e0c0a0`,bd2:`#c8a480`,bd3:`#ac8860`,ln:`#a07850`,star:`#7a5838`,topB:`#5a3a4a`,leftB:`#38202e`,rightB:`#241420`,topW:`#f8e0c0`,leftW:`#d0ac88`,rightW:`#b08c68`,edge:`#3a2014`,block1:`#ac8860`,block2:`#bc9870`,sun:`#ffc070`,vig:`#5a3018`,ring:`#ffb040`,swatch:`#a07850`,pageBg:`#2a1c12`,accent:`#d08040`},moss:{bd1:`#dce4c8`,bd2:`#c4d0ac`,bd3:`#a8b890`,ln:`#8fa078`,star:`#64784e`,topB:`#3a4a30`,leftB:`#243220`,rightB:`#162414`,topW:`#eef4dc`,leftW:`#c0ccaa`,rightW:`#a0b08c`,edge:`#2a3418`,block1:`#a8b890`,block2:`#b8c4a0`,sun:`#e8f0b0`,vig:`#3a4428`,ring:`#80c040`,swatch:`#64784e`,pageBg:`#1e2416`,accent:`#7a9a50`},ink:{bd1:`#d8d8da`,bd2:`#c0c0c4`,bd3:`#a4a4a8`,ln:`#8a8a90`,star:`#606066`,topB:`#3a3a40`,leftB:`#26262c`,rightB:`#18181e`,topW:`#ececee`,leftW:`#c0c0c4`,rightW:`#a0a0a6`,edge:`#222226`,block1:`#a4a4a8`,block2:`#b4b4b8`,sun:`#f0f0f2`,vig:`#3a3a3e`,ring:`#909098`,swatch:`#606066`,pageBg:`#1e1e20`,accent:`#8a8a90`},dusk:{bd1:`#e8d4e0`,bd2:`#d0b4c8`,bd3:`#b496ac`,ln:`#9a7c92`,star:`#705a72`,topB:`#5a3a5c`,leftB:`#38203c`,rightB:`#241428`,topW:`#f8e4f0`,leftW:`#d0aec0`,rightW:`#b08ea4`,edge:`#3a1c30`,block1:`#b496ac`,block2:`#c4a6bc`,sun:`#ffc0d8`,vig:`#4a2840`,ring:`#e060b0`,swatch:`#9a7c92`,pageBg:`#241826`,accent:`#c060a0`},sea:{bd1:`#c2e0d2`,bd2:`#a2c8b6`,bd3:`#84ae9c`,ln:`#6b9682`,star:`#466e5c`,topB:`#1e5442`,leftB:`#103828`,rightB:`#0a261a`,topW:`#d4eede`,leftW:`#a2c4b2`,rightW:`#84a894`,edge:`#122e22`,block1:`#84ae9c`,block2:`#94bcaa`,sun:`#a0f0c8`,vig:`#264a3a`,ring:`#20c090`,swatch:`#466e5c`,pageBg:`#14261e`,accent:`#28a878`},sand:{bd1:`#e2d6b8`,bd2:`#cec0a0`,bd3:`#b2a482`,ln:`#9e8e6e`,star:`#786848`,topB:`#5a4c34`,leftB:`#3a301e`,rightB:`#241c10`,topW:`#fff8e4`,leftW:`#dcd0b4`,rightW:`#bcae92`,edge:`#342a18`,block1:`#b2a482`,block2:`#c2b492`,sun:`#fff4d0`,vig:`#544830`,ring:`#d8b060`,swatch:`#7e6e4e`,pageBg:`#3a3222`,accent:`#b8a478`}}},{key:`spire`,build:function(e,t,r,i){var a=function(t){return`${e}-${t}`;},o=function(e){var t=e.x,n=e.y,r=e.r,a=e.player,o=e.isLast,s=a===1?i.cardB:i.cardW,c=a===1?i.inkB:i.inkW,l=r*.94,u=``;return u+=`<rect x="${(t-l).toFixed(1)}" y="${(n-l*1.12).toFixed(1)}"
              width="${(l*2).toFixed(1)}" height="${(l*2.24).toFixed(1)}"
              rx="${(r*.16).toFixed(1)}" fill="${s}" stroke="${c}" stroke-width="${(r*.15).toFixed(2)}"/>`,u+=`<rect x="${(t-l*.84).toFixed(1)}" y="${(n-l*.94).toFixed(1)}"
              width="${(l*1.68).toFixed(1)}" height="${(l*1.88).toFixed(1)}"
              rx="${(r*.1).toFixed(1)}" fill="none" stroke="${i.gold}"
              stroke-width="${(r*.08).toFixed(2)}" opacity=".85"/>`,u+=a===1?`<path d="M${t.toFixed(1)} ${(n-l*.56).toFixed(1)}v${(l*.9).toFixed(1)}
                   M${(t-l*.3).toFixed(1)} ${(n-l*.2).toFixed(1)}h${(l*.6).toFixed(1)}"
                stroke="${i.gold}" stroke-width="${(r*.11).toFixed(2)}" stroke-linecap="round" fill="none"/>`:`<path d="M${t.toFixed(1)} ${(n-l*.5).toFixed(1)}
                   l${(l*.46).toFixed(1)} ${(l*.3).toFixed(1)}
                   v${(l*.42).toFixed(1)}
                   l${(-l*.46).toFixed(1)} ${(l*.3).toFixed(1)}
                   l${(-l*.46).toFixed(1)} ${(-l*.3).toFixed(1)}
                   v${(-l*.42).toFixed(1)}Z"
                fill="none" stroke="${c}" stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round"/>`,o&&(u+=`<rect x="${(t-l-3).toFixed(1)}" y="${(n-l*1.12-3).toFixed(1)}"
                width="${(l*2+6).toFixed(1)}" height="${(l*2.24+6).toFixed(1)}"
                rx="${(r*.2).toFixed(1)}" fill="none" stroke="${i.ring}" stroke-width="2.6"/>`),u;},s=r.key===`day`?function(e){return` class="${a(e)}"`;}:function(){return``;};t({name:`纸牌木刻 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.cardB,"--st-white":i.cardW,"--ui-accent":i.accent,"--bd-radius":`8px`},defs:`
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
      `,lineStroke:i.gold,lineW:1.8,lineOpacity:.34,lineFilter:a(`wob2`),starFill:i.star,starR:5,starOpacity:.85,stone:o,css:``,boardMotions:r.key===`day`?[{id:`bmo-indie-spire-day`,name:`暖日横扫`,desc:`一团日光从牌桌这侧缓缓掠到那侧，来回不停`,css:function(e){return`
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
        `;}}]:[]});},pal:{day:{bd1:`#5a4630`,bd2:`#3d2f1e`,bd3:`#2a2014`,ln:`#c9a24a`,star:`#e8c060`,cardB:`#2a1c14`,cardW:`#f0e4c8`,inkB:`#0f0a06`,inkW:`#3a2c1c`,gold:`#c9a24a`,gold2:`#8a6a2a`,ring:`#e8a020`,swatch:`#c9a24a`,pageBg:`#181008`,accent:`#c9a24a`},rain:{bd1:`#3a4a54`,bd2:`#28343c`,bd3:`#1a242a`,ln:`#8fb0c0`,star:`#b8d8e8`,cardB:`#1c2830`,cardW:`#e0ecf2`,inkB:`#0a1218`,inkW:`#2a3a44`,gold:`#7fa8c0`,gold2:`#4a6a80`,ring:`#a0d0e8`,swatch:`#8fb0c0`,pageBg:`#101820`,accent:`#8fb0c0`},night:{bd1:`#3a3050`,bd2:`#28203a`,bd3:`#1a1428`,ln:`#9a8ad0`,star:`#d0c0ff`,cardB:`#1e1638`,cardW:`#e4e0f8`,inkB:`#0c0820`,inkW:`#2e2a50`,gold:`#a090e0`,gold2:`#5a5090`,ring:`#c0b0ff`,swatch:`#9a8ad0`,pageBg:`#12102a`,accent:`#9a8ad0`},snow:{bd1:`#5a6470`,bd2:`#3e4650`,bd3:`#2a3038`,ln:`#c0d0dc`,star:`#f0f8ff`,cardB:`#28323a`,cardW:`#ffffff`,inkB:`#101820`,inkW:`#3a4650`,gold:`#a8c0d4`,gold2:`#5f7888`,ring:`#e0f0ff`,swatch:`#c0d0dc`,pageBg:`#1a2026`,accent:`#c0d0dc`},ember:{bd1:`#5a3020`,bd2:`#3d2014`,bd3:`#2a140c`,ln:`#e08050`,star:`#ffb070`,cardB:`#2a0e08`,cardW:`#ffd8b8`,inkB:`#140604`,inkW:`#4a2418`,gold:`#ffa040`,gold2:`#a06020`,ring:`#ffc060`,swatch:`#e08050`,pageBg:`#180a06`,accent:`#e08050`},moss:{bd1:`#46543a`,bd2:`#303c28`,bd3:`#1e2818`,ln:`#a0d060`,star:`#d0f090`,cardB:`#1e2c16`,cardW:`#e8f4d0`,inkB:`#0c1408`,inkW:`#2e4020`,gold:`#90c050`,gold2:`#4a6a28`,ring:`#c0e080`,swatch:`#a0d060`,pageBg:`#121a0c`,accent:`#a0d060`},ink:{bd1:`#4a4a4e`,bd2:`#323236`,bd3:`#222226`,ln:`#c0c0c8`,star:`#e8e8f0`,cardB:`#1a1a1e`,cardW:`#f4f4f8`,inkB:`#08080a`,inkW:`#323238`,gold:`#a8a8b0`,gold2:`#5a5a62`,ring:`#d8d8e0`,swatch:`#c0c0c8`,pageBg:`#161618`,accent:`#c0c0c8`},dusk:{bd1:`#54324e`,bd2:`#382038`,bd3:`#261428`,ln:`#e070c0`,star:`#ffa8e0`,cardB:`#2a0e28`,cardW:`#ffe0f4`,inkB:`#140418`,inkW:`#4a1e44`,gold:`#e060b0`,gold2:`#8a3068`,ring:`#ff90d0`,swatch:`#e070c0`,pageBg:`#1a0c1e`,accent:`#e070c0`},sea:{bd1:`#1a3a30`,bd2:`#122a22`,bd3:`#0a1c16`,ln:`#40b088`,star:`#70e0a8`,cardB:`#08221a`,cardW:`#d4f4e4`,inkB:`#041410`,inkW:`#1e4034`,gold:`#30a878`,gold2:`#1a5f48`,ring:`#70e0a8`,swatch:`#40b088`,pageBg:`#061612`,accent:`#40b088`},sand:{bd1:`#e6dabc`,bd2:`#d2c4a2`,bd3:`#b8aa88`,ln:`#a49474`,star:`#7e6e4e`,cardB:`#3a2e1c`,cardW:`#fff6e0`,inkB:`#1c1408`,inkW:`#4a3e28`,gold:`#c0a868`,gold2:`#8a7a4a`,ring:`#e0c890`,swatch:`#d2c4a2`,pageBg:`#3a3220`,accent:`#c0a868`}}},{key:`papers`,build:function(e,t,r,i){var a=function(t){return`${e}-${t}`;};t({name:`灰证词卷 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.photoB,"--st-white":i.photoW,"--ui-accent":i.stamp,"--bd-radius":`4px`},defs:`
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
      `,lineStroke:i.ln,lineW:1.2,lineOpacity:.62,starFill:i.star,starR:3,starOpacity:.7,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player,o=e.isLast,s=r*.96,c=a===1?i.photoB:i.photoW,l=a===1?i.silhB:i.silhW,u=``;u+=`<rect x="${(t-s*.82).toFixed(1)}" y="${(n-s).toFixed(1)}"
              width="${(s*1.64).toFixed(1)}" height="${(s*2).toFixed(1)}"
              fill="${i.frame}" stroke="${i.ink}" stroke-width="${(r*.1).toFixed(2)}"/>`,u+=`<rect x="${(t-s*.66).toFixed(1)}" y="${(n-s*.84).toFixed(1)}"
              width="${(s*1.32).toFixed(1)}" height="${(s*1.5).toFixed(1)}"
              fill="${c}"/>`;var d=n-s*.3,f=s*.22;return u+=`<circle cx="${t.toFixed(1)}" cy="${d.toFixed(1)}" r="${f.toFixed(2)}" fill="${l}"/>`,u+=`<path d="M${(t-s*.42).toFixed(1)} ${(n+s*.66).toFixed(1)}
                 q${(s*.42).toFixed(1)} ${(-s*.5).toFixed(1)} ${(s*.84).toFixed(1)} 0Z"
              fill="${l}"/>`,u+=`<path d="M${(t-s*.6).toFixed(1)} ${(n+s*.78).toFixed(1)}
                 h${(s*1.2).toFixed(1)}
                 M${(t-s*.6).toFixed(1)} ${(n+s*.9).toFixed(1)}h${(s*.8).toFixed(1)}"
              stroke="${i.rule}" stroke-width="${(r*.06).toFixed(2)}" fill="none"/>`,a===2&&(u+=`<circle cx="${(t+s*.3).toFixed(1)}" cy="${(n+s*.36).toFixed(1)}"
                r="${(s*.3).toFixed(2)}" fill="none" stroke="${i.stamp}"
                stroke-width="${(r*.11).toFixed(2)}" opacity=".8"/>`),o&&(u+=`<rect x="${(t-s*.82-3).toFixed(1)}" y="${(n-s-3).toFixed(1)}"
                width="${(s*1.64+6).toFixed(1)}" height="${(s*2+6).toFixed(1)}"
                fill="none" stroke="${i.stamp}" stroke-width="2.4"/>`),u;},css:``});},pal:{day:{bd1:`#e8e2d0`,bd2:`#d6cfba`,bd3:`#c2b9a0`,ln:`#8a8674`,star:`#4a4a40`,frame:`#f4f2e8`,photoB:`#6a6458`,photoW:`#d4cec0`,silhB:`#2a2820`,silhW:`#74705f`,rule:`#a09a86`,rule2:`#b4ae9a`,ink:`#3a382e`,stamp:`#b8352a`,vig:`#3a382c`,swatch:`#8a8674`,pageBg:`#262420`,accent:`#b8352a`},rain:{bd1:`#ccd6dc`,bd2:`#b4c2ca`,bd3:`#9aaab4`,ln:`#6f8494`,star:`#3a4a58`,frame:`#e4ecf0`,photoB:`#4a5a66`,photoW:`#c0ccd4`,silhB:`#1c2a34`,silhW:`#5f7482`,rule:`#8fa2b0`,rule2:`#a4b6c2`,ink:`#28343c`,stamp:`#a83828`,vig:`#2a3a44`,swatch:`#6f8494`,pageBg:`#1c262c`,accent:`#a83828`},night:{bd1:`#4a4c60`,bd2:`#3a3c4e`,bd3:`#2c2e3e`,ln:`#7a7c94`,star:`#c0c4dc`,frame:`#5a5c70`,photoB:`#2e3044`,photoW:`#8a8ea8`,silhB:`#181a2a`,silhW:`#5f6480`,rule:`#6a6c84`,rule2:`#7a7c94`,ink:`#181a26`,stamp:`#c04030`,vig:`#0e1018`,swatch:`#7a7c94`,pageBg:`#181a24`,accent:`#c04030`},snow:{bd1:`#eef2f6`,bd2:`#dde4ea`,bd3:`#c8d2da`,ln:`#93a4b0`,star:`#4a5a66`,frame:`#ffffff`,photoB:`#5a6670`,photoW:`#dce4ea`,silhB:`#2a323a`,silhW:`#6a7680`,rule:`#a8b6c0`,rule2:`#bcc8d2`,ink:`#3a444c`,stamp:`#b03828`,vig:`#3a4650`,swatch:`#93a4b0`,pageBg:`#28323a`,accent:`#b03828`},ember:{bd1:`#dcc4a8`,bd2:`#c6a888`,bd3:`#ae8c68`,ln:`#8a6c4c`,star:`#4a3020`,frame:`#ecd8c0`,photoB:`#6a4a34`,photoW:`#d8be9e`,silhB:`#2a1a10`,silhW:`#7a5c40`,rule:`#a08360`,rule2:`#b4987a`,ink:`#3a2618`,stamp:`#c03820`,vig:`#3a2414`,swatch:`#8a6c4c`,pageBg:`#2a1e14`,accent:`#c03820`},moss:{bd1:`#d4dcc4`,bd2:`#bec8ac`,bd3:`#a4b090`,ln:`#7a8a68`,star:`#3e4a30`,frame:`#e6ecd8`,photoB:`#546048`,photoW:`#c8d0b8`,silhB:`#242c1a`,silhW:`#64705a`,rule:`#93a080`,rule2:`#a6b294`,ink:`#323a28`,stamp:`#a83a28`,vig:`#2e381f`,swatch:`#7a8a68`,pageBg:`#20261a`,accent:`#a83a28`},ink:{bd1:`#d8d8d8`,bd2:`#c4c4c4`,bd3:`#aaaaaa`,ln:`#7a7a7a`,star:`#3a3a3a`,frame:`#ececec`,photoB:`#5a5a5a`,photoW:`#c8c8c8`,silhB:`#1e1e1e`,silhW:`#6a6a6a`,rule:`#8e8e8e`,rule2:`#a2a2a2`,ink:`#2e2e2e`,stamp:`#b03030`,vig:`#2a2a2a`,swatch:`#7a7a7a`,pageBg:`#1e1e1e`,accent:`#b03030`},dusk:{bd1:`#e0d0dc`,bd2:`#cbb8c8`,bd3:`#b4a0b0`,ln:`#8f7a8a`,star:`#4a3446`,frame:`#f0e4ee`,photoB:`#6a5060`,photoW:`#d4c2d0`,silhB:`#2c1c28`,silhW:`#76607a`,rule:`#a08c9c`,rule2:`#b49eae`,ink:`#3c2c38`,stamp:`#b03040`,vig:`#3a2834`,swatch:`#8f7a8a`,pageBg:`#241a22`,accent:`#b03040`},sea:{bd1:`#c2ded0`,bd2:`#a4c4b4`,bd3:`#86a896`,ln:`#6c9280`,star:`#2e4a3c`,frame:`#d6ece0`,photoB:`#3a5a4a`,photoW:`#b8ccbe`,silhB:`#142e22`,silhW:`#507868`,rule:`#84a494`,rule2:`#98b8a8`,ink:`#243c30`,stamp:`#a83830`,vig:`#22402f`,swatch:`#6c9280`,pageBg:`#16281f`,accent:`#a83830`},sand:{bd1:`#f0ead8`,bd2:`#e4dcc4`,bd3:`#d0c6ac`,ln:`#a89c80`,star:`#6a5e48`,frame:`#fbf7ec`,photoB:`#7a6c54`,photoW:`#e0d6c0`,silhB:`#3a3020`,silhW:`#8a7c64`,rule:`#b8ac94`,rule2:`#c8bca6`,ink:`#4a3e2c`,stamp:`#b03428`,vig:`#4a4030`,swatch:`#a89c80`,pageBg:`#3a3428`,accent:`#b03428`}}},{key:`obradinn`,build:function(e,t,n,r){var i=function(t){return`${e}-${t}`;};t({name:`一比特抖动 · ${n.label}`,swatch:r.fg,pageBg:r.pageBg,vars:{"--bd-bg":r.bg,"--bd-line":r.fg,"--bd-star":r.fg,"--st-black":r.fg,"--st-white":r.paper,"--ui-accent":r.fg,"--bd-radius":`2px`},defs:`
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
      `,lineStroke:r.fg,lineW:1,lineOpacity:1,starFill:r.fg,starR:2.6,starOpacity:1,stone:function(e){var t=e.x,n=e.y,a=e.r,o=e.player,s=e.isLast,c=o===1,l=``;return l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${a.toFixed(1)}"
              fill="url(#${i(c?`d9`:`sw`)})"/>`,c||(l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(a*.58).toFixed(1)}"
                fill="url(#${i(`swIn`)})"/>`),l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${a.toFixed(1)}"
              fill="none" stroke="${r.fg}" stroke-width="${(a*(c?.1:.14)).toFixed(2)}"/>`,s&&(l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(a+3.5).toFixed(1)}"
                fill="none" stroke="${r.fg}" stroke-width="2" stroke-dasharray="3 3"/>`),l;},css:``});},pal:{day:{fg:`#1a1206`,bg:`#e8dcc0`,paper:`#fdf8ec`,pageBg:`#181210`},rain:{fg:`#0e1a22`,bg:`#ccdae2`,paper:`#f2f8fb`,pageBg:`#101a20`},night:{fg:`#080c1e`,bg:`#1a2246`,paper:`#c8d4f4`,pageBg:`#06081a`},snow:{fg:`#1c2a34`,bg:`#f0f6fa`,paper:`#ffffff`,pageBg:`#161e24`},ember:{fg:`#240c04`,bg:`#e8c0a0`,paper:`#fff0dc`,pageBg:`#1a0c08`},moss:{fg:`#141f0c`,bg:`#d0dcb8`,paper:`#f4fae4`,pageBg:`#121a0e`},ink:{fg:`#0d0d0d`,bg:`#e8e4d8`,paper:`#ffffff`,pageBg:`#141414`},dusk:{fg:`#2a0e28`,bg:`#e4c8dc`,paper:`#fdf0f8`,pageBg:`#1c0e1a`},sea:{fg:`#04181f`,bg:`#bcdce4`,paper:`#ecf8fb`,pageBg:`#08161c`},sand:{fg:`#241a08`,bg:`#e4d4b0`,paper:`#fbf4e0`,pageBg:`#1a1408`}}},{key:`pentiment`,build:function(e,t,r,i){var a=function(t){return`${e}-${t}`;};t({name:`手抄谜案 · ${r.label}`,swatch:i.swatch,pageBg:i.pageBg,vars:{"--bd-bg":i.bd1,"--bd-line":i.ln,"--bd-star":i.star,"--st-black":i.crestA,"--st-white":i.crestB,"--ui-accent":i.crestB,"--bd-radius":`6px`},defs:`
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
      `,lineStroke:i.ln,lineW:1.2,lineOpacity:.6,starFill:i.star,starR:3.4,starOpacity:.8,stone:function(e){var t=e.x,n=e.y,r=e.r,a=e.player,o=e.isLast,s=a===1?i.crestA:i.crestB,c=a===1?i.markA:i.markB,l=a===1?i.rimA:i.rimB,u=``;return u+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${r.toFixed(1)}"
              fill="${s}" stroke="${l}" stroke-width="${(r*.14).toFixed(2)}"/>`,u+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.82).toFixed(1)}"
              fill="none" stroke="${c}" stroke-width="${(r*.06).toFixed(2)}" opacity=".7"/>`,u+=a===1?`<path d="M${t.toFixed(1)} ${(n-r*.5).toFixed(1)}v${(r*1).toFixed(1)}
                   M${(t-r*.4).toFixed(1)} ${(n-r*.08).toFixed(1)}h${(r*.8).toFixed(1)}"
                stroke="${c}" stroke-width="${(r*.17).toFixed(2)}" stroke-linecap="square" fill="none"/>`:`<path d="M${t.toFixed(1)} ${(n-r*.5).toFixed(1)}
                   q${(r*.3).toFixed(1)} ${(r*.16).toFixed(1)} ${(r*.22).toFixed(1)} ${(r*.44).toFixed(1)}
                   q${(r*.02).toFixed(1)} ${(r*.26).toFixed(1)} ${(-r*.22).toFixed(1)} ${(r*.4).toFixed(1)}
                   q${(-r*.24).toFixed(1)} ${(-r*.14).toFixed(1)} ${(-r*.22).toFixed(1)} ${(-r*.4).toFixed(1)}
                   q${(-r*.08).toFixed(1)} ${(-r*.28).toFixed(1)} ${(r*.22).toFixed(1)} ${(-r*.44).toFixed(1)}Z"
                fill="${c}" opacity=".98"/>`,o&&(u+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+4).toFixed(1)}"
                fill="none" stroke="${i.gold}" stroke-width="2.4"/>`),u;},css:``});},pal:{day:{bd1:`#ece0c6`,bd2:`#e0d2b4`,bd3:`#cdbd9c`,ln:`#9a8a68`,star:`#7a6a4a`,crestA:`#5a1c12`,crestB:`#7f9cd8`,markA:`#c9a24a`,markB:`#fbfdff`,rimA:`#3a1208`,rimB:`#2a3a68`,gold:`#c9a24a`,initA:`#3a4a72`,initB:`#8a3a2a`,rule:`#8a7a5a`,rule2:`#a89468`,vig:`#4a3a20`,swatch:`#b8352a`,pageBg:`#2a2418`,accent:`#b8352a`},rain:{bd1:`#d6dce0`,bd2:`#c2ccd2`,bd3:`#aab8c0`,ln:`#7a8c98`,star:`#5a6c78`,crestA:`#1e3a4a`,crestB:`#8fb8cc`,markA:`#a8d0e0`,markB:`#ffffff`,rimA:`#0e2430`,rimB:`#3a5a6c`,gold:`#7fa8bc`,initA:`#2a4a5c`,initB:`#8a4a3a`,rule:`#8fa2ae`,rule2:`#a4b6c0`,vig:`#3a4a54`,swatch:`#4a7a94`,pageBg:`#1e2a30`,accent:`#4a7a94`},night:{bd1:`#3c3a52`,bd2:`#302e44`,bd3:`#242236`,ln:`#7a7698`,star:`#c0bce0`,crestA:`#5a1c3a`,crestB:`#a8b4e8`,markA:`#e8b0c8`,markB:`#ffffff`,rimA:`#38101f`,rimB:`#5a6494`,gold:`#c0a860`,initA:`#3a3a68`,initB:`#7a3a5a`,rule:`#6a6688`,rule2:`#7a7698`,vig:`#141228`,swatch:`#a8b4e8`,pageBg:`#1a1828`,accent:`#c07090`},snow:{bd1:`#f0f4f6`,bd2:`#e2e8ec`,bd3:`#d0dae0`,ln:`#93a4b0`,star:`#5a6c78`,crestA:`#4a2418`,crestB:`#96b4d0`,markA:`#d8c090`,markB:`#ffffff`,rimA:`#2e140c`,rimB:`#44607a`,gold:`#b8c4a8`,initA:`#3a5470`,initB:`#8a4238`,rule:`#a8b6c0`,rule2:`#bcc8d2`,vig:`#4a5a64`,swatch:`#6a94b8`,pageBg:`#28343c`,accent:`#6a94b8`},ember:{bd1:`#e0c8a8`,bd2:`#d0b490`,bd3:`#ba9c78`,ln:`#9a7a54`,star:`#7a5a38`,crestA:`#5a1c10`,crestB:`#c89a6a`,markA:`#f0c060`,markB:`#fff4dc`,rimA:`#380e06`,rimB:`#8a6038`,gold:`#e8b050`,initA:`#7a4a2a`,initB:`#9a3a20`,rule:`#a08760`,rule2:`#b89c78`,vig:`#4a2c14`,swatch:`#c05a28`,pageBg:`#2c1c10`,accent:`#c05a28`},moss:{bd1:`#dfe4ce`,bd2:`#cdd4b8`,bd3:`#b8c2a0`,ln:`#8a9670`,star:`#66744e`,crestA:`#2a3018`,crestB:`#a8c088`,markA:`#d8e0a0`,markB:`#ffffff`,rimA:`#161c0c`,rimB:`#5f7450`,gold:`#b0b868`,initA:`#3e5434`,initB:`#8a4838`,rule:`#94a07c`,rule2:`#a8b490`,vig:`#39442a`,swatch:`#6a8a4a`,pageBg:`#1e2416`,accent:`#6a8a4a`},ink:{bd1:`#dedede`,bd2:`#cccccc`,bd3:`#b4b4b4`,ln:`#8a8a8a`,star:`#666666`,crestA:`#26262a`,crestB:`#b4b4ba`,markA:`#d8d8dc`,markB:`#ffffff`,rimA:`#121214`,rimB:`#6a6a70`,gold:`#a0a0a4`,initA:`#3a3a40`,initB:`#6a6a70`,rule:`#969696`,rule2:`#a8a8a8`,vig:`#3a3a3e`,swatch:`#6a6a70`,pageBg:`#1e1e20`,accent:`#8a8a90`},dusk:{bd1:`#ecd8e4`,bd2:`#dcc4d4`,bd3:`#c6aebe`,ln:`#a07f94`,star:`#7a5a70`,crestA:`#4a1230`,crestB:`#c0a4d0`,markA:`#e8b0c0`,markB:`#ffffff`,rimA:`#2e0a20`,rimB:`#6f5480`,gold:`#c8a860`,initA:`#4a3a68`,initB:`#8a3a58`,rule:`#a890a0`,rule2:`#bca4b4`,vig:`#4a2a3e`,swatch:`#a05a84`,pageBg:`#26182a`,accent:`#a05a84`},sea:{bd1:`#c6e2d4`,bd2:`#a8c8b8`,bd3:`#8cac9a`,ln:`#6e9480`,star:`#465e50`,crestA:`#0a3428`,crestB:`#8cc8a8`,markA:`#a8e4cc`,markB:`#ffffff`,rimA:`#04201a`,rimB:`#3c6a56`,gold:`#78b098`,initA:`#1e5442`,initB:`#8a4a3a`,rule:`#84a494`,rule2:`#98b8a8`,vig:`#264438`,swatch:`#2e8060`,pageBg:`#122420`,accent:`#2e8060`},sand:{bd1:`#e8dcc0`,bd2:`#d6c8a8`,bd3:`#bfae8c`,ln:`#947f5e`,star:`#6e5c40`,crestA:`#4a2410`,crestB:`#b09c6c`,markA:`#e0b860`,markB:`#fff6e0`,rimA:`#2c1408`,rimB:`#6f5f3c`,gold:`#d0a848`,initA:`#5a4a2e`,initB:`#8e3f28`,rule:`#a08c68`,rule2:`#b4a080`,vig:`#443620`,swatch:`#9a7038`,pageBg:`#241c0e`,accent:`#9a7038`}}}],h=0,_=m;h<_.length;h++){var v=_[h],y=g(f),b;try{for(y.s();!(b=y.n()).done;){var x=b.value,S=`indie-${v.key}-${x.key}`,C=v.pal[x.key];if(C){var w=e(S).push;v.build(S,w,x,C);}}}catch(e){y.e(e);}finally{y.f();}}}(),m=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,m.push(t);}};},t=15,n=46,r=528/14,i=function(e){return n+e*r;},o=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},s=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.bf,r=n===void 0?`.016`:n,i=t.oct,a=i===void 0?2:i,o=t.seed,s=o===void 0?7:o,c=t.scale;return`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="${a}" seed="${s}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${c===void 0?2.4:c}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`;},c=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},l=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.14`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.8`:o;return`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="2" seed="${a}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},u=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?`#2a2a3a`:n,i=t.gap,a=i===void 0?7:i,o=t.r,s=o===void 0?1.5:o,c=t.op,l=c===void 0?.5:c,u=t.fill;return`
    <pattern id="${e}" width="${a}" height="${a}" patternUnits="userSpaceOnUse">
      ${(u===void 0?`circle`:u)===`circle`?`<circle cx="${a/2}" cy="${a/2}" r="${s}" fill="${r}" opacity="${l}"/>`:`<rect x="0" y="0" width="${a/2}" height="${a/2}" fill="${r}" opacity="${l}"/>`}
    </pattern>`;},d=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.stroke,r=n===void 0?`#0d0d10`:n,i=t.w,a=i===void 0?1.1:i,o=t.op,s=o===void 0?.5:o,c=t.gap,l=c===void 0?6:c,u=t.angle,d=u===void 0?38:u,f=t.n;return`
    <pattern id="${e(f===void 0?`hatch`:f)}" width="${l}" height="${l}" patternUnits="userSpaceOnUse" patternTransform="rotate(${d})">
      <path d="M0 0V${l}" stroke="${r}" stroke-width="${a}" opacity="${s}"/>
    </pattern>`;},f=function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?`#f2efe6`:n,i=t.w,a=i===void 0?1.4:i,s=t.op,c=s===void 0?.55:s,l=t.gap,u=l===void 0?9:l,d=t.len,f=d===void 0?5:d,p=t.seed,m=o(p===void 0?17:p),h=``,g=0;g<5;g+=1){var _=m()*u,v=m()*u,y=f*(.5+m());h+=`<path d="M${_.toFixed(1)} ${v.toFixed(1)}h${y.toFixed(1)}" stroke="${r}" stroke-width="${a}" opacity="${c}" stroke-linecap="round"/>`;}return`<pattern id="${e(`knife`)}" width="${u}" height="${u}" patternUnits="userSpaceOnUse">${h}</pattern>`;},p=function(e){var t=e.replace(`#`,``),n=[0,2,4].map(function(e){return parseInt(t.slice(e,e+2),16)/255;}).map(function(e){return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4);});return .2126*n[0]+.7152*n[1]+.0722*n[2];},h=function(e,t){return Math.abs(p(e)-p(t))*100;},_=function(e,t){var n=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).tol,r=n===void 0?24:n;return h(e,t)>=r?null:p(e)>p(t)?`rgba(18,20,26,.78)`:`rgba(240,238,230,.76)`;},v=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,s=a===void 0?.14:a,c=i.n,l=c===void 0?14:c,u=o(r),d=[],f=0;f<l;f+=1){var p=f/l*Math.PI*2,m=n*(1-s/2+u()*s);d.push([e+Math.cos(p)*m,t+Math.sin(p)*m]);}for(var h=`M${d[0][0].toFixed(1)} ${d[0][1].toFixed(1)}`,g=0;g<l;g+=1){var _=d[(g+1)%l],v=d[(g+2)%l];h+=`Q${_[0].toFixed(1)} ${_[1].toFixed(1)} ${((_[0]+v[0])/2).toFixed(1)} ${((_[1]+v[1])/2).toFixed(1)}`;}return`${h}Z`;},y=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:.16,a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:22,s=o(r),c=[],l=0;l<a;l+=1){var u=l/a*Math.PI*2,d=n*(1-i/2+s()*i);c.push([e+Math.cos(u)*d,t+Math.sin(u)*d]);}for(var f=`M${c[0][0].toFixed(1)} ${c[0][1].toFixed(1)}`,p=0;p<a;p+=1){var m=c[(p+1)%a],h=c[(p+2)%a];f+=`Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${((m[0]+h[0])/2).toFixed(1)} ${((m[1]+h[1])/2).toFixed(1)}`;}return`${f}Z`;},b=function(e,t,n,r,i,a){for(var s=(arguments.length>6&&arguments[6]!==void 0?arguments[6]:{}).taper,c=s===void 0?.7:s,l=o(a),u=n-e,d=r-t,f=Math.hypot(u,d)||1,p=-d/f,m=u/f,h=14,g=[],_=[],v=0;v<=h;v+=1){var y=v/h,b=i*(.25+.75*Math.pow(Math.sin(Math.PI*y),c))*(.85+l()*.3),x=e+u*y,S=t+d*y,C=(l()-.5)*2.4,w=(l()-.5)*2.4;g.push([x+p*b+C,S+m*b+w]),_.push([x-p*b+C,S-m*b+w]);}for(var T=`M${g[0][0].toFixed(1)} ${g[0][1].toFixed(1)}`,E=1;E<=h;E+=1)T+=`L${g[E][0].toFixed(1)} ${g[E][1].toFixed(1)}`;for(var D=h;D>=0;--D)T+=`L${_[D][0].toFixed(1)} ${_[D][1].toFixed(1)}`;return`${T}Z`;},x=function(){for(var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[70117,90221],r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=r.stroke,c=s===void 0?`#22222a`:s,l=r.jit,u=l===void 0?1.2:l,d=r.w0,f=d===void 0?1.5:d,p=r.w1,m=p===void 0?.7:p,h=r.tag,_=h===void 0?null:h,v=r.over,y=v===void 0?null:v,b=a(e,2),x=b[0],S=b[1],C=``,w=0,T=function(){for(var e=a(D[E],2),r=e[0],s=e[1],l=o(r),d=function(){return(l()-.5)*u;},p=0;p<t;p+=1){var h=i(p),v=s?n:h+d(),b=s?h+d():n,x=s?310+d():310,S=s?h+d():310+d(),T=s?h+d():574,O=s?574:h+d(),k=f+l()*m,A=.82+l()*.18,j=`M${v.toFixed(1)} ${b.toFixed(1)} Q${x.toFixed(1)} ${S.toFixed(1)} ${T.toFixed(1)} ${O.toFixed(1)}`;C+=`<path d="${j}" fill="none" stroke="${c}" stroke-width="${k.toFixed(2)}"
                stroke-linecap="round" opacity="${A.toFixed(2)}"${_?_(w,A):``}/>`;var M=g(y||[]),N;try{for(M.s();!(N=M.n()).done;){var P=N.value;C+=`<path d="${j}" fill="none" stroke="${c}" stroke-width="${(k+P.w).toFixed(2)}"
                  stroke-linecap="round" opacity="${P.op}"${P.tag(w)}/>`;}}catch(e){M.e(e);}finally{M.f();}w+=1;}},E=0,D=[[x,!1],[S,!0]];E<D.length;E++)T();return C;},S=e(`print-woodengrave`),C=S.P,w=S.push,T=`#0e0e12`,E=`#d8d2c4`,D=`#ece7dc`;w({name:`版画印刷 · 木口木刻`,swatch:`#1a1a22`,pageBg:`#141418`,vars:{"--bd-bg":T,"--bd-line":D,"--bd-star":D,"--st-black":`#05050a`,"--st-white":`#f2ede2`,"--ui-accent":`#8a8478`,"--bd-radius":`4px`},defs:`
        ${s(C(`wob`),{bf:`.022`,oct:2,seed:411,scale:1.6})}
        ${s(C(`wob2`),{bf:`.04`,oct:2,seed:433,scale:2.6})}
        ${l(C,{slope:`.12`,seed:71,bf:`.7`})}
        ${f(C,{color:D,w:1.1,op:.5,gap:8,len:5,seed:19})}
        ${d(C,{stroke:D,w:1,op:.42,gap:5,angle:30,n:`fine`})}
        <!-- 白线密度：三层不同疏密，叠出明暗层次 -->
        <pattern id="${C(`densA`)}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V4" stroke="${D}" stroke-width="0.8" opacity=".34"/>
        </pattern>
        <pattern id="${C(`densB`)}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V2.6" stroke="${D}" stroke-width="0.75" opacity=".42"/>
        </pattern>
        <pattern id="${C(`densC`)}" width="1.8" height="1.8" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 0V1.8" stroke="${D}" stroke-width="0.7" opacity=".5"/>
        </pattern>
        <radialGradient id="${C(`vig`)}" cx="48%" cy="46%" r="76%">
          <stop offset=".4" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".55"/>
        </radialGradient>
      `,boardFill:T,boardOverlay:`
        <rect width="620" height="620" fill="${T}"/>
        <!-- 四边留白：木口木刻常留一条纸边，压住整块的"闷" -->
        <rect x="14" y="14" width="592" height="592" fill="none" stroke="${E}" stroke-width="1.2" opacity=".22"/>
        <!-- 白线排布：外圈疏、中圈密、内圈更密 —— 造出向心的明暗 -->
        <rect x="30" y="30" width="560" height="560" fill="url(#${C(`densA`)})"/>
        <rect x="70" y="70" width="480" height="480" fill="url(#${C(`densB`)})"/>
        <!-- ⚠ plateFine：套色动效要搬它，故必须是**不带 filter** 的一层（见 boardMotions） -->
        <rect class="${C(`plateFine`)}" x="120" y="120" width="380" height="380" fill="url(#${C(`densC`)})" opacity=".7"/>
        <!-- 刀痕：不均匀的短白划，打破 pattern 的规整感 -->
        <rect class="${C(`plateKnife`)}" x="30" y="30" width="560" height="560" fill="url(#${C(`knife`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${C(`vig`)})"/>
        <rect width="620" height="620" filter="url(#${C(`grain`)})" opacity=".4"/>
      `,lineStroke:D,lineW:.95,lineOpacity:.58,lineFilter:C(`wob`),starFill:D,starR:2.6,starOpacity:.72,frame:`<rect x="8" y="8" width="604" height="604" fill="none" stroke="${E}" stroke-width="2.4" opacity=".3"/>`,gridExtra:x([7011,9023],{stroke:D,jit:1,w0:.9,w1:.5,tag:function(e,t){return` class="${C(`contour`)}" style="--i:${e};--o:${t.toFixed(2)}"`;},over:[{w:.7,op:0,tag:function(e){return` class="${C(`inkrun`)}" style="--i:${e}"`;}},{w:.45,op:0,tag:function(e){return` class="${C(`inkrun2`)}" style="--i:${e}"`;}},{w:.28,op:0,tag:function(e){return` class="${C(`inkrun3`)}" style="--i:${e}"`;}}]}),noStone:!0,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=Math.round(t*13+n*7),c=i===1?`#05050a`:`#f2ede2`,l=_(c,T,{tol:26}),u=``;if(l&&(u+=`<path d="${v(t,n,r+1.2,s,{wob:.08})}" fill="none"
                  stroke="${l}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${C(`wob2`)})"/>`),u+=`<path d="${v(t,n,r,s,{wob:.1})}" fill="${c}"
                stroke="${i===1?`rgba(236,231,220,.55)`:`rgba(58,44,30,.4)`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${C(`wob2`)})"/>`,i===2)u+=`<path d="${v(t,n,r*.88,o+11,{wob:.14})}" fill="url(#${C(`densC`)})" opacity=".3"/>`;else for(var d=0;d<3;d+=1){var f=r*(.3+d*.2);u+=`<path d="M${(t-f).toFixed(1)} ${(n-f*.35).toFixed(1)}
                       a${f.toFixed(1)} ${f.toFixed(1)} 0 0 1 ${(f*.5).toFixed(1)} ${(-f*.72).toFixed(1)}"
                    fill="none" stroke="${D}" stroke-width="${(r*.07).toFixed(2)}"
                    opacity=".34" stroke-linecap="round" filter="url(#${C(`wob2`)})"/>`;}return a&&(u+=`<path d="${v(t,n,r+4.2,o+5,{wob:.1})}" fill="none"
                  stroke="${E}" stroke-width="2.1" opacity=".9" filter="url(#${C(`wob2`)})"/>`),u;},css:``,boardMotions:[{id:`bmo-print-woodengrave-flow`,name:`重墨缓走（线不断）`,desc:`30 条拓扑线保持连贯，只有一截下得更重的墨沿各自轨道爬过`,css:function(e){return`
          /* 轨道压淡到各线自身浓淡的 72%（--o 是 printGrid 逐条给的随机值，
             所以淡得均匀，不会把原来浓的线淡得比淡的线还淡）。
             只有这一档动效开着才生效：关掉/选「无」时这条规则不存在，画面回到原值。
             72% 而不是更狠的 62%：对比留小一点，轨道本身就不容易被看成断口。 */
          #board .${C(`contour`)}{ opacity: calc(var(--o) * .72) }
          /* 三层同心亮段，周期都是 300，所以速度一致、永远叠在一起。
             dashoffset 的**起点各差半个身位**（-身长/2），三层的中点才对得齐：
               核心 120 长 → 从 -60 起；中层 190 → -95；外层 250 → -125。
             对不齐的话三层一头对齐，凸起就是斜的，看着还是硬边。
             叠出来的强度剖面：250px 范围 +22% → 190px +45% → 120px 满，
             两端是渐强渐弱，不是一刀切 —— 这才是"墨的轻重在走"。 */
          @keyframes ${e}-run1{ from{stroke-dashoffset:-60}  to{stroke-dashoffset:-360} }
          @keyframes ${e}-run2{ from{stroke-dashoffset:-95}  to{stroke-dashoffset:-395} }
          @keyframes ${e}-run3{ from{stroke-dashoffset:-125} to{stroke-dashoffset:-425} }
          #board .${C(`inkrun`)},#board .${C(`inkrun2`)},#board .${C(`inkrun3`)}{
            opacity: 1;   /* 属性上是 0，靠这条点亮 —— 关动效就退回"没有这层" */
          }
          #board .${C(`inkrun`)} { stroke-dasharray: 120 180; animation: ${e}-run1 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          #board .${C(`inkrun2`)}{ stroke-dasharray: 190 110; animation: ${e}-run2 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          #board .${C(`inkrun3`)}{ stroke-dasharray: 250 50;  animation: ${e}-run3 18s linear infinite; animation-delay: calc(var(--i) * -0.6s) }
          /* 减少动态效果：撤掉三层亮段、轨道还原成原浓淡。
             ⚠ 不能只写 animation:none —— 那会留下三截冻住的粗墨，比不动更难看。 */
          @media (prefers-reduced-motion:reduce){
            #board .${C(`inkrun`)},#board .${C(`inkrun2`)},#board .${C(`inkrun3`)}{animation:none;opacity:0}
            #board .${C(`contour`)}{opacity:var(--o)}
          }
        `;}},{id:`bmo-print-woodengrave`,name:`套色微错位 · 呼吸`,desc:`刀痕与细白线两版各自极缓漂移，像印刷套准在呼吸`,css:function(e){return`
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
          #board .${C(`plateKnife`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-regKnife 9s ease-in-out infinite;
          }
          #board .${C(`plateFine`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-regFine 11s ease-in-out infinite;
          }
          ${c(`#board .${C(`plateKnife`)},#board .${C(`plateFine`)}`)}
        `;}}]});var O=e(`print-nianhua`),k=O.P,A=O.push,j=`#f0e2c4`,M=`#1c1a16`,N=`#c8322a`,P=`#e8b033`,F=`#2f7a5a`;A({name:`版画印刷 · 木板年画`,swatch:`#c8322a`,pageBg:`#2a1e16`,vars:{"--bd-bg":j,"--bd-line":M,"--bd-star":N,"--st-black":`#241c14`,"--st-white":`#fbf3e2`,"--ui-accent":`#c8322a`,"--bd-radius":`6px`},defs:`
        ${s(k(`wob`),{bf:`.018`,oct:2,seed:511,scale:2})}
        ${s(k(`wob2`),{bf:`.035`,oct:2,seed:533,scale:3})}
        ${l(k,{slope:`.15`,seed:81,bf:`.68`})}
        <radialGradient id="${k(`vig`)}" cx="50%" cy="50%" r="74%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#3a2a18" stop-opacity=".42"/>
        </radialGradient>
      `,boardFill:j,boardOverlay:`
        <rect width="620" height="620" fill="${j}"/>
        <!-- 色块套印：四角吉祥色块。刻意偏移 2px 模拟"套印没对准" -->
        <g opacity=".92">
          <rect x="28" y="28" width="150" height="86" fill="${N}" transform="translate(1.8 -1.4)"/>
          <rect x="442" y="28" width="150" height="86" fill="${F}" transform="translate(-2.2 1.6)"/>
          <rect x="28" y="506" width="150" height="86" fill="#2a5a9a" transform="translate(-1.6 -1.8)"/>
          <rect x="442" y="506" width="150" height="86" fill="${P}" transform="translate(2.0 1.4)"/>
        </g>
        <!-- 吉祥纹：云纹与回纹，用粗线勾（年画的"开脸"线） -->
        <g fill="none" stroke="${M}" stroke-width="3.4" stroke-linecap="round" filter="url(#${k(`wob`)})">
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
        <rect x="20" y="20" width="580" height="580" fill="none" stroke="${M}" stroke-width="5.5" filter="url(#${k(`wob`)})"/>
        <rect x="32" y="32" width="556" height="556" fill="none" stroke="${M}" stroke-width="2" opacity=".8" filter="url(#${k(`wob`)})"/>
        <rect width="620" height="620" filter="url(#${k(`grain`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${k(`vig`)})"/>
      `,lineStroke:M,lineW:2.6,lineOpacity:.9,lineFilter:k(`wob`),starFill:N,starR:5.5,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#241c14`:`#fbf3e2`,c=i===1?N:F,l=_(s,j,{tol:24}),u=``;return u+=`<path d="${v(t,n,r*1.06,o+3,{wob:.16})}" fill="${c}"
                opacity=".72" transform="translate(2.2 -1.8)"/>`,l&&(u+=`<path d="${v(t,n,r+1.2,o,{wob:.08})}" fill="none"
                  stroke="${l}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${k(`wob2`)})"/>`),u+=`<path d="${v(t,n,r,o,{wob:.11})}" fill="${s}"
                stroke="${M}" stroke-width="${(r*.26).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${k(`wob2`)})"/>`,u+=`<path d="M${(t-r*.38).toFixed(1)} ${(n+r*.46).toFixed(1)}
                   q${(r*.38).toFixed(1)} ${(r*.24).toFixed(1)} ${(r*.76).toFixed(1)} 0"
                fill="none" stroke="${c}"
                stroke-width="${(r*.17).toFixed(2)}" stroke-linecap="round"
                opacity=".9" filter="url(#${k(`wob2`)})"/>`,a&&(u+=`<path d="${v(t,n,r+4.5,o+5,{wob:.1})}" fill="none"
                  stroke="${N}" stroke-width="2.8" filter="url(#${k(`wob2`)})"/>`),u;},css:``});var I=e(`print-lianhuanhua`),L=I.P,R=I.push,z=`#e8dcc0`,B=`#3a342a`;R({name:`版画印刷 · 连环画册`,swatch:`#8a7a5a`,pageBg:`#241f18`,vars:{"--bd-bg":z,"--bd-line":B,"--bd-star":`#5a4a32`,"--st-black":`#2a241c`,"--st-white":`#faf4e6`,"--ui-accent":`#7a6a4a`,"--bd-radius":`3px`},defs:`
        ${s(L(`wob`),{bf:`.014`,oct:2,seed:611,scale:1.5})}
        ${s(L(`wob2`),{bf:`.03`,oct:2,seed:633,scale:2.2})}
        ${l(L,{slope:`.17`,seed:91,bf:`.62`})}
        <!-- 旧纸的斑：淡褐圆斑，模拟纸受潮 -->
        <radialGradient id="${L(`foxing`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#a08050" stop-opacity=".22"/>
          <stop offset="1" stop-color="#a08050" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${L(`wash`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#f2e8d0"/><stop offset=".55" stop-color="${z}"/>
          <stop offset="1" stop-color="#d8c8a4"/>
        </linearGradient>
        <radialGradient id="${L(`vig`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#4a3a22" stop-opacity=".38"/>
        </radialGradient>
      `,boardFill:`url(#${L(`wash`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${L(`wash`)})"/>
        <!-- 纸受潮的"霉斑"：三块不规则淡褐 -->
        <ellipse cx="120" cy="150" rx="70" ry="52" fill="url(#${L(`foxing`)})"/>
        <ellipse cx="510" cy="470" rx="86" ry="60" fill="url(#${L(`foxing`)})"/>
        <ellipse cx="320" cy="560" rx="58" ry="38" fill="url(#${L(`foxing`)})" opacity=".7"/>
        <!-- 淡墨渲染：几笔远山似的淡影，只压在边角，不侵入落子区 -->
        <g fill="none" stroke="#7a6a4a" stroke-width="2.2" opacity=".2" filter="url(#${L(`wob`)})">
          <path d="M40 470c26-30 54-46 84-48 24 22 40 44 48 66"/>
          <path d="M470 96c22 24 34 48 36 72-24 6-48 4-72-6"/>
        </g>
        <!-- 页角编号：小人书右下角都有页码，这是它的签名之一 -->
        <g opacity=".5">
          <rect x="524" y="524" width="64" height="26" rx="2" fill="none" stroke="${B}" stroke-width="1.4"/>
          <text x="556" y="542" text-anchor="middle" font-size="15"
                font-family="Georgia,serif" fill="${B}">17</text>
        </g>
        <rect width="620" height="620" filter="url(#${L(`grain`)})" opacity=".55"/>
        <rect width="620" height="620" fill="url(#${L(`vig`)})"/>
      `,lineStroke:B,lineW:1,lineOpacity:.62,lineFilter:L(`wob`),starFill:`#5a4a32`,starR:3,starOpacity:.8,frame:`
        <rect x="10" y="10" width="600" height="600" fill="none" stroke="${B}" stroke-width="1.6" opacity=".42"/>
      `,gridExtra:x([7301,9407],{stroke:B,jit:1.4,w0:1,w1:.6}),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#2a241c`:`#faf4e6`,c=_(s,z,{tol:24}),l=``;return c&&(l+=`<path d="${v(t,n,r+1.1,o,{wob:.08})}" fill="none"
                  stroke="${c}" stroke-width="${(r*.19).toFixed(2)}" filter="url(#${L(`wob2`)})"/>`),l+=`<path d="${v(t,n,r,o,{wob:.09})}" fill="${s}"
                stroke="${B}" stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${L(`wob2`)})"/>`,l+=`<path d="M${(t-r*.52).toFixed(1)} ${(n+r*.42).toFixed(1)}
                   q${(r*.5).toFixed(1)} ${(r*.22).toFixed(1)} ${(r*.96).toFixed(1)} ${(-r*.12).toFixed(1)}"
                fill="none" stroke="${i===1?`#8a7a5a`:`#b0a084`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linecap="round"
                opacity=".38" filter="url(#${L(`wob2`)})"/>`,a&&(l+=`<path d="${v(t,n,r+4.2,o+5,{wob:.1})}" fill="none"
                  stroke="#9a3a2a" stroke-width="2.2" opacity=".85" filter="url(#${L(`wob2`)})"/>`),l;},css:``});var V=e(`print-screenprint`),H=V.P,U=V.push,W=`#eeeae0`,G=`#e2483a`,ee=`#1f3f8a`,K=`#e8b93a`;U({name:`版画印刷 · 丝网平色`,swatch:`#e2483a`,pageBg:`#1a1a1e`,vars:{"--bd-bg":W,"--bd-line":`#22222a`,"--bd-star":ee,"--st-black":`#16161c`,"--st-white":`#faf7f0`,"--ui-accent":`#e2483a`,"--bd-radius":`2px`},defs:`
        ${s(H(`wob`),{bf:`.026`,oct:2,seed:711,scale:1.4})}
        ${s(H(`wob2`),{bf:`.045`,oct:2,seed:733,scale:2})}
        ${l(H,{slope:`.08`,seed:101,bf:`.85`})}
        <linearGradient id="${H(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f4f1e8"/><stop offset="1" stop-color="#e6e1d4"/>
        </linearGradient>
      `,boardFill:`url(#${H(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${H(`base`)})"/>
        <!-- 大块纯色几何：丝网海报就是几个色版叠出来的。
             每块都偏移 2-3px —— 这就是"套印没对准"的签名。 -->
        <g>
          <path d="M0 0h620v150L0 96Z" fill="${G}" transform="translate(2.4 -1.8)"/>
          <path d="M0 620V470l180 46v104Z" fill="${ee}" transform="translate(-2.8 2.2)"/>
          <path d="M620 620H430l52-130h138Z" fill="${K}" transform="translate(1.8 2.6)"/>
        </g>
        <!-- 色块硬边上的一线"漏印"：留白缝，是丝网最常见的瑕疵 -->
        <path d="M0 96L620 150" fill="none" stroke="${W}" stroke-width="2.4"/>
        <path d="M180 516L0 470" fill="none" stroke="${W}" stroke-width="2.2"/>
        <rect width="620" height="620" filter="url(#${H(`grain`)})" opacity=".3"/>
      `,lineStroke:`#22222a`,lineW:1.3,lineOpacity:.78,lineFilter:H(`wob`),starFill:ee,starR:4.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#16161c`:`#faf7f0`,c=i===1?G:ee,l=_(s,W,{tol:22}),u=``;return u+=`<path d="${v(t,n,r*1.05,o+2,{wob:.12})}" fill="${c}"
                transform="translate(2.6 -2.0)" opacity=".9"/>`,l&&(u+=`<path d="${v(t,n,r+1,o,{wob:.07})}" fill="none"
                  stroke="${l}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${H(`wob2`)})"/>`),u+=`<path d="${v(t,n,r,o,{wob:.08})}" fill="${s}"
                stroke="${s===`#16161c`?`rgba(238,234,224,.4)`:`rgba(22,22,28,.5)`}"
                stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${H(`wob2`)})"/>`,u+=i===1?`<circle cx="${(t+r*.44).toFixed(1)}" cy="${(n+r*.4).toFixed(1)}"
                  r="${(r*.2).toFixed(2)}"
                  fill="${K}" transform="translate(1.4 -1.2)"/>`:`<path d="M${(t+r*.44).toFixed(1)} ${(n+r*.22).toFixed(1)}
                     L${(t+r*.66).toFixed(1)} ${(n+r*.6).toFixed(1)}
                     L${(t+r*.22).toFixed(1)} ${(n+r*.6).toFixed(1)}Z"
                  fill="${G}" transform="translate(-1.4 1.2)"/>`,a&&(u+=`<path d="${v(t,n,r+4.2,o+5,{wob:.09})}" fill="none"
                  stroke="${K}" stroke-width="2.6" filter="url(#${H(`wob2`)})"/>`),u;},css:``});var te=e(`print-risograph`),q=te.P,J=te.push,Y=`#f4f1e6`,ne=`#ff5a4a`,X=`#2a5aa0`,re=`#3a9a6a`;J({name:`版画印刷 · 孔版噪点`,swatch:`#ff5a4a`,pageBg:`#1e1e22`,vars:{"--bd-bg":Y,"--bd-line":`#3a3a48`,"--bd-star":X,"--st-black":`#1c1c26`,"--st-white":`#fbf8f0`,"--ui-accent":`#ff5a4a`,"--bd-radius":`3px`},defs:`
        ${s(q(`wob`),{bf:`.02`,oct:2,seed:811,scale:1.8})}
        ${s(q(`wob2`),{bf:`.04`,oct:2,seed:833,scale:2.8})}
        ${l(q,{slope:`.2`,seed:111,bf:`.9`})}
        <!-- 油墨颗粒：riso 的墨是"点"上去的，不是平的 -->
        ${u(q(`inkDot`),{color:`#3a3a48`,gap:4,r:.75,op:.3})}
        <linearGradient id="${q(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#f8f5ec"/><stop offset="1" stop-color="#ece7da"/>
        </linearGradient>
      `,boardFill:`url(#${q(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${q(`base`)})"/>
        <!-- 两色叠印：红块与蓝块交叠处变紫（用 multiply 模拟叠印混色） -->
        <g style="mix-blend-mode:multiply">
          <ellipse cx="130" cy="130" rx="150" ry="130" fill="${ne}" opacity=".8" transform="translate(3 -2)"/>
          <ellipse cx="150" cy="140" rx="130" ry="112" fill="${X}" opacity=".62" transform="translate(-3 2)"/>
          <ellipse cx="500" cy="500" rx="160" ry="140" fill="${X}" opacity=".68" transform="translate(-2.5 -2)"/>
          <ellipse cx="486" cy="512" rx="138" ry="120" fill="${re}" opacity=".6" transform="translate(2.5 2)"/>
        </g>
        <!-- 颗粒：整版点一层油墨颗粒 -->
        <rect width="620" height="620" fill="url(#${q(`inkDot`)})" opacity=".7"/>
        <rect width="620" height="620" filter="url(#${q(`grain`)})" opacity=".5"/>
      `,lineStroke:`#3a3a48`,lineW:1.35,lineOpacity:.72,lineFilter:q(`wob`),starFill:X,starR:4.2,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#1c1c26`:`#fbf8f0`,c=i===1?ne:X,l=_(s,Y,{tol:22}),u=``;return u+=`<path d="${v(t,n,r*1.08,o+2,{wob:.14})}" fill="${c}"
                opacity=".78" transform="translate(3.4 -2.8)" style="mix-blend-mode:multiply"/>`,l&&(u+=`<path d="${v(t,n,r+1.1,o,{wob:.07})}" fill="none"
                  stroke="${l}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${q(`wob2`)})"/>`),u+=`<path d="${v(t,n,r,o,{wob:.1})}" fill="${s}"
                stroke="${s===`#1c1c26`?`rgba(244,241,230,.36)`:`rgba(28,28,38,.46)`}"
                stroke-width="${(r*.11).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${q(`wob2`)})"/>`,u+=`<path d="${v(t,n,r*.92,o+7,{wob:.1})}" fill="url(#${q(`inkDot`)})"
                opacity="${i===1?`.34`:`.22`}"/>`,u+=`<circle cx="${(t+r*.46).toFixed(1)}" cy="${(n+r*.42).toFixed(1)}"
                r="${(r*.19).toFixed(2)}" fill="${i===1?X:ne}"
                opacity=".42" transform="translate(2 -1.6)" style="mix-blend-mode:multiply"/>`,a&&(u+=`<path d="${v(t,n,r+4.2,o+5,{wob:.09})}" fill="none"
                  stroke="${re}" stroke-width="2.6" filter="url(#${q(`wob2`)})"/>`),u;},css:``});var ie=e(`print-constructivism`),Z=ie.P,ae=ie.push,oe=`#e6dfd0`,Q=`#c81e1e`,se=`#141416`;ae({name:`版画印刷 · 苏构红黑`,swatch:`#c81e1e`,pageBg:`#17171a`,vars:{"--bd-bg":oe,"--bd-line":se,"--bd-star":Q,"--st-black":`#141416`,"--st-white":`#f4efe4`,"--ui-accent":`#c81e1e`,"--bd-radius":`2px`},defs:`
        ${s(Z(`wob`),{bf:`.02`,oct:2,seed:911,scale:1.3})}
        ${s(Z(`wob2`),{bf:`.04`,oct:2,seed:933,scale:2.2})}
        ${l(Z,{slope:`.12`,seed:121,bf:`.75`})}
        <linearGradient id="${Z(`base`)}" x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stop-color="#f0eade"/><stop offset="1" stop-color="#ddd5c2"/>
        </linearGradient>
      `,boardFill:`url(#${Z(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${Z(`base`)})"/>
        <!-- 斜切：构成主义的命脉。一条粗红斜带贯穿画面 -->
        <path d="M0 430L330 0h130L0 560Z" fill="${Q}" opacity=".92" transform="translate(2 -1.6)"/>
        <!-- 黑斜块压住一角，制造重量 -->
        <path d="M620 0v210L360 0Z" fill="${se}"/>
        <path d="M620 620H330l290-250Z" fill="${se}" opacity=".9" transform="translate(-1.6 1.8)"/>
        <!-- 圆：构成主义爱用的几何对位 -->
        <circle cx="470" cy="392" r="72" fill="${se}" opacity=".88"/>
        <circle cx="470" cy="392" r="46" fill="${oe}" opacity=".9"/>
        <!-- 粗无衬线"字"：用几何块拼，不依赖字体
             （渲染器不保证有 condensed sans，画成块最稳） -->
        <g fill="${se}" opacity=".9">
          <rect x="52" y="52" width="70" height="13"/>
          <rect x="52" y="72" width="44" height="13"/>
          <rect x="52" y="92" width="58" height="13"/>
        </g>
        <rect width="620" height="620" filter="url(#${Z(`grain`)})" opacity=".4"/>
      `,lineStroke:se,lineW:1.5,lineOpacity:.8,lineFilter:Z(`wob`),starFill:Q,starR:5,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#141416`:`#f4efe4`,c=_(s,oe,{tol:22}),l=``,u=v(t,n,r,o,{wob:.06,n:8}),d=`${Z(`clip`)}${o}`;return l+=`<clipPath id="${d}"><path d="${u}"/></clipPath>`,l+=`<g clip-path="url(#${d})">`,c&&(l+=`<path d="${v(t,n,r+1.1,o,{wob:.07})}" fill="none"
                  stroke="${c}" stroke-width="${(r*.19).toFixed(2)}"/>`),l+=`<path d="${u}" fill="${s}"/>`,l+=`<path d="M${(t-r).toFixed(1)} ${(n+r*.72).toFixed(1)}
                   L${(t+r).toFixed(1)} ${(n+r*.3).toFixed(1)}
                   L${(t+r).toFixed(1)} ${(n+r*.52).toFixed(1)}
                   L${(t-r).toFixed(1)} ${(n+r*.94).toFixed(1)}Z"
                fill="${Q}" opacity="${i===1?`.7`:`.55`}"/>`,l+=`</g>`,l+=`<path d="${u}" fill="none"
                stroke="${i===1?`rgba(230,223,208,.42)`:se}"
                stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${Z(`wob2`)})"/>`,a&&(l+=`<path d="${v(t,n,r+4.2,o+5,{wob:.08})}" fill="none"
                  stroke="${Q}" stroke-width="2.6" filter="url(#${Z(`wob2`)})"/>`),l;},css:``});var ce=e(`print-saulbass`),$=ce.P,le=ce.push,ue=`#eae4d6`,de=`#e2622a`,fe=`#1f6a72`,pe=`#17171a`;le({name:`版画印刷 · 巴萨几何`,swatch:`#e2622a`,pageBg:`#191919`,vars:{"--bd-bg":ue,"--bd-line":`#17171a`,"--bd-star":de,"--st-black":`#17171a`,"--st-white":`#f6f1e6`,"--ui-accent":`#e2622a`,"--bd-radius":`2px`},defs:`
        ${s($(`wob`),{bf:`.03`,oct:2,seed:1011,scale:1.1})}
        ${s($(`wob2`),{bf:`.05`,oct:2,seed:1033,scale:1.6})}
        ${l($,{slope:`.09`,seed:131,bf:`.8`})}
        <linearGradient id="${$(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f0ebdf"/><stop offset="1" stop-color="#e2dbca"/>
        </linearGradient>
      `,boardFill:`url(#${$(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${$(`base`)})"/>
        <!-- 剪纸式剪影：每个形状一个纯色，硬边，彼此不叠 -->
        <path d="M62 62h96l-16 46H78Z" fill="${de}"/>
        <path d="M556 62c-30 8-52 30-58 60 30-6 54-26 64-52Z" fill="${fe}"/>
        <circle cx="104" cy="540" r="42" fill="${pe}"/>
        <path d="M420 578c22-30 56-44 92-40-16 32-50 52-92 54Z" fill="${de}"/>
        <!-- 几道硬边短线，Bass 片头常见的"动作线" -->
        <g stroke="${pe}" stroke-width="5" stroke-linecap="butt" opacity=".9">
          <path d="M300 44h96M300 56h64"/>
          <path d="M404 576h84M404 588h56"/>
        </g>
        <rect width="620" height="620" filter="url(#${$(`grain`)})" opacity=".35"/>
      `,lineStroke:`#17171a`,lineW:1.1,lineOpacity:.62,lineFilter:$(`wob`),starFill:de,starR:4.4,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#17171a`:`#f6f1e6`,c=_(s,ue,{tol:22}),l=``;return c&&(l+=`<path d="${v(t,n,r+1,o,{wob:.06})}" fill="none"
                  stroke="${c}" stroke-width="${(r*.18).toFixed(2)}" filter="url(#${$(`wob2`)})"/>`),l+=`<path d="${v(t,n,r,o,{wob:.05,n:7})}" fill="${s}"
                stroke="${i===1?`rgba(234,228,214,.35)`:`rgba(23,23,26,.55)`}"
                stroke-width="${(r*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${$(`wob2`)})"/>`,l+=i===1?`<path d="M${(t+r*.28).toFixed(1)} ${(n+r*.62).toFixed(1)}
                     L${(t+r*.66).toFixed(1)} ${(n+r*.32).toFixed(1)}
                     L${(t+r*.6).toFixed(1)} ${(n+r*.66).toFixed(1)}Z" fill="${de}"/>`:`<path d="M${(t+r*.2).toFixed(1)} ${(n+r*.52).toFixed(1)}
                     A${(r*.3).toFixed(2)} ${(r*.3).toFixed(2)} 0 0 1 ${(t+r*.62).toFixed(1)} ${(n+r*.24).toFixed(1)}"
                  fill="none" stroke="${fe}" stroke-width="${(r*.15).toFixed(2)}" stroke-linecap="butt"/>`,a&&(l+=`<path d="${v(t,n,r+4,o+5,{wob:.08})}" fill="none"
                  stroke="${de}" stroke-width="2.6" filter="url(#${$(`wob2`)})"/>`),l;},css:``});var me=e(`print-suminagashi`),he=me.P,ge=me.push,_e=`#f0e9da`,ve=`#2f4a66`,ye=`#5a3f52`;ge({name:`版画印刷 · 墨流细纹`,swatch:`#2f4a66`,pageBg:`#22201c`,vars:{"--bd-bg":_e,"--bd-line":`#2a3a4a`,"--bd-star":ve,"--st-black":`#1a2430`,"--st-white":`#fbf7ee`,"--ui-accent":`#3a5a7a`,"--bd-radius":`4px`},defs:`
        ${s(he(`wob`),{bf:`.01`,oct:2,seed:781,scale:6})}
        ${s(he(`wob2`),{bf:`.03`,oct:2,seed:783,scale:3})}
        ${l(he,{slope:`.14`,seed:141,bf:`.78`})}
        <linearGradient id="${he(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#f4eee0"/><stop offset="1" stop-color="#e6dcc8"/>
        </linearGradient>
      `,boardFill:`url(#${he(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${he(`base`)})"/>
        <!-- 墨流：两团同心细丝。每圈半径略不规则，所以看着"活着" -->
        <g filter="url(#${he(`wob`)})">${function(){for(var e=``,t=0,n=[[196,208,ve,7801],[428,418,ye,7802]];t<n.length;t++){for(var r=a(n[t],4),i=r[0],o=r[1],s=r[2],c=r[3],l=1;l<=22;l+=1){var u=l*8.4+3,d=Math.max(.5,2.2-l*.075),f=Math.max(.13,.58-l*.018);e+=`<path d="${y(i,o,u,c+l*97)}" fill="none"
                  stroke="${s}" stroke-width="${d.toFixed(2)}" opacity="${f.toFixed(2)}"/>`;}e+=`<path d="${y(i,o,8,c,.42)}" fill="${s}" opacity=".72"/>`;}return e;}()}</g>
        <rect width="620" height="620" filter="url(#${he(`grain`)})" opacity=".55"/>
      `,lineStroke:`#2a3a4a`,lineW:1.05,lineOpacity:.48,lineFilter:he(`wob`),starFill:ve,starR:3.2,starOpacity:.7,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#1a2430`:`#fbf7ee`,c=_(s,_e,{tol:26}),l=``;return c&&(l+=`<path d="${y(t,n,r+1.3,o,.08)}" fill="none"
                  stroke="${c}" stroke-width="${(r*.2).toFixed(2)}" filter="url(#${he(`wob2`)})"/>`),l+=`<path d="${y(t,n,r,o,.1)}" fill="${s}"
                stroke="${i===1?`rgba(150,180,210,.42)`:`rgba(42,58,74,.5)`}"
                stroke-width="${(r*.14).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${he(`wob2`)})"/>`,l+=`<path d="${y(t,n,r*.58,o+13,.24)}" fill="none"
                stroke="${i===1?`#5a7a9a`:`#9aa8b4`}"
                stroke-width="${(r*.1).toFixed(2)}" opacity=".42"
                filter="url(#${he(`wob2`)})"/>`,i===1&&(l+=`<path d="${y(t,n,r*.78,o+29,.3)}" fill="none"
                  stroke="#4a6a8a" stroke-width="${(r*.07).toFixed(2)}" opacity=".3"
                  filter="url(#${he(`wob2`)})"/>`),a&&(l+=`<path d="${y(t,n,r+4.5,o+5,.1)}" fill="none"
                  stroke="#a8842a" stroke-width="2.3" filter="url(#${he(`wob2`)})"/>`),l;},css:``});var be=e(`print-pastepaper`),xe=be.P,Se=be.push,Ce=`#e9e0c8`,we=`#3f6a8a`,Te=`#a05a3a`;Se({name:`版画印刷 · 糊染刷纹`,swatch:`#3f6a8a`,pageBg:`#221f1a`,vars:{"--bd-bg":Ce,"--bd-line":`#4a4238`,"--bd-star":we,"--st-black":`#26221c`,"--st-white":`#faf5e8`,"--ui-accent":`#3f6a8a`,"--bd-radius":`4px`},defs:`
        ${s(xe(`wob`),{bf:`.012`,oct:2,seed:881,scale:3.4})}
        ${s(xe(`wob2`),{bf:`.035`,oct:2,seed:883,scale:3})}
        ${l(xe,{slope:`.16`,seed:151,bf:`.72`})}
        <linearGradient id="${xe(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#efe7d2"/><stop offset="1" stop-color="#ded4b8"/>
        </linearGradient>
        <radialGradient id="${xe(`vig`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#3a3428" stop-opacity=".36"/>
        </radialGradient>
      `,boardFill:`url(#${xe(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${xe(`base`)})"/>
        <g filter="url(#${xe(`wob`)})">${function(){for(var e=o(8801),t=``,n=0;n<7;n+=1){var r=40+n/7*540+(e()-.5)*26,i=r-150+(e()-.5)*40,a=7+e()*5;t+=`<path d="${b(-20,r,640,i,a,9e3+n*137)}"
                fill="${we}" opacity="${(.2+e()*.14).toFixed(2)}"/>`;}for(var s=0;s<5;s+=1){var c=80+s/5*520+(e()-.5)*30,l=c+120+(e()-.5)*46,u=6+e()*6;t+=`<path d="${b(640,c,-20,l,u,9500+s*211)}"
                fill="${Te}" opacity="${(.16+e()*.13).toFixed(2)}"/>`;}for(var d=0;d<26;d+=1){var f=30+e()*560,p=30+e()*560,m=10+e()*26;t+=`<path d="M${f.toFixed(1)} ${p.toFixed(1)}l${m.toFixed(1)} ${(e()*8-4).toFixed(1)}"
                stroke="${e()>.5?we:Te}" stroke-width="${(1+e()*1.6).toFixed(1)}"
                opacity="${(.22+e()*.2).toFixed(2)}" stroke-linecap="round"/>`;}return t;}()}</g>
        <rect width="620" height="620" filter="url(#${xe(`grain`)})" opacity=".55"/>
        <rect width="620" height="620" fill="url(#${xe(`vig`)})"/>
      `,lineStroke:`#4a4238`,lineW:1.15,lineOpacity:.55,lineFilter:xe(`wob`),starFill:`#5a5244`,starR:3.2,starOpacity:.8,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*13+n*7+i*211),s=i===1?`#26221c`:`#faf5e8`,c=_(s,Ce,{tol:24}),l=``;return c&&(l+=`<path d="${v(t,n,r+1.1,o,{wob:.08})}" fill="none"
                  stroke="${c}" stroke-width="${(r*.19).toFixed(2)}" filter="url(#${xe(`wob2`)})"/>`),l+=`<path d="${v(t,n,r,o,{wob:.18})}" fill="${s}"
                stroke="${i===1?`rgba(233,224,200,.34)`:`rgba(38,34,28,.5)`}"
                stroke-width="${(r*.13).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${xe(`wob2`)})"/>`,l+=`<path d="${b(t-r*.5,n+r*.52,t+r*.5,n+r*.34,r*.1,o+31)}"
                fill="${we}" opacity=".34"/>`,i===2&&(l+=`<path d="${b(t-r*.46,n+r*.66,t+r*.42,n+r*.56,r*.07,o+47)}"
                  fill="${Te}" opacity=".24"/>`),a&&(l+=`<path d="${v(t,n,r+4.2,o+5,{wob:.09})}" fill="none"
                  stroke="${Te}" stroke-width="2.5" filter="url(#${xe(`wob2`)})"/>`),l;},css:``});}(),h=[],function(){var e=`jade`,t=function(t){return`${e}-${t}`;};h.push({id:e,name:`翡翠琉璃 · 淡翠云絮`,swatch:`#7fb894`,pageBg:`#24382e`,vars:{"--bd-bg":`#b8d8c0`,"--bd-line":`#2e6b42`,"--bd-star":`#24583a`,"--st-black":`#1a1814`,"--st-white":`#f2ebd8`,"--ui-accent":`#3a8a5c`,"--bd-radius":`18px`},defs:`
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
    `,lineStroke:`#2e6b42`,lineW:1.2,lineOpacity:.72,starFill:`#24583a`,starR:3.2,stone:function(e){var n=e.x,r=e.y,i=e.r,a=e.player,o=e.isLast,s=e.isWin,c=t(a===1?`blackStone`:`whiteStone`),l=a===1?`#000000`:`#7a6538`,u=`#0a1a10`,d=a===1?.42:.34,f=a===1?.5:.28,p=`<circle cx="${n}" cy="${r}" r="${i}" fill="${u}" opacity="${d}" filter="url(#${t(`drop`)})" transform="translate(2.2, 3.4)"/>`;return p+=`<circle cx="${n}" cy="${r}" r="${i}" fill="url(#${c})" stroke="${l}" stroke-width="0.7" stroke-opacity=".6"/>`,p+=`<ellipse cx="${n-i*.26}" cy="${r-i*.32}" rx="${i*.34}" ry="${i*.22}" fill="url(#${t(`spec`)})" opacity="${f}"/>`,o&&(p+=`<circle cx="${n}" cy="${r}" r="${i+1.8}" fill="none" stroke="#3a8a5c" stroke-width="1" opacity=".7"/>`),s&&(p+=`<circle cx="${n}" cy="${r}" r="${i+3.2}" fill="none" stroke="#5cb87e" stroke-width="1.6" opacity=".95"/>`),p;}});}(),_=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},v=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,o=a===void 0?.14:a,s=i.n,c=s===void 0?14:s,l=_(r),u=[],d=0;d<c;d+=1){var f=d/c*Math.PI*2,p=n*(1-o/2+l()*o);u.push([e+Math.cos(f)*p,t+Math.sin(f)*p]);}for(var m=`M${u[0][0].toFixed(1)} ${u[0][1].toFixed(1)}`,h=0;h<c;h+=1){var g=u[(h+1)%c],v=u[(h+2)%c];m+=`Q${g[0].toFixed(1)} ${g[1].toFixed(1)} ${((g[0]+v[0])/2).toFixed(1)} ${((g[1]+v[1])/2).toFixed(1)}`;}return`${m}Z`;},y=function(e,t){return Math.round(e*13+t*7);},b=[],x=function(e){return b.push(e);},x({id:`st-ns-lacquer`,name:`大漆`,group:`材质 · 漆器`,swatch:`#191416`,selfRim:!0,defs:`<radialGradient id="ns-lacquer-black-face" cx="37%" cy="27%" r="76%">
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
      </radialGradient>`,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=i===1?`black`:`red`;return`<g transform="translate(${t} ${n}) scale(${r})">
        <ellipse cy=".17" rx="1.055" ry=".97" fill="url(#ns-lacquer-shadow)"/>
        <circle r=".985" fill="url(#ns-lacquer-${o}-edge)" stroke="${i===1?`#171013`:`#4c1116`}" stroke-width=".03"/>
        <circle cy="-.035" r=".943" fill="url(#ns-lacquer-${o}-face)"/>
        <path d="M-.782-.315C-.692-.575-.427-.753-.114-.809.013-.831.134-.816.228-.773.065-.765-.081-.729-.237-.65-.464-.538-.604-.379-.706-.297-.747-.263-.799-.267-.782-.315Z"
          fill="url(#ns-lacquer-gloss)" opacity="${i===1?.79:.72}"/>
        <path d="M-.724.495C-.529.706-.248.811.046.813.299.817.523.725.712.557.551.744.31.866.046.88-.283.889-.551.761-.724.495Z"
          fill="${i===1?`#c59176`:`#f98b67`}" opacity=".35"/>
        ${a?`<circle r="1.085" fill="none" stroke="#ffba71" stroke-width=".085"/>`:``}
      </g>`;}}),S={gold:`#e0ac46`,goldHi:`#ffd97a`,azurite:`#2c5f8a`,malachite:`#2e7d5a`,tuRed:`#8f3a28`,cinnabar:`#c2492f`,purple:`#7c4258`,clay:`#6b4a30`,blk:`#241009`,wht:`#f4ecda`},C=function(e){return e===1?{body:S.blk,line:S.gold,line2:S.goldHi,edge:`rgba(0,0,0,.55)`}:{body:S.wht,line:S.azurite,line2:S.malachite,edge:`rgba(90,50,20,.35)`};},x({id:`st-dh-lianzhu`,name:`敦煌候选 · 联珠莲瓣`,group:`敦煌 · 候选`,swatch:S.gold,vars:{"--st-black":S.blk,"--st-white":S.wht},stone:function(e){for(var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=Math.round(t*11+n*17+i*307),s=C(i),c=_(o+3),l=`<path d="${v(t,n,r*.98,y(t,n),{wob:.07,n:16})}" fill="${s.body}" stroke="${s.edge}" stroke-width="${(r*.05).toFixed(2)}"/>`,u=``,d=0;d<12;d+=1){var f=d/12*Math.PI*2+.13,p=r*(.072+c()*.026),m=t+Math.cos(f)*r*.79,h=n+Math.sin(f)*r*.79;u+=`M${(m-p).toFixed(1)} ${h.toFixed(1)}a${p.toFixed(2)} ${p.toFixed(2)} 0 1 0 ${(p*2).toFixed(2)} 0a${p.toFixed(2)} ${p.toFixed(2)} 0 1 0 ${(-p*2).toFixed(2)} 0`;}l+=`<path d="${u}" fill="none" stroke="${s.line}" stroke-width="${(r*.045).toFixed(2)}"/>`;for(var g=``,b=(r*.32).toFixed(2),x=0;x<6;x+=1){var w=x/6*Math.PI*2+.21,T=Math.cos(w),E=Math.sin(w),D=t+T*r*.17,O=n+E*r*.17,k=t+T*r*.57,A=n+E*r*.57;g+=`M${D.toFixed(1)} ${O.toFixed(1)}A${b} ${b} 0 0 1 ${k.toFixed(1)} ${A.toFixed(1)}A${b} ${b} 0 0 1 ${D.toFixed(1)} ${O.toFixed(1)}`;}return l+=`<path d="${g}" fill="none" stroke="${s.line}" stroke-width="${(r*.042).toFixed(2)}" opacity=".92"/>`,l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.11).toFixed(2)}" fill="${s.line2}" opacity=".85"/>`,a&&(l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.99).toFixed(2)}" fill="none" stroke="${S.goldHi}" stroke-width="${(r*.14).toFixed(2)}"/>`),l;}}),w=b.map(function(e){return{id:String(e.id).replace(/^st-/,``),name:e.name,group:e.group,swatch:e.swatch,defs:e.defs,vars:e.vars,selfRim:e.selfRim,stone:e.stone,stoneMotions:e.stoneMotions};}),T=[],function(){var e=`mist-glass`,t=function(t){return`${e}-${t}`;};T.push({id:e,name:`雾纱玻璃 · 丝光折面`,swatch:`#e6dbe8`,pageBg:`#f3e9f2`,radius:20,sub:`磨砂玻璃 + 一道会走的丝光`,vars:{"--bd-bg":`#e6d3e4`,"--bd-line":`#6f7484`,"--bd-star":`#5d6273`,"--st-black":`#221d2b`,"--st-white":`#f6eff7`,"--ui-accent":`#8a5570`,"--bd-radius":`20px`},defs:`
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
    `,lineStroke:`#6f7484`,lineW:1.25,lineOpacity:.72,starFill:`#5d6273`,starR:3.1,stone:function(e){var n=e.x,r=e.y,i=e.r,a=e.player,o=e.isLast,s=e.isWin,c=a===1,l=t(c?`kb`:`kw`),u=c?`#191424`:`#ab9bb2`,d=c?.58:.34,f=`<circle cx="${n}" cy="${r}" r="${i}" fill="${c?`#1d1826`:`#7d6e86`}" opacity="${c?.34:.26}" filter="url(#${t(`drop`)})" transform="translate(1.8,2.8)"/>`;return f+=`<circle cx="${n}" cy="${r}" r="${i}" fill="url(#${l})" stroke="${u}" stroke-width=".7" stroke-opacity=".55"/>`,f+=`<ellipse cx="${n-i*.3}" cy="${r-i*.34}" rx="${i*.3}" ry="${i*.19}" fill="url(#${t(`spec`)})" opacity="${d}"/>`,f+=`<path d="M${(n+i*.52).toFixed(2)} ${(r+i*.34).toFixed(2)} A${(i*.62).toFixed(2)} ${(i*.62).toFixed(2)} 0 0 1 ${(n+i*.1).toFixed(2)} ${(r+i*.66).toFixed(2)}" fill="none" stroke="${c?`#9c8fb8`:`#ffffff`}" stroke-width="${(i*.1).toFixed(2)}" stroke-opacity="${c?.38:.6}" stroke-linecap="round"/>`,o&&(f+=`<circle cx="${n}" cy="${r}" r="${i+1.8}" fill="none" stroke="#8a5570" stroke-width="1" opacity=".62"/>`),s&&(f+=`<circle cx="${n}" cy="${r}" r="${i+3.2}" fill="none" stroke="#4e6e76" stroke-width="1.6" opacity=".9"/>`),f;},boardMotions:[{id:`bmo-mist-glass-sheen`,name:`丝光缓行`,desc:`一道冷白丝光从右下斜扫到左上，慢到像光自己在动`,css:function(e){return`
        @keyframes ${e}-glide{ from{ transform:translate(700px,0) } to{ transform:translate(-700px,0) } }
        @keyframes ${e}-breath{ 0%{ opacity:.14 } 50%{ opacity:.3 } 100%{ opacity:.14 } }
        #board .${t(`sheen`)}{ animation: ${e}-glide 26s ease-in-out infinite }
        #board .${t(`glide`)}{ animation: ${e}-breath 26s ease-in-out infinite }
        @media (prefers-reduced-motion:reduce){
          #board .${t(`sheen`)},#board .${t(`glide`)}{ animation:none }
          #board .${t(`glide`)}{ opacity:.18 }
        }
      `;}}]});}(),E=[],function(){var e=function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=e.cfg,s=o.p,c=i===1?`url(#${s}Black)`:`url(#${s}White)`,l=``;if(l+=`<ellipse cx="${t}" cy="${n+r*.26}" rx="${r*1.02}" ry="${r*.84}" fill="${o.shadow}" opacity="${o.shadowOpacity}"/>`,l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="${c}" filter="url(#${s}Wet)"/>`,i===1?(l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${o.blackEdge}" stroke-width="${o.edgeW}" opacity="${o.edgeOpacity}" filter="url(#${s}Wet)"/>`,l+=`<ellipse cx="${t-r*.32}" cy="${n-r*.36}" rx="${r*.3}" ry="${r*.18}" fill="${o.blackGlaze}" opacity="${o.blackGlazeOpacity}" transform="rotate(-34 ${t-r*.32} ${n-r*.36})"/>`,l+=`<ellipse cx="${t+r*.1}" cy="${n+r*.54}" rx="${r*.44}" ry="${r*.15}" fill="${o.bounce}" opacity="${o.bounceOpacity}"/>`):(l+=`<circle cx="${t}" cy="${n}" r="${r}" fill="none" stroke="${o.whiteEdge}" stroke-width="${o.edgeW}" opacity="${o.edgeOpacity}" filter="url(#${s}Wet)"/>`,l+=`<ellipse cx="${t-r*.31}" cy="${n-r*.35}" rx="${r*.27}" ry="${r*.16}" fill="#ffffff" opacity="${o.whiteGlazeOpacity}" transform="rotate(-34 ${t-r*.31} ${n-r*.35})"/>`,l+=`<ellipse cx="${t+r*.14}" cy="${n+r*.48}" rx="${r*.4}" ry="${r*.18}" fill="${o.bounce}" opacity="${o.bounceOpacity}"/>`),o.arc!==!1){var u=r*.78,d=-r*.34;l+=`<path d="M${t-u} ${n+d}Q${t} ${n+d-r*1.02} ${t+u} ${n+d}" fill="none" stroke="${o.arcColor}" stroke-width="${r*.115}" opacity="${o.arcOpacity}" stroke-linecap="round"/>`;}return a&&(l+=`<circle class="${s}Last" cx="${t}" cy="${n}" r="${r+1.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.9"/><circle class="${s}Last2" cx="${t}" cy="${n}" r="${r+3.5}" fill="none" stroke="${o.lastRing}" stroke-width="1.2" opacity=".6"/><circle class="${s}LastCore" cx="${t}" cy="${n}" r="${r*.42}" fill="${o.lastCore}" opacity=".5"/>`),l;},t=`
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
}`,n=function(e){var t=a((arguments.length>1&&arguments[1]!==void 0?arguments[1]:`.26/.7`).split(`/`),2);return`
#board .${e}-Last{transform-box:fill-box;transform-origin:center;animation:${e}-RippleOut 2.6s ease-out infinite}
#board .${e}-Last2{transform-box:fill-box;transform-origin:center;animation:${e}-RippleOut2 2.6s ease-out infinite .65s}
#board .${e}-LastCore{animation:${e}-core 1.8s ease-in-out infinite}
@keyframes ${e}-core{0%,100%{opacity:${t[0]}}50%{opacity:${t[1]}}}
@media (prefers-reduced-motion:reduce){#board .${e}-Last,#board .${e}-Last2,#board .${e}-LastCore{animation:none}}
`;},r=function(e){return`
@keyframes ${e}-RippleOut{
  0%  {transform:scale(.90);opacity:.92}
  55% {transform:scale(1.30);opacity:.34}
  100%{transform:scale(1.52);opacity:0}
}
@keyframes ${e}-RippleOut2{
  0%  {transform:scale(.86);opacity:.70}
  60% {transform:scale(1.44);opacity:.20}
  100%{transform:scale(1.66);opacity:0}
}`;},i=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},o=function(n){var r=n.id,i=function(e){return`${r}-${e}`;},a=Object.assign({p:i(``),shadow:`#02141c`,shadowOpacity:.34,edgeW:.9,edgeOpacity:.7,blackEdge:`rgba(160,215,235,.32)`,blackGlaze:`#e6fbff`,blackGlazeOpacity:.7,whiteEdge:`rgba(110,170,200,.46)`,whiteGlazeOpacity:.95,bounce:`#6fc4dd`,bounceOpacity:.24,arcColor:`#ffffff`,arcOpacity:.5,arc:!0,lastRing:`#cdf3ff`,lastCore:`#eafcff`},n.stone||{}),o=(n.boardMotion||n.stoneMotion?n.css||``:(n.css||``)+t).replace(/%P%/g,i(``)),s={id:r,name:n.name,swatch:n.swatch,pageBg:n.pageBg,vars:n.vars,defs:n.defs||``,boardFill:n.boardFill,lineStroke:n.lineStroke,lineW:n.lineW,lineOpacity:n.lineOpacity,lineFilter:n.lineFilter,starFill:n.starFill,starR:n.starR,starOpacity:n.starOpacity,boardOverlay:n.boardOverlay,frame:n.frame,gridExtra:n.gridExtra,stone:function(t){return e(Object.assign({},t,{cfg:a}));},css:o,boardMotions:n.boardMotion?[f({id:`bmo-${r}`},n.boardMotion)]:[],stoneMotions:n.stoneMotion?[f({id:`smo-${r}-ripple`},n.stoneMotion)]:[]};return E.push(s),s;},s=function(e,t){return`<rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${e})"${t||``}/>`;};o({id:`ripple-calm`,name:`水波 · 浅溪晴光`,swatch:`#3fa9bd`,pageBg:`#dfeeed`,vars:{"--bd-bg":`#cfe9e6`,"--bd-line":`#2c6f7c`,"--bd-star":`#1e5a66`,"--st-black":`#2b4a52`,"--st-white":`#fbfefd`,"--ui-accent":`#2f8fa3`,"--bd-radius":`16px`},defs:`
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
      ${s(`ripple-calm-pool`)}
      ${s(`ripple-calm-pool2`)}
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
`}),o({id:`ripple-spring`,name:`水波 · 雨后天光`,swatch:`#7fb3d8`,pageBg:`#edf5f9`,vars:{"--bd-bg":`#e2eff5`,"--bd-line":`#3a6d90`,"--bd-star":`#2a5674`,"--st-black":`#2f4b5e`,"--st-white":`#ffffff`,"--ui-accent":`#4b8fbf`,"--bd-radius":`18px`},defs:`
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
      ${s(`ripple-spring-light`)}
      ${s(`ripple-spring-cool`)}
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
`}),o({id:`ripple-pool`,name:`水波 · 深潭墨绿`,swatch:`#1f7a6a`,pageBg:`#07100f`,vars:{"--bd-bg":`#0b2422`,"--bd-line":`#7fd0c0`,"--bd-star":`#cdf3e8`,"--st-black":`#123330`,"--st-white":`#e8fbf6`,"--ui-accent":`#1f7a6a`,"--bd-radius":`14px`},defs:`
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
      ${s(`ripple-pool-glowA`)}
      ${s(`ripple-pool-glowB`)}
      ${s(`ripple-pool-deep`)}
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
`}),o({id:`ripple-sea`,name:`水波 · 海面长浪`,swatch:`#1d7fa8`,pageBg:`#0a1a24`,vars:{"--bd-bg":`#12415c`,"--bd-line":`#9fd6ea`,"--bd-star":`#e0f6ff`,"--st-black":`#123a4e`,"--st-white":`#eefbff`,"--ui-accent":`#1d7fa8`,"--bd-radius":`14px`},defs:`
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
      ${s(`ripple-sea-horizon`)}
      <g class="rp-sea-swell">
        <rect x="-220" y="-160" width="1100" height="1000" fill="url(#ripple-sea-swell)"/>
      </g>
      <g class="rp-sea-foam">
        <rect x="-220" y="-160" width="1100" height="1000" fill="url(#ripple-sea-foam)"/>
      </g>
      ${s(`ripple-sea-near`)}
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
`}),o({id:`ripple-rain`,name:`水波 · 雨落水面`,swatch:`#4a7fa8`,pageBg:`#080f16`,vars:{"--bd-bg":`#0f2534`,"--bd-line":`#8ec2dd`,"--bd-star":`#dcf2ff`,"--st-black":`#10303f`,"--st-white":`#e9f7ff`,"--ui-accent":`#3d7ba0`,"--bd-radius":`13px`},defs:`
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
      ${s(`ripple-rain-glow`)}
      ${s(`ripple-rain-deep`)}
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
`}),o({id:`ripple-ice`,name:`水波 · 冰面银灰`,swatch:`#8fb6cc`,pageBg:`#e6eef2`,vars:{"--bd-bg":`#dbe7ee`,"--bd-line":`#42647a`,"--bd-star":`#33566c`,"--st-black":`#33495a`,"--st-white":`#fdfeff`,"--ui-accent":`#5c8aa6`,"--bd-radius":`10px`},defs:`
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
      ${s(`ripple-ice-sheen`)}
      ${s(`ripple-ice-blue`)}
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
`}),o({id:`ripple-onsen`,name:`水波 · 温泉水汽`,swatch:`#4d9a9a`,pageBg:`#0f1d1d`,vars:{"--bd-bg":`#2c4f4f`,"--bd-line":`#bce8e2`,"--bd-star":`#f0fffc`,"--st-black":`#26484a`,"--st-white":`#fbfefd`,"--ui-accent":`#4d9a9a`,"--bd-radius":`16px`},defs:`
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
      ${s(`ripple-onsen-warm`)}
      ${s(`ripple-onsen-deep`)}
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
    `,frame:`<rect x="1" y="1" width="618" height="618" rx="15" fill="none" stroke="#bce8e2" stroke-width="1.2" opacity=".34"/>`,lineStroke:`#cdf0ea`,lineW:1.15,lineOpacity:.56,lineFilter:`ripple-onsen-refract`,starFill:`#f0fffc`,starR:3.2,starOpacity:.86,stone:{shadow:`#0d2324`,shadowOpacity:.42,blackGlaze:`#eafff9`,blackGlazeOpacity:.7,bounce:`#6fc0b4`,arcColor:`#ffffff`,arcOpacity:.5,lastRing:`#dcfff6`,lastCore:`#f0fffc`},css:``,boardMotion:{name:`水汽上升 · 暖光扫过`,desc:`两层水汽与蒸汽缓缓上飘，一团的暖光斜着扫过水面`,css:function(){return`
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
${i(`#board .rp-onsen-haze,#board .rp-onsen-haze2,#board .rp-onsen-steam,#board .rp-onsen-glint`)}
`;}},stoneMotion:{name:`当前手涟漪`,desc:`最后一手外两圈错相位的水纹扩散 + 核心光斑呼吸`,css:function(){return r(`ripple-onsen`)+n(`ripple-onsen`,`.24/.62`);}}}),o({id:`ripple-tide`,name:`水波 · 潮汐月银`,swatch:`#6f8fc4`,pageBg:`#0a0e1a`,vars:{"--bd-bg":`#141d33`,"--bd-line":`#a8bce6`,"--bd-star":`#e6eeff`,"--st-black":`#1a2540`,"--st-white":`#f0f5ff`,"--ui-accent":`#5b7bb4`,"--bd-radius":`14px`},defs:`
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
      ${s(`ripple-tide-moon`)}
      ${s(`ripple-tide-deep`)}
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
`}),o({id:`ripple-shaft`,name:`水波 · 水下光柱`,swatch:`#4a3a8c`,pageBg:`#0b0816`,vars:{"--bd-bg":`#1d1440`,"--bd-line":`#b0a0e8`,"--bd-star":`#e8e0ff`,"--st-black":`#231a44`,"--st-white":`#f2ecff`,"--ui-accent":`#5a48a8`,"--bd-radius":`14px`},defs:`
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
      ${s(`ripple-shaft-top`)}
      ${s(`ripple-shaft-deep`)}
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
`}),o({id:`ripple-mud`,name:`水波 · 琥珀浑水`,swatch:`#b07a34`,pageBg:`#1a1108`,vars:{"--bd-bg":`#523716`,"--bd-line":`#f0d8a8`,"--bd-star":`#fff4dc`,"--st-black":`#4a3218`,"--st-white":`#fff8ec`,"--ui-accent":`#a8742f`,"--bd-radius":`14px`},defs:`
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
      ${s(`ripple-mud-sun`)}
      ${s(`ripple-mud-deep`)}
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
`});}(),D=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,D.push(t);}};},t=15,n=46,r=528/14,i=function(e){return n+e*r;},o=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},s=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.bf,r=n===void 0?`.016`:n,i=t.oct,a=i===void 0?2:i,o=t.seed,s=o===void 0?7:o,c=t.scale;return`<filter id="${e}" x="-30%" y="-30%" width="160%" height="160%">
       <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="${a}" seed="${s}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${c===void 0?1.8:c}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`;},c=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},l=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.08`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.8`:o;return`
    <filter id="${e(`grain`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="2" seed="${a}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},u=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.color,i=r===void 0?`#3a5a8a`:r,a=n.op,o=a===void 0?.5:a;return`
    <pattern id="${e(t)}" width="46" height="46" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="${i}" stroke-width="1.5" opacity="${o}">
        <circle cx="23" cy="23" r="13"/>
        <circle cx="23" cy="23" r="6"/>
        <path d="M10 23q13 -14 26 0q-13 14 -26 0"/>
      </g>
      <circle cx="23" cy="23" r="1.8" fill="${i}" opacity="${o*1.3}"/>
    </pattern>`;},d=function(e,t,n){var r=n.lit,i=n.mid,a=n.dark,o=n.cx,s=o===void 0?`32%`:o,c=n.cy,l=c===void 0?`24%`:c,u=n.r,d=u===void 0?`76%`:u;return`
    <radialGradient id="${e(t)}" cx="${s}" cy="${l}" r="${d}">
      <stop offset="0" stop-color="${r}"/>
      <stop offset=".38" stop-color="${i}"/>
      <stop offset="1" stop-color="${a}"/>
    </radialGradient>`;},f=function(e){var t=e.replace(`#`,``),n=[0,2,4].map(function(e){return parseInt(t.slice(e,e+2),16)/255;}).map(function(e){return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4);});return .2126*n[0]+.7152*n[1]+.0722*n[2];},p=function(e,t,n){for(var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{},i=r.n,o=i===void 0?22:i,s=r.ease,c=s===void 0?1:s,l=function(t){var n=t*(e.length-1),r=Math.min(Math.floor(n),e.length-2),i=n-r,a=e[r],o=e[r+1],s=(a.x+o.x)/2,c=(a.y+o.y)/2;return[a.x+(s-a.x)*2*i+(o.x-s)*i*i,a.y+(c-a.y)*2*i+(o.y-c)*i*i];},u=[],d=[],f=0;f<=o;f+=1){var p=f/o,m=a(l(p),2),h=m[0],g=m[1],_=a(l(Math.min(1,p+.004)),2),v=_[0],y=_[1],b=v-h,x=y-g,S=Math.hypot(b,x)||1;b/=S,x/=S;var C=(t+(n-t)*Math.pow(p,c))/2;u.push([h-x*C,g+b*C]),d.push([h+x*C,g-b*C]);}for(var w=function(e){return e.toFixed(1);},T=`M${w(u[0][0])} ${w(u[0][1])}`,E=1;E<=o;E+=1)T+=`L${w(u[E][0])} ${w(u[E][1])}`;for(var D=o;D>=0;--D)T+=`L${w(d[D][0])} ${w(d[D][1])}`;return`${T}Z`;},m=function(e,r){for(var s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},c=s.stroke,l=c===void 0?`#2a2018`:c,u=s.w0,d=u===void 0?3:u,f=s.w1,m=f===void 0?1.2:f,h=s.jit,g=h===void 0?1.8:h,_=s.op,v=_===void 0?.92:_,y=s.ext,b=y===void 0?3:y,x=``,S=function(){for(var r=a(w[C],2),s=r[0],c=r[1],u=o(s),f=0;f<t;f+=1){var h=i(f),_=function(){return(u()-.5)*g;},y=b*(.4+u()*.9),S=c?[h+_(),n-y]:[n-y,h+_()],T=c?[h+_()*.6,310]:[310,h+_()*.6],E=c?[h+_(),574+y]:[574+y,h+_()],D=p([{x:S[0],y:S[1]},{x:T[0],y:T[1]},{x:E[0],y:E[1]}],d+u()*.8,m+u()*.5);x+=`<path d="${D}" fill="${l}" opacity="${(v-u()*.12).toFixed(2)}"
                filter="url(#${e(`wob`)})"/>`;}},C=0,w=[[r[0],!1],[r[1],!0]];C<w.length;C++)S();return x;},h=function(e,n){for(var r=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).tag,a=r===void 0?function(){return``;}:r,o=``,s=0;s<t;s+=1){var c=i(s).toFixed(1),l=38,u=582;o+=`<path d="M${l} ${c}H${u}" stroke="${e}" stroke-width="${n}" fill="none"${a(s*2)}/>`,o+=`<path d="M${c} ${l}V${u}" stroke="${e}" stroke-width="${n}" fill="none"${a(s*2+1)}/>`;}return o;},g=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,s=a===void 0?.07:a,c=i.n,l=c===void 0?14:c,u=o(r),d=[],f=0;f<l;f+=1){var p=f/l*Math.PI*2,m=n*(1-s/2+u()*s);d.push([e+Math.cos(p)*m,t+Math.sin(p)*m]);}for(var h=`M${d[0][0].toFixed(1)} ${d[0][1].toFixed(1)}`,g=0;g<l;g+=1){var _=d[(g+1)%l],v=d[(g+2)%l];h+=`Q${_[0].toFixed(1)} ${_[1].toFixed(1)} ${((_[0]+v[0])/2).toFixed(1)} ${((_[1]+v[1])/2).toFixed(1)}`;}return`${h}Z`;},_=function(e){var t=e.P;e.lit,e.mid,e.dark;var n=e.ink,r=e.hi,i=r===void 0?`#ffffff`:r,a=e.hiOp,o=a===void 0?.85:a,s=e.ring,c=e.rim,l=e.lx,u=l===void 0?-.34:l,d=e.ly,p=d===void 0?-.38:d,m=e.board,h=e.bodyHex;return function(e){var r=e.x,a=e.y,l=e.r,d=e.player,_=e.isLast,v=Math.round(r*13+a*7+d*211),y=t(d===1?`sb`:`sw`),b=``;if(b+=`<ellipse cx="${r.toFixed(1)}" cy="${(a+l*.14).toFixed(1)}"
            rx="${(l*.98).toFixed(1)}" ry="${(l*.9).toFixed(1)}" fill="#000" opacity=".22"/>`,b+=`<path d="${g(r,a,l,v)}" fill="url(#${y})"
            stroke="${n}" stroke-width="${(l*.11).toFixed(2)}"
            stroke-linejoin="round" filter="url(#${t(`wob2`)})"/>`,m&&h&&Math.abs(f(h)-f(m))*100<22){var x=f(h)>f(m)?`rgba(24,18,12,.72)`:`rgba(255,246,224,.66)`;b+=`<path d="${g(r,a,l+1.1,v)}" fill="none" stroke="${x}"
              stroke-width="${(l*.2).toFixed(2)}" stroke-linejoin="round"
              filter="url(#${t(`wob2`)})"/>`;}return b+=`<ellipse cx="${(r+l*u).toFixed(1)}" cy="${(a+l*p).toFixed(1)}"
            rx="${(l*.26).toFixed(2)}" ry="${(l*.17).toFixed(2)}" fill="${i}" opacity="${o}"
            transform="rotate(-32 ${(r+l*u).toFixed(1)} ${(a+l*p).toFixed(1)})"/>`,b+=`<ellipse cx="${(r+l*.14).toFixed(1)}" cy="${(a+l*.5).toFixed(1)}"
            rx="${(l*.4).toFixed(2)}" ry="${(l*.15).toFixed(2)}" fill="${c}" opacity=".32"/>`,_&&(b+=`<circle cx="${r.toFixed(1)}" cy="${a.toFixed(1)}" r="${(l+4).toFixed(1)}"
              fill="none" stroke="${s}" stroke-width="2.2" opacity=".9"/>`),b;};},v=[[`-01`,`暖黄纸`,{b0:`#f4e6c6`,b1:`#ecd9b2`,b2:`#dcc79c`,page:`#2a2118`,sw:`#c9902f`}],[`-02`,`冷灰纸`,{b0:`#f2f2ee`,b1:`#e6e6e0`,b2:`#d2d2ca`,page:`#22242a`,sw:`#7a8a9a`}],[`-03`,`暖米纸`,{b0:`#fbf3e2`,b1:`#f4e8ce`,b2:`#e6d5b4`,page:`#2c2418`,sw:`#c08a40`}],[`-04`,`樱粉纸`,{b0:`#fdf2f0`,b1:`#f8e2de`,b2:`#eed0ca`,page:`#302428`,sw:`#d07878`}],[`-05`,`青瓷纸`,{b0:`#f0f6f2`,b1:`#e0eae4`,b2:`#c8d8d0`,page:`#1e2a28`,sw:`#5a9a86`}],[`-06`,`夜蓝纸`,{b0:`#26344a`,b1:`#1c283a`,b2:`#121c2a`,page:`#0c1420`,sw:`#6a9ad8`}],[`-07`,`苔绿纸`,{b0:`#2a3424`,b1:`#20281c`,b2:`#161c12`,page:`#141a10`,sw:`#8aa860`}],[`-08`,`铁锈纸`,{b0:`#3a2620`,b1:`#2c1c16`,b2:`#1e120e`,page:`#1a100c`,sw:`#c86838`}],[`-09`,`墨黑纸`,{b0:`#222226`,b1:`#18181c`,b2:`#0e0e12`,page:`#0a0a0e`,sw:`#b0b0c0`}],[`-10`,`雪青纸`,{b0:`#eef0f8`,b1:`#dde2f0`,b2:`#c4cce0`,page:`#242438`,sw:`#7a7ac8`}]],y=function(e){return f(e)<.2;},b=function(e){return y(e)?{blLit:`#5a6478`,blMid:`#1a2030`,blDark:`#080c14`,wDark:`#5a6a80`}:{blLit:`#7a6a58`,blMid:`#3a2e24`,blDark:`#1c1610`,wDark:`#b8a67e`};},x=[`#6a4a2c`,`#4a4a52`,`#6a5030`,`#7a4a4a`,`#3a5a50`,`#8ab0d8`,`#a8c088`,`#c08a60`,`#c8c8d0`,`#5a5a8a`],S=[`#c26a4a`,`#7a8a9a`,`#c08a40`,`#d07878`,`#5a9a86`,`#6a9ad8`,`#8aa860`,`#c86838`,`#b0b0c0`,`#7a7ac8`];v.forEach(function(t,n){var r=a(t,3),i=r[0],o=r[1],c=r[2],u=e(`crayon${i}`),f=u.P,p=u.push,h=y(c.b1),g=b(c.b1),v=x[n],C=S[n],w=m(f,[4203+n,4204+n],{stroke:C,w0:1.6,w1:.7,op:.3}),T=m(f,[4201+n,4202+n],{stroke:v,w0:2,w1:.9,op:.8});p({name:`蜡笔起稿 · ${o}`,swatch:c.sw,pageBg:c.page,vars:{"--bd-bg":c.b0,"--bd-line":v,"--bd-star":v,"--st-black":g.blMid,"--st-white":h?`#e8e4dc`:`#fdfaf0`,"--ui-accent":C,"--bd-radius":`14px`},defs:`
        ${s(f(`wob`),{bf:`.022`,oct:2,seed:41,scale:2.6})}
        ${s(f(`wob2`),{bf:`.045`,oct:2,seed:53,scale:3.6})}
        ${l(f,{slope:h?`.12`:`.10`,seed:13,bf:`.65`})}
        ${d(f,`sb`,{lit:g.blLit,mid:g.blMid,dark:g.blDark})}
        ${d(f,`sw`,{lit:`#ffffff`,mid:h?`#e8e4dc`:`#fdfaf0`,dark:g.wDark})}
        <linearGradient id="${f(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c.b0}"/><stop offset="1" stop-color="${c.b2}"/>
        </linearGradient>
      `,boardFill:`url(#${f(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${f(`base`)})"/>
        <rect width="620" height="620" filter="url(#${f(`grain`)})" opacity="${h?`.5`:`.62`}"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:v,starR:3.4,gridExtra:`<g transform="translate(${(3+n*.5).toFixed(1)},${(-2.5+n*.4).toFixed(1)})">${w}</g>${T}`,stone:_({P:f,lit:g.blLit,mid:g.blMid,dark:g.blDark,ink:g.blDark,rim:g.wDark,ring:C,hi:h?`#f0f4ff`:`#fff6e0`,hiOp:.75,board:c.b1,bodyHex:h?`#e8e4dc`:`#fdfaf0`}),css:``});}),[[`-01`,`晴空`,{b0:`#fbfdff`,b1:`#eef5fa`,b2:`#dce8f2`,page:`#242c34`,wA:`#a8c8e0`,wB:`#c8d8e0`,sw:`#6a9ac0`,inkLight:`#3a5a72`,inkDark:`#a8c8e0`}],[`-02`,`薄云`,{b0:`#fdfdfb`,b1:`#f4f4f0`,b2:`#e4e4de`,page:`#2c2e30`,wA:`#c8c8c0`,wB:`#d8d8d0`,sw:`#8a9aa0`,inkLight:`#5a5a54`,inkDark:`#c0c0b8`}],[`-03`,`黄昏`,{b0:`#fdf4e8`,b1:`#f8e4d0`,b2:`#ecccb0`,page:`#3a2a20`,wA:`#e8b088`,wB:`#f0c8a0`,sw:`#d09050`,inkLight:`#7a4a28`,inkDark:`#e0b080`}],[`-04`,`雨灰`,{b0:`#f2f4f6`,b1:`#e2e6ea`,b2:`#ccd2d8`,page:`#262a2e`,wA:`#9aa8b4`,wB:`#b8c2cc`,sw:`#6a7a88`,inkLight:`#3a4a58`,inkDark:`#9aa8b8`}],[`-05`,`月夜`,{b0:`#2a3448`,b1:`#202838`,b2:`#161c28`,page:`#0e1218`,wA:`#6a88b8`,wB:`#4a6088`,sw:`#8aa8d8`,inkLight:`#2a3448`,inkDark:`#b8cce8`}],[`-06`,`晨雾`,{b0:`#f6f8f4`,b1:`#e8ece4`,b2:`#d4dcd0`,page:`#2a3028`,wA:`#a8bca8`,wB:`#c8d4c0`,sw:`#7a9a7a`,inkLight:`#3e5a3e`,inkDark:`#a8c0a8`}],[`-07`,`暮紫`,{b0:`#f4f0f8`,b1:`#e4dcee`,b2:`#cec2e0`,page:`#2c2438`,wA:`#b098d0`,wB:`#c8b8e0`,sw:`#9a7ac0`,inkLight:`#4e3a6a`,inkDark:`#c0a8e0`}],[`-08`,`沙尘`,{b0:`#f8f2e4`,b1:`#ece0c8`,b2:`#dcccb0`,page:`#302818`,wA:`#c8ac78`,wB:`#dcc8a0`,sw:`#b09050`,inkLight:`#6a5028`,inkDark:`#d8c090`}],[`-09`,`深夜`,{b0:`#1c2230`,b1:`#141a26`,b2:`#0c1018`,page:`#06080c`,wA:`#3a4a68`,wB:`#26344a`,sw:`#5a78a8`,inkLight:`#1c2230`,inkDark:`#8aa0c8`}],[`-10`,`极地`,{b0:`#f4fbff`,b1:`#e4f2fa`,b2:`#c8e0ee`,page:`#20303a`,wA:`#88c0d8`,wB:`#a8d0e0`,sw:`#5aa0c0`,inkLight:`#2a5a72`,inkDark:`#9ad0e8`}]].forEach(function(t,n){var r=a(t,3),i=r[0],o=r[1],c=r[2],u=e(`ghibli${i}`),f=u.P,p=u.push,h=y(c.b1),g=b(c.b1),v=h?c.inkDark:c.inkLight;p({name:`云上白描 · ${o}`,swatch:c.sw,pageBg:c.page,vars:{"--bd-bg":c.b0,"--bd-line":v,"--bd-star":v,"--st-black":g.blMid,"--st-white":h?`#e4eaf2`:`#fcfdff`,"--ui-accent":c.sw,"--bd-radius":`10px`},defs:`
        ${s(f(`wob`),{bf:`.024`,oct:2,seed:171,scale:1.5})}
        ${s(f(`wob2`),{bf:`.04`,oct:2,seed:181,scale:1.8})}
        ${l(f,{slope:`.05`,seed:37,bf:`.9`})}
        ${d(f,`sb`,{lit:g.blLit,mid:g.blMid,dark:g.blDark})}
        ${d(f,`sw`,{lit:`#ffffff`,mid:h?`#e4eaf2`:`#fcfdff`,dark:g.wDark})}
        <linearGradient id="${f(`base`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${c.b0}"/><stop offset=".55" stop-color="${c.b1}"/>
          <stop offset="1" stop-color="${c.b2}"/>
        </linearGradient>
        <radialGradient id="${f(`washA`)}" cx="30%" cy="34%" r="52%">
          <stop offset="0" stop-color="${c.wA}" stop-opacity="${h?`.3`:`.38`}"/>
          <stop offset="1" stop-color="${c.wA}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${f(`washB`)}" cx="72%" cy="68%" r="48%">
          <stop offset="0" stop-color="${c.wB}" stop-opacity="${h?`.24`:`.3`}"/>
          <stop offset="1" stop-color="${c.wB}" stop-opacity="0"/>
        </radialGradient>
      `,boardFill:`url(#${f(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${f(`base`)})"/>
        <rect width="620" height="620" fill="url(#${f(`washA`)})"/>
        <rect width="620" height="620" fill="url(#${f(`washB`)})"/>
        <rect width="620" height="620" filter="url(#${f(`grain`)})" opacity=".3"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:v,starR:2.6,gridExtra:m(f,[4901+n,4902+n],{stroke:v,w0:1.4,w1:.7,op:.8}),stone:_({P:f,lit:g.blLit,mid:g.blMid,dark:g.blDark,ink:g.blDark,rim:g.wDark,ring:c.sw,hi:`#ffffff`,hiOp:.8,board:c.b1,bodyHex:h?`#e4eaf2`:`#fcfdff`}),css:``});}),[[`-01`,`凯尔蓝`,{b0:`#f4ecd8`,b1:`#e4d8bc`,b2:`#d0c0a0`,knot:`#3a5a8a`,accent:`#b8562e`,sw:`#3a5a8a`,page:`#22282e`}],[`-02`,`苔绿`,{b0:`#eef0e0`,b1:`#dce0c8`,b2:`#c4c8a8`,knot:`#3a6a40`,accent:`#c07830`,sw:`#3a6a40`,page:`#1e2a1e`}],[`-03`,`绯红`,{b0:`#f8ece4`,b1:`#ecd4c8`,b2:`#d8b8a8`,knot:`#9a3228`,accent:`#2e6a5a`,sw:`#9a3228`,page:`#2e1e1a`}],[`-04`,`葡萄紫`,{b0:`#f0eaf4`,b1:`#ded2e8`,b2:`#c4b4d4`,knot:`#5a3a7a`,accent:`#c09030`,sw:`#5a3a7a`,page:`#281e32`}],[`-05`,`赭金`,{b0:`#f6eedc`,b1:`#e8d8b8`,b2:`#d0bc94`,knot:`#8a6420`,accent:`#3a6a8a`,sw:`#8a6420`,page:`#2e2618`}],[`-06`,`墨青`,{b0:`#1e2a30`,b1:`#162026`,b2:`#0e161a`,knot:`#6aa0b0`,accent:`#d09040`,sw:`#6aa0b0`,page:`#0a1014`}],[`-07`,`深绛`,{b0:`#301e22`,b1:`#24161a`,b2:`#180e12`,knot:`#c07a80`,accent:`#c0a050`,sw:`#c07a80`,page:`#140a0e`}],[`-08`,`深林`,{b0:`#1c2820`,b1:`#141e18`,b2:`#0c1410`,knot:`#7aaa78`,accent:`#c8a050`,sw:`#7aaa78`,page:`#0a100c`}],[`-09`,`夜蓝`,{b0:`#1c2438`,b1:`#141a2a`,b2:`#0c1018`,knot:`#88a8e0`,accent:`#e0a850`,sw:`#88a8e0`,page:`#080c14`}],[`-10`,`灰陶`,{b0:`#e8e4dc`,b1:`#d4cfc4`,b2:`#bcb6a8`,knot:`#5a5248`,accent:`#a05038`,sw:`#5a5248`,page:`#242220`}]].forEach(function(t,n){var r=a(t,3),i=r[0],o=r[1],c=r[2],f=e(`kells${i}`),p=f.P,h=f.push,g=y(c.b1),v=g?`#c8d0dc`:`#2e3a46`,b=y(c.b1)?{blLit:`#5a6878`,blMid:`#1a2230`,blDark:`#080c14`,wDark:`#5a6878`}:{blLit:`#4a5a72`,blMid:`#243040`,blDark:`#121a24`,wDark:`#d8ccb0`};h({name:`墨彩凯尔 · ${o}`,swatch:c.sw,pageBg:c.page,vars:{"--bd-bg":c.b0,"--bd-line":v,"--bd-star":c.accent,"--st-black":b.blMid,"--st-white":g?`#e4e8f0`:`#fbf6e8`,"--ui-accent":c.knot,"--bd-radius":`12px`},defs:`
        ${s(p(`wob`),{bf:`.013`,oct:2,seed:111,scale:1.4})}
        ${s(p(`wob2`),{bf:`.03`,oct:2,seed:121,scale:2.2})}
        ${l(p,{slope:`.08`,seed:23})}
        ${u(p,`knot`,{color:c.knot,op:g?.42:.5})}
        ${d(p,`sb`,{lit:b.blLit,mid:b.blMid,dark:b.blDark})}
        ${d(p,`sw`,{lit:`#ffffff`,mid:g?`#e4e8f0`:`#fbf6e8`,dark:b.wDark})}
        <linearGradient id="${p(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${c.b0}"/><stop offset="1" stop-color="${c.b2}"/>
        </linearGradient>
      `,boardFill:`url(#${p(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${p(`base`)})"/>
        <rect width="620" height="620" filter="url(#${p(`grain`)})" opacity=".5"/>
        <g opacity="${g?`.4`:`.55`}">
          <rect x="6" y="6" width="120" height="120" fill="url(#${p(`knot`)})"/>
          <rect x="494" y="6" width="120" height="120" fill="url(#${p(`knot`)})"/>
          <rect x="6" y="494" width="120" height="120" fill="url(#${p(`knot`)})"/>
          <rect x="494" y="494" width="120" height="120" fill="url(#${p(`knot`)})"/>
        </g>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:c.accent,starR:4.4,gridExtra:m(p,[4601+n,4602+n],{stroke:v,w0:2.4,w1:1.1,op:.9}),stone:_({P:p,lit:b.blLit,mid:b.blMid,dark:b.blDark,ink:b.blDark,rim:b.wDark,ring:c.accent,hi:g?`#c8d8ff`:`#e8f0ff`,hiOp:.75,board:c.b1,bodyHex:g?`#e4e8f0`:`#fbf6e8`}),css:``});}),[[`-01`,`血红`,{b0:`#141414`,b1:`#0d0d0d`,line:`#f0ece2`,accent:`#c8321e`,page:`#0a0a0a`}],[`-02`,`血橙`,{b0:`#1a1008`,b1:`#0e0806`,line:`#f0e8d8`,accent:`#e06028`,page:`#0e0806`}],[`-03`,`冰原`,{b0:`#182028`,b1:`#0e141a`,line:`#e8f0f8`,accent:`#40a8d8`,page:`#0e141a`}],[`-04`,`苔骨`,{b0:`#1c2018`,b1:`#10140c`,line:`#e4e8d4`,accent:`#8ab040`,page:`#10140c`}],[`-05`,`靛夜`,{b0:`#141830`,b1:`#0a0c1e`,line:`#e0e4f8`,accent:`#e0b020`,page:`#0a0c1e`}],[`-06`,`赭石`,{b0:`#38241a`,b1:`#241610`,line:`#f0dcc0`,accent:`#f0a020`,page:`#241610`}],[`-07`,`灰烬`,{b0:`#282828`,b1:`#181818`,line:`#e8e8e8`,accent:`#d84828`,page:`#181818`}],[`-08`,`翡翠`,{b0:`#0e2420`,b1:`#061412`,line:`#e0f4ee`,accent:`#28c090`,page:`#061412`}],[`-09`,`骨白`,{b0:`#e8e4d8`,b1:`#d4cfc0`,line:`#181818`,accent:`#b83020`,page:`#2a2820`}],[`-10`,`沙岩`,{b0:`#e0d0b8`,b1:`#c8b498`,line:`#2a1c10`,accent:`#c05018`,page:`#2c2014`}]].forEach(function(t,n){var r=a(t,3),i=r[0],o=r[1],c=r[2],u=e(`primal${i}`),d=u.P,f=u.push,p=y(c.b1);f({name:`怒潮黑白 · ${o}`,swatch:c.accent,pageBg:c.page,vars:{"--bd-bg":c.b0,"--bd-line":c.line,"--bd-star":c.accent,"--st-black":p?`#f0ece2`:`#000000`,"--st-white":`#f4f0e6`,"--ui-accent":c.accent,"--bd-radius":`6px`},defs:`
        ${s(d(`wob`),{bf:`.012`,oct:2,seed:191+n,scale:1.2})}
        ${s(d(`wob2`),{bf:`.03`,oct:2,seed:201+n,scale:2})}
        ${l(d,{slope:`.10`,seed:41,bf:`.85`})}
        <linearGradient id="${d(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="${c.b0}"/><stop offset="1" stop-color="${c.b1}"/>
        </linearGradient>
        <radialGradient id="${d(`vig`)}" cx="50%" cy="50%" r="68%">
          <stop offset=".5" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity="${p?`.6`:`.34`}"/>
        </radialGradient>
      `,boardFill:`url(#${d(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${d(`base`)})"/>
        <rect width="620" height="620" filter="url(#${d(`grain`)})" opacity=".58"/>
        <path d="M0 620L120 470l40 60 70-90 30 80 60-70 40 170Z" fill="${c.accent}" opacity=".62"
              filter="url(#${d(`wob`)})"/>
        <rect width="620" height="620" fill="url(#${d(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:c.accent,starR:5.6,gridExtra:h(c.line,3.4),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=i===1?`#000000`:`#f4f0e6`,s=Math.round(t*13+n*7+i*211),l=`<path d="${g(t,n,r,s,{wob:.06})}" fill="${o}"
                  stroke="#000000" stroke-width="${(r*.28).toFixed(2)}" stroke-linejoin="round"
                  filter="url(#${d(`wob2`)})"/>`;return i===1&&p&&(l+=`<path d="${g(t,n,r,s,{wob:.06})}" fill="none"
                  stroke="${c.line}" stroke-width="${(r*.1).toFixed(2)}" opacity=".62"
                  filter="url(#${d(`wob2`)})"/>`),a&&(l+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+5).toFixed(1)}"
                  fill="none" stroke="${c.accent}" stroke-width="3.6"/>`),l;},css:``});}),[[`-01`,`砖红`,{b0:`#e8e4d8`,b1:`#ddd7c8`,line:`#20242a`,accent:`#d8452e`,black:`#1a1e24`,white:`#faf8f2`,page:`#20242a`}],[`-02`,`石墨`,{b0:`#dcdcda`,b1:`#c8c8c6`,line:`#181a1e`,accent:`#e04a30`,black:`#14161a`,white:`#fafafa`,page:`#1a1c20`}],[`-03`,`钴蓝`,{b0:`#dce8f4`,b1:`#c4d6e8`,line:`#14304e`,accent:`#e8a020`,black:`#102538`,white:`#f8fcff`,page:`#16283a`}],[`-04`,`森绿`,{b0:`#e2ecdc`,b1:`#c8dcc0`,line:`#1c3a22`,accent:`#d84a20`,black:`#16301c`,white:`#f6fbf2`,page:`#182c1e`}],[`-05`,`芥末`,{b0:`#f0e8c8`,b1:`#ded2a4`,line:`#3a3210`,accent:`#a03060`,black:`#2c260c`,white:`#fdfaec`,page:`#2a2410`}],[`-06`,`紫罗兰`,{b0:`#e8e0f0`,b1:`#d0c4e0`,line:`#2c1a48`,accent:`#f0c020`,black:`#221438`,white:`#faf6ff`,page:`#241838`}],[`-07`,`藏青`,{b0:`#1c2440`,b1:`#141a30`,line:`#e8ecf8`,accent:`#f0a830`,black:`#080c18`,white:`#f0f4ff`,page:`#080c18`}],[`-08`,`纯黑`,{b0:`#181818`,b1:`#0e0e0e`,line:`#f0f0f0`,accent:`#e03020`,black:`#000000`,white:`#f8f8f8`,page:`#000000`}],[`-09`,`奶白`,{b0:`#faf7f0`,b1:`#eee9dc`,line:`#2a2620`,accent:`#c04828`,black:`#22201c`,white:`#ffffff`,page:`#2a2620`}],[`-10`,`青灰`,{b0:`#e4ecec`,b1:`#ccd8d8`,line:`#1e3434`,accent:`#c06030`,black:`#16282a`,white:`#f4fafa`,page:`#182c2e`}]].forEach(function(t,n){var r=a(t,3),i=r[0],o=r[1],u=r[2],d=e(`hard${i}`),f=d.P,p=d.push;p({name:`逐帧硬线 · ${o}`,swatch:u.accent,pageBg:u.page,vars:{"--bd-bg":u.b0,"--bd-line":u.line,"--bd-star":u.accent,"--st-black":u.black,"--st-white":u.white,"--ui-accent":u.accent,"--bd-radius":`4px`},defs:`
        ${s(f(`wob`),{bf:`.01`,oct:1,seed:101,scale:.8})}
        ${l(f,{slope:`.06`,seed:19,bf:`.95`})}
        <linearGradient id="${f(`base`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${u.b0}"/><stop offset="1" stop-color="${u.b1}"/>
        </linearGradient>
      `,boardFill:`url(#${f(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${f(`base`)})"/>
        <rect width="620" height="620" filter="url(#${f(`grain`)})" opacity=".4"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:u.accent,starR:5.2,gridExtra:h(u.line,2.6,i===`-08`?{tag:function(e){return` class="${f(`line`)}" style="--i:${e}"`;}}:{}),stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,a=e.isLast,o=i===1?u.black:u.white,s=`<path d="${g(t,n,r,Math.round(t*13+n*7+i*211),{wob:.05})}" fill="${o}"
                  stroke="${u.line}" stroke-width="${(r*.16).toFixed(2)}" stroke-linejoin="miter"/>`;return a&&(s+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r+4.5).toFixed(1)}"
                  fill="none" stroke="${u.accent}" stroke-width="3.4"/>`),s;},css:``,boardMotions:i===`-08`?[{id:`bmo-hard-08`,name:`硬线扫描`,desc:`一道亮带沿 30 条硬线缓缓走过，纯黑盘面上唯一的动`,css:function(e){return`
          /* 横竖共用一个序号（第 i 行与第 i 列挨着），所以同一相位上是一横一竖
             一起亮 —— 看到的是一枚"+" 的交点沿对角线从左上爬到右下，比"整片线
             一起闪"更像逐帧动画里的那道扫描。30 条各差 -.5s，爬完一遍正好 15s
             = 一个周期，接得上不过头。周期再短就不是"扫描"而是"闪屏"了。
             只动 stroke-opacity：hardGrid 画的是纯描边线、身上没有滤镜，
             stroke-width 一个像素都没动（红线 2）。 */
          @keyframes ${e}-sweep{ 0%,100%{stroke-opacity:.7} 50%{stroke-opacity:1} }
          #board .${f(`line`)}{
            animation: ${e}-sweep 15s ease-in-out infinite;
            animation-delay: calc(var(--i) * -.5s);
          }
          ${c(`#board .${f(`line`)}`)}
        `;}}]:[]});});}(),O=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},push:function(t){t.id=e,O.push(t);}};},t=15,n=46,r=528/14,i=function(e){return n+e*r;},o=r/19,s={tuRed:`#8f3a28`,tuRedHi:`#a8492f`,cinnabar:`#c2492f`,azurite:`#2c5f8a`,azuriteHi:`#3d7ba8`,malachite:`#2e7d5a`,malachiteHi:`#4f9d69`,chalk:`#ece4d2`,chalkDim:`#d8ceb8`,ochre:`#8a5a38`,gold:`#e0ac46`,goldHi:`#ffd97a`,ink:`#1f1a14`,umber:`#2b2118`,purple:`#7c4258`,clay:`#6b4a30`},c=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},l=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.bf,r=n===void 0?`.018`:n,i=t.oct,a=i===void 0?2:i,o=t.seed,s=o===void 0?7:o,c=t.scale,l=c===void 0?2.2:c,u=t.m,d=u===void 0?30:u;return`<filter id="${e}" x="-${d}%" y="-${d}%" width="${100+d*2}%" height="${100+d*2}%">
       <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="${a}" seed="${s}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${l}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`;},u=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},d=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.2`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.7`:o;return`
    <filter id="${e(`wall`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="3" seed="${a}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},f=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?s.clay:n,i=t.op,a=i===void 0?.55:i;return`
    <pattern id="${e(`clay`)}" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="${r}"/>
      <circle cx="2.4" cy="3.1" r="1.1" fill="#000" opacity="${a*.5}"/>
      <circle cx="6.6" cy="6.4" r="1.3" fill="#fff" opacity="${a*.18}"/>
      <circle cx="7.2" cy="1.8" r=".8" fill="#000" opacity="${a*.4}"/>
    </pattern>`;},p=function(e){for(var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=r.stroke,l=r.seed,u=l===void 0?20260928:l,d=r.jit,f=d===void 0?1.4:d,p=r.bow,m=p===void 0?2.6:p,h=r.w,g=h===void 0?o:h,_=r.wJit,v=_===void 0?.5:_,y=r.op,b=y===void 0?.9:y,x=r.taper,S=x!==void 0&&x,C=r.broken,w=C===void 0?0:C,T=r.filter,E=T===void 0?`wob`:T,D=``,O=function(){for(var e=a(A[k],2),r=e[0],o=e[1],l=c(r),u=0;u<t;u+=1){var d=i(u),p=function(){return(l()-.5)*f;},h=o?d+p():n,_=o?n:d+p(),y=o?d+p():574,x=o?574:d+p(),C=(h+y)/2,T=(_+x)/2,E=Math.hypot(y-h,x-_)||1,O=-(x-_)/E,j=(y-h)/E,M=(l()-.5)*m*2,N=g+(l()-.5)*v;if(S){for(var P=6,F=``,I=0;I<P;I+=1){var L=I/P,R=(I+1)/P,z=h+(y-h)*L,B=_+(x-_)*L,V=h+(y-h)*R,H=_+(x-_)*R,U=Math.sin(Math.PI*(L+R)/2),W=(z+V)/2+O*M*U,G=(B+H)/2+j*M*U;F+=`<path d="M${z.toFixed(1)} ${B.toFixed(1)}Q${W.toFixed(1)} ${G.toFixed(1)} ${V.toFixed(1)} ${H.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${(N*(.72+U*.62)).toFixed(2)}" stroke-linecap="round" opacity="${b}"/>`;}D+=F;continue;}var ee=C+O*M,K=T+j*M;if(w>0&&l()<w){for(var te=2+Math.floor(l()*2),q=0,J=1;J<=te;J+=1){var Y=J===te?1:q+(.5+l()*.45)/te;if(Y-q>.12){var ne=h+(y-h)*q,X=_+(x-_)*q,re=h+(y-h)*Y,ie=_+(x-_)*Y,Z=(q+Y)/2;D+=`<path d="M${ne.toFixed(1)} ${X.toFixed(1)}Q${(C+O*M*Math.sin(Math.PI*Z)).toFixed(1)} ${(T+j*M*Math.sin(Math.PI*Z)).toFixed(1)} ${re.toFixed(1)} ${ie.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${N.toFixed(2)}" stroke-linecap="round" opacity="${(b*.94).toFixed(2)}"/>`;}q=Y+.05;}continue;}D+=`<path d="M${h.toFixed(1)} ${_.toFixed(1)}Q${ee.toFixed(1)} ${K.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${N.toFixed(2)}" stroke-linecap="round" opacity="${b}"/>`;}},k=0,A=[[u,!1],[u+137,!0]];k<A.length;k++)O();return E?`<g filter="url(#${e(E)})">${D}</g>`:D;},m=function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.stroke,r=n===void 0?s.gold:n,i=t.layers,a=i===void 0?4:i,o=t.gap,c=o===void 0?7:o,l=t.op,u=l===void 0?.8:l,d=t.w,f=d===void 0?2.2:d,p=t.inset,m=p===void 0?5:p,h=``,g=0;g<a;g+=1){var _=m+g*c;h+=`<rect x="${_}" y="${_}" width="${620-_*2}" height="${620-_*2}" rx="${Math.max(2,10-g*2)}"
              fill="none" stroke="${r}" stroke-width="${(f*(1-g*.12)).toFixed(2)}"
              opacity="${(u*(1-g*.13)).toFixed(2)}" filter="url(#${e(`wob`)})"/>`;}return h;},h=function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?s.gold:n,i=t.op,a=i===void 0?.72:i,o=t.step,c=o===void 0?26:o,l=``,u=12,d=u+c/2;d<608;d+=c)l+=`<circle cx="${d.toFixed(1)}" cy="${u}" r="3.4" fill="none" stroke="${r}" stroke-width="1.5" opacity="${a}"/>`,l+=`<circle cx="${d.toFixed(1)}" cy="${608 .toFixed(1)}" r="3.4" fill="none" stroke="${r}" stroke-width="1.5" opacity="${a}"/>`,l+=`<circle cx="${u}" cy="${d.toFixed(1)}" r="3.4" fill="none" stroke="${r}" stroke-width="1.5" opacity="${a}"/>`,l+=`<circle cx="${608 .toFixed(1)}" cy="${d.toFixed(1)}" r="3.4" fill="none" stroke="${r}" stroke-width="1.5" opacity="${a}"/>`;return`<g filter="url(#${e(`wob`)})">${l}</g>`;},g=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.seed,r=n===void 0?1:n,i=t.amp,o=i===void 0?2.4:i,s=t.steps,l=s===void 0?8:s,u=c(r),d=5,f=Array.from({length:6},function(){return u()*2-1;}),p=function(e){var t=e*d,n=Math.min(4,Math.floor(t)),r=t-n,i=(1-Math.cos(r*Math.PI))/2;return f[n]*(1-i)+f[n+1]*i;},m=[];e.forEach(function(t,n){for(var r=a(t,8),i=r[0],s=r[1],c=r[2],u=r[3],d=r[4],f=r[5],h=r[6],g=r[7],_=n===0?0:1;_<=l;_+=1){var v=_/l,y=1-v,b=Math.pow(y,3)*i+3*y*y*v*c+3*y*v*v*d+Math.pow(v,3)*h,x=Math.pow(y,3)*s+3*y*y*v*u+3*y*v*v*f+Math.pow(v,3)*g,S=3*y*y*(c-i)+6*y*v*(d-c)+3*v*v*(h-d),C=3*y*y*(u-s)+6*y*v*(f-u)+3*v*v*(g-f),w=Math.hypot(S,C)||1,T=p((n+v)/e.length)*o;m.push([b-C/w*T,x+S/w*T]);}});for(var h=`M${m[0][0].toFixed(1)} ${m[0][1].toFixed(1)}`,g=1;g<m.length-1;g+=1)h+=`Q${m[g][0].toFixed(1)} ${m[g][1].toFixed(1)} ${((m[g][0]+m[g+1][0])/2).toFixed(1)} ${((m[g][1]+m[g+1][1])/2).toFixed(1)}`;var _=m[m.length-1];return`${h}L${_[0].toFixed(1)} ${_[1].toFixed(1)}`;},_=function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.cx,r=n===void 0?310:n,i=t.cy,a=i===void 0?310:i,o=t.r,c=o===void 0?96:o,l=t.color,u=l===void 0?s.gold:l,d=t.op,f=d===void 0?.5:d,p=t.petals,m=p===void 0?8:p,h=t.wob,g=h===void 0?`wob`:h,_=`<circle cx="${r}" cy="${a}" r="${(c*.2).toFixed(1)}" fill="none" stroke="${u}" stroke-width="2" opacity="${f}"/>`,v=0;v<m;v+=1){var y=v/m*Math.PI*2,b=r+Math.cos(y)*c*.62,x=a+Math.sin(y)*c*.62;_+=`<ellipse cx="${b.toFixed(1)}" cy="${x.toFixed(1)}" rx="${(c*.26).toFixed(1)}" ry="${(c*.13).toFixed(1)}"
              fill="none" stroke="${u}" stroke-width="1.8" opacity="${f}"
              transform="rotate(${(y*180/Math.PI).toFixed(0)} ${b.toFixed(1)} ${x.toFixed(1)})"/>`;}return _+=`<circle cx="${r}" cy="${a}" r="${c.toFixed(1)}" fill="none" stroke="${u}" stroke-width="1.4" opacity="${f*.8}"/>`,`<g class="${e(`rosette`)}"><g filter="url(#${e(g)})">${_}</g></g>`;},v=[[[18,150,120,96,210,178,300,120],[300,120,390,62,470,40,604,118]],[[16,178,126,128,214,206,306,148],[306,148,398,90,478,70,606,146]],[[18,470,118,528,224,452,320,508],[320,508,416,564,486,586,604,502]],[[20,496,124,552,226,478,322,532],[322,532,418,586,488,606,602,528]]],y=[7,3.2,6.4,3],b=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.color,r=n===void 0?s.chalk:n,i=t.op,a=i===void 0?.3:i,o=t.seed,c=o===void 0?4701:o,l=v.map(function(e,t){return g(e,{seed:c+t*137});});return`
    <g class="${e(`ribbon`)}" fill="none" stroke="${r}" stroke-linecap="round" opacity="${a}">
      ${l.map(function(t,n){return`<path class="${e(`ribbon-p`)}" style="--i:${n}" d="${t}" stroke-width="${y[n]}"/>`;}).join(``)}
    </g>`;},x=function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.seed,r=n===void 0?991:n,i=t.n,a=i===void 0?9:i,o=t.color,s=o===void 0?`clay`:o,l=t.op,u=l===void 0?.85:l,d=c(r),f=``,p=0;p<a;p+=1){var m=d()<.5?30+d()*120:470+d()*120,h=40+d()*540,g=6+d()*17;f+=`<path d="${S(m,h,g,Math.round(m*7+h*3),{wob:.34,n:9})}"
              fill="url(#${e(s)})" opacity="${(u*(.6+d()*.4)).toFixed(2)}"
              stroke="#00000030" stroke-width=".8"/>`;}return`<g filter="url(#${e(`wob`)})">${f}</g>`;},S=function(e,t,n,r){for(var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.wob,o=a===void 0?.14:a,s=i.n,l=s===void 0?14:s,u=c(r),d=[],f=0;f<l;f+=1){var p=f/l*Math.PI*2,m=n*(1-o/2+u()*o);d.push([e+Math.cos(p)*m,t+Math.sin(p)*m]);}for(var h=`M${d[0][0].toFixed(1)} ${d[0][1].toFixed(1)}`,g=0;g<l;g+=1){var _=d[(g+1)%l],v=d[(g+2)%l];h+=`Q${_[0].toFixed(1)} ${_[1].toFixed(1)} ${((_[0]+v[0])/2).toFixed(1)} ${((_[1]+v[1])/2).toFixed(1)}`;}return`${h}Z`;},C=function(e){var t=String(e).replace(`#`,``),n=[0,2,4].map(function(e){return parseInt(t.slice(e,e+2),16)/255;}).map(function(e){return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4);});return .2126*n[0]+.7152*n[1]+.0722*n[2];},w=function(e,t){return(e?C(e):t)<.4?`rgba(246,238,218,.95)`:`rgba(28,15,6,.9)`;},T=function(e){var t=e.P,n=e.body,r=e.bodyAlt,i=e.glow,a=e.glowAlt,o=e.ring,s=e.board,c=e.boardLum;return function(e){var l=e.x,u=e.y,d=e.r,f=e.player,p=e.isLast,m=Math.round(l*13+u*7+f*211),h=f===1?n:r,g=f===1?i:a,_=w(s,c),v=``;return v+=`<path d="${S(l,u,d,m,{wob:.15,n:12})}" fill="${h}"
                stroke="${f===1?`rgba(0,0,0,.5)`:`rgba(0,0,0,.25)`}"
                stroke-width="${(d*.1).toFixed(2)}" stroke-linejoin="round"
                filter="url(#${t(`wob2`)})"/>`,v+=`<path d="${S(l,u,d*.93,m,{wob:.15,n:12})}" fill="none"
              stroke="${_}" stroke-width="${(d*.26).toFixed(2)}" filter="url(#${t(`wob2`)})"/>`,v+=`<path d="M${(l-d*.68).toFixed(1)} ${(u+d*.12).toFixed(1)}
                 A${d.toFixed(1)} ${d.toFixed(1)} 0 0 1 ${(l+d*.1).toFixed(1)} ${(u-d*.66).toFixed(1)}"
              fill="none" stroke="${g}" stroke-width="${(d*.14).toFixed(2)}"
              stroke-linecap="round" opacity=".6" filter="url(#${t(`wob2`)})"/>`,p&&(v+=`<path d="${S(l,u,d+4.5,m+5,{wob:.1})}" fill="none"
                stroke="${o}" stroke-width="2.6" filter="url(#${t(`wob2`)})"/>`),v;};},E=function(e,t){var n=t.color,r=t.r,o=r===void 0?4.2:r,s=t.seed,l=c(s===void 0?313:s);return[[3,3],[3,11],[11,3],[11,11],[7,7]].map(function(t){var r=a(t,2),s=r[0],c=r[1],u=i(c)+(l()-.5)*1.6,d=i(s)+(l()-.5)*1.6;return`<path d="${S(u,d,o*(.9+l()*.2),Math.round(u*5+d),{wob:.18,n:9})}"
              fill="${n}" filter="url(#${e(`wob2`)})"/>`;}).join(``);},D=e(`dh-tured`),k=D.P,A=D.push;A({group:`敦煌土红地`,name:`敦煌 · 土红地`,swatch:s.tuRed,pageBg:`#1a0e0a`,vars:{"--bd-bg":s.tuRed,"--bd-line":s.chalk,"--bd-star":s.chalk,"--st-black":`#241009`,"--st-white":s.chalk,"--ui-accent":s.gold,"--bd-radius":`8px`},defs:`
        ${l(k(`wob`),{bf:`.016`,oct:2,seed:21,scale:2.4})}
        ${l(k(`wob2`),{bf:`.034`,oct:2,seed:33,scale:4.6})}
        ${d(k,{slope:`.22`,seed:7,bf:`.66`})}
        ${f(k)}
        <linearGradient id="${k(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#9c4229"/><stop offset=".55" stop-color="${s.tuRed}"/>
          <stop offset="1" stop-color="#6f2c1d"/>
        </linearGradient>
        <radialGradient id="${k(`lit`)}" cx="42%" cy="34%" r="62%">
          <stop offset="0" stop-color="${s.tuRedHi}" stop-opacity=".5"/>
          <stop offset="1" stop-color="#4a1c12" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${k(`vig`)}" cx="50%" cy="48%" r="76%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#2a0f08" stop-opacity=".66"/>
        </radialGradient>
      `,boardFill:`url(#${k(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${k(`base`)})"/>
        <rect width="620" height="620" fill="url(#${k(`lit`)})"/>
        ${x(k,{seed:771,n:8})}
        <rect width="620" height="620" filter="url(#${k(`wall`)})" opacity=".62"/>
        <rect width="620" height="620" fill="url(#${k(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(k,{stroke:s.chalk,seed:20260928,op:.88,taper:!1})+`<g>${E(k,{color:s.chalk})}</g>`,frame:m(k,{stroke:s.gold,layers:4,op:.8})+`<rect x="34" y="34" width="552" height="552" fill="none" stroke="${s.chalk}" stroke-width="1.2" opacity=".34" filter="url(#${k(`wob`)})"/>`,starFill:s.chalk,starR:0,stone:T({P:k,body:`#241009`,bodyAlt:s.chalk,line:`#0f0603`,lineAlt:`#5a2a1a`,glow:`#8a5a3a`,glowAlt:`#c2b49a`,ring:s.goldHi,boardLum:.13}),css:``});var j=e(`dh-azurite`),M=j.P,N=j.push;N({group:`敦煌土红地`,name:`敦煌 · 石青地`,swatch:s.azurite,pageBg:`#08111c`,vars:{"--bd-bg":s.azurite,"--bd-line":s.gold,"--bd-star":s.goldHi,"--st-black":`#0a1826`,"--st-white":`#f2ead6`,"--ui-accent":s.gold,"--bd-radius":`8px`},defs:`
        ${l(M(`wob`),{bf:`.014`,oct:2,seed:41,scale:2.2})}
        ${l(M(`wob2`),{bf:`.03`,oct:2,seed:53,scale:4.2})}
        ${d(M,{slope:`.18`,seed:11,bf:`.72`})}
        ${f(M,{color:`#1a2f45`})}
        <linearGradient id="${M(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#3a729f"/><stop offset=".5" stop-color="${s.azurite}"/>
          <stop offset="1" stop-color="#1a3d5c"/>
        </linearGradient>
        <radialGradient id="${M(`vig`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#060f1a" stop-opacity=".62"/>
        </radialGradient>
      `,boardFill:`url(#${M(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${M(`base`)})"/>
        ${x(M,{seed:883,n:7})}
        <rect width="620" height="620" filter="url(#${M(`wall`)})" opacity=".54"/>
        <rect width="620" height="620" fill="url(#${M(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(M,{stroke:s.gold,seed:40506,op:.9,w:o*1.15,wJit:.3,jit:1})+`<g>${E(M,{color:s.goldHi,seed:707})}</g>`,frame:m(M,{stroke:s.goldHi,layers:3,gap:8,op:.72})+h(M,{color:s.gold,op:.6}),starFill:s.goldHi,starR:0,stone:T({P:M,body:`#0a1826`,bodyAlt:`#f2ead6`,line:`#040a12`,lineAlt:`#8a7a52`,glow:`#4a7ba8`,glowAlt:`#c8bfa4`,ring:s.goldHi,boardLum:.12}),css:``});var P=e(`dh-feitian`),F=P.P,I=P.push;I({group:`敦煌土红地`,name:`敦煌 · 飞天飘带`,swatch:s.cinnabar,pageBg:`#1c0f0c`,vars:{"--bd-bg":`#9a4630`,"--bd-line":s.chalk,"--bd-star":s.goldHi,"--st-black":`#2a1208`,"--st-white":`#f4ecda`,"--ui-accent":s.gold,"--bd-radius":`10px`},defs:`
        ${l(F(`wob`),{bf:`.018`,oct:3,seed:61,scale:3})}
        ${l(F(`wobR`),{bf:`.018`,oct:2,seed:61,scale:3,m:6})}
        ${l(F(`wob2`),{bf:`.036`,oct:2,seed:73,scale:5})}
        ${d(F,{slope:`.2`,seed:13,bf:`.68`})}
        ${f(F,{color:`#5e2a18`})}
        <linearGradient id="${F(`base`)}" x1="0" y1="0" x2="1" y2=".8">
          <stop offset="0" stop-color="#a8543a"/><stop offset=".5" stop-color="#94402a"/>
          <stop offset="1" stop-color="#6e2a1a"/>
        </linearGradient>
        <radialGradient id="${F(`vig`)}" cx="50%" cy="50%" r="74%">
          <stop offset=".46" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#2c1008" stop-opacity=".58"/>
        </radialGradient>
      `,boardFill:`url(#${F(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${F(`base`)})"/>
        ${b(F,{color:s.chalk,op:.26})}
        ${x(F,{seed:991,n:6})}
        <rect width="620" height="620" filter="url(#${F(`wall`)})" opacity=".58"/>
        <rect width="620" height="620" fill="url(#${F(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:_(F,{color:s.gold,op:.46,r:104,wob:`wobR`})+p(F,{stroke:s.chalk,seed:70809,op:.86,taper:!0,jit:1.6,bow:3.4})+`<g>${E(F,{color:s.goldHi,seed:808})}</g>`,frame:`<rect x="8" y="8" width="604" height="604" rx="10" fill="none" stroke="${s.gold}" stroke-width="3" opacity=".7" filter="url(#${F(`wob`)})"/><rect x="17" y="17" width="586" height="586" rx="6" fill="none" stroke="${s.chalk}" stroke-width="1.1" opacity=".32" filter="url(#${F(`wob`)})"/>`,starFill:s.goldHi,starR:0,stone:T({P:F,body:`#2a1208`,bodyAlt:`#f4ecda`,line:`#120702`,lineAlt:`#6a3a22`,glow:`#9a6a44`,glowAlt:`#cfc4a8`,ring:s.goldHi,boardLum:.14}),css:``,boardMotions:[{id:`bmo-dh-feitian`,name:`飘带起伏 · 团花缓转`,desc:`四条飘带各自错相位随风起伏，团花极缓自转`,css:function(e){return`
          /* 四条飘带各自起伏，--i 给相位差。同步平移会一眼看出是"整块板在动"。
             ⚠ 动画挂在**没有滤镜**的 path 上（飘带的手抖已烘进几何，见 ribbons()）。 */
          @keyframes ${e}-sway{
            0%,100% { transform: translate(0,0)        rotate(0deg) }
            40%     { transform: translate(-4px,-5px)  rotate(-.45deg) }
            75%     { transform: translate(3px,3px)    rotate(.3deg) }
          }
          #board .${F(`ribbon-p`)}{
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
          #board .${F(`rosette`)}{
            transform-box: fill-box; transform-origin: center;
            animation: ${e}-spin 120s linear infinite, ${e}-breath 18s ease-in-out infinite;
          }
          ${u(`#board .${F(`ribbon-p`)},#board .${F(`rosette`)}`)}
        `;}}]});var L=e(`dh-zaojing`),R=L.P,z=L.push;z({group:`敦煌土红地`,name:`敦煌 · 藻井叠框`,swatch:s.chalkDim,pageBg:`#241a12`,vars:{"--bd-bg":`#e8dcc4`,"--bd-line":s.tuRed,"--bd-star":s.azurite,"--st-black":`#3a2010`,"--st-white":`#fbf6ea`,"--ui-accent":s.cinnabar,"--bd-radius":`6px`},defs:`
        ${l(R(`wob`),{bf:`.015`,oct:2,seed:81,scale:2})}
        ${l(R(`wob2`),{bf:`.032`,oct:2,seed:93,scale:4})}
        ${d(R,{slope:`.14`,seed:17,bf:`.78`})}
        <linearGradient id="${R(`base`)}" x1="0" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#f2e8d4"/><stop offset="1" stop-color="#ddd0b4"/>
        </linearGradient>
      `,boardFill:`url(#${R(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${R(`base`)})"/>
        <rect width="620" height="620" filter="url(#${R(`wall`)})" opacity=".5"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(R,{stroke:s.tuRed,seed:11213,op:.8,w:o*.95})+_(R,{color:s.azurite,op:.3,r:132,petals:12})+`<g>${E(R,{color:s.cinnabar,seed:909})}</g>`,frame:m(R,{stroke:s.tuRed,layers:8,gap:4.2,op:.82,w:2.6,inset:5})+m(R,{stroke:s.gold,layers:3,gap:4.2,op:.5,inset:42}),starFill:s.cinnabar,starR:0,stone:T({P:R,body:`#3a2010`,bodyAlt:`#fbf6ea`,line:`#1c0e04`,lineAlt:`#8a6a44`,glow:`#8a6248`,glowAlt:`#e8e0cc`,ring:s.cinnabar,boardLum:.74}),css:``});var B=e(`dh-peel`),V=B.P,H=B.push;H({group:`敦煌土红地`,name:`敦煌 · 虫洞剥落`,swatch:s.ochre,pageBg:`#181208`,vars:{"--bd-bg":`#7a5236`,"--bd-line":`#e4d8bc`,"--bd-star":`#e4d8bc`,"--st-black":`#241608`,"--st-white":`#efe4c8`,"--ui-accent":`#b06a34`,"--bd-radius":`4px`},defs:`
        ${l(V(`wob`),{bf:`.02`,oct:3,seed:101,scale:3.4})}
        ${l(V(`wob2`),{bf:`.04`,oct:2,seed:113,scale:5.4})}
        ${d(V,{slope:`.26`,seed:19,bf:`.6`})}
        ${f(V,{color:`#3f2c18`,op:.7})}
        <linearGradient id="${V(`base`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#8a5f3c"/><stop offset=".55" stop-color="#6f4a2c"/>
          <stop offset="1" stop-color="#4e3320"/>
        </linearGradient>
        <radialGradient id="${V(`vig`)}" cx="46%" cy="44%" r="72%">
          <stop offset=".4" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#1c1008" stop-opacity=".68"/>
        </radialGradient>
      `,boardFill:`url(#${V(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${V(`base`)})"/>
        ${x(V,{seed:1201,n:16})}
        <rect width="620" height="620" filter="url(#${V(`wall`)})" opacity=".72"/>
        <rect width="620" height="620" fill="url(#${V(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(V,{stroke:`#e4d8bc`,seed:13141,op:.82,broken:.55,jit:1.8,bow:3,w:o*1.05})+`<g>${E(V,{color:`#e4d8bc`,seed:1515})}</g>`,frame:`
        <path d="M10 10h236M10 10v214" fill="none" stroke="#c9a870" stroke-width="4" opacity=".6" stroke-linecap="round" filter="url(#${V(`wob`)})"/>
        <path d="M610 610H398M610 610V402" fill="none" stroke="#c9a870" stroke-width="4" opacity=".52" stroke-linecap="round" filter="url(#${V(`wob`)})"/>
      `,starFill:`#e4d8bc`,starR:0,stone:T({P:V,body:`#241608`,bodyAlt:`#efe4c8`,line:`#100a04`,lineAlt:`#6a4a28`,glow:`#8a6a44`,glowAlt:`#d4c8ac`,ring:`#e0ac46`,boardLum:.11}),css:``});var U=e(`dh-malachite`),W=U.P,G=U.push;G({group:`敦煌土红地`,name:`敦煌 · 石绿浅绛`,swatch:s.malachite,pageBg:`#0c1814`,vars:{"--bd-bg":s.malachite,"--bd-line":`#f0ead4`,"--bd-star":s.goldHi,"--st-black":`#0e2018`,"--st-white":`#f4f0dc`,"--ui-accent":s.gold,"--bd-radius":`10px`},defs:`
        ${l(W(`wob`),{bf:`.017`,oct:2,seed:121,scale:2.6})}
        ${l(W(`wob2`),{bf:`.033`,oct:2,seed:133,scale:4.4})}
        ${d(W,{slope:`.19`,seed:23,bf:`.7`})}
        ${f(W,{color:`#1d3a2c`})}
        <linearGradient id="${W(`base`)}" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#3f9070"/><stop offset=".5" stop-color="${s.malachite}"/>
          <stop offset="1" stop-color="#1c5540"/>
        </linearGradient>
        <radialGradient id="${W(`vig`)}" cx="50%" cy="46%" r="74%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#08201a" stop-opacity=".6"/>
        </radialGradient>
      `,boardFill:`url(#${W(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${W(`base`)})"/>
        ${x(W,{seed:1403,n:6})}
        <rect width="620" height="620" filter="url(#${W(`wall`)})" opacity=".56"/>
        <rect width="620" height="620" fill="url(#${W(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(W,{stroke:`#f0ead4`,seed:16171,op:.85,taper:!0,jit:1.5,bow:2.8})+function(e,t){for(var n=c(2468),r=``,i=0;i<7;i+=1){var a=40+i*90+(n()-.5)*20;r+=`<path d="M${a.toFixed(1)} 30c14 16 6 34-8 40 16 4 26-8 26-24"
                fill="none" stroke="${e}" stroke-width="2.6" opacity="${t}" stroke-linecap="round"/>`,r+=`<path d="M${(a+12).toFixed(1)} 590c-14-16-6-34 8-40-16-4-26 8-26 24"
                fill="none" stroke="${e}" stroke-width="2.6" opacity="${t}" stroke-linecap="round"/>`;}return`<g filter="url(#${W(`wob`)})">${r}</g>`;}(s.gold,.5)+`<g>${E(W,{color:s.goldHi,seed:1717})}</g>`,frame:h(W,{color:s.gold,op:.66,step:24})+`<rect x="20" y="20" width="580" height="580" rx="8" fill="none" stroke="${s.chalk}" stroke-width="1.2" opacity=".3" filter="url(#${W(`wob`)})"/>`,starFill:s.goldHi,starR:0,stone:T({P:W,body:`#0e2018`,bodyAlt:`#f4f0dc`,line:`#04100a`,lineAlt:`#3a6a52`,glow:`#4a8a6c`,glowAlt:`#c8c0a4`,ring:s.goldHi,boardLum:.19}),css:``});var ee=e(`dh-sutra`),K=ee.P,te=ee.push;te({group:`敦煌土红地`,name:`敦煌 · 经变白地`,swatch:`#e6dcc2`,pageBg:`#2a2418`,vars:{"--bd-bg":`#eae1cb`,"--bd-line":`#7a4028`,"--bd-star":s.cinnabar,"--st-black":`#33200f`,"--st-white":`#fdfaf0`,"--ui-accent":s.cinnabar,"--bd-radius":`6px`},defs:`
        ${l(K(`wob`),{bf:`.013`,oct:2,seed:141,scale:2})}
        ${l(K(`wob2`),{bf:`.028`,oct:2,seed:153,scale:3.6})}
        ${d(K,{slope:`.12`,seed:29,bf:`.8`})}
        <linearGradient id="${K(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="#f4ecd8"/><stop offset="1" stop-color="#e0d4b8"/>
        </linearGradient>
      `,boardFill:`url(#${K(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${K(`base`)})"/>
        <rect width="620" height="620" filter="url(#${K(`wall`)})" opacity=".46"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(K,{stroke:`#7a4028`,seed:18192,op:.74,w:o*.9,jit:1.2})+_(K,{color:s.cinnabar,op:.22,r:88,petals:6})+`<g>${E(K,{color:s.azurite,r:3.8,seed:1919})}</g>`,frame:`<rect x="12" y="12" width="596" height="596" rx="6" fill="none" stroke="#7a4028" stroke-width="2.4" opacity=".62" filter="url(#${K(`wob`)})"/><rect x="19" y="19" width="582" height="582" rx="4" fill="none" stroke="#7a4028" stroke-width=".9" opacity=".3" filter="url(#${K(`wob`)})"/>`,starFill:s.azurite,starR:0,stone:T({P:K,body:`#33200f`,bodyAlt:`#fdfaf0`,line:`#180d04`,lineAlt:`#8a5a38`,glow:`#7a5a3c`,glowAlt:`#d8ccb0`,ring:s.cinnabar,boardLum:.71}),css:``});var q=e(`dh-wei`),J=q.P,Y=q.push;Y({group:`敦煌土红地`,name:`敦煌 · 北魏浓重`,swatch:s.umber,pageBg:`#0a0806`,vars:{"--bd-bg":`#2b2118`,"--bd-line":`#a8703c`,"--bd-star":`#e8dcc0`,"--st-black":`#100c08`,"--st-white":`#e8dcc0`,"--ui-accent":`#a8703c`,"--bd-radius":`4px`},defs:`
        ${l(J(`wob`),{bf:`.019`,oct:3,seed:161,scale:3.2})}
        ${l(J(`wob2`),{bf:`.037`,oct:2,seed:173,scale:5.2})}
        ${d(J,{slope:`.24`,seed:31,bf:`.62`})}
        ${f(J,{color:`#1a1410`,op:.8})}
        <linearGradient id="${J(`base`)}" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#3a2c1e"/><stop offset=".5" stop-color="${s.umber}"/>
          <stop offset="1" stop-color="#181008"/>
        </linearGradient>
        <radialGradient id="${J(`vig`)}" cx="50%" cy="44%" r="70%">
          <stop offset=".36" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".74"/>
        </radialGradient>
      `,boardFill:`url(#${J(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${J(`base`)})"/>
        ${x(J,{seed:2021,n:10})}
        <rect width="620" height="620" filter="url(#${J(`wall`)})" opacity=".7"/>
        <rect width="620" height="620" fill="url(#${J(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(J,{stroke:`#a8703c`,seed:22232,op:.9,w:o*1.2,jit:1.6,bow:2.8})+`<g>${E(J,{color:`#e8dcc0`,r:4.6,seed:2323})}</g>`,frame:`<rect x="9" y="9" width="602" height="602" rx="4" fill="none" stroke="#6a4a28" stroke-width="5" opacity=".72" filter="url(#${J(`wob`)})"/>`,starFill:`#e8dcc0`,starR:0,stone:T({P:J,body:`#100c08`,bodyAlt:`#e8dcc0`,line:`#000000`,lineAlt:`#4a3420`,glow:`#6a4a2c`,glowAlt:`#c0b494`,ring:`#d99a4a`,boardLum:.055}),css:``});var ne=e(`dh-purple`),X=ne.P,re=ne.push;re({group:`敦煌土红地`,name:`敦煌 · 绛紫氧化`,swatch:s.purple,pageBg:`#140a10`,vars:{"--bd-bg":s.purple,"--bd-line":`#efe4d0`,"--bd-star":s.goldHi,"--st-black":`#20101c`,"--st-white":`#f2e8d8`,"--ui-accent":s.gold,"--bd-radius":`12px`},defs:`
        ${l(X(`wob`),{bf:`.016`,oct:2,seed:181,scale:2.6})}
        ${l(X(`wob2`),{bf:`.031`,oct:2,seed:193,scale:4.4})}
        ${d(X,{slope:`.2`,seed:37,bf:`.68`})}
        ${f(X,{color:`#3a1e2c`})}
        <linearGradient id="${X(`base`)}" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stop-color="#8e5068"/><stop offset=".5" stop-color="${s.purple}"/>
          <stop offset="1" stop-color="#52283a"/>
        </linearGradient>
        <radialGradient id="${X(`vig`)}" cx="50%" cy="48%" r="72%">
          <stop offset=".44" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#1a0a14" stop-opacity=".62"/>
        </radialGradient>
      `,boardFill:`url(#${X(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${X(`base`)})"/>
        ${x(X,{seed:2425,n:8})}
        <rect width="620" height="620" filter="url(#${X(`wall`)})" opacity=".58"/>
        <rect width="620" height="620" fill="url(#${X(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(X,{stroke:`#efe4d0`,seed:26272,op:.84,taper:!0,jit:1.4,bow:2.6})+_(X,{color:s.gold,op:.34,r:112,petals:10})+`<g>${E(X,{color:s.goldHi,seed:2727})}</g>`,frame:h(X,{color:s.chalk,op:.5,step:30})+m(X,{stroke:s.gold,layers:2,gap:9,op:.55}),starFill:s.goldHi,starR:0,stone:T({P:X,body:`#20101c`,bodyAlt:`#f2e8d8`,line:`#0c0408`,lineAlt:`#5a3048`,glow:`#8a5a78`,glowAlt:`#c8bc9e`,ring:s.goldHi,boardLum:.1}),css:``});var ie=e(`dh-gold`),Z=ie.P,ae=ie.push;ae({group:`敦煌土红地`,name:`敦煌 · 泥金联珠`,swatch:s.gold,pageBg:`#14100a`,vars:{"--bd-bg":`#3d2f18`,"--bd-line":s.goldHi,"--bd-star":s.goldHi,"--st-black":`#191207`,"--st-white":`#f6eac4`,"--ui-accent":s.goldHi,"--bd-radius":`6px`},defs:`
        ${l(Z(`wob`),{bf:`.01`,oct:1,seed:201,scale:1.2})}
        ${l(Z(`wob2`),{bf:`.026`,oct:2,seed:213,scale:3.2})}
        ${d(Z,{slope:`.16`,seed:41,bf:`.74`})}
        <linearGradient id="${Z(`base`)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#54401f"/><stop offset=".5" stop-color="#3d2f18"/>
          <stop offset="1" stop-color="#241a0c"/>
        </linearGradient>
        <radialGradient id="${Z(`sheen`)}" cx="34%" cy="26%" r="64%">
          <stop offset="0" stop-color="${s.goldHi}" stop-opacity=".26"/>
          <stop offset="1" stop-color="${s.gold}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${Z(`vig`)}" cx="50%" cy="46%" r="72%">
          <stop offset=".42" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#100a04" stop-opacity=".7"/>
        </radialGradient>
      `,boardFill:`url(#${Z(`base`)})`,boardOverlay:`
        <rect width="620" height="620" fill="url(#${Z(`base`)})"/>
        <rect width="620" height="620" fill="url(#${Z(`sheen`)})"/>
        <rect width="620" height="620" filter="url(#${Z(`wall`)})" opacity=".5"/>
        <rect width="620" height="620" fill="url(#${Z(`vig`)})"/>
      `,lineStroke:`none`,lineW:0,lineOpacity:0,gridExtra:p(Z,{stroke:s.goldHi,seed:28293,op:.88,w:o*1.1,jit:.7,bow:1.1,wJit:.25})+_(Z,{color:s.gold,op:.4,r:92,petals:8})+`<g>${E(Z,{color:s.goldHi,seed:2929})}</g>`,frame:h(Z,{color:s.goldHi,op:.8,step:22})+m(Z,{stroke:s.gold,layers:3,gap:6,op:.7,w:2.6}),starFill:s.goldHi,starR:0,stone:T({P:Z,body:`#191207`,bodyAlt:`#f6eac4`,line:`#060402`,lineAlt:`#7a5a24`,glow:`#8a6a34`,glowAlt:`#d8c894`,ring:`#fff0b0`,boardLum:.06}),css:``});}(),k=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,k.push(t);}};},t=46,n=574,r=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;};(function(){var i=`soul-inkflame`,a=`${i}-pulse`,o=`${i}-mist`,s=e(i),c=s.P,l=s.push;l({name:`棋魂 · 黑白水墨`,sub:`墨青石盘 + 湿雾流动 + 魂火双子`,group:`随画风`,swatch:`#4a5157`,pageBg:`#0b0e11`,radius:14,vars:{"--bd-bg":`#444a50`,"--bd-line":`#a4acb3`,"--bd-line2":`#6f7880`,"--bd-star":`#cdd6dd`,"--bd-frame":`#848d95`,"--st-black":`#0a0d0e`,"--st-white":`#f7fafc`,"--ui-accent":`#9aa7b0`,"--ui-bg":`#12161a`,"--ui-ink":`#e9eef2`,"--ui-muted":`#9aa7b0`,"--ui-line":`#2f3941`,"--bd-radius":`14px`},defs:`
        <!-- 盘面：墨青石（四档渐变）。比上一版亮半档、冷半档 —— 参考图里
             盘就是"比背景亮三四档的中性灰"，压暗它等于把主体埋进墨里。 -->
        <linearGradient id="${c(`board`)}" x1="0" y1="0" x2=".72" y2="1">
          <stop offset="0" stop-color="#5b6167"/><stop offset=".38" stop-color="#4d535a"/>
          <stop offset=".74" stop-color="#41474d"/><stop offset="1" stop-color="#383e44"/>
        </linearGradient>
        <!-- 中央气眼：**多档渐隐**（上一版只有两档，边缘有一圈看得见的界，
             就是"不通透"的来源之一）。 -->
        <radialGradient id="${c(`spot`)}" cx="50%" cy="44%" r="66%">
          <stop offset="0" stop-color="#8d99a3" stop-opacity=".30"/>
          <stop offset=".42" stop-color="#6f7981" stop-opacity=".16"/>
          <stop offset=".72" stop-color="#545b62" stop-opacity=".06"/>
          <stop offset="1" stop-color="#2b2f34" stop-opacity="0"/>
        </radialGradient>
        <!-- 湿雾：飘在盘面上那一层的填充。极淡（中心 .18），只在掠过时看得见。 -->
        <radialGradient id="${c(`mist`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#e8eff5" stop-opacity=".18"/>
          <stop offset=".48" stop-color="#dbe4ec" stop-opacity=".095"/>
          <stop offset="1" stop-color="#cfd9e2" stop-opacity="0"/>
        </radialGradient>
        <!-- 顶部透光：光从上面来才有体积感 —— 只压在盘的上缘 130px 内。 -->
        <linearGradient id="${c(`rim`)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cdd6de" stop-opacity=".14"/>
          <stop offset=".55" stop-color="#b9c3cc" stop-opacity=".05"/>
          <stop offset="1" stop-color="#aab4bd" stop-opacity="0"/>
        </linearGradient>
        <!-- 湿墨晕：两团极淡的墨，让石头不是一块均匀的塑料板 -->
        <radialGradient id="${c(`wash`)}" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#0d1114" stop-opacity=".22"/>
          <stop offset=".55" stop-color="#0d1114" stop-opacity=".10"/>
          <stop offset="1" stop-color="#0d1114" stop-opacity="0"/>
        </radialGradient>
        <!-- 盘面石纹：横向长弧，像石头上的水痕。压得极淡。 -->
        <pattern id="${c(`grain`)}" width="180" height="150" patternUnits="userSpaceOnUse">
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
        <radialGradient id="${c(`vign`)}" cx="50%" cy="46%" r="78%">
          <stop offset=".56" stop-color="#101418" stop-opacity="0"/>
          <stop offset=".82" stop-color="#0e1216" stop-opacity=".10"/>
          <stop offset="1" stop-color="#0a0d10" stop-opacity=".26"/>
        </radialGradient>
        <!-- 黑子：近黑（在灰盘上边界清楚）。留一点冷灰的高光，
             否则整枚子是一块死黑、没有"子是圆的"的体积感。 -->
        <radialGradient id="${c(`ink`)}" cx="34%" cy="28%" r="82%">
          <stop offset="0" stop-color="#3d464d"/><stop offset=".3" stop-color="#1a2025"/>
          <stop offset=".72" stop-color="#0b0e11"/><stop offset="1" stop-color="#06080a"/>
        </radialGradient>
        <!-- 黑子里的**内火**：实心 + 硬边。
             ⚠ 别改回"淡到边缘透明度归零"的写法 —— 那样边界糊掉，
             肉眼读到的就是"内火和外轮廓连在一起"（用户原话「没有一段隔离的距离」）。
             所有 stop 都不带 stop-opacity，最后一档也必须是不透明的。
             ⚠ 这一版把中心从纯白压到 #f2f7fb：手数（#f2f6f9 + 墨色描边）
             正好压在它上面，纯白底会把手数的描边吃掉一圈。 -->
        <radialGradient id="${c(`inkCore`)}" cx="44%" cy="30%" r="74%">
          <stop offset="0" stop-color="#f2f7fb"/><stop offset=".52" stop-color="#e6edf3"/>
          <stop offset="1" stop-color="#bcc7d1"/>
        </radialGradient>
        <!-- 白子：素白 + 一圈外发光（参考图里白子明显"亮出来"，比黑子抢眼）。 -->
        <radialGradient id="${c(`core`)}" cx="34%" cy="28%" r="84%">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".46" stop-color="#f8fbfd"/>
          <stop offset=".84" stop-color="#e6ecf0"/><stop offset="1" stop-color="#c9d3da"/>
        </radialGradient>
        <!-- 白子的外发光（画在子底下的一圈柔光）。
             ⚠ 用户 10-12「周围的光不用太多了」：实测焰边上的有效不透明度
             顶 .25 / 侧 .21，白子在灰盘上像在"发光"而不是"亮"。
             收成 .40/.17 并把椭圆从 0.87r×1.18r 收到 0.82r×1.10r 之后，
             焰边只剩 .10/.14 —— 约减一半，仍留一圈能看出的边光。 -->
        <radialGradient id="${c(`coreGlow`)}" cx="50%" cy="50%" r="50%">
          <stop offset=".62" stop-color="#eef4f8" stop-opacity=".4"/>
          <stop offset=".82" stop-color="#dfe8ee" stop-opacity=".17"/>
          <stop offset="1" stop-color="#c9d3da" stop-opacity="0"/>
        </radialGradient>
        <!-- 白子里的**内火**：同一朵焰的墨面（"黑白子是同一朵魂火的正负片"的另一半）。
             ⚠ 中心从 #454f58 提到 #5c6772：手数是 #232b32 的深墨字，
             压在近黑的内火上两个方向都读不出，提亮到中墨后靠白色描边分家。 -->
        <radialGradient id="${c(`coreInk`)}" cx="44%" cy="32%" r="74%">
          <stop offset="0" stop-color="#5c6772"/><stop offset=".52" stop-color="#28313a"/>
          <stop offset="1" stop-color="#0b1014"/>
        </radialGradient>
        <!-- 当前手的光环：浓墨（浅盘上用暗环） -->
        <linearGradient id="${c(`halo`)}" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#39424a"/><stop offset=".5" stop-color="#0a0d0e"/>
          <stop offset="1" stop-color="#5c6871"/>
        </linearGradient>
      `,boardFill:`url(#${c(`board`)})`,boardOverlay:`
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${c(`spot`)})"/>
        <g class="${o}">
          <ellipse cx="168" cy="206" rx="238" ry="104" fill="url(#${c(`mist`)})"/>
          <ellipse cx="470" cy="352" rx="196" ry="86" fill="url(#${c(`mist`)})" opacity=".8"/>
          <ellipse cx="286" cy="524" rx="262" ry="98" fill="url(#${c(`mist`)})" opacity=".62"/>
        </g>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${c(`grain`)})"/>
        <ellipse cx="118" cy="132" rx="228" ry="168" fill="url(#${c(`wash`)})" opacity=".5"/>
        <ellipse cx="524" cy="486" rx="252" ry="196" fill="url(#${c(`wash`)})" opacity=".42"/>
        <rect x="0" y="0" width="620" height="130" rx="14" fill="url(#${c(`rim`)})"/>
        <rect x="0" y="0" width="620" height="620" rx="14" fill="url(#${c(`vign`)})"/>
        <rect x="3.5" y="3.5" width="613" height="613" rx="13" fill="none" stroke="#b6c0c9" stroke-width="1.2" opacity=".13"/>`,lineStroke:`#a4acb3`,lineW:1.05,lineOpacity:.56,starFill:`#cdd6dd`,starR:3.1,starOpacity:.78,gridExtra:`<path d="M${t} ${t}H${n}M${t} ${n}H${n}M${t} ${t}V${n}M${n} ${t}V${n}" fill="none" stroke="#8f979e" stroke-width="1.6" opacity=".44"/><path d="M310 ${t}V${n}M${t} 310H${n}" fill="none" stroke="#c9d2d9" stroke-width="1.7" opacity=".30"/>`,stone:function(e){var t=e.x,n=e.y,r=e.r,i=e.player,o=e.isLast,s=e.isWin,l=i===1,u=r*2*.98/20.9,d=`translate(16.3 ${18.05.toFixed(3)}) scale(0.5 0.5) translate(-16.3 -20)`,f=function(e){return`translate(${t.toFixed(2)} ${n.toFixed(2)}) scale(${u.toFixed(5)}) translate(${(-16.3).toFixed(2)} ${(-13.05).toFixed(2)})${e?` ${e}`:``}`;},p=(.6/u).toFixed(3),m=function(e,t,n){return`<path d="M16.4 2.6c.5 3.2 2.3 5.4 4.2 7.2 1.9 1.8 3.1 3.9 3.1 6.3a7.4 7.4 0 0 1-14.8 0c0-1.6.6-3 1.5-4.2.7 1.5 2.1 2.3 3.4 2.2.5 0 .8-.4.7-.9-.6-3.4-1.1-5.8.5-7.9.2 2.1 1 3.7 2.3 4.9-.4-2.6-.6-5.1-.9-7.6Z" fill="${e}"${t?` stroke="${t}" stroke-width="${p}"`:``} transform="${f(n)}"/>`;},h=``;return l?(h+=m(`url(#${c(`ink`)})`,`#05070a`,``),h+=m(`url(#${c(`inkCore`)})`,``,d)):(h+=`<ellipse cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" rx="${(r*.82).toFixed(2)}" ry="${(r*1.1).toFixed(2)}" fill="url(#${c(`coreGlow`)})"/>`,h+=m(`url(#${c(`core`)})`,`#8d99a1`,``),h+=m(`url(#${c(`coreInk`)})`,``,d)),s&&(h+=`<ellipse cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" rx="${(r*.94).toFixed(2)}" ry="${(r*1.22).toFixed(2)}" fill="none" stroke="#e8f0f5" stroke-width="${(r*.16).toFixed(2)}" opacity=".24"/>`),o&&(h+=`<ellipse class="${a}" cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" rx="${(r*.9).toFixed(2)}" ry="${(r*1.16).toFixed(2)}" fill="none" stroke="url(#${c(`halo`)})" stroke-width="${Math.max(1.3,r*.13).toFixed(2)}" opacity=".8"/>`),h;},boardMotions:[{id:`bmo-soul-inkflame`,name:`墨雾流动`,desc:`盘面上有一层极淡的湿雾缓缓横移，像山气掠过石面`,css:function(e){return`
  @keyframes ${e}{0%{transform:translateX(-10px)}50%{transform:translateX(10px)}100%{transform:translateX(-10px)}}
  #board g.${o}{animation:${e} 78s ease-in-out infinite}
  ${r(`#board g.${o}`)}`;}}],stoneMotions:[{id:`smo-soul-inkflame`,name:`魂火微光`,desc:`当前手外面那圈光轻轻明灭，像魂火在盘上亮着`,css:function(e){return`
  @keyframes ${e}{0%,100%{opacity:.88;transform:scale(1)}50%{opacity:.42;transform:scale(1.1)}}
  #board #stones ellipse.${a}{animation:${e} 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${r(`#board #stones ellipse.${a}`)}`;}}],css:``});})();}(),A=[],function(){var e=function(e){return{ID:e,P:function(t){return`${e}-${t}`;},Q:function(t){return`${e}--${t}`;},push:function(t){t.id=e,A.push(t);}};},t=15,n=46,r=528/14,i=function(e){return n+e*r;},o=function(e){var t=e|0||1;return function(){return t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296;};},s=function(e,t,n){for(var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:`even`,i=e.length,o=function(e){var a=i===1?0:e/(i-1);switch(r){case`taper`:return t+(n-t)*a;case`swell`:return n+(t-n)*Math.pow(Math.sin(Math.PI*a),.7);case`thin`:return t;default:return t;}},s=[],c=[],l=0;l<i;l+=1){var u=a(e[l],2),d=u[0],f=u[1],p=a(e[Math.max(0,l-1)],2),m=p[0],h=p[1],g=a(e[Math.min(i-1,l+1)],2),_=g[0],v=g[1],y=_-m,b=v-h,x=Math.hypot(y,b)||1;y/=x,b/=x;var S=o(l)/2;s.push([d-b*S,f+y*S]),c.push([d+b*S,f-y*S]);}var C=function(e){return e.map(function(e){var t=a(e,2),n=t[0],r=t[1];return`${n.toFixed(1)} ${r.toFixed(1)}`;}).join(`L`);};return`M${C(s)}L${C(c.reverse())}Z`;},c=function(e,t,n,r,i){var a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},s=a.bow,c=s===void 0?2.4:s,l=a.steps,u=l===void 0?6:l,d=o(i),f=[];(e+n)/2,(t+r)/2;for(var p=n-e,m=r-t,h=Math.hypot(p,m)||1,g=-m/h,_=p/h,v=(d()-.5)*c*2,y=0;y<=u;y+=1){var b=y/u,x=e+p*b,S=t+m*b;f.push([x+g*v*Math.sin(Math.PI*b)+(d()-.5)*1.1,S+_*v*Math.sin(Math.PI*b)+(d()-.5)*1.1]);}return f;},l=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.bf,r=n===void 0?`.018`:n,i=t.oct,a=i===void 0?2:i,o=t.seed,s=o===void 0?7:o,c=t.scale;return`<filter id="${e}" x="-25%" y="-25%" width="150%" height="150%">
       <feTurbulence type="fractalNoise" baseFrequency="${r}" numOctaves="${a}" seed="${s}" result="w"/>
       <feDisplacementMap in="SourceGraphic" in2="w" scale="${c===void 0?1.8:c}" xChannelSelector="R" yChannelSelector="G"/>
     </filter>`;},u=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;},d=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.slope,r=n===void 0?`.10`:n,i=t.seed,a=i===void 0?5:i,o=t.bf,s=o===void 0?`.7`:o;return`
    <filter id="${e(`paper`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="3" seed="${a}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${r}"/></feComponentTransfer>
    </filter>`;},f=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.seed,r=n===void 0?21:n,i=t.op,a=i===void 0?.16:i,o=t.scale,s=o===void 0?1:o;return`
    <filter id="${e(`fiber`)}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${(.006*s).toFixed(4)} ${(.5*s).toFixed(2)}"
        numOctaves="2" seed="${r}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="${a}"/></feComponentTransfer>
    </filter>`;},p=function(e,t,n,r){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.fill,o=a===void 0?`#b8352a`:a,s=i.ink,c=s===void 0?`#f2e2c4`:s,l=i.op,u=l===void 0?.88:l;return`<rect x="${(e-n/2).toFixed(1)}" y="${(t-n/2).toFixed(1)}"
       width="${n}" height="${n}" rx="1.6" fill="${o}" opacity="${u}"/>
     <text x="${e.toFixed(1)}" y="${(t+n*.3).toFixed(1)}" font-size="${(n*.72).toFixed(1)}"
       fill="${c}" opacity="${u}" text-anchor="middle">${r}</text>`;},m=function(){return`#board text{font-family:"KaiTi","STKaiti","楷体","Kaiti SC","SimSun","Songti SC",serif;
      text-anchor:middle;dominant-baseline:central}`;},h=function(e,r){for(var l=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},u=l.stroke,d=u===void 0?`#1d1a14`:u,f=l.jit,p=f===void 0?1.2:f,m=l.w,h=m===void 0?2.1:m,g=l.wVar,_=g===void 0?.35:g,v=l.op,y=v===void 0?1:v,b=l.dens,x=l.wrap,S=x===void 0?null:x,C=``,w=0,T=function(){for(var r=a(D[E],2),l=r[0],u=r[1],f=o(l),m=0;m<t;m+=1){var g=i(m),v=function(){return(f()-.5)*p;},b=c(u?g+v():n,u?n:g+v(),u?g+v():574,u?574:g+v(),l+m*37,{bow:1.4,steps:5}),x=(h+(f()-.5)*_).toFixed(2),T=`<path d="${s(b,+x,+x,`even`)}" fill="${d}"
                opacity="${(y*(.88+f()*.12)).toFixed(2)}"
                filter="url(#${e(`wob`)})"/>`;C+=S?S(T,w):T,w+=1;}},E=0,D=[[r[0],!1],[r[1],!0]];E<D.length;E++)T();return C;},g=function(e){var t=e.P,n=e.dark,r=e.light,i=e.ink,s=e.ring,c=e.shape,l=c===void 0?`round`:c;e.seg;var u=e.edge,d=u===void 0?.14:u,f=e.sharp,p=f!==void 0&&f;return function(e){var c=e.x,u=e.y,f=e.r,m=e.player,h=e.isLast,g=o(Math.round(c*13+u*7+m*211)),_=``;if(l===`square`){var v=f*1.16,y=[[-v,-v],[v,-v],[v,v],[-v,v]].map(function(e){var t=a(e,2),n=t[0],r=t[1];return[c+n+(g()-.5)*f*.1,u+r+(g()-.5)*f*.1];});_=`M${y[0][0].toFixed(1)} ${y[0][1].toFixed(1)}`+y.slice(1).map(function(e){var t=a(e,2),n=t[0],r=t[1];return`L${n.toFixed(1)} ${r.toFixed(1)}`;}).join(``)+`Z`;}else if(l===`facet`){for(var b=6,x=[],S=0;S<b;S+=1){var C=S/b*Math.PI*2;x.push([c+Math.cos(C)*f*1.1,u+Math.sin(C)*f*1.1]);var w=C+Math.PI/b;x.push([c+Math.cos(w)*f*.74,u+Math.sin(w)*f*.74]);}_=`M${x[0][0].toFixed(1)} ${x[0][1].toFixed(1)}`+x.slice(1).map(function(e){var t=a(e,2),n=t[0],r=t[1];return`L${n.toFixed(1)} ${r.toFixed(1)}`;}).join(``)+`Z`;}else{for(var T=13,E=[],D=0;D<T;D+=1){var O=D/T*Math.PI*2,k=f*(.93+g()*.14);E.push([c+Math.cos(O)*k,u+Math.sin(O)*k]);}_=`M${E[0][0].toFixed(1)} ${E[0][1].toFixed(1)}`;for(var A=0;A<T;A+=1){var j=E[(A+1)%T],M=E[(A+2)%T];_+=`Q${j[0].toFixed(1)} ${j[1].toFixed(1)} ${((j[0]+M[0])/2).toFixed(1)} ${((j[1]+M[1])/2).toFixed(1)}`;}_+=`Z`;}var N=`<path d="${_}" fill="${m===1?n:r}" stroke="${i}"
                stroke-width="${(f*d).toFixed(2)}"
                stroke-linejoin="${p?`miter`:`round`}"
                filter="url(#${t(`wob`)})"/>`;return h&&(N+=`<circle cx="${c.toFixed(1)}" cy="${u.toFixed(1)}" r="${(f+4).toFixed(1)}"
                fill="none" stroke="${s}" stroke-width="1.9" opacity=".82"
                filter="url(#${t(`wob`)})"/>`),N;};},_=function(t){var n=t.id,r=t.name,i=t.swatch,a=t.pageBg,o=t.base0,s=t.base1,c=t.paperSlope,_=c===void 0?`.045`:c,v=t.paperBf,y=v===void 0?`.78`:v,b=t.fiberKey,x=t.fiberOp,S=x===void 0?0:x,C=t.inkColor,w=t.starColor,T=t.lineW,E=T===void 0?2.1:T,D=t.lineVar,O=D===void 0?.35:D,k=t.jit,A=k===void 0?1.2:k,j=t.gridOp,M=j===void 0?1:j,N=t.shape,P=N===void 0?`round`:N,F=t.seg,I=F===void 0?13:F,L=t.edge,R=L===void 0?.14:L,z=t.sharp,B=z!==void 0&&z,V=t.stBlack,H=t.stWhite,U=t.stoneInk,W=t.ring,G=t.noStone,ee=G!==void 0&&G,K=t.frame,te=K!==void 0&&K,q=t.doubleLine,J=q!==void 0&&q,Y=t.sealCh,ne=Y===void 0?`描`:Y,X=t.sealFill,re=X===void 0?`#b8352a`:X,ie=t.label,Z=t.radius,ae=Z===void 0?`3px`:Z,oe=t.fontInk,Q=t.breathe,se=Q!==void 0&&Q,ce=e(n),$=ce.P,le=ce.push,ue=`
      <rect width="620" height="620" fill="url(#${$(`base`)})"/>
      ${S?`<rect width="620" height="620" filter="url(#${$(b)})" opacity="${S}"/>`:``}
      <rect width="620" height="620" filter="url(#${$(`paper`)})" opacity=".5"/>
      ${te?`<g fill="none" stroke="${C}" opacity=".5" filter="url(#${$(`wob`)})">
        <path d="M34 34H586V586H34Z" stroke-width="3.2"/>
        ${J?`<path d="M44 44H576V576H44Z" stroke-width="1.2" opacity=".75"/>`:``}
      </g>`:``}
      <rect width="620" height="620" fill="url(#${$(`vign`)})"/>
    `;le({name:r,swatch:i,pageBg:a,vars:{"--bd-bg":s,"--bd-line":C,"--bd-star":w,"--st-black":V,"--st-white":H,"--ui-accent":re,"--bd-radius":ae},defs:`
        ${l($(`wob`),{bf:`.02`,oct:2,seed:13,scale:1.4})}
        ${d($,{slope:_,seed:9,bf:y})}
        ${S?f($,{seed:21,op:S,scale:1}):``}
        <linearGradient id="${$(`base`)}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="${o}"/><stop offset="1" stop-color="${s}"/>
        </linearGradient>
        <radialGradient id="${$(`vign`)}" cx="50%" cy="50%" r="76%">
          <stop offset=".66" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="${C}" stop-opacity=".09"/>
        </radialGradient>
      `,boardFill:`url(#${$(`base`)})`,boardOverlay:ue,lineStroke:`none`,lineW:0,lineOpacity:0,starFill:w,starR:4.4,gridExtra:h($,[3101,3102],{stroke:C,jit:A,w:E,wVar:O,op:M,wrap:se?function(e,t){return`<g class="${$(`line`)}" style="--i:${t}">${e}</g>`;}:null})+`<text x="112" y="576" font-size="17" fill="${oe||C}" opacity=".72">${ie||`铁线白描`}</text>`+p(556,574,30,ne,{fill:re}),stone:ee?null:g({P:$,dark:V,light:H,ink:U,ring:W,shape:P,seg:I,edge:R,sharp:B}),css:m(),boardMotions:se?[{id:`bmo-tx-zhusha`,name:`朱砂呼吸`,desc:`白描线按序号错相位，一呼一吸的墨色在纸上明灭`,css:function(e){return`
          /* 一根线都不许位移 —— 白描是一张网，错半像素网就散了。只让朱砂的浓淡
             起伏：序号按 ironGrid 的生成顺序走（横 15 条再竖 15 条），各差 -.35s，
             从第一条到最后一条约 10s，比 12s 的周期短一截 —— 于是一道淡入淡出的
             带子先自上而下过一遍横线、再自左而右过一遍竖线，接得上又不齐，
             看不出"整块板在闪"。
             呼吸走 opacity 而不是 stroke-opacity：这些线是 brush() 烘成**填充**
             path 的（白描要有提按，SVG 等粗描边做不出来），根本没有描边。 */
          @keyframes ${e}-breath{ 0%,100%{opacity:.55} 50%{opacity:.95} }
          #board .${$(`line`)}{
            animation: ${e}-breath 12s ease-in-out infinite;
            animation-delay: calc(var(--i) * -.35s);
          }
          ${u(`#board .${$(`line`)}`)}
        `;}}]:[]});};_({id:`tx-su`,name:`铁线白描 · 素纸`,swatch:`#2b2620`,pageBg:`#c8ccd0`,base0:`#fafaf4`,base1:`#eaeae2`,inkColor:`#2b2620`,starColor:`#2b2620`,stBlack:`#1d1a14`,stWhite:`#fbf7ee`,stoneInk:`#14110c`,ring:`#8a6b3a`}),_({id:`tx-juan`,name:`铁线白描 · 古绢`,swatch:`#b89a5e`,pageBg:`#3a2e1c`,base0:`#e4d2a8`,base1:`#d2bc8c`,paperSlope:`.06`,paperBf:`.55`,fiberKey:`fiber`,fiberOp:`.24`,inkColor:`#3a3020`,starColor:`#3a3020`,stBlack:`#241c12`,stWhite:`#fdf8ec`,stoneInk:`#1a1408`,ring:`#a8823e`,sealCh:`绢`,sealFill:`#a8541e`,radius:`8px`}),_({id:`tx-ma`,name:`铁线白描 · 麻纸`,swatch:`#a89468`,pageBg:`#3a3428`,base0:`#ded0ac`,base1:`#c6b48c`,paperSlope:`.14`,paperBf:`.42`,fiberKey:`fiber`,fiberOp:`.34`,inkColor:`#3e3422`,starColor:`#3e3422`,lineW:2.3,lineVar:.5,jit:1.9,stBlack:`#241e12`,stWhite:`#f8f0d8`,stoneInk:`#1a160c`,ring:`#8a7440`,sealCh:`麻`,radius:`6px`}),_({id:`tx-cangjing`,name:`铁线白描 · 藏经纸`,swatch:`#8a6a3e`,pageBg:`#2a2016`,base0:`#c9a870`,base1:`#ab8a54`,paperSlope:`.13`,paperBf:`.5`,fiberKey:`fiber`,fiberOp:`.2`,inkColor:`#2e2214`,starColor:`#2e2214`,lineW:2.4,lineVar:.4,stBlack:`#1a1208`,stWhite:`#f2e4c4`,stoneInk:`#100a04`,ring:`#c9a45e`,sealCh:`经`,sealFill:`#9c3a1e`,radius:`6px`}),_({id:`tx-danmo`,name:`铁线白描 · 淡墨`,swatch:`#8a8880`,pageBg:`#d0d4d8`,base0:`#fdfcf8`,base1:`#f2f0ea`,inkColor:`#9a9890`,starColor:`#9a9890`,lineW:1.6,lineVar:.22,jit:1,gridOp:.62,stBlack:`#5a5852`,stWhite:`#fefdfa`,stoneInk:`#6a6860`,ring:`#a8a69e`,sealCh:`淡`,sealFill:`#b06a54`,radius:`3px`,fontInk:`#7a786e`,label:`淡墨减笔`}),_({id:`tx-zhusha`,name:`铁线白描 · 朱砂线`,swatch:`#b8352a`,pageBg:`#d8d2c4`,base0:`#faf6ec`,base1:`#eee4d2`,inkColor:`#a8321e`,starColor:`#a8321e`,lineW:2.1,lineVar:.35,stBlack:`#1d1a14`,stWhite:`#fdfaf2`,stoneInk:`#14110c`,ring:`#b8352a`,noStone:!0,sealCh:`朱`,sealFill:`#8a2418`,radius:`3px`,fontInk:`#a8321e`,label:`朱砂线`,breathe:!0}),_({id:`tx-zheshi`,name:`铁线白描 · 赭石线`,swatch:`#9c6a3a`,pageBg:`#cdc4b0`,base0:`#f6efe0`,base1:`#e6dac4`,inkColor:`#8a5a2e`,starColor:`#8a5a2e`,lineW:2.2,lineVar:.4,jit:1.5,stBlack:`#2a2016`,stWhite:`#fdf8ec`,stoneInk:`#1e160e`,ring:`#9c6a3a`,sealCh:`赭`,sealFill:`#a8541e`,radius:`4px`,fontInk:`#8a5a2e`,label:`赭石线`}),_({id:`tx-jiege`,name:`铁线白描 · 界格`,swatch:`#6a5a3e`,pageBg:`#a89c84`,base0:`#f2ead6`,base1:`#dfd2b4`,paperSlope:`.08`,paperBf:`.6`,inkColor:`#332e26`,starColor:`#332e26`,lineW:2,lineVar:.3,stBlack:`#1d1a14`,stWhite:`#fdf9f0`,stoneInk:`#14110c`,ring:`#8a6b3a`,frame:!0,doubleLine:!0,sealCh:`格`,radius:`0px`,label:`界格`}),_({id:`tx-fangzi`,name:`铁线白描 · 方子`,swatch:`#3a3630`,pageBg:`#c0c4c0`,base0:`#f7f7f1`,base1:`#e8e8e0`,inkColor:`#2e2a24`,starColor:`#2e2a24`,lineW:2.1,lineVar:.35,shape:`square`,sharp:!0,stBlack:`#1d1a14`,stWhite:`#fbf7ee`,stoneInk:`#14110c`,ring:`#8a6b3a`,sealCh:`方`,radius:`2px`,label:`方子`}),_({id:`tx-lengzi`,name:`铁线白描 · 棱子`,swatch:`#4a5250`,pageBg:`#b4bcbc`,base0:`#f5f7f5`,base1:`#e4e8e4`,inkColor:`#2a3230`,starColor:`#2a3230`,lineW:2.1,lineVar:.35,shape:`facet`,seg:12,sharp:!0,edge:.13,stBlack:`#1a201e`,stWhite:`#fafbf8`,stoneInk:`#121816`,ring:`#5a6a66`,sealCh:`棱`,radius:`2px`,label:`棱子`});}(),j=[],function(){var e=`M2 40 C2 21 10 4 40 0 C36 30 19 40 2 40 Z`,t=function(e,t,n,r,i){return`<path d="M4 38.5C15 30 28 17 38.4 1.4" fill="none" stroke="${e}" stroke-width="${n}" opacity="${i}"/><path d="M11 31Q18 30 24 25M19 21.5Q26 20.5 31.4 15.6M26 14Q31.6 12.8 36 8.8M8.4 36.4Q14 36 18.6 32.4" fill="none" stroke="${t}" stroke-width="${r}" stroke-linecap="round" opacity="${i*.9}"/>`;};function n(e,t,n,r){return`<circle cx="${e}" cy="${t}" r="${n}" fill="url(#${r.bg})"/><circle cx="${e}" cy="${t}" r="${n-.9}" fill="url(#${r.seed})" opacity=".92"/><ellipse cx="${e-n*.27}" cy="${t-n*.31}" rx="${n*.31}" ry="${n*.19}" fill="${r.hl}" opacity=".5" transform="rotate(-32 ${e-n*.27} ${t-n*.31})"/><circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${r.edge}" stroke-width=".75" opacity=".6"/>`;}function r(e,t,n,r){return`<circle cx="${e}" cy="${t}" r="${n+.9}" fill="${r.rim||`#8aa86a`}" opacity=".72"/><circle cx="${e}" cy="${t}" r="${n}" fill="url(#${r.bg})"/><path d="M${e} ${t} A ${n} ${n} 0 0 0 ${e-n*.97} ${t+n*.24} A ${n*.82} ${n*.82} 0 0 1 ${e} ${t} Z" fill="${r.sheen}" opacity="${r.sheenOp}"/><ellipse cx="${e-n*.3}" cy="${t-n*.34}" rx="${n*.36}" ry="${n*.23}" fill="#ffffff" opacity=".88" transform="rotate(-30 ${e-n*.3} ${t-n*.34})"/><circle cx="${e}" cy="${t}" r="${n-.3}" fill="none" stroke="${r.edge}" stroke-width="1.1" opacity=".62"/>`;}function i(e,t,n,r){return`<circle class="gd-pulse" cx="${e}" cy="${t}" r="${n*1.26}" fill="none" stroke="${r}" stroke-width="1.6" style="transform-box:fill-box;transform-origin:center"/>`;}function a(e,t,n,r){return`<g class="gd-sway" style="transform-box:fill-box;transform-origin:center;pointer-events:none"><path d="M${e+n*.35} ${t-n*.8}Q${e+n*1.5} ${t-n*1.7} ${e+n*2.1} ${t-n*1.3}" fill="none" stroke="${r}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/><path d="M${e+n*.1} ${t-n*.95}Q${e+n*.7} ${t-n*2.1} ${e+n*1.6} ${t-n*2.2}" fill="none" stroke="${r}" stroke-width=".9" stroke-linecap="round" opacity=".42"/></g>`;}function o(e,t,n,r,i){return`<circle cx="${e}" cy="${t}" r="${n*1.5}" fill="${r}" opacity="${i}"/>`;}var s={drift:function(e,t,n,r){return`
  @keyframes ${e}{
    0%  {transform:translate(0,0) scale(1)}
    50% {transform:translate(${t}px,${n}px) scale(1.06)}
    100%{transform:translate(0,0) scale(1)}
  }
  #board > .gd-sun{animation:${e} ${r}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${arguments.length>4&&arguments[4]!==void 0?arguments[4]:``}`;},drift2:function(e,t,n){return`
  @keyframes ${e}-a{0%{transform:translate(0,0)}50%{transform:translate(26px,20px) scale(1.05)}100%{transform:translate(0,0)}}
  @keyframes ${e}-b{0%{transform:translate(0,0)}50%{transform:translate(-22px,-16px)}100%{transform:translate(0,0)}}
  #board > .gd-sun-a{animation:${e}-a ${t}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  #board > .gd-sun-b{animation:${e}-b ${n}s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`;},pulse:function(e){return`
  @keyframes ${e}{0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.28;transform:scale(1.14)}}
  #board #stones circle.gd-pulse{animation:${e} 2.6s ease-in-out infinite}`;},sway:function(e){return`
  @keyframes ${e}{0%{opacity:0;transform:rotate(0deg)}12%{opacity:.9}45%{transform:rotate(-11deg)}100%{opacity:0;transform:rotate(0deg)}}
  #board #stones .gd-sway{animation:${e} 1.5s ease-out 1}
  #board #stones .gd-sway path{animation:${e} 1.5s ease-out 1}`;},flow:function(e,t,n){return`
  @keyframes ${e}{from{transform:translateX(0)}to{transform:translateX(${n}px)}}
  #board > .gd-flow{animation:${e} ${t}s linear infinite;transform-box:fill-box;transform-origin:center}`;}},c=function(e){return`@media (prefers-reduced-motion:reduce){${e}{animation:none}}`;};(function(){var e=`verdant-fern`,c=function(t){return`${e}-${t}`;};j.push({id:e,name:`蕨类 · 晨光透叶`,swatch:`#6d9448`,pageBg:`#243122`,vars:{"--bd-bg":`#f0f7e6`,"--bd-line":`#6e8f4c`,"--bd-line2":`#bcd29c`,"--bd-star":`#4e6f34`,"--bd-frame":`#8fae6a`,"--st-black":`#26401f`,"--st-white":`#f4faea`,"--ui-accent":`#5f8a3f`,"--ui-bg":`#f6fbee`,"--ui-ink":`#26361c`,"--ui-muted":`#6d7f5c`,"--ui-line":`#cfdcbc`,"--bd-radius":`16px`},defs:`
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
        <rect class="gd-sun" x="-120" y="-140" width="620" height="620" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#6e8f4c`,lineW:1.05,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#54763a" stroke-width="2.1" opacity=".42"/>`,starFill:`#4e6f34`,starR:3.4,stone:function(e){var t=e.x,s=e.y,l=e.r,u=e.player,d=e.isLast;return(e.isWin?o(t,s,l,`#ffe9a0`,.3):``)+(u===1?n(t,s,l,{bg:c(`bl`),seed:c(`blIn`),hl:`#8a6a38`,edge:`#101d0c`}):r(t,s,l,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.85,rim:`#6f9450`,edge:`#93ad72`}))+(d?i(t,s,l,`#f2ffd8`):``)+(d?a(t,s,l,`#6d9448`):``);},css:s.drift(`${e}-drift`,46,34,14,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});})(),function(){var e=`verdant-bamboo`,c=function(t){return`${e}-${t}`;};j.push({id:e,name:`竹林 · 林间斑驳`,swatch:`#6f9a4e`,pageBg:`#1d2a1a`,vars:{"--bd-bg":`#dcebca`,"--bd-line":`#57793f`,"--bd-line2":`#a8c489`,"--bd-star":`#3d5c2c`,"--bd-frame":`#6f9a4e`,"--st-black":`#1e3319`,"--st-white":`#eef6de`,"--ui-accent":`#4f7a38`,"--ui-bg":`#eef5e2`,"--ui-ink":`#22331a`,"--ui-muted":`#657a55`,"--ui-line":`#c4d6ac`,"--bd-radius":`12px`},defs:`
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
        <rect class="gd-sun" x="-150" y="-170" width="880" height="880" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#57793f`,lineW:1.25,lineOpacity:.52,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#3d5c2c" stroke-width="2.6" opacity=".5"/>`,starFill:`#3d5c2c`,starR:3.6,stone:function(e){var t=e.x,s=e.y,l=e.r,u=e.player,d=e.isLast;return(e.isWin?o(t,s,l,`#ffe9a0`,.3):``)+(u===1?n(t,s,l,{bg:c(`bl`),seed:c(`blIn`),hl:`#84603a`,edge:`#0c1a0a`}):r(t,s,l,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.8,rim:`#83a35e`,edge:`#8fa96d`}))+(d?i(t,s,l,`#eaffc8`):``)+(d?a(t,s,l,`#5f8a3f`):``);},css:s.drift2(`${e}-d`,11,15)+s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`)+s.drift(`${e}-drift`,34,26,17)});}(),function(){var e=`verdant-moss`,a=function(t){return`${e}-${t}`;};j.push({id:e,name:`苔藓 · 雨后湿润`,swatch:`#3f5c2c`,pageBg:`#1b2618`,vars:{"--bd-bg":`#b6cd9d`,"--bd-line":`#3f5c2c`,"--bd-line2":`#8aa870`,"--bd-star":`#2c4420`,"--bd-frame":`#4e7038`,"--st-black":`#182c12`,"--st-white":`#e6f0d4`,"--ui-accent":`#46662f`,"--ui-bg":`#e9f1dd`,"--ui-ink":`#1f2e17`,"--ui-muted":`#5f7350`,"--ui-line":`#b8caa2`,"--bd-radius":`18px`},defs:`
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
        <rect class="gd-sun" x="-120" y="-130" width="640" height="640" fill="url(#${a(`sun`)})" pointer-events="none"/>`,lineStroke:`#3f5c2c`,lineW:1.15,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#2c4420" stroke-width="2" opacity=".45"/>`,starFill:`#2c4420`,starR:3.5,stone:function(e){var t=e.x,s=e.y,c=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,s,c,`#ffe9a0`,.3):``)+(l===1?n(t,s,c,{bg:a(`bl`),seed:a(`blIn`),hl:`#7d5a30`,edge:`#0a1708`}):r(t,s,c,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.82,rim:`#79975a`,edge:`#8aa568`}))+(u?i(t,s,c,`#e4ffc4`):``);},css:s.flow(`${e}-flow`,9,40)+s.pulse(`${e}-pulse`)+s.drift(`${e}-drift`,30,22,13)});}(),function(){var e=`verdant-ivy`,a=function(t){return`${e}-${t}`;};j.push({id:e,name:`藤蔓 · 逆光边缘`,swatch:`#4a6b34`,pageBg:`#111a0f`,vars:{"--bd-bg":`#8fae72`,"--bd-line":`#2e4a24`,"--bd-line2":`#a8c489`,"--bd-star":`#22381a`,"--bd-frame":`#b9d69c`,"--st-black":`#122110`,"--st-white":`#f2f8e6`,"--ui-accent":`#5d8a42`,"--ui-bg":`#eaf2de`,"--ui-ink":`#1c2a15`,"--ui-muted":`#5b6f4c`,"--ui-line":`#b4c69e`,"--bd-radius":`14px`},defs:`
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
        <rect x="1.5" y="1.5" width="617" height="617" rx="13" fill="none" stroke="#e6f7cc" stroke-width="2" opacity=".22"/>`,lineStroke:`#2e4a24`,lineW:1.2,lineOpacity:.58,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#24401c" stroke-width="2.4" opacity=".5"/>`,starFill:`#22381a`,starR:3.5,stone:function(e){var t=e.x,s=e.y,c=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,s,c,`#ffe9a0`,.3):``)+(l===1?n(t,s,c,{bg:a(`bl`),seed:a(`blIn`),hl:`#7a5830`,edge:`#060f06`}):r(t,s,c,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.8,rim:`#7d9c5e`,edge:`#8ba968`}))+(u?i(t,s,c,`#fff2c4`):``);},css:s.pulse(`${e}-pulse`)});}(),function(){var e=`verdant-lotus`,a=function(t){return`${e}-${t}`;};j.push({id:e,name:`荷叶 · 正午水面`,swatch:`#5d8f56`,pageBg:`#22301f`,vars:{"--bd-bg":`#e4f2e2`,"--bd-line":`#4d7a51`,"--bd-line2":`#a9cfae`,"--bd-star":`#35663d`,"--bd-frame":`#8fbf95`,"--st-black":`#22402a`,"--st-white":`#f3fbf2`,"--ui-accent":`#3f7a4a`,"--ui-bg":`#f0f8f0`,"--ui-ink":`#1d3322`,"--ui-muted":`#5c7a62`,"--ui-line":`#c6dcc8`,"--bd-radius":`20px`},defs:`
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
        <rect class="gd-sun" x="-130" y="-140" width="660" height="660" fill="url(#${a(`sun`)})" pointer-events="none"/>`,lineStroke:`#4d7a51`,lineW:1.05,lineOpacity:.46,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#35663d" stroke-width="2" opacity=".4"/>`,starFill:`#35663d`,starR:3.4,stone:function(e){var t=e.x,s=e.y,c=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,s,c,`#ffe9a0`,.3):``)+(l===1?n(t,s,c,{bg:a(`bl`),seed:a(`blIn`),hl:`#87653a`,edge:`#0b1a0e`}):r(t,s,c,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.82,rim:`#7fa87e`,edge:`#8fb896`}))+(u?i(t,s,c,`#e8ffea`):``);},css:s.flow(`${e}-flow`,13,60)+s.drift(`${e}-drift`,38,30,16)+s.pulse(`${e}-pulse`)});}(),function(){var e=`verdant-pine`,a=function(t){return`${e}-${t}`;};j.push({id:e,name:`松针 · 阴天柔光`,swatch:`#37552f`,pageBg:`#0f1a10`,vars:{"--bd-bg":`#54704a`,"--bd-line":`#c3d6ae`,"--bd-line2":`#7d9a6c`,"--bd-star":`#e0ecd2`,"--bd-frame":`#89a67a`,"--st-black":`#16281a`,"--st-white":`#f4f8ee`,"--ui-accent":`#456b45`,"--ui-bg":`#e8efe0`,"--ui-ink":`#1b2a1d`,"--ui-muted":`#5f7562`,"--ui-line":`#adc0a4`,"--bd-radius":`10px`},defs:`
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
        <rect x="0" y="0" width="620" height="620" rx="10" fill="none" stroke="#22381f" stroke-width="6" opacity=".34"/>`,lineStroke:`#c3d6ae`,lineW:1.15,lineOpacity:.62,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#e2eed4" stroke-width="1.8" opacity=".3"/>`,starFill:`#e0ecd2`,starR:3.6,starOpacity:.85,stone:function(e){var t=e.x,s=e.y,c=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,s,c,`#ffe9a0`,.3):``)+(l===1?n(t,s,c,{bg:a(`bl`),seed:a(`blIn`),hl:`#7a5c32`,edge:`#050e07`}):r(t,s,c,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.7,rim:`#849e72`,edge:`#93a686`}))+(u?i(t,s,c,`#f2ffe0`):``);},css:``,boardMotions:[{id:`bmo-verdant-pine`,name:`阴天光斑缓移`,desc:`一层柔光在松针上缓慢游走，像云影过林`,css:function(){return`
  @keyframes ${e}-drift{
    0%  {transform:translate(0,0) scale(1)}
    50% {transform:translate(34px,26px) scale(1.05)}
    100%{transform:translate(0,0) scale(1)}
  }
  #board .${a(`sunspot`)}{animation:${e}-drift 22s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  ${c(`#board .${a(`sunspot`)}`)}
`;}}],stoneMotions:[{id:`smo-verdant-pine`,name:`当前手柔光脉冲`,desc:`最后一手底下那团光一明一暗（常驻）`,css:function(){return s.pulse(`${e}-pulse`)+`
  ${c(`#board #stones circle.gd-pulse`)}`;}}]});}(),function(){var e=`verdant-wheat`,c=function(t){return`${e}-${t}`;};j.push({id:e,name:`麦田 · 黄昏侧光`,swatch:`#a8b95c`,pageBg:`#2b2a1a`,vars:{"--bd-bg":`#f6f2d8`,"--bd-line":`#77803c`,"--bd-line2":`#c8cd94`,"--bd-star":`#5c6528`,"--bd-frame":`#c2c47a`,"--st-black":`#33401d`,"--st-white":`#fdfbe8`,"--ui-accent":`#7d8a36`,"--ui-bg":`#faf7e2`,"--ui-ink":`#2f3318`,"--ui-muted":`#79794f`,"--ui-line":`#dedcb4`,"--bd-radius":`14px`},defs:`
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
        <rect class="gd-sun" x="150" y="-160" width="620" height="620" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#77803c`,lineW:1.1,lineOpacity:.48,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#5c6528" stroke-width="2.1" opacity=".42"/>`,starFill:`#5c6528`,starR:3.4,stone:function(e){var t=e.x,s=e.y,l=e.r,u=e.player,d=e.isLast;return(e.isWin?o(t,s,l,`#ffe9a0`,.34):``)+(u===1?n(t,s,l,{bg:c(`bl`),seed:c(`blIn`),hl:`#9a7430`,edge:`#141c0d`}):r(t,s,l,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.78,rim:`#7d8547`,edge:`#a2a566`}))+(d?i(t,s,l,`#fff6cc`):``)+(d?a(t,s,l,`#94a04c`):``);},css:s.drift(`${e}-drift`,-42,24,12,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});}(),function(){var e=`verdant-clover`,c=function(t){return`${e}-${t}`;};j.push({id:e,name:`三叶草 · 斑驳树荫`,swatch:`#5f9445`,pageBg:`#1e2a1a`,vars:{"--bd-bg":`#e6f2d8`,"--bd-line":`#5b8046`,"--bd-line2":`#b6ce9e`,"--bd-star":`#3f6132`,"--bd-frame":`#8fb173`,"--st-black":`#26401f`,"--st-white":`#f6fbe9`,"--ui-accent":`#54853e`,"--ui-bg":`#f2f8e8`,"--ui-ink":`#22331a`,"--ui-muted":`#657a55`,"--ui-line":`#cadcba`,"--bd-radius":`16px`},defs:`
        <linearGradient id="${c(`bg`)}" x1="0" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#f2f9e6"/><stop offset=".5" stop-color="#e2efd0"/>
          <stop offset="1" stop-color="#cadfb4"/>
        </linearGradient>
        <pattern id="${c(`clover`)}" width="96" height="96" patternUnits="userSpaceOnUse">
          <!-- 三叶草：三片心形小叶，用真实叶脉收边，避免变成「儿童风车」 -->
          ${[0,120,240].map(function(e,t){return`<g transform="translate(46,44) rotate(${e}) scale(.86)">
               <path d="M0 0C-13 -3 -17 -13 -12 -21C-7 -29 3 -25 4 -14C5 -3 4 -1 0 0Z"
                     fill="${[`#86b164`,`#7aa858`,`#93bc70`][t]}" opacity=".26"/>
               <path d="M0 0C-8 -6 -12 -14 -12 -21" fill="none" stroke="#5f8a3f" stroke-width=".9" opacity=".3"/>
               <path d="M-3 -12L-10 -14M-4 -18L-10 -21" fill="none" stroke="#5f8a3f" stroke-width=".7" opacity=".26"/>
             </g>`;}).join(``)}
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
        <rect class="gd-sun" x="-140" y="-150" width="680" height="680" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#5b8046`,lineW:1.1,lineOpacity:.5,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#3f6132" stroke-width="2.2" opacity=".45"/>`,starFill:`#3f6132`,starR:3.4,stone:function(e){var t=e.x,s=e.y,l=e.r,u=e.player,d=e.isLast;return(e.isWin?o(t,s,l,`#ffe9a0`,.3):``)+(u===1?n(t,s,l,{bg:c(`bl`),seed:c(`blIn`),hl:`#876038`,edge:`#101d0c`}):r(t,s,l,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.82,rim:`#6b8f4d`,edge:`#93b074`}))+(d?i(t,s,l,`#f4ffdc`):``)+(d?a(t,s,l,`#6d9448`):``);},css:s.drift(`${e}-drift`,52,-30,13,s.pulse(`${e}-pulse`)+s.sway(`${e}-sway`))});}(),function(){var e=`verdant-lichen`,a=function(t){return`${e}-${t}`;};j.push({id:e,name:`地衣 · 林下幽光`,swatch:`#2c4a34`,pageBg:`#0b120d`,vars:{"--bd-bg":`#3a5540`,"--bd-line":`#b8d4b4`,"--bd-line2":`#5e7d63`,"--bd-star":`#d6ecce`,"--bd-frame":`#6b8f6e`,"--st-black":`#0d1c13`,"--st-white":`#f2f8ee`,"--ui-accent":`#3e6a4a`,"--ui-bg":`#e7efe4`,"--ui-ink":`#182219`,"--ui-muted":`#5c6f5e`,"--ui-line":`#a8bca6`,"--bd-radius":`8px`},defs:`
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
        <rect x="0" y="0" width="620" height="620" rx="8" fill="none" stroke="#0a140c" stroke-width="7" opacity=".4"/>`,lineStroke:`#b8d4b4`,lineW:1.1,lineOpacity:.55,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#d8eecd" stroke-width="1.7" opacity=".3"/>`,starFill:`#d6ecce`,starR:3.5,starOpacity:.8,stone:function(e){var t=e.x,s=e.y,c=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,s,c,`#ffe9a0`,.34):``)+(l===1?n(t,s,c,{bg:a(`bl`),seed:a(`blIn`),hl:`#6f5426`,edge:`#030a06`}):r(t,s,c,{bg:a(`wh`),sheen:a(`whIn`),sheenOp:.7,rim:`#7d9679`,edge:`#8ba389`}))+(u?i(t,s,c,`#e2ffd4`):``);},css:s.drift(`${e}-drift`,34,26,19)+s.pulse(`${e}-pulse`)});}(),function(){var a=`verdant-sprout`,c=function(e){return`${a}-${e}`;};j.push({id:a,name:`嫩芽 · 温室漫射`,swatch:`#8fc46a`,pageBg:`#2c3a28`,vars:{"--bd-bg":`#f7fcf1`,"--bd-line":`#7ea662`,"--bd-line2":`#cfe4bc`,"--bd-star":`#5f8a44`,"--bd-frame":`#a9cd8c`,"--st-black":`#2c4a24`,"--st-white":`#fefff9`,"--ui-accent":`#6aa348`,"--ui-bg":`#f9fdf4`,"--ui-ink":`#2a3823`,"--ui-muted":`#71866a`,"--ui-line":`#d8e6cc`,"--bd-radius":`20px`},defs:`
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
        <rect x="-140" y="-150" width="680" height="680" rx="20" fill="url(#${c(`sun`)})" pointer-events="none"/>`,lineStroke:`#7ea662`,lineW:1,lineOpacity:.42,gridExtra:`<path d="M46 46H574M46 574H574M46 46V574M574 46V574" fill="none" stroke="#5f8a44" stroke-width="1.9" opacity=".38"/>`,starFill:`#5f8a44`,starR:3.3,stone:function(e){var t=e.x,a=e.y,s=e.r,l=e.player,u=e.isLast;return(e.isWin?o(t,a,s,`#ffe9a0`,.3):``)+(l===1?n(t,a,s,{bg:c(`bl`),seed:c(`blIn`),hl:`#8d6a36`,edge:`#132310`}):r(t,a,s,{bg:c(`wh`),sheen:c(`whIn`),sheenOp:.8,rim:`#7a9f57`,edge:`#a3c489`}))+(u?i(t,a,s,`#f6ffea`):``);},css:s.pulse(`${a}-pulse`)});}();}(),M=[],function(){var e=`walnut`,t=function(t){return`${e}-${t}`;};M.push({id:e,name:`胡桃木棋墩 · 温润实木`,swatch:`#a06038`,pageBg:`#2a1a0e`,vars:{"--bd-bg":`#a06038`,"--bd-line":`#4a2810`,"--bd-star":`#3a1f0c`,"--st-black":`#1a1d24`,"--st-white":`#f0e8d8`,"--ui-accent":`#8b5a2b`,"--bd-radius":`14px`},defs:`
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
    `,lineStroke:`#4a2810`,lineW:1.1,lineOpacity:.75,starFill:`#3a1f0c`,starR:3.2,stone:function(e){var n=e.x,r=e.y,i=e.r,a=e.player,o=e.isLast,s=e.isWin,c=t(a===1?`blackStone`:`whiteStone`),l=a===1?`#0a0c10`:`#a89878`,u=`<circle cx="${n+2.2}" cy="${r+3}" r="${i}" fill="#1a0a00" opacity=".4" filter="url(#${t(`shadow`)})"/>`;return u+=`<circle cx="${n}" cy="${r}" r="${i}" fill="url(#${c})" stroke="${l}" stroke-width="0.6" stroke-opacity=".5"/>`,o&&(u+=`<circle cx="${n}" cy="${r}" r="${i+1.5}" fill="none" stroke="#d4a060" stroke-width="1" opacity=".5"/>`),s&&(u+=`<circle cx="${n}" cy="${r}" r="${i+3}" fill="none" stroke="#e8b870" stroke-width="1.5" opacity=".9"/>`),u;}});}(),N=`app-wood.app-classic.app-amberboard.app-flatstone.pencil-forest.pencil-berry.blue-midnight.blue-enamel.verdant-pine.ripple-onsen.gu-xuanzhi.gu-meihua.tx-zhusha.hard-08.indie-hyperlight-dusk.indie-monument-ink.indie-spire-day.print-woodengrave.naive-papercut.dh-feitian.soul-inkflame.bronze.app-jade.app-notebook.app-porcelain.app-blackgold.app-pale.app-kawaii.app-aurora.app-emerald.app-whitejade.app-walnut.app-circuit.app-minimal.app-yun.app-ink.app-mono.app-snow.app-terminal.app-diamond.app-golddiamond.mist-glass`.split(`.`),P=[].concat(t(o),t(s),t(c),t(l),t(u),t(d),t(p),t(m),t(h),t(T),t(E),t(D),t(O),t(k),t(A),t(j),t(M)),F=t(w),e(`v`,I=[].concat(t(N.map(function(e){return P.find(function(t){return t.id===e;});}).filter(Boolean)),t(F))),L=function(e,t){return Array.isArray(e[t])?e[t]:[];},R=function(e){var t;return!!(e.boardFill||e.frame||e.lineStroke||e.gridExtra||e.boardOverlay||(t=e.boardMotions)!=null&&t.length);},z=function(e){return!e.noStone&&typeof e.stone==`function`;},B=620,V=572,H=46,U=528/14,W=V/B,G=function(e,t){var n=t/U;return`translate(${(e-H*n).toFixed(3)} ${(e-H*n).toFixed(3)}) scale(${n.toFixed(5)})`;},ee=15,K=null,te=null,q=function(e){var t=new Map(),n=g(e),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;t.set(i.src,i);}}catch(e){n.e(e);}finally{n.f();}return t;},J=null,Y=null,e(`t`,ne=[`wood`,`jade`,`notebook`,`emerald`,`porcelain`,`whitejade`,`walnut`,`frosted`,`circuit`,`minimal`,`pale`,`kawaii`,`aurora`]),e(`n`,X=[`classic`,`jade`,`yun`,`ink`,`mono`,`notebook`,`porcelain`,`snow`,`terminal`,`gold-diamond`,`gold`,`diamond`,`blackgold`,`pale`,`kawaii`,`aurora`]),e(`r`,re={notebook:`wood`,porcelain:`wood`,frosted:`wood`}),e(`i`,ie={gold:`classic`}),e(`h`,function(e){var t;return(t=re[e])==null?e:t;}),e(`g`,function(e){var t;return(t=ie[e])==null?e:t;});}};});})();