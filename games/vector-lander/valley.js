import * as THREE from 'three';

export const stations = {
  relay: {x: 23, z: -23},
  console: {x: 23, z: -26},
  gate: {x: 58, z: -10, halfWidth: 8},
  haven: {x: 86, z: -10}
};

const {relay, gate} = stations;
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;

export function valleyHeight(x, z, base) {
  const blend = (1 - smooth(Math.abs(x - 43), 77, 118)) *
    (1 - smooth(Math.abs(z + 6), 51, 78));
  const floor = 3.5 + .65 * Math.sin(x * .05) * Math.sin(z * .09);
  const ridges = 27 * Math.exp(-(((z + 47 + Math.sin(x * .055) * 5) / 12) ** 2)) +
    22 * Math.exp(-(((z - 32 + Math.cos(x * .07) * 6) / 10) ** 2));
  const stationPlain = 1 - smooth(Math.hypot(x - relay.x, z - relay.z), 12, 19);
  const padPlain = 1 - smooth(Math.hypot(x,z), 16, 22);
  return lerp(lerp(base, lerp(floor + ridges, 3.8, stationPlain), blend), 3.48, padPlain);
}

export function terrainVisible(start, target, sample) {
  const dx = target.x - start.x;
  const dz = target.z - start.z;
  const steps = Math.max(2, Math.ceil(Math.hypot(dx, dz) / 3));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (sample(start.x + dx * t, start.z + dz * t) > lerp(start.y + 2.3, target.y, t)) return false;
  }
  return true;
}

export function crosswind(position, time, target) {
  const gust = Math.sin(time * .92 + position.z * .037) + .5 * Math.sin(time * 2.4 + position.x * .075);
  const valley = Math.exp(-(((position.z + 9) / 40) ** 2));
  target.set(3.6 + 2.5 * valley + 2.1 * gust, .48 * gust, -1.8 + .55 * gust);
  return target;
}

