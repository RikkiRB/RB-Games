import * as THREE from 'three';
import {createLandmarks} from './landmarks.js';
import {advanceFlight, createGroundShadow} from './flight.js';
import {createRelay, createWindEffects, crosswind, stations, terrainVisible, valleyHeight} from './valley.js';
const isValley = new URLSearchParams(location.search).get('level') !== 'island';
import {createFlockAudio, makeShepherd} from './shepherd.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/loaders/GLTFLoader.js';
const scene=new THREE.Scene();scene.background=new THREE.Color(0xd9b7c6);scene.fog=new THREE.FogExp2(0xd7b7c4,.00135);const camera=new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.1,2400);const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;document.querySelector('#scene').appendChild(renderer.domElement);scene.add(new THREE.HemisphereLight(0xffe2e1,0x488982,2.1));let sun=new THREE.DirectionalLight(0xffecd5,2.4);sun.position.set(-80,180,100);scene.add(sun);
const envScene=new THREE.Scene(),skyGeo=new THREE.SphereGeometry(500,32,16),col=[];for(let i=0;i<skyGeo.attributes.position.count;i++){let y=skyGeo.attributes.position.getY(i)/500,c=new THREE.Color(y<-.04?0x397e86:y<.3?0xf2b8af:0xb4b7df);col.push(c.r,c.g,c.b)}skyGeo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));envScene.add(new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));let cube=new THREE.WebGLCubeRenderTarget(256);new THREE.CubeCamera(.1,1000,cube).update(renderer,envScene);scene.environment=cube.texture;
const loader=new THREE.TextureLoader();function texture(path,repeat){let t=loader.load(path);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=4;return t}let silverMap=texture('silver.jpg',1),landMap=texture('land.jpg',5),waterMap=texture('water.jpg',70);const water=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshStandardMaterial({map:waterMap,color:0xaed6d0,roughness:.4,metalness:.22}));water.rotation.x=-Math.PI/2;water.position.y=-2;scene.add(water);
function hash(x,z){let n=Math.sin(x*127.1+z*311.7)*43758.5453;return n-Math.floor(n)}function height(x,z){let r=Math.hypot(x/100,z/83),edge=Math.max(0,1-r),h=-4+Math.pow(edge,.55)*16+Math.sin(x*.047)*Math.cos(z*.041)*4*edge;let cx=Math.floor(x/240),cz=Math.floor(z/240);for(let a=cx-1;a<=cx+1;a++)for(let b=cz-1;b<=cz+1;b++){if(a===0&&b===0)continue;let px=(a+.22+hash(a,b)*.56)*240,pz=(b+.22+hash(b,a+19)*.56)*240;let radius=75+hash(a+23,b)*75;let f=Math.max(0,1-Math.hypot(x-px,z-pz)/radius);h=Math.max(h,-4+Math.pow(f,.7)*(22+hash(a,b+3)*25)+Math.sin(x*.06)*Math.cos(z*.055)*4*f)}let d=Math.hypot(x,z);let relief=THREE.MathUtils.smoothstep(d,45,90)*Math.max(0,Math.min(1,(h+4)/12));h+=relief*(4*Math.sin(x*.042+z*.02)*Math.cos(z*.036)+2*Math.sin(x*.10-z*.065));if(d<20)h=3.5;else if(d<32){let t=(d-20)/12;h=3.5*(1-t)+h*t}return isValley ? valleyHeight(x,z,h) : h}
const rockGeo=new THREE.DodecahedronGeometry(1,0),rockMat=new THREE.MeshStandardMaterial({color:0x8b7d83,roughness:.9,flatShading:true});const chunks=new Map(),chunkSize=160,landMaterial=new THREE.MeshStandardMaterial({map:landMap,color:0xffffff,vertexColors:true,flatShading:true,roughness:1,side:THREE.DoubleSide});function updateTerrain(){let cx=Math.floor(ship.position.x/chunkSize),cz=Math.floor(ship.position.z/chunkSize);let keep=new Set();for(let x=cx-3;x<=cx+3;x++)for(let z=cz-3;z<=cz+3;z++){let key=x+','+z;keep.add(key);if(chunks.has(key))continue;let geo=new THREE.PlaneGeometry(chunkSize,chunkSize,24,24);geo.rotateX(-Math.PI/2);let p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i)+x*chunkSize+chunkSize/2,p.getZ(i)+z*chunkSize+chunkSize/2));geo.computeVertexNormals();let colors=[];for(let i=0;i<p.count;i++){let wx=p.getX(i)+x*chunkSize+chunkSize/2,wz=p.getZ(i)+z*chunkSize+chunkSize/2,y=p.getY(i),variation=.5+.5*Math.sin(wx*.018)*Math.cos(wz*.026);let c=new THREE.Color(y<1?0xd6bd9d:y<8?0x82aa95:y<18?0x648c7d:0x837f91);c.multiplyScalar(.78+variation*.33);colors.push(c.r,c.g,c.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));let mesh=new THREE.Mesh(geo,landMaterial);mesh.position.set(x*chunkSize+chunkSize/2,0,z*chunkSize+chunkSize/2);let group=new THREE.Group();group.add(mesh);for(let j=0;j<20;j++){let wx=x*chunkSize+hash(x*31+j,z*7+1)*chunkSize,wz=z*chunkSize+hash(x*19+j,z*13+7)*chunkSize,y=height(wx,wz);if(y<1||Math.hypot(wx,wz)<38||(isValley&&wx>-9&&wx<99&&wz>-34&&wz<24))continue;let scale=1.5+hash(j+x,z+9)*4.5;let rock=new THREE.Mesh(rockGeo,rockMat);rock.position.set(wx,y+scale*.48,wz);rock.scale.set(scale*.7,scale*(.6+hash(j,z)*1.5),scale*.7);rock.rotation.y=hash(j,x+z)*6.28;group.add(rock)}scene.add(group);chunks.set(key,group)}for(let [key,m] of chunks)if(!keep.has(key)){scene.remove(m);m.children[0].geometry.dispose();chunks.delete(key)}water.position.x=Math.round(ship.position.x/200)*200;water.position.z=Math.round(ship.position.z/200)*200}
const padY=3.64;const padGroup=new THREE.Group();scene.add(padGroup);let pad=new THREE.Mesh(new THREE.CylinderGeometry(12,12,.28,48),new THREE.MeshStandardMaterial({color:0x596c70,roughness:.8}));pad.position.y=padY;padGroup.add(pad);for(let rad of [10,7.8]){let ring=new THREE.Mesh(new THREE.RingGeometry(rad-.18,rad+.18,64),new THREE.MeshBasicMaterial({color:0xc9fff0,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=padY+.16;padGroup.add(ring)}for(let r of [0,Math.PI/2]){let m=new THREE.Mesh(new THREE.PlaneGeometry(6,.32),new THREE.MeshBasicMaterial({color:0xd2eee6}));m.rotation.set(-Math.PI/2,0,r);m.position.y=padY+.17;padGroup.add(m)}
const ship=new THREE.Group();scene.add(ship);const silver=new THREE.MeshStandardMaterial({map:silverMap,color:0xf0f4f8,metalness:.92,roughness:.18,flatShading:true,envMapIntensity:1.7}),dark=new THREE.MeshStandardMaterial({color:0x243e50,metalness:.75,roughness:.16});const body=new THREE.Group();ship.add(body);let verts=new Float32Array([0,.6,-5, -3,0,2.8, 0,1.5,1.5, 0,.6,-5, 0,1.5,1.5, 3,0,2.8, -3,0,2.8, 3,0,2.8, 0,1.5,1.5, 0,.6,-5, 3,0,2.8, 0,-.65,1.5, 0,.6,-5, 0,-.65,1.5, -3,0,2.8, -3,0,2.8, 0,-.65,1.5, 3,0,2.8]);let hullGeo=new THREE.BufferGeometry();hullGeo.setAttribute('position',new THREE.BufferAttribute(verts,3));let uv=[];for(let i=0;i<verts.length;i+=3)uv.push((verts[i]+3)/6,(verts[i+2]+5)/8);hullGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));hullGeo.computeVertexNormals();body.add(new THREE.Mesh(hullGeo,silver));let canopy=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),dark);canopy.scale.set(.65,.42,1.35);canopy.position.set(0,1.04,-.2);body.add(canopy);let flame=new THREE.Mesh(new THREE.ConeGeometry(.7,3.5,8),new THREE.MeshBasicMaterial({color:0xffb771,transparent:true,opacity:.85}));flame.rotation.z=Math.PI;flame.position.set(0,-2.1,1);body.add(flame);let rearFlame=new THREE.Mesh(new THREE.ConeGeometry(.6,4,8),new THREE.MeshBasicMaterial({color:0xffc990,transparent:true,opacity:.85}));rearFlame.rotation.x=Math.PI/2;rearFlame.position.set(0,0,4.4);body.add(rearFlame);

