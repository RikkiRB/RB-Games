import { asset } from './assets.js'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { storyboard } from './story-space.js'
import { features, period } from './story.js'
import { atmosphere, dress } from './worlds.js'
import { orbitEffects } from './orbit-effects.js'
import { catalog, games } from './catalog.js'

const V = T.Vector3,
  PI = Math.PI,
  TAU = 2 * PI
const art = 'assets/art/'
const model =
  'games/mechanic-panic/143f19ca03b43a380eb194e08cae29db4ec0aca8f761e1cc25b4657128166948-RobotExpressive2.glb'
import { makeTunnel, distance } from './tunnel.js'
const gltf = new GLTFLoader(),
  tex = new T.TextureLoader()
const texture = (url) => {
  const m = tex.load(asset(url))
  m.colorSpace = T.SRGBColorSpace
  return m
}
const basic = (color, opts = {}) => new T.MeshBasicMaterial({ color, ...opts })
function mesh(g, geometry, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, mat)
  g.add(m)
  m.position.set(x, y, z)
  return m
}
function group(g) {
  const a = new T.Group()
  g.add(a)
  return a
}
function ball(g, r, m, x, y, z) {
  return mesh(g, new T.SphereGeometry(r, 64, 48), m, x, y, z)
}
function ring(g, r, w, m) {
  return mesh(g, new T.TorusGeometry(r, w, 8, 144), m)
}
function gradient() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  ;['#fff', '#ffffffbb', '#ffffff44', '#ffffff11', '#fff0'].forEach((col, i) =>
    g.addColorStop([0, 0.09, 0.24, 0.55, 1][i], col),
  )
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
}
const lightMap = gradient()
function flare(g, x, y, z, w, h, color) {
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: lightMap,
      color,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  g.add(s)
  s.position.set(x, y, z)
  s.scale.set(w, h, 1)
  return s
}
const shaderVertex =
  'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
