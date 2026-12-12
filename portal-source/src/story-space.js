import * as T from 'three'
import { period, features } from './story.js'
const V = T.Vector3,
  pi = Math.PI,
  tau = 2 * pi,
  smooth = T.MathUtils.smoothstep
const group = (parent) => {
  const g = new T.Group()
  parent.add(g)
  return g
}
const flat = (color, options = {}) => new T.MeshBasicMaterial({ color, ...options })
function shape(parent, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat)
  parent.add(m)
  m.position.set(x, y, z)
  return m
}
function caption(parent, text, colour) {
  const c = document.createElement('canvas')
  c.width = 640
  c.height = 100
  const ctx = c.getContext('2d')
  ctx.textAlign = 'center'
  ctx.font = 'bold 51px Arial'
  ctx.shadowColor = '#08041e'
  ctx.shadowBlur = 8
  ctx.lineWidth = 8
  ctx.strokeStyle = '#09091c'
  ctx.strokeText(text, 320, 65)
  ctx.fillStyle = colour
  ctx.fillText(text, 320, 65)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  const label = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))
  label.material.depthTest = false
  label.renderOrder = 4
  parent.add(label)
  return label
}

// Preview props are generic, so they cannot identify a clue in the game.
function props() {
  const target = new T.Group(),
    lens = new T.Group(),
    book = new T.Group(),
    entry = new T.Group()
  const gold = flat(0xffc974),
    dark = flat(0x371b2d),
    paper = flat(0xffe6b3),
    cyan = flat(0x98ffff)
  const ring = (g, r, t, mat) => shape(g, new T.TorusGeometry(r, t, 12, 72), mat)
  function bar(g, w, h, mat, x, y, z, angle = 0) {
    const piece = shape(g, new T.BoxGeometry(w, h, 0.065), mat, x, y, z)
    piece.rotation.z = angle
    return piece
  }
  ring(target, 0.48, 0.034, cyan)
  ring(target, 0.63, 0.009, gold)
  shape(target, new T.SphereGeometry(0.124, 24, 16), gold)
  for (let i = 0; i < 4; i++)
    bar(
      target,
      0.22,
      0.059,
      cyan,
      0.67 * Math.cos((i * pi) / 2),
      0.67 * Math.sin((i * pi) / 2),
      0.02,
      (i * pi) / 2,
    )
  ring(lens, 0.47, 0.091, dark)
  ring(lens, 0.47, 0.048, gold).position.z = 0.081
  shape(lens, new T.CircleGeometry(0.424, 64), flat(0xafffff, { transparent: true, opacity: 0.48 }))
  bar(lens, 0.178, 0.8, dark, 0.562, -0.56, 0.02, pi / 4)
  bar(lens, 0.114, 0.62, gold, 0.57, -0.57, 0.065, pi / 4)
  lens.position.set(-0.12, 0.1, 0.4)
  for (const g of [book, entry]) {
    bar(g, 1.25, 1.52, dark, 0, 0, 0)
    bar(g, 1.1, 1.34, paper, 0.022, 0, 0.086)
    for (let i = 0; i < 6; i++) bar(g, 0.25, 0.06, gold, -0.51, 0.52 - i * 0.21, 0.19)
    for (let i = 0; i < 5; i++) bar(g, 0.68, 0.019, flat(0xc8916e), 0.037, 0.42 - i * 0.2, 0.154)
    g.rotation.z = 0.16
  }
  const seal = shape(entry, new T.CircleGeometry(0.35, 40), flat(0x007e73), 0.32, -0.29, 0.21)
  bar(seal, 0.22, 0.075, cyan, -0.1, -0.04, 0.05, -0.85)
  bar(seal, 0.36, 0.076, cyan, 0.08, 0.019, 0.05, 0.97)
  return { target, lens, book, entry }
}
const desktop = [
  [0.715, 0.457, 8, 0.142],
  [0.541, 0.236, 10, 0.086],
  [0.865, 0.241, 9, 0.084],
  [0.548, 0.674, 9, 0.078],
  [0.871, 0.68, 10, 0.077],
]
const phone = [
  [0.5, 0.24, 8, 0.086],
  [0.179, 0.159, 10, 0.05],
  [0.809, 0.159, 9, 0.05],
  [0.181, 0.327, 9, 0.044],
  [0.813, 0.327, 10, 0.044],
]
const links = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 2],
  [2, 4],
  [3, 4],
  [3, 1],
]
const pointsOnBoard = [
  [768, 470],
  [319, 250],
  [1217, 250],
  [319, 689],
  [1217, 689],
]
function makeBoard() {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 912
  const c = canvas.getContext('2d')
  c.fillStyle = '#0c1027'
  c.fillRect(0, 0, 1536, 912)
  c.fillStyle = '#413657'
  for (let i = 0; i < 1536; i += 24) for (let y = 0; y < 912; y += 24) c.fillRect(i, y, 3, 3)
  c.fillStyle = '#f9cee4'
  c.font = 'bold 44px Arial'
  c.fillText('StoryDev   /   Storyboard', 56, 79)
  c.fillStyle = '#ffe2ad'
  c.textAlign = 'right'
  c.fillText('Clive Coot', 1470, 79)
  for (const [i, j] of links) {
    const [x, y] = pointsOnBoard[i],
      [u, v] = pointsOnBoard[j]
    c.strokeStyle = '#e3acffaf'
    c.lineWidth = 7
    c.beginPath()
    c.moveTo(x, y)
    c.bezierCurveTo((x + u) / 2, y, (x + u) / 2, v, u, v)
    c.stroke()
  }
  c.textAlign = 'center'
  features.forEach((f, i) => {
    const [x, y] = pointsOnBoard[i]
    c.strokeStyle = '#' + f.colour.toString(16)
    c.fillStyle = '#221d38'
    c.beginPath()
    c.roundRect(x - 202, y - 78, 404, 156, 26)
    c.fill()
    c.stroke()
    c.fillStyle = c.strokeStyle
    c.font = 'bold 42px Arial'
    c.fillText(f.name, x, y + 14, 366)
  })
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}
export function storyboard({ texture, flare }) {
  const root = new T.Group(),
    field = group(root)
  const maps = {}
  const art = (key) => (maps[key] ??= texture(period[key]))
  const board = shape(
    root,
    new T.PlaneGeometry(1, 912 / 1536),
    flat('white', { map: makeBoard(), transparent: true }),
  )
  const core = flare(root, 0, 0, 0, 1, 1, 0xffd5ec)
  const circle = new T.CircleGeometry(1.02, 64)
  const uv = circle.attributes.uv
  for (let k = 0; k < uv.count; k++) uv.setX(k, 0.5 + (uv.getX(k) - 0.5) * 0.5625)
  const orb = new T.SphereGeometry(1, 16, 12)
  const invisible = flat(0, { visible: false })
  const plane = new T.PlaneGeometry(1, 1)
  let selected = -1,
    begin,
    warm = false,
    moving = 0

  const objects = props()
  const stages = features.map((feature, i) => {
    const node = group(field),
      shell = group(node)
    const pick = shape(node, orb, invisible)
    pick.userData.id = i
    const label = caption(field, feature.name, '#ffffff')
    label.userData.id = i
    const disc = shape(shell, circle, flat('white'), 0, 0, -0.08)
    const person = shape(shell, plane, flat('white', { transparent: true, alphaTest: 0.07 }), 0, 0.18, 0.16)
    person.renderOrder = 3
    person.scale.set(2.23, 2.2, 1)
    shape(shell, new T.TorusGeometry(1.04, 0.021, 6, 96), flat(feature.colour))
    const arc = shape(
      shell,
      new T.TorusGeometry(1.14, 0.009, 5, 92, pi * 1.52),
      flat(0xffffff, { transparent: true, opacity: 0.8 }),
    )
    const glint = flare(shell, 0, 0, 0, 0.76, 0.76, 0xffd698)
    const aura = flare(shell, 0, 0, -0.48, 4.35, 4.35, feature.colour)
    aura.material.opacity = 0.56
    return { node, shell, pick, disc, person, arc, glint, label }
  })
  const edges = []
  for (const [i, j] of links) {
    const color = features[j].colour
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(25 * 3), 3))
    const line = new T.Line(
      geo,
      new T.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    )
    line.frustumCulled = false
    field.add(line)
    const points = [new V(), new V(), new V(), new V()]
    edges.push({
      i,
      j,
      line,
      curve: new T.CubicBezierCurve3(...points),
      points,
      spark: flare(field, 0, 0, 0, 0.38, 0.38, color),
    })
  }
  // A separate shell of tiny, more distant synapses gives a sense of scale.
  const cluster = group(field),
    seeds = [],
    lines = []
  let seed = 814
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 470; i++)
    seeds.push(new V((rand() - 0.5) * 43, (rand() - 0.5) * 26, (rand() - 0.5) * 30 - 4))
  for (const p of seeds) {
    const near = seeds
      .filter((v) => v !== p && p.distanceToSquared(v) < 21)
      .sort((a, b) => a.distanceToSquared(p) - b.distanceToSquared(p))
    for (const v of near.slice(0, 3)) lines.push(p, v)
  }
  const threads = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(lines),
    new T.LineBasicMaterial({
      color: 0xb984ff,
      transparent: true,
      depthWrite: false,
      opacity: 0.17,
      blending: T.AdditiveBlending,
    }),
  )
  const sparks = new T.Points(
    new T.BufferGeometry().setFromPoints(seeds),
    new T.PointsMaterial({
      color: 0xffe6ff,
      size: 0.37,
      map: core.material.map,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  cluster.add(threads, sparks)
  // Short coloured trails radiate from the work surface as the feature orbits deploy.
  const trailPositions = [],
    trailColours = []
  for (let i = 0; i < 165; i++) {
    const angle = rand() * tau,
      r = 0.55 + rand() * 0.84
    const tint = new T.Color(features[i % features.length].colour)
    for (const d of [r * (0.8 + rand() * 0.18), r]) {
      trailPositions.push(Math.cos(angle) * d, Math.sin(angle) * d, d * 0.38)
      trailColours.push(
        ...tint
          .clone()
          .multiplyScalar(d === r ? 1.4 : 0.04)
          .toArray(),
      )
    }
  }
  const linesGeo = new T.BufferGeometry()
  linesGeo.setAttribute('position', new T.Float32BufferAttribute(trailPositions, 3))
  linesGeo.setAttribute('color', new T.Float32BufferAttribute(trailColours, 3))
  const flash = new T.LineSegments(
    linesGeo,
    new T.LineBasicMaterial({
      transparent: true,
      vertexColors: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  root.add(flash)
  const target = new V(),
    temp = new V(),
    base = new V()

  let variation = false
  function arrange() {
    for (const item of Object.values(objects)) item.removeFromParent()
    stages.forEach(({ shell, disc, person }, i) => {
      const [bg, item] = features[i].views[Number(i === selected && variation)]
      disc.material.map = art(bg)
      disc.material.needsUpdate = true
      disc.material.color.setScalar(objects[item] ? 0.38 : 1)
      person.visible = !objects[item] && (features[i].id !== 'backgrounds' || selected === i)
      if (person.visible) {
        person.scale.x = item.startsWith('Milly') ? 1.86 : 2.23
        person.material.map = art(item)
        person.material.needsUpdate = true
        person.userData.portrait = item
      } else if (objects[item]) {
        const prop = objects[item]
        shell.add(prop)
        prop.position.z = 0.29
      }
    })
  }
  arrange()
  return {
    root,
    reset() {
      begin = undefined
      selected = -1
      warm = false
      variation = false
      moving = 0
      arrange()
    },
    select(i, v = false) {
      if (i === selected && v === variation) return
      selected = i
      variation = v
      moving = 1
      arrange()
    },
    hit(raycaster) {
      if (!field.visible || field.scale.x < 0.68) return null
      const candidates = stages.flatMap(({ pick, label }) => (label.visible ? [pick, label] : [pick]))
      return raycaster.intersectObjects(candidates, false)[0]?.object.userData.id ?? null
    },
    update({ now, t, dt, progress, mobile, a, focus, still, pos }) {
      if (begin === undefined && !progress) begin = now
      const age =
        still || selected !== -1 || focus > 0.1
          ? 10
          : begin === undefined
            ? 0
            : Math.max(0, (now - begin) / 1000)
      const f = smooth(age, 1.04, 4.12)
      const burst = 1 - Math.pow(1 - f, 3)
      const opening = smooth(age, 1.02, 1.72)
      board.visible = opening < 1
      const x = mobile ? 0.51 : 0.716,
        y = mobile ? 0.27 : 0.49
      board.position.set((x - 0.5) * a * 9, (0.5 - y) * 9, -9 + 2 * opening)
      board.rotation.set(0.04, -0.24 + 0.4 * opening, 0.03)
      board.scale.setScalar(Math.min(a * (mobile ? 0.79 : 0.425), 0.8) * 9 * (1 + opening * 0.65))
      board.material.opacity = 1 - opening
      const blast = smooth(age, 1.08, 2.44)
      flash.visible = blast > 0 && blast < 1 && focus < 0.15
      flash.position.copy(board.position)
      flash.scale.setScalar(0.3 + blast * 9)
      flash.rotation.z = blast * 0.14
      flash.material.opacity = 0.86 * Math.sin(pi * blast)
      core.position.copy(board.position)
      core.position.z += 0.41
      core.scale.setScalar(12 * opening)
      core.material.opacity = (1 - smooth(age, 1.12, 2.14)) * opening
      field.visible = burst > 0.001 && focus < 0.995
      if (!field.visible) return
      field.scale.setScalar((0.4 + 0.6 * burst) * (1 - focus * 0.99))
      base.set((x - 0.5) * a * 8, (0.5 - y) * 8, -8)
      field.position.copy(base).multiplyScalar(1 - field.scale.x)
      const push = Math.sin(pi * f) * 2.6
      field.position.z += push
      field.position.x -= (x - 0.5) * a * push
      field.position.y -= (0.5 - y) * push
      moving = still ? 0 : Math.max(0, moving - dt * 1.2)
      field.position.z += Math.sin(pi * moving) * 0.91
      cluster.rotation.set(0.028 * t, 0.044 * t, 0.022 * t)
      cluster.scale.setScalar(burst)
      cluster.position.set((x - 0.5) * a * 9 + pos.x * 0.42, (0.5 - y) * 8 + pos.y * 0.42, -19 + 12 * f)
      const layout = mobile ? phone : desktop
      const shift = still ? 1 : 1 - Math.exp(-dt * 5.7)

      const order = [selected, ...features.map((_, i) => i).filter((i) => i !== selected)]
      stages.forEach(({ node, shell, pick, person, arc, glint, label }, i) => {
        const slot = selected < 0 ? i : order.indexOf(i)
        let [x, y, z, r] = layout[slot]
        if (selected >= 0) {
          if (!slot) {
            x = mobile ? 0.5 : 0.738
            y = mobile ? 0.211 : 0.464
            r = mobile ? 0.099 : 0.167
          } else {
            x = mobile ? (x < 0.5 ? 0.14 : 0.86) : x < 0.7 ? 0.588 : 0.892
            y = mobile ? (y < 0.24 ? 0.13 : 0.279) : y < 0.45 ? 0.194 : 0.735
            r = mobile ? 0.038 : 0.065
          }
        }
        const size = (0.08 + 0.92 * burst) * r * z * Math.min(1, mobile ? a / 0.47 : a / 1.49)
        const sway = still ? 0 : Math.min(1, a) * 0.009
        target.set(
          (x - 0.5) * a * z + sway * z * Math.sin(t * 0.66 + i * 2.7),
          (0.5 - y) * z + sway * z * Math.cos(t * 0.83 + i * 3),
          -z,
        )
        if (burst < 1) {
          const [u, v] = pointsOnBoard[i]
          temp.set((u - 768) / 1536, (456 - v) / 1536, 0)
          temp.multiplyScalar(board.scale.x).applyEuler(board.rotation).add(board.position)
          temp.sub(field.position).divideScalar(field.scale.x)
          target.lerp(temp, 1 - burst)
        }
        if (!warm || burst < 1) {
          node.position.copy(target)
          node.scale.setScalar(size)
        } else {
          node.position.lerp(target, shift)
          node.scale.setScalar(T.MathUtils.lerp(node.scale.x, size, shift))
        }
        pick.scale.setScalar(1.14)
        shell.rotation.y = (0.5 - x) * a * 0.78 + 0.1 * pos.x + Math.sin(moving * pi) * 0.43
        shell.rotation.x = (0.5 - y) * 0.51 - pos.y * 0.053
        arc.rotation.z = t * 0.29 + slot * 2
        glint.position.set(1.14 * Math.cos(arc.rotation.z), 1.14 * Math.sin(arc.rotation.z), 0.02)
        person.position.set(pos.x * 0.065, 0.18 + 0.025 * Math.cos(t * 1.3 + slot), 0.17)
        if (person.userData.portrait === 'Coot_neutral')
          person.material.map = art(!still && t % 4.3 < 0.16 ? 'Coot_blink' : 'Coot_neutral')
        label.visible = burst > 0.6 && (selected < 0 || !slot)
        const width = Math.min(mobile ? 0.31 : 0.37, (mobile ? 0.316 : 0.178) * a) * -node.position.z
        label.scale.set(width * 1.28, width * 0.2, 1)
        label.position.copy(node.position)
        label.position.y -= node.scale.x * 1.1 + width * 0.112
        label.material.opacity = smooth(burst, 0.6, 0.98)
      })
      objects.target.rotation.z = t * 0.4
      objects.lens.rotation.z = Math.sin(t) * 0.12
      warm = true
      for (const { i, j, line, curve, points, spark } of edges) {
        const [a, b, c, d] = points
        a.copy(stages[i].node.position)
        d.copy(stages[j].node.position)
        b.lerpVectors(a, d, 0.36)
        c.lerpVectors(a, d, 0.69)
        const bend = (j % 2 ? 1 : -1) * 0.52
        b.y += bend
        c.y -= bend
        b.z -= 0.47
        c.z -= 0.55
        const buf = line.geometry.attributes.position
        for (let k = 0; k <= 24; k++) {
          curve.getPoint(k / 24, temp)
          buf.setXYZ(k, temp.x, temp.y, temp.z)
        }
        buf.needsUpdate = true
        const live = selected < 0 ? i === 0 : i === selected || j === selected
        line.material.opacity = live ? 0.82 : selected < 0 ? 0.27 : 0.105
        const u = (t * 0.31 + i * 0.27 + j * 0.045) % 1
        curve.getPoint(u, spark.position)
        spark.scale.setScalar((live ? 0.6 : 0.24) * Math.sin(pi * u))
      }
    },
  }
}
