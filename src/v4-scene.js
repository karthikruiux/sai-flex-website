// v4: one 3D stage. Your shop name goes on six real products. Build: node build-v4.mjs
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
export const PAL=[['#ffc60b','#14161a','#ffffff'],['#ffffff','#14161a','#ffc60b'],['#e5007e','#ffffff','#ffc60b'],['#00a3dc','#ffffff','#14161a'],['#14161a','#ffc60b','#ffffff']];
const WD=['extra-expanded','expanded','semi-expanded','normal','semi-condensed','condensed','extra-condensed','ultra-condensed'];
/* every line is set in the widest cut that still fits, so the words always fill the material */
const line=(x,t,X,Y,w,h,al='left')=>{let s=h/.7,f;for(const k of WD){f=`900 ${k} ${s}px Anybody`;x.font=f;if(x.measureText(t).width<=w)break}
let m=x.measureText(t).width;if(m>w){s*=w/m;x.font=`900 ultra-condensed ${s}px Anybody`;m=x.measureText(t).width}
const g=Math.min(w/m,1.12);x.save();x.translate(X+(al=='center'?(w-m*g)/2:0),Y+h/2+s*.35);x.scale(g,1);if(x.out){x.strokeStyle=x.out;x.lineJoin='round';x.lineWidth=s*.13;x.strokeText(t,0,0)}x.fillText(t,0,0);x.restore()};
const split=(n,k)=>{const w=n.split(' ');if(w.length<2||k<2)return[n];let b=[n],d=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),e=Math.max(a.length,c.length);if(e<d){d=e;b=[a,c]}}return b};
const block=(x,ls,X,Y,w,h,gap=.09,al)=>{const lh=h/(ls.length+gap*(ls.length-1));ls.forEach((t,i)=>line(x,t,X,Y+i*lh*(1+gap),w,lh,al))};
const para=(x,c,a,y,w,h,s=.45)=>{x.fillStyle=c;x.beginPath();x.moveTo(a+h*s,y);x.lineTo(a+w+h*s,y);x.lineTo(a+w,y+h);x.lineTo(a,y+h);x.fill()};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};

export function stage(cv,opt={}){
const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!opt.shot});r.shadowMap.enabled=true;r.toneMapping=T.NoToneMapping;const maxA=r.capabilities.getMaxAnisotropy();
const s=new T.Scene(),pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.5;
const cam=new T.PerspectiveCamera(28,1,.1,100);
const sun=new T.DirectionalLight('#fff',1.75);sun.position.set(-5,9,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,far:40});sun.shadow.radius=6;sun.shadow.normalBias=.03;s.add(sun);
const back=new T.Mesh(new T.PlaneGeometry(80,50),new T.ShadowMaterial({opacity:.2}));back.position.z=-2.6;back.receiveShadow=true;s.add(back);
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=maxA;return t};
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
const add=(g,geo,m,x=0,y=0,z=0,o={})=>{const e=new T.Mesh(geo,m);e.position.set(x,y,z);e.castShadow=o.cast!==false;e.receiveShadow=true;g.add(e);return e};
const rb=(w,h,d,k=.08)=>new RoundedBoxGeometry(w,h,d,4,k);
let W=16,H=10,phone=false,Q=1,LW=0,LH=0,slow=0;const G=[];for(let i=0;i<6;i++){const g=new T.Group();s.add(g);G.push(g)}

