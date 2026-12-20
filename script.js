import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const host = document.querySelector("#scene");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x071226);
scene.fog = new THREE.FogExp2(0x101d36, 0.018);

const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 150);
camera.position.set(0, 5.2, 15.5);

const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
host.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.045;
controls.minDistance = 8;
controls.maxDistance = 24;
controls.maxPolarAngle = Math.PI * .48;
controls.target.set(0, 3.4, 0);
controls.enablePan = false;

scene.add(new THREE.HemisphereLight(0xd7e9ff, 0x19162d, 1.7));
const moon = new THREE.DirectionalLight(0xc3ddff, 2.5);
moon.position.set(-7, 12, 7); moon.castShadow = true; scene.add(moon);
const warm = new THREE.PointLight(0xffd49a, 72, 22);
warm.position.set(0, 5, 2); scene.add(warm);

const ground = new THREE.Mesh(new THREE.CircleGeometry(45, 96), new THREE.MeshStandardMaterial({color:0x111d35, roughness:.85}));
ground.rotation.x = -Math.PI/2; ground.position.y = -.06; ground.receiveShadow = true; scene.add(ground);
const snowGround = new THREE.Mesh(new THREE.CircleGeometry(10, 80), new THREE.MeshStandardMaterial({color:0xd9e4ed, roughness:.95}));
snowGround.rotation.x=-Math.PI/2; snowGround.position.y=-.035; snowGround.scale.set(1.35,1,1); scene.add(snowGround);

// Distant winter city silhouette: simple roofs and warm windows.
const city = new THREE.Group(); scene.add(city);
const buildingMat = new THREE.MeshStandardMaterial({color:0x102b30, roughness:1});
for(let i=0;i<24;i++){
  const x=(i-12)*1.65, h=1.3+Math.random()*3.4, w=.9+Math.random()*.8;
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,1.3),buildingMat);
  b.position.set(x,h/2-.1,-11-Math.random()*2); city.add(b);
  if(i%4===0){const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.65,.9,4),new THREE.MeshStandardMaterial({color:0x263f40}));roof.position.set(x,h+.35,-11);roof.rotation.y=Math.PI/4;city.add(roof);}
}
const kremlinTower = new THREE.Group(); kremlinTower.position.set(-7,0,-8); scene.add(kremlinTower);
const tower = new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,4,8),new THREE.MeshStandardMaterial({color:0x6b5540}));
tower.position.y=2; kremlinTower.add(tower);
const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(.8,1.8,8),new THREE.MeshStandardMaterial({color:0x243c3a}));
towerRoof.position.y=4.8; kremlinTower.add(towerRoof);

// A fuller real-style Christmas tree: visible trunk, layered branches, and clustered needles.
const tree = new THREE.Group(); scene.add(tree);
const treeLayers=[];
const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.25,.42,2.0,12),new THREE.MeshStandardMaterial({color:0x4a3020,roughness:.92}));
trunk.position.y=.95; trunk.castShadow=true; tree.add(trunk);
const greens=[0x092c35,0x10434b,0x17525a,0x0e3c47];
for(let i=0;i<9;i++){
  const radius=2.95-i*.25, height=1.8, y=.72+i*.68;
  const layer=new THREE.Mesh(
    new THREE.ConeGeometry(radius,height,18,7),
    new THREE.MeshStandardMaterial({color:greens[i%greens.length],roughness:.76,metalness:.02})
  );
  layer.position.y=y; layer.position.x=(Math.random()-.5)*.12;
  layer.rotation.y=Math.random()*Math.PI;
  layer.castShadow=true; layer.receiveShadow=true; tree.add(layer);
  treeLayers.push({mesh:layer,phase:Math.random()*Math.PI*2});

  for(let b=0;b<18;b++){
    const angle=(b/18)*Math.PI*2+i*.27;
    const branchRadius=radius*(.38+Math.random()*.52);
    const needle=new THREE.Mesh(
      new THREE.ConeGeometry(.09+Math.random()*.06,.38+Math.random()*.24,5),
      new THREE.MeshStandardMaterial({color:greens[(i+b)%greens.length],roughness:.82})
    );
    needle.position.set(Math.cos(angle)*branchRadius,y-Math.random()*.35,Math.sin(angle)*branchRadius);
    needle.rotation.z=Math.PI-(angle<Math.PI?-.04:.04);
    needle.rotation.y=-angle;
    needle.castShadow=true; tree.add(needle);
  }
}
const starShape=new THREE.Shape();
for(let i=0;i<10;i++){
  const radius=i%2===0?.46:.2, angle=Math.PI/2+i*Math.PI/5;
  const x=Math.cos(angle)*radius, y=Math.sin(angle)*radius;
  if(i===0)starShape.moveTo(x,y); else starShape.lineTo(x,y);
}
starShape.closePath();
const topper = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape,{depth:.12,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.04,bevelThickness:.04}),new THREE.MeshStandardMaterial({color:0xf8e8b6,emissive:0x9fc8db,emissiveIntensity:1.1,metalness:.72,roughness:.2}));
topper.position.set(-.23,7.15,.02); tree.add(topper);

