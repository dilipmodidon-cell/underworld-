import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9bcfe0); scene.fog=new THREE.Fog(0x9bcfe0,150,430);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,800);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe3f5ff,0x78634c,2));
const sun=new THREE.DirectionalLight(0xffedcf,2.5); sun.position.set(-100,140,80); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); scene.add(sun);
const M=(c,r=1)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const mats={ground:M(0x9eae79),asphalt:M(0x45494b),paving:M(0xc7b99b),stone:M(0xcbb994),cream:M(0xe6d3ad),white:M(0xf1e8d4),red:M(0x984a37),blue:M(0x477e94),water:M(0x329eb8,.24),dark:M(0x282a2c),green:M(0x4c8050),yellow:M(0xe6b64c)};
function mesh(geo,mat,x,y,z,rx=0,ry=0,rz=0){let o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function box(w,h,d,mat,x,y,z){return mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z)}
function plane(w,d,mat,x,z){return mesh(new THREE.PlaneGeometry(w,d),mat,x,-.08,z,-Math.PI/2)}
plane(520,520,mats.ground,0,0);

// Street plan: central old-city grid, broad lake roads, outer ring and southern modern approach.
function roadH(z,x1=-230,x2=230,w=12){plane(x2-x1,w,mats.asphalt,(x1+x2)/2,z);plane(x2-x1,2,mats.paving,(x1+x2)/2,z-w/2-1);plane(x2-x1,2,mats.paving,(x1+x2)/2,z+w/2+1)}
function roadV(x,z1=-230,z2=230,w=12){plane(w,z2-z1,mats.asphalt,x,(z1+z2)/2);plane(2,z2-z1,mats.paving,x-w/2-1,(z1+z2)/2);plane(2,z2-z1,mats.paving,x+w/2+1,(z1+z2)/2)}
[-180,-120,-60,0,60,120,180].forEach(z=>roadH(z));
[-180,-120,-60,0,60,120,180].forEach(x=>roadV(x));
roadH(225,-250,250,18);roadV(225,-250,250,18);

// Ranmal / Lakhota Lake: large irregular round lake, not a tiny decorative pond.
mesh(new THREE.CircleGeometry(62,96),mats.water,0,.01,-2,-Math.PI/2);
mesh(new THREE.RingGeometry(62,67,96),mats.stone,0,.02,-2,-Math.PI/2);
// Lakeside promenade path segments and lamps
for(let a=0;a<Math.PI*2;a+=Math.PI/12){
 const x=Math.cos(a)*70,z=-2+Math.sin(a)*70;
 box(1.0,4,1.0,M(0x554638),x,2,z);
 mesh(new THREE.SphereGeometry(.8,8,6),M(0xffe2a1),x,4.3,z);
}

// Island fort: compact circular fortified Lakhota Palace with bastions and causeway.
mesh(new THREE.CircleGeometry(19,12),mats.stone,0,.25,-2,-Math.PI/2);
mesh(new THREE.CylinderGeometry(14.5,16,7,12),mats.cream,0,3.8,-2);
mesh(new THREE.CylinderGeometry(15.2,15.2,1.1,12),mats.red,0,7.6,-2);
for(let i=0;i<12;i++){let a=i*Math.PI/6,x=Math.cos(a)*15.2,z=-2+Math.sin(a)*15.2;mesh(new THREE.BoxGeometry(2.7,2.2,2.7),mats.stone,x,8.8,z)}
// Main palace block and arched-looking façade details
box(15,5,10,mats.cream,0,7.5,-2);
box(16,.5,11,mats.red,0,10.2,-2);
for(let x=-5;x<=5;x+=5){box(1.8,2.6,.22,mats.blue,x,7.3,-7.12);box(1.1,3,.28,mats.red,x,6.8,-7.3)}
// Stone causeway to south shore
box(8,1.1,43,mats.stone,0,.35,37);
for(let z=17;z<58;z+=5){box(1,.7,.6,mats.white,-4.3,.9,z);box(1,.7,.6,mats.white,4.3,.9,z)}

// Bhujio Kotho: distinctive tall circular multi-storey tower near lake's south-west edge
mesh(new THREE.CylinderGeometry(6,7,31,12),mats.stone,-78,15.5,4);
for(let y=3;y<31;y+=5){mesh(new THREE.CylinderGeometry(7.3,7.3,.9,12),mats.red,-78,y,4)}
mesh(new THREE.CylinderGeometry(5,6,4,12),mats.cream,-78,33,4);
mesh(new THREE.ConeGeometry(5,4,12),mats.red,-78,37,4);

// Bala Hanuman Mandir: south-east lake-side temple complex with saffron shikhara
const templeX=78, templeZ=66;
box(22,6,17,mats.cream,templeX,3,templeZ);
box(24,.6,19,mats.red,templeX,6.2,templeZ);
for(let i=0;i<3;i++){
 mesh(new THREE.ConeGeometry(4-i*.45,11-i,8),mats.yellow,templeX-6+i*6,11,templeZ-2);
}
box(1,9,1,mats.red,templeX,18,templeZ);
box(3,1,.2,mats.yellow,templeX+1.5,22,templeZ);