/* 1 ---- flex: a sheet you can grab. verlet cloth hung from eyelets */
const cloth={};const cG=new T.Group();s.add(cG);const [cc,cx]=mk(2048,1078);let ct=tex(cc);const cm=new T.MeshPhysicalMaterial({map:ct,roughness:.85,envMapIntensity:.75,side:T.DoubleSide});const cmesh=new T.Mesh(new T.BufferGeometry(),cm);cmesh.castShadow=cmesh.receiveShadow=true;cmesh.frustumCulled=false;cG.add(cmesh);
const ropes=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#14161a'}));ropes.frustumCulled=false;cG.add(ropes);const eyel=new T.InstancedMesh(new T.TorusGeometry(.085,.035,8,20),M('#c9ccd1',{metalness:1,roughness:.25}),9);eyel.frustumCulled=false;cG.add(eyel);
function buildCloth(w,h){const nx=phone?22:38,ny=phone?30:22,n=(nx+1)*(ny+1);Object.assign(cloth,{w,h,nx,ny,n,p:new Float32Array(n*3),o:new Float32Array(n*3),pins:[]});const geo=new T.PlaneGeometry(w,h,nx,ny),q=geo.attributes.position.array;cloth.p.set(q);cloth.o.set(q);cloth.rest=q.slice();cmesh.geometry.dispose();cmesh.geometry=geo;
const step=phone?Math.round(nx/4):Math.round(nx/8);for(let i=0;i<=nx;i+=step)cloth.pins.push(Math.min(nx,i));if(cloth.pins.at(-1)!=nx)cloth.pins.push(nx);eyel.count=Math.min(9,cloth.pins.length);
cc.height=Math.round(2048*h/w);ct.dispose();ct=tex(cc);cm.map=ct;cm.needsUpdate=true;ropes.geometry.dispose();ropes.geometry=new T.BufferGeometry();ropes.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(cloth.pins.length*6),3))}
let grab=null,wind=1;const ray=new T.Raycaster(),v=new T.Vector3(),v2=new T.Vector3(),pl=new T.Plane(new T.Vector3(0,0,1),0);let lastPose=null;
function simCloth(t,push){const{p,o,nx,ny,n,w,h,rest}=cloth,dx=w/nx,dy=h/ny,id=(i,j)=>j*(nx+1)+i;
const pose=[cG.position.x,cG.position.y];let ax=0,ay=0;if(lastPose){ax=cl((lastPose[0]-pose[0])*.35,-.12,.12);ay=cl((lastPose[1]-pose[1])*.35,-.12,.12)}lastPose=pose;
for(let k=0;k<n;k++){const a=k*3,x=rest[a],y=rest[a+1];const g=Math.sin(x*.55+t*1.5)*Math.sin(t*.7+y*.4)+.6*Math.sin(x*1.3-t*2.3+y)+.35;const f=[ax,ay-.0042,wind*g*.0011];
if(push){const X=p[a]-push.x,Y=p[a+1]-push.y,d=X*X+Y*Y;if(d<4){const e=Math.exp(-d*1.6);f[0]+=push.vx*e*.05;f[1]+=push.vy*e*.05;f[2]-=e*.012*Math.min(1,push.s*6)}}
for(let c=0;c<3;c++){const q=p[a+c],vel=(q-o[a+c])*.982;o[a+c]=q;p[a+c]=q+vel+f[c]}}
const fix=(a,b,L)=>{a*=3;b*=3;const X=p[b]-p[a],Y=p[b+1]-p[a+1],Z=p[b+2]-p[a+2],d=Math.sqrt(X*X+Y*Y+Z*Z)||1e-6,k=(d-L)/d*.5;p[a]+=X*k;p[a+1]+=Y*k;p[a+2]+=Z*k;p[b]-=X*k;p[b+1]-=Y*k;p[b+2]-=Z*k};
const D=Math.hypot(dx,dy);for(let it=0;it<7;it++){for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=id(i,j);if(i<nx)fix(k,k+1,dx);if(j<ny)fix(k,k+nx+1,dy);if(it%3==0&&i<nx&&j<ny){fix(k,k+nx+2,D);fix(k+1,k+nx+1,D)}}
for(const i of cloth.pins)for(let c=0;c<3;c++)p[i*3+c]=rest[i*3+c];
if(grab){const a=grab.k*3;p[a]=mix(p[a],grab.x,.5);p[a+1]=mix(p[a+1],grab.y,.5);p[a+2]=mix(p[a+2],1.5,.5)}}}
const m4=new T.Matrix4();function showCloth(){const g=cmesh.geometry;g.attributes.position.array.set(cloth.p);g.attributes.position.needsUpdate=true;g.computeVertexNormals();const q=ropes.geometry.attributes.position.array;cloth.pins.forEach((i,n)=>{const x=cloth.rest[i*3],y=cloth.rest[i*3+1];q.set([x,y-.02,.02,x*1.02,y+9,.02],n*6);if(n<9)eyel.setMatrixAt(n,m4.makeTranslation(x,y-.13,.03))});ropes.geometry.attributes.position.needsUpdate=true;eyel.instanceMatrix.needsUpdate=true}