// Shepherd details: articulated twin pods and a dorsal fin.
const enginePods=[],enginePlumes=[];for(const side of [-1,1]){let pivot=new THREE.Group();pivot.position.set(side*2.25,-.25,1.5);body.add(pivot);let pod=new THREE.Mesh(new THREE.CylinderGeometry(.54,.65,1.8,10),silver);pod.position.y=-.5;pivot.add(pod);for(let offset of [-1,.1]){let band=new THREE.Mesh(new THREE.TorusGeometry(.58,.06,8,16),new THREE.MeshStandardMaterial({color:0xf9d59b,metalness:.7,roughness:.2,emissive:0x594018}));band.rotation.x=Math.PI/2;band.position.y=offset;pivot.add(band)}let nozzle=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.12,10),new THREE.MeshBasicMaterial({color:0xffd39a}));nozzle.position.y=-1.43;pivot.add(nozzle);let exhaust=new THREE.Group();exhaust.position.y=-1.47;let outer=new THREE.Mesh(new THREE.ConeGeometry(.53,3.8,16,1,true),new THREE.MeshBasicMaterial({color:0xffa05e,transparent:true,opacity:.48,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));outer.rotation.z=Math.PI;outer.position.y=-1.9;exhaust.add(outer);let core=new THREE.Mesh(new THREE.ConeGeometry(.26,2.8,12),new THREE.MeshBasicMaterial({color:0xfff2bf,transparent:true,opacity:.95,depthWrite:false}));core.rotation.z=Math.PI;core.position.y=-1.4;exhaust.add(core);pivot.add(exhaust);enginePlumes.push(exhaust);enginePods.push(pivot)}
const finGeo=new THREE.BufferGeometry();finGeo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,2.6, 0,2.35,2.2, 0,.65,.2, 0,0,2.6, 0,.65,.2, 0,2.35,2.2],3));finGeo.computeVertexNormals();body.add(new THREE.Mesh(finGeo,silver));
let debris=null,shards=[],dummy=new THREE.Object3D();function shatter(){ship.visible=false;let g=new THREE.TetrahedronGeometry(.25,0);debris=new THREE.InstancedMesh(g,silver,1000);scene.add(debris);shards=[];for(let i=0;i<1000;i++){let p=ship.position.clone().add(new THREE.Vector3((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*6));let vel=new THREE.Vector3((Math.random()-.5)*45,Math.random()*25-2,(Math.random()-.5)*45);if(i<100)vel.add(new THREE.Vector3(15,12,32));shards.push({p,vel,rot:new THREE.Vector3(Math.random()*5,Math.random()*5,Math.random()*5),spin:new THREE.Vector3(Math.random()*9,Math.random()*9,Math.random()*9),size:.4+Math.random()*2})}}function animateDebris(dt){if(!debris)return;shards.forEach((s,i)=>{s.vel.y-=7*dt;s.p.addScaledVector(s.vel,dt);s.rot.addScaledVector(s.spin,dt);dummy.position.copy(s.p);dummy.rotation.set(s.rot.x,s.rot.y,s.rot.z);dummy.scale.setScalar(s.size);dummy.updateMatrix();debris.setMatrixAt(i,dummy.matrix)});debris.instanceMatrix.needsUpdate=true}

// First flock and goal share the home island, so the entire route is on land.
const haven = isValley ? stations.haven : {x:38,z:-34};
const flock=[],goalPos=new THREE.Vector3(haven.x,0,haven.z),goalY=height(haven.x,haven.z)+.28;goalPos.y=goalY;const goal=new THREE.Group();goal.position.copy(goalPos);scene.add(goal);let goalRing=new THREE.Mesh(new THREE.RingGeometry(8.4,9,48),new THREE.MeshBasicMaterial({color:0xffd787,side:THREE.DoubleSide}));goalRing.rotation.x=-Math.PI/2;goal.add(goalRing);let pillar=new THREE.Mesh(new THREE.CylinderGeometry(2.8,6,32,24,1,true),new THREE.MeshBasicMaterial({color:0xffd998,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));pillar.position.y=16;goal.add(pillar);for(let a=0;a<4;a++){let light=new THREE.Mesh(new THREE.SphereGeometry(.7,8,6),new THREE.MeshBasicMaterial({color:0xffebaa}));light.position.set(Math.cos(a*Math.PI/2)*9,.5,Math.sin(a*Math.PI/2)*9);goal.add(light)}
const wool=new THREE.MeshStandardMaterial({color:0xfff4df,roughness:1,flatShading:true}),faceMat=new THREE.MeshStandardMaterial({color:0x9b7775,roughness:1}),cloths=[0xe19589,0x82a9a2,0xe0b979,0xa499ba].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1}));const woolGeo=new THREE.SphereGeometry(.7,8,6),headGeo=new THREE.SphereGeometry(.55,8,6),legGeo=new THREE.CylinderGeometry(.13,.15,.65,6);let delivered=0,won=false;
function makeSheeple(i){let g=new THREE.Group();let dress=new THREE.Mesh(new THREE.ConeGeometry(.63,1.4,8),cloths[i%cloths.length]);dress.position.y=.8;g.add(dress);let head=new THREE.Mesh(headGeo,faceMat);head.position.set(0,1.75,.15);g.add(head);for(let j=0;j<5;j++){let puff=new THREE.Mesh(woolGeo,wool);let a=j*Math.PI*2/5;puff.scale.set(.5,.5,.5);puff.position.set(Math.cos(a)*.43,2.16,Math.sin(a)*.37);g.add(puff)}for(let x of [-.25,.25]){let leg=new THREE.Mesh(legGeo,faceMat);leg.position.set(x,.25,0);g.add(leg)}let marker=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),new THREE.MeshBasicMaterial({color:0xffd77e}));marker.position.y=3.1;marker.visible=false;g.add(marker);scene.add(g);return {g,marker,index:i,state:'waiting',notice:0,phase:i*.7,homeX:(isValley ? 8 : -23)+(i%4)*3.2,homeZ:(isValley ? 15 : -22)+Math.floor(i/4)*4}}
for(let i=0;i<8;i++)flock.push(makeSheeple(i));

