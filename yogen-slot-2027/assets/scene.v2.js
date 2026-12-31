import * as THREE from './three.v1.js';
const COLORS={white:0xffffff,blue:0x4a90e2,gold:0xe8be46,rainbow:0xffd94d,dark:0x5a3d8a,none:0x000000};
export function createScene(container){
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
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
const charaMat=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});
const chara=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.34),charaMat);
scene.add(chara);
const textures={};
const MAXP=150;
const pGeo=new THREE.BufferGeometry();
const pPos=new Float32Array(MAXP*3),pVel=[];
for(let i=0;i<MAXP;i++){pPos[i*3+1]=-99;pVel.push([0,0,0]);}
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({color:0xe8be46,size:.11,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
const points=new THREE.Points(pGeo,pMat);scene.add(points);
let pAlive=0,pCount=MAXP,lite=false;
let pose='start',mood='normal',t0=performance.now(),jumpT=-9,shakeT=-9;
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
let raf=0,last=performance.now(),fpsAcc=0,fpsN=0,slowCb=null;
function frame(now){
raf=requestAnimationFrame(frame);
const dt=Math.min(.05,(now-last)/1000);last=now;
if(dt>0){fpsAcc+=1/Math.max(dt,.001);fpsN++;
if(fpsN>=50){const avg=fpsAcc/fpsN;fpsAcc=0;fpsN=0;
if(avg<30&&slowCb){const cb=slowCb;slowCb=null;cb(avg);}}}
const t=(now-t0)/1000;
let cx=0,cy=-.3,cs=1.34;
if(pose==='draw'){cy=-2.45;cs=.8;}
if(pose==='doon'){cy=-2.15;cs=.95;}
if(pose==='result'){cy=-9;}
const jt=(now-jumpT)/1000;
let jy=0;if(jt>=0&&jt<.55)jy=Math.sin(jt/.55*Math.PI)*.55;
chara.position.set(cx,cy+jy+Math.sin(t*1.7)*.045,0);
chara.scale.set(cs,cs,1);
chara.rotation.z=(mood==='expect'?Math.sin(t*9)*.035:mood==='absurd'?Math.sin(t*13)*.05:Math.sin(t*1.7)*.012);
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
raf=requestAnimationFrame(frame);
return {
setCharaCanvas(name,canvas){
if(textures[name])return;
const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
textures[name]=tex;
if(name===mood)charaMat.map=tex,charaMat.needsUpdate=true;
},
setMood(name){
mood=name;
if(textures[name]){charaMat.map=textures[name];charaMat.needsUpdate=true;}
},
setPose(p){pose=p;if(p==='doon')jumpT=performance.now();},
jump(){jumpT=performance.now();},
setAura(key,intensity){
if(key==='none'||!intensity){auraTarget=0;return;}
auraMat.color.set(COLORS[key]||0xffffff);
auraTarget=.5*(intensity||1);
},
setRays(on){rayTarget=on?.85:0;},
burst,
setLite(v){lite=v;renderer.setPixelRatio(1);pCount=v?75:MAXP;resize();},
onSlow(cb){slowCb=cb;},
dispose(){cancelAnimationFrame(raf);removeEventListener('resize',resize);renderer.dispose();container.textContent='';}
};
}
