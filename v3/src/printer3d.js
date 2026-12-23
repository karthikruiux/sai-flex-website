// The 3D print shop in "How we work". p runs 0..5, one unit per step. Build: npx esbuild src/printer3d.js --bundle --minify --outfile=assets/printer3d.js
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,PlaneGeometry,BoxGeometry,CylinderGeometry,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,DirectionalLight,SpotLight,PMREMGenerator,CanvasTexture,CatmullRomCurve3,Vector3,PCFShadowMap,NeutralToneMapping,SRGBColorSpace,DoubleSide,AdditiveBlending,LineSegments,EdgesGeometry,LineBasicMaterial} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
window.saiPrinter=(host,art)=>{
const r=new WebGLRenderer({antialias:true,alpha:true});r.shadowMap.enabled=true;r.shadowMap.type=PCFShadowMap;r.toneMapping=NeutralToneMapping;host.append(r.domElement);
const s=new Scene();s.environment=new PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.6;const cam=new PerspectiveCamera(30,2,.1,200);
const sun=new DirectionalLight('#fff',2.2);sun.position.set(-7,13,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:13,bottom:-12});sun.shadow.radius=7;sun.shadow.bias=-.0006;s.add(sun);
const fl=new Mesh(new PlaneGeometry(120,80),new ShadowMaterial({opacity:.2}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl);
const P=new Group();s.add(P);const parts=[];const box=(w,h,d,c,x,y,z,from,o={})=>{const m=new Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(w,h,d)*.18),new MeshStandardMaterial({color:c,roughness:.42,metalness:.25,...o}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;P.add(m);if(from)parts.push([m,m.position.clone(),new Vector3(...from)]);return m};
const bw=9.4;
[-1,1].forEach(k=>{box(.4,3.1,.9,'#3b4146',k*5.4,1.55,-1.2,[k*14,0,0]);box(.55,.2,2.8,'#1b1e21',k*5.4,.1,-1,[k*16,0,4])});
box(12,1.05,1.8,'#22262a',0,3.45,-1.2,[0,11,0]);box(12,.5,1.2,'#33383d',0,4.3,-1.45,[0,16,0]);box(bw+.6,.14,.6,'#0c0e10',0,2.95,-.2,[0,0,12]);
const bar=new Mesh(new BoxGeometry(12,.05,.06),new MeshBasicMaterial({color:'#fbb404'}));bar.position.set(0,3.02,-.28);P.add(bar);parts.push([bar,bar.position.clone(),new Vector3(0,9,3)]);
const scr=box(1.1,.7,.1,'#0b0c0d',4.9,4.75,-.75,[6,9,0],{emissive:'#fbb404',emissiveIntensity:.5});scr.rotation.x=-.35;
const head=new Group();P.add(head);const hb=new Mesh(new RoundedBoxGeometry(1.7,.75,.55,4,.1),new MeshStandardMaterial({color:'#0d0f11',roughness:.3}));hb.castShadow=true;head.add(hb);['#00a0dc','#e5007e','#fbb404','#e9eaec'].forEach((c,i)=>{const m=new Mesh(new RoundedBoxGeometry(.28,.5,.1,3,.04),new MeshStandardMaterial({color:c,roughness:.35,emissive:c,emissiveIntensity:.25}));m.position.set(-.54+i*.36,.02,.29);head.add(m)});parts.push([head,new Vector3(0,3.5,-.05),new Vector3(0,7,9)]);
// artwork
const L=9.4*.52*1.0,c=document.createElement('canvas');c.width=2048;c.height=1065;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,2048,1065);const po=(f,...a)=>{x.fillStyle=f;x.beginPath();a.forEach(q=>x.lineTo(...q));x.fill()};
po('#00a0dc',[0,1065],[0,800],[230,800],[0,1065]);po('#fbb404',[0,1065],[230,800],[1500,800],[1270,1065]);po('#e5007e',[1300,1065],[1530,800],[1780,800],[1550,1065]);po('#0f1114',[1580,1065],[1810,800],[2048,800],[2048,1065]);
if(art)x.drawImage(art,124,240,1800,1800*art.naturalHeight/art.naturalWidth);
const tx=new CanvasTexture(c);tx.colorSpace=SRGBColorSpace;tx.anisotropy=8;
const NX=24,NY=90,g=new PlaneGeometry(bw,L,NX,NY),pos=g.attributes.position,uv=g.attributes.uv,mat=new MeshStandardMaterial({map:tx,roughness:1,envMapIntensity:.55,side:DoubleSide,emissive:'#fff',emissiveMap:tx,emissiveIntensity:0});const ban=new Mesh(g,mat);ban.castShadow=ban.receiveShadow=true;ban.frustumCulled=false;s.add(ban);
const cv=new CatmullRomCurve3([[2.95,-.15],[2.55,.12],[1.6,.3],[.75,.6],[.2,1.3],[.05,2.2],[.04,3.6],[.04,6],[.04,9]].map(a=>new Vector3(0,...a)));const CL=cv.getLength();
// blueprint of the artwork
const bp=new Group(),ed=new LineSegments(new EdgesGeometry(new BoxGeometry(bw,L,.02)),new LineBasicMaterial({color:'#e9a400',transparent:true}));const ghost=new Mesh(new PlaneGeometry(bw,L),new MeshBasicMaterial({map:tx,transparent:true,side:DoubleSide,toneMapped:false}));bp.add(ed,ghost);s.add(bp);
// posts and lamps for the finished sign
const sign=new Group();s.add(sign);[-1,1].forEach(k=>{const m=new Mesh(new CylinderGeometry(.13,.13,7.4,24),new MeshStandardMaterial({color:'#22262a',roughness:.35,metalness:.6}));m.position.set(k*3.3,3.7,-.2);m.castShadow=true;sign.add(m)});
const lamps=[-3,0,3].map(k=>{const a=new Mesh(new CylinderGeometry(.045,.045,1.3,12),new MeshStandardMaterial({color:'#22262a'}));a.rotation.x=Math.PI/2-.35;a.position.set(k,7.75,.45);const b=new Mesh(new CylinderGeometry(.12,.3,.4,24),new MeshStandardMaterial({color:'#17191b'}));b.position.set(k,7.85,1.05);b.rotation.x=.55;const h=new Mesh(new CylinderGeometry(.16,1.5,4.4,32,1,true),new MeshBasicMaterial({color:'#ffd777',transparent:true,opacity:0,side:DoubleSide,depthWrite:false}));h.position.set(k,5.7,.75);h.rotation.x=-.12;const l=new SpotLight('#ffd98a',0,14,.7,.8,1.4);l.position.set(k,8,1.6);l.target.position.set(k,4.4,0);sign.add(a,b,h,l,l.target);return[h,l]});
let W=2,H=1;const size=()=>{W=host.clientWidth||2;H=host.clientHeight||2;r.setPixelRatio(Math.min(devicePixelRatio,W<700?2:1.75));r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};size();
const v=new Vector3;const draw=(p,mx=0,my=0)=>{
const a=ss(0,.85,p),prod=cl((p-1.75)/1.35),ins=ss(3.15,4,p),lit=ss(4.15,4.7,p);
parts.forEach(([m,to,fr],i)=>{const t=ss(i*.05,.45+i*.055,p*1.05+.04);m.position.set(mix(fr.x+to.x,to.x,t),mix(fr.y+to.y,to.y,t),mix(fr.z+to.z,to.z,t));m.rotation.z=(1-t)*(i%2?1.2:-1.2)});
if(p>.9)head.position.x=prod>0&&prod<1?Math.sin(prod*Math.PI*9)*3.9:0;head.position.y=3.5+(1-ss(.4,.95,p))*7;
P.position.z=-ins*13;P.position.y=-ss(.35,1,ins)*8;P.visible=ins<.995;
const bi=ss(.95,1.35,p),bo=ss(1.6,1.95,p);bp.visible=bi>0&&bo<1;bp.position.set(0,mix(6.7,3.2,bo),mix(1.4,-.2,bo));bp.rotation.set(-.12-bo*1.2,(1-bi)*2.4,0);bp.scale.set(bi,bi*(1-bo*.9),bi);ghost.material.opacity=bi*.92;ed.material.opacity=1-bo;
ban.visible=prod>0;if(ban.visible){const lead=prod*(L+2.2);for(let i=0;i<pos.count;i++){const vv=uv.getY(i),X=(uv.getX(i)-.5)*bw;const d=lead-vv*L;let y=2.95,z=-.15-cl(-d,0,.3);if(d>0){cv.getPointAt(cl(d/CL),v);y=v.y+.03*Math.sin(X*1.3+vv*7)*cl(d-3);z=v.z}
const hy=2.35+(vv)*L,hz=.02+Math.sin(ins*Math.PI)*(1.6*Math.sin(vv*3+ins*6)+.5*Math.sin(X*.8+ins*9)),w=ss(0,1,cl(ins*1.5-(1-vv)*.5));
pos.setXYZ(i,X*(1),mix(y,hy,w)+Math.sin(w*Math.PI)*1.3,mix(z,hz,w))}pos.needsUpdate=true;g.computeVertexNormals()}
sign.visible=ins>.02;sign.position.z=-(1-ss(.55,1,ins))*2.5;sign.position.y=(1-ss(.15,.9,ins))*-9;lamps.forEach(([h,l],i)=>{const o=cl(lit*3-i*.8);h.material.opacity=o*.09;l.intensity=o*22});mat.emissiveIntensity=lit*.08;fl.material.opacity=mix(.2,.32,lit);
const asp=cam.aspect,far=cl(2.5/asp,1,3.1),orb=mix(-.75,0,a)+Math.sin(cl((p-1)/2.2)*Math.PI)*.42+ins*(1-lit)*-.3+mx*.16,R=mix(22,mix(19,18.2,prod),a)*far,ty=mix(3.1,mix(mix(3.4,2.4,ss(0,.3,prod)),4,ins),bi||a);
cam.position.set(Math.sin(orb)*R,mix(6.2,mix(8.4,5,ins),a)+my*-1.2+(far-1)*2.4,Math.cos(orb)*R);cam.lookAt(0,ty,0);r.render(s,cam)};
return{draw,size}};
