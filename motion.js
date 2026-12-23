// Motion layer: nothing here changes the resting design. Runs only when <html> has .mo.
(()=>{const root=document.documentElement;if(!root.classList.contains('mo'))return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],wide=matchMedia('(min-width:1024px)'),fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),out=t=>1-(1-t)**3,set=(e,o)=>{for(const k in o)e.style.setProperty(k,o[k])},el=(c,p)=>{const d=document.createElement('div');d.className=c;d.setAttribute('aria-hidden','true');p.append(d);return d};

/* headings split at their line breaks */
$$('main h1,main h2').forEach(h=>{h.innerHTML=h.innerHTML.split(/<br[^>]*>/).map((l,i)=>`<span class="ln" style="--n:${i}"><span>${l}</span></span>`).join(' ')});
const hero=$('.hero'),h1=$('h1'),st=$('.st');
const rise=[...$$('.hero .eye,.hero p.t,.hero .cta,.ft li'),...$$('.tr p,.cl li,.tr .more')];rise.forEach((e,i)=>{e.classList.add('rise');e.style.setProperty('--n',e.closest('.tr')?i%9:i+3)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in-v');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});

const trio=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){rise.forEach(e=>e.closest('.tr')&&e.classList.add('in-v'));trio.disconnect()}});

/* numbers count up, ending on the exact text in the page */
const count=()=>{[$('.st .r'),...$$('.st b')].forEach(b=>{const n=[...b.childNodes].reverse().find(x=>x.nodeType==3&&x.data.trim()),m=n&&n.data.match(/^(\s*)([\d.]+)(.*)$/);if(!m)return;const end=n.data,v=+m[2],dp=(m[2].split('.')[1]||'').length,t0=performance.now();const f=t=>{const k=cl((t-t0)/1500);n.data=k<1?m[1]+(v*out(k)).toFixed(dp)+m[3]:end;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})};

/* hero photo in depth: WebGL parallax, windows light up, sign flickers on */
let gl3=null;(()=>{const pic=$('.hero .pic'),cv=document.createElement('canvas');cv.className='gl';cv.setAttribute('aria-hidden','true');const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return;
const A=window.SAI_HERO||['assets/hero.webp','assets/hero-depth.png'];
Promise.all(A.map(u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u}))).then(im=>{
const V='attribute vec2 a;varying vec2 v;uniform vec4 c;void main(){v=c.xy+(a*vec2(.5,-.5)+.5)*c.zw;gl_Position=vec4(a,0.,1.);}',
F=`precision highp float;varying vec2 v;uniform sampler2D t,d;uniform vec2 m;uniform float s,w,p,z;
void main(){vec2 u=v;float mk=smoothstep(.0,1.,texture2D(d,v).b);vec2 o=vec2(0.);
for(int i=0;i<5;i++){float h=texture2D(d,v+o).r;o=(h-.42)*(m*vec2(.052,.034)+(v-vec2(.7,.45))*-z*.1)*mk;}
u=clamp(v+o,.002,.998);vec3 c=texture2D(t,u).rgb;vec4 k=texture2D(d,u);
float lum=dot(c,vec3(.3,.59,.11)),sg=k.g*smoothstep(.22,.6,lum);
float warm=smoothstep(1.15,1.9,c.r/(c.b+.06))*smoothstep(.1,.35,lum)*(1.-k.g)*mk;
float on=smoothstep(0.,.12,w*1.3-u.x-.08+.1*sin(floor(u.x*22.)*7.3));
c*=mix(1.,.16+.84*on,warm);c*=mix(1.,.1+.9*s,sg);
c+=vec3(1.,.72,.25)*k.g*(1.-sg)*s*.035;
vec2 q=(v-(vec2(.5)+m*.5))*vec2(1.31,1.);c+=c*vec3(1.,.8,.45)*p*exp(-dot(q,q)*14.)*1.1*mk;
gl_FragColor=vec4(c,1.);}`;
const pr=g.createProgram();[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]].forEach(([k,s])=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(pr,o)});g.linkProgram(pr);g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);g.useProgram(pr);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
im.forEach((i,n)=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(x=>g.texParameteri(g.TEXTURE_2D,...x))});
const U=n=>g.getUniformLocation(pr,n);g.uniform1i(U('t'),0);g.uniform1i(U('d'),1);const L={m:U('m'),s:U('s'),w:U('w'),p:U('p'),c:U('c'),z:U('z')};
const S={mx:0,my:0,s:1,w:1,p:0,z:0};pic.append(cv);
const size=()=>{const b=pic.getBoundingClientRect(),r=Math.min(devicePixelRatio,2);cv.width=Math.max(2,pic.offsetWidth*r);cv.height=Math.max(2,pic.offsetHeight*r);g.viewport(0,0,cv.width,cv.height);wide.matches?g.uniform4f(L.c,0,0,1,1):g.uniform4f(L.c,.154,0,.846,.7356);draw()};
const draw=()=>{g.uniform2f(L.m,S.mx,S.my);g.uniform1f(L.s,S.s);g.uniform1f(L.w,S.w);g.uniform1f(L.p,S.p);g.uniform1f(L.z,S.z);g.drawArrays(g.TRIANGLES,0,3)};
size();new ResizeObserver(size).observe(pic);cv.classList.add('on');cv.addEventListener('webglcontextlost',()=>{cv.remove();gl3=null});
gl3={S,draw};if(pending)power()}).catch(()=>cv.remove())})();
let pending=false;const power=()=>{if(!gl3){pending=true;return}pending=false;const t0=performance.now(),S=gl3.S;const f=t=>{const e=(t-t0)/1000;S.w=cl(e/1.3);const q=e-1;S.s=q<0?0:q<.07?.8:q<.2?.08:q<.28?1:q<.42?.2:q<.5?.7:q<.58?.35:1;gl3&&gl3.draw();if(e<1.7&&gl3)requestAnimationFrame(f);else S.s=S.w=1,gl3&&gl3.draw()};S.w=S.s=0;gl3.draw();requestAnimationFrame(f)};