// Fal-generated meshes preserve the concept while the engines remain independently animated.
const gltfLoader=new GLTFLoader();
gltfLoader.load('shepherd.glb',gltf=>{let model=gltf.scene;let box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());let scale=9.3/Math.max(size.x,size.z);model.scale.setScalar(scale);model.rotation.y=Math.PI;model.position.set(center.x*scale,-center.y*scale,center.z*scale);model.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.metalness=.72;o.material.roughness=.23;o.material.envMapIntensity=1.5}});body.remove(body.children[0]);body.remove(canopy);let last=body.children[body.children.length-1];if(last.isMesh)body.remove(last);body.add(model)},undefined,e=>console.warn('Shepherd model unavailable',e));
gltfLoader.load('sheeple.glb',gltf=>{let model=gltf.scene,box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()),scale=3.1/size.y;model.scale.setScalar(scale);model.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);for(let i=0;i<flock.length;i++){let f=flock[i];for(const child of [...f.g.children])if(child!==f.marker)f.g.remove(child);let character=model.clone(true);f.g.add(character);f.character=character;f.modelGround=character.position.y}},undefined,e=>console.warn('Sheeple model unavailable',e));

const landmarks = createLandmarks(scene, height);
const shepherd = makeShepherd(scene);
const relayStation = isValley ? createRelay(scene, groundForFeet) : null;
const windEffects = isValley ? createWindEffects(scene, groundForFeet) : null;
const wind = new THREE.Vector3();
const shadow = createGroundShadow(scene, (x, z) =>
  Math.max(-2, groundForFeet(x,z), relayStation?.flightFloor(x,z,ship.position.y-2) ?? -Infinity));
const relayButton = document.querySelector('#power');
const windReadout = document.querySelector('#wind');
const levelNavigation = document.querySelector('#otherLevel');
if (!isValley) {
  document.querySelector('#levelTitle').textContent = 'Home Island';
  document.querySelector('#levelBrief').textContent =
    'Launch from the crystal pad. Gather eight sheeple and guide them to the golden beacon.';
  levelNavigation.href = './';
  levelNavigation.textContent = 'Play Relay Valley';
  document.querySelector('#windMetric').classList.add('hidden');
}
let spottedTime = 0;
let nextSightCheck = 0;
let flockFraming = 0;
let cameraHeading = 0;
let crossedRoute = false;
let cameraInPassage = false;

function nearConsole() {
  const p = shepherd.root.position;
  return walking && relayStation && !relayStation.hasPower() &&
    relayStation.indoors(p) && Math.hypot(p.x-stations.console.x,p.z-stations.console.z) < 4.7;
}

function restorePower() {
  if (!nearConsole() || flockShot) return;
  relayStation.restore();
  flockAudio.arrival();
  message('Relay online', 'THE GATE AND GUIDANCE LIGHTS ARE POWERED');
  updateMission();
  updateInteraction();
  setTimeout(() => {if (mt.textContent === 'Relay online') message('')}, 3500);
}
const flockAudio = createFlockAudio();
const reactionPanel = document.querySelector('#reaction');
const reactionTitle = document.querySelector('#reactionTitle');
const sceneSkip = document.querySelector('#skipReaction');
const interactionButton = document.querySelector('#interaction');
const whistleButton = document.querySelector('#whistle');
const followCounter = document.querySelector('#followers');
const deliveryCounter = document.querySelector('#delivered');
const missionHint = document.querySelector('#missionHint');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let walking = false;
let firstReaction = true;
let flockShot = null;
let returnCamera = false;
let whistleTime = 0;
let nextBleat = 0;
let muted = false;

function groundForFeet(x, z) {
  return Math.hypot(x, z) < 12 ? padY + .14 : height(x, z);
}

function flashWhistle() {
  if (!walking || flockShot || whistleTime > .1) return;
  whistleTime = 1.1;
  flockAudio.whistle();
}

function canBoard() {
  return shepherd.root.position.distanceToSquared(ship.position) < 64;
}

function canDisembark() {
  return started && !dead && landed && mode === 'hover';
}

function toggleBoarding() {
  if (flockShot || !started || dead) return;
  if (walking) {
    if (!canBoard()) return;
    walking = false;
    shepherd.root.visible = false;
    yaw = ship.rotation.y;
    message('');
  } else {
    if (!canDisembark()) return;
    walking = true;
    shepherd.root.visible = true;
    const side = new THREE.Vector3(Math.cos(yaw) * 4.5, 0, -Math.sin(yaw) * 4.5);
    shepherd.root.position.copy(ship.position).add(side);
    if (groundForFeet(shepherd.root.position.x, shepherd.root.position.z) < -1) {
      shepherd.root.position.copy(ship.position).sub(side);
      if (groundForFeet(shepherd.root.position.x, shepherd.root.position.z) < -1) {
        shepherd.root.position.copy(ship.position);
      }
    }
    shepherd.root.position.y = groundForFeet(shepherd.root.position.x, shepherd.root.position.z);
    shepherd.root.rotation.y = yaw;
    message('');
  }
  keys = {};
  updateInteraction();
  updateMission();
}

function updateInteraction() {
  document.body.classList.toggle('on-foot', walking);
  interactionButton.classList.toggle('hidden', walking ? !canBoard() : !canDisembark());
  interactionButton.textContent = walking ? 'BOARD SHIP · X' : 'STEP OUT · X';
  whistleButton.classList.toggle('hidden', !walking);
  relayButton.classList.toggle('hidden', !nearConsole());
  const inside = walking && relayStation?.indoors(shepherd.root.position);
  document.body.classList.toggle('inside-relay', Boolean(inside));
}