export function createRelay(scene, height) {
  const group = new THREE.Group();
  scene.add(group);
  const wall = new THREE.MeshStandardMaterial({color: 0x425864, roughness: .72, metalness: .32});
  const trim = new THREE.MeshStandardMaterial({color: 0x9faeab, roughness: .76, metalness: .16});
  const warm = new THREE.MeshStandardMaterial({color: 0xd9945e, roughness: .68});
  const dark = new THREE.MeshStandardMaterial({color: 0x1d3140, roughness: .65});
  const signal = new THREE.MeshBasicMaterial({color: 0xf69969});
  const solar = new THREE.MeshStandardMaterial({color: 0x2f5773, roughness: .35, metalness: .3});
  const roof = new THREE.Group();
  group.add(roof);
  const boxes = [];
  const emitters = [];
  let powered = false;
  let openAmount = 0;

  function piece(material, x, y, z, width, tall, depth, parent = group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, tall, depth), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function solid(material, x, floor, z, width, tall, depth) {
    const mesh = piece(material, x, floor + tall / 2, z, width, tall, depth);
    boxes.push({x, z, width, depth, floor, top: floor + tall});
    return mesh;
  }

  const x = relay.x, z = relay.z, y = height(x, z);
  piece(trim, x, y - .14, z, 18, .35, 18);
  solid(wall, x - 8.5, y, z, 1, 6, 17);
  solid(wall, x + 8.5, y, z, 1, 6, 17);
  solid(wall, x, y, z - 8, 16, 6, 1);
  for (const side of [-1, 1]) {
    solid(wall, x + side * 5.5, y, z + 8, 5, 6, 1);
    piece(warm, x + side * 3, y + 2.3, z + 8.55, .22, 4.4, .12);
    piece(signal, x + side * 2.6, y + .07, z + 9.5, .2, .10, 2.6);
  }
  piece(warm, x, y + 5.55, z + 8.1, 6.1, .85, 1.2, roof);
  piece(trim, x, y + 6.25, z, 19, .65, 18.6, roof);
  piece(warm, x, y + 6.64, z + 2, 18.8, .12, .7, roof);
  const panels = new THREE.Group();
  panels.position.set(x + 4.1, y + 7.35, z - 1.6);
  panels.rotation.x = -.23;
  roof.add(panels);
  for (let row = -1; row <= 1; row++) {
    piece(trim, 0, 0, row * 1.65, 6.5, .16, 1.58, panels);
    for (let col = -2; col <= 2; col++) {
      piece(solar, col * 1.24, .11, row * 1.65, 1.15, .12, 1.4, panels);
    }
  }

  piece(wall, x - 5.5, y + 8.8, z - 4.5, .32, 5.1, .32, roof);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 8, 0, Math.PI * 2, 0, .75), trim);
  dish.scale.y = .48;
  dish.rotation.z = -.56;
  dish.position.set(x - 5.5, y + 11, z - 4.5);
  roof.add(dish);
  piece(signal, x - 5.5, y + 11.7, z - 4.5, .35, .35, .35, roof);

  solid(dark, x, y, z - 4.9, 4.3, 1.7, 1.5);
  piece(signal, x, y + 1.46, z - 4.08, 2.6, .48, .05);
  for (const side of [-1, 1]) {
    piece(dark, x + side * 6.7, y + 1, z - 4.7, 1.7, 2, 3.2);
    piece(warm, x + side * 6.7, y + 1.64, z - 2.99, 1.3, .17, .12);
  }
  for (let i = 0; i < 5; i++) piece(signal, x, y + .07, z + 5 - i * 1.75, .3, .08, .65);

  const gateY = height(gate.x, gate.z);
  const gateFrame = new THREE.Group();
  gateFrame.position.set(gate.x, gateY, gate.z);
  group.add(gateFrame);
  for (const side of [-1, 1]) {
    solid(wall, gate.x, gateY, gate.z + side * 9.2, 3, 10.5, 2.5);
    piece(signal, -.02, 7.6, side * 9.2, 3.2, 1, 2.6, gateFrame);
    for (let i = 0; i < 5; i++) {
      const barrierZ = gate.z + side * (12.3 + i * 6.5);
      const mid = height(gate.x, barrierZ);
      const edgeA = height(gate.x, barrierZ-3.4);
      const edgeB = height(gate.x, barrierZ+3.4);
      const foundation = Math.min(mid,edgeA,edgeB)-2.5;
      const top = Math.max(mid,edgeA,edgeB)+3.5;
      solid(wall, gate.x, foundation, barrierZ, 2, top-foundation, 6.55);
      piece(trim, gate.x, top+.2, barrierZ, 2.3, .6, 6.35);
    }
  }
  solid(wall, gate.x, gateY + 9.15, gate.z, 3.4, 1.6, 21);
  piece(warm, 0, 10.65, 0, 3.6, .28, 21.2, gateFrame);
  const gateLeaf = piece(dark, 0, 4.5, 0, 1.15, 8.8, 16.4, gateFrame);
  const slats = [];
  for (let i = -3; i <= 3; i++) slats.push(piece(trim, -.6, 4.5, i * 2.2, .10, 8.55, .13, gateFrame));

  for (let i = 0; i < 13; i++) {
    const pathX = 36 + i * 3.9;
    for (const side of [-1, 1]) {
      const pathZ = gate.z + side * 5.5;
      const ground = height(pathX, pathZ);
      piece(dark, pathX, ground + .38, pathZ, .42, .85, .42);
      emitters.push(piece(signal, pathX, ground + .86, pathZ, .62, .22, .62));
    }
  }

  function indoors(p) {
    return Math.abs(p.x - x) < 8.45 && Math.abs(p.z - z) < 8.5;
  }

  function blocks(from, x, z, radius = .54) {
    const inBox = boxes.some(b => Math.abs(x - b.x) < b.width / 2 + radius &&
      Math.abs(z - b.z) < b.depth / 2 + radius && from.y < b.top - .3 && from.y + 2.8 > b.floor);
    const closedPanel = openAmount < .95 && Math.abs(x - gate.x) < .75 + radius &&
      Math.abs(z - gate.z) < gate.halfWidth + radius;
    return inBox || (closedPanel && from.y < gateY + 8.9);
  }

  function flightFloor(x, z, footY) {
    let top = -Infinity;
    for (const b of boxes) {
      if (Math.abs(x - b.x) < b.width / 2 + .8 && Math.abs(z - b.z) < b.depth / 2 + .8 &&
        footY > b.floor - 1 && (b.top < gateY + 9.2 || footY > b.floor - .3)) top = Math.max(top, b.top);
    }
    if (Math.abs(x - relay.x) < 9.5 && Math.abs(z - relay.z) < 9.3) top = Math.max(top, y + 6.58);
    if (openAmount < .95 && Math.abs(x - gate.x) < 1.6 && Math.abs(z - gate.z) < gate.halfWidth) {
      top = Math.max(top, gateY + 8.85);
    }
    return top;
  }

  function update(dt, playerInside) {
    roof.visible = !playerInside;
    signal.color.setHex(powered ? 0x9affe1 : 0xf69969);
    openAmount = Math.min(1, Math.max(0, openAmount + (powered ? 1 : -3) * dt));
    gateLeaf.position.y = 4.5 + smooth(openAmount, 0, 1) * 9.2;
    gateLeaf.visible = openAmount < 1;
    for (const slat of slats) {
      slat.position.y = gateLeaf.position.y;
      slat.visible = gateLeaf.visible;
    }
    for (const light of emitters) light.visible = powered;
  }

  return {
    indoors, blocks, flightFloor, update, interiorFloor: y + .045,
    hasPower: () => powered,
    isOpen: () => openAmount > .95,
    restore: () => {powered = true},
    reset: () => {powered = false;openAmount = 0;update(0, false)}
  };
}

