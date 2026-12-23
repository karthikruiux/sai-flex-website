import {stage,cl,mix,ss} from './v4-scene.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('#stage'),svc=$('#services'),items=$$('.sv article'),pr=$('#process'),track=$('.tk'),ink=$('.tk.ink'),ind=$$('.in li button'),qs=$('#quote'),tool=$('.tool'),bg=$('.bg'),nums=$$('.nu b');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),COL=['#ffc60b','#00a3dc','#101216','#ffc60b','#d5dade','#e5007e','#ffffff'].map(hex);
let S3=null,G={},shop='';const top=e=>{let t=0;while(e){t+=e.offsetTop;e=e.offsetParent}return t};
const measure=()=>{const h=innerHeight;G={h,w:innerWidth,sv:top(svc),svh:svc.offsetHeight,pr:top(pr),prh:pr.offsetHeight,tw:track.scrollWidth,q:top(qs),qh:qs.offsetHeight,wk:top($('#work')),ind:ind.map(b=>top(b)+b.offsetHeight/2)};if(S3){const b=cv.getBoundingClientRect();if(b.width!=G.cw||b.height!=G.ch){G.cw=b.width;S3.size(b.width,b.height)}}};
/* the word stretches with your scroll: width axis of the typeface */
const wd=(e,v)=>{const n=Math.round(v);if(e._w!=n){e._w=n;e.style.fontStretch=n+'%'}};
let y=scrollY,ly=0,M={x:0,y:0},C={x:0,y:0},push=null,cur=-1,hold=null;
const paint=(now,still)=>{const {h}=G,d0=G.sv,step=(G.svh-h)/6,u=cl((y-(d0-h))/h);
const s=(y-d0)/step-.5,S={hero:u,step:cl(s,-.5,5.55),end:cl((y-(G.q-h))/h),still};
/* backdrop floods from one ink to the next */
let c;if(S.end>0)c=COL[0];else{const f=cl(s+1,0,6);const i=u<1?0:Math.floor(f+.5),a=u<1?ss(.35,.85,u):0;c=u<1?COL[0].map((v,k)=>mix(v,COL[1][k],a)):(()=>{const g=cl(s,0,5),j=Math.floor(g),t=ss(.38,.62,g-j);return COL[j+1].map((v,k)=>mix(v,COL[Math.min(6,j+2)][k],t))})()}
bg.style.background=`rgb(${c.map(Math.round)})`;
const n=u<1?-1:cl(Math.round(s),0,5);if(n!=cur){cur=n;items.forEach((e,i)=>{e.classList.toggle('on',i==n);e.inert=i!=n});root.dataset.s=n}
if(n>=0){const t=cl(s-n,-.5,.5);wd($('h3',items[n]),still?110:mix(150,60,Math.abs(t)*2>.4?(Math.abs(t)*2-.4)/.6:0))}
const vis=y<G.wk+4||S.end>0;cv.style.visibility=bg.style.visibility=vis?'':'hidden';tool.classList.toggle('off',y>G.wk-h*.75||false);
if(vis&&S3){S3.draw(S,now,C.x,C.y,S.hero<1||S.end>0?push:null);push=null}
/* process: a strip runs through the print head */
if(y>G.pr-h&&y<G.pr+G.prh){const p=cl((y-G.pr)/(G.prh-h)),x=G.w*.5-p*G.tw;const X=rm?0:x;track.style.transform=ink.style.transform=`translate3d(${X}px,0,0)`;ink.style.clipPath=rm?'':`inset(-10% ${G.tw-cl(G.w*.5-X,0,G.tw)}px -10% -2px)`;$('.hd4').style.transform=`translate3d(0,${Math.sin(p*70)*G.h*.3}px,0)`}
/* industries: the row nearest the middle stretches to full width */
if(!rm)ind.forEach((e,i)=>{const k=1-cl(Math.abs(G.ind[i]-y-h/2)/(h*.42));if(!e.matches(':hover,:focus-visible'))wd(e.firstElementChild,50+k*k*(G.w<1024?62:100))});
};
let run=false,last=0;const tick=now=>{const dt=Math.min(100,Math.max(8,now-last));last=now;const d=scrollY-y;y+=Math.abs(d)>innerHeight*1.5?d:d*(1-Math.exp(-dt/85));if(Math.abs(d)<.3)y=scrollY;for(const k in C)C[k]+=(M[k]-C[k])*(1-Math.exp(-dt/140));paint(now);const live=y<G.wk||y>G.q-innerHeight;if(!document.hidden&&(live||y!=scrollY))requestAnimationFrame(tick);else run=false};
const kick=()=>{if(rm){y=scrollY;requestAnimationFrame(t=>paint(t,true));return}if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}};
addEventListener('scroll',kick,{passive:true});addEventListener('visibilitychange',kick);let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{measure();kick()},60)}).observe(document.body);
/* pointer: tilt products, blow or grab the sheet */
const nd=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2]};let lp=null;
addEventListener('pointermove',e=>{if(!S3||rm)return;const[a,b]=nd(e);if(e.pointerType!='touch'){M.x=a;M.y=b}const q=S3.pick(a,b);if(!q)return;if(hold)S3.grab(q);if(lp){const vx=cl(q.x-lp.x,-1,1),vy=cl(q.y-lp.y,-1,1);push={...q,vx,vy,s:Math.hypot(vx,vy)}}lp=q},{passive:true});
addEventListener('pointerdown',e=>{if(!S3||rm||e.pointerType=='touch'||e.button||e.target.closest('a,button,input,select,form,.tool,header'))return;if(!(cur<0&&y<G.sv||y>G.q-G.h*.4))return;const q=S3.pick(...nd(e));if(q&&S3.grab(q)){hold=1;root.classList.add('grab');e.preventDefault()}});
addEventListener('pointerup',()=>{if(hold){hold=null;S3.grab(null);root.classList.remove('grab')}});addEventListener('touchstart',()=>{lp=null},{passive:true});
/* your name on everything */
const inp=$('#shop');let tt;const setName=v=>{shop=v.trim().slice(0,22);$$('[data-shop]').forEach(e=>e.textContent=shop||'Sai Flex');S3&&S3.set(shop,null,true);kick()};
inp.addEventListener('input',()=>{clearTimeout(tt);tt=setTimeout(()=>{setName(inp.value);if(S3&&!rm)S3.gust()},140)});tool.addEventListener('submit',e=>{e.preventDefault();setName(inp.value);inp.blur();if(scrollY<G.sv-20)scrollTo({top:G.sv+(G.svh-G.h)/12,behavior:rm?'auto':'smooth'})});
$$('.sw input').forEach(b=>b.onchange=()=>{S3&&S3.set(null,+b.value,true);kick();if(S3&&!rm)S3.gust()});
/* menu, dialogs, quote */
const nav=$('nav'),mb=$('#mb');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.focus()}});
const f=$('#qf');let industry='';document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(t&&t.matches('nav a')){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}if(!t)return;if(t.dataset.d)$('#d-'+t.dataset.d).showModal();if(t.matches('.cx'))t.closest('dialog').close();
if(t.dataset.go!=null){e.preventDefault();scrollTo({top:G.sv+(G.svh-G.h)*(+t.dataset.go+.5)/6,behavior:rm?'auto':'smooth'})}
if(t.dataset.svc||t.dataset.ind){e.preventDefault();if(t.dataset.svc)f.service.value=t.dataset.svc;if(t.dataset.ind){industry=t.dataset.ind;$('.for').textContent='For: '+industry}qs.scrollIntoView({behavior:rm?'auto':'smooth',block:'end'});f.name.focus({preventScroll:true})}});
f.onsubmit=e=>{e.preventDefault();const m=['Hi Sai Flex, I need a quote.','Name: '+f.name.value,'Phone: '+f.phone.value,'Service: '+f.service.value];if(industry)m.push('Industry: '+industry);if(shop)m.push('Name on the print: '+shop);open(f.dataset.wa+'?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')};
/* posters: drag the wall */
const rail=$('.rail');let dr=null;rail.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'||e.button)return;dr={x:e.clientX,s:rail.scrollLeft}});addEventListener('pointermove',e=>{if(dr){rail.scrollLeft=dr.s-(e.clientX-dr.x);rail.classList.add('dr')}});addEventListener('pointerup',()=>{dr=null;rail.classList.remove('dr')});
const sway=()=>{const v=cl((rail.scrollLeft-(rail._l||0))*.35,-14,14);rail._l=rail.scrollLeft;rail.style.setProperty('--v',v+'deg');clearTimeout(rail._t);rail._t=setTimeout(()=>rail.style.setProperty('--v','0deg'),70)};if(!rm)rail.addEventListener('scroll',sway,{passive:true});
$$('.wk .ar').forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*rail.clientWidth*.6,behavior:rm?'auto':'smooth'}));
/* review cards can be thrown around */
if(!rm)$$('.rv li').forEach(li=>{let a=null,p=[0,0];li.addEventListener('pointerdown',e=>{if(e.pointerType=='touch')return;a=[e.clientX-p[0],e.clientY-p[1]];li.setPointerCapture(e.pointerId);li.style.zIndex=9});li.addEventListener('pointermove',e=>{if(!a)return;p=[e.clientX-a[0],e.clientY-a[1]];li.style.setProperty('--x',p[0]+'px');li.style.setProperty('--y',p[1]+'px')});li.addEventListener('pointerup',()=>a=null)});
if(!rm){root.classList.add('mo');const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in-v')),{threshold:.2});$$('.nu li,.rv ul,.nu,.wk h2,.rv h2').forEach(e=>io.observe(e))}
const boot=()=>{try{S3=stage(cv,{phone:cv.dataset.phone});root.classList.add('gl')}catch(e){root.classList.add('nogl');console.warn('3D unavailable',e.message)}measure();if(S3)S3.set();y=scrollY;kick()};
Promise.race([Promise.all(['900 extra-expanded 40px Anybody','900 40px Anybody','700 20px Anybody'].map(k=>document.fonts.load(k))),new Promise(r=>setTimeout(r,2500))]).then(boot,boot);