// Jewel-toned lights and a pair of festive spiral garlands.
const bulbs=[], ornaments=[];
const bulbGeo=new THREE.SphereGeometry(.055,10,10);
const bulbMats=[0xffe6ad,0xb7eaff,0xff7c84,0xffffff].map(c=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:2.2}));
for(let i=0;i<260;i++){
  const t=i/259, y=.65+t*6.35, r=2.48*(1-t)+.12, a=t*Math.PI*2*8.5;
  const p=new THREE.Mesh(bulbGeo,bulbMats[i%3]);
  p.position.set(Math.cos(a)*r,y,Math.sin(a)*r); tree.add(p); bulbs.push(p);
}
const makeGarland=(turns,radiusScale,material,phase)=>{
  const points=[];
  for(let i=0;i<=320;i++){
    const t=i/320, y=.85+t*5.9, radius=(2.88*(1-t)+.12)*radiusScale, angle=t*Math.PI*2*turns+phase;
    points.push(new THREE.Vector3(Math.cos(angle)*radius,y,Math.sin(angle)*radius));
  }
  const curve=new THREE.CatmullRomCurve3(points);
  tree.add(new THREE.Mesh(new THREE.TubeGeometry(curve,520,.035,7,false),material));
};
makeGarland(6.5,.87,new THREE.MeshStandardMaterial({color:0xa52d48,metalness:.38,roughness:.3}),0);
makeGarland(6.5,.77,new THREE.MeshStandardMaterial({color:0xc9e7ee,metalness:.72,roughness:.24}),Math.PI);

const ballGeo=new THREE.SphereGeometry(.17,20,20);
const ballMats=[0xa92d49,0xe8e5d8,0x58a9bf,0xcaa65e].map(c=>new THREE.MeshStandardMaterial({color:c,metalness:.68,roughness:.19}));
const capMat=new THREE.MeshStandardMaterial({color:0xe9d9b2,metalness:.78,roughness:.2});
for(let i=0;i<42;i++){
  const t=.1+Math.random()*.8, y=.9+t*5.75, r=2.45*(1-t)+.14, a=Math.random()*Math.PI*2;
  const ball=new THREE.Mesh(ballGeo,ballMats[i%ballMats.length]);
  ball.position.set(Math.cos(a)*r,y,Math.sin(a)*r); ball.castShadow=true; tree.add(ball);
  ornaments.push({mesh:ball,phase:Math.random()*6,baseY:y});
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.075,8),capMat);
  cap.position.set(ball.position.x,y+.17,ball.position.z); tree.add(cap);
  if(i%4===0){
    const snowflake=new THREE.Group();
    const armMat=new THREE.MeshStandardMaterial({color:0xeaf7f6,metalness:.35,roughness:.25,emissive:0x406879,emissiveIntensity:.3});
    for(let arm=0;arm<3;arm++){
      const bar=new THREE.Mesh(new THREE.BoxGeometry(.045,.5,.045),armMat);
      bar.rotation.z=arm*Math.PI/3; snowflake.add(bar);
    }
    snowflake.position.set(Math.cos(a)*(r+.12),y+.08,Math.sin(a)*(r+.12));
    snowflake.rotation.y=-a; snowflake.scale.setScalar(.6+Math.random()*.25); tree.add(snowflake);
  }
}
tree.position.y=0;

// A warm halo behind the tree.
const halo=new THREE.Mesh(new THREE.CircleGeometry(5.2,64),new THREE.MeshBasicMaterial({color:0x345f9a,transparent:true,opacity:.2,side:THREE.DoubleSide}));
halo.position.set(0,4,-3.4); scene.add(halo);

// Photo frames with user's supplied images.
function makePhotoFrame(url, x, y, z, width, height, tilt=0){
  const group=new THREE.Group(); group.position.set(x,y,z); group.rotation.y=tilt; scene.add(group);
  const frame=new THREE.Mesh(new THREE.BoxGeometry(width+.22,height+.22,.14),new THREE.MeshStandardMaterial({color:0xa9c8df,metalness:.78,roughness:.22}));
  frame.castShadow=true; group.add(frame);
  const loader=new THREE.TextureLoader();
  loader.load(url, tex=>{
    tex.colorSpace=THREE.SRGBColorSpace;
    const photo=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:tex}));
    photo.position.z=.081; group.add(photo);
  },undefined,()=>console.warn("Could not load photo:",url));
  const glow=new THREE.PointLight(0xb9dcff,4,4);glow.position.set(0,0,1);group.add(glow);
  return group;
}
const victoriaFrame=makePhotoFrame("./assets/victoria.png",-4.5,3.5,.8,2.25,2.75,.28);
const ahmedFrame=makePhotoFrame("./assets/ahmed.webp",4.5,3.5,.8,2.25,2.75,-.28);

