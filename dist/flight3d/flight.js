// RB Games scroll flight. Scroll = fly through space past live dioramas.
// Stop near one to see more. Player quotes streak past between stops.
import * as THREE from 'three';
import { GLTFLoader } from '/vendor/three-r181/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from '/vendor/three-r181/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '/vendor/three-r181/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '/vendor/three-r181/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '/vendor/three-r181/jsm/postprocessing/OutputPass.js';

const root = document.getElementById('fly');
const stage = root.querySelector('.fly-stage');
const canvas = root.querySelector('canvas');
const cards = [...root.querySelectorAll('.fly-card')];
const IDS = cards.map(c => c.dataset.station);
const N = IDS.length;
const SEG = N + 1;                    // start→stop0 … stopN-1→end
const SPACING = 78;
const coarse = matchMedia('(pointer:coarse)').matches || innerWidth < 820;

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x02040b, 0.0022);
const camera = new THREE.PerspectiveCamera(coarse ? 68 : 58, 1, 0.1, 6000);
const clock = new THREE.Clock();
const tex = new THREE.TextureLoader();
const gltf = new GLTFLoader();
const loadTex = (url, srgb = true) => { const t = tex.load(url); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

let composer = null, bloom = null;
if (!coarse) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.7, 0.5, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

// ---------- helpers ----------
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, inner); r.addColorStop(0.25, inner.replace(/[\d.]+\)$/, '0.55)')); r.addColorStop(1, outer);
  g.fillStyle = r; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function sprite(texture, scale, color = 0xffffff, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(scale); return s;
}
function textCanvas(lines, w = 512, h = 256, bg = '#0b1226', fg = '#eef1f8') {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => { g.font = l.font; g.fillStyle = l.color || fg; g.fillText(l.text, w / 2, h / 2 + (i - (lines.length - 1) / 2) * l.gap); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GLOW = glowTexture();

// ---------- path ----------
const pathX = z => Math.sin(z * 0.017) * 3.2;
const pathY = z => Math.cos(z * 0.013) * 1.4;
const stationZ = i => -(i + 1) * SPACING;
const START_Z = 30;
const END_Z = stationZ(N - 1) - 150;
const stopZ = i => stationZ(i) + 14;
const keyZ = k => (k === 0 ? START_Z : k > N ? END_Z : stopZ(k - 1));   // k = 0..N+1

// ---------- sky: procedural nebula + stars ----------
function hash(x, y, z) { let h = x * 374761393 + y * 668265263 + z * 2147483647; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z); const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const c = (a, b, d) => hash(xi + a, yi + b, zi + d);
  return lerp(lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v), lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
function buildSky() {
  const W = coarse ? 512 : 1024, H = W / 2; const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); const img = g.createImageData(W, H); const d = img.data;
  for (let y = 0; y < H; y++) {
    const th = (y / H) * Math.PI; const st = Math.sin(th), ct = Math.cos(th);
    for (let x = 0; x < W; x++) {
      const ph = (x / W) * Math.PI * 2; const dx = st * Math.cos(ph), dy = ct, dz = st * Math.sin(ph);
      let n = 0, a = 0.55, f = 1.6;
      for (let o = 0; o < 4; o++) { n += a * vnoise(dx * f + 11, dy * f + 3, dz * f + 7); a *= 0.5; f *= 2.05; }
      const band = Math.exp(-Math.pow((dy + dx * 0.35) * 3.2, 2));          // milky-way band
      const m = clamp((n - 0.42) * 2.2) * (0.35 + band * 0.9);
      const m2 = clamp((vnoise(dx * 2.3 + 40, dy * 2.3, dz * 2.3) - 0.55) * 3);
      const i = (y * W + x) * 4;
      d[i] = 4 + m * 70 + m2 * 90;  d[i + 1] = 6 + m * 38 + m2 * 30;  d[i + 2] = 16 + m * 120 + band * 18;  d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = t;
}
function buildStars() {
  const n = coarse ? 3500 : 7000; const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(1500 + Math.random() * 1500);
    pos.set([v.x, v.y, v.z], i * 3); const w = 0.6 + Math.random() * 0.4; const tint = Math.random();
    col.set(tint < 0.15 ? [1, 0.8 * w, 0.6 * w] : tint < 0.3 ? [0.7 * w, 0.8 * w, 1] : [w, w, w], i * 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(geo, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, map: GLOW, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  stars.renderOrder = -1; scene.add(stars); return stars;
}
// Near-field dust that stretches into streaks with speed.
const DUST = coarse ? 260 : 480, DUST_BOX = 70, DUST_DEPTH = 160;
const dustPos = new Float32Array(DUST * 6); const dustBase = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) dustBase.set([(Math.random() - 0.5) * DUST_BOX, (Math.random() - 0.5) * DUST_BOX * 0.6, -Math.random() * DUST_DEPTH], i * 3);
const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.LineSegments(dustGeo, new THREE.LineBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
dust.frustumCulled = false; scene.add(dust);

// Sun far ahead, so the whole flight heads toward it.
const SUN_POS = new THREE.Vector3(1500, 700, END_Z - 1600);
const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.4); sunLight.position.copy(SUN_POS); scene.add(sunLight);
const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.6); keyLight.position.set(0.45, 0.6, 1); scene.add(keyLight);
scene.add(new THREE.AmbientLight(0x6a7cff, 0.35));
const hemi = new THREE.HemisphereLight(0x9bb8ff, 0x1a0e08, 0.45); scene.add(hemi);
const sun = new THREE.Group(); sun.position.copy(SUN_POS);
sun.add(sprite(glowTexture('rgba(255,250,235,1)'), 260, 0xffffff));
sun.add(sprite(glowTexture('rgba(255,170,80,0.7)'), 900, 0xffffff, 0.35));
sun.traverse(o => { if (o.material) o.material.fog = false; });
scene.add(sun);

// ---------- dioramas ----------
const stations = [];
function platform(radius, color = 0x1b2440, ring = 0x38d6e8) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.82, 0.6, 48), new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.35 }));
  base.position.y = -0.3; g.add(base);
  const glow = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.01, 0.05, 8, 96), new THREE.MeshBasicMaterial({ color: ring }));
  glow.rotation.x = Math.PI / 2; g.add(glow);
  const under = sprite(GLOW, radius * 2.6, ring, 0.16); under.position.y = -1.2; g.add(under);
  return g;
}
function screen(map, w, h, frame = 0x0e1530) {
  const g = new THREE.Group();
  const f = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.2), new THREE.MeshStandardMaterial({ color: frame, metalness: 0.7, roughness: 0.3 }));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color: 0xd4d4d4 }));
  s.position.z = 0.11; g.add(f, s); return g;
}
function videoTexture(src) {
  const v = document.createElement('video'); v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.crossOrigin = 'anonymous';
  const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; t.userData.video = v; return t;
}