export function createWindEffects(scene, ground) {
  const gusts = new THREE.BufferGeometry();
  const count = 100;
  const positions = new Float32Array(count * 6);
  gusts.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  const material = new THREE.LineBasicMaterial({color: 0xf9e3c0, transparent: true, opacity: .33, depthWrite: false});
  const lines = new THREE.LineSegments(gusts, material);
  lines.frustumCulled = false;
  scene.add(lines);
  const socks = [];
  for (const [x,z] of [[9,6], [31,-12], [49,-15], [75,-4]]) {
    const group = new THREE.Group();
    group.position.set(x, ground(x,z), z);
    scene.add(group);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.11,.15,5.8,8), new THREE.MeshStandardMaterial({color:0x98aaa9}));
    pole.position.y = 2.9;
    group.add(pole);
    const swivel = new THREE.Group();
    swivel.position.y = 5.6;
    group.add(swivel);
    const cloth = [];
    for (let i = 0; i < 4; i++) {
      const segment = new THREE.Mesh(new THREE.CylinderGeometry(.39-i*.065,.44-i*.065,.67,12,1,true),
        new THREE.MeshStandardMaterial({color: i % 2 ? 0xffe4b9 : 0xce6f52, side: THREE.DoubleSide}));
      segment.rotation.z = -Math.PI / 2;
      swivel.add(segment);
      cloth.push(segment);
    }
    socks.push({swivel, cloth});
  }

  function update(time, wind, origin, indoors) {
    lines.visible = !indoors;
    const flow = Math.atan2(wind.z, wind.x);
    for (const {swivel, cloth} of socks) {
      swivel.rotation.y = -flow;
      cloth.forEach((mesh, i) => {
        mesh.position.set(.45+i*.64, Math.sin(time*6-i*.9)*.12 - i*.035, 0);
        mesh.rotation.z = -Math.PI / 2 + Math.sin(time*6-i*.9)*.19;
      });
    }
    if (indoors) return;
    const spread = 124;
    for (let i = 0; i < count; i++) {
      const sampleX = ((i * 19.731 + time * 9.5) % spread) - spread / 2 + origin.x;
      const sampleZ = (((i * 41.389 - time * 3.5) % spread + spread) % spread) - spread / 2 + origin.z;
      const lift = i % 3 ? 1 + (i % 13) * .47 : 9 + (i % 12) * 2;
      const sampleY = ground(sampleX, sampleZ) + lift;
      const localFade = Math.sin((sampleX - origin.x + spread / 2) / spread * Math.PI);
      const length = (1.6 + wind.length() * .33) * localFade;
      positions.set([sampleX, sampleY, sampleZ, sampleX + Math.cos(flow)*length, sampleY + .12, sampleZ + Math.sin(flow)*length], i * 6);
    }
    gusts.attributes.position.needsUpdate = true;
  }

  return {update};
}