// Floating heart-shaped particles.
const heartShape=new THREE.Shape();
heartShape.moveTo(0,.18);heartShape.bezierCurveTo(-.5,.58,-.95,.12,0,-.58);heartShape.bezierCurveTo(.95,.12,.5,.58,0,.18);
const heartGeo=new THREE.ExtrudeGeometry(heartShape,{depth:.1,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.025});
heartGeo.translate(0,0,-.05);
const hearts=[];
const heartColors=[0xf08ca7,0xf5c1d3,0xa9d9ed,0xe9b7cb];
for(let i=0;i<18;i++){
  const color=heartColors[i%heartColors.length];
  const h=new THREE.Mesh(heartGeo,new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.28,metalness:.18,roughness:.32,side:THREE.DoubleSide}));
  const baseScale=.2+Math.random()*.16;
  h.scale.setScalar(baseScale);h.position.set((Math.random()-.5)*12,Math.random()*8,-1-Math.random()*5);scene.add(h);
  hearts.push({mesh:h,speed:.3+Math.random()*.45,phase:Math.random()*6,baseScale});
}

// Snow particle field.
const snowCount=2200, positions=new Float32Array(snowCount*3), velocities=[];
for(let i=0;i<snowCount;i++){positions[i*3]=(Math.random()-.5)*34;positions[i*3+1]=Math.random()*18;positions[i*3+2]=(Math.random()-.5)*30;velocities.push(.5+Math.random()*1.2);}
const snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
const snow=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:0xf4fbff,size:.045,transparent:true,opacity:.85,sizeAttenuation:true}));scene.add(snow);

// Soft ground mist.
const mistMat=new THREE.MeshBasicMaterial({color:0xd5e9e5,transparent:true,opacity:.09,depthWrite:false});
for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(1.4+Math.random()*1.5,32),mistMat);m.rotation.x=-Math.PI/2;m.position.set((Math.random()-.5)*9,.02,(Math.random()-.5)*4);m.scale.set(1.8,.7,1);scene.add(m);}

// Tiny stars.
const starPositions=[];
for(let i=0;i<500;i++)starPositions.push((Math.random()-.5)*65,5+Math.random()*24,-18-Math.random()*20);
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPositions,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffedc6,size:.055,transparent:true,opacity:.8})));

let elapsed=0, autoView=true;
const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04); elapsed+=dt;
  tree.rotation.y=Math.sin(elapsed*.16)*.08;
  tree.rotation.z=Math.sin(elapsed*.52)*.025;
  tree.rotation.x=Math.cos(elapsed*.39)*.012;
  treeLayers.forEach(layer=>{
    layer.mesh.rotation.z=Math.sin(elapsed*.7+layer.phase)*.012;
    layer.mesh.rotation.x=Math.cos(elapsed*.58+layer.phase)*.008;
  });
  topper.rotation.z+=dt*.7;
  bulbs.forEach((b,i)=>{b.material=bulbMats[Math.floor((elapsed*3+i)%3)];});
  ornaments.forEach(o=>{o.mesh.position.y=o.baseY+Math.sin(elapsed*1.4+o.phase)*.025;});
  const pos=snow.geometry.attributes.position.array;
  for(let i=0;i<snowCount;i++){
    pos[i*3+1]-=velocities[i]*dt;
    pos[i*3]+=Math.sin(elapsed+i)*.0018;
    if(pos[i*3+1]<0){pos[i*3+1]=18;pos[i*3]=(Math.random()-.5)*34;}
  }
  snow.geometry.attributes.position.needsUpdate=true;
  hearts.forEach(h=>{
    h.mesh.position.y+=h.speed*dt*.28;
    if(h.mesh.position.y>9)h.mesh.position.y=-1;
    h.mesh.rotation.z=Math.sin(elapsed*.8+h.phase)*.22;
    h.mesh.rotation.y=Math.sin(elapsed*.65+h.phase)*.48;
    h.mesh.scale.setScalar(h.baseScale*(1+Math.sin(elapsed*2+h.phase)*.1));
  });
  victoriaFrame.position.y=3.5+Math.sin(elapsed*.8)*.12;
  ahmedFrame.position.y=3.5+Math.sin(elapsed*.8+1.5)*.12;
  if(autoView){camera.position.x=Math.sin(elapsed*.12)*.55;camera.position.y=5.2+Math.sin(elapsed*.3)*.18;controls.target.x=Math.sin(elapsed*.1)*.25;}
  controls.update(); renderer.render(scene,camera);
}
animate();