function walkOnFoot(dt, time, xInput, zInput) {
  const moving = xInput !== 0 || zInput !== 0;
  const player = shepherd.root;
  if (moving) {
    const step = 9 * dt / Math.hypot(xInput, zInput);
    const dx = Math.cos(yaw) * xInput + Math.sin(yaw) * zInput;
    const dz = -Math.sin(yaw) * xInput + Math.cos(yaw) * zInput;
    const x = player.position.x + dx * step;
    const z = player.position.z + dz * step;
    const ground = relayStation?.indoors({x,z}) ? relayStation.interiorFloor : groundForFeet(x,z);
    if (ground > -1 && !relayStation?.blocks(player.position, x, z)) player.position.set(x, ground, z);
    player.rotation.y = Math.atan2(-dx, -dz);
  }
  shepherd.animate(time, moving, whistleTime > .55);
  status.textContent = 'ON FOOT';
}

function startFlockShot(type, subject) {
  if (prefersReducedMotion.matches) return;
  flockShot = {type, subject, time: 0, duration: type === 'notice' ? 2.35 : 2.8};
  document.body.classList.add('watching-flock');
  reactionPanel.classList.remove('hidden');
  reactionTitle.textContent = type === 'notice' ? 'THE FLOCK LOOKS UP' : 'THE FLOCK IS HOME';
}

function endFlockShot() {
  if (!flockShot) return;
  flockShot = null;
  returnCamera = true;
  document.body.classList.remove('watching-flock');
  reactionPanel.classList.add('hidden');
}

function renderFlockShot(dt) {
  const {type, subject, duration} = flockShot;
  flockShot.time += dt;
  const progress = Math.min(1, flockShot.time / duration);
  if (type === 'notice') {
    const p = subject.g.position;
    const bearing = subject.g.rotation.y + THREE.MathUtils.lerp(.8, 1.18, progress);
    camera.position.set(p.x + Math.sin(bearing) * 6.9, p.y + 2.55 + progress * .65, p.z + Math.cos(bearing) * 6.9);
    camera.position.y = Math.max(camera.position.y, groundForFeet(camera.position.x, camera.position.z) + 1.7);
    camera.lookAt(p.x, p.y + 1.62, p.z);
  } else {
    const bearing = .65 + progress * .65;
    camera.position.set(goalPos.x + Math.sin(bearing) * 21, goalPos.y + 13, goalPos.z + Math.cos(bearing) * 21);
    camera.lookAt(goalPos.x, goalPos.y + 2, goalPos.z);
  }
  camera.fov = type === 'notice' ? 41 : 51;
  camera.updateProjectionMatrix();
  streakMat.opacity = 0;
  renderer.render(scene, camera);
  if (progress >= 1) endFlockShot();
}

function resetFlock() {
  delivered = 0;
  won = false;
  firstReaction = true;
  nextSightCheck = 0;
  spottedTime = flockFraming = 0;
  crossedRoute = false;
  nextBleat = 0;
  for (const f of flock) {
    f.state = 'waiting';
    f.notice = 0;
    f.seesShip = false;
    f.gateStage = 0;
    f.reaction = 0;
    f.moving = false;
    f.marker.visible = false;
    f.g.visible = true;
    f.g.rotation.y = 0;
    f.g.position.set(f.homeX, height(f.homeX, f.homeZ), f.homeZ);
  }
  updateMission();
}

function updateMission() {
  const followers = flock.filter(f => f.state === 'following' || f.state === 'delivering').length;
  followCounter.textContent = followers;
  deliveryCounter.textContent = delivered + ' / ' + flock.length;
  const leader = walking ? shepherd.root.position : ship.position;
  const waiting = flock.filter(f => f.state === 'waiting');
  let target = goalPos;
  let label = 'GOLDEN GOAL';
  if (relayStation && !relayStation.hasPower()) {
    if (nearConsole()) {
      missionHint.textContent = 'RESTORE RELAY POWER · T';
      return;
    }
    const indoors = walking && relayStation.indoors(leader);
    target = indoors ? stations.console : {x: stations.relay.x, z: -12};
    label = indoors ? 'FIND THE CONSOLE' : walking ? 'ENTER THE RELAY' : 'SCOUT THE RELAY · LAND NEARBY';
  } else if (!followers && waiting.length) {
    target = waiting.reduce((nearest, f) =>
      f.g.position.distanceToSquared(leader) < nearest.distanceToSquared(leader) ? f.g.position : nearest,
      waiting[0].g.position);
    label = 'FIND THE SHEEPLE';
  } else if (relayStation && !crossedRoute) {
    target = {x: stations.gate.x + 5, z: stations.gate.z};
    label = 'LEAD THE FLOCK THROUGH THE GATE';
  }
  const dx = target.x - leader.x;
  const dz = target.z - leader.z;
  const distance = Math.round(Math.hypot(dx, dz));
  const localX = Math.cos(yaw) * dx - Math.sin(yaw) * dz;
  const localZ = Math.sin(yaw) * dx + Math.cos(yaw) * dz;
  let direction = distance < 5 ? (walking && !followers ? 'WHISTLE · C' : 'HOLD POSITION') :
    Math.abs(localX) > Math.abs(localZ) ? (localX > 0 ? 'RIGHT / D' : 'LEFT / A') :
    (localZ < 0 ? 'FORWARD / W' : 'BACK / S');
  if (walking && label === 'FIND THE SHEEPLE' && distance < 24) direction = 'WHISTLE · C';
  missionHint.textContent = won ? 'ALL SHEEPLE SAFE!' :
    label + ' · ' + distance + ' M · ' + direction;
  const seen = flock.filter(f => f.seesShip && f.state === 'waiting').length;
  document.querySelector('#sighted').textContent = seen ? '  ·  SPOTTED BY ' + seen : '';
}

function animateFlock(dt, time) {
  for (const f of flock) {
    f.reaction = Math.max(0, f.reaction - dt);
    const cheering = f.reaction > 0;
    const bow = cheering ? Math.max(0, Math.sin(Math.PI * 4 * (1 - f.reaction / 2.35))) : 0;
    const stride = time * 9 + f.phase;
    const bounce = cheering ? .24 * bow : f.moving ? .21 * Math.abs(Math.sin(stride)) : 0;
    const ground = Math.max(-1.9, groundForFeet(f.g.position.x, f.g.position.z));
    f.g.position.y = ground + bounce;
    if (f.character) {
      f.character.rotation.x = cheering ? .66 * bow - .16 : (f.notice > 0 || f.seesShip) ? -.23 : 0;
      f.character.rotation.z = f.moving ? Math.sin(stride) * .13 : .045 * Math.sin(2 * time + f.phase);
      f.character.position.y = f.modelGround + (cheering ? .12 * bow : 0);
    }
    if (f.marker.visible) {
      f.marker.position.y = 3.55 + .18 * Math.sin(time * 5 + f.phase);
      f.marker.scale.setScalar(cheering ? 1.55 + .55 * bow : .75);
    }
  }
}

