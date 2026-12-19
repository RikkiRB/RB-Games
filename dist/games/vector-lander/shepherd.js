import * as THREE from 'three';

export function makeShepherd(scene) {
  const root = new THREE.Group();
  const figure = new THREE.Group();
  root.add(figure);
  scene.add(root);
  root.visible = false;
  const coat = new THREE.MeshStandardMaterial({color: 0x127c79, roughness: .8});
  const gold = new THREE.MeshStandardMaterial({color: 0xe4b978, roughness: .65});
  const leather = new THREE.MeshStandardMaterial({color: 0x393239});
  const skin = new THREE.MeshStandardMaterial({color: 0xe0a67f});
  const dress = new THREE.CylinderGeometry(.4, .69, 1.25, 10);
  const ball = new THREE.SphereGeometry(1, 12, 8);

  function detail(geometry, material, x, y, z, parent = figure) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  detail(dress, coat, 0, 1.3, 0);
  detail(new THREE.CylinderGeometry(.64, .68, .15, 10), gold, 0, .76, 0);
  detail(ball, leather, 0, 1.42, .36).scale.set(.42, .49, .21);
  detail(ball, skin, 0, 2.18, -.03).scale.set(.41, .45, .36);
  detail(ball, skin, 0, 2.14, -.36).scale.set(.115, .095, .11);
  detail(new THREE.CylinderGeometry(.52, .6, .10, 18), gold, 0, 2.49, -.04);
  detail(ball, leather, 0, 2.53, -.04).scale.set(.39, .25, .33);
  for (const x of [-.14, .14]) {
    detail(ball, leather, x, 2.24, -.34).scale.set(.055, .065, .035);
  }

  const legs = [];
  const arms = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * .24, .79, 0);
    figure.add(leg);
    detail(new THREE.CylinderGeometry(.14, .13, .61, 8), leather, 0, -.3, 0, leg);
    detail(ball, leather, 0, -.66, -.08, leg).scale.set(.19, .13, .26);
    legs.push(leg);

    const arm = new THREE.Group();
    arm.position.set(side * .44, 1.74, 0);
    arm.rotation.z = side * .24;
    figure.add(arm);
    detail(new THREE.CylinderGeometry(.16, .14, .58, 8), coat, 0, -.28, 0, arm);
    detail(ball, skin, 0, -.61, 0, arm).scale.set(.14, .16, .14);
    arms.push(arm);
  }

  const staff = new THREE.Group();
  staff.position.set(.09, -.62, -.05);
  arms[1].add(staff);
  detail(new THREE.CylinderGeometry(.045, .06, 1.96, 8), gold, 0, .21, 0, staff);
  detail(new THREE.TorusGeometry(.19, .045, 8, 16, Math.PI * 1.35), gold, 0, 1.19, -.19, staff).rotation.y = Math.PI / 2;

  function animate(time, walking, calling) {
    const gait = walking ? Math.sin(time * 14) : 0;
    figure.position.y = walking ? Math.abs(gait) * .09 : 0;
    legs[0].rotation.x = gait * .43;
    legs[1].rotation.x = -gait * .43;
    arms[0].rotation.x = calling ? 1.18 : -gait * .3;
    arms[1].rotation.x = gait * .16;
  }

  return {root, animate};
}

export function createFlockAudio() {
  let context;
  let output;
  let muted = false;

  function unlock() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      output = context.createGain();
      output.gain.value = muted ? 0 : .58;
      output.connect(context.destination);
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
  }

  function setMuted(value) {
    muted = value;
    if (context) output.gain.setTargetAtTime(value ? 0 : .58, context.currentTime, .025);
  }

  function tone({from, to = from, duration, volume, delay = 0, voice = false}) {
    if (!context || context.state !== 'running' || muted) return;
    const start = context.currentTime + delay;
    const gain = context.createGain();
    const oscillator = context.createOscillator();
    oscillator.type = voice ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
    gain.gain.setValueAtTime(.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + .045);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    oscillator.connect(gain).connect(output);
    if (voice) {
      const vibrato = context.createOscillator();
      vibrato.frequency.value = 11;
      const depth = context.createGain();
      depth.gain.value = 27;
      vibrato.connect(depth).connect(oscillator.frequency);
      vibrato.start(start);
      vibrato.stop(start + duration);
    }
    oscillator.start(start);
    oscillator.stop(start + duration + .01);
  }

  function bleat(index, excited = false) {
    const pitch = 340 + (index % 5) * 23 + (excited ? 35 : 0);
    tone({from: pitch, to: pitch * .68, duration: .23, volume: .12, voice: true});
    tone({from: pitch * 2, to: pitch * 1.4, duration: .16, volume: .025, delay: .03, voice: true});
    if (excited) tone({from: pitch * .94, to: pitch * .65, duration: .26, volume: .09, delay: .20, voice: true});
  }

  function whistle() {
    tone({from: 950, to: 1400, duration: .23, volume: .15});
    tone({from: 1510, to: 1100, duration: .34, volume: .12, delay: .18});
  }

  function arrival() {
    [523, 659, 784, 1046].forEach((note, index) =>
      tone({from: note, duration: .64, volume: .09, delay: index * .13}));
  }

  return {unlock, setMuted, bleat, whistle, arrival};
}