/* intro: a print head lays the page down */
const start=()=>{root.classList.add('mo-on');h1.classList.add('in-v');rise.forEach(e=>e.closest('.tr')||io.observe(e));trio.observe($('.tr'));$$('main h2').forEach(e=>io.observe(e));setTimeout(count,350)};
let seen;try{seen=sessionStorage.sai;sessionStorage.sai=1}catch{}
if(seen||location.hash||scrollY>50){start();power()}else{const sh=el('sheet',document.body),ra=el('rail',document.body),hd=el('head',ra);hd.innerHTML='<i style="background:#00a0dc"></i><i style="background:#e5007e"></i><i style="background:#fbb404"></i><i style="background:#4a4d52"></i>';
root.classList.add('mo-on');const T=1500,t0=performance.now();let lit=false;const f=t=>{const k=cl((t-t0)/T),y=(k<.5?2*k*k:1-(2-2*k)**2/2)*(innerHeight+90)-30,x=.5-.5*Math.cos(k*Math.PI*7);sh.style.transform=`translateY(${Math.max(0,y)}px)`;ra.style.transform=`translateY(${y}px)`;hd.style.transform=`translateX(${x*(innerWidth-hd.offsetWidth)}px)`;
if(k>.3&&!lit){lit=true;start();power()}if(k<1)requestAnimationFrame(f);else{sh.remove();ra.remove()}};requestAnimationFrame(f)}