function updateFlock(dt, time) {
  if (!started || dead) return;
  if (flockShot) {
    animateFlock(dt, time);
    return;
  }
  const leader = walking ? shepherd.root.position : ship.position;
  const speed = walking ? 9 : Math.hypot(v.x, v.z);
  const heightAbove = ship.position.y - Math.max(-2, height(ship.position.x, ship.position.z));
  if (time >= nextSightCheck) {
    nextSightCheck = time + .18;
    for (const sheep of flock) {
      const p = sheep.g.position;
      const seeing = !walking && !landed && sheep.state === 'waiting' &&
        p.distanceToSquared(ship.position) < 128 ** 2 &&
        terrainVisible(p, ship.position, groundForFeet);
      if (seeing && !sheep.seesShip) {
        spottedTime = Math.max(spottedTime, time + 5.3);
        sheep.reaction = 2.35;
        if (time >= nextBleat) {
          flockAudio.bleat(sheep.index, true);
          nextBleat = time + 1;
        }
      }
      sheep.seesShip = seeing;
    }
  }

  let movingSheep;
  for (const f of flock) {
    f.moving = false;
    const dx = leader.x - f.g.position.x;
    const dz = leader.z - f.g.position.z;
    const distance = Math.hypot(dx, dz);
    if (f.state === 'waiting') {
      const noticesShip = !walking && !landed && f.seesShip && mode === 'hover' && distance < 46 && heightAbove < 45 && speed < 24;
      if (f.seesShip) f.g.rotation.y = Math.atan2(dx, dz);
      const hearsWhistle = walking && whistleTime > 0 && distance < 24;
      if (noticesShip || hearsWhistle) {
        f.notice += dt;
        f.g.rotation.y = Math.atan2(dx, dz);
        if (f.notice > (hearsWhistle ? .22 : .85)) {
          f.state = 'following';
          f.notice = 0;
          f.reaction = 2.35;
          f.marker.visible = true;
          if (firstReaction) {
            firstReaction = false;
            flockAudio.bleat(f.index, true);
            if (walking) startFlockShot('notice', f);
          } else if (time >= nextBleat) {
            flockAudio.bleat(f.index, true);
            nextBleat = time + .42;
          }
        }
      } else {
        f.notice = Math.max(0, f.notice - dt);
      }
      continue;
    }
    if (f.state === 'arrived') continue;
    if (f.state === 'following' && (!relayStation || f.gateStage === 2) && Math.hypot(leader.x - goalPos.x, leader.z - goalPos.z) < 12) {
      f.state = 'delivering';
    }
    const angle = f.index * Math.PI / 4;
    const radius = walking ? 3.6 : 3;
    const destination = f.state === 'delivering' ? goalPos : leader;
    const spacing = f.state === 'delivering' ? 3.8 : radius;
    let targetX = destination.x + Math.cos(angle) * spacing;
    let targetZ = destination.z + Math.sin(angle) * spacing;
    if (relayStation) {
      const gate = stations.gate;
      if (walking && relayStation.indoors(leader) && f.state !== 'delivering') {
        targetX = stations.relay.x + Math.cos(angle)*3;
        targetZ = -10 + Math.sin(angle)*2;
      }
      if (f.gateStage === 2) targetX = Math.max(gate.x + 3, targetX);
      if (f.gateStage !== 2 && targetX > gate.x - 4) {
        const laneZ = gate.z + (f.index-3.5)*1.15;
        if (relayStation.isOpen() && f.gateStage === 0 &&
          Math.hypot(f.g.position.x-(gate.x-4),f.g.position.z-laneZ) < 1.3) f.gateStage = 1;
        if (f.gateStage === 1 && f.g.position.x > gate.x+2.5) {
          f.gateStage = 2;
          crossedRoute = true;
        }
        if (f.gateStage !== 2) {
          targetX = gate.x + (f.gateStage === 1 ? 3.4 : -4);
          targetZ = laneZ;
        }
      }
    }
    const tx = targetX - f.g.position.x;
    const tz = targetZ - f.g.position.z;
    const remaining = Math.hypot(tx, tz);
    if (remaining > .35) {
      const pace = f.state === 'delivering' ? 10 : Math.max(14, speed * 1.25 + 5);
      const step = Math.min(remaining, pace * dt);
      const x = f.g.position.x + tx / remaining * step;
      const z = f.g.position.z + tz / remaining * step;
      const p = f.g.position;
      if (!relayStation || (groundForFeet(x,z) > -1 && !relayStation.blocks(p,x,z))) {
        p.x = x;
        p.z = z;
      } else if (!relayStation.blocks(p,x,p.z) && groundForFeet(x,p.z) > -1) {
        p.x = x;
      } else if (!relayStation.blocks(p,p.x,z) && groundForFeet(p.x,z) > -1) {
        p.z = z;
      }
      f.g.rotation.y = Math.atan2(tx, tz);
      f.moving = true;
      movingSheep = f;
    }
    if ((!relayStation || f.gateStage === 2) && Math.hypot(f.g.position.x - goalPos.x, f.g.position.z - goalPos.z) < 8.25) {
      f.state = 'arrived';
      f.marker.visible = false;
      f.reaction = 2.35;
      delivered++;
    }
  }

  if (movingSheep && time >= nextBleat) {
    flockAudio.bleat((Math.floor(time) + movingSheep.index) % flock.length);
    nextBleat = time + 2.4 + Math.random();
  }
  if (delivered === flock.length && !won) {
    won = true;
    flockAudio.arrival();
    message('A flock well guided!', 'ALL 8 SHEEPLE REACHED THE GOAL');
    startFlockShot('goal');
  }
  animateFlock(dt, time);
  updateMission();
}