/* 2 ---- lit sign board */
const sg=G[1];const box=add(sg,rb(8,3.5,.5,.12),M('#3a4049',{roughness:.6,metalness:.2}));const rim=new T.MeshBasicMaterial({color:'#fff',toneMapped:false});[[7.7,.05,0,1.6],[7.7,.05,0,-1.6],[.05,3.2,3.83,0],[.05,3.2,-3.83,0]].forEach(q=>add(sg,new T.BoxGeometry(q[0],q[1],.06),rim,q[2],q[3],.26,{cast:false}));[-1,1].forEach(k=>{add(sg,new T.CylinderGeometry(.05,.05,7,12),M('#4a4f57',{metalness:.8,roughness:.3}),k*3,5,0)});
const [sc,sx]=mk(2048,896),st=tex(sc),[hc,hx]=mk(512,224),ht=tex(hc);const sl=[];for(let i=0;i<9;i++){const m=new T.MeshStandardMaterial({map:st,color:'#111',alphaTest:.5,roughness:.7,emissive:'#fff',emissiveMap:st,emissiveIntensity:i==8?1:.35});sl.push(m);const e=add(sg,new T.PlaneGeometry(8,3.5),m,0,0,.26+i*.024,{cast:i==8})}
const halo=new T.Mesh(new T.PlaneGeometry(12,6.7),new T.MeshBasicMaterial({map:ht,transparent:true,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,depthWrite:false,toneMapped:false}));halo.position.z=.5;sg.add(halo);const spill=new T.PointLight('#ffc60b',0,16,1.6);spill.position.set(0,-.4,2.4);sg.add(spill);

/* 3 ---- wrapped van */
const vg=G[2],vb=new T.Group();vg.add(vb);const sh=new T.Shape();[[-3.6,.5],[-3.65,3],[-3.4,3.3],[.95,3.36],[1.35,3.2],[2.35,2.08],[3.35,1.78],[3.6,1.45],[3.65,.5]].forEach((q,i)=>i?sh.lineTo(...q):sh.moveTo(...q));sh.lineTo(3.02,.5);sh.absarc(2.4,.5,.62,0,Math.PI,false);sh.lineTo(-1.58,.5);sh.absarc(-2.2,.5,.62,0,Math.PI,false);sh.lineTo(-3.6,.5);
const [vc,vx]=mk(2048,840),vt=tex(vc);vt.wrapS=vt.wrapT=T.ClampToEdgeWrapping;vt.repeat.set(1/7.5,1/3.07);vt.offset.set(3.75/7.5,-.4/3.07);const vEdge=M('#fff',{roughness:.3}),vFace=new T.MeshPhysicalMaterial({map:vt,roughness:.32,clearcoat:.8,clearcoatRoughness:.15});
const vgeo=new T.ExtrudeGeometry(sh,{depth:2.4,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:5,curveSegments:24});vgeo.translate(0,0,-1.2);add(vb,vgeo,[vFace,vEdge]);
const glass=new T.MeshPhysicalMaterial({color:'#0c1116',roughness:.08,clearcoat:1});const ws=new T.Shape();[[.62,2.05],[.62,3.02],[1.2,3.02],[2.05,2.05]].forEach((q,i)=>i?ws.lineTo(...q):ws.moveTo(...q));[-1,1].forEach(k=>{const e=add(vb,new T.ExtrudeGeometry(ws,{depth:.02,bevelEnabled:false}),glass,0,0,k>0?1.315:-1.335)});
const wd=add(vb,rb(.06,1.42,2.1,.02),glass,1.93,2.72,0);wd.rotation.z=.728;add(vb,rb(.24,.4,2.5,.08),M('#23272c'),3.68,.66,0);add(vb,rb(.2,.4,2.5,.08),M('#23272c'),-3.68,.66,0);
[-.92,.92].forEach(z=>{add(vb,rb(.22,.3,.5,.08),M('#fff',{emissive:'#fff6d8',emissiveIntensity:1.2}),3.56,1.32,z);add(vb,rb(.1,.75,.22,.04),M('#c4111c',{emissive:'#c4111c',emissiveIntensity:.4}),-3.72,1.6,z*1.12);add(vb,rb(.16,.42,.3,.06),M('#23272c'),1.72,2.12,z*1.66)});
add(vb,rb(.02,2.3,.02,.005),M('#2a2e34'),.42,1.95,1.33);add(vb,rb(.34,.07,.05,.02),M('#23272c'),.72,1.72,1.34);add(vb,rb(3.05,.16,.06,.03),M('#23272c'),.1,.6,1.31);
const wh=[];[-2.2,2.4].forEach(x=>[-1.12,1.12].forEach(z=>{const g=new T.Group();g.position.set(x,.5,z);vb.add(g);const a=add(g,new T.CylinderGeometry(.52,.52,.36,40),M('#111316',{roughness:.85}));a.rotation.x=Math.PI/2;const b=add(g,new T.CylinderGeometry(.32,.32,.38,32),M('#c9ccd1',{metalness:.9,roughness:.28}));b.rotation.x=Math.PI/2;for(let i=0;i<5;i++){const h=add(g,rb(.09,.5,.4,.03),M('#6d737b',{metalness:.9,roughness:.35}));h.rotation.z=i*Math.PI/5}wh.push(g)}));
const road=new T.Mesh(new T.PlaneGeometry(60,30),new T.ShadowMaterial({opacity:.3}));road.rotation.x=-Math.PI/2;road.position.y=-.02;road.receiveShadow=true;vg.add(road);

