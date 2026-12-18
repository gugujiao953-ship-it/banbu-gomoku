(function(){System.register([`./rolldown-runtime-legacy-D-7HM2mt.js`,`./react-runtime-legacy-BwKAr3tf.js`,`./i18n-legacy-DtVbNrAE.js`],function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j({tag:e,html:t,className:n,style:r}){let i=(0,s.useRef)(null);return(0,s.useLayoutEffect)(()=>{let e=i.current;e&&e.innerHTML!==t&&(e.innerHTML=t);},[t]),e===`defs`?(0,c.jsx)(`defs`,{ref:i,className:n,style:r}):(0,c.jsx)(`g`,{ref:i,className:n,style:r});}function M(e,t){let n=`effect.${t}.${e.id}`;return a(n)?o(n):e[t];}return e({b:j,o:M}),{setters:[function(e){n=e.r;},function(e){r=e.i,i=e.t;},function(e){a=e.i,o=e.l;}],execute:function(){s=n(r(),1),c=i(),e(`y`,l=e=>Math.max(12,Math.round(4+(Number.isFinite(e)&&e>0?e:12)*1.25))),e(`_`,(e,t)=>{let n=l(t);return Math.min(34,Math.max(n,typeof e==`number`&&Number.isFinite(e)?Math.round(e):34));}),e(`v`,(e,t)=>{let n=34-l(t),r=n<=0?0:Math.min(1,Math.max(0,(34-e)/n)),i=t*.35,a=(e,t)=>e+(t-e)*r,o=(4+e)/2,s=572-o;return{topY:a(20,o+i),bottomY:a(560,s+i),leftX:a(18,o),rightX:a(554,s)};}),e(`g`,(e,t)=>{let n=`${Math.min(e,34)}px`;return e>=34?o(`settings.value.withDefault`,{value:n}):e<=l(t)?o(`settings.value.withMin`,{value:n}):n;}),e(`u`,u=.85),e(`l`,d=1.2),e(`d`,.05),f=e=>Math.min(24,Math.max(10,e*.43)),p=e=>e*.5,e(`f`,m=e=>Math.round(Math.min(d,Math.max(u,typeof e==`number`&&Number.isFinite(e)?e:1))*100)/100),e(`m`,h=(e,t)=>Math.min(p(e),f(e)*m(t))),e(`p`,(e,t)=>Math.max(14,Math.min(p(e),h(e,t)*1.14))),e(`h`,e=>{let t=m(e),n=`${Math.round(t*100)}%`;return t===1.2?o(`settings.value.withMax`,{value:n}):t===.85?o(`settings.value.withMin`,{value:n}):t===1?o(`settings.value.withDefault`,{value:n}):n;}),g=8,_=`banbu-coordinate-font-default-12-v1`,v=(()=>{let e=!1,t=!1;return n=>{let r=typeof n==`number`&&Number.isFinite(n)&&n>0?n:12;try{e||(e=!0,t=localStorage.getItem(_)===null,t&&localStorage.setItem(_,`1`));}catch(e){}return t&&r===g?12:r;};})(),e(`c`,v),y=`http://www.w3.org/2000/svg`,b=e=>{let t=document.createElementNS(y,`g`);return t.setAttribute(`pointer-events`,`none`),e&&t.setAttribute(`class`,e),t;},x=(e,t)=>{let n=e.querySelector(`#stones`);if(n)return e.insertBefore(t,n),t;let r=e.querySelector(`.stone-piece`);return r?(e.insertBefore(t,r),t):(e.appendChild(t),t);},S=(e,t,n)=>{(t||e).addEventListener(`animationend`,()=>e.remove(),{once:!0}),setTimeout(()=>e.remove(),n);},C=0,w=e=>`${e}-g${(C+=1).toString(36)}`,T=e=>{try{return getComputedStyle(document.documentElement).getPropertyValue(e).trim();}catch(e){return``;}},e(`a`,(e=!0)=>T(`--ui-accent`)||T(`--color-accent`)||(e?`#f0ece0`:`#20180e`)),e(`s`,()=>{let e=T(`--bd-bg`)||T(`--color-bg`);if(e&&e.startsWith(`#`)&&e.length>=7){let t=e.slice(1),n=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255).map(e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*n[0]+.7152*n[1]+.0722*n[2]<.35;}return!0;}),E=`transform-box:fill-box;transform-origin:center;`,D=(e,t=0)=>Array.from({length:e},(n,r)=>r/e*Math.PI*2+t),O=[{id:`pl-ripple`,name:`涟漪扩散`,desc:`一圈水波从落点荡开，最含蓄`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.34);opacity:.95}
          60% {opacity:.42}
          100%{transform:scale(2.5);opacity:0}
        }
        .${e}{${E}animation:${e}-k 1.05s cubic-bezier(.22,.68,.36,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b();return o.innerHTML=`
          <circle class="${e}" cx="${t}" cy="${n}" r="${r*1.5}" fill="none"
                  stroke="${a}" stroke-width="${(r*.22).toFixed(2)}" opacity=".9"/>
          <circle class="${e}" cx="${t}" cy="${n}" r="${r*1.5}" fill="none"
                  stroke="${a}" stroke-width="${(r*.1).toFixed(2)}" opacity=".5"
                  style="animation-delay:.16s"/>`,i.appendChild(o),S(o,o.querySelector(`circle:last-child`),1500),o;}},{id:`pl-cross`,name:`十字光斩`,desc:`一道十字光斩弹出并旋转，锐利`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.28);opacity:1}
          62% {opacity:.75}
          100%{transform:scale(2.7);opacity:0}
        }
        @keyframes ${e}-rot{0%{transform:rotate(0)}100%{transform:rotate(52deg)}}
        @keyframes ${e}-sh{0%{opacity:1}70%{opacity:.6}100%{opacity:0}}
        .${e}{${E}animation:${e}-k .62s cubic-bezier(.18,.82,.4,1) forwards}
        .${e}-r{${E}animation:${e}-rot .62s cubic-bezier(.18,.82,.4,1) forwards}
        .${e}-c{${E}animation:${e}-sh .62s ease-out forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=r*1.5,s=b();return s.innerHTML=`
          <g class="${e}">
            <g class="${e}-r" stroke="${a}" stroke-linecap="round" fill="none">
              <path d="M${(t-o).toFixed(1)} ${n.toFixed(1)}H${(t+o).toFixed(1)}" stroke-width="${(r*.2).toFixed(2)}"/>
              <path d="M${t.toFixed(1)} ${(n-o).toFixed(1)}V${(n+o).toFixed(1)}" stroke-width="${(r*.2).toFixed(2)}"/>
              <path d="M${(t-o*.62).toFixed(1)} ${(n-o*.62).toFixed(1)}L${(t+o*.62).toFixed(1)} ${(n+o*.62).toFixed(1)}" stroke-width="${(r*.1).toFixed(2)}" opacity=".7"/>
              <path d="M${(t+o*.62).toFixed(1)} ${(n-o*.62).toFixed(1)}L${(t-o*.62).toFixed(1)} ${(n+o*.62).toFixed(1)}" stroke-width="${(r*.1).toFixed(2)}" opacity=".7"/>
            </g>
          </g>
          <circle class="${e}-c" cx="${t}" cy="${n}" r="${(r*.5).toFixed(1)}" fill="${a}"/>`,i.appendChild(s),S(s,s.querySelector(`.${e}`),1e3),s;}},{id:`pl-spark`,name:`星火迸溅`,desc:`十点火星朝四面八方炸开，最热闹`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translate(0,0) scale(1);opacity:1}
          55% {opacity:.95}
          100%{transform:translate(var(--dx),var(--dy)) scale(.35);opacity:0}
        }
        .${e} circle{${E}animation:${e}-k .62s cubic-bezier(.18,.72,.35,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(e),s=``;return D(10,.3).forEach((e,i)=>{let o=r*(2.6+i%3*.8);s+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*(i%2?.24:.34)).toFixed(2)}"
              fill="${a}"
              style="--dx:${(Math.cos(e)*o).toFixed(1)}px;--dy:${(Math.sin(e)*o).toFixed(1)}px;animation-delay:${(i%4*.022).toFixed(3)}s"/>`;}),s+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.7).toFixed(1)}" fill="${a}"
                  style="--dx:0px;--dy:0px"/>`,o.innerHTML=s,i.appendChild(o),S(o,o.querySelector(`circle:last-child`),1e3),o;}},{id:`pl-ink`,name:`墨点晕开`,desc:`一滴墨在宣纸上洇开，东方味最足`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.18);opacity:.95}
          30% {opacity:.8}
          100%{transform:scale(2.4);opacity:0}
        }
        @keyframes ${e}-d{
          0%  {transform:translate(0,0) scale(.3);opacity:.9}
          100%{transform:translate(var(--dx),var(--dy)) scale(.4);opacity:0}
        }
        .${e}{${E}animation:${e}-k 1.15s cubic-bezier(.14,.72,.3,1) forwards}
        .${e}-drop{${E}animation:${e}-d .8s ease-out forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(),s=w(e),c=`<defs>
            <radialGradient id="${s}" cx="50%" cy="50%" r="50%">
              <stop offset="0" stop-color="${a}" stop-opacity=".5"/>
              <stop offset=".62" stop-color="${a}" stop-opacity=".3"/>
              <stop offset="1" stop-color="${a}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle class="${e}" cx="${t}" cy="${n}" r="${r*1.2}" fill="url(#${s})"/>
          <circle class="${e}" cx="${t}" cy="${n}" r="${r*.7}" fill="${a}" opacity=".28"
                  style="animation-delay:.08s"/>`;return D(5,.5).forEach((i,o)=>{let s=r*(1.3+o%2*.7);c+=`<circle class="${e}-drop" cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.22).toFixed(2)}"
                    fill="${a}" style="--dx:${(Math.cos(i)*s).toFixed(1)}px;--dy:${(Math.sin(i)*s).toFixed(1)}px;animation-delay:.06s"/>`;}),o.innerHTML=c,i.appendChild(o),S(o,o.querySelector(`.${e}`),1700),o;}},{id:`pl-rowcol`,name:`行光贯穿`,desc:`落点所在的行与列整条亮起再退去，唯一横贯全盘的方案`,css:e=>`
        @keyframes ${e}-h{
          0%  {transform:scaleX(0);opacity:1}
          62% {transform:scaleX(1);opacity:.85}
          100%{transform:scaleX(1);opacity:0}
        }
        @keyframes ${e}-v{
          0%  {transform:scaleY(0);opacity:1}
          62% {transform:scaleY(1);opacity:.85}
          100%{transform:scaleY(1);opacity:0}
        }
        @keyframes ${e}-n{0%{transform:scale(.45);opacity:.9}100%{transform:scale(2.1);opacity:0}}
        .${e}-r{transform-box:fill-box;transform-origin:left   center;animation:${e}-h .62s cubic-bezier(.2,.8,.35,1) forwards}
        .${e}-l{transform-box:fill-box;transform-origin:right  center;animation:${e}-h .62s cubic-bezier(.2,.8,.35,1) forwards}
        .${e}-d{transform-box:fill-box;transform-origin:center top;   animation:${e}-v .62s cubic-bezier(.2,.8,.35,1) forwards}
        .${e}-u{transform-box:fill-box;transform-origin:center bottom;animation:${e}-v .62s cubic-bezier(.2,.8,.35,1) forwards}
        .${e}-n{${E}animation:${e}-n .62s ease-out forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a,gridMin:o,gridMax:s})=>{let c=o==null?t-r*3:o,l=s==null?t+r*3:s,u=Math.max(r*.2,1.4),d=(t,n,r)=>`<path class="${e}-${t}" d="${n}" fill="none" stroke="${a}"
             stroke-width="${r}" stroke-linecap="round"/>`,f=b();return f.innerHTML=d(`r`,`M${t.toFixed(1)} ${n.toFixed(1)}H${l.toFixed(1)}`,u.toFixed(2))+d(`l`,`M${t.toFixed(1)} ${n.toFixed(1)}H${c.toFixed(1)}`,u.toFixed(2))+d(`d`,`M${t.toFixed(1)} ${n.toFixed(1)}V${l.toFixed(1)}`,u.toFixed(2))+d(`u`,`M${t.toFixed(1)} ${n.toFixed(1)}V${c.toFixed(1)}`,u.toFixed(2))+`<circle class="${e}-n" cx="${t}" cy="${n}" r="${(r*.7).toFixed(1)}" fill="none"
               stroke="${a}" stroke-width="${(r*.16).toFixed(2)}"/>`,i.appendChild(f),S(f,f.querySelector(`.${e}-r`),1100),f;}},{id:`pl-shard`,name:`碎裂飞散`,desc:`九片锐角碎块炸开并各自翻滚，硬碰硬的手感`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translate(0,0) rotate(0) scale(.5);opacity:1}
          60% {opacity:.92}
          100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(1.1);opacity:0}
        }
        .${e} path{${E}animation:${e}-k .78s cubic-bezier(.15,.75,.3,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(e),s=``;return D(9,.2).forEach((e,i)=>{let o=Math.cos(e),c=Math.sin(e),l=-c,u=o,d=r*.8,f=r*.4,p=[t+o*d,n+c*d],m=[t+l*f,n+u*f],h=[t-l*f,n-u*f],g=r*(2.3+i%3*.7),_=(i%2?1:-1)*(110+i*17);s+=`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${m[0].toFixed(1)} ${m[1].toFixed(1)}L${h[0].toFixed(1)} ${h[1].toFixed(1)}Z"
              fill="${a}" opacity=".9"
              style="--dx:${(o*g).toFixed(1)}px;--dy:${(c*g).toFixed(1)}px;--rot:${_}deg"/>`;}),o.innerHTML=s,i.appendChild(o),S(o,o.querySelector(`path`),1300),o;}},{id:`pl-petal`,name:`花瓣绽开`,desc:`八片花瓣打着旋儿展开，最柔和的一档`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:rotate(-16deg) scale(.35);opacity:0}
          20% {opacity:.95}
          52% {opacity:.9}
          100%{transform:rotate(18deg) scale(2.4);opacity:0}
        }
        .${e}{${E}animation:${e}-k 1s cubic-bezier(.2,.7,.3,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(e),s=``;return D(8,-Math.PI/2).forEach(e=>{let i=e*180/Math.PI,o=t+Math.cos(e)*r*1.05,c=n+Math.sin(e)*r*1.05;s+=`<ellipse cx="${o.toFixed(1)}" cy="${c.toFixed(1)}"
              rx="${(r*.34).toFixed(2)}" ry="${(r*1).toFixed(2)}"
              fill="${a}" opacity=".55"
              transform="rotate(${(i-90).toFixed(1)} ${o.toFixed(1)} ${c.toFixed(1)})"/>`;}),s+=`<circle cx="${t.toFixed(1)}" cy="${n.toFixed(1)}" r="${(r*.42).toFixed(2)}"
              fill="${a}" opacity=".8"/>`,o.innerHTML=s,i.appendChild(o),S(o,o,1500),o;}},{id:`pl-sigil`,name:`符印轮转`,desc:`一圈刻度环带着星形骨架旋转展开，仪式感最强`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:rotate(-130deg) scale(.18);opacity:0}
          26% {opacity:.95}
          100%{transform:rotate(76deg) scale(2.3);opacity:0}
        }
        .${e}{${E}animation:${e}-k .82s cubic-bezier(.18,.8,.3,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=r*1.15,s=[];for(let e=0;e<12;e+=1){let r=e/12*Math.PI*2-Math.PI/2,i=e%2?o*.52:o;s.push(`${(t+Math.cos(r)*i).toFixed(1)} ${(n+Math.sin(r)*i).toFixed(1)}`);}let c=``;D(24).forEach(e=>{let i=Math.round(e*100)%3==0,s=o*.94,l=o*(i?1.22:1.08);c+=`<path d="M${(t+Math.cos(e)*s).toFixed(1)} ${(n+Math.sin(e)*s).toFixed(1)}L${(t+Math.cos(e)*l).toFixed(1)} ${(n+Math.sin(e)*l).toFixed(1)}"
              stroke="${a}" stroke-width="${(r*(i?.11:.07)).toFixed(2)}" stroke-linecap="round"
              opacity="${i?`.95`:`.6`}"/>`;});let l=b();return l.innerHTML=`<g class="${e}">
            <circle cx="${t}" cy="${n}" r="${o.toFixed(1)}" fill="none" stroke="${a}"
              stroke-width="${(r*.12).toFixed(2)}" stroke-dasharray="${(r*.5).toFixed(1)} ${(r*.34).toFixed(1)}"/>
            <path d="M${s.join(`L`)}Z" fill="none" stroke="${a}" stroke-width="${(r*.13).toFixed(2)}"
              stroke-linejoin="round" opacity=".85"/>
            ${c}
          </g>`,i.appendChild(l),S(l,l.querySelector(`.${e}`),1300),l;}},{id:`pl-dust`,name:`尘爆扬散`,desc:`十几粒大小不一的尘点慢慢散开上浮，最轻最慢`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translate(0,0) scale(.6);opacity:0}
          16% {opacity:.85}
          55% {opacity:.6}
          100%{transform:translate(var(--dx),var(--dy)) scale(1.25);opacity:0}
        }
        .${e} circle{${E}animation:${e}-k var(--d,1.5s) ease-out forwards;animation-delay:var(--t,0s)}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(e),s=``;return D(14,.15).forEach((e,i)=>{let o=r*(1+i%5*.42);s+=`<circle cx="${(t+Math.cos(e)*r*.4).toFixed(1)}"
              cy="${(n+Math.sin(e)*r*.4).toFixed(1)}"
              r="${(r*(.15+i%4*.06)).toFixed(2)}" fill="${a}"
              style="--dx:${(Math.cos(e)*o).toFixed(1)}px;--dy:${(Math.sin(e)*o-r*.5).toFixed(1)}px;--d:${(1.15+i%6*.13).toFixed(2)}s;--t:${(i*.035).toFixed(3)}s"/>`;}),o.innerHTML=s,i.appendChild(o),S(o,o.querySelector(`circle:last-child`),2600),o;}},{id:`pl-vortex`,name:`漩涡收束`,desc:`三圈弧线反向旋进来收成一点 —— 唯一「由外向内」的方案`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:rotate(210deg) scale(2.7);opacity:.9}
          100%{transform:rotate(-40deg) scale(.3);opacity:0}
        }
        .${e} circle{${E}animation:${e}-k .8s cubic-bezier(.3,.85,.35,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(),s=``;[[1.55,1,.34],[2.15,.62,.26],[2.75,.4,.18]].forEach(([i,o,c],l)=>{s+=`<circle class="${e}" cx="${t}" cy="${n}" r="${(r*i).toFixed(1)}" fill="none"
              stroke="${a}" stroke-width="${(r*(.16-l*.03)).toFixed(2)}"
              stroke-dasharray="${(r*o*4).toFixed(1)} ${(r*c*4).toFixed(1)}"
              stroke-linecap="round" opacity=".85" style="animation-delay:${(l*.05).toFixed(2)}s"/>`;}),o.innerHTML=s,i.appendChild(o);let c=o.querySelectorAll(`circle`);return S(o,c[c.length-1],1300),o;}},{id:`pl-flash`,name:`爆闪`,desc:`一记极短的强光炸开，只 0.3 秒，节奏最跳`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.18);opacity:0}
          10% {opacity:1}
          100%{transform:scale(1.65);opacity:0}
        }
        @keyframes ${e}-r{
          0%  {transform:scale(.35);opacity:1}
          100%{transform:scale(2.1);opacity:0}
        }
        .${e}{transform-box:fill-box;transform-origin:center;animation:${e}-k .3s ease-out forwards}
        .${e}-ray{${E}animation:${e}-r .36s ease-out forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=``;D(8,.4).forEach(i=>{let s=r*.75,c=r*1.9;o+=`<path class="${e}-ray" d="M${(t+Math.cos(i)*s).toFixed(1)} ${(n+Math.sin(i)*s).toFixed(1)}L${(t+Math.cos(i)*c).toFixed(1)} ${(n+Math.sin(i)*c).toFixed(1)}"
              stroke="${a}" stroke-width="${(r*.24).toFixed(2)}" stroke-linecap="round"/>`;});let s=b(),c=w(e);return s.innerHTML=`<defs>
            <radialGradient id="${c}" cx="50%" cy="50%" r="50%">
              <stop offset="0" stop-color="${a}" stop-opacity="1"/>
              <stop offset=".38" stop-color="${a}" stop-opacity=".62"/>
              <stop offset="1" stop-color="${a}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle class="${e}" cx="${t}" cy="${n}" r="${(r*1.7).toFixed(1)}" fill="url(#${c})"/>
          <g class="${e}-rays">${o}</g>`,i.appendChild(s),S(s,s.querySelector(`.${e}`),900),s;}}],k=[{id:`dp-settle`,name:`落下弹定`,desc:`从上方落下并轻微回弹，有重量`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translateY(-46%) scale(.86);opacity:0}
          55% {transform:translateY(0)     scale(1.06);opacity:1}
          76% {transform:translateY(0)     scale(.97)}
          100%{transform:translateY(0)     scale(1)}
        }
        .${e}{${E}animation:${e}-k .42s cubic-bezier(.34,1.4,.6,1) both}`},{id:`dp-pop`,name:`由小胀开`,desc:`从很小弹到原尺寸，轻快`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.28);opacity:0}
          62% {transform:scale(1.14);opacity:1}
          100%{transform:scale(1)}
        }
        .${e}{${E}animation:${e}-k .34s cubic-bezier(.3,1.5,.55,1) both}`},{id:`dp-fade`,name:`淡入浮现`,desc:`透明渐显 + 极轻缩放，最安静`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.9);opacity:0}
          100%{transform:scale(1);opacity:1}
        }
        .${e}{${E}animation:${e}-k .3s ease-out both}`},{id:`dp-spin`,name:`旋入落定`,desc:`打着旋儿转进来再稳住，像陀螺停下`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:rotate(-220deg) scale(.12);opacity:0}
          56% {transform:rotate(14deg)  scale(1.1);opacity:1}
          78% {transform:rotate(-6deg)  scale(.97)}
          100%{transform:rotate(0)      scale(1)}
        }
        @keyframes ${e}-tk{0%{transform:rotate(-200deg) scale(.4);opacity:.8}100%{transform:rotate(60deg) scale(1.35);opacity:0}}
        .${e}{${E}animation:${e}-k .54s cubic-bezier(.3,1.2,.5,1) both}
        .${e}-tr{${E}animation:${e}-tk .6s cubic-bezier(.3,1.15,.5,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b();return o.innerHTML=`<circle class="${e}-tr" cx="${t}" cy="${n}" r="${(r*1.25).toFixed(1)}"
              fill="none" stroke="${a}" stroke-width="${(r*.16).toFixed(2)}"
              stroke-dasharray="${(r*1.1).toFixed(1)} ${(r*6).toFixed(1)}" opacity=".75"/>`,x(i,o),S(o,o.querySelector(`circle`),1100),o;}},{id:`dp-flip`,name:`翻面落定`,desc:`像硬币翻正一样从侧面摊平，另有风味`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scaleX(.05) scaleY(1.09);opacity:.18}
          42% {transform:scaleX(1.13) scaleY(.93);opacity:1}
          66% {transform:scaleX(.94)  scaleY(1.03)}
          100%{transform:scaleX(1)    scaleY(1)}
        }
        .${e}{${E}animation:${e}-k .46s cubic-bezier(.3,1.1,.45,1) both}`},{id:`dp-squash`,name:`弹压落定`,desc:`砸下来被压扁再弹回，卡通式的手感`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translateY(-62%) scale(1.5,.74);opacity:0}
          46% {transform:translateY(0)    scale(1.3,.7);opacity:1}
          64% {transform:translateY(0)    scale(.9,1.15)}
          82% {transform:translateY(0)    scale(1.05,.97)}
          100%{transform:translateY(0)    scale(1,1)}
        }
        @keyframes ${e}-wk{0%{transform:scale(.3);opacity:.9}100%{transform:scale(2.3);opacity:0}}
        .${e}{${E}animation:${e}-k .52s cubic-bezier(.3,1.08,.4,1) both}
        .${e}-w{${E}animation:${e}-wk .5s cubic-bezier(.16,.84,.44,1) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b();return o.innerHTML=`<ellipse class="${e}-w" cx="${t}" cy="${(n+r*.5).toFixed(1)}"
              rx="${(r*1.2).toFixed(1)}" ry="${(r*.42).toFixed(1)}"
              fill="none" stroke="${a}" stroke-width="${(r*.2).toFixed(2)}" opacity=".85"/>`,x(i,o),S(o,o.querySelector(`ellipse`),1e3),o;}},{id:`dp-fall`,name:`坠落入定`,desc:`从天而降 + 落地扬尘，最有分量`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translateY(-330%) scale(.72);opacity:0}
          14% {opacity:1}
          60% {transform:translateY(0) scale(1.16,.86)}
          79% {transform:translateY(0) scale(.93,1.07)}
          100%{transform:translateY(0) scale(1,1)}
        }
        @keyframes ${e}-dk{0%{transform:scale(.3);opacity:.85}100%{transform:scale(2.1);opacity:0}}
        @keyframes ${e}-pk{0%{transform:translate(0,0) scale(1);opacity:.9}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
        .${e}{${E}animation:${e}-k .6s cubic-bezier(.42,0,.34,1.24) both}
        .${e}-d{${E}animation:${e}-dk .5s cubic-bezier(.16,.84,.44,1) .3s forwards;opacity:0}
        .${e}-p{${E}animation:${e}-pk .55s ease-out forwards;opacity:0}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b(),s=`<ellipse class="${e}-d" cx="${t}" cy="${(n+r*.62).toFixed(1)}"
              rx="${(r*1.1).toFixed(1)}" ry="${(r*.34).toFixed(1)}"
              fill="none" stroke="${a}" stroke-width="${(r*.16).toFixed(2)}"/>`;for(let i=0;i<6;i+=1){let o=i<3?-1:1,c=i%3;s+=`<circle class="${e}-p" cx="${t.toFixed(1)}" cy="${(n+r*.6).toFixed(1)}"
                  r="${(r*(.1+c*.05)).toFixed(2)}" fill="${a}"
                  style="--dx:${(o*r*(1.1+c*.5)).toFixed(1)}px;--dy:${(-r*(.25+c*.2)).toFixed(1)}px;animation-delay:${(.3+c*.04).toFixed(2)}s"/>`;}return o.innerHTML=s,x(i,o),S(o,o.querySelector(`.${e}-d`),1300),o;}},{id:`dp-arc`,name:`抛入落定`,desc:`被斜着甩进来，带一点旋转的惯性`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translate(-98%,-98%) rotate(-165deg) scale(.42);opacity:0}
          58% {transform:translate(0,0) rotate(0) scale(1.12);opacity:1}
          78% {transform:translate(0,0) rotate(0) scale(.95)}
          100%{transform:translate(0,0) rotate(0) scale(1)}
        }
        .${e}{${E}animation:${e}-k .58s cubic-bezier(.24,1.05,.4,1) both}`},{id:`dp-jelly`,name:`果冻颤定`,desc:`弹到位后来回抖几下，很调皮`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:scale(.2);opacity:0}
          34% {transform:scale(1.26);opacity:1}
          50% {transform:scale(.85,1.17)}
          64% {transform:scale(1.13,.9)}
          78% {transform:scale(.94,1.05)}
          90% {transform:scale(1.03,.98)}
          100%{transform:scale(1,1)}
        }
        .${e}{${E}animation:${e}-k .66s cubic-bezier(.3,1.25,.5,1) both}`},{id:`dp-slide`,name:`侧滑入位`,desc:`从右边滑进来、蹭两下停住`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:translateX(130%) scale(.82);opacity:0}
          58% {transform:translateX(-7%) scale(1.05);opacity:1}
          79% {transform:translateX(4%)  scale(.99)}
          100%{transform:translateX(0)   scale(1)}
        }
        .${e}{${E}animation:${e}-k .5s cubic-bezier(.28,1.1,.45,1) both}`},{id:`dp-spiral`,name:`螺旋收束`,desc:`从大到小拧着收进来，最戏剧化`,css:e=>`
        @keyframes ${e}-k{
          0%  {transform:rotate(540deg) scale(2.5);opacity:0}
          26% {opacity:1}
          70% {transform:rotate(22deg) scale(.9)}
          100%{transform:rotate(0) scale(1)}
        }
        @keyframes ${e}-sk{0%{transform:rotate(380deg) scale(1.9);opacity:.75}100%{transform:rotate(-40deg) scale(.55);opacity:0}}
        .${e}{${E}animation:${e}-k .68s cubic-bezier(.26,.9,.34,1.06) both}
        .${e}-s{${E}animation:${e}-sk .68s cubic-bezier(.26,.9,.34,1.06) forwards}`,spawn:(e,{x:t,y:n,r,host:i,accent:a})=>{let o=b();o.innerHTML=`
          <circle class="${e}-s" cx="${t}" cy="${n}" r="${(r*1.5).toFixed(1)}" fill="none"
            stroke="${a}" stroke-width="${(r*.12).toFixed(2)}"
            stroke-dasharray="${(r*.9).toFixed(1)} ${(r*4).toFixed(1)}" opacity=".75"/>
          <circle class="${e}-s" cx="${t}" cy="${n}" r="${(r*2.1).toFixed(1)}" fill="none"
            stroke="${a}" stroke-width="${(r*.08).toFixed(2)}"
            stroke-dasharray="${(r*.7).toFixed(1)} ${(r*3).toFixed(1)}" opacity=".5"
            style="animation-delay:.1s"/>`,x(i,o);let s=o.querySelectorAll(`circle`);return S(o,s[s.length-1],1200),o;}},{id:`dp-flash`,name:`闪白定格`,desc:`先亮一下再定住，节奏最跳`,css:e=>`
        @keyframes ${e}-k{
          0%  {opacity:0;transform:scale(1.75)}
          20% {opacity:1;transform:scale(1.06)}
          38% {opacity:.3;transform:scale(1.24)}
          58% {opacity:1;transform:scale(.95)}
          100%{opacity:1;transform:scale(1)}
        }
        .${e}{${E}animation:${e}-k .5s ease-out both}`}],A=e=>({...e,css:t=>`${e.css(t)}\n@media(prefers-reduced-motion:reduce){[class*="${t}"]{animation:none!important}}`}),e(`i`,O),e(`n`,k),e(`r`,O.map(A)),e(`t`,k.map(A));}};});})();