function ship(g, tick, pose = 'hero') {
  const p = group(g)
  // Rebuild the orange ship from the game's side-on sprite as a revolved hull.
  const metal = (color, metalness = 0.47, roughness = 0.29) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const orange = metal(0xff6a00, 0.21, 0.23),
    gold = metal(0xffb512, 0.27, 0.25),
    rubber = metal(0x101524, 0.49),
    alloy = metal(0x909db5, 0.78, 0.28)
  const ice = basic(0x6dfaff)
  function profile(points, material) {
    const curve = new T.SplineCurve(points.map(([x, r]) => new T.Vector2(r, x)))
    const hull = mesh(p, new T.LatheGeometry(curve.getPoints(50), 80), material)
    hull.rotation.z = -PI / 2
  }
  profile(
    [
      [-0.72, 0.16],
      [-0.65, 0.3],
      [-0.45, 0.46],
      [-0.2, 0.56],
      [0.06, 0.573],
      [0.32, 0.52],
      [0.56, 0.401],
      [0.72, 0.226],
      [0.79, 0],
    ],
    orange,
  )
  profile(
    [
      [0.52, 0.411],
      [0.612, 0.36],
      [0.735, 0.23],
      [0.81, 0.085],
      [0.818, 0],
    ],
    gold,
  )
  function collar(x, r, width, material) {
    const m = ring(p, r, width, material)
    m.rotation.y = PI / 2
    m.position.x = x
    return m
  }
  collar(0.539, 0.418, 0.012, rubber)
  collar(-0.571, 0.374, 0.013, rubber)
  collar(-0.55, 0.392, 0.009, gold)
  collar(-0.33, 0.513, 0.005, alloy)
  profile(
    [
      [-0.97, 0],
      [-0.97, 0.196],
      [-0.94, 0.214],
      [-0.84, 0.186],
      [-0.76, 0.214],
      [-0.67, 0.228],
      [-0.62, 0.175],
    ],
    rubber,
  )
  collar(-0.74, 0.23, 0.036, orange)
  collar(-0.8, 0.22, 0.02, alloy)
  collar(-0.92, 0.214, 0.027, alloy)
  collar(-0.962, 0.205, 0.015, ice)
  profile(
    [
      [-1.035, 0],
      [-1.026, 0.108],
      [-0.97, 0.184],
      [-0.94, 0.174],
    ],
    ice,
  )
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU
    mesh(
      p,
      new T.BoxGeometry(0.09, 0.022, 0.027),
      alloy,
      -0.863,
      0.201 * Math.cos(a),
      0.201 * Math.sin(a),
    ).rotation.x = a
    ball(p, 0.015, alloy, -0.52, 0.416 * Math.sin(a), 0.416 * Math.cos(a))
  }
  const blade = new T.Shape()
  blade.moveTo(-0.53, 0.2)
  blade.bezierCurveTo(-0.64, 0.52, -0.76, 0.678, -0.68, 0.7)
  blade.bezierCurveTo(-0.51, 0.7, -0.245, 0.581, -0.17, 0.392)
  blade.lineTo(-0.53, 0.2)
  const finGeo = new T.ExtrudeGeometry(blade, {
    depth: 0.045,
    bevelThickness: 0.045,
    bevelSize: 0.038,
    bevelSegments: 5,
    curveSegments: 26,
  })
  for (const a of [0, PI, PI / 2, -PI / 2]) {
    const pivot = group(p)
    pivot.rotation.x = a
    mesh(pivot, finGeo, orange, 0, 0, -0.0225)
    const trim = mesh(pivot, finGeo, gold, -0.034, 0.055, -0.0225)
    trim.scale.set(0.9, 0.91, 1.1)
  }
  const face = group(p)
  const windowGroup = group(face)
  windowGroup.position.set(0.085, 0.136, 0.521)
  windowGroup.rotation.set(-0.25, 0.1, 0)
  const base = ball(windowGroup, 0.351, rubber)
  base.scale.z = 0.29
  ring(windowGroup, 0.321, 0.023, alloy).position.z = 0.055
  ring(windowGroup, 0.293, 0.008, ice).position.z = 0.078
  const glass = ball(
    windowGroup,
    0.295,
    new T.ShaderMaterial({
      vertexShader: `varying vec3 n; varying vec3 v;void main(){vec4 pos=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `varying vec3 n;varying vec3 v;void main(){
    vec3 norm=normalize(n),r=reflect(-normalize(v),norm);
    float ed=1.-abs(dot(normalize(v),norm));
    vec3 col=mix(vec3(.02,.2,.53),vec3(.02,.78,.98),smoothstep(-.7,.8,r.y));
    col+=.34*pow(ed,.7)+.8*pow(max(0.,dot(r,normalize(vec3(-.25,.9,.42)))),12.);
    col+=vec3(.3,.55,1.)*pow(max(0.,dot(r,normalize(vec3(.25,-1.,-.12)))),8.);
    gl_FragColor=vec4(col,1.);}`,
    }),
  )
  glass.scale.z = 0.55
  glass.position.z = 0.06
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12
    ball(windowGroup, 0.01, rubber, 0.32 * Math.cos(a), 0.32 * Math.sin(a), 0.075)
  }
  const hatch = group(face)
  hatch.position.set(-0.28, -0.123, 0.526)
  ball(hatch, 0.06, rubber)
  ball(hatch, 0.046, gold, 0, 0, 0.03)
  const smile = new T.CatmullRomCurve3([
    new V(0.077, -0.232, 0.526),
    new V(0.18, -0.265, 0.488),
    new V(0.3, -0.252, 0.467),
    new V(0.38, -0.206, 0.452),
  ])
  mesh(face, new T.TubeGeometry(smile, 28, 0.011, 8), rubber)
  if (pose === 'orbit') {
    // See the same upright face on the return leg, without rolling the hull over.
    const farSide = face.clone()
    farSide.scale.z = -1
    p.add(farSide)
  }
  const f = flare(p, -1.065, 0, 0, 2.4, 2.4, 0x21cfff)
  flare(p, -1.14, 0, 0.08, 1.1, 0.93, 0x88ffff)
  flare(p, -1.05, 0, 0, 1.5, 0.19, 0xffffff)
  const trail = new T.PlaneGeometry(5, 1.2, 64, 1)
  const pos = trail.attributes.position
  for (let j = 0; j < pos.count; j++) {
    let x = pos.getX(j) - 3.45,
      u = (x + 0.95) * 0.2
    pos.setXYZ(j, x, pos.getY(j) * (0.93 - u) - 1.4 * u * u, -0.55 * u * u)
  }
  const fire = mesh(
    p,
    trail,
    new T.ShaderMaterial({
      vertexShader: shaderVertex,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      uniforms: { time: { value: 0 } },
      fragmentShader: `varying vec2 vUv; uniform float time;
 void main(){float v=abs(vUv.y-.5)*2.,u=vUv.x;
 float a=pow(u,1.3); float flame=exp(-v*7.)*(.92+.08*sin(48.*u+time*16.));
 vec3 c=vec3(.02,.23,1.)*exp(-v*3.)+vec3(.02,1.,1.)*flame+vec3(1.)*pow(flame,3.)*1.6;
 gl_FragColor=vec4(c,a);}`,
    }),
  )
  tick.push((t) => {
    fire.material.uniforms.time.value = t
    f.material.opacity = 0.88 + 0.1 * Math.sin(t * 23)
    if (pose !== 'hero') return
    p.rotation.set(
      0.035 + 0.085 * Math.sin(t * 0.8),
      0.37 + 0.08 * Math.sin(t * 0.53),
      0.31 + 0.045 * Math.cos(t * 0.9),
      'ZYX',
    )
  })
  return p
}
function world(g, tick, small = false) {
  const earth = ball(
    g,
    1.54,
    new T.MeshPhongMaterial({
      map: texture('vr/textures/nasa-blue-marble.png'),
      specular: 0x273762,
      shininess: 12,
    }),
  )
  const atmosphere = new T.ShaderMaterial({
    transparent: true,
    side: T.BackSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying float edge;void main(){vec4 p=modelViewMatrix*vec4(position,1.);
 edge=1.-abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying float edge;void main(){gl_FragColor=vec4(.05,.46,1.,pow(1.-edge,2.)*9.);}`,
  })
  ball(g, 1.66, atmosphere)
  flare(g, 0, 0, -1.7, 8, 8, 0x156fff)
  const band = group(g)
  band.rotation.set(1.17, 0, small ? -0.48 : 0.4, 'ZXY')
  ring(band, 2.4, 0.013, basic(small ? 0xff7c28 : 0x63eeff))
  ring(band, 2.46, 0.004, basic(0xffdead))
  const craft = ship(band, tick, 'orbit')
  craft.scale.setScalar(0.45)
  const inverse = new T.Quaternion(),
    frame = new T.Matrix4()
  const up = new V(),
    eye = new V(),
    nose = new V(),
    side = new V()
  tick.push((t, dt, camera) => {
    earth.rotation.y = (small ? -1.85 : -3.1) + t * 0.045
    band.rotation.y = 0.19 * Math.sin(t * 0.27)
    const angle = t * 0.4 + 1.18
    craft.position.set(2.4 * Math.sin(angle), -2.4 * Math.cos(angle), 0)

    // Steer along the ring in its local frame. Project screen up at the
    // craft's position so the inclined orbit never turns into a barrel roll.
    band.getWorldQuaternion(inverse).invert()
    craft.getWorldPosition(eye).sub(camera.position).applyQuaternion(inverse).normalize()
    up.set(0, 1, 0).applyQuaternion(camera.quaternion).applyQuaternion(inverse)
    up.projectOnPlane(eye).normalize()
    nose.set(Math.cos(angle), Math.sin(angle), 0)
    const pitch = nose.dot(up)
    nose
      .addScaledVector(up, -pitch)
      .normalize()
      .addScaledVector(up, 0.38 * Math.tanh(2 * pitch))
      .normalize()
    side.crossVectors(nose, up).normalize()
    up.crossVectors(side, nose)
    craft.quaternion.setFromRotationMatrix(frame.makeBasis(nose, up, side))
    craft.rotateX(0.12 * Math.sin(angle))
  })
  orbitEffects({ id: small ? 'burn' : 'vr', g, tick, band, craft, group, mesh, basic, flare, ball, ring })
}
function spectacles(g, tick) {
  const black = new T.MeshStandardMaterial({ color: 0x172037, metalness: 0.65, roughness: 0.21 })
  const green = basic(0x64ffee)
  const glass = new T.ShaderMaterial({
    transparent: true,
    vertexShader:
      'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 n;void main(){vec3 v=normalize(n);float a=abs(v.z);vec3 c=mix(vec3(.03,1.,.8),vec3(.01,.05,.17),pow(a,2.)); c+=.35*exp(-abs(v.y+v.x*.26-.08)*45.);gl_FragColor=vec4(c,.86);}`,
  })
  for (const s of [-1, 1]) {
    const rim = group(g)
    rim.position.x = 1.36 * s
    rim.rotation.y = s * 0.15
    rim.scale.y = 0.74
    ring(rim, 1.19, 0.115, black)
    ring(rim, 1.09, 0.028, green)
    ball(rim, 1.1, glass).scale.z = 0.22
    mesh(rim, new RoundedBoxGeometry(0.33, 0.51, 3.88, 4, 0.12), black, 1.15 * s, 0.42, -1.81)
    mesh(rim, new RoundedBoxGeometry(0.07, 0.08, 2.9, 3, 0.03), green, 1.313 * s, 0.42, -1.48)
    ball(rim, 0.078, green, s * 1.193, 0.42, 0.13)
    flare(rim, s * 1.193, 0.42, 0.2, 1.3, 1.3, 0x26ffcf)
  }
  mesh(g, new RoundedBoxGeometry(0.72, 0.19, 0.3, 4, 0.08), black, 0, 0.29, 0)
  flare(g, 0, 0, -1.8, 9, 8, 0x10eecc)
  tick.push((t) => {
    g.rotation.y += -0.55 + 0.28 * Math.sin(t * 0.56)
    g.rotation.x += 0.38 + 0.12 * Math.cos(t * 0.65)
    g.rotation.z = -0.16
  })
}