/* 4 ---- wall graphic that rolls itself round a corner */
const wg=G[3],[wc,wx]=mk(2400,1000),wt=tex(wc);const rev={value:1};const wmat=()=>{const m=new T.MeshStandardMaterial({map:wt,roughness:.8});m.onBeforeCompile=q=>{q.uniforms.rv=rev;q.fragmentShader='uniform float rv;\n'+q.fragmentShader.replace('#include <map_fragment>','if(vMapUv.x>rv)discard;\n#include <map_fragment>')};return m};
const room=new T.Group();wg.add(room);const pw=6,ph=5,plain=M('#f4f5f6',{roughness:.95});[[0,.5,1],[.5,1,-1]].forEach(([a,b,k])=>{const h=new T.Group();h.rotation.y=k*Math.PI/4;room.add(h);const x=k>0?-pw/2:pw/2;add(h,new T.BoxGeometry(pw,ph,.12),plain,x,ph/2,-.06,{cast:false});const g=new T.PlaneGeometry(pw,ph),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,mix(a,b,u.getX(i)));add(h,g,wmat(),x,ph/2,.012,{cast:false})});
const fl=add(room,new T.CircleGeometry(7.6,64,Math.PI*1.25-.0,Math.PI/2),M('#b98f63',{roughness:.7}),0,0,0,{cast:false});fl.rotation.x=-Math.PI/2;fl.scale.setScalar(1.05);const pr=add(room,new T.CylinderGeometry(.2,.2,ph,24),M('#fff'),0,ph/2,0);
const sofa=new T.Group();sofa.position.set(0,0,3.1);room.add(sofa);const sf=M('#2a2e34',{roughness:.95});add(sofa,rb(3.6,.5,1.3,.16),sf,0,.52,0);add(sofa,rb(3.6,.95,.36,.16),sf,0,.98,-.55);[-1,1].forEach(k=>{add(sofa,rb(.36,.8,1.3,.15),sf,k*1.78,.68,0);add(sofa,rb(1.45,.24,1.05,.1),M('#3a3f47',{roughness:.95}),k*.76,.84,.1);add(sofa,new T.CylinderGeometry(.05,.04,.28,12),M('#b98f63'),k*1.55,.14,.45)});const cu=add(sofa,rb(.7,.7,.26,.12),M('#ffc60b',{roughness:.9}),-1.05,1.22,-.2);cu.rotation.set(-.3,.2,.12);
const lamp=new T.Group();lamp.position.set(3,0,3.6);room.add(lamp);add(lamp,new T.CylinderGeometry(.32,.36,.06,32),M('#14161a'));add(lamp,new T.CylinderGeometry(.03,.03,2.9,12),M('#14161a'),0,1.45,0);add(lamp,new T.CylinderGeometry(.3,.5,.6,32,1,true),M('#fff',{side:T.DoubleSide,emissive:'#ffe3a0',emissiveIntensity:.6}),0,3,0);