const builders = {
  perigee(g) {
    const earth = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 48), new THREE.MeshStandardMaterial({ map: loadTex('/vr/textures/nasa-blue-marble.png'), roughness: 0.85, metalness: 0 }));
    earth.rotation.z = 0.41; g.add(earth);
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(5.45, 48, 32), new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); gl_FragColor = vec4(0.3,0.6,1.0,1.0)*f*0.9; }'
    }));
    g.add(atmo);
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(8, 0.03, 6, 160), new THREE.MeshBasicMaterial({ color: 0x5ab8ff, transparent: true, opacity: 0.55 }));
    orbit.rotation.x = Math.PI / 2 - 0.25; g.add(orbit);
    // asteroid belt
    const rock = new THREE.IcosahedronGeometry(1, 1); const p = rock.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); v.multiplyScalar(0.75 + Math.random() * 0.45); p.setXYZ(i, v.x, v.y, v.z); }
    rock.computeVertexNormals();
    const AST = 70; const belt = new THREE.InstancedMesh(rock, new THREE.MeshStandardMaterial({ color: 0x8a7f74, roughness: 1, flatShading: true }), AST);
    const astData = [...Array(AST)].map(() => ({ r: 10 + Math.random() * 4, a: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * 1.6, s: 0.12 + Math.random() * 0.38, sp: 0.04 + Math.random() * 0.05, rot: Math.random() * 6, hit: 0 }));
    g.add(belt);
    // ship (VR game's model) on its orbit, with engine glow + lasers
    const shipPivot = new THREE.Group(); shipPivot.rotation.x = -0.25; g.add(shipPivot);
    const ship = new THREE.Group(); ship.position.set(8, 0, 0); shipPivot.add(ship);
    const flame = sprite(glowTexture('rgba(255,150,60,1)'), 1.4, 0xffffff); flame.position.set(0, 0, 0.9); ship.add(flame);
    gltf.load('/vr/gltf/service-beetle.glb', m => {
      const s = m.scene; const box = new THREE.Box3().setFromObject(s); const k = 1.4 / box.getSize(new THREE.Vector3()).length();
      s.scale.setScalar(k); s.position.sub(box.getCenter(new THREE.Vector3()).multiplyScalar(k)); s.rotation.y = Math.PI; ship.add(s);
    });
    const laserMat = new THREE.MeshBasicMaterial({ color: 0xff8a3a, transparent: true, opacity: 0, toneMapped: false });
    const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), laserMat); g.add(laser);
    const boom = sprite(glowTexture('rgba(255,200,120,1)'), 2.5, 0xffffff, 0); g.add(boom);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
    let nextShot = 1, target = 0, shotT = 9;
    return (t, dt) => {
      earth.rotation.y += dt * 0.06;
      astData.forEach((a, i) => {
        a.a += dt * a.sp; a.rot += dt * 0.6; a.hit = Math.max(0, a.hit - dt * 2);
        const sc = a.s * (1 + a.hit * 0.8);
        pv.set(Math.cos(a.a) * a.r, a.y + Math.sin(a.a * 2) * 0.3, Math.sin(a.a) * a.r);
        e.set(a.rot, a.rot * 0.7, 0); q.setFromEuler(e); sv.setScalar(sc); m4.compose(pv, q, sv); belt.setMatrixAt(i, m4);
      });
      belt.instanceMatrix.needsUpdate = true;
      shipPivot.rotation.y = -t * 0.45; ship.rotation.y = 0; flame.material.opacity = 0.7 + Math.sin(t * 30) * 0.3;
      // lasers
      shotT += dt;
      if (t > nextShot) {
        nextShot = t + 0.9 + Math.random() * 0.8; shotT = 0; target = Math.floor(Math.random() * AST);
      }
      const from = ship.getWorldPosition(new THREE.Vector3()); g.worldToLocal(from);
      const a = astData[target]; const to = new THREE.Vector3(Math.cos(a.a) * a.r, a.y, Math.sin(a.a) * a.r);
      const k = clamp(1 - shotT * 4);
      laserMat.opacity = k;
      if (k > 0) {
        const mid = from.clone().lerp(to, 0.5); laser.position.copy(mid);
        laser.scale.set(1, from.distanceTo(to), 1); laser.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
        if (shotT > 0.12 && a.hit < 0.5) a.hit = 1;
      }
      boom.position.copy(to); boom.material.opacity = a.hit * 0.9 * (shotT < 0.6 ? 1 : 0);
    };
  },

  mechanic(g) {
    g.add(platform(6.5, 0x1c2a44, 0x7cf0c0));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6.2, 48), new THREE.MeshStandardMaterial({ color: 0xb9c6d2, roughness: 0.7, metalness: 0.1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.01; g.add(floor);
    const spot = new THREE.SpotLight(0xffffff, 22, 20, 0.6, 0.6); spot.position.set(0, 9, 3); spot.target.position.set(0, 0, 0); g.add(spot, spot.target);
    let mixer = null; const actions = {}; let current = null; let nextSwap = 0;
    const order = ['Dance', 'Wave', 'ThumbsUp', 'Jump', 'Yes', 'Dance'];
    let oi = 0;
    gltf.load('/games/mechanic-panic/143f19ca03b43a380eb194e08cae29db4ec0aca8f761e1cc25b4657128166948-RobotExpressive2.glb', m => {
      const r = m.scene; r.scale.setScalar(0.85); r.position.set(0, 0, 0.6); g.add(r);
      mixer = new THREE.AnimationMixer(r);
      m.animations.forEach(c => { actions[c.name] = mixer.clipAction(c); });
      ['Wave', 'ThumbsUp', 'Jump', 'Yes'].forEach(n => { if (actions[n]) { actions[n].setLoop(THREE.LoopOnce); actions[n].clampWhenFinished = true; } });
      current = actions.Dance; current && current.play();
    });
    const place = (url, x, z, ry, size) => gltf.load(url, m => {
      const s = m.scene; const b = new THREE.Box3().setFromObject(s); const k = size / b.getSize(new THREE.Vector3()).length();
      s.scale.setScalar(k); const c = b.getCenter(new THREE.Vector3()); s.position.set(x - c.x * k, -b.min.y * k, z - c.z * k); s.rotation.y = ry; g.add(s);
    });
    const base = '/games/mechanic-panic/';
    place(base + '51936d8635ca8aa2082013e6b9e49c3de2a4c080d025db95d6a4a2fda3206f9f-PIP_MRI2.glb', -3.4, -2, 0.6, 5);
    place(base + '46eafadef7fdedf18d8554a3316eb82f03b127ab50cbaf10bd665b8ce1e6bf8d-PIP_Hospital_Monitor2.glb', 3.4, -1.6, -0.5, 3.2);
    place(base + 'e8d6f4513b00ab7ecae68cf943a61e705861014c56de62ab033d5d640eabdb13-Aid%20Defibrillator%20Red.glb', 3.2, 1.8, -0.9, 1.3);
    // heartbeat line floating above, like the game's monitor
    const hb = document.createElement('canvas'); hb.width = 512; hb.height = 128; const hg = hb.getContext('2d');
    const hbt = new THREE.CanvasTexture(hb); hbt.colorSpace = THREE.SRGBColorSpace;
    const hbm = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: hbt, transparent: true, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    hbm.position.set(0, 4.8, -1); g.add(hbm);
    let hbx = 0, lastY = 64;
    return (t, dt) => {
      if (mixer) {
        mixer.update(dt);
        if (t > nextSwap && Object.keys(actions).length) {
          const name = order[oi++ % order.length]; const next = actions[name];
          if (next && next !== current) { next.reset().fadeIn(0.35).play(); current && current.fadeOut(0.35); current = next; }
          nextSwap = t + (name === 'Dance' ? 5 : 2.4);
        }
      }
      // draw ECG
      hg.fillStyle = 'rgba(0,0,0,0.08)'; hg.fillRect(0, 0, 512, 128);
      hg.strokeStyle = '#6dffb8'; hg.lineWidth = 4; hg.beginPath(); hg.moveTo(hbx, lastY);
      hbx += dt * 220; const ph = (t * 1.3) % 1;
      const y = 64 - (ph > 0.1 && ph < 0.14 ? 50 : ph > 0.14 && ph < 0.18 ? -30 : ph > 0.3 && ph < 0.36 ? 12 : 0);
      if (hbx > 512) { hbx = 0; hg.clearRect(0, 0, 512, 128); hg.moveTo(0, y); }
      hg.lineTo(hbx, y); hg.stroke(); lastY = y; hbt.needsUpdate = true;
    };
  },

  storydev(g) {
    const vt = videoTexture('/assets/home-arcade/storydev-trailer.mp4');
    const scr = screen(vt, 9.6, 5.4); scr.position.set(0, 3.4, 0); g.add(scr); g.userData.videos = [vt.userData.video];
    const halo = sprite(GLOW, 16, 0xff7a2f, 0.25); halo.position.set(0, 3.4, -0.6); g.add(halo);
    // branching story graph orbiting the screen
    const shots = ['/assets/home-arcade/storydev-stage-119.webp', '/assets/home-arcade/storydev-script-119.webp', '/assets/home-arcade/storydev-flow-119.webp', '/assets/home-arcade/storydev-storyboard.webp', '/assets/stills/clive.webp', '/assets/home-arcade/storydev-poster.jpg'];
    const nodes = shots.map((s, i) => { const n = screen(loadTex(s), 2.4, 1.35, 0x26324f); g.add(n); return n; });
    const lineGeo = new THREE.BufferGeometry(); const lp = new Float32Array(nodes.length * 6); lineGeo.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0.8 })); g.add(lines);
    return (t) => {
      nodes.forEach((n, i) => {
        const a = t * 0.25 + (i / nodes.length) * Math.PI * 2;
        n.position.set(Math.cos(a) * 8, 3.4 + Math.sin(a * 2 + i) * 2.2, Math.sin(a) * 4 - 1.5);
        n.lookAt(n.position.x * 2, n.position.y, 20);
        lp.set([0, 3.4, 0, n.position.x, n.position.y, n.position.z], i * 6);
      });
      lineGeo.attributes.position.needsUpdate = true;
    };
  },

  bellwick(g) {
    g.add(platform(6, 0x2a2230, 0xffc861));
    const snowGround = new THREE.Mesh(new THREE.CircleGeometry(5.8, 48), new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.95 }));
    snowGround.rotation.x = -Math.PI / 2; snowGround.position.y = 0.02; g.add(snowGround);
    // cottage front: wall, door, glowing window
    const wall = new THREE.Mesh(new THREE.BoxGeometry(8, 5.5, 0.6), new THREE.MeshStandardMaterial({ color: 0x6b4a3a, roughness: 0.9 }));
    wall.position.set(0, 2.75, -2.6); g.add(wall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(6.2, 2.6, 4), new THREE.MeshStandardMaterial({ color: 0xeef3ff, roughness: 1 }));
    roof.position.set(0, 6.7, -2.6); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.35; g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.2, 0.2), new THREE.MeshStandardMaterial({ color: 0x2f5a3a, roughness: 0.6 }));
    door.position.set(-1.2, 1.6, -2.2); g.add(door);
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffc26b, toneMapped: false });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.4), winMat); win.position.set(2, 3, -2.28); g.add(win);
    const warm = new THREE.PointLight(0xffb05a, 18, 10); warm.position.set(2, 3, -1.2); g.add(warm);
    // the parcel that knocks back
    const pc = document.createElement('canvas'); pc.width = pc.height = 256; const pg = pc.getContext('2d');
    pg.fillStyle = '#b5482e'; pg.fillRect(0, 0, 256, 256); pg.fillStyle = '#f2c14e'; pg.fillRect(108, 0, 40, 256); pg.fillRect(0, 108, 256, 40);
    const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
    const parcel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 1.6), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.7 }));
    parcel.position.set(-1.2, 0.65, -0.6); g.add(parcel);
    const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 16), new THREE.MeshStandardMaterial({ color: 0xf2c14e })); bowL.position.set(-0.22, 0.78, 0); bowL.rotation.y = 0.8;
    const bowR = bowL.clone(); bowR.position.x = 0.22; bowR.rotation.y = -0.8; parcel.add(bowL, bowR);
    // snow
    const SN = coarse ? 250 : 500; const sp = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) sp.set([(Math.random() - 0.5) * 14, Math.random() * 10, (Math.random() - 0.5) * 10], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const snow = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.12, color: 0xffffff, map: GLOW, transparent: true, depthWrite: false })); g.add(snow);
    return (t, dt) => {
      const k = t % 3.2; // knock, knock, knock… then hop
      const knock = k < 1.2 ? Math.abs(Math.sin(k * Math.PI * 2.5)) * 0.18 : 0;
      const hop = k > 1.6 && k < 2.3 ? Math.sin((k - 1.6) / 0.7 * Math.PI) * 1.1 : 0;
      parcel.position.y = 0.65 + knock + hop; parcel.rotation.z = Math.sin(t * 9) * (knock > 0 ? 0.06 : 0); parcel.rotation.y = hop * 0.6;
      winMat.color.setHSL(0.09, 1, 0.55 + Math.sin(t * 7) * 0.03);
      for (let i = 0; i < SN; i++) { let y = sp[i * 3 + 1] - dt * (0.7 + (i % 5) * 0.12); if (y < 0) y += 10; sp[i * 3 + 1] = y; sp[i * 3] += Math.sin(t + i) * dt * 0.15; }
      sg.attributes.position.needsUpdate = true;
    };
  },

  shopcheck(g) {
    const win = screen(loadTex('/shopcheck/01-Alert.webp'), 10, 6.25, 0xdfe6f5); win.position.set(0, 3.6, 0); win.rotation.y = 0.12; g.add(win);
    const det = screen(loadTex('/shopcheck/02-Details.webp'), 5, 3.1, 0xdfe6f5); det.position.set(5.6, 1.6, 1.6); det.rotation.y = -0.4; g.add(det);
    // magnifying glass sweeping the page
    const mag = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.14, 12, 48), new THREE.MeshStandardMaterial({ color: 0x063cb6, metalness: 0.5, roughness: 0.3 }));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40), new THREE.MeshPhysicalMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.25, roughness: 0, metalness: 0, transmission: 0.5 }));
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.8, 12), new THREE.MeshStandardMaterial({ color: 0x0b1b3d })); handle.position.set(1.2, -1.2, 0); handle.rotation.z = Math.PI / 4;
    mag.add(rim, lens, handle); mag.position.z = 0.8; win.add(mag);
    const warn = sprite(textCanvas([{ text: '!', font: '900 200px system-ui', gap: 0, color: '#fff' }], 256, 256, '#ff6a1a'), 1.3, 0xffffff, 1);
    warn.material.blending = THREE.NormalBlending; warn.position.set(-4.4, 3, 0.5); win.add(warn);
    const ring = sprite(GLOW, 3.5, 0xff6a1a, 0.6); ring.position.copy(warn.position); win.add(ring);
    return (t) => {
      mag.position.x = Math.sin(t * 0.7) * 3.2; mag.position.y = Math.cos(t * 1.1) * 1.6;
      const pulse = (Math.sin(t * 4) + 1) / 2; ring.scale.setScalar(2.5 + pulse * 2); ring.material.opacity = 0.25 + pulse * 0.5;
      win.position.y = 3.6 + Math.sin(t * 0.8) * 0.15; det.position.y = 1.6 + Math.sin(t * 0.8 + 1) * 0.2;
    };
  },

  releasedesk(g) {
    g.add(platform(6, 0x1b2440, 0xff7a2f));
    const desk = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.4, 2.2), new THREE.MeshStandardMaterial({ color: 0x2a3658, metalness: 0.5, roughness: 0.4 }));
    desk.position.set(0, 1.2, 0); g.add(desk);
    const scr = screen(loadTex('/assets/home-arcade/release-desk.png'), 3.6, 2.1); scr.position.set(0, 2.7, -0.6); scr.rotation.x = -0.15; g.add(scr);
    const stores = [['Google Play', 0x34a853], ['App Store', 0x2f8cff], ['Chrome Web Store', 0xfbbc04], ['Edge Add-ons', 0x3bb3ff]];
    const portals = stores.map(([name, col], i) => {
      const p = new THREE.Group(); const x = (i - 1.5) * 3.2; p.position.set(x, 9, -1);
      const r = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.08, 10, 48), new THREE.MeshBasicMaterial({ color: col, toneMapped: false })); p.add(r);
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshBasicMaterial({ map: textCanvas([{ text: name, font: '700 52px system-ui', gap: 0 }], 512, 128, 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }));
      lbl.position.y = -1.6; p.add(lbl); const gl = sprite(GLOW, 3.5, col, 0.4); p.add(gl);
      g.add(p); return { p, gl, x };
    });
    const icons = ['icon-perigee-panic', 'icon-storydev', 'icon-mechanic-panic', 'icon-release-desk'].map(n => loadTex(`/assets/home-arcade/${n}.webp`));
    const pkgs = [...Array(4)].map((_, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshStandardMaterial({ map: icons[i], roughness: 0.4 }));
      const trail = sprite(GLOW, 1.6, 0xffa64d, 0); m.add(trail); g.add(m); return { m, trail };
    });
    return (t) => {
      const cycle = 4; const k = (t % cycle) / cycle;
      pkgs.forEach((o, i) => {
        const local = clamp((k - i * 0.04) / 0.6);
        const e = smooth(local); const target = portals[i];
        o.m.position.set(lerp(0, target.x, e), lerp(1.9, 9, e) + Math.sin(e * Math.PI) * 1.2, lerp(0, -1, e));
        o.m.rotation.set(t * 2 + i, t * 1.5, 0); o.m.scale.setScalar(local >= 1 ? 0.001 : 1);
        o.trail.material.opacity = local > 0 && local < 1 ? 0.8 : 0;
        target.gl.material.opacity = 0.35 + (local >= 1 && k < 0.85 ? 0.6 : 0);
      });
    };
  },

  dev(g) {
    const vt = videoTexture('/studio/bay-01.mp4');
    const a = screen(vt, 7.2, 4.05); a.position.set(-3.2, 3, 0); a.rotation.y = 0.3; g.add(a); g.userData.videos = [vt.userData.video];
    // Glass Half Full: a winged glass of water flapping between the screens
    const b = new THREE.Group(); b.position.set(4.2, 4.8, -0.6); g.add(b);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 1.9, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide }));
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.58, 0.95, 32), new THREE.MeshStandardMaterial({ color: 0x3aa8ff, transparent: true, opacity: 0.75, roughness: 0.1, emissive: 0x0a3a66 }));
    water.position.y = -0.42;
    const eyeM = new THREE.MeshBasicMaterial({ color: 0x0b1020 });
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), eyeM); eL.position.set(-0.22, 0.25, 0.72); const eR = eL.clone(); eR.position.x = 0.22;
    const wingGeo = new THREE.PlaneGeometry(1.5, 0.7); wingGeo.translate(0.75, 0, 0);
    const wingM = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.6 });
    const wL = new THREE.Mesh(wingGeo, wingM); wL.position.set(0.6, 0.3, -0.1); const wR = new THREE.Mesh(wingGeo, wingM); wR.position.set(-0.6, 0.3, -0.1); wR.rotation.y = Math.PI;
    b.add(glass, water, eL, eR, wL, wR);
    const drops = [...Array(6)].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), water.material); d.visible = false; b.add(d); return { d, t: Math.random() * 2 }; });
    const c = screen(loadTex('/skycoat/scaffold.jpg'), 4.4, 2.5); c.position.set(4.2, 1.3, 0.6); c.rotation.y = -0.45; g.add(c);
    // build-in-progress: welding sparks
    const SP = 120; const spp = new Float32Array(SP * 3); const spv = [...Array(SP)].map(() => new THREE.Vector3());
    const spg = new THREE.BufferGeometry(); spg.setAttribute('position', new THREE.BufferAttribute(spp, 3));
    const sparks = new THREE.Points(spg, new THREE.PointsMaterial({ size: 0.18, color: 0xffb35c, map: GLOW, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); g.add(sparks);
    const life = new Float32Array(SP);
    return (t, dt) => {
      [a, c].forEach((s, i) => { s.position.y += Math.sin(t * 0.9 + i * 2) * dt * 0.12; });
      const flap = Math.sin(t * 14) * 0.7; wL.rotation.z = flap; wR.rotation.z = -flap;
      b.position.set(4.2 + Math.sin(t * 0.8) * 1.6, 4.8 + Math.sin(t * 2.2) * 0.5, -0.6 + Math.cos(t * 0.8) * 0.8);
      b.rotation.z = Math.sin(t * 0.8) * -0.25; water.rotation.z = -b.rotation.z * 0.6;
      drops.forEach(o => { o.t += dt; if (o.t > 1.6) { o.t = 0; o.d.position.set((Math.random() - 0.5) * 0.8, 0.9, 0); } o.d.visible = o.t < 1; o.d.position.y -= dt * o.t * 4; });
      for (let i = 0; i < SP; i++) {
        life[i] -= dt;
        if (life[i] <= 0) { life[i] = 0.6 + Math.random() * 0.8; spp.set([-3.2 + 3.6, 1, 0.3], i * 3); spv[i].set((Math.random() - 0.3) * 3, Math.random() * 3, (Math.random() - 0.5) * 2); }
        spv[i].y -= dt * 6; spp[i * 3] += spv[i].x * dt; spp[i * 3 + 1] += spv[i].y * dt; spp[i * 3 + 2] += spv[i].z * dt;
      }
      spg.attributes.position.needsUpdate = true;
    };
  }
};