// Darbargadh + Willingdon Crescent: curved colonnaded market, carved balconies, jharokhas.
const cx=-88, cz=-40;
for(let i=0;i<19;i++){
 const a=Math.PI*.12+i*(Math.PI*.76/18);
 const x=cx+Math.cos(a)*32,z=cz+Math.sin(a)*32;
 let col=box(7,9,6,mats.cream,x,4.5,z); col.rotation.y=-a;
 // arcade pillars facing inner crescent
 for(let p=-1;p<=1;p++){let px=x+Math.cos(a)*3.2+p*Math.sin(a)*1.7,pz=z+Math.sin(a)*3.2-p*Math.cos(a)*1.7;box(.55,5,.55,mats.white,px,2.5,pz)}
 box(7.6,.6,6.5,mats.red,x,9.3,z);
 // jharokha balcony
 box(2.4,1.2,1.1,mats.red,x,7.1,z+Math.sin(a)*3.7);
}
// palace at crescent's inner end
box(25,13,16,mats.cream,cx,6.5,cz);
box(27,.8,18,mats.red,cx,13.3,cz);
for(let x=cx-8;x<=cx+8;x+=8){box(2,3,.25,mats.blue,x,7,cz+8.15);box(3,1.2,2,mats.stone,x,9,cz+9)}
// Chandi Bazaar: dense, colourful narrow shop lanes and signboards
const shopColors=[0xe2b77a,0xd98b70,0xe9d7ac,0x9bb8ad,0xc7a4a0,0x9daec4];
for(let i=0;i<12;i++)for(let j=0;j<5;j++){
 const x=-145+i*10,z=-105+j*10;
 if(x>-130&&x<-45&&z>-75&&z<-5)continue;
 const h=6+(i*j%4)*1.4;
 box(8,h,7,M(shopColors[(i+j)%shopColors.length]),x,h/2,z);
 box(8.4,.35,7.4,mats.red,x,h+.15,z);
 box(5,1.1,.25,mats.yellow,x,2.2,z+3.65);
 box(1.5,1.7,.3,mats.dark,x,1,z+3.8);
 for(let wx=-2;wx<=2;wx+=2)box(1.1,1.1,.15,mats.blue,x+wx,4,z+3.62);
}
// Traditional Gujarati/Saurashtra street details
function awning(x,z,color){box(5,.35,2,M(color),x,3.5,z)}
for(let i=0;i<14;i++){let x=-150+i*10;awning(x,-125,i%2?0xb84738:0xe3ad48)}
// Town Hall / City Point-inspired commercial block and HK's LCD repair shop
box(30,12,18,mats.cream,38,6,125);box(32,.7,20,mats.red,38,12.3,125);
for(let i=0;i<5;i++){box(4,3,.25,mats.blue,26+i*6,7,115.8)}
box(9,4,.4,mats.dark,38,2,115.5);box(8,1,.25,mats.yellow,38,4.8,115.1);
// HK LCD shop sign
box(12,1.8,.5,mats.blue,62,4,119); // storefront sign panel
// sign text via canvas texture
function sign(text,color="#fff",bg="#174c70",w=512,h=128){
 const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d");ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.fillStyle=color;ctx.font="bold 42px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,w/2,h/2);const t=new THREE.CanvasTexture(c);return new THREE.MeshBasicMaterial({map:t})
}
box(13,2,.2,sign("DHIRAJ LCD REPAIRING"),62,5.2,115.8);

// Modern neighbourhoods / low-rise blocks and outskirts
const houseColors=[0xe7d2b0,0xd3b99a,0xe1c5a5,0xb7c8c2,0xd2a69a];
for(let i=0;i<65;i++){
 let x=-210+(i*37%410),z=-210+(i*61%410);
 if(Math.hypot(x,z+2)<82 || (x>-160&&x<-40&&z>-120&&z<10))continue;
 let w=10+(i%3)*2,d=9+(i%4),h=6+(i%5)*1.4;
 box(w,h,d,M(houseColors[i%houseColors.length]),x,h/2,z);box(w+.5,.4,d+.5,mats.red,x,h+.2,z);
 box(2,2,.18,mats.blue,x,2.6,z+d/2+.1);
}
// Brass industry / Dared-style industrial edge with sheds
for(let i=0;i<8;i++){let x=-205+i*23,z=-185;box(18,8,16,M(0xa7a69a),x,4,z);box(19,.7,17,mats.dark,x,8.4,z);box(5,2,.2,mats.red,x,2,z+8.2)}