/* 5 ---- acrylic letters, cut thick */
const ag=G[4],[ac,axx]=mk(2048,1100),at=tex(ac),N=30;const am=new T.MeshPhysicalMaterial({map:at,alphaTest:.5,roughness:.12,clearcoat:1,clearcoatRoughness:.05,side:T.DoubleSide}),ae=new T.MeshPhysicalMaterial({map:at,alphaTest:.5,roughness:.2,clearcoat:1,color:'#8d8d8d',side:T.DoubleSide});const stack=new T.InstancedMesh(new T.PlaneGeometry(9.4,5.05),ae,N);for(let i=0;i<N;i++)stack.setMatrixAt(i,m4.makeTranslation(0,0,i*.032-.5));stack.castShadow=true;stack.receiveShadow=true;ag.add(stack);const front=add(ag,new T.PlaneGeometry(9.4,5.05),am,0,0,N*.032-.5);

/* 6 ---- vinyl rolls and stickers */
const lg=G[5];['#e5007e','#ffc60b','#00a3dc','#14161a','#ffffff'].forEach((c,i)=>{const g=new T.Group();g.position.set((i-2)*1.12,-1.7+(i%2)*.0,-.9+(i%2)*.75);lg.add(g);const h=[3.6,4.3,3.2,3.9,3.4][i];add(g,new T.CylinderGeometry(.5,.5,h,48),new T.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:.6}),0,h/2-1,0);add(g,new T.CylinderGeometry(.2,.2,h+.06,32),M('#d8c4a4'),0,h/2-1,0);add(g,new T.CylinderGeometry(.16,.16,h+.08,32),M('#3a332a'),0,h/2-1,0)});
const lf=new T.Mesh(new T.PlaneGeometry(50,30),new T.ShadowMaterial({opacity:.2}));lf.rotation.x=-Math.PI/2;lf.position.y=-2.7;lf.receiveShadow=true;lg.add(lf);
const kt=[0,1,2].map(()=>{const[c,x]=mk(700,700);return{c,x,t:tex(c)}}),kg=new T.PlaneGeometry(1.7,1.7,14,14),stk=[];const kp=kg.attributes.position;for(let i=0;i<kp.count;i++){const a=cl((kp.getX(i)+kp.getY(i))/1.7);kp.setZ(i,a*a*.55)}kg.computeVertexNormals();
for(let i=0;i<20;i++){const m=new T.Mesh(kg,new T.MeshPhysicalMaterial({map:kt[i%3].t,alphaTest:.5,side:T.DoubleSide,roughness:.35,clearcoat:.5}));m.castShadow=true;m.receiveShadow=true;const a=i*2.4;m.userData={a,R:2.6+(i*37%10)*.32,y:-2+(i*53%20)*.24,z:(i*29%10)*.32-1,s:.62+(i*17%7)*.09,w:(i*13%7-3)*.12};lg.add(m);stk.push(m)}