IDS.forEach((id, i) => {
  const g = new THREE.Group(); const side = i % 2 === 0 ? -1 : 1;
  const z = stationZ(i);
  const portrait = innerWidth < innerHeight;
  g.position.set(pathX(z) + side * (portrait ? 5.5 : 11), pathY(z) - 2.2, z);
  g.rotation.y = -side * 0.55;
  scene.add(g);
  const update = (builders[id] || (() => () => {}))(g);
  stations.push({ id, g, update, side, card: cards[i] });
});

// Portal at the end: through it to the shop below.
const portal = new THREE.Group(); portal.position.set(pathX(END_Z + 40), pathY(END_Z + 40), END_Z + 40);
const pr = new THREE.Mesh(new THREE.TorusGeometry(9, 0.35, 16, 120), new THREE.MeshBasicMaterial({ color: 0xff7a2f, toneMapped: false }));
portal.add(pr, sprite(GLOW, 34, 0xff7a2f, 0.5)); scene.add(portal);

// ---------- quotes (Superman-style streaking titles) ----------
const qLayer = root.querySelector('.fly-quotes');
const quoteEls = [...document.querySelectorAll('#players blockquote')].map(b => ({
  text: b.querySelector('p').textContent.trim(),
  who: b.querySelector('footer').textContent.trim(),
}));
const TRAILS = 6;
const flyQuotes = quoteEls.map((q, i) => {
  const wrap = document.createElement('div'); wrap.className = 'fq'; wrap.style.display = 'none';
  for (let k = TRAILS; k >= 0; k--) {
    const l = document.createElement('div'); l.className = k ? 'fq-l fq-trail' : 'fq-l fq-main';
    l.innerHTML = `<span class="fq-t"></span>${k ? '' : '<span class="fq-w"></span>'}`;
    l.querySelector('.fq-t').textContent = `“${q.text}”`;
    if (!k) l.querySelector('.fq-w').textContent = q.who;
    l.dataset.k = k; wrap.appendChild(l);
  }
  qLayer.appendChild(wrap);
  return { wrap, layers: [...wrap.children], seg: 1 + (i % SEG > 0 ? i % SEG : 0), slot: 0 };
});
// distribute quotes across the travel part of segments 0..SEG-1 (two per segment max)
const perSeg = Math.ceil(flyQuotes.length / SEG);
flyQuotes.forEach((q, i) => { q.seg = Math.floor(i / perSeg); q.slot = i % perSeg; q.count = Math.min(perSeg, flyQuotes.length - q.seg * perSeg); q.side = i % 2 ? 1 : -1; });