/* one scroll loop, eased, only running while something moves */
const ink=el('ink',document.body),wk=$('.wk'),roll=el('roll',wk),sc=$$('.sc a'),car=$('.car'),ol=$('.pr ol'),steps=$$('.pr li'),ind=$$('.in li button'),rv=$('.car2'),bx=$('.qt .bx'),pic=$('.hero .pic');
[...sc,...ind,bx].forEach(e=>e.classList.add('d3'));$$('.car li,.car2 li').forEach(e=>e.classList.add('d3'));$$('.pr li svg *,.in li svg *').forEach(e=>e.setAttribute('pathLength',1));
$$('.car img').forEach(i=>{const w=document.createElement('span');w.className='wim';i.replaceWith(w);w.append(i)});const img=$('.qt .bx>img'),ph=document.createElement('div');ph.className='ph';img.replaceWith(ph);ph.append(img);const drop=el('drop',ol);ol.style.position='relative';
$$('.dark').forEach(d=>d.prepend(Object.assign(document.createElement('div'),{className:'spot'})));
let y=scrollY,run=false,M={x:0,y:0,p:0},C={x:0,y:0,p:0};
const top=e=>{let t=0;while(e){t+=e.offsetTop;e=e.offsetParent}return t};let G={};
const measure=()=>{const R=e=>({t:top(e),h:e.offsetHeight});G={hero:R(hero),wk:R(wk),sc:R($('.sc')),car:R(car),ol:R(ol),in:R($('.in ul')),rv:R(rv),bx:R(bx),steps:steps.map(s=>[s.offsetLeft,s.offsetWidth,s.offsetTop]),max:Math.max(1,root.scrollHeight-innerHeight),rem:parseFloat(getComputedStyle(root).fontSize)};kick()};
const paint=()=>{const vh=innerHeight,W=wide.matches,rem=G.rem,end=cl((y/G.max-.94)/.06),pr=(o,a=.98,b=.5)=>Math.max(end,cl((vh*a-(o.t-y))/(vh*(a-b))));
ink.style.transform=`scaleX(${cl(y/G.max)})`;
if(y<G.hero.h+50){const k=cl(y/G.hero.h);if(W){pic.style.transform=`translate3d(0,${y*.22}px,0)`}else pic.style.transform='';if(gl3){gl3.S.mx=C.x;gl3.S.my=C.y+(W?0:k*1.4-.6);gl3.S.p=C.p;gl3.S.z=k;if(!pwr())gl3.draw()}
 if(fine&&W)set(st,{'--ty':C.x*5+'deg','--tx':-C.y*5+'deg'})}
sc.forEach((e,i)=>{const col=W?i:i%2,p=out(cl(pr(W?G.sc:{t:G.sc.t+e.offsetTop},1,.55)*1.7-col*(W?.14:.2)));set(e,{'--rx':(1-p)*-62+'deg','--ry':(1-p)*(W?(2.5-i)*9:0)+'deg','--dz':(1-p)*-260+'px','--dy':(1-p)*(W?9:4)*rem+'px','--oy':'100%'})});
{const o=G.wk,rev=end?o.h:cl(vh*.88-(o.t-y),0,o.h),left=o.h-rev,d=Math.min(rem*(W?5:4),left*.6+0);set(wk,{'--cut':Math.max(0,left-d/2+(left>1?2:0))+'px'});set(roll,{'--d':d+'px'});roll.style.transform=`translateY(${rev-d/2}px)`;roll.style.backgroundPosition=`0 ${rev}px`;roll.style.display=left>1&&rev>0?'':'none'}
{const p=out(pr(G.car,.9,.42)),q=(G.car.t-y)/vh;[...car.children].forEach((e,i)=>{const c=i-2.5;W?set(e,{'--ry':(1-p)*-c*24+'deg','--dz':(1-p)*(-420+Math.abs(c)*150)+'px','--dx':(1-p)*-c*3+'rem','--dy':(1-p)*7*rem+'px'}):set(e,{'--ry':(1-p)*-35+'deg','--dz':'0px','--dx':'0px','--dy':'0px'});set(e,{'--px':cl(q-.45,-.6,.6)*(i%2?10:-10)+'%'})})}
{const n=steps.length,p=pr(G.ol,.92,W?.45:.12)*n;steps.forEach((e,i)=>e.style.setProperty('--p',cl(p-i)));const i=Math.min(n-1,Math.floor(p)),k=cl(p-i),s=G.steps[i];drop.style.opacity=p>.02&&p<n-.02?1:0;W?drop.style.transform=`translate3d(${s[0]+(k*s[1])}px,${.95*rem}px,0) rotate(-45deg)`:drop.style.transform=`translate3d(${15}px,${s[2]+k*60}px,0) rotate(-45deg)`}
ind.forEach((e,i)=>{const p=out(cl(pr(W?G.in:{t:G.in.t+e.parentNode.offsetTop},.98,.6)*1.8-(W?i*.12:i%2*.2)));set(e,{'--ry':(1-p)*110+'deg','--ox':'0%','--p':cl(p*1.6-.6)})});
{const p=out(pr(G.rv,.98,.5)),w=W?(rv.children[0].offsetWidth+rem):0;[...rv.children].forEach((e,i)=>W?set(e,{'--dx':-(1-p)*i*w+'px','--rz':(1-p)*(i*5-7)+'deg','--dz':-(1-p)*i*30+'px'}):set(e,{'--dx':'0px','--rz':'0deg','--dz':'0px','--ry':(1-p)*-30+'deg'}))}
{const p=pr(G.bx,1,.55),e=out(p);set(bx,{'--rx':(1-e)*38+'deg','--dz':(1-e)*-240+'px','--dy':(1-e)*(W?4:2)*rem+'px','--oy':'0%'});set(ph,{'--py':-14+cl((G.bx.t-y)/vh)*14+'%','--sw':-40+p*150+'%'})}};
let lit0=performance.now();const pwr=()=>gl3&&(gl3.S.w<1||gl3.S.s<1);
const tick=()=>{const d=scrollY-y;y+=d*.16;if(Math.abs(d)<.4)y=scrollY;let mv=0;for(const k in C){const e=M[k]-C[k];C[k]+=e*.09;if(Math.abs(e)<.002)C[k]=M[k];else mv=1}paint();if(y!=scrollY||mv)requestAnimationFrame(tick);else run=false};
const kick=()=>{if(!run){run=true;requestAnimationFrame(tick)}};
addEventListener('scroll',kick,{passive:true});new ResizeObserver(measure).observe(document.body);addEventListener('load',measure);wide.addEventListener('change',measure);measure();