/* ---- artwork, redrawn whenever name or colour changes */
let name='SAI FLEX',pal=0,custom=!!opt.name;
function art(){const n=name.toUpperCase(),[b,f,a]=PAL[pal],L=split(n,2);
{const w=cc.width,h=cc.height,p=w*.035;cx.out='';if(!custom){cx.fillStyle='#fff';cx.fillRect(0,0,w,h);const ls=h>w?['WE DON’T','JUST','PRINT.','WE BUILD','BRANDS','THAT','STAND OUT.']:['WE DON’T JUST PRINT.','WE BUILD BRANDS','THAT STAND OUT.'];const m=h>w?.06:.09,wt=h>w?[1,1,1,1,1.25,.8,1]:[.72,1.35,1],sum=wt.reduce((q,z)=>q+z)+m*(ls.length-1),U=(h-p*3.4)/sum;let y=p*2.2;ls.forEach((t,i)=>{const lh=U*wt[i];const hot=h>w?(i==3||i==4):i==1;if(hot){cx.fillStyle='#e5007e';cx.fillRect(0,y-U*m*.5,w,lh+U*m)}cx.fillStyle=hot?'#fff':'#14161a';line(cx,t,p,y+(hot?lh*.05:0),w-p*2,lh*(hot?.9:1));y+=lh+U*m})}
else{cx.fillStyle=b;cx.fillRect(0,0,w,h);para(cx,a,w*.62,0,w*.16,h);para(cx,f,w*.84,0,w*.05,h);cx.fillStyle=a;const ls=split(n,2),bh=h>w?h*(ls.length>1?.5:.3):h*(ls.length>1?.72:.56);cx.out=b;cx.fillStyle=f;block(cx,ls,p*1.6,h/2-bh/2,w-p*3.2,bh)}ct.needsUpdate=true}
{const w=sc.width,h=sc.height,col=pal==4||pal==1?'#ffc60b':pal==0?'#ffc60b':b;sx.clearRect(0,0,w,h);sx.fillStyle=col;block(sx,L,150,L.length>1?130:h*.24,w-300,L.length>1?h-260:h*.52,.16,'center');st.needsUpdate=true;hx.clearRect(0,0,512,224);hx.fillStyle='#000';hx.fillRect(0,0,512,224);hx.save();hx.shadowColor=col;hx.shadowBlur=34;hx.shadowOffsetX=2000;hx.drawImage(sc,85-2000,40,342,149);hx.drawImage(sc,85-2000,40,342,149);hx.restore();ht.needsUpdate=true;spill.color.set(col);rim.color.set(col)}
{const w=vc.width,h=vc.height;vx.fillStyle=b;vx.fillRect(0,0,w,h);para(vx,a,w*.02,0,w*.1,h,.6);para(vx,f,-w*.13,0,w*.1,h,.6);vx.fillStyle=f;const q=L.length>1?h*.43:h*.32;vx.out=b;block(vx,L,w*.2,h*.1,w*.345,q,.1);vx.font=`700 ${h*.055}px Anybody`;vx.fillText(opt.phone||'',w*.2,h*.1+q+h*.1);vt.needsUpdate=true;vEdge.color.set(b)}
{const w=wc.width,h=wc.height;wx.fillStyle=b;wx.fillRect(0,0,w,h);para(wx,a,w*.08,0,w*.22,h,.9);para(wx,f,w*.66,0,w*.1,h,.9);para(wx,a,w*.8,0,w*.24,h,.9);wx.fillStyle=f;wx.strokeStyle=b;wx.lineWidth=0;const q=h*(L.length>1?.62:.44);wx.out=b;block(wx,L,w*.06,h*.09,w*.88,q);wt.needsUpdate=true}
{const w=ac.width,h=ac.height;axx.clearRect(0,0,w,h);axx.fillStyle=pal==2?'#ffffff':b=='#14161a'?'#ffc60b':b;const q=h*(L.length>1?.86:.5);block(axx,L,40,(h-q)/2,w-80,q,.07,'center');at.needsUpdate=true}
kt.forEach(({c,x,t},i)=>{const w=700;x.clearRect(0,0,w,w);const q=[PAL[pal],PAL[(pal+2)%5],PAL[(pal+3)%5]][i];x.fillStyle='#fff';x.beginPath();if(i==0)x.arc(350,350,340,0,7);else if(i==1)x.roundRect(10,150,680,400,110);else for(let k=0;k<24;k++){const R=k%2?345:300,A=k*Math.PI/12;x.lineTo(350+Math.cos(A)*R,350+Math.sin(A)*R)}x.fill();x.fillStyle=q[0]=='#ffffff'?'#14161a':q[0];const F=q[0]=='#ffffff'?'#ffc60b':q[1];x.beginPath();if(i==0)x.arc(350,350,308,0,7);else if(i==1)x.roundRect(42,182,616,336,82);else x.arc(350,350,268,0,7);x.fill();x.fillStyle=F;const bw=[470,540,410][i],bh=[250,230,230][i];block(x,L,350-bw/2,350-bh/2,bw,bh,.12,'center');t.needsUpdate=true})}