let cinematic=false,cineTime=0;const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(1.2,0),new THREE.MeshStandardMaterial({color:0xb0f6ea,emissive:0x27a999,emissiveIntensity:1.5,metalness:.45,roughness:.15}));crystal.visible=false;scene.add(crystal);const crystalPulse=new THREE.Mesh(new THREE.RingGeometry(.8,1,64),new THREE.MeshBasicMaterial({color:0xd3fff0,side:THREE.DoubleSide,transparent:true,opacity:.75}));crystalPulse.rotation.x=-Math.PI/2;crystalPulse.position.y=padY+.25;crystalPulse.visible=false;scene.add(crystalPulse);const stars=new THREE.Group();const starGeo=new THREE.BufferGeometry(),starPositions=[];for(let i=0;i<300;i++)starPositions.push((Math.random()-.5)*450,75+Math.random()*230,-30-Math.random()*350);starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));let starMat=new THREE.PointsMaterial({color:0xffffff,size:1.1,transparent:true,opacity:0,sizeAttenuation:true});stars.add(new THREE.Points(starGeo,starMat));scene.add(stars);let keys={},v=new THREE.Vector3(),pitch=0,roll=0,yaw=0,started=false,dead=false,landed=true,mode='hover',morph=0;const status=document.querySelector('#state'),mt=document.querySelector('#msgTitle'),ms=document.querySelector('#msgSub');function message(t,s=''){mt.textContent=t;ms.textContent=s}function reset(){endFlockShot();relayStation?.reset();walking=false;whistleTime=0;shepherd.root.visible=false;keys={};padGroup.scale.setScalar(1);crystal.visible=false;crystalPulse.visible=false;starMat.opacity=0;scene.background.set(0xd9b7c6);scene.fog.color.set(0xd7b7c4);ship.position.set(0,padY+2.3,0);ship.visible=true;v.set(0,0,0);pitch=roll=yaw=0;ship.rotation.set(0,0,0);dead=false;landed=true;mode='hover';morph=0;if(debris){scene.remove(debris);debris.geometry.dispose();debris=null}status.textContent='HOVER MODE';message('');resetFlock();updateTerrain();updateInteraction()}function toggle(){if(!started||dead||walking||flockShot||landed)return;mode=mode==='hover'?'flight':'hover';message(mode==='flight'?'Forward flight':'Hover mode',mode==='flight'?'HOLD SPACE TO ACCELERATE':'COUNTER-TILT TO SLOW DOWN');setTimeout(()=>{if(!dead&&mt.textContent.endsWith('mode'))message('');else if(mt.textContent==='Forward flight')message('')},1800)}reset();function endCinematic(){document.body.classList.remove('watching-arrival');cinematic=false;started=true;document.querySelector('#cinematic').classList.add('hidden');reset();camera.position.set(20,23,48);camTarget.set(0,padY,0)}document.querySelector('#reset').onclick=()=>{resetMouse();if(cinematic)endCinematic();else reset()};document.querySelector('#mode').onclick=toggle;document.querySelector('#skip').onclick=endCinematic;document.querySelector('#start').onclick=()=>{flockAudio.unlock();document.querySelector('#intro').classList.add('hidden');document.querySelector('#cinematic').classList.remove('hidden');document.body.classList.add('watching-arrival');cinematic=true;cineTime=0;started=false;padGroup.scale.setScalar(.001);crystal.visible=false;ship.position.set(0,115,0);camera.position.set(22,133,58);starMat.opacity=1};interactionButton.onclick = () => {resetMouse();toggleBoarding()};
relayButton.onclick = restorePower;
whistleButton.onclick = flashWhistle;
sceneSkip.onclick = endFlockShot;
const soundButton = document.querySelector('#sound');
soundButton.onclick = () => {
  muted = !muted;
  flockAudio.setMuted(muted);
  if (!muted) flockAudio.unlock();
  soundButton.textContent = muted ? 'SOUND OFF' : 'SOUND ON';
  soundButton.setAttribute('aria-pressed', String(!muted));
};
// Mouse position sets the ship's tilt. Moving back to the centre levels it.
const mouseFlight = {enabled: true, active: false, x: 0, y: 0, thrust: false, low: false, pivot: false};
const mouseButton = document.querySelector('#mouseMode');
function resetMouse() {
  mouseFlight.active = false;
  mouseFlight.x = mouseFlight.y = 0;
  mouseFlight.thrust = mouseFlight.low = mouseFlight.pivot = false;
}
function mouseAxis(position, size) {
  const displacement = (position - size / 2) / (size * .32);
  const magnitude = Math.max(0, Math.abs(displacement) - .08) / .92;
  return Math.sign(displacement) * Math.min(1, magnitude);
}
function setMouseEnabled(enabled) {
  mouseFlight.enabled = enabled;
  resetMouse();
  mouseButton.textContent = enabled ? 'MOUSE ON · M' : 'MOUSE OFF · M';
  mouseButton.setAttribute('aria-pressed', String(enabled));
}
mouseButton.onclick = () => setMouseEnabled(!mouseFlight.enabled);
renderer.domElement.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !mouseFlight.enabled || !started || walking || cinematic || flockShot || dead) return;
  mouseFlight.active = true;
  mouseFlight.x = mouseAxis(event.clientX, innerWidth);
  mouseFlight.y = mouseAxis(event.clientY, innerHeight);
});
renderer.domElement.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || !mouseFlight.enabled || !started || walking || cinematic || flockShot || dead) return;
  if (event.button === 0) mouseFlight.thrust = true;
  if (event.button === 1) { event.preventDefault(); mouseFlight.pivot = true; }
  if (event.button === 2) mouseFlight.low = true;
});
window.addEventListener('pointerup', event => {
  if (event.button === 0) mouseFlight.thrust = false;
  if (event.button === 1) mouseFlight.pivot = false;
  if (event.button === 2) mouseFlight.low = false;
});
renderer.domElement.addEventListener('contextmenu', event => {
  if (mouseFlight.enabled && started && !walking) event.preventDefault();
});
renderer.domElement.addEventListener('pointerleave', resetMouse);
window.addEventListener('blur', resetMouse);
window.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(k==='escape'&&cinematic){endCinematic();return}if(k==='escape'&&flockShot){endFlockShot();return}if(k==='m'&&!e.repeat)setMouseEnabled(!mouseFlight.enabled);if(k==='x'&&!e.repeat){resetMouse();toggleBoarding()}if(k==='c'&&!e.repeat)flashWhistle();if(k==='t'&&!e.repeat)restorePower();if(k==='f'&&!e.repeat)toggle();if(k==='r'&&!e.repeat){resetMouse();if(cinematic)endCinematic();else reset();return}keys[k]=true});window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);window.addEventListener('blur',()=>keys={});document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;b.setPointerCapture(e.pointerId)});for(let type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,()=>keys[k]=false)});
// Fine peripheral streaks appear only as the ship picks up speed.
scene.add(camera);let streakPositions=[];for(let i=0;i<80;i++){let a=i*2.399,r=3.7+(i%11)*.19,x=Math.cos(a)*r,y=Math.sin(a)*r*.58,z=-8-(i%9)*.16;streakPositions.push(x,y,z,x*1.22,y*1.22,z-2.5)}let streakGeo=new THREE.BufferGeometry();streakGeo.setAttribute('position',new THREE.Float32BufferAttribute(streakPositions,3));let streakMat=new THREE.LineBasicMaterial({color:0xfff3e8,transparent:true,opacity:0,depthTest:false});let streaks=new THREE.LineSegments(streakGeo,streakMat);streaks.frustumCulled=false;camera.add(streaks);
function updateShip(dt, thrust, steerX, steerZ, turn) {
  roll = THREE.MathUtils.lerp(roll, (-steerX + turn / Math.max(.05, dt) * .11) * .65, 1 - Math.exp(-9 * dt));
  pitch = THREE.MathUtils.lerp(pitch, steerZ * .58, 1 - Math.exp(-9 * dt));
  morph = THREE.MathUtils.lerp(morph, mode === 'flight' ? 1 : 0, 1 - Math.exp(-3.6 * dt));
  body.scale.y = 1 - morph * .30;
  body.scale.z = 1 + morph * .25;
  for (const pod of enginePods) pod.rotation.x = -morph * Math.PI / 2;
  ship.rotation.set(pitch, yaw, roll, 'YXZ');

  if (!landed || thrust) {
    landed = false;
    let remaining = dt;
    while (remaining > 0 && !dead && !landed) {
      const step = Math.min(remaining, 1/120);
      remaining -= step;
      advanceFlight(ship, v, {mode, thrust, feather: keys.shift || mouseFlight.low, steerX, steerZ, heading: yaw, turn: turn * step / dt}, wind, step);
      const p = ship.position;
      if (landmarks.collides(p)) {
        dead = true; status.textContent = 'FLIGHT ENDED';
        message('Ship shattered.', 'PRESS R TO TRY AGAIN');
        shatter(); v.set(0,0,0); break;
      }
      const terrain = Math.max(-2, groundForFeet(p.x,p.z));
      // Thin air above the play area progressively weakens climb, preserving gravity.
      const clearance = p.y - terrain - 2;
      if (clearance > 35 && v.y > 0) v.y = Math.max(0, v.y - (clearance - 35) * 2.2 * step);
      if (clearance > 54) { p.y = terrain + 56; v.y = Math.min(0, v.y); }
      const obstacle = relayStation?.flightFloor(p.x,p.z,p.y-2) ?? -Infinity;
      const ground = Math.max(terrain, obstacle);
      if (p.y - 2 > ground) continue;
      p.y = ground + 2;
      if (-v.y > 5.7 || Math.hypot(v.x,v.z) > 5.6 || Math.abs(pitch) > .26 ||
        Math.abs(roll) > .29 || terrain < -1 || obstacle > terrain + .3 || mode === 'flight') {
        dead = true;
        status.textContent = 'FLIGHT ENDED';
        message('Ship shattered.', 'PRESS R TO TRY AGAIN');
        shatter();
      } else {
        landed = true;
        message('Touchdown', 'X TO STEP OUT · SPACE TO FLY');
      }
      v.set(0,0,0);
    }
  }
  if (!dead) status.textContent = landed ? 'LANDED' : mode === 'hover' ? 'HOVER MODE' : 'FORWARD FLIGHT';
}

