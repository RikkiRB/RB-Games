import * as THREE from 'three';

const up = new THREE.Vector3();
const gravity = 12;

export function advanceFlight(ship, velocity, inputs, wind, dt) {
  const {mode, thrust, feather, steerX, steerZ, turn, heading} = inputs;
  let x = velocity.x;
  let y = velocity.y;
  let z = velocity.z;
  if (mode === 'hover') {
    up.set(0, 1, 0).applyQuaternion(ship.quaternion);
    const lift = thrust ? 18.5 : feather ? 9.8 : 0;
    x += up.x * lift * dt;
    y += (up.y * lift - gravity) * dt;
    z += up.z * lift * dt;
  } else {
    const forwardX = -Math.sin(heading);
    const forwardZ = -Math.cos(heading);
    const airspeed = Math.max(0, (x - wind.x) * forwardX + (z - wind.z) * forwardZ);
    const power = thrust ? 34 : 0;
    const lift = Math.min(12.2, airspeed * airspeed * .013);
    x += (forwardX * power + Math.cos(heading) * steerX * 12) * dt;
    z += (forwardZ * power - Math.sin(heading) * steerX * 12) * dt;
    y += (lift - gravity + (thrust ? 4.2 : 0) - steerZ * Math.min(11, airspeed * .33)) * dt;
  }

  const drag = mode === 'hover' ? .08 : .025;
  const airMix = 1 - Math.exp(-drag * dt);
  velocity.set(
    THREE.MathUtils.lerp(x, wind.x, airMix),
    THREE.MathUtils.lerp(y, wind.y, airMix * .28),
    THREE.MathUtils.lerp(z, wind.z, airMix)
  );
  const horizontal = Math.hypot(velocity.x, velocity.z);
  if (horizontal > 85) {
    velocity.x *= 85 / horizontal;
    velocity.z *= 110 / horizontal;
  }
  // The aircraft has mass and limited climb performance, while descent remains dangerous.
  velocity.y = THREE.MathUtils.clamp(velocity.y, -26, 14);
  ship.position.addScaledVector(velocity, dt);
}

export function createGroundShadow(scene, sampleGround) {
  const geometry = new THREE.CircleGeometry(1, 32);
  const source = geometry.attributes.position.array.slice();
  const positions = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    side: THREE.DoubleSide,
    uniforms: {strength: {value: .5}},
    vertexShader: 'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec2 p; uniform float strength; void main(){float edge=length(p-.5)*2.0;gl_FragColor=vec4(.042,.062,.075,(1.0-smoothstep(.32,1.0,edge))*strength);}'
  });
  const shadow = new THREE.Mesh(geometry, material);
  shadow.frustumCulled = false;
  shadow.renderOrder = 1;
  scene.add(shadow);

  function update(position, heading, visible) {
    shadow.visible = visible;
    if (!visible) return;
    const altitude = Math.max(0, position.y - sampleGround(position.x, position.z));
    const size = 1 + Math.min(altitude, 90) * .013;
    const sine = Math.sin(heading);
    const cosine = Math.cos(heading);
    material.uniforms.strength.value = THREE.MathUtils.lerp(.68, .21, Math.min(1, altitude / 85));
    for (let i = 0; i < uv.count; i++) {
      const dx = source[i * 3] * 4.8 * size;
      const dz = source[i * 3 + 1] * 6.15 * size;
      const x = position.x + cosine * dx + sine * dz;
      const z = position.z - sine * dx + cosine * dz;
      positions.setXYZ(i, x, sampleGround(x, z) + .16, z);
    }
    positions.needsUpdate = true;
  }

  return {update};
}
