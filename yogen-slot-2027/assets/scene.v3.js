import * as THREE from './three.v1.js';
const COLORS={white:0xffffff,blue:0x4a90e2,gold:0xe8be46,rainbow:0xffd94d,dark:0x5a3d8a,none:0x000000};
export function createScene(container){
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
container.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,1,0.1,50);
camera.position.set(0,0,10);
scene.add(new THREE.AmbientLight(0xffffff,.92));
const sun=new THREE.DirectionalLight(0xfff2dd,1.15);
sun.position.set(2.5,4,6);scene.add(sun);
const fill=new THREE.DirectionalLight(0xdfeaff,.35);
fill.position.set(-3,1,5);scene.add(fill);
function glowTex(){
const c=document.createElement('canvas');c.width=c.height=256;
const g=c.getContext('2d');const gr=g.createRadialGradient(128,128,10,128,128,128);
gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.45,'rgba(255,255,255,.38)');gr.addColorStop(1,'rgba(255,255,255,0)');
g.fillStyle=gr;g.fillRect(0,0,256,256);
return new THREE.CanvasTexture(c);
}
const auraMat=new THREE.MeshBasicMaterial({map:glowTex(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const aura=new THREE.Mesh(new THREE.PlaneGeometry(7.4,7.4),auraMat);
aura.position.set(0,1.15,-1.6);scene.add(aura);
function rayTex(){
const c=document.createElement('canvas');c.width=c.height=512;
const g=c.getContext('2d');g.translate(256,256);
const cols=['#e0453a','#f08c2e','#f5d13d','#3a9e5f','#3a7bd5','#7a4fd0'];
for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.fillStyle=cols[i%6]+'55';g.beginPath();g.moveTo(0,0);g.lineTo(256,-26);g.lineTo(256,26);g.fill();}
return new THREE.CanvasTexture(c);
}
const rayMat=new THREE.MeshBasicMaterial({map:rayTex(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const rays=new THREE.Mesh(new THREE.PlaneGeometry(11,11),rayMat);
rays.position.set(0,1.0,-2.0);scene.add(rays);

/* ===== 3D毛根女子（プログラム生成・トゥーン＋黒フチ） =====
   元絵の特徴: ピンク髪＋頭頂リボン状お団子＋横流し前髪、白く丸い顔、
   大きな真っ黒丸目、小さくにっこり口、紺長袖で腕組み。 */
const gradData=new Uint8Array([90,150,210,255]);
const gradTex=new THREE.DataTexture(gradData,4,1,THREE.RedFormat);
gradTex.minFilter=gradTex.magFilter=THREE.NearestFilter;gradTex.needsUpdate=true;
function toon(color){return new THREE.MeshToonMaterial({color:color,gradientMap:gradTex});}
const M={
skin:toon(0xfdf3e3),hair:toon(0xf2a0a0),hairD:toon(0xe88d92),
navy:toon(0x1e4d78),navyD:toon(0x1a4266),black:new THREE.MeshBasicMaterial({color:0x140b08}),
white:new THREE.MeshBasicMaterial({color:0xffffff}),
cheek:new THREE.MeshBasicMaterial({color:0xf6b8b8,transparent:true,opacity:.75}),
mouth:toon(0x8e3b3b),sweat:toon(0x7ec8e3),gold:toon(0xe8be46)
};
const outlineMat=new THREE.MeshBasicMaterial({color:0x1a0f0a,side:THREE.BackSide});
function part(parent,geo,mat,x,y,z,sx,sy,sz,rz,outline){
const g=new THREE.Group();g.position.set(x,y,z);
if(rz)g.rotation.z=rz;
const m=new THREE.Mesh(geo,mat);m.scale.set(sx||1,sy||1,sz||1);g.add(m);
if(outline!==0){
const o=new THREE.Mesh(geo,outlineMat);
const k=outline||1.05;o.scale.set((sx||1)*k,(sy||1)*k,(sz||1)*k);g.add(o);
}
parent.add(g);return g;
}
const SPH=new THREE.SphereGeometry(1,28,22);
const chara=new THREE.Group();scene.add(chara);
const bodyG=new THREE.Group();chara.add(bodyG);
/* 体（紺の長袖セーター） */
part(bodyG,SPH,M.navy,0,-1.12,0,1.08,.98,.82);
/* 頭 */
const headG=new THREE.Group();headG.position.set(0,.52,.06);chara.add(headG);
part(headG,SPH,M.skin,0,0,0,1.02,.94,.88);
/* 髪（後ろ・横を覆い、顔を前に出す） */
part(headG,SPH,M.hair,0,.16,-.34,1.1,1.04,.96);
/* 前髪（横に流す斜めの塊＋左の尖り） */
part(headG,SPH,M.hair,-.2,.68,.5,1.06,.46,.52,-.34);
part(headG,new THREE.ConeGeometry(.42,1.15,20),M.hair,-1.18,.38,.34,.9,1,.62,1.85);
/* 横髪（左右の毛束。右は長め） */
part(headG,SPH,M.hairD,-1.0,-.28,.18,.34,.78,.42,.10);
part(headG,SPH,M.hair,1.0,-.42,.18,.36,.98,.44,-.08);
part(headG,new THREE.ConeGeometry(.3,.8,18),M.hair,.98,-1.28,.16,.9,1,.7,Math.PI);
/* お団子（リボン状に2つの膨らみ＋結び目） */
part(headG,SPH,M.hair,.52,1.32,-.08,.46,.56,.44,-.35);
part(headG,SPH,M.hair,1.08,1.18,-.08,.52,.5,.46,.4);
part(headG,SPH,M.hairD,.8,1.02,.1,.3,.28,.3);
/* 頬 */
part(headG,SPH,M.cheek,-.64,-.22,.72,.2,.13,.06,0,0);
part(headG,SPH,M.cheek,.64,-.22,.72,.2,.13,.06,0,0);
/* 目・瞳・キラッ・¥目 */
function makeEye(side){
const g=new THREE.Group();g.position.set(.37*side,.02,.84);headG.add(g);
const ball=part(g,SPH,M.black,0,0,0,.185,.225,.09,0,0);
const pupil=part(g,SPH,M.black,0,-.02,.07,.07,.09,.04,0,0);pupil.visible=false;
const spark=part(g,SPH,M.white,.07,.09,.08,.05,.05,.03,0,0);spark.visible=false;
const c=document.createElement('canvas');c.width=c.height=128;
const x=c.getContext('2d');x.fillStyle='#140b08';x.font='900 104px sans-serif';
x.textAlign='center';x.textBaseline='middle';x.fillText('¥',64,70);
const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
const yen=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),
new THREE.MeshBasicMaterial({map:tex,transparent:true}));
yen.position.z=.06;yen.visible=false;g.add(yen);
return {g,ball,pupil,spark,yen};
}
const eyeL=makeEye(-1),eyeR=makeEye(1);
/* 眉 */
function makeBrow(side){
const g=new THREE.Group();g.position.set(.37*side,.30,.9);headG.add(g);
const b=new THREE.Mesh(new THREE.TorusGeometry(.17,.032,8,20,Math.PI),M.black);
b.rotation.z=0;g.add(b);return g;
}
const browL=makeBrow(-1),browR=makeBrow(1);
/* 口（笑い／開き／小さいo／への字） */
const mouthG=new THREE.Group();mouthG.position.set(0,-.34,.88);headG.add(mouthG);
const mouthSmile=new THREE.Mesh(new THREE.TorusGeometry(.11,.03,8,20,Math.PI),M.black);
mouthSmile.rotation.z=Math.PI;mouthG.add(mouthSmile);
const mouthOpen=part(mouthG,SPH,M.mouth,0,-.03,0,.13,.1,.05,0,0);mouthOpen.visible=false;
const mouthO=new THREE.Mesh(new THREE.TorusGeometry(.055,.028,8,18),M.black);
mouthO.visible=false;mouthG.add(mouthO);
const mouthFrown=new THREE.Mesh(new THREE.TorusGeometry(.11,.03,8,20,Math.PI),M.black);
mouthFrown.position.y=-.12;mouthFrown.visible=false;mouthG.add(mouthFrown);
/* 汗・！・★ */
const sweatG=new THREE.Group();sweatG.visible=false;headG.add(sweatG);
[[-1.12,.5],[1.14,.62]].forEach(p=>{
part(sweatG,SPH,M.sweat,p[0],p[1],.55,.11,.15,.08,0,1.12);
part(sweatG,new THREE.ConeGeometry(.09,.22,14),M.sweat,p[0],p[1]+.18,.55,1,1,.7,0,1.12);
});
function textSprite(txt,color,size){
const c=document.createElement('canvas');c.width=c.height=128;
const x=c.getContext('2d');x.font='900 104px sans-serif';x.textAlign='center';x.textBaseline='middle';
x.lineWidth=14;x.strokeStyle='#1a0f0a';x.strokeText(txt,64,70);
x.fillStyle=color;x.fillText(txt,64,70);
const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),
new THREE.MeshBasicMaterial({map:tex,transparent:true}));
m.visible=false;headG.add(m);return m;
}
const bang=textSprite('!','#b81d22',.55);bang.position.set(1.3,.95,.6);
const starL=textSprite('★','#e8be46',.45);starL.position.set(-1.25,.9,.6);
const starR=textSprite('★','#e8be46',.4);starR.position.set(1.32,.55,.6);
/* 腕（長袖。肩を支点に回し、通常は腕組み） */
function makeArm(side){
const g=new THREE.Group();g.position.set(.88*side,-.62,.28);bodyG.add(g);
const cap=new THREE.CapsuleGeometry(.27,.95,6,16);
part(g,cap,side<0?M.navyD:M.navy,0,-.55,0,1,1,1);
part(g,SPH,M.skin,0,-1.18,.05,.17,.19,.15);
return g;
}
const armL=makeArm(-1),armR=makeArm(1);
/* 腕組み: 前で交差させる */
function poseArms(mode){
if(mode==='up'){armL.rotation.set(-.3,0,-2.55);armR.rotation.set(-.3,0,2.55);
armL.position.z=.28;armR.position.z=.28;}
else if(mode==='down'){armL.rotation.set(.15,0,-.35);armR.rotation.set(.15,0,.35);
armL.position.z=.1;armR.position.z=.1;}
else{armL.rotation.set(-.55,0,1.18);armR.rotation.set(-.62,0,-1.18);
armL.position.z=.55;armR.position.z=.72;}
}
let mood='normal';
function applyMood(name){
mood=name;
[eyeL,eyeR].forEach(e=>{
e.ball.visible=name!=='joy';e.yen.visible=name==='joy';
e.pupil.visible=name==='gloom';e.spark.visible=name==='expect';
const ballMesh=e.ball.children[0];
ballMesh.material=name==='gloom'?M.white:M.black;
const s=name==='absurd'?.38:name==='doya'?.62:1;
e.ball.scale.set(1,s,1);
});
browL.rotation.z=name==='gloom'?.45:name==='doya'?-.18:name==='expect'||name==='joy'?.12:0;
browR.rotation.z=name==='gloom'?-.45:name==='doya'?.18:name==='expect'||name==='joy'?-.12:0;
browL.position.y=browR.position.y=(name==='expect'||name==='joy')?.38:.30;
mouthSmile.visible=name==='normal'||name==='expect'||name==='doya';
mouthSmile.scale.setScalar(name==='expect'?1.35:name==='doya'?.9:1);
mouthSmile.position.x=name==='doya'?.05:0;
mouthSmile.rotation.z=name==='doya'?Math.PI-.35:Math.PI;
mouthOpen.visible=name==='joy';
mouthO.visible=name==='absurd';
mouthFrown.visible=name==='gloom';
sweatG.visible=name==='gloom'||name==='absurd';
bang.visible=name==='absurd';
starL.visible=starR.visible=name==='joy';
poseArms(name==='joy'?'up':name==='gloom'?'down':'cross');
headG.rotation.z=name==='doya'?.09:name==='gloom'?.06:0;
}

const MAXP=150;
const pGeo=new THREE.BufferGeometry();
const pPos=new Float32Array(MAXP*3),pVel=[];
for(let i=0;i<MAXP;i++){pPos[i*3+1]=-99;pVel.push([0,0,0]);}
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({color:0xe8be46,size:.11,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
const points=new THREE.Points(pGeo,pMat);scene.add(points);
let pAlive=0,pCount=MAXP,lite=false;
let pose='start',t0=performance.now(),jumpT=-9;
let auraTarget=0,rayTarget=0;
function resize(){
const w=container.clientWidth||1,h=container.clientHeight||1;
renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
function burst(color,n){
pMat.color.set(color||0xe8be46);
const count=Math.min(n||90,pCount);
for(let i=0;i<count;i++){
pPos[i*3]=(Math.random()-.5)*1.6;pPos[i*3+1]=1.0+(Math.random()-.5)*.8;pPos[i*3+2]=-.4;
const a=Math.random()*Math.PI*2,sp=1.4+Math.random()*2.6;
pVel[i]=[Math.cos(a)*sp,Math.sin(a)*sp+1.6,0];
}
pAlive=count;pGeo.attributes.position.needsUpdate=true;
}
function placeChara(now){
const t=(now-t0)/1000;
let cx=0,cy=-.55,cs=.98;
if(pose==='draw'){cy=-2.7;cs=.72;}
if(pose==='doon'){cy=-2.35;cs=.85;}
if(pose==='result'){cy=-9;}
if(pose==='snapshot'){cy=-.3;cs=1.32;}
const jt=(now-jumpT)/1000;
let jy=0;if(jt>=0&&jt<.55)jy=Math.sin(jt/.55*Math.PI)*.55;
const bob=pose==='snapshot'?0:Math.sin(t*1.7)*.045;
chara.position.set(cx,cy+jy+bob,0);
chara.scale.set(cs,cs,cs);
let rz=Math.sin(t*1.7)*.012,rx=0;
if(mood==='expect'){rz=Math.sin(t*9)*.035;rx=.14;}
if(mood==='absurd'){rz=Math.sin(t*13)*.05;}
if(mood==='joy'){jy=Math.abs(Math.sin(t*6))*.12;chara.position.y+=jy;}
if(mood==='gloom'){rx=.1;}
chara.rotation.set(pose==='snapshot'?0:rx,pose==='snapshot'?0:Math.sin(t*.9)*.05,pose==='snapshot'?0:rz);
}
let raf=0,last=performance.now(),fpsAcc=0,fpsN=0,slowCb=null;
function frame(now){
raf=requestAnimationFrame(frame);
const dt=Math.min(.05,(now-last)/1000);last=now;
if(dt>0){fpsAcc+=1/Math.max(dt,.001);fpsN++;
if(fpsN>=50){const avg=fpsAcc/fpsN;fpsAcc=0;fpsN=0;
if(avg<30&&slowCb){const cb=slowCb;slowCb=null;cb(avg);}}}
const t=(now-t0)/1000;
placeChara(now);
auraMat.opacity+=(auraTarget-auraMat.opacity)*.12;
const pulse=1+Math.sin(t*4.2)*.07;aura.scale.set(pulse,pulse,1);
rayMat.opacity+=(rayTarget-rayMat.opacity)*.14;rays.rotation.z=t*.35;
if(pAlive>0){
for(let i=0;i<pAlive;i++){
pVel[i][1]-=3.4*dt;
pPos[i*3]+=pVel[i][0]*dt;pPos[i*3+1]+=pVel[i][1]*dt;
if(pPos[i*3+1]<-4.6)pPos[i*3+1]=-99;
}
pGeo.attributes.position.needsUpdate=true;
}
renderer.render(scene,camera);
}
applyMood('normal');
raf=requestAnimationFrame(frame);
return {
setCharaCanvas(){/* 3D化に伴い不要（互換のため残す） */},
setMood(name){applyMood(name);},
setPose(p){pose=p;if(p==='doon')jumpT=performance.now();},
jump(){jumpT=performance.now();},
setAura(key,intensity){
if(key==='none'||!intensity){auraTarget=0;return;}
auraMat.color.set(COLORS[key]||0xffffff);
auraTarget=.5*(intensity||1);
},
setRays(on){rayTarget=on?.85:0;},
burst,
snapshot(name){
const prevPose=pose,prevMood=mood;
const prevAura=auraMat.opacity,prevRay=rayMat.opacity;
auraMat.opacity=0;rayMat.opacity=0;points.visible=false;
pose='snapshot';applyMood(name);placeChara(performance.now());
renderer.render(scene,camera);
let url='';
try{url=renderer.domElement.toDataURL('image/png');}catch(e){}
pose=prevPose;applyMood(prevMood);
auraMat.opacity=prevAura;rayMat.opacity=prevRay;points.visible=true;
return url;
},
setLite(v){lite=v;renderer.setPixelRatio(1);pCount=v?75:MAXP;resize();},
onSlow(cb){slowCb=cb;},
dispose(){cancelAnimationFrame(raf);removeEventListener('resize',resize);renderer.dispose();container.textContent='';}
};
}