function quoteZ(t) {
  // fast approach, slow readable drift, then whoosh past the viewer
  if (t < 0.3) return lerp(-5200, -700, 1 - Math.pow(1 - t / 0.3, 3));
  if (t < 0.78) return lerp(-700, -120, (t - 0.3) / 0.48);
  return lerp(-120, 900, Math.pow((t - 0.78) / 0.22, 2));
}

// ---------- scroll state ----------
let progress = 0, camZ = START_Z, vel = 0, lastScroll = performance.now(), stopped = false, focus = 0;
const cam = new THREE.Vector3(), look = new THREE.Vector3(), lookS = new THREE.Vector3(pathX(START_Z - 40), pathY(START_Z - 40), START_Z - 40);
function sectionRange() { const r = root.getBoundingClientRect(); const top = r.top + scrollY; return { top, span: root.offsetHeight - innerHeight }; }
function readScroll() { const { top, span } = sectionRange(); progress = clamp((scrollY - top) / span); }
function segInfo(p) { const x = p * SEG; const k = Math.min(SEG - 1, Math.floor(x)); return { k, u: x - k }; }
const hold = u => (u < 0.16 ? 0 : u > 0.84 ? 1 : smooth((u - 0.16) / 0.68));
function targetZ(p) { const { k, u } = segInfo(p); return lerp(keyZ(k), keyZ(k + 1), hold(u)); }
addEventListener('scroll', () => { readScroll(); lastScroll = performance.now(); }, { passive: true });