let clock=new THREE.Clock(),camTarget=new THREE.Vector3(),chunkTimer=0;function frame(){requestAnimationFrame(frame);let dt=Math.min(clock.getDelta(),.035),thrust=started&&!dead&&!walking&&!flockShot&&Boolean(keys[' ']||mouseFlight.thrust);if(cinematic){cineTime+=dt;let t=cineTime;let descend=t<2.6?115-t*27:t<4.3?44.8-(t-2.6)*8:Math.max(padY+2.3,31.2-(t-4.3)*12);ship.position.set(0,descend,0);ship.rotation.set(0,0,Math.sin(t*2)*.035);let phase=THREE.MathUtils.smoothstep(t,1.4,4.4);scene.background.copy(new THREE.Color(0x101c37).lerp(new THREE.Color(0xd9b7c6),phase));scene.fog.color.copy(scene.background);starMat.opacity=1-phase;for(const e of enginePlumes){e.visible=true;e.scale.y=.65+Math.sin(t*18)*.08}flame.visible=false;rearFlame.visible=false;crystal.visible=t>=2.65&&t<4.1;if(crystal.visible){crystal.position.set(0,THREE.MathUtils.lerp(44,padY+1,Math.min(1,(t-2.65)/1.45)),0);crystal.rotation.y+=dt*5;crystal.rotation.z+=dt*2}if(t>=4.05){let growth=THREE.MathUtils.smoothstep(t,4.05,5.1);padGroup.scale.setScalar(Math.max(.001,growth));crystalPulse.visible=t<5.5;crystalPulse.scale.setScalar(1+growth*15);crystalPulse.material.opacity=.75*(1-growth)}camera.position.lerp(new THREE.Vector3(20,descend+16,52),1-Math.exp(-4*dt));camera.lookAt(0,descend-2,0);document.querySelector('#cineText').textContent=t<2.65?'THE SHEPHERD ARRIVES':t<4.1?'A CRYSTAL FINDS THE GROUND':'A PLACE TO BEGIN';renderer.render(scene,camera);if(t>6.8)endCinematic();return}if(started&&!dead&&!flockShot){let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0),iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0);let turn=((keys['q']?1:0)-(keys['e']?1:0))*2.8*dt;if (!walking && mouseFlight.enabled && mouseFlight.active) {
    const keyboardX = (keys['d'] || keys['arrowright'] || keys['a'] || keys['arrowleft']);
    const keyboardY = (keys['w'] || keys['arrowup'] || keys['s'] || keys['arrowdown']);
    const pivoting = mouseFlight.pivot || keys.alt;
    if (pivoting) {
      turn -= mouseFlight.x * 3.8 * dt;
      if (!keyboardX) ix = 0;
    } else if (!keyboardX) ix = mouseFlight.x;
    if (!keyboardY) iz = mouseFlight.y;
  }
  // Touch joystick (touch.js): same role as mouse tilt; keyboard still wins if pressed.
  const touchStick = window.vlTouchStick;
  if (touchStick && touchStick.active && !cinematic) {
    if (!(keys['d'] || keys['arrowright'] || keys['a'] || keys['arrowleft'])) ix = touchStick.x;
    if (!(keys['w'] || keys['arrowup'] || keys['s'] || keys['arrowdown'])) iz = touchStick.y;
  }
  yaw += turn;
  if (isValley) crosswind(walking ? shepherd.root.position : ship.position, clock.elapsedTime, wind);
  if (walking) {
    walkOnFoot(dt, clock.elapsedTime, ix, iz);
  } else {
    updateShip(dt, thrust, ix, iz, turn);
  }
  if((chunkTimer+=dt)>.5){updateTerrain();chunkTimer=0}}