/* ---- layout */
function size(w,h){phone=!opt.shot&&w<h*.95;const d=opt.shot?1:Math.max(1,Math.min(devicePixelRatio||1,phone?2:1.75)*Q);LW=w;LH=h;r.setPixelRatio(d);r.setSize(w,h,false);cam.aspect=w/h;const R=10/2/Math.tan(14*Math.PI/180);cam.position.set(0,0,R);cam.lookAt(0,0,0);cam.updateProjectionMatrix();H=10;W=10*w/h;const cw=phone?W*.86:Math.min(W*.84,15.2),ch=phone?Math.min(cw*1.42,6.5):Math.min(cw/1.95,6.6);if(Math.abs((cloth.w||0)-cw)>.05||Math.abs(cloth.h-ch)>.05){buildCloth(cw,ch);art();for(let i=0;i<60;i++)simCloth(i/60)}}
/* st: {hero 0..1 leaving, step 0..5.x, end 0..1 quote} */
let acc=0,lt=0,T0=0;const e1=t=>Math.sign(t)*Math.pow(cl((Math.abs(t)-.24)/.62),2.2);
function draw(S,now,mx=0,my=0,push){const gap=now-lt;const dt=Math.min(.05,gap/1000);/* slow machine: trade extra resolution for smoothness, never below 1x */if(!S.still&&!opt.shot&&gap<400){slow=gap>26?slow+1:Math.max(0,slow-2);if(slow>24&&Q>.45){Q*=.75;slow=0;size(LW,LH)}}lt=now;T0+=dt;const k=opt.shot?(opt.zoom||1):phone?Math.min(1,W/8.6)*.92:Math.min(1,W/18),ox=phone||opt.shot?0:W*.205,oy=phone?1.55:.35;
const inS=S.end<=0;const c0=S.hero<1?0:e1(S.step),cq=S.end>0?1-ss(0,.7,S.end):null;
{const u=ss(0,1,S.hero);cG.scale.setScalar(mix(opt.cz||1,phone?.8:.56,cq!=null?0:u));const hy=phone?.5:.55;let y=mix(hy,oy,u)+(S.hero>=1?Math.max(0,c0)*11:0),x=mix(0,ox,u);if(cq!=null){x=0;y=hy+cq*11}cG.position.set(x,y,0);cG.rotation.set(0,mix(0,-.32,cq!=null?0:u)+mx*.12,0);cG.visible=S.shot!=null?S.shot==0:(cq!=null||c0<.99);
if(cG.visible&&!S.still){acc=Math.min(acc+dt,.05);while(acc>1/60){simCloth(T0,push);acc-=1/60}showCloth()}else if(cG.visible){showCloth()}}
back.visible=true;let lit=0;
G.forEach((g,i)=>{if(!i){g.visible=false;return}const t=S.shot!=null?0:S.step-i,q=e1(t);g.visible=S.shot!=null?S.shot==i:(inS&&S.hero>=1&&Math.abs(q)<.99);if(!g.visible)return;const en=1-Math.max(0,-q),bob=S.still?0:Math.sin(T0*1.1+i)*.05,idle=cl(t,-.5,.5);g.scale.setScalar(k);
if(i==1){g.position.set(ox,oy+bob-q*-9*(q>0?1:-1)*(q<0?1:1)*(1),0);g.position.y=oy+(q<0?-q*10:q*10)+bob;g.rotation.set(-q*.5+my*.06,-.28+mx*.25,(S.still?0:Math.sin(T0*.9)*.012)+q*.25);const on=S.shot!=null||S.still?1:t<-.3?0:t<-.12?(Math.sin(t*260)>.1?1:.1):1;lit=on;rim.visible=on>.5;sl.forEach((m,j)=>m.emissiveIntensity=on*(j==8?1:.45)+.02);halo.material.opacity=on*.42;spill.intensity=on*15}
if(i==2){const d=q<0?q*W*1.35:q*W*1.35;g.position.set(ox+d,phone?-.6:-2.05,0);g.rotation.set(.1+my*.04,-.42+mx*.3-idle*.25,0);wh.forEach(w=>w.rotation.z=-(d+idle*1.5)/.52/k);vb.position.y=S.still?0:Math.abs(Math.sin(T0*9))*.012*(Math.abs(q)>0?3:0);vb.rotation.z=q*-.05}
if(i==3){g.position.set(ox,(phone?-.35:-2.5)-(q<0?-q:0)*9+(q>0?q*11:0),-1.2);g.scale.setScalar(k*(phone?.94:.84));g.rotation.set(.2+my*.05,mx*.3+idle*.5+(q<0?q*1.6:q*.8),0);const v=S.shot!=null||S.still?1:ss(-.42,.02,t);rev.value=v;pr.visible=v>.002&&v<.995;const s1=(v-.5)*2*pw,A=Math.PI/4;pr.position.set(Math.sign(s1)*Math.abs(s1)*Math.cos(A),ph/2,Math.abs(s1)*Math.sin(A)+.2)}
if(i==4){g.position.set(ox,oy+bob+(q<0?q*8:q*9),0);g.rotation.set(my*.2-q*1.6,-.42+mx*.55+idle*.9+q*2.6,0)}
if(i==5){g.position.set(ox,(phone?.9:.1)+(q<0?q*9:q*9),-.4);g.rotation.set(.1+my*.05,mx*.3+idle*.6,0);const o=S.shot!=null||S.still?1:ss(-.5,-.02,t);stk.forEach((m,j)=>{const d=m.userData,a=d.a+(S.still?0:T0*.16)+(1-o)*3,R=d.R*mix(.2,1,o);m.position.set(Math.cos(a)*R*(phone?.72:.86),mix(-2,d.y,o)+(S.still?0:Math.sin(T0+j)*.08),Math.sin(a)*1.6+d.z*.4+.9);m.rotation.set(d.w,Math.sin(a)*.5,d.w*2+(1-o)*5);m.scale.setScalar(d.s*o+.001)})}});
sun.intensity=G[1].visible?.7:1.75;s.environmentIntensity=G[1].visible?.3:.5;back.visible=!G[1].visible&&!(G[2].visible&&!G[1].visible&&!G[3].visible)&&!(G[3].visible)&&!(G[5].visible&&!G[4].visible);
r.render(s,cam)}
function pick(nx,ny){ray.setFromCamera({x:nx,y:ny},cam);if(!ray.ray.intersectPlane(pl,v))return null;cG.worldToLocal(v2.copy(v));return{x:v2.x,y:v2.y}}
return{size,draw,pick,settle(n,push){for(let i=0;i<n;i++)simCloth(i/60);showCloth()},set(n,p,c){if(n!=null)name=n||'SAI FLEX';if(p!=null)pal=p;if(c!=null)custom=c;art()},grab(q){if(!q){grab=null;return false}const{p,n}=cloth;if(grab){grab.x=q.x;grab.y=q.y;return true}let b=.6,k=-1;for(let i=0;i<n;i++){const d=Math.hypot(p[i*3]-q.x,p[i*3+1]-q.y);if(d<b){b=d;k=i}}if(k<0)return false;grab={k,x:q.x,y:q.y};return true},gust(){for(let i=0;i<cloth.n;i++)cloth.o[i*3+2]+=.05*Math.random()+.03}}}
