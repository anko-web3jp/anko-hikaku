import * as THREE from './three.v1.js';
const COLORS={white:0xffffff,blue:0x4a90e2,gold:0xe8be46,rainbow:0xffd94d,gray:0x8fa3b8,dark:0x5a3d8a,none:0x000000};
export function createScene(container){
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
container.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,1,0.1,50);
camera.position.set(0,0,10);
function glowTex(){
const c=document.createElement('canvas');c.width=c.height=256;
const g=c.getContext('2d');const gr=g.createRadialGradient(128,128,10,128,128,128);
gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.45,'rgba(255,255,255,.38)');gr.addColorStop(1,'rgba(255,255,255,0)');
g.fillStyle=gr;g.fillRect(0,0,256,256);
return new THREE.CanvasTexture(c);
}
const auraMat=new THREE.MeshBasicMaterial({map:glowTex(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const aura=new THREE.Mesh(new THREE.PlaneGeometry(13,13),auraMat);
aura.position.set(0,1.0,-1.8);scene.add(aura);
function rayTex(){
const c=document.createElement('canvas');c.width=c.height=512;
const g=c.getContext('2d');g.translate(256,256);
const cols=['#e0453a','#f08c2e','#f5d13d','#3a9e5f','#3a7bd5','#7a4fd0'];
for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.fillStyle=cols[i%6]+'66';g.beginPath();g.moveTo(0,0);g.lineTo(256,-26);g.lineTo(256,26);g.fill();}
return new THREE.CanvasTexture(c);
}
const rayMat=new THREE.MeshBasicMaterial({map:rayTex(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const rays=new THREE.Mesh(new THREE.PlaneGeometry(13,13),rayMat);
rays.position.set(0,1.0,-2.2);scene.add(rays);

/* ===== 毛根女子: 本人の手描きイラストをそのまま貼った平面（ビルボード） =====
   3Dで作り直さない。顔は描き替えない。表情は傾き・弾み・色・記号の演出のみ。 */
const chara=new THREE.Group();scene.add(chara);
const charaMat=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});
const charaMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.338),charaMat);
chara.add(charaMesh);
new THREE.TextureLoader().load('img/chara-suit.v1.webp',function(tex){
tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
charaMat.map=tex;charaMat.needsUpdate=true;
});
function markSprite(txt,color,size){
const c=document.createElement('canvas');c.width=c.height=128;
const x=c.getContext('2d');x.font='900 96px sans-serif';x.textAlign='center';x.textBaseline='middle';
x.lineWidth=12;x.strokeStyle='rgba(26,15,10,.85)';x.strokeText(txt,64,68);
x.fillStyle=color;x.fillText(txt,64,68);
const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),
new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
m.visible=false;chara.add(m);return m;
}
const sweatL=markSprite('💧','#7ec8e3',.5);sweatL.position.set(-1.15,1.05,.1);
const sweatR=markSprite('💧','#7ec8e3',.42);sweatR.position.set(1.18,.8,.1);
const starL=markSprite('★','#ffd94d',.5);starL.position.set(-1.3,1.35,.1);
const starR=markSprite('★','#ffd94d',.42);starR.position.set(1.32,1.15,.1);
const starT=markSprite('★','#fff3b0',.36);starT.position.set(.2,1.95,.1);
let mood='normal';
function applyMood(name){
mood=name;
sweatL.visible=name==='gloom'||name==='kyo';
sweatR.visible=name==='gloom';
starL.visible=starR.visible=starT.visible=name==='joy';
charaMat.color.set(name==='gloom'?0xaFC2dd:name==='kyo'?0xcdd8e8:0xffffff);
}

const MAXP=180;
const pGeo=new THREE.BufferGeometry();
const pPos=new Float32Array(MAXP*3),pVel=[];
for(let i=0;i<MAXP;i++){pPos[i*3+1]=-99;pVel.push([0,0,0]);}
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({color:0xe8be46,size:.12,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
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
pPos[i*3]=(Math.random()-.5)*2.2;pPos[i*3+1]=1.1+(Math.random()-.5)*1.0;pPos[i*3+2]=-.4;
const a=Math.random()*Math.PI*2,sp=1.6+Math.random()*3.0;
pVel[i]=[Math.cos(a)*sp,Math.sin(a)*sp+1.8,0];
}
pAlive=count;pGeo.attributes.position.needsUpdate=true;
}
function placeChara(now){
const t=(now-t0)/1000;
let cx=0,cy=-.62,cs=1.22;
if(pose==='draw'){cy=-3.05;cs=.8;}
if(pose==='doon'){cy=-2.55;cs=.88;}
if(pose==='result'){cy=-9;}
const jt=(now-jumpT)/1000;
let jy=0;if(jt>=0&&jt<.55)jy=Math.sin(jt/.55*Math.PI)*.55;
let bob=Math.sin(t*1.7)*.04,rz=Math.sin(t*1.7)*.012,rx=0,sc=cs;
if(mood==='expect'){bob=Math.abs(Math.sin(t*7))*.09;rz=Math.sin(t*7)*.03;rx=.1;}
if(mood==='joy'){jy+=Math.abs(Math.sin(t*6))*.16;rz=Math.sin(t*6)*.04;}
if(mood==='doya'){sc=cs*1.08;rz=.07;bob=Math.sin(t*1.4)*.02;}
if(mood==='gloom'){sc=cs*.92;rz=.05;bob=0;}
if(mood==='kyo'){sc=cs*.96;rz=.03;bob=Math.sin(t*1.2)*.015;}
chara.position.set(cx,cy+jy+bob,0);
chara.scale.set(sc,sc,sc);
chara.rotation.set(rx,0,rz);
const tw=1+Math.sin(t*9)*.25;
starL.scale.set(tw,tw,1);starR.scale.set(2-tw,2-tw,1);starT.scale.set(tw,tw,1);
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
if(pPos[i*3+1]<-4.8)pPos[i*3+1]=-99;
}
pGeo.attributes.position.needsUpdate=true;
}
renderer.render(scene,camera);
}
applyMood('normal');
raf=requestAnimationFrame(frame);
return {
setMood(name){applyMood(name);},
setPose(p){pose=p;if(p==='doon')jumpT=performance.now();},
jump(){jumpT=performance.now();},
setAura(key,intensity){
if(key==='none'||!intensity){auraTarget=0;return;}
auraMat.color.set(COLORS[key]||0xffffff);
auraTarget=.62*(intensity||1);
},
setRays(on){rayTarget=on?.9:0;},
burst,
setLite(v){lite=v;renderer.setPixelRatio(1);pCount=v?90:MAXP;resize();},
onSlow(cb){slowCb=cb;},
dispose(){cancelAnimationFrame(raf);removeEventListener('resize',resize);renderer.dispose();container.textContent='';}
};
}