addEventListener("resize",()=>{
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
});
document.querySelector("#openLetter").addEventListener("click",()=>{
  const modal=document.querySelector("#letterModal");
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
});
document.querySelector("#closeLetter").addEventListener("click",()=>{
  const modal=document.querySelector("#letterModal");
  modal.classList.remove("open"); modal.setAttribute("aria-hidden","true");
});
document.querySelector("#letterModal").addEventListener("click",e=>{
  if(e.target.id==="letterModal"){e.currentTarget.classList.remove("open");e.currentTarget.setAttribute("aria-hidden","true");}
});
document.querySelector("#cameraButton").addEventListener("click",()=>{
  autoView=!autoView;
  if(!autoView){camera.position.set(0,5.2,15.5);controls.target.set(0,3.4,0);}
});
const songPanel=document.querySelector("#songPanel");
const songStatus=document.querySelector("#songStatus");
let musicOn=false;
let audioContext=null, masterGain=null, loopTimer=null;
const beatSeconds=.34;
const carolNotes=[
  [62,.5],[67,.5],[67,.5],[69,.5],[67,.5],[66,.5],[64,1.5],
  [64,.5],[64,.5],[69,.5],[69,.5],[71,.5],[69,.5],[67,.5],[66,1.5],
  [62,.5],[62,.5],[71,.5],[71,.5],[72,.5],[72,.5],[74,.5],[72,.5],[71,.5],[69,.5],[67,1.5],
  [64,.5],[64,.5],[64,.5],[64,.5],[66,.5],[64,.5],[62,.5],[71,.5],[69,1.5]
];

function playBell(midi,start,duration){
  const frequency=440*Math.pow(2,(midi-69)/12);
  [[1,1],[2.01,.22]].forEach(([partial,volume])=>{
    const oscillator=audioContext.createOscillator();
    const envelope=audioContext.createGain();
    const end=start+duration*.88;
    oscillator.type="sine";
    oscillator.frequency.setValueAtTime(frequency*partial,start);
    envelope.gain.setValueAtTime(.0001,start);
    envelope.gain.exponentialRampToValueAtTime(volume,start+.025);
    envelope.gain.exponentialRampToValueAtTime(.0001,end);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(end+.03);
  });
}

function playCarolLoop(){
  if(!musicOn)return;
  const start=audioContext.currentTime+.06;
  let beat=start;
  carolNotes.forEach(([midi,length])=>{
    playBell(midi,beat,length*beatSeconds);
    beat+=length*beatSeconds;
  });
  loopTimer=window.setTimeout(playCarolLoop,(beat-start)*1000+120);
}

async function setMusic(nextState){
  const button=document.querySelector("#musicButton");
  if(nextState){
    const AudioContextType=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextType){
      songStatus.textContent="Sound playback is not supported by this browser.";
      return;
    }
    if(!audioContext){
      audioContext=new AudioContextType();
      masterGain=audioContext.createGain();
      masterGain.gain.value=0;
      masterGain.connect(audioContext.destination);
    }
    await audioContext.resume();
    musicOn=true;
    masterGain.gain.setTargetAtTime(.5,audioContext.currentTime,.06);
    songPanel.classList.add("open");
    songStatus.textContent="Playing a locally generated bell version.";
    button.innerHTML='♫ <span>Pause Christmas carol</span>';
    playCarolLoop();
    return;
  }
  musicOn=false;
  window.clearTimeout(loopTimer);
  if(audioContext&&masterGain){
    masterGain.gain.setTargetAtTime(0,audioContext.currentTime,.06);
  }
  songStatus.textContent="Paused · tap play to hear the carol.";
  button.innerHTML='♫ <span>Play Christmas carol</span>';
}

function startMusicFromGesture(){
  if(!musicOn){
    setMusic(true).catch(error=>{
      songStatus.textContent=`Could not start sound: ${error.message}`;
    });
  }
}

document.querySelector("#musicButton").addEventListener("click",()=>{
  setMusic(!musicOn).catch(error=>{
    songStatus.textContent=`Could not start sound: ${error.message}`;
  });
});

// Browsers require a user gesture before an audio context can produce sound.
document.addEventListener("pointerdown",event=>{
  if(!event.target.closest("#musicButton"))startMusicFromGesture();
},{once:true});

// Hide loading screen after the first rendered frames.
setTimeout(()=>{const l=document.querySelector("#loading");l.style.opacity="0";setTimeout(()=>l.remove(),900);},1300);

setTimeout(()=>{
  const modal=document.querySelector("#letterModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
},2200);