/* pointer: hero depth, card tilt, light on dark sections, magnetic buttons */
if(fine){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),p=pic.getBoundingClientRect();M.x=cl((e.clientX-p.left)/p.width*2-1,-1,1);M.y=cl((e.clientY-r.top)/r.height*2-1,-1,1);M.p=e.clientX>p.left?1:0;kick()});hero.addEventListener('pointerleave',()=>{M={x:0,y:0,p:0};kick()});
const spring=(e,f)=>{let t={},c={},on=0;const go=()=>{let m=0;for(const k in t){c[k]??=0;c[k]+=(t[k]-c[k])*.16;if(Math.abs(t[k]-c[k])>.01)m=1;else c[k]=t[k]}f(c);m?requestAnimationFrame(go):on=0};return n=>{t=n;if(!on){on=1;requestAnimationFrame(go)}}};
[...sc,...ind,...$$('.car li,.car2 li')].forEach(e=>{const s=spring(e,c=>set(e,{'--tx':c.x+'deg','--ty':c.y+'deg'})),a=e.closest('.in')?16:11;e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),x=cl((v.clientX-r.left)/r.width),z=cl((v.clientY-r.top)/r.height);set(e,{'--mx':x*100+'%','--my':z*100+'%','--gl':1});s({x:(.5-z)*a,y:(x-.5)*a})});e.addEventListener('pointerleave',()=>{e.style.setProperty('--gl',0);s({x:0,y:0})})});
$$('.dark').forEach(d=>d.addEventListener('pointermove',e=>{const r=d.getBoundingClientRect();set(d.firstChild,{'--mx':e.clientX-r.left+'px','--my':e.clientY-r.top+'px'})}));
$$('main .btn,header .btn,.circ,.ar,.up,.wa .big').forEach(e=>{const s=spring(e,c=>e.style.translate=`${c.x}px ${c.y}px`);e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();s({x:(v.clientX-r.left-r.width/2)*.22,y:(v.clientY-r.top-r.height/2)*.3})});e.addEventListener('pointerleave',()=>s({x:0,y:0}))})}

/* ink splash on every button press */
addEventListener('pointerdown',e=>{if(!e.target.closest('.btn,.circ,.ar,.go,.wa,.up'))return;['#00a0dc','#e5007e','#fbb404','#17181b'].flatMap(c=>[c,c,c]).forEach(c=>{const b=el('splat',document.body),s=5+Math.random()*11,a=Math.random()*6.28,r=40+Math.random()*70;set(b,{left:e.clientX-s/2+'px',top:e.clientY-s/2+'px',width:s+'px',height:s+'px',background:c});b.animate([{transform:'scale(.3)'},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1.1)`,offset:.6},{transform:`translate(${Math.cos(a)*r*1.1}px,${Math.sin(a)*r+34}px) scale(0)`}],{duration:620+Math.random()*250,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>b.remove()})});

/* carousel cards swing to their new places */
window.saiFlip=(ul,move)=>{const k=[...ul.children],a=new Map(k.map(e=>[e,e.offsetLeft]));move();k.forEach(e=>{const d=a.get(e)-e.offsetLeft;if(!d)return;const far=Math.abs(d)>e.offsetWidth*1.6,D=Math.sign(d);e.animate(far?[{transform:`perspective(1100px) translate3d(${-D*60}%,0,-300px) rotateY(${D*70}deg)`,opacity:0},{transform:'perspective(1100px)',opacity:1}]:[{transform:`perspective(1100px) translate3d(${d}px,0,0)`},{transform:`perspective(1100px) translate3d(${d/2}px,0,-110px) rotateY(${D*24}deg)`},{transform:'perspective(1100px)'}],{duration:620,easing:'cubic-bezier(.3,.9,.3,1)'})});kick()};
})();
