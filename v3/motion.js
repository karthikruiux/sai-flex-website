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
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
F=`precision highp float;uniform sampler2D t,d,k;uniform vec2 m,R;uniform vec4 b,c;uniform float s,w,p,z,e,q;
const vec2 C=vec2(.47,.335);
vec2 pu(vec2 x){vec2 v=(x-b.xy)/b.zw;v=C+(v-C)/z;return c.xy+v*c.zw;}
float ins(vec2 v){vec2 a=step(vec2(0.),v)*step(v,vec2(1.));return a.x*a.y;}
float dot2(vec2 x,float an,float S,float v){float cs=cos(an),sn=sin(an);vec2 r=mat2(cs,-sn,sn,cs)*x/S;float D=length(fract(r)-.5);float ra=sqrt(clamp(v,0.,1.))*.74;return 1.-smoothstep(ra-1.2/S,ra+1.2/S,D);}
vec2 ce(vec2 x,float an,float S){float cs=cos(an),sn=sin(an);vec2 r=(floor(mat2(cs,-sn,sn,cs)*x/S)+.5)*S;return mat2(cs,sn,-sn,cs)*r;}
vec3 im(vec2 x){vec2 v=pu(x);return texture2D(t,clamp(v,.002,.998)).rgb*ins(v);}
void main(){vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),v=pu(x);float inn=ins(v),mk=smoothstep(0.,1.,texture2D(d,v).b)*inn;vec2 o=vec2(0.);
for(int i=0;i<5;i++){float h=texture2D(d,v+o).r;o=(h-.42)*(m*vec2(.06,.038)-(v-C)*(1.-1./z)*.35)*mk;}
vec2 u=clamp(v+o,.002,.998);vec3 c0=texture2D(t,u).rgb*inn;vec4 K=texture2D(d,u);
float lum=dot(c0,vec3(.3,.59,.11)),sg=K.g*smoothstep(.22,.6,lum);
float warm=smoothstep(1.15,1.9,c0.r/(c0.b+.06))*smoothstep(.1,.35,lum)*(1.-K.g)*mk;
float on=smoothstep(0.,.12,w*1.3-u.x-.08+.1*sin(floor(u.x*22.)*7.3));
c0*=mix(1.,.16+.84*on,warm);c0*=mix(1.,.1+.9*s,sg);c0+=vec3(1.,.72,.25)*K.g*(1.-sg)*s*.035*inn;
vec2 l=(v-(vec2(.5)+m*.5))*vec2(1.31,1.);c0+=c0*vec3(1.,.8,.45)*p*exp(-dot(l,l)*14.)*1.1*mk;
float tr=texture2D(k,x/R).r,edge=smoothstep(.0,.55,e*1.25-length((x-b.xy-C*b.zw)/R.x)*.35);
float H=max(smoothstep(.12,.5,tr)*mk,edge);
if(H>.003){float S=mix(7.,46.,e*e)*q,sh=1.-smoothstep(.52,.97,e);vec3 A=im(ce(x,.262,S)),B=im(ce(x,1.309,S)),D=im(ce(x,0.,S)),E=im(ce(x,.785,S));
A=pow(A,vec3(.7));B=pow(B,vec3(.7));D=pow(D,vec3(.7));E=pow(E,vec3(.7));
float kk=1.-max(E.r,max(E.g,E.b));vec3 pa=vec3(1.);
pa*=mix(vec3(1.),vec3(0.,.63,.86),dot2(x,.262,S,(1.-A.r-(1.-max(A.r,max(A.g,A.b)))*.6)*sh*1.2));
pa*=mix(vec3(1.),vec3(.9,0.,.49),dot2(x,1.309,S,(1.-B.g-(1.-max(B.r,max(B.g,B.b)))*.6)*sh*1.2));
pa*=mix(vec3(1.),vec3(1.,.75,.02),dot2(x,0.,S,(1.-D.b-(1.-max(D.r,max(D.g,D.b)))*.4)*sh*1.4));
pa*=mix(vec3(1.),vec3(.045),dot2(x,.785,S,kk*sh));c0=mix(c0,pa,H);}
gl_FragColor=vec4(c0,1.);}`;
const pr=g.createProgram();[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]].forEach(([k,s])=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(pr,o)});g.linkProgram(pr);g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);g.useProgram(pr);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const tr=document.createElement('canvas');tr.width=192;tr.height=108;const tc=tr.getContext('2d');tc.fillRect(0,0,192,108);[...im,tr].forEach((i,n)=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(x=>g.texParameteri(g.TEXTURE_2D,...x))});
const U=n=>g.getUniformLocation(pr,n);['t','d','k'].forEach((n,i)=>g.uniform1i(U(n),i));const L={};['m','s','w','p','c','z','b','R','e','q'].forEach(n=>L[n]=U(n));
const S={mx:0,my:0,s:1,w:1,p:0,z:1,e:0};hero.prepend(cv);let r=1;
const size=()=>{const W=wide.matches;r=Math.min(devicePixelRatio,W?1.5:2);const st=$('.stage'),h=W?st.offsetHeight:pic.offsetHeight,wd=W?hero.offsetWidth:pic.offsetWidth;let x=0,y=0,q=pic;if(W)while(q&&q!==hero){x+=q.offsetLeft;y+=q.offsetTop;q=q.offsetParent}
if(W)y-=pic.offsetHeight/2;else pic.append(cv);if(W&&cv.parentNode!=hero)hero.prepend(cv);cv.style.height=h+'px';cv.width=Math.max(2,wd*r);cv.height=Math.max(2,h*r);g.viewport(0,0,cv.width,cv.height);g.uniform2f(L.R,cv.width,cv.height);g.uniform4f(L.b,x*r,y*r,pic.offsetWidth*r,pic.offsetHeight*r);g.uniform1f(L.q,r);W?g.uniform4f(L.c,0,0,1,1):g.uniform4f(L.c,.154,0,.846,.7356);draw()};
const draw=()=>{g.uniform2f(L.m,S.mx,S.my);['s','w','p','z','e'].forEach(n=>g.uniform1f(L[n],S[n]));g.drawArrays(g.TRIANGLES,0,3)};
/* ink trail under the pointer turns the photo into printed dots */
let life=0,pts=[];const trail=()=>{tc.globalCompositeOperation='source-over';tc.fillStyle='rgba(0,0,0,.035)';tc.fillRect(0,0,192,108);tc.globalCompositeOperation='lighter';pts.forEach(([x,y])=>{const a=tc.createRadialGradient(x,y,0,x,y,17);a.addColorStop(0,'rgba(255,255,255,.34)');a.addColorStop(1,'rgba(255,255,255,0)');tc.fillStyle=a;tc.fillRect(x-17,y-17,34,34)});pts=[];if(!--life){tc.globalCompositeOperation='source-over';tc.fillStyle='#000';tc.fillRect(0,0,192,108)}g.activeTexture(g.TEXTURE2);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,tr);if(!pwr())draw();if(life>0&&gl3)requestAnimationFrame(trail)};
const stamp=(cx,cy)=>{const b=cv.getBoundingClientRect();pts.push([(cx-b.left)/b.width*192,(cy-b.top)/b.height*108]);const idle=life<=0;life=110;if(idle)requestAnimationFrame(trail)};
hero.addEventListener('pointermove',e=>stamp(e.clientX,e.clientY));hero.addEventListener('touchmove',e=>stamp(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
size();new ResizeObserver(size).observe(pic);new ResizeObserver(size).observe($('.stage'));cv.classList.add('on');cv.addEventListener('webglcontextlost',()=>{cv.remove();gl3=null});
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
const HB='<span class="bk"><img src="assets/mark.webp" alt=""></span>';[...rv.children].forEach(e=>e.insertAdjacentHTML('beforeend',HB));ind.forEach(e=>e.insertAdjacentHTML('beforeend','<span class="fr"></span><span class="fl"></span><span class="ft3"></span>'));
const pins=[['.s1',2.3],['.sv',3.2],['.wk',4],['.pr',5],['.in',2.4],['.rv',2.2]].map(([s,n])=>{const e=$(s);e.classList.add('pin');e.style.setProperty('--len',n);return e});
const top=e=>{let t=0;while(e){t+=e.offsetTop;e=e.offsetParent}return t};let G={};
const measure=()=>{const W=wide.matches,R=e=>({t:top(e),h:e.offsetHeight}),hd=$('header').offsetHeight;pins.forEach(e=>e.classList.toggle('on',W));G={hd,av:innerHeight-hd,max:Math.max(1,root.scrollHeight-innerHeight),rem:parseFloat(getComputedStyle(root).fontSize),hero:R(hero),wk:R(wk),ol:R(ol),bx:{t:top($('.qt'))+bx.offsetTop,h:bx.offsetHeight},steps:steps.map(s=>[s.offsetLeft,s.offsetWidth,s.offsetTop])};
if(W){G.s=pins.map(R);const pos=(ul,o)=>[...ul.children].map(e=>{const k=o?o(e):e;return[k.offsetLeft+k.offsetWidth/2-ul.offsetWidth/2,k.offsetTop+k.offsetHeight/2-ul.offsetHeight/2,k.offsetWidth]});G.sc=pos($('.sc'));G.car=pos(car);G.rv=pos(rv)}else Object.assign(G,{sc:R($('.sc')),car:R(car),in:R($('.in ul')),rv:R(rv)});kick()};
const mixs=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
let sceneP=0;window.saiDrawScene=()=>window.saiScene&&saiScene.draw(sceneP,C.x,C.y);
/* desktop: pinned scenes. every scene ends on the plain layout and holds it */
const wideScenes=(vh,rem)=>{const pg=i=>{const o=G.s[i];return cl((y+G.hd-o.t)/Math.max(1,o.h-G.av))},near=i=>{const o=G.s[i];return y+vh>o.t-vh*.3&&y<o.t+o.h+vh*.2},ent=i=>cl((y+vh-G.s[i].t)/G.av);
/* 1 dive into the sign until the photo is ink on paper */
if(near(0)){const p=pg(0),f=sm(.02,.42,p),L=[h1,...$$('.hero .eye,.hero p.t,.hero .cta,.hero .ft')];L.forEach((e,i)=>{e.style.translate=f?`${-f*(26+i*9)*rem}px ${(i-2)*-f*3*rem}px`:'';e.style.scale=f?1+f*.7:'';e.style.opacity=f?1-f*1.15:''});st.style.translate=`${f*14*rem}px ${f*26*rem}px`;st.style.opacity=f?1-f:'';$('.tr').style.translate=`0 ${sm(0,.3,p)*8*rem}px`;
if(gl3){Object.assign(gl3.S,{mx:C.x*(1-f),my:C.y*(1-f),p:C.p*(1-f),z:1+p*p*9+p*.6,e:sm(.2,1,p)});if(!pwr())gl3.draw()}else pic.style.scale=1+p*p*5;if(fine)set(st,{'--ty':C.x*5+'deg','--tx':-C.y*5+'deg'})}
/* 2 service cards ride a turning ring, then land in their row */
if(near(1)){const p=pg(1),e=out(ent(1)),turn=(1-sm(0,.62,p))*330-(1-e)*90,Rr=35*rem;sc.forEach((c,i)=>{const t=sm(.5+i*.035,.72+i*.035,p),a=(i*60+turn)*Math.PI/180,X=Math.sin(a)*Rr,Z=(Math.cos(a)-1)*Rr*1.05+4*rem,g=G.sc[i];set(c,{'--dx':(X-g[0])*(1-t)+'px','--dz':(Z*(1-t))+'px','--dy':((1-t)*Math.sin(a*2)*1.6*rem+(1-e)*12*rem-Math.sin(t*Math.PI)*3*rem)+'px','--ry':(a*180/Math.PI%360)*(1-t)+'deg','--rx':'0deg','--fade':t>0?mixs(.62+.38*Math.cos(a),1,t):.62+.38*Math.cos(a)})})}
/* 3 the section unrolls, then you walk down a street of shopfronts */
{const o=G.s[2],q=ent(2),left=q<1?1-q:0,vis=(y+vh-o.t),gap=.16*vh*Math.min(1,left*3),rev=cl(vis-gap,0,o.h),d=left?Math.min(rem*6,gap*1.1):0;set(wk,{'--cut':left?Math.max(0,o.h-rev-d/2+2)+'px':'0px'});set(roll,{'--d':d+'px'});roll.style.transform=`translateY(${rev-d/2}px)`;roll.style.display=left&&vis>0?'':'none';
if(near(2)){const p=pg(2),n=car.children.length,walk=sm(0,1,cl(p/.68))*.55+cl(p/.68)*.45,D=46*rem,cam=walk*(n+.25)*D-(1-q)*20*rem;[...car.children].forEach((c,i)=>{const z=cam-(i+.75)*D,side=i%2?1:-1,g=G.car[i],t=sm(.66+i*.03,.84+i*.03,p),behind=z>38*rem;const X=side*19*rem,vz=behind?60*rem:z;
set(c,{'--dx':(X-g[0])*(1-t)+'px','--dy':((-g[1]-1*rem)*(1-t))+'px','--dz':vz*(1-t)+'px','--ry':-side*48*(1-t)+'deg','--rz':'0deg','--rx':'0deg','--fade':t>0?sm(0,.45,t):behind?0:cl(1.15+z/(D*3.6))*(1-sm(14*rem,36*rem,z)),'--sz':mixs(1.55,1,t),'--px':Math.sin(p*6+i)*5*(1-t)+'%'})});set(wk,{'--road':(cam%(8*rem))+'px','--ro':1-sm(.66,.84,p)});
const hd=$('.wk .hd');hd.style.opacity='';$$('.wk .ar,.wk .dots').forEach(e=>e.style.opacity=sm(.86,.95,p))}}
/* 4 five steps drive the 3D print shop */
if(near(3)){const p=pg(3),e=ent(3);sceneP=e<1?out(e)*.55:.55+cl(p/.94)*4.45;const k=cl(p/.94)*5;steps.forEach((c,i)=>{c.style.setProperty('--p',cl(k-i+(i?0:.25)));c.classList.toggle('now',p<.96&&i==Math.min(4,Math.floor(k)))});const i=Math.min(4,Math.floor(k)),s=G.steps[i];drop.style.opacity=p>.004&&p<.95?1:0;drop.style.transform=`translate3d(${s[0]+(k-i)*s[1]}px,${.95*rem}px,0) rotate(-45deg) scale(1.3)`;saiDrawScene()}
/* 5 industries rise as a small city */
if(near(4)){const p=pg(4),e=ent(4),f=sm(.42,.86,p);set($('.in ul'),{'--cx':mixs(58,0,f)+'deg','--cz':mixs(-32+p*26,0,f)+'deg','--cs':mixs(.66,1,f),'--cy':mixs(5,0,f)*rem+'px'});ind.forEach((c,i)=>{const u=sm(i*.05,.22+i*.05,p+e*.12-.05);set(c,{'--dz':(u*(7+(i*37%5)*2.6)*rem)*(1-f)+'px','--dep':mixs(.4+u*(7+(i*37%5)*2.6),1.2,f)+'rem','--p':cl(u*1.5-.2),'--ry':'0deg','--fo':1-f*.999})})}
/* 6 reviews: a face-down deck that deals itself */
if(near(5)){const p=pg(5),e=out(ent(5));[...rv.children].forEach((c,i)=>{const t=sm(.06+i*.13,.4+i*.13,p),g=G.rv[i];set(c,{'--dx':-g[0]*(1-t)+'px','--dy':(-Math.sin(t*Math.PI)*9+(1-e)*14)*rem+'px','--dz':((1-t)*(-i*14)+Math.sin(t*Math.PI)*260)+'px','--ry':180*(1-t)+'deg','--rz':(1-t)*(i*6-9)+'deg','--rx':Math.sin(t*Math.PI)*-24+'deg'})})}};
/* phones and tablets: no pinning, lighter versions of the same ideas */
const slimScenes=(vh,rem,pr)=>{[h1,...$$('.hero .eye,.hero p.t,.hero .cta,.hero .ft'),st,$('.tr'),pic].forEach(e=>{e.style.translate=e.style.scale=e.style.opacity=''});
if(gl3&&y<G.hero.t+G.hero.h){const b=(G.hero.t+G.hero.h-y)/vh,e=cl(.62-b,0,.62)/.62;Object.assign(gl3.S,{mx:0,my:cl(1-b*1.1,-1,1),p:0,z:1+e*2.4,e:e*.85});if(!pwr())gl3.draw()}
sc.forEach((e,i)=>{const p=out(cl(pr({t:G.sc.t+e.offsetTop},1,.55)*1.5-i%2*.2)),k=i%2?1:-1;set(e,{'--ry':(1-p)*k*78+'deg','--ox':i%2?'100%':'0%','--rx':'0deg','--dz':(1-p)*-160+'px','--dx':'0px','--dy':(1-p)*3*rem+'px','--fade':1})});
{const o=G.wk,rev=cl((vh*.96-(o.t-y))*1.4,0,o.h),left=o.h-rev,d=Math.min(rem*4,left*.6);set(wk,{'--cut':left>1?Math.max(0,left-d/2+2)+'px':'0px'});set(roll,{'--d':d+'px'});roll.style.transform=`translateY(${rev-d/2}px)`;roll.style.display=left>1&&rev>0?'':'none'}
{const p=out(pr(G.car,.9,.42)),q=(G.car.t-y)/vh;[...car.children].forEach((e,i)=>set(e,{'--ry':(1-p)*-55+'deg','--dz':'0px','--dx':(1-p)*i*20+'px','--dy':'0px','--fade':1,'--sz':1,'--px':cl(q-.45,-.6,.6)*(i%2?10:-10)+'%'}))}
{const n=steps.length,p=pr(G.ol,.92,.2)*n;steps.forEach((e,i)=>e.style.setProperty('--p',cl(p-i)));const i=Math.min(n-1,Math.floor(p)),k=cl(p-i),s=G.steps[i];drop.style.opacity=p>.02&&p<n-.02?1:0;drop.style.transform=`translate3d(15px,${s[2]+k*60}px,0) rotate(-45deg)`;const t=top(ol)+ol.offsetHeight;sceneP=cl((vh*1-(t-y))/(vh*.8))*5;if(y+vh>t-50&&y<t+vh)saiDrawScene()}
ind.forEach((e,i)=>{const p=out(cl(pr({t:G.in.t+e.parentNode.offsetTop},.98,.6)*1.8-i%2*.2));set(e,{'--ry':(1-p)*110+'deg','--ox':'0%','--dz':'0px','--dep':'0rem','--p':cl(p*1.6-.6),'--fo':0})});
{const p=out(pr(G.rv,.98,.5));[...rv.children].forEach((e,i)=>set(e,{'--dx':'0px','--dy':'0px','--rx':'0deg','--rz':'0deg','--dz':'0px','--ry':(1-p)*180+'deg'}))}};
const paint=()=>{const vh=innerHeight,W=wide.matches,rem=G.rem,end=cl((y/G.max-.94)/.06),pr=(o,a=.98,b=.5)=>Math.max(end,cl((vh*a-(o.t-y))/(vh*(a-b))));
ink.style.transform=`scaleX(${cl(y/G.max)})`;W?G.s&&wideScenes(vh,rem):slimScenes(vh,rem,pr);
/* 7 the quote card opens like a brochure */
{const p=pr(G.bx,1,.4),e=out(p),k=out(cl(p*1.5-.5));set(bx,{'--rx':(1-e)*34+'deg','--dz':(1-e)*-420+'px','--dy':(1-e)*(W?5:2)*rem+'px','--oy':'0%','--f1':(1-k)*(W?88:0)+'deg','--f2':(1-k)*(W?-88:0)+'deg'});set(ph,{'--py':-14+cl((G.bx.t-y)/vh)*14+'%','--sw':-40+p*150+'%'})}};
/* links and keyboard focus go to the finished state of a pinned scene */
const settled=e=>{const s=e&&e.closest('.pin.on');return !s||s.matches('.s1')?null:top(s)+s.offsetHeight-innerHeight+2};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.dataset.svc)return;const t=settled(document.getElementById(a.hash.slice(1)));if(t!=null){e.preventDefault();e.stopPropagation();$('#nav').classList.remove('open');history.pushState(null,'',a.hash);scrollTo({top:t,behavior:'smooth'})}},true);
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;if(e.target.closest('.s1.on')){if(scrollY>innerHeight*.15)scrollTo({top:0,behavior:'instant'});return}const t=settled(e.target);if(t!=null&&scrollY<t-innerHeight*.25)scrollTo({top:t,behavior:'instant'})});
if(location.hash)addEventListener('load',()=>{const t=settled(document.getElementById(location.hash.slice(1)));if(t!=null)scrollTo({top:t,behavior:'instant'})});
let lit0=performance.now();const pwr=()=>gl3&&(gl3.S.w<1||gl3.S.s<1);
let last=0;const tick=now=>{const d=scrollY-y,dt=Math.min(100,Math.max(8,(now||0)-last));last=now||0;y+=Math.abs(d)>innerHeight*1.5?d:d*(1-Math.exp(-dt/95));if(Math.abs(d)<.4)y=scrollY;let mv=0;for(const k in C){const e=M[k]-C[k];C[k]+=e*.09;if(Math.abs(e)<.002)C[k]=M[k];else mv=1}paint();if(y!=scrollY||mv)requestAnimationFrame(tick);else run=false};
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
window.saiFlip=(ul,move)=>{const k=[...ul.children],a=new Map(k.map(e=>[e,[e.offsetLeft,e.offsetTop]]));move();measure();k.forEach(e=>{const[l,u]=a.get(e),d=l-e.offsetLeft,v=u-e.offsetTop;if(!d&&!v)return;const far=Math.abs(d)>e.offsetWidth*2.6,D=Math.sign(d)||1;e.animate(far?[{transform:`perspective(1100px) translate3d(${-D*60}%,0,-300px) rotateY(${D*70}deg)`,opacity:0},{transform:'perspective(1100px)',opacity:1}]:[{transform:`perspective(1100px) translate3d(${d}px,${v}px,0)`},{transform:`perspective(1100px) translate3d(${d/2}px,${v/2}px,160px) rotateY(${D*24}deg)`},{transform:'perspective(1100px)'}],{duration:620,easing:'cubic-bezier(.3,.9,.3,1)'})});kick()};
})();