// Trees, palms and street vegetation
function tree(x,z,palm=false){mesh(new THREE.CylinderGeometry(.3,.5,4,6),M(0x76513a),x,2,z);if(palm){for(let k=0;k<6;k++){let a=k*Math.PI/3;let leaf=mesh(new THREE.ConeGeometry(1.0,5,4),M(0x397b47),x+Math.cos(a)*1.3,4.4,z+Math.sin(a)*1.3);leaf.rotation.z=-Math.cos(a)*.8;leaf.rotation.x=Math.sin(a)*.8}}else mesh(new THREE.IcosahedronGeometry(3,1),M(0x4b8048),x,5,z)}
for(let i=0;i<95;i++){let x=-220+Math.random()*440,z=-220+Math.random()*440;if(Math.hypot(x,z+2)<76)continue;if(Math.abs(x%60)<10||Math.abs(z%60)<10)continue;tree(x,z,i%5===0)}

// HK character prototype
const player=new THREE.Group();scene.add(player);
const black=M(0x17191d),skin=M(0xc98e68),metal=M(0x9db5c4),tilakMat=M(0xc62d35);
function addPart(g,m,x,y,z){let o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;player.add(o);return o}
addPart(new THREE.BoxGeometry(1.05,1.45,.58),black,0,1.75,0);
addPart(new THREE.SphereGeometry(.43,8,6),skin,0,2.8,0);
addPart(new THREE.BoxGeometry(.82,.22,.78),black,0,3.14,0);
for(const x of [-.27,.27]){addPart(new THREE.BoxGeometry(.34,.9,.4),black,x,.62,0);addPart(new THREE.BoxGeometry(.4,.18,.62),M(0x08090b),x,.16,.1)}
for(const x of [-.59,.59])addPart(new THREE.BoxGeometry(.28,1.05,.32),black,x,1.8,0);
for(const x of [-.19,.19])addPart(new THREE.BoxGeometry(.28,.18,.06),metal,x,2.86,.39);
addPart(new THREE.BoxGeometry(.07,.22,.04),tilakMat,0,3.03,.43);
player.position.set(40,0,145);

let yaw=0,pitch=.18,running=false;const held={forward:false,back:false,left:false,right:false};
const keyMap={w:"forward",arrowup:"forward",s:"back",arrowdown:"back",a:"left",arrowleft:"left",d:"right",arrowright:"right"};
addEventListener("keydown",e=>{let k=e.key.toLowerCase();if(keyMap[k])held[keyMap[k]]=true;if(k==="shift")running=true});
addEventListener("keyup",e=>{let k=e.key.toLowerCase();if(keyMap[k])held[keyMap[k]]=false;if(k==="shift")running=false});
document.querySelectorAll("[data-key]").forEach(b=>{let k=b.dataset.key,on=e=>{e.preventDefault();held[k]=true},off=e=>{e.preventDefault();held[k]=false};b.addEventListener("pointerdown",on);["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,off))});
const runBtn=document.querySelector("#run");runBtn.addEventListener("pointerdown",()=>running=true);["pointerup","pointerleave","pointercancel"].forEach(e=>runBtn.addEventListener(e,()=>running=false));
let drag=false,lx=0,ly=0;renderer.domElement.addEventListener("pointerdown",e=>{drag=true;lx=e.clientX;ly=e.clientY});addEventListener("pointerup",()=>drag=false);addEventListener("pointermove",e=>{if(!drag)return;let dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;yaw-=dx*.005;pitch=THREE.MathUtils.clamp(pitch+dy*.002,-.05,.65)});
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.04),f=(held.forward?1:0)-(held.back?1:0),s=(held.right?1:0)-(held.left?1:0),n=Math.hypot(f,s)||1;f/=n;s/=n;let speed=running?10:6;let fw=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),side=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));player.position.addScaledVector(fw,f*speed*dt);player.position.addScaledVector(side,s*speed*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-245,245);player.position.z=THREE.MathUtils.clamp(player.position.z,-245,245);if(f||s)player.rotation.y=Math.atan2(-side.x*s-fw.x*f,-side.z*s-fw.z*f);
let target=player.position.clone().add(new THREE.Vector3(0,2,0)),off=new THREE.Vector3(0,5,12).applyAxisAngle(new THREE.Vector3(0,1,0),yaw);off.y+=pitch*8;camera.position.lerp(target.clone().add(off),.12);camera.lookAt(target);
let dx=player.position.x,dz=player.position.z+2,dist=Math.hypot(dx,dz);let label=dist<82?"Ranmal Lake / Lakhota Fort":(Math.hypot(dx+78,dz-6)<35?"Bhujio Kotho":(player.position.x>45&&player.position.z>40?"Bala Hanuman Area":(player.position.x<-55&&player.position.z<-10?"Darbargadh / Chandi Bazaar":(player.position.x>15&&player.position.z>90?"Town Hall / City Point":"Jamnagar"))));document.querySelector("#location").textContent=label;renderer.render(scene,camera)}
animate();document.querySelector("#loading").style.display="none";addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