flame.visible=false;rearFlame.visible=false;for(let i=0;i<enginePlumes.length;i++){let p=enginePlumes[i];p.visible=!dead&&started&&!walking&&!landed&&(thrust||(mode==='hover'&&(keys.shift||mouseFlight.low)));let power=thrust?1:.42;p.scale.y=power*(.88+Math.sin(clock.elapsedTime*31+i)*.12);p.scale.x=p.scale.z=.9+Math.sin(clock.elapsedTime*22+i)*.1}animateDebris(dt);
shadow.update(ship.position, yaw, ship.visible && !dead);
const playerPosition = walking ? shepherd.root.position : ship.position;
const indoors = Boolean(walking && relayStation?.indoors(playerPosition));
relayStation?.update(dt, indoors);
windEffects?.update(clock.elapsedTime, wind, playerPosition, indoors);
if (isValley) windReadout.textContent = Math.round(Math.hypot(wind.x,wind.z)) + ' E';
updateFlock(dt,clock.elapsedTime);
if (flockShot) {renderFlockShot(dt);return}
whistleTime = Math.max(0, whistleTime - dt);
updateInteraction();
const speed = Math.hypot(v.x,v.z);
const speedMix = THREE.MathUtils.smoothstep(speed,12,100);
const active = flock.filter(f => f.state === 'following' || f.state === 'delivering');
const framed = active.length ? active : flock.filter(f => f.seesShip);
const targetFraming = !walking && (active.length || clock.elapsedTime < spottedTime) ? 1 : 0;
flockFraming = THREE.MathUtils.lerp(flockFraming, targetFraming, 1 - Math.exp(-2.4 * dt));
let spread = 0;
const center = new THREE.Vector3();
for (const f of framed) {
  spread = Math.max(spread, Math.hypot(f.g.position.x-ship.position.x,f.g.position.z-ship.position.z));
  center.add(f.g.position);
}
if (framed.length) center.divideScalar(framed.length);
else center.copy(ship.position);
const vertical = Math.max(0, ship.position.y - center.y);
cameraHeading += Math.atan2(Math.sin(yaw-cameraHeading),Math.cos(yaw-cameraHeading)) * (1-Math.exp(-12*dt));
const pullback = 4 + flockFraming * (8 + Math.min(12, spread * .14 + vertical * .10));
const behind = 30 + pullback;
const lookAt = new THREE.Vector3(
  ship.position.x-Math.sin(yaw)*3+v.x*.05, ship.position.y+1,
  ship.position.z-Math.cos(yaw)*3+v.z*.06
).lerp(center,flockFraming*.23);
const desired = new THREE.Vector3(
  ship.position.x+Math.cos(cameraHeading)*5+Math.sin(cameraHeading)*behind,
  ship.position.y+(isValley ? 18 : 13)+pullback*.42+speedMix*2,
  ship.position.z-Math.sin(cameraHeading)*5+Math.cos(cameraHeading)*behind
);
const gate = stations.gate;
const inPassage = Boolean(walking && relayStation && Math.abs(playerPosition.x-gate.x)<12 && Math.abs(playerPosition.z-gate.z)<7.5);
if (walking) {
  const p = shepherd.root.position;
  const distance = indoors ? 4.8 : active.length ? 18 : 12;
  lookAt.copy(p).y += 1.5;
  desired.set(p.x + Math.sin(yaw)*distance + Math.cos(yaw)*(indoors ? .6 : 3),
    p.y + (indoors ? 5.7 : active.length ? 9 : 6),
    p.z + Math.cos(yaw)*distance - Math.sin(yaw)*(indoors ? .6 : 3));
  if (indoors) {
    desired.x = THREE.MathUtils.clamp(desired.x,stations.relay.x-7.4,stations.relay.x+7.4);
    desired.z = THREE.MathUtils.clamp(desired.z,stations.relay.z-7.4,stations.relay.z+7.4);
  }
  if (inPassage) desired.set(p.x-11,p.y+6,THREE.MathUtils.lerp(p.z,gate.z,.82));
}
function cameraSurface(x, z) {
  return Math.max(groundForFeet(x,z), !indoors && !inPassage ?
    relayStation?.flightFloor(x,z,Infinity) ?? -Infinity : -Infinity);
}
if (!walking) {
  lookAt.x = THREE.MathUtils.clamp(lookAt.x,ship.position.x-8,ship.position.x+8);
  lookAt.z = THREE.MathUtils.clamp(lookAt.z,ship.position.z-8,ship.position.z+8);
}
lookAt.y = Math.max(lookAt.y, groundForFeet(lookAt.x,lookAt.z)+1.2);
for (let i=2; i<=10; i++) {
  const t=i/10;
  const floor = cameraSurface(THREE.MathUtils.lerp(lookAt.x,desired.x,t),THREE.MathUtils.lerp(lookAt.z,desired.z,t));
  desired.y = Math.max(desired.y,lookAt.y+(floor+2.4-lookAt.y)/t);
}
if (inPassage !== cameraInPassage) {
  cameraInPassage = inPassage;
  returnCamera = true;
}
if (returnCamera) {
  camera.position.copy(desired);
  camTarget.copy(lookAt);
  returnCamera = false;
} else {
  if (walking) camera.position.lerp(desired, 1-Math.exp(-9*dt));
  else camera.position.copy(desired);
  camera.position.y = Math.max(camera.position.y, cameraSurface(camera.position.x,camera.position.z)+2.4);
  if (walking) camTarget.lerp(lookAt, 1-Math.exp(-9*dt));
  else camTarget.copy(lookAt);
}
camera.lookAt(camTarget);camera.rotateZ(-roll*.12*speedMix);let targetFov=50+speedMix*10+flockFraming*5;camera.fov+=(targetFov-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();streakMat.opacity=speedMix*.30;streaks.rotation.z+=dt*speedMix*.08;waterMap.offset.y-=dt*(.008+speedMix*.025);document.querySelector('#alt').textContent=Math.max(0,Math.round(ship.position.y-2-(Math.max(-2,groundForFeet(ship.position.x,ship.position.z)))));document.querySelector('#speed').textContent=Math.hypot(v.x,v.z).toFixed(1);
const driftX = Math.cos(yaw) * v.x - Math.sin(yaw) * v.z;
const driftZ = Math.sin(yaw) * v.x + Math.cos(yaw) * v.z;
const driftSpeed = Math.hypot(driftX, driftZ);
const driftNeedle = document.querySelector('#driftNeedle');
driftNeedle.style.transform = 'rotate(' + Math.atan2(driftX, -driftZ) + 'rad)';
driftNeedle.style.opacity = driftSpeed < .6 ? '.25' : '1';
document.querySelector('#driftValue').textContent = driftSpeed < .6 ? 'STEADY' : driftSpeed.toFixed(1) + ' M/S';
document.querySelector('#driftDial').setAttribute('aria-label', driftSpeed < .6 ? 'Horizontal drift almost stopped' : 'Horizontal drift ' + driftSpeed.toFixed(1) + ' metres per second, shown relative to the nose');
document.querySelector('#vertical').textContent=v.y.toFixed(1);renderer.render(scene,camera)}frame();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