// jump buttons
root.querySelectorAll('[data-fly-to]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault(); const i = IDS.indexOf(b.dataset.flyTo); const { top, span } = sectionRange();
  scrollTo({ top: top + span * ((i + 1) / SEG), behavior: 'smooth' });
}));
// click a diorama to land on it
let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) return;
  let best = -1, bd = 1e9; stations.forEach((s, i) => { const d = Math.abs(stopZ(i) - camZ); if (d < bd) { bd = d; best = i; } });
  if (best >= 0 && bd < 60) { const { top, span } = sectionRange(); scrollTo({ top: top + span * ((best + 1) / SEG), behavior: 'smooth' }); }
});

// labels above dioramas
const labels = stations.map(s => {
  const l = document.createElement('div'); l.className = 'fly-label'; l.textContent = s.card.querySelector('h3').textContent;
  root.querySelector('.fly-labels').appendChild(l); return l;
});

// ---------- loop ----------
const intro = root.querySelector('.fly-intro'); const hint = root.querySelector('.fly-hint'); const dots = [...root.querySelectorAll('[data-fly-to]')];
let running = false, activeCard = -1;
const v3 = new THREE.Vector3();
function frame() {
  if (!running) return;
  requestAnimationFrame(frame);
  const rawDt = Math.min(clock.getDelta(), 0.25); const dt = Math.min(rawDt, 0.05); const t = clock.elapsedTime;
  const tz = targetZ(progress); const prev = camZ;
  camZ = lerp(camZ, tz, 1 - Math.exp(-rawDt * 3.2)); if (Math.abs(tz - camZ) < 0.02) camZ = tz;
  vel = lerp(vel, (camZ - prev) / Math.max(rawDt, 1e-3), 0.3);
  const speed = Math.abs(vel);
  cam.set(pathX(camZ), pathY(camZ) + Math.sin(t * 0.6) * 0.08, camZ);
  camera.position.copy(cam);

  // which station are we near?
  let near = -1, nd = 1e9; stations.forEach((s, i) => { const d = Math.abs(stopZ(i) - camZ); if (d < nd) { nd = d; near = i; } });
  stopped = performance.now() - lastScroll > 280 && Math.abs(tz - camZ) < 1.5;
  const wantFocus = nd < 6 ? (stopped ? 1 : 0.6) : clamp(1 - (nd - 6) / 30) * 0.5;
  focus = lerp(focus, wantFocus, 1 - Math.exp(-dt * 2.5));
  const ahead = v3.set(pathX(camZ - 40), pathY(camZ - 40), camZ - 40);
  const st = stations[near]; const sp = st.g.position.clone().add(new THREE.Vector3(0, 2.5, 0));
  const portraitNow = camera.aspect < 1;
  if (portraitNow) sp.y -= 4.5 * focus;   // frame the diorama above the card
  look.copy(ahead).lerp(sp, focus * (portraitNow ? 0.95 : 0.6));
  lookS.lerp(look, 1 - Math.exp(-dt * 4));
  camera.lookAt(lookS);
  camera.rotateZ(clamp(-vel * 0.004, -0.12, 0.12) + Math.sin(t * 0.4) * 0.01);

  // stations animate (only when close enough to matter)
  stations.forEach((s, i) => {
    const d = Math.abs(s.g.position.z - camZ); s.g.visible = d < 420;
    if (d < 260) s.update(t, dt);
    const vids = s.g.userData.videos || [];
    vids.forEach(v => { if (d < 120) { if (v.paused) { v.preload = 'auto'; v.play().catch(() => {}); } } else if (!v.paused) v.pause(); });
    // label
    const p = s.g.position.clone().add(new THREE.Vector3(0, 8.5, 0)).project(camera);
    const on = p.z < 1 && d < 160 && d > 3;
    labels[i].style.opacity = on ? clamp(1 - Math.abs(d - 60) / 100) * (activeCard === i ? 0 : 1) : 0;
    labels[i].style.transform = `translate(-50%,-50%) translate(${(p.x * 0.5 + 0.5) * innerWidth}px, ${(-p.y * 0.5 + 0.5) * innerHeight}px)`;
  });
  portal.rotation.z = t * 0.3;

  // dust streaks
  const len = 0.05 + Math.min(speed * 0.05, 4);
  for (let i = 0; i < DUST; i++) {
    let z = dustBase[i * 3 + 2]; const rel = z - camZ;
    if (rel > 4) { z -= DUST_DEPTH; dustBase[i * 3 + 2] = z; } else if (rel < -DUST_DEPTH + 4) { z += DUST_DEPTH; dustBase[i * 3 + 2] = z; }
    const x = dustBase[i * 3] + cam.x, y = dustBase[i * 3 + 1] + cam.y;
    dustPos.set([x, y, z, x, y, z + len * Math.sign(vel || -1) * -1], i * 6);
  }
  dustGeo.attributes.position.needsUpdate = true;
  dust.material.opacity = 0.12 + Math.min(speed * 0.015, 0.4);

  // UI: intro, hint, cards, dots
  const { k, u } = segInfo(progress);
  intro.style.opacity = k === 0 ? clamp(1 - u / 0.12) : 0;
  intro.style.pointerEvents = k === 0 && u < 0.08 ? 'auto' : 'none';
  hint.style.opacity = k === 0 && u < 0.05 ? 1 : 0;
  const show = stopped && nd < 6 ? near : -1;
  if (show !== activeCard) {
    if (activeCard >= 0) cards[activeCard].classList.remove('show');
    if (show >= 0) {
      const pp = stations[show].g.position.clone().project(camera);
      cards[show].classList.toggle('left', pp.x > 0); cards[show].classList.add('show');
    }
    activeCard = show;
  }
  dots.forEach((d, i) => d.classList.toggle('on', i === near && nd < 30));
  stage.style.setProperty('--end', clamp((progress - 0.94) / 0.06));

  // quotes
  flyQuotes.forEach(q => {
    const travelA = (q.seg + 0.12) / SEG, travelB = (q.seg + 0.9) / SEG;
    const w = (travelB - travelA) / q.count; const a = travelA + q.slot * w; const b = a + w;
    const qt = (progress - a) / (b - a);
    if (qt <= 0 || qt >= 1) { if (q.wrap.style.display !== 'none') q.wrap.style.display = 'none'; return; }
    q.wrap.style.display = '';
    const z = quoteZ(qt); const dz = Math.abs(quoteZ(Math.min(1, qt + 0.01)) - z);
    const spread = Math.min(220, 10 + dz * 1.4);
    const fade = clamp(qt / 0.06) * clamp((520 - z) / 380);
    const x = q.side * 30 * (1 - qt), y = -40 + qt * 10;
    q.layers.forEach(l => {
      const kk = +l.dataset.k;
      l.style.transform = `translate(-50%,-50%) translate3d(${x}px, ${y}px, ${z - kk * spread}px)`;
      l.style.opacity = kk ? fade * (0.38 * (1 - kk / (TRAILS + 1))) * clamp((spread - 40) / 90) : fade;
    });
  });

  if (composer) composer.render(); else renderer.render(scene, camera);
}

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (composer) { composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); }
}
addEventListener('resize', () => { resize(); readScroll(); });

// start
buildSky(); buildStars();
root.style.setProperty('--segs', SEG); root.classList.add('live');
resize(); readScroll(); camZ = targetZ(progress); lookS.set(pathX(camZ - 40), pathY(camZ - 40), camZ - 40);
new IntersectionObserver(([e]) => {
  const vis = e.isIntersecting;
  if (vis && !running) { running = true; clock.getDelta(); requestAnimationFrame(frame); }
  if (!vis) running = false;
}).observe(root);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { readScroll(); clock.getDelta(); } });
running = true; frame();   // first frame straight away; the observer pauses it off-screen
window.__rbFlight = { stations: IDS, state: () => ({ camZ, progress, activeCard }) };