function screen(parent, tick, item) {
  const g = group(parent)
  const prop = group(parent)

  let opened = 0
  tick.push((t, dt) => {
    const goal = item.id === 'desk' || parent.userData.open ? 1 : 0
    opened += (goal - opened) * (dt ? 1 - Math.exp(-7 * dt) : 1)
    g.visible = opened > 0.01
    prop.visible = opened < 0.99
    g.scale.setScalar(Math.max(0.001, opened * (item.id === 'desk' ? 0.82 : 0.87)))
    prop.scale.setScalar(Math.max(0.001, 1 - opened))
    prop.rotation.set(0, 0, 0)
    prop.rotation.y = parent.rotation.y
    prop.rotation.x = parent.rotation.x
  })

  if (item.id === 'focus') spectacles(prop, tick)
  if (item.id === 'desk') {
    const base = group(g)
    base.position.set(0, -1.9, 0)
    const steel = new T.MeshStandardMaterial({ color: 0x687889, metalness: 0.54, roughness: 0.42 })
    const dark = new T.MeshStandardMaterial({ color: 0x111421, roughness: 0.4 })
    mesh(base, new RoundedBoxGeometry(6.23, 0.16, 3.74, 4, 0.07), steel, 0, 0, 1.83)
    mesh(base, new RoundedBoxGeometry(2.3, 0.014, 1.02, 3, 0.03), dark, 0, 0.082, 3)
    mesh(base, new RoundedBoxGeometry(2.26, 0.014, 0.99, 3, 0.03), steel, 0, 0.091, 3)
    const keycaps = new T.InstancedMesh(new RoundedBoxGeometry(0.35, 0.07, 0.29, 2, 0.035), dark, 70)
    for (let i = 0; i < 70; i++)
      keycaps.setMatrixAt(
        i,
        new T.Matrix4().makeTranslation(((i % 14) - 6.5) * 0.406, 0.113, 0.52 + Math.floor(i / 14) * 0.37),
      )
    base.add(keycaps)
    mesh(base, new T.BoxGeometry(1, 0.025, 0.02), basic(item.colour), 0, 0, 3.706)
    tick.push((t) => {
      g.rotation.x = 0.16 + 0.045 * Math.cos(t * 0.7)
      g.position.y = 0.32
      base.rotation.x = 0.12 + 0.1 * Math.sin(t * 0.8)
    })
  }

  const texMap = texture(art + item.art)
  const ratio = item.id === 'desk' ? 1.6 : item.id === 'focus' ? 16 / 9 : 1280 / 760,
    w = 6,
    h = w / ratio
  mesh(
    g,
    new RoundedBoxGeometry(w + 0.22, h + 0.22, 0.15, 4, 0.09),
    new T.MeshPhongMaterial({ color: 0x1b253a, specular: 0xaccdff, shininess: 10 }),
  )
  const display = mesh(g, new T.PlaneGeometry(w, h), basic('white', { map: texMap }), 0, 0, 0.082)
  const orbit = group(g)
  orbit.position.y = item.id === 'desk' ? -3.31 : -h * 0.63
  orbit.rotation.x = Math.PI / 2 - 0.16
  const rim = basic(item.colour)
  ring(orbit, 2.52, 0.012, rim)
  ring(orbit, 2.84, 0.007, rim)
  ring(orbit, 2.65, 0.085, new T.MeshStandardMaterial({ color: 0x394765, metalness: 0.55 }))
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3
    const node = group(orbit)
    node.position.set(Math.sin(a) * 2.65, Math.cos(a) * 2.65, 0)
    ball(node, 0.104, basic(0xfff8fa))
    flare(node, 0, 0, 0, 1.3, 1.3, item.colour)
  }
  tick.push((t) => (orbit.rotation.z = t * 0.64))
  if (!item.demo) {
    const screens =
      item.id === 'desk'
        ? ['product-profile.png', 'asset-library.png', 'release-guide.png', 'apple-distribution.png']
        : ['script.webp', 'project.webp']
    const maps = new Map([[item.art, texMap]])
    parent.userData.view = (name) => {
      if (!screens.includes(name)) name = item.art
      if (!maps.has(name)) maps.set(name, texture(art + name))
      display.material.map = maps.get(name)
    }
  }
  if (item.demo) {
    const film = document.createElement('video')
    film.src = asset(item.video)
    film.muted = film.loop = film.playsInline = true
    const stream = new T.VideoTexture(film)
    stream.colorSpace = T.SRGBColorSpace
    film.onplaying = () => {
      display.material.map = stream
      display.material.needsUpdate = true
    }
    parent.userData.film = film
  }
  flare(g, 0, 0, -0.55, 13, 9, item.colour)
  for (const i of [-1, 1])
    mesh(g, new T.BoxGeometry(w * 0.22, 0.025, 0.02), basic(item.colour), i * w * 0.35, -h / 2 - 0.052, 0.081)
  tick.push((t) => {
    g.rotation.y = -0.42 + 0.09 * Math.sin(t)
    if (item.id !== 'desk') g.rotation.x = 0.06 * Math.cos(t * 0.7)
  })
}
function weather(g, tick, item) {
  const isRain = item.id === 'clive'
  const count = isRain ? 440 : 100
  const geo = isRain ? new T.CylinderGeometry(0.002, 0.003, 0.12) : new T.SphereGeometry(0.027, 7, 5)
  const particles = new T.InstancedMesh(
    geo,
    basic(isRain ? 0xb7dcff : item.id === 'storydev' ? 0xffd5ec : 0xffc867, {
      transparent: true,
      opacity: isRain ? 0.38 : 0.88,
    }),
    count,
  )
  const obj = new T.Object3D()
  g.add(particles)
  const seeds = Array.from({ length: count }, () => [
    Math.random() * 22 - 14,
    Math.random() * 12,
    Math.random() * 11 - 7,
  ])
  tick.push((t) => {
    seeds.forEach(([x, y, z], i) => {
      const f = t * (isRain ? 7 + 0.4 * (i % 9) : 0.93)
      obj.position.set(x + (isRain ? -0.14 : 1.55) * Math.sin(f * 0.56 + i), ((y + 1200000 - f) % 12) - 6, z)
      obj.rotation.set(
        isRain ? 0 : i + t,
        isRain ? 0 : t + i,
        isRain ? 0.12 * Math.cos(f * 0.56 + i) : t * 1.6 + i,
      )
      obj.scale.set(1, 1, 0.25)
      obj.updateMatrix()
      particles.setMatrixAt(i, obj.matrix)
    })
    particles.instanceMatrix.needsUpdate = true
  })
}

