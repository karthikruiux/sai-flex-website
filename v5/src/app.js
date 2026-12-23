import {world,cl,mix,ss} from './world.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('#world'),steps=$$('#services article'),ps=$$('#process li'),jobs=$$('.jobs button'),q=$('#quote'),f=$('#qf');
let X=null,G=null,y=scrollY,trail=[],job=-1,look={x:0,y:0,s:1},drag=null,vis=true;const top=e=>e.getBoundingClientRect().top+scrollY;
/* where the camera stands: focus point, how wide the view is */
const HOME={f:[-4.4,3,-1],s:16.5},SV=[{f:[-17.6,5.4,-1],s:12.5,gx:-2.5},{f:[-4.4,3.6,-.5],s:10.5,gx:8},{f:[-1.4,2.4,2],s:11.5,gx:13},{f:[10.4,4.6,-2.5],s:13,gx:26.5},{f:[21.6,4.4,-1],s:12.5,gx:34},{f:[31.2,2.6,0],s:11.5,gx:43}];
const JOB=[[-11.1,3,-1],[41.3,4.6,-1],[-4.4,3.2,-1],[2.8,2.4,-1],[21.6,3.4,-1],[-26,5,-1]];
const PR={f:[0,3.9,38.5],s:10.5},SH={f:[0,3.2,79],s:11.5};
const measure=()=>{const h=innerHeight,sv=$('#services'),pr=$('#process');X&&X.size(cv.clientWidth,cv.clientHeight);const a=top(sv),b=(sv.offsetHeight-h)/6,w=top($('#work')),p=top(pr),pb=(pr.offsetHeight-h)/5;
G={h,sv:a,sb:b,wk:w,wh:$('#work').offsetHeight,pr:p,pb,ind:top($('#industries')),co:top($('.proof')),q:top(q),end:root.scrollHeight-h};
G.stops=[{y:0,...HOME,gx:-32,t:0},...SV.map((s,i)=>({y:a+b*(i+.5),...s,t:i+1})),{y:w,f:[5.5,3,0],s:33,gx:95,t:7},{y:p+pb*.4,...PR,gx:95,t:8},{y:p+pb*4.7,...PR,gx:95,t:9},{y:G.ind,...SH,gx:95,t:10}]};
const state=()=>{const S=G.stops;let i=0;while(i<S.length-2&&y>S[i+1].y)i++;const A=S[i],B=S[i+1],k=cl((y-A.y)/(B.y-A.y)),t=rm?Math.round(k):ss(.14,.8,k),T=A.t+k;
const st={f:A.f.map((v,j)=>mix(v,B.f[j],t)),s:mix(A.s,B.s,t)*(1+Math.sin(t*Math.PI)*(i&&i<7?.14:0)),gx:rm?95:mix(A.gx,B.gx,ss(.1,.95,k)),px:.67,py:.41,night:0,still:rm,gan:!rm&&y<G.wk-G.h*.15};
const near=n=>rm?1:ss(n-.62,n-.04,T);st.flex=near(1);st.sign=T<1?1:rm?1:ss(1.45,1.9,T);st.van=rm?.85:ss(2.1,3.35,T)*.97;st.wall=near(4)*1.02;st.moda=rm||T<4?1:cl((T-4.35)/.62);if(!rm&&T<4)st.moda=0;st.vin=rm?1:cl((T-5.4)/.55);
if(T<.98&&!rm){st.moda=1;st.vin=1;st.wall=1}
st.proc=rm?1.7:cl((y-G.pr)/G.pb,0,5);if(rm)st.proc=[.7,1.6,2.7,3.7,4.6][cl(Math.floor((y-G.pr)/G.pb),0,4)];st.zone=y>G.pr-G.h*.4&&y<G.ind-G.h*.4?1:0;
if(X&&X.phone){st.px=.5;st.py=.36;if(T>.5&&T<6.4)st.gx+=2.5}
const w=1-cl(Math.abs(y-G.wk)/(G.h*.6));if(w>0){const j=job>=0?JOB[job]:[5.5,3,0],m=ss(0,1,w);for(let n=0;n<3;n++)st.f[n]=mix(st.f[n],look['xyz'[n]]??j[n],m);st.s=mix(st.s,look.s,m);if(!(X&&X.phone)){st.px=mix(st.px,job<0?.52:.6,m);st.py=mix(st.py,.43,m)}}
if(y>G.q-G.h*1.1){const k=ss(0,.9,(y-(G.q-G.h*.8))/(G.h*1.1));Object.assign(st,{f:[mix(6,-1.5,k),3.2,0],s:mix(30,23,k),gx:95,night:rm?1:ss(.35,.8,k),px:X&&X.phone?.5:.38,py:X&&X.phone?.2:.4,gan:false,flex:1,sign:1,wall:1,moda:1,vin:1,van:.8,zone:0})}
return st};
const LK={x:5.5,y:3,z:0,s:33};Object.assign(look,LK);let goal={...LK};
let last=0,run=false;const frame=now=>{const dt=cl(now-last,8,100);last=now;const d=scrollY-y;y+=rm||Math.abs(d)>G.h*2.2?d:d*(1-Math.exp(-dt/110));if(Math.abs(d)<.3)y=scrollY;for(const k in goal)look[k]+=(goal[k]-look[k])*(rm?1:1-Math.exp(-dt/210));
const st=state();vis=y<G.co||y>G.q-G.h;cv.style.visibility=vis?'':'hidden';
const s=y<G.sv-G.h*.45?-1:y>G.sv+G.sb*6+G.h*.35?6:cl(Math.floor((y-G.sv)/G.sb),0,5);steps.forEach((e,i)=>{const o=i==s;if(o!=e.o){e.o=o;e.classList.toggle('on',o);e.inert=!o}});
const p=cl(Math.floor((y-G.pr)/G.pb),0,4);ps.forEach((e,i)=>{e.classList.toggle('on',i==p);e.toggleAttribute('aria-current',i==p)});
let n=0;if(vis&&X)n=X.draw(st,now,rm?null:trail);trail=[];root.classList.toggle('night',n>.5);
if(!rm&&!document.hidden&&(vis||y!=scrollY)||rm&&Math.abs(look.x-goal.x)>.01)requestAnimationFrame(frame);else run=false};
const kick=()=>{if(!run&&G){run=true;last=performance.now();requestAnimationFrame(frame)}};
addEventListener('scroll',kick,{passive:true});document.addEventListener('visibilitychange',kick);let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{measure();kick()},60)}).observe(document.body);
/* pointer inks the drawing */
let lp=null;const ink=e=>{const a=e.clientX/cv.clientWidth,b=e.clientY/cv.clientHeight;if(lp){const n=cl(Math.ceil(Math.hypot(a-lp[0],b-lp[1])*40),1,12);for(let i=1;i<=n;i++)trail.push([mix(lp[0],a,i/n),mix(lp[1],b,i/n)])}else trail.push([a,b]);if(trail.length>40)trail.splice(0,trail.length-40);lp=[a,b]};
if(!rm){addEventListener('pointermove',e=>{ink(e)},{passive:true});addEventListener('touchmove',e=>ink({clientX:e.touches[0].clientX,clientY:e.touches[0].clientY}),{passive:true});addEventListener('touchstart',()=>lp=null,{passive:true})}
/* work: pick a job, or drag the street */
const setJob=i=>{job=job==i?-1:i;jobs.forEach((b,n)=>b.setAttribute('aria-pressed',n==job));goal=job<0?{...LK}:{x:JOB[job][0],y:JOB[job][1],z:JOB[job][2],s:15};kick()};jobs.forEach((b,i)=>b.onclick=()=>setJob(i));
const wk=$('#work');wk.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'||e.button||e.target.closest('button,a'))return;drag=[e.clientX,goal.x];wk.classList.add('drag');e.preventDefault()});addEventListener('pointermove',e=>{if(!drag)return;goal={...goal,s:Math.min(goal.s,24),x:cl(drag[1]-(e.clientX-drag[0])*goal.s/innerWidth*2.4,-27,42)};kick()});addEventListener('pointerup',()=>{drag=null;wk.classList.remove('drag')});
/* industries: the shop is repainted for the trade you point at */
const tr=$$('.trades button');let cur=-1;const trade=i=>{if(i==cur||!X)return;cur=i;const b=tr[i];tr.forEach((e,n)=>e.setAttribute('aria-pressed',n==i));X.setTrade(b.dataset.ind,b.dataset.c,b.dataset.b,JSON.parse(b.dataset.i));$('#tq').dataset.ind=b.dataset.ind;$('#tq').textContent='Quote for '+b.dataset.ind.toLowerCase();kick()};
tr.forEach((b,i)=>{b.onclick=()=>trade(i);b.onpointerenter=e=>{if(e.pointerType=='mouse')trade(i)};b.onfocus=()=>trade(i)});
/* menu, dialogs, quote */
const nav=$('nav'),mb=$('#mb'),shut=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){shut();mb.focus()}});
let ind='';document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(!t)return;if(t.closest('nav'))shut();if(t.dataset.d)$('#d-'+t.dataset.d).showModal();if(t.matches('.cx'))t.closest('dialog').close();
if(t.hash=='#services'){e.preventDefault();scrollTo({top:G.sv+G.sb*.5,behavior:rm?'auto':'smooth'})}
if(t.dataset.svc!=null||t.id=='tq'){e.preventDefault();if(t.dataset.svc)f.service.value=t.dataset.svc;if(t.dataset.ind){ind=t.dataset.ind;$('.for').textContent='Industry: '+ind}q.scrollIntoView({behavior:rm?'auto':'smooth',block:'end'});f.name.focus({preventScroll:true})}});
f.onsubmit=e=>{e.preventDefault();const m=['Hi Sai Flex, I need a quote.','Name: '+f.name.value,'Phone: '+f.phone.value,'Service: '+f.service.value];if(ind)m.push('Industry: '+ind);open(f.dataset.wa+'?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')};
const img=s=>new Promise(d=>{const i=new Image();i.onload=()=>d(i);i.onerror=()=>d(null);i.src=s});
(async()=>{const fonts=Promise.all(['800 expanded 100px "Anek Telugu"','800 100px "Anek Telugu"','800 condensed 100px "Anek Telugu"'].map(k=>document.fonts.load(k)));const [logo,logoLight]=await Promise.all([img(cv.dataset.a+'logo.webp'),img(cv.dataset.a+'logo-light.webp'),Promise.race([fonts,new Promise(d=>setTimeout(d,2500))]).catch(()=>{})]);
try{X=await world(cv,{logo,logoLight,shot:window.SHOT});root.classList.add('gl')}catch(e){root.classList.add('nogl');console.warn('3D unavailable:',e.message)}
measure();y=scrollY;if(X)trade(0);kick();
/* until someone moves a pointer, a slow pass shows what the ink does */
if(!rm&&X){let t0=performance.now(),me=false;addEventListener('pointermove',()=>me=true,{once:true});const demo=now=>{const t=(now-t0)/1000;if(me||scrollY>40||t>9)return;if(t>.7){const k=(t-.7)/2.6;trail.push(X.phone?[.5+Math.sin(k*2.4)*.42,.36+Math.sin(k*3.1)*.16]:[.68+Math.sin(k*2.2-1.4)*.3,.42+Math.sin(k*2.2-1.4)*.24+Math.cos(k*3.3)*.06])}requestAnimationFrame(demo)};requestAnimationFrame(demo)}})();
