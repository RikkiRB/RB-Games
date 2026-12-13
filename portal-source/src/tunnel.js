import * as T from 'three'

const V = T.Vector3,
  tau = 2 * Math.PI
export const distance = 172
const path = new T.CatmullRomCurve3(
  [
    [0, 0, 0],
    [0, 0, -13],
    [0, 0, -27],
    [7, 4, -47],
    [19, 0, -65],
    [11, -6, -84],
    [-7, 3, -105],
    [-12, 6, -121],
    [-2, 1, -142],
    [0, 0, -154],
    [0, 0, -distance],
  ].map((v) => new V(...v)),
)
path.arcLengthDivisions = 800
const smooth = (x, a, b) => T.MathUtils.smoothstep(x, a, b)
export function makeTunnel(scene, camera, ship) {
  const tube = new T.Group()
  scene.add(tube)
  tube.visible = false
  const pilot = new T.Group()
  camera.add(pilot)
  scene.add(camera)
  const ticks = []
  const scout = ship(pilot, ticks, 'tunnel')
  const tunnelPath = new T.Curve()
  tunnelPath.getPoint = (v, out) => path.getPointAt(0.083 + v * 0.834, out)
  const geometry = new T.TubeGeometry(tunnelPath, 200, 4.7, 64, false)
  const noise = new T.DataTexture(
    Uint8Array.from({ length: 256 * 256 }, () => Math.random() * 256),
    256,
    256,
    T.RedFormat,
  )
  noise.wrapS = noise.wrapT = T.RepeatWrapping
  noise.magFilter = T.LinearFilter
  noise.minFilter = T.LinearMipmapLinearFilter
  noise.generateMipmaps = true
  noise.needsUpdate = true
  const tint = new T.Color()
  const wall = new T.ShaderMaterial({
    uniforms: { noiseMap: { value: noise }, tint: { value: tint }, time: { value: 0 }, fade: { value: 1 } },
    side: T.BackSide,
    transparent: true,
    depthWrite: true,
    vertexShader: `varying vec2 v; varying float depth;
   void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);depth=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec2 v; varying float depth;
   uniform sampler2D noiseMap; uniform vec3 tint; uniform float time,fade;
   float n(vec2 p){return texture2D(noiseMap,p/256.).r;}
   void main(){
    float z=v.x*148., a=v.y+v.x*.68+.018*time;
    vec2 k=vec2(z*.27-time*.64, a*12.);
    float f=n(k)*.53+n(k*2.)*.26+n(k*4.)*.14+n(k*8.)*.07;
    float stream=n(vec2(z*.043,a*128.+2.*f));
    float l=pow(n(vec2(z*.15-time,a*512.+4.*f)),9.);
    float fog=smoothstep(0.,56.,depth);
    vec3 cyan=vec3(.03,.61,1.),violet=vec3(.54,.18,1.);
    vec3 hue=mix(violet,cyan,.5+.49*sin(a*12.566+f*3.));
    hue=mix(hue,tint,.62*smoothstep(.53,1.,v.x));
    vec3 col=vec3(.004,.009,.054)+hue*(pow(f,4.)*2.7+.26*stream*stream+.38*l);
    float band=abs(fract(z/12.+.5)-.5);
    float light=exp(-band*54.)+.24*exp(-band*10.);
    col+=mix(hue,vec3(.8,1.,1.),.43)*light*(.34+.5*stream);
    col+=vec3(.23,.48,.86)*fog;
    col+=vec3(.47,.81,1.)*pow(f,12.)*7.;
    gl_FragColor=vec4(col,fade);
   }`,
  })
  const bore = new T.Mesh(geometry, wall)
  bore.renderOrder = -5
  tube.add(bore)
  const gateMaterial = new T.MeshStandardMaterial({
    color: 0x263855,
    metalness: 0.68,
    roughness: 0.27,
    transparent: true,
  })
  const beacon = new T.MeshBasicMaterial({ color: 0xafffff, transparent: true })
  const amber = new T.MeshBasicMaterial({ color: 0xffae59, transparent: true })
  const gates = []
  const rail = new T.TorusGeometry(4.44, 0.22, 10, 96)
  const cable = new T.TorusGeometry(4.21, 0.028, 5, 96)
  const inset = new T.TorusGeometry(4.185, 0.067, 5, 18, 0.84)
  const locator = new T.TorusGeometry(4.18, 0.075, 5, 5, 0.075)
  for (const d of [0, 0.16, 0.39, 0.61, 0.84, 1]) {
    const gate = new T.Group()
    gate.position.copy(tunnelPath.getPoint(d))
    gate.quaternion.setFromUnitVectors(new V(0, 0, -1), path.getTangentAt(0.083 + d * 0.834))
    tube.add(gate)
    const hub = new T.Group()
    gates.push(hub)
    gate.add(hub)
    hub.add(new T.Mesh(rail, gateMaterial), new T.Mesh(cable, beacon))
    for (let i = 0; i < 6; i++) {
      const arc = new T.Mesh(inset, beacon),
        mark = new T.Mesh(locator, amber)
      arc.rotation.z = (i * tau) / 6
      mark.rotation.z = (i * tau) / 6 + 0.93
      hub.add(arc, mark)
    }
  }
  const points = [],
    colours = []
  const center = new V(),
    offset = new V()
  for (let i = 0; i < 4200; i++) {
    const u = 0.072 + Math.random() * 0.86,
      theta = tau * Math.random(),
      r = 1 + 3.68 * Math.sqrt(Math.random())
    offset.set(r * Math.cos(theta), r * Math.sin(theta), 0)
    const light = Math.random() ** 3
    for (const [x, b] of [
      [u, 0.02],
      [u + 0.0002 + 0.014 * light, 1],
    ]) {
      path.getPointAt(x, center).add(offset)
      points.push(...center)
      colours.push(b * light * (i % 5 ? 0.44 : 1), b * light * 0.78, b * light)
    }
  }
  const lines = new T.BufferGeometry()
  lines.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  lines.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  const stars = new T.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  tube.add(new T.LineSegments(lines, stars))
  // The nose is local +X. Centre the off-axis window on the roof in chase view.
  const cockpitRoll = Math.atan2(0.136, 0.521)
  const ahead = new V(),
    nose = new V(),
    lateral = new V(),
    roof = new V()
  const frame = new T.Matrix4(),
    inverse = new T.Quaternion(),
    up = new V(0, 1, 0)
  const bend = new V(),
    tangent = new V()
  return (p, time, colour, dir) => {
    tube.visible = p > 0
    camera.position.set(0, 0, 0)
    camera.rotation.set(0, 0, 0)
    pilot.visible = false
    if (!p) return
    const power = smooth(p, 0, 0.135) * (1 - smooth(p, 0.8, 1))
    const fade = smooth(p, 0, 0.061) * (1 - smooth(p, 0.917, 0.964))
    tint.set(colour)
    wall.uniforms.time.value = time
    stars.opacity = wall.uniforms.fade.value = gateMaterial.opacity = beacon.opacity = amber.opacity = fade
    gates.forEach((g, i) => (g.rotation.z = (time * 0.48 + i) * dir * (i % 2 ? -1 : 1)))
    path.getPointAt(p, camera.position)
    path.getPointAt(Math.min(p + 0.038, 1), ahead)
    if (p < 1) camera.lookAt(ahead)
    camera.rotateZ(dir * power * 0.09 * Math.sin(p * 15))
    pilot.visible = power > 0.01
    pilot.position.set(
      0.56 * Math.cos(p * 13) * Math.min(camera.aspect, 1),
      -1.09 + 0.13 * Math.cos(p * 17),
      -4.45,
    )
    pilot.scale.setScalar(0.52 * power * Math.min(1, camera.aspect * 1.6))
    for (const f of ticks) f(time)
    inverse.copy(camera.quaternion).invert()
    path.getTangentAt(Math.min(1, p + 0.026), tangent)
    path.getTangentAt(Math.min(1, p + 0.082), bend)
    bend.sub(tangent).applyQuaternion(inverse)
    tangent.applyQuaternion(inverse)
    const bank = Math.tanh(2.4 * bend.x - 0.27 * Math.cos(13 * p))
    pilot.position.x += 0.29 * bank
    pilot.position.y += 0.22 * bend.y

    // Measure pitch and yaw from the eye-to-ship ray. The nose stays above
    // the exhaust even when the pilot drifts low or the tunnel dives.
    const yaw = tangent.x + 0.45 * bend.x - 0.115 * Math.sin(13 * p)
    const pitch = tangent.y + 0.23 * bend.y
    nose.copy(pilot.position).normalize()
    nose.x += 0.3 * Math.tanh(3 * yaw)
    nose.y += 0.5 + 0.1 * Math.tanh(4 * pitch)
    nose.normalize()
    lateral.crossVectors(up, nose).normalize()
    roof.crossVectors(nose, lateral)
    frame.makeBasis(nose, lateral, roof)
    scout.quaternion.setFromRotationMatrix(frame)
    scout.rotateX(cockpitRoll + power * (bank * 0.36 + 0.07 * Math.sin(p * 22) * dir))
  }
}