function makeArtifact(item) {
  const root = new T.Group(),
    g = group(root),
    tick = []
  const kind = item.object
  if (['mechanic', 'clive'].includes(item.id)) weather(root, tick, item)
  if (kind === 'ship') ship(g, tick)
  if (kind === 'pip') {
    gltf.load(asset(model), ({ scene, animations }) => {
      const mixer = new T.AnimationMixer(scene)
      const action = (name) => mixer.clipAction(animations.find((a) => a.name === name))
      const idle = action('Idle').play(),
        wave = action('Wave')
      scene.position.y = -2.2
      g.add(scene)
      let timer = 5
      tick.push((t, dt) => {
        timer += dt
        if (timer > 7) {
          timer = 0
          wave.reset().play()
          idle.crossFadeTo(wave, 0.35, false)
        }
        if (timer > 1.5 && timer - dt <= 1.5) wave.crossFadeTo(idle, 0.4, false)
        mixer.update(dt)
        scene.rotation.y = -0.32 + 0.2 * Math.sin(0.85 * t)
      })
    })
  }
  if (kind === 'rescue' || kind === 'globe') world(g, tick, kind === 'rescue')
  if (kind === 'globe') {
    const satellites = group(g)
    gltf.load(asset('vr/gltf/service-beetle.glb'), ({ scene }) => {
      const paint = texture('vr/textures/service-beetle/classic.webp')
      paint.flipY = false
      scene.traverse((m) => {
        if (m.isMesh) m.material = new T.MeshStandardMaterial({ map: paint, roughness: 0.32 })
      })
      for (let i = 0; i < 3; i++) {
        const pivot = group(satellites)
        pivot.rotation.y = (i * TAU) / 3
        const bug = scene.clone()
        bug.scale.setScalar(0.43)
        bug.position.x = 2.1
        bug.rotation.y = -1.3
        pivot.add(bug)
      }
    })
    tick.push((t) => {
      satellites.rotation.set(0.62, 0.27 * t + 0.45, 0.39, 'ZXY')
    })
  }
  if (kind === 'screen' || kind === 'lens') screen(g, tick, item)
  if (kind === 'network' || kind === 'badge') {
    const globe = group(g)
    const points = new T.IcosahedronGeometry(1.9, 1)
    globe.add(
      new T.LineSegments(
        new T.WireframeGeometry(points),
        new T.LineBasicMaterial({ color: item.colour, transparent: true, opacity: 0.38 }),
      ),
    )
    const v = points.attributes.position,
      used = new Set()
    for (let i = 0; i < v.count; i++) {
      const p = new V().fromBufferAttribute(v, i),
        key = p.toArray().join()
      if (used.has(key)) continue
      used.add(key)
      ball(globe, 0.034, basic(0xeeffff), ...p)
      flare(globe, ...p, 0.56, 0.56, item.colour)
    }
    for (const s of [-1, 1]) {
      const torus = ring(globe, 2.32, 0.009, basic(item.colour))
      torus.rotation.x = s * 0.98
    }
    flare(globe, 0, 0, 0, 7, 7, 0x336cff)
    if (kind === 'badge')
      mesh(
        g,
        new T.PlaneGeometry(2.68, 1.556),
        basic('white', { map: texture(art + 'badge.svg'), transparent: true }),
        0,
        0,
        2.05,
      )
    tick.push((t) => globe.rotation.set(0.5, t * 0.28, t * 0.1))
  }
  if (kind === 'coot') {
    const face = texture(period.Coot_neutral),
      eyes = texture(period.Coot_blink)
    const m = mesh(
      g,
      new T.PlaneGeometry(5.77, 5.64),
      basic('white', { map: face, transparent: true, alphaTest: 0.1 }),
    )
    flare(g, 0, 0, -1.2, 10, 9, 0xffab44)
    tick.push((t) => {
      m.material.map = t > 0 && t % 4.3 < 0.16 ? eyes : face
      m.rotation.z = 0.038 * Math.sin(t * 0.85)
      m.rotation.y = -0.19 + 0.14 * Math.cos(0.53 * t)
    })
  }
  dress(item.id, root, tick, { texture, gltf, flare, mesh, group, ring, basic, ball })
  const graph = item.id === 'storydev' ? storyboard({ texture, flare }) : null
  return { root, g, tick, kind, graph, item }
}
function belt(scene) {
  const rocks = new T.Group()
  scene.add(rocks)
  for (let i = 0; i < 34; i++) {
    const geo = new T.IcosahedronGeometry(1, i < 6 ? 6 : 2),
      p = geo.attributes.position
    for (let k = 0; k < p.count; k++) {
      let x = p.getX(k),
        y = p.getY(k),
        z = p.getZ(k)
      const r =
        0.82 +
        0.17 * Math.sin(x * 5 + i) * Math.cos(6 * y) +
        0.105 * Math.sin(z * 12 + x * 9) * Math.cos(15 * y + z) +
        0.065 * Math.cos(21 * x - 20 * y)
      p.setXYZ(k, x * r, y * r * 0.8, z * r)
    }
    geo.computeVertexNormals()
    const m = mesh(
      rocks,
      geo,
      new T.MeshStandardMaterial({ color: 0x161b29, flatShading: true, roughness: 1 }),
    )
    const x = i < 6 ? [0.515, 0.9, 0.4, 0.96, 0.08, 0.56][i] : 0.3 + Math.random() * 0.77
    const y = i < 6 ? [0.8, 0.33, 0.13, 0.69, 0.79, 0.37][i] : 1.21 - x * 0.61 + (Math.random() - 0.5) * 0.24
    const d = 5 + Math.random() * 8
    m.userData = { x, y, d }
    m.rotation.set(i, i * 5, i * 0.2)
    m.scale.setScalar(
      d * (i < 6 ? [0.019, 0.011, 0.009, 0.031, 0.018, 0.008][i] : Math.random() ** 3 * 0.013 + 0.002),
    )
  }
  return rocks
}
function particles(scene) {
  const points = [],
    lines = []
  for (let i = 0; i < 1600; i++) {
    const a = Math.random() * TAU,
      r = 2 + Math.random() * 26,
      z = 5 - Math.random() * 70
    const x = Math.cos(a) * r,
      y = Math.sin(a) * r
    points.push(x, y, z)
    lines.push(x, y, z, x, y, z - 1 - Math.random() * 5)
  }
  function geo(p) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    return g
  }
  const dust = new T.Points(
    geo(points),
    new T.PointsMaterial({ color: 0xc9dcff, size: 0.043, transparent: true, opacity: 0.8 }),
  )
  const rays = new T.LineSegments(
    geo(lines),
    new T.LineBasicMaterial({ color: 0x98ceff, transparent: true, blending: T.AdditiveBlending }),
  )
  scene.add(dust, rays)
  return { dust, rays }
}
export function createSpace(canvas, open) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  const camera = new T.PerspectiveCamera(53.13, 1, 0.05, 230),
    scene = new T.Scene()
  const tunnel = makeTunnel(scene, camera, ship)
  const pointer = new T.Vector2(),
    pos = new T.Vector2(),
    raycaster = new T.Raycaster()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const { dust, rays } = particles(scene),
    rocks = belt(scene),
    cache = new Map()
  const skyMesh = mesh(
    scene,
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        sky: { value: null },
        part: { value: 0 },
        wide: { value: 1 },
        offset: { value: new T.Vector2() },
        warp: { value: 0 },
        theme: { value: 0 },
        frame: { value: new T.Vector4() },
        ink: { value: new T.Color() },
        clock: { value: 0 },
      },
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}',
      fragmentShader: `uniform sampler2D sky; uniform vec4 frame; uniform vec3 ink; uniform float part,wide,warp; uniform vec2 offset;
  varying vec2 vUv;
  ${atmosphere}
  void main(){
   vec2 xy=vUv-.5;float ratio=wide/1.777;
   if(wide<=1.){xy.y=(xy.y-.20)/.64;ratio/=.64;xy.x*=min(1.,ratio);xy.x+=.37*(1.-min(1.,ratio));}
   else{xy.x*=min(1.,ratio);xy.y*=min(1.,1./ratio);}
   xy=(xy/(1.045+warp*1.95))+offset;
   vec2 uv=clamp(xy+.5,.004,.996);
   if(part>=1.&&part<=4.)uv=uv*.5+vec2(mod(part-1.,2.)*.5,part<3.?.5:0.);
   if(part==5.||part==6.)uv=uv*.43+vec2(.02,.34);
   if(part==9.)uv=frame.xy+vec2(uv.x,uv.y)*frame.zw;
   vec3 col=texture2D(sky,uv).rgb;
   if(part==5.)col=col.bgr*vec3(1.,.51,.3);
   if(part==6.)col=col*vec3(.4,1.,1.4);
   if(part==9.)col=col*.32+ink*(.042+.025*sin(clock*.5+xy.y*7.));
   else col=horizon(col,xy);
   col=mix(col,vec3(.001,.003,.022),smoothstep(.05,.85,warp));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`,
      depthTest: false,
      depthWrite: false,
    }),
  )
  skyMesh.frustumCulled = false
  skyMesh.renderOrder = -10
  const u = skyMesh.material.uniforms,
    skies = []
  function sky(n, preload = false) {
    const k = n === 8 ? 2 : n >= 1 && n <= 4 ? 1 : 0
    if (!skies[k])
      skies[k] = texture([art + 'orbit-sky.webp', art + 'realms.webp', period.BG_Boathouse_CoatOnCrate][k])
    if (preload) return
    u.sky.value = skies[k]
    u.part.value = n
  }
  const looks = new Map()
  function artDirection(look) {
    if (!active?.graph) return
    active.graph.tint(look?.accent)
    if (!look) {
      sky(active.item.sky)
      return
    }
    if (!looks.has(look.id)) looks.set(look.id, texture(look.path))
    u.sky.value = looks.get(look.id)
    u.part.value = 9
    const [x, y, w, h] = look.frame
    u.frame.value.set(x, 1 - y - h, w, h)
    u.ink.value.set(look.accent)
  }
  const sun = new T.DirectionalLight(0xffe6c6, 3.8)
  sun.position.set(-5, 6, 2)
  const rim = new T.DirectionalLight(0x76bdff, 4.2)
  rim.position.set(4, 3, -4)
  const bounce = new T.DirectionalLight(0xffcc9a, 1.15)
  bounce.position.set(1, -2, 3)
  scene.add(sun, rim, bounce, new T.HemisphereLight(0xe4f1ff, 0x73779d, 1.35))
  const scales = { ship: 1.71, pip: 1.05, screen: 1, lens: 0.88, globe: 1.1, rescue: 1.1 }
  let active,
    next,
    progress = 0,
    dir = 1,
    target = 0,
    inspect = 0,
    focus = 0,
    t = 0,
    last = 0,
    mobile = false,
    paused = false,
    hover = false,
    zoom = 0
  function prepare(i) {
    if (!cache.has(i)) cache.set(i, makeArtifact(catalog[i] ?? games[i]))
    return cache.get(i)
  }
  function activate(i) {
    if (active) {
      active.g.userData.open = false
      active.g.userData.film?.pause()
      scene.remove(active.root)
      if (active.graph) scene.remove(active.graph.root)
    }
    active = prepare(i)
    active.entered = t
    scene.add(active.root)
    sky(active.item.sky)
    u.theme.value =
      {
        mechanic: 1,
        burn: 3,
        vr: 4,
        storydev: 7,
        desk: 8,
        focus: 9,
        services: 10,
        studio: 11,
      }[active.item.id] ?? 0
    if (active.graph) {
      scene.add(active.graph.root)
      active.graph.reset()
    }
    if (!reduced.matches && active.g.userData.open) active.g.userData.film?.play().catch(() => {})
  }
  function resize() {
    mobile = innerWidth <= innerHeight
    u.wide.value = camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, mobile ? 1.6 : 1.7, 2000 / innerWidth, 1600 / innerHeight),
    )
    renderer.setSize(innerWidth, innerHeight)
  }
  resize()
  addEventListener('resize', resize)
  addEventListener('pointermove', (e) => {
    pointer.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight)
  })
  canvas.addEventListener('click', (e) => {
    if (progress || paused) return
    pointer.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight)
    raycaster.setFromCamera(pointer, camera)
    const hit = active.graph?.hit(raycaster)
    if (hit != null) open(features[hit].id)
    else if (pick()) open()
  })
  function pick() {
    if (!active) return false
    if (active.graph) return active.graph.hit(raycaster) != null
    return raycaster.intersectObject(active.g).some(({ object }) => {
      if (object.isSprite || object.material?.blending === T.AdditiveBlending) return false
      for (let o = object; o; o = o.parent) if (!o.visible) return false
      return true
    })
  }
  function frame(now) {
    requestAnimationFrame(frame)
    const dt = Math.min(0.06, (now - last) / 1000)
    last = now
    if (paused || !active || document.hidden) return
    const still = reduced.matches
    if (!still) t += dt
    const a = camera.aspect
    const boost = Math.sin(progress * PI)
    if (progress >= 0.5 && next != null) {
      activate(next)
      next = null
    }
    focus += (inspect - focus) * (still ? 1 : 1 - Math.exp(-dt * 5))
    pos.lerp(still ? new T.Vector2() : pointer, 1 - Math.exp(-dt * 3))
    tunnel(progress, t, catalog[target].colour, dir)
    camera.position.x += pos.x * (active.graph ? (mobile ? 0.048 : 0.11) : 0.27)
    camera.position.y += pos.y * (active.graph ? 0.083 : 0.16)
    camera.position.z -= focus * (mobile ? 0.35 : 1.28)
    camera.fov = 53.13 + boost * (mobile ? 33 : 24)
    camera.updateProjectionMatrix()
    u.offset.value.set(pos.x * 0.008 + Math.sin(0.21 * t) * 0.004, pos.y * 0.006 + Math.cos(0.25 * t) * 0.004)
    u.clock.value = t
    u.warp.value = Math.min(1, boost * 1.14)
    rays.material.opacity = 0.67 * boost * boost
    dust.position.z = rays.position.z = progress > 0.5 ? -distance : 0
    rays.visible = boost > 0.01
    dust.rotation.z = t * 0.007
    dust.position.y = 0.35 * Math.sin(t * 0.24)
    const { root, g, tick, kind } = active
    const startZ = progress >= 0.5 ? -distance : 0
    const x = kind === 'pip' ? 0.63 : kind === 'ship' ? 0.683 : 0.735
    const y = kind === 'pip' ? 0.458 : 0.484
    const closeup = {
      ship: 2,
      pip: 1.49,
      globe: 1.67,
      rescue: 1.69,
      screen: 1.56,
      lens: 1.6,
      network: 1.65,
      badge: 1.72,
      coot: 1.75,
    }
    const scale =
      (scales[kind] || 1) * Math.min(1.22, a / 1.6) * (mobile ? Math.min(closeup[kind], 1.22 / a) : 1)
    root.position.set(
      (mobile ? 0.045 : x - 0.5) * 10 * a + Math.sin(0.68 * t) * 0.09,
      (mobile ? 0.236 : 0.5 - y) * 10 + 0.115 * Math.sin(t * 1.14),
      startZ - 10,
    )
    if (mobile) root.position.y += focus * 0.6
    root.rotation.y = focus * 0.24
    root.position.x += focus * (mobile ? -0.05 : kind === 'screen' ? -0.35 : 0.15)
    zoom += (Number(hover && !still) - zoom) * 0.07
    root.scale.setScalar(scale * (1 + 0.045 * zoom))
    g.rotation.y = pos.x * 0.17
    g.rotation.x = -pos.y * 0.11
    // Start the rescue pass with the ship in view on every visit.
    const sceneTime = kind === 'rescue' || kind === 'globe' ? t - active.entered : t
    for (const f of tick) f(sceneTime, still ? 0 : dt, camera)
    if (active.graph) {
      active.graph.root.position.z = startZ
      active.graph.update({ now, t, dt, progress, mobile, a, focus, still, pos })
    }
    rocks.visible = kind === 'ship' || kind === 'globe' || kind === 'rescue' || boost > 0.2
    if (rocks.visible)
      rocks.children.forEach((m, i) => {
        const { x, y, d } = m.userData
        m.position.set(
          (x - 0.5) * d * a + Math.cos(t * 0.24 + i) * 0.12,
          (0.5 - y) * d + 0.09 * Math.sin(t * 0.46 + i) + (mobile ? d * 0.2 : 0),
          startZ - d,
        )
        if (!still) {
          m.rotation.x += dt * 0.085
          m.rotation.z += dt * 0.08
        }
      })
    if (!u.sky.value.image && !progress) return
    renderer.render(scene, camera)
    raycaster.setFromCamera(pointer, camera)
    hover = !progress && !inspect && pick()
    canvas.style.cursor = hover ? 'pointer' : 'default'
  }
  requestAnimationFrame(frame)
  return {
    change(i, instant = false, direction = 1) {
      target = i
      dir = direction
      next = null
      progress = 0
      if (instant) {
        if (active !== cache.get(i) || !active) activate(i)
        return
      }
      sky(catalog[i].sky, true)
      prepare(i)
      next = i
    },
    fly(p) {
      progress = p
    },
    edition(id) {
      if (active?.item.id !== id && !progress) {
        activate(id === 'perigee' ? target : id)
        focus = inspect = 0
      }
    },
    artDirection,
    updateStoryboard() {
      active?.graph?.arrange()
    },
    inspect(v, art) {
      inspect = Number(v)
      if (active) active.g.userData.open = v
      const film = active?.g.userData.film
      if (v && !reduced.matches) film?.play().catch(() => {})
      else film?.pause()
      active?.g.userData.view?.(art)
    },
    pause(v) {
      paused = v
      const film = active?.g.userData.film
      if (v) film?.pause()
      else if (!reduced.matches && active?.g.userData.open) film?.play().catch(() => {})
    },
  }
}
