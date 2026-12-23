// One street, drawn in line, printed as the gantry rolls over it. Every surface knows two states: drawing and print.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const PAPER='#eef2f5',LINE='#24327a',Y='#fbb404',NAVY='#17205a',WHITE='#ffffff',PINK='#f0578a',TEAL='#12a594',SKY='#3aa7e8',CORAL='#ff7a59',LEAF='#4fa64a',CREAM='#ffe2a6',GREY='#7b8496',DARK='#262b3d',GLASS='#8fd3ef';
const FONT='"Anek Telugu"';
/* logo mark, taken from the supplied logo file */
export async function world(cv,opt){
const r=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:!!opt.shot});r.outputColorSpace=T.LinearSRGBColorSpace;T.ColorManagement.enabled=false;
const S=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,600);const dir=new T.Vector3(1,.8165,1).normalize(),R=new T.Vector3(1,0,-1).normalize(),U=new T.Vector3().crossVectors(dir,R).normalize();
const mc=document.createElement('canvas');mc.width=256;mc.height=160;const mx=mc.getContext('2d',{willReadFrequently:false});mx.fillRect(0,0,256,160);const mt=new T.CanvasTexture(mc);mt.minFilter=T.LinearFilter;mt.generateMipmaps=false;
const G={gx:{value:-40},night:{value:0},mask:{value:mt},res:{value:new T.Vector2(1,1)},dpr:{value:1},paper:{value:new T.Color(PAPER)}};
const vs=`varying vec3 W,N,C;varying vec2 V;
#ifdef VC
attribute vec3 color;
#endif
void main(){V=uv;
#ifdef VC
C=color;
#else
C=vec3(1.);
#endif
N=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const fs=`uniform float gx,night,dpr,pre,rev,glow,kind;uniform sampler2D mask,map,lmap;uniform vec2 res;uniform vec3 paper,tint;varying vec3 W,N,C;varying vec2 V;
float dots(vec2 p,float a){p=mat2(.7071,-.7071,.7071,.7071)*p/(5.5*dpr);vec2 q=fract(p)-.5;return step(length(q),a*.86);}
void main(){vec2 s=gl_FragCoord.xy;float a=max(clamp((gx-W.x)/1.5+.5,0.,1.),pre);a=max(a,smoothstep(.12,.8,texture2D(mask,s/res).r));a*=step(V.x,rev);
float k=a>.99?1.:a<.01?0.:dots(s,a);float sh=N.y>.6?1.:abs(N.z)>abs(N.x)?.93:.8;vec3 ink,pap;
#ifdef TEX
vec4 m=texture2D(map,V),l=texture2D(lmap,V);if(m.a<.4)discard;ink=m.rgb/max(m.a,.01);pap=l.rgb;
#else
ink=C;pap=paper;
#endif
pap*=N.y>.6?1.:sh>.9?.975:.925;ink*=kind>.5?1.:mix(sh,1.,glow*night);
if(kind>.5){ink=tint*.8;pap=paper*.93;}
vec3 c=mix(pap,ink,k);vec3 n=mix(mix(c,vec3(dot(c,vec3(.3,.59,.11))),.6)*vec3(.17,.2,.47)+vec3(.012,.016,.06),c*1.06,glow);
#ifdef TEX
float lit=step(distance(m.rgb,vec3(.561,.827,.937)),.07)*step(.35,fract(sin(dot(floor(W.xy/vec2(1.9,2.6)),vec2(12.9,78.2)))*437.5))*step(.5,k);n=mix(n,vec3(1.,.82,.42),lit);
#endif
c=mix(c,n,night);gl_FragColor=vec4(c,1.);}`;
const mat=(o={},d={})=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,defines:d,polygonOffset:true,polygonOffsetFactor:1.2,polygonOffsetUnits:2,side:o.side||T.FrontSide,uniforms:{...G,pre:{value:0},rev:{value:2},glow:{value:0},kind:{value:0},tint:{value:new T.Color(Y)},map:{value:null},lmap:{value:null},...o.u}});
const lm=new LineMaterial({color:LINE,linewidth:1.25});
const v0=new T.Matrix4(),zone=[S,new T.Group(),new T.Group()];let PAR=S;S.add(zone[1],zone[2]);
class Obj{constructor(o={}){this.g=new T.Group();this.f=[];this.e=[];this.t=[];this.o=o;this.gx=o.gx||G.gx;this.pre={value:o.pre||0};PAR.add(this.g);this.par=PAR;if(o.at)this.g.position.set(...o.at)}
geo(g,c,x=0,y=0,z=0,rot,th=20){g=g.index?g.toNonIndexed():g;if(rot)g.applyMatrix4(v0.makeRotationFromEuler(new T.Euler(...rot)));g.translate(x,y,z);const n=g.attributes.position.count,k=new T.Color(c),a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));this.e.push(new T.EdgesGeometry(g,th));this.f.push(g);return this}
box(w,h,d,x,y,z,c){return this.geo(new T.BoxGeometry(w,h,d),c,x+w/2,y+h/2,z+d/2)}
cyl(a,h,x,y,z,c,n=16,rot,b=a,th=40){return this.geo(new T.CylinderGeometry(a,b,h,n),c,x,y+h/2,z,rot,th)}
art(w,h,x,y,z,fn,o={}){const m=paint(w,h,fn,o.px),q=mat({u:{map:{value:m[0]},lmap:{value:m[1]},gx:this.gx,pre:this.pre,glow:{value:o.glow||0},rev:{value:2}},side:o.side},{TEX:1});const e=new T.Mesh(new T.PlaneGeometry(w,h),q);if(o.side1)e.rotation.y=Math.PI/2;e.position.set(...(o.side1?[x,y+h/2,z-w/2]:[x+w/2,y+h/2,z]));this.g.add(e);e.re=f=>{const p=paint(w,h,f,o.px);q.uniforms.map.value.dispose();q.uniforms.lmap.value.dispose();q.uniforms.map.value=p[0];q.uniforms.lmap.value=p[1]};if(o.edge!==false){const E=new T.EdgesGeometry(e.geometry);const l=new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(E),lm);e.add(l)}return e}
done(){const g=mergeGeometries(this.f);const u={gx:this.gx,pre:this.pre,glow:{value:this.o.glow||0}};this.m=new T.Mesh(g,mat({u},{VC:1}));this.g.add(this.m);const p=[];this.e.forEach(e=>p.push(...e.attributes.position.array));this.g.add(new LineSegments2(new LineSegmentsGeometry().setPositions(p),lm));
if(this.o.shadow!==false){const s=new T.Mesh(g,mat({u:{gx:this.gx,pre:this.pre,kind:{value:1},tint:{value:new T.Color(this.o.sh||'#f2ab00')}},side:T.DoubleSide}));s.matrixAutoUpdate=false;this.s=s;this.sh();this.par.add(s)}return this}
sh(){if(!this.s)return;const p=this.g.position,k=.42,q=.3;this.s.visible=this.g.visible;this.s.matrix.set(1,k,0,p.x+p.y*k, 0,.0004,0,.025, 0,q,1,p.z+p.y*q, 0,0,0,1);this.s.matrixWorldNeedsUpdate=true}}
/* every sign is drawn twice: outline for the drawing, colour for the print */
function paint(w,h,fn,px=110){px=Math.min(px,2048/Math.max(w,h));return[0,1].map(line=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const x=c.getContext('2d');x.scale(px,px);if(line){x.fillStyle=PAPER;x.fillRect(0,0,w,h);x.strokeStyle=LINE;x.lineWidth=1.6/px*1.1;x.lineJoin='round'}
const P={x,line,w,h,R(a,b,W,H,f,q=0){x.beginPath();q?x.roundRect(a,b,W,H,q):x.rect(a,b,W,H);if(line){x.fillStyle=PAPER;x.fill();x.stroke()}else{x.fillStyle=f;x.fill()}},
P(pts,f){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();if(line){x.stroke()}else{x.fillStyle=f;x.fill()}},
C(a,b,q,f){x.beginPath();x.arc(a,b,q,0,7);if(line){x.fillStyle=PAPER;x.fill();x.stroke()}else{x.fillStyle=f;x.fill()}},
T(t,a,b,W,H,f,al='center'){let s=H*1.42;const F=k=>`800 ${k==1.25?'expanded':k<1?'condensed':'normal'} ${s*100}px ${FONT}`;x.save();x.translate(a,b);x.scale(.01,.01);x.font=F(1.25);let m=x.measureText(t).width/100;if(m>W){x.font=F(1);m=x.measureText(t).width/100}if(m>W){x.font=F(.75);m=x.measureText(t).width/100}if(m>W){s*=W/m;x.font=F(.75);m=W}x.translate((al=='center'?(W-m)/2:0)*100,(H/2+s*.335)*100);if(line){x.lineWidth=160/px*1;x.fillStyle=PAPER;x.fillText(t,0,0);x.strokeText(t,0,0)}else{x.fillStyle=f;x.fillText(t,0,0)}x.restore()},
I(a,b,s,f){if(!opt.logo)return;const H=s*opt.logo.height/opt.logo.width;x.save();if(line)x.globalAlpha=.28;x.drawImage(f?opt.logoLight:opt.logo,a,b,s,H);x.restore()},
D(d,a,b,s,f){x.save();x.translate(a,b);x.scale(s/24,s/24);x.lineWidth=line?1:1.9;x.lineCap='round';x.lineJoin='round';x.strokeStyle=line?LINE:f;d.forEach(q=>x.stroke(new Path2D(q)));x.restore()}};
fn(P);const t=new T.CanvasTexture(c);t.anisotropy=8;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.premultiplyAlpha=false;return t})}
/* ---- street furniture */
const win=(P,x,y,w,h,f=GLASS,fr=WHITE)=>{P.R(x-.09,y-.09,w+.18,h+.18,fr);P.R(x,y,w,h,f);P.R(x+w/2-.03,y,.06,h,fr)};
const shutter=(P,x,y,w,h,f)=>{P.R(x,y,w,h,f);P.x.globalAlpha=P.line?1:.25;for(let i=.22;i<h;i+=.22)P.R(x,y+i,w,.02,NAVY);P.x.globalAlpha=1};
const facade=(o,x,w,h,z,c,fn)=>o.art(w,h,x,0,z+.01,P=>{P.R(0,0,w,h,c);fn&&fn(P)},{edge:false});
const roof=(o,x,w,h,d,c)=>{o.box(w,.35,.18,x,h,-.18,c).box(.18,.35,d-.36,x,h,-d+.18,c).box(.18,.35,d-.36,x+w-.18,h,-d+.18,c).box(w,.35,.18,x,h,-d,c)};
const tank=(o,x,y,z)=>{o.box(1.3,.5,1.3,x-.65,y,z-.65,GREY).cyl(.62,1,x,y+.5,z,DARK,18,0,.62,1).cyl(.2,.18,x,y+1.5,z,DARK,10,0,.55,1)};
const ac=(o,x,y,z)=>o.box(.95,.62,.4,x,y,z,WHITE);
const awn=(o,x,y,w,c,c2,n=6)=>{const k=w/n;for(let i=0;i<n;i++){const g=new T.BufferGeometry(),a=x+i*k,b=a+k,p=[[a,y+.7,0],[b,y+.7,0],[b,y,1.05],[a,y,1.05],[b,y-.22,1.05],[a,y-.22,1.05]];const f=(...q)=>q.flatMap(j=>p[j]);g.setAttribute('position',new T.Float32BufferAttribute(f(0,3,2,0,2,1,3,5,4,3,4,2),3));g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(24),2));o.geo(g,i%2?c2:c)}};
const tree=(x,z,s=1)=>{const o=new Obj();o.cyl(.13*s,1.5*s,x,0,z,'#a3653a',7);[[0,2.3,0,1],[.5,1.8,.35,.66],[-.45,1.85,.3,.6]].forEach(q=>o.geo(new T.IcosahedronGeometry(q[3]*s,1),q[3]==1?LEAF:'#6dbb52',x+q[0]*s,q[1]*s,z+q[2]*s,0,1));return o.done()};
const lamp=(x,z)=>{const o=new Obj({shadow:false});o.cyl(.06,4.4,x,0,z,DARK,8).box(.08,.08,1.1,x-.04,4.3,z-1.05,DARK).done();const l=new Obj({shadow:false,glow:1});l.box(.26,.1,.5,x-.13,4.2,z-1.15,'#fff3c4').done()};
/* ground */
const ground=new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2),mat({},{VC:1}));{const n=4,a=new Float32Array(n*3),k=new T.Color('#ffc832');for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);ground.geometry.setAttribute('color',new T.BufferAttribute(a,3))}S.add(ground);
const flat=(x,z,w,d,c,y,g)=>{const o=new Obj({shadow:false,gx:g});const p=new T.PlaneGeometry(w,d).rotateX(-Math.PI/2);o.geo(p,c,x+w/2,y,z+d/2);return o.done()};
flat(-34,1.7,82,5,'#5d667c',.006);flat(-34,0,82,1.7,'#f7dcb4',.01);for(let i=-32;i<46;i+=3)flat(i,4.1,1.5,.14,WHITE,.014);
/* ---- the street, left to right */
const text2=(P,a,b,c)=>P.T(a,P.w*.06,P.h*.12,P.w*.88,P.h*.76,b);
{const o=new Obj(),x=-29,w=6,h=9.2;o.box(w,h,5,x,0,-5,PINK);roof(o,x,w,h,5,WHITE);tank(o,x+4.6,h+.0,-3.4);facade(o,x,w,h,0,PINK,P=>{for(let j=0;j<2;j++)for(let i=0;i<3;i++)win(P,.55+i*1.85,1.2+j*2.6,1.15,1.35);P.R(0,6.2,w,.14,WHITE);P.R(2.2,7,1.6,2.2,NAVY);win(P,.4,7,1.3,1.3);win(P,4.3,7,1.3,1.3)});o.box(w-.6,.12,.8,x+.3,2.7,0,WHITE);o.box(.3,5,1.15,x+w,3,-1.3,NAVY);o.art(5,1,x+.5,5.86,.12,P=>{P.R(0,0,5,1,NAVY);text2(P,'Hotel Deccan',Y)},{glow:1});o.box(5,1,.1,x+.5,5.86,0,NAVY);ac(o,x+5,3.4,0);o.done()}
const flex=(()=>{const o=new Obj(),x=-21,w=6.6,h=3.5;o.box(w,h,4.6,x,0,-4.6,TEAL);roof(o,x,w,h,4.6,WHITE);facade(o,x,w,h,0,TEAL,P=>{shutter(P,.5,.9,2.4,2.6,'#e8edf2');shutter(P,3.6,.9,2.4,2.6,'#e8edf2')});for(const a of[.6,3.3,6])o.box(.14,2,.14,x+a-.07,h,-2,GREY).box(.1,.1,1.5,x+a-.05,h+.9,-3.4,GREY);o.box(w+.4,.14,.2,x-.2,h+1.4,-2,GREY).box(w+.4,.14,.2,x-.2,h+5.1,-2,GREY).done();
const b=o.art(w,3.56,x,h+1.54,-1.78,P=>{const W=P.w,H=P.h;P.R(0,0,W,H,Y);P.P([[W*.63,0],[W,0],[W,H],[W*.45,H]],NAVY);P.T('Grand',.4,.42,3.1,1.25,NAVY,'left');P.T('opening',.4,1.72,2.7,1.1,NAVY,'left');P.C(W*.8,H*.5,1.05,PINK);P.T('Sunday',W*.8-.85,H*.5-.4,1.7,.8,WHITE)},{px:160,glow:1});
const ro=new Obj({shadow:false});ro.cyl(.17,w+.3,0,-(w+.3)/2,0,WHITE,14,[0,0,Math.PI/2],.17,1);ro.f[0].translate(0,(w+.3)/2,0);ro.e[0].translate(0,(w+.3)/2,0);ro.done();return{b,ro,x,w,top:h+1.54+3.56}})();
{const o=new Obj(),x=-13.4,w=4.6,h=6;o.box(w,h,5,x,0,-5,WHITE);roof(o,x,w,h,5,SKY);tank(o,x+1.2,h,-3.6);facade(o,x,w,h,0,WHITE,P=>{win(P,.5,.7,1.4,1.4,GLASS,SKY);win(P,2.6,.7,1.4,1.4,GLASS,SKY);P.R(0,2.55,w,1.0,WHITE);win(P,.4,4,2,1.5,GLASS,SKY);P.R(2.9,3.9,1.2,2.1,SKY)});o.box(w-.3,.95,.16,x+.15,2.5,0,SKY);o.art(w-.3,.95,x+.15,2.5,.17,P=>{P.R(0,0,P.w,P.h,SKY);P.R(.32,.4,.52,.16,WHITE);P.R(.5,.22,.16,.52,WHITE);P.T('City Care',1.1,.12,3,.7,WHITE)},{glow:1});awn(o,x+.15,2,1.2+1.4,SKY,WHITE,5);o.done()}
const sai=(()=>{const o=new Obj({pre:1}),x=-7.8,w=6.8,h=6.4;o.box(w,h,5,x,0,-5,'#fff7e3');roof(o,x,w,h,5,NAVY);tank(o,x+1.3,h,-3.7);facade(o,x,w,h,0,'#fff7e3',P=>{win(P,.4,3.3,3.5,2.5,GLASS,NAVY);P.R(.7,3.7,1.1,1.6,PINK);P.R(2.2,3.6,1.2,1.2,Y);P.R(4.4,3.2,1.6,3.2,NAVY);P.R(4.6,3.4,1.2,2.6,GLASS);win(P,.6,.5,1.5,1.2,GLASS,NAVY);win(P,2.65,.5,1.5,1.2,GLASS,NAVY);win(P,4.7,.5,1.5,1.2,GLASS,NAVY)});o.box(w-.4,1.35,.32,x+.2,3.22,0,NAVY).done();
const b=o.art(w-.4,1.35,x+.2,3.22,.34,P=>{P.R(0,0,P.w,P.h,NAVY);P.I(.6,.2,5.2,1)},{glow:1,px:240});b.position.y+=0;return{o,b,x,w}})();
{const o=new Obj(),x=.4,w=4.8,h=4.3;o.box(w,h,4.4,x,0,-4.4,CORAL);roof(o,x,w,h,4.4,WHITE);facade(o,x,w,h,0,CORAL,P=>{win(P,.4,1.75,2.4,2.1);P.R(3.2,1.7,1.2,2.6,WHITE)});o.box(w-.3,1,.16,x+.15,2.95,0,DARK);o.art(w-.3,1,x+.15,2.95,.17,P=>{P.R(0,0,P.w,P.h,DARK);text2(P,'Pro Sports',WHITE)},{glow:1});o.done()}
const wall=(()=>{const o=new Obj(),x=6.2,w=4.6,h=8.8;o.box(w,h,6,x,0,-6,CREAM);roof(o,x,w,h,6,CORAL);tank(o,x+1.2,h,-4.4);facade(o,x,w,h,0,CREAM,P=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++)win(P,.6+i*2,1+j*2.7,1.3,1.5,GLASS,CORAL);shutter(P,.5,6.3,3.6,2.5,TEAL)});for(let j=0;j<2;j++)o.box(w-.5,.1,.8,x+.25,3.4+j*2.7,0,WHITE).box(w-.5,.55,.06,x+.25,3.5+j*2.7,.74,CORAL);o.done();
const b=o.art(6,8.8,x+w+.012,0,0,P=>{const W=6,H=8.8;P.R(0,0,W,H,PINK);P.C(3,3.2,2.35,Y);P.C(3,3.2,1.5,CORAL);for(let i=0;i<9;i++){const a=i*Math.PI/4.5+.3;P.C(3+Math.cos(a)*2.35,3.2+Math.sin(a)*2.35,.34,WHITE)}P.P([[0,6.1],[1.5,5],[3,6.1],[4.5,5],[6,6.1],[6,8.8],[0,8.8]],TEAL);P.P([[0,7],[1.5,5.9],[3,7],[4.5,5.9],[6,7],[6,8.8],[0,8.8]],NAVY);P.T('Fresh juice',.4,7.35,5.2,1.05,WHITE)},{side1:1,px:120});return{b}})();
tree(14.3,-5.2,1.1);tree(16.2,-3.4,.8);
/* Charminar, the landmark behind the lane */
{const o=new Obj(),X=16,Z=-20,c='#f3d9a4',d='#e2bd7b';o.box(7,7,7,X-3.5,0,Z-3.5,c).box(7.6,.35,7.6,X-3.8,7,Z-3.8,d).box(6,1.6,6,X-3,7.35,Z-3,c).box(6.5,.3,6.5,X-3.25,8.95,Z-3.25,d);for(const a of[-1,1])for(const b of[-1,1]){const x=X+a*3.4,z=Z+b*3.4;o.cyl(.62,12.4,x,0,z,c,12,0,.72,40);[4.2,7.3,9.8,12].forEach(y=>o.cyl(.95,.3,x,y,z,d,12));o.geo(new T.SphereGeometry(.66,12,6,0,Math.PI*2,0,Math.PI/2),d,x,12.4,z,0,1);o.cyl(.02,.9,x,13,z,DARK,5,0,.07)}const arch=P=>{P.R(0,0,7,7,c);const x=P.x,q=(a,b,w,h,f)=>{x.beginPath();x.moveTo(a,b+h);x.lineTo(a,b+w*.55);x.quadraticCurveTo(a,b+w*.2,a+w/2,b);x.quadraticCurveTo(a+w,b+w*.2,a+w,b+w*.55);x.lineTo(a+w,b+h);x.closePath();if(P.line)x.stroke();else{x.fillStyle=f;x.fill()}};q(1.3,1.6,4.4,5.4,d);q(1.75,2.1,3.5,4.9,'#8a5a3c')};o.art(7,7,X-3.5,0,Z+3.52,arch,{edge:false});o.art(7,7,X+3.52,0,Z+3.5,arch,{edge:false,side1:1});o.done()}
const moda=(()=>{const o=new Obj(),x=17.6,w=8,h=4.2;o.box(w,h,5,x,0,-5,NAVY);roof(o,x,w,h,5,WHITE);facade(o,x,w,h,0,NAVY,P=>{win(P,.4,1,3,2.8,'#ffd9e6');win(P,4.6,1,3,2.8,'#ffd9e6');P.C(1.2,1.9,.25,PINK);P.P([[.75,3.8],[1,2.2],[1.4,2.2],[1.65,3.8]],PINK);P.C(5.4,1.9,.25,CORAL);P.P([[4.95,3.8],[5.2,2.2],[5.6,2.2],[5.85,3.8]],CORAL);P.R(3.6,1.4,.8,2.8,WHITE)});o.done();
const Gl={M:[[[0,0],[0,7],[1.7,7],[3,4.4],[4.3,7],[6,7],[6,0],[4.4,0],[4.4,3.9],[3.4,1.9],[2.6,1.9],[1.6,3.9],[1.6,0]]],O:[[[1.5,0],[0,1.5],[0,5.5],[1.5,7],[4.5,7],[6,5.5],[6,1.5],[4.5,0]],[[2.1,1.6],[3.9,1.6],[4.4,2.1],[4.4,4.9],[3.9,5.4],[2.1,5.4],[1.6,4.9],[1.6,2.1]]],D:[[[0,0],[0,7],[4.2,7],[6,5.2],[6,1.8],[4.2,0]],[[1.6,1.6],[3.6,1.6],[4.4,2.4],[4.4,4.6],[3.6,5.4],[1.6,5.4]]],A:[[[0,0],[2,7],[4.2,7],[6.2,0],[4.5,0],[4.1,1.5],[2.1,1.5],[1.7,0]],[[2.5,2.9],[3.7,2.9],[3.1,5.2]]]};
return[...'MODA'].map((ch,i)=>{const [a,b]=Gl[ch],sh=new T.Shape(a.map(p=>new T.Vector2(p[0]*.29,p[1]*.4)));if(b)sh.holes.push(new T.Path(b.map(p=>new T.Vector2(p[0]*.29,p[1]*.4))));const l=new Obj({at:[x+.25+i*1.92,h+.35,-1.3],glow:1});l.geo(new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false}),[Y,PINK,SKY,CORAL][i]);return l.done()})})();
const vin=(()=>{const o=new Obj(),x=27,w=6.4,h=4.8;o.box(w,h,5,x,0,-5,SKY);roof(o,x,w,h,5,WHITE);facade(o,x,w,h,0,SKY,P=>{P.R(.3,1.3,5.8,3.3,WHITE);P.R(.42,1.42,5.56,3.06,'#c9ecf8');P.R(4.2,1.42,.08,3.06,WHITE)});o.box(w-.3,.9,.16,x+.15,3.75,0,WHITE);o.art(w-.3,.9,x+.15,3.75,.17,P=>{P.R(0,0,P.w,P.h,WHITE);text2(P,'Corner bakery',PINK)},{glow:1});o.done();
const st=[[.9,1.7,1.5,(P)=>{P.C(.75,.75,.74,PINK);P.T('Hot',.25,.2,1,.55,WHITE);P.T('buns',.2,.72,1.1,.5,WHITE)}],[2.6,.75,1.25,P=>{P.C(.62,.62,.61,Y);P.T('Open',.1,.32,1.05,.6,NAVY)}],[2.2,2.1,1.6,P=>{P.R(0,.35,1.6,.9,NAVY,.2);P.T('Fresh daily',.12,.5,1.36,.6,WHITE)}],[4.55,1.5,1.3,P=>{P.C(.65,.65,.64,TEAL);P.T('Eggless',.1,.38,1.1,.52,WHITE)}]].map(([a,b,s,f])=>{const m=o.art(s,s,x+a,b*.85,.05,f,{edge:false,px:200});m.home=m.position.clone();return m});
const ro=[PINK,Y,TEAL,NAVY].map((c,i)=>{const q=new Obj({at:[x+7.2+i*.95,0,.3+(i%2)*.7]});q.cyl(.4,[2.3,2.9,2,2.6][i],0,0,0,c,22).cyl(.17,.04,0,[2.3,2.9,2,2.6][i],0,'#d9bf94',14);return q.done()});return{st,ro}})();
{const o=new Obj(),x=38,w=6.6,h=9.6;o.box(w,h,5.4,x,0,-5.4,'#dfe7ff');roof(o,x,w,h,5.4,NAVY);facade(o,x,w,h,0,'#dfe7ff',P=>{for(let j=0;j<3;j++)P.R(.4,.7+j*1.95,w-.8,1.25,SKY);P.R(.4,7.4,3.6,2.2,GLASS);P.R(4.6,7.2,1.4,2.4,NAVY)});o.box(w-.4,1.1,.2,x+.2,6.0-.0-3.1,0,NAVY);o.art(w-.4,1.1,x+.2,2.9,.21,P=>{P.R(0,0,P.w,P.h,NAVY);text2(P,'Metro Bank',WHITE)},{glow:1});o.done()}
[-30.5,-14.2,-.2,11.6,26.2,36.6].forEach(x=>lamp(x,1.5));tree(-7.9,.9,.62);tree(5.8,.9,.62);tree(26,.95,.55);
/* van: drives in as a drawing, leaves the gantry in colour */
const mkVan=(c)=>{const o=new Obj({sh:'#454c60'});const sh=new T.Shape();[[-3,.45],[-3,1.35],[-2.7,1.6],[-1.95,1.8],[-1.15,2.85],[-.8,3],[2.85,3],[3,2.8],[3,.45]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));o.geo(new T.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false}),c,0,0,-1);for(const x of[-1.9,1.9])for(const z of[-.95,.95])o.geo(new T.CylinderGeometry(.48,.48,.24,18),DARK,x,.48,z,[Math.PI/2,0,0],40);o.box(.12,.3,2.04,-3.1,.5,-1.02,DARK).box(.1,.24,.4,-3.06,1.05,.5,CREAM).box(.1,.24,.4,-3.06,1.05,-.9,CREAM);o.done();return o};
const van=mkVan(WHITE);van.art(3.7,1.9,-.75,.95,1.012,P=>{P.R(0,0,3.7,1.9,Y);P.P([[0,1.2],[3.7,.7],[3.7,1.9],[0,1.9]],NAVY);P.T('Biryani',.25,.12,3.2,.8,NAVY);P.T('on wheels',.6,1.08,2.7,.6,Y)},{px:180});van.art(1.15,1.05,-1.95,1.65,1.013,P=>{P.P([[.12,1],[.85,.08],[1.1,.08],[1.1,1]],GLASS);if(!P.line){P.x.globalCompositeOperation='destination-in';P.P([[.02,1.05],[.84,0],[1.15,0],[1.15,1.05]],'#000')}},{edge:false}).visible=true;
/* auto rickshaw */
const auto=(()=>{const o=new Obj({at:[-24,0,5.5],sh:'#454c60'});const s=new T.Shape();[[-1.3,.35],[-1.35,1.05],[-.95,1.15],[-.6,2.05],[1.05,2.1],[1.3,1.7],[1.3,.35]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));o.geo(new T.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:false}),Y,0,0,-.65);o.box(1.55,.95,.02,-.62,1.0,.66,DARK);[[-1,0],[.85,.5],[.85,-.5]].forEach(w=>o.geo(new T.CylinderGeometry(.3,.3,.14,14),DARK,w[0],.3,w[1],[Math.PI/2,0,0],40));return o.done()})();
/* the printer: a gantry wide enough for a street */
const gan=new T.Group();S.add(gan);{const q=new Obj({pre:1,shadow:false});gan.add(q.g);q.box(.5,15,.5,-.25,0,7.5,DARK).box(.5,15,.5,-.25,0,-8,DARK).box(.9,1,17,-.45,14.4,-8.6,DARK).box(1.1,.4,1.4,-.55,0,7,GREY).box(1.1,.4,1.4,-.55,0,-8.4,GREY).done()}
const hd=new Obj({pre:1,shadow:false});gan.add(hd.g);hd.box(1.5,1.7,2.4,-.75,13.2,-1.2,'#3a4160');[SKY,PINK,Y,DARK].forEach((c,i)=>hd.box(.34,.5,2,-.72+i*.37,12.75,-1,c));hd.done();
/* ---- workshop: one sign taken apart (process) */
PAR=zone[1];const wx={value:-40},Z2=40;const ws=(()=>{const o=new Obj({gx:wx});o.box(8.4,7,.4,-4.2,0,Z2-3.4,CREAM).done();const L=[];const add=(f,o2={})=>{const q=new Obj({gx:wx,shadow:false,glow:o2.glow||0});f(q);q.done();L.push(q);return q};
add(q=>q.box(6.4,2.8,.35,-3.2,2.6,0,NAVY));add(q=>{q.box(6,2.4,.06,-3,2.8,0,WHITE);for(let i=0;i<8;i++)for(let j=0;j<3;j++)q.box(.34,.2,.08,-2.75+i*.74,3.05+j*.8,.06,'#ffe9a8')},{glow:1});add(q=>q.box(6.2,2.6,.1,-3.1,2.7,0,'#fff2cf'),{glow:1});add(q=>{q.art(6.2,2.6,-3.1,2.7,.02,P=>{P.R(0,0,P.w,P.h,Y);P.I(.45,.8,5.3,0)},{px:240,glow:1});q.box(6.2,.02,.02,-3.1,2.7,-.02,Y)},{glow:1});add(q=>{const c=DARK;q.box(6.6,.2,.4,-3.3,2.5,0,c).box(6.6,.2,.4,-3.3,5.3,0,c).box(.2,2.6,.4,-3.3,2.7,0,c).box(.2,2.6,.4,3.1,2.7,0,c)});
const tape=new Obj({gx:wx,pre:1,shadow:false});tape.box(6.4,.12,.05,-3.2,2.1,Z2-2.94,Y);for(let i=0;i<14;i++)tape.box(.03,.12,.06,-3.1+i*.48,2.1,Z2-2.94,DARK);tape.box(.5,.5,.3,3.2,1.85,Z2-3,CORAL).done();
const lad=new Obj({gx:wx});lad.box(.1,6.2,.1,3.2,0,Z2-1.1,GREY).box(.1,6.2,.1,4.2,0,Z2-1.1,GREY);for(let i=1;i<10;i++)lad.box(1,.07,.07,3.2,i*.6,Z2-1.08,GREY);lad.done();return{L,tape,lad}})();
/* ---- one shop, seven trades (industries) */
PAR=zone[2];const kx={value:-40},Z3=80,shop=(()=>{const o=new Obj({at:[0,0,Z3],gx:kx}),w=8,h=5.2;o.box(w,h,5,-4,0,-5,WHITE);o.f.at(-1);roof(o,-4,w,h,5,NAVY);tank(o,-2.4,h,-3.6);o.box(w-.4,1.4,.3,-3.8,3.6,0,NAVY);o.done();const f=o.art(w,h,-4,0,.01,P=>P.R(0,0,8,5.2,WHITE),{edge:false,px:140}),b=o.art(w-.4,1.4,-3.8,3.6,.31,P=>P.R(0,0,7.6,1.4,NAVY),{glow:1,px:200});tree(6.2,Z3+.4,.9).m.material.uniforms.gx=kx;return{o,f,b}})();
S.traverse(e=>{if(e.material&&e.material.uniforms&&e.material.uniforms.gx===G.gx&&e.getWorldPosition(new T.Vector3()).z>60)e.material.uniforms.gx=kx});
let trade=null,kt=1;const setTrade=(n,c,c2,icon)=>{trade=n;shop.f.re(P=>{P.R(0,0,8,5.2,c2);P.R(.4,2,4.4,2.9,WHITE);P.R(.52,2.12,4.16,2.66,'#d6f0fa');P.D(icon,1.6,2.4,2.1,c);P.R(5.4,1.9,2,3.3,c);P.R(5.6,2.1,1.6,2.5,GLASS)});shop.b.re(P=>{P.R(0,0,P.w,P.h,c);text2(P,n,WHITE)});kt=0};
let W=1,H=1,phone=false,Q=1,slow=0,lt=0,tm=0;const size=(w,h)=>{W=w;H=h;phone=w<900&&w<h*1.1;const d=opt.shot||Math.max(1,Math.min(devicePixelRatio||1,phone?2:1.75)*Q);r.setPixelRatio(d);r.setSize(w,h,false);G.res.value.set(w*d,h*d);G.dpr.value=d;lm.resolution.set(w,h);lm.linewidth=phone?1:1.25};
const F=new T.Vector3(),bgc=new T.Color(),lc=new T.Color(LINE),ln=new T.Color('#5a68b8');
/* st:{f:[x,y,z],s,px,py,gx,flex,sign,van,wall,moda,vin,proc,night,still} */
function draw(st,now,trail){const gap=now-lt,dt=Math.min(.05,gap/1000);lt=now;tm+=st.still?0:dt;if(!st.still&&!opt.shot&&gap<400){slow=gap>26?slow+1:Math.max(0,slow-2);if(slow>24&&Q>.6){Q*=.8;slow=0;size(W,H)}}
const asp=W/H,vh=phone?st.s*1.12/asp:Math.max(st.s*1.75,st.s*2.6/asp),vw=vh*asp;F.set(...st.f).addScaledVector(R,-(st.px-.5)*vw).addScaledVector(U,(st.py-.5)*vh);cam.left=-vw/2;cam.right=vw/2;cam.top=vh/2;cam.bottom=-vh/2;cam.position.copy(F).addScaledVector(dir,220);cam.lookAt(F);cam.updateProjectionMatrix();
zone[1].visible=st.f[2]>16&&st.f[2]<66;zone[2].visible=st.f[2]>54;G.gx.value=st.gx;G.night.value=st.night;lm.color.copy(lc).lerp(ln,st.night);gan.visible=st.gan&&st.f[2]<25;gan.position.x=st.gx;hd.g.position.z=st.still?0:Math.sin(tm*2.4+st.gx*1.7)*5.4;
{const t=st.flex,k=Math.max(.001,t);flex.b.scale.y=k;flex.b.position.y=flex.top-3.56*k/2;flex.ro.g.position.set(flex.x+flex.w/2,flex.top-3.56*k,-1.7);flex.ro.g.visible=t<.995}
sai.o.pre.value=1;sai.b.material.uniforms.glow.value=1;sai.b.position.z=.34+(1-st.sign)*3.2;sai.b.position.y=3.22+.675+Math.sin((1-st.sign)*Math.PI)*.7;
van.g.position.set(mix(17,-3.4,st.van)-(st.van>=1?0:0),st.still?0:Math.abs(Math.sin(st.van*60))*.03,3.1);van.sh();auto.g.position.x=st.still?-24:-34+((tm*2.2)%80);auto.sh();
wall.b.material.uniforms.rev.value=st.wall>=1?2:st.wall;
moda.forEach((l,i)=>{const t=cl(st.moda*2.2-i*.4);const b=t<1?1-Math.pow(1-t,3):1;l.g.position.y=4.55+(1-b)*14;l.g.rotation.y=(1-b)*2.4;l.g.visible=t>0;l.sh()});
vin.st.forEach((m,i)=>{const t=ss(0,1,cl(st.vin*2-i*.33));m.position.set(m.home.x+(1-t)*(5+i),m.home.y+Math.sin(t*Math.PI)*2.4,m.home.z+(1-t)*4);m.rotation.set(0,(1-t)*2.6,(1-t)*3);m.visible=t>0});
{const p=st.proc,sp=ss(1.85,2.4,p)*(1-ss(3.02,3.55,p));wx.value=mix(-9,9,ss(1.95,2.85,p));ws.L.forEach((q,i)=>{q.g.visible=p>.85;q.g.position.set(0,(1-ss(.85,1.25,p))*2,Z2-2.95+[0,.36,.5,.62,.3][i]+sp*[0,1.7,3.4,5.2,7][i])});ws.tape.g.visible=p<1.6;ws.lad.g.visible=p>2.95&&p<4;ws.lad.sh();const on=ss(4.08,4.2,p);ws.L.forEach((q,i)=>q.g.traverse(e=>{const u=e.material&&e.material.uniforms;if(u&&u.glow&&i>0&&i<4)u.glow.value=on}));if(st.zone==1){G.night.value=on;lm.color.copy(lc).lerp(ln,on)}}
kt=st.still?1:Math.min(1,kt+dt/1.1);kx.value=mix(-6,9,ss(0,1,kt));
/* pointer leaves wet ink that fades back to line */
mx.globalCompositeOperation='source-over';mx.fillStyle='rgba(0,0,0,.035)';mx.fillRect(0,0,256,160);if(trail)for(const q of trail){const a=q[0]*256,b=(1-q[1])*160,R0=phone?34:21;const g=mx.createRadialGradient(a,160-b,0,a,160-b,R0);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');mx.fillStyle=g;mx.fillRect(a-R0,160-b-R0,R0*2,R0*2)}mt.needsUpdate=true;
const n=G.night.value;bgc.set(PAPER);r.setClearColor(bgc);r.render(S,cam);return n}
return{size,draw,setTrade,get phone(){return phone}}}
