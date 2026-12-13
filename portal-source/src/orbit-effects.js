import * as T from 'three'

// Fade along the path, leaving the bright end at the ship or fingertip.
function streak(tube, material) {
  const { uv } = tube.attributes
  const colors = []
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i)
    colors.push(u * u, u * u, u * u)
  }
  tube.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  material.vertexColors = true
  return new T.Mesh(tube, material)
}

export function orbitEffects({ id, g, tick, band, craft, group, mesh, basic, flare, ball, ring }) {
  const light = (color) =>
    basic(color, {
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  if (id === 'burn') {
    const arc = 1.32
    const tail = streak(new T.TorusGeometry(2.4, 0.052, 6, 48, arc), light(0xffb54a))
    band.add(tail)
    // Keep a little clearance beside the flight path for the pickup pass.
    const angle = 3.82
    const pod = group(band)
    pod.position.set(2.4 * Math.sin(angle), -2.4 * Math.cos(angle), -0.65)
    const body = group(pod)
    const white = new T.MeshStandardMaterial({ color: 0xf6faff, roughness: 0.3 })
    const gold = new T.MeshStandardMaterial({ color: 0xff8a0a, roughness: 0.26 })
    const trim = new T.MeshStandardMaterial({ color: 0x223041, metalness: 0.5 })
    mesh(body, new T.CapsuleGeometry(0.135, 0.26, 8, 24), white).rotation.z = Math.PI / 2
    ball(body, 0.104, gold, 0.193, 0, 0)
    ball(body, 0.11, trim, -0.18, 0, 0)
    const collar = ring(body, 0.129, 0.019, gold)
    collar.position.x = -0.116
    collar.rotation.y = Math.PI / 2
    ring(body, 0.079, 0.014, trim).position.set(0.033, 0, 0.12)
    ball(body, 0.078, basic(0x43e8ff), 0.033, 0, 0.118).scale.z = 0.6
    ball(body, 0.018, basic(0xe5ffff), 0.054, 0.031, 0.161)

    const amber = new T.Color(0xff8414),
      rescued = new T.Color(0x38ffcc)
    const halo = ring(pod, 0.412, 0.012, light(amber))
    const beacon = flare(pod, 0, 0, -0.06, 1.8, 1.8, amber)
    tick.push((t) => {
      tail.rotation.z = Math.atan2(craft.position.y, craft.position.x) - arc
      pod.quaternion.copy(band.quaternion).invert()
      body.rotation.z = -0.31 + 0.16 * Math.sin(1.2 * t)
      const gap = Math.hypot(craft.position.x - pod.position.x, craft.position.y - pod.position.y)
      const proximity = 1 - T.MathUtils.smoothstep(gap, 0.24, 1.28)
      const pulse = (1 + Math.cos(5.5 * t)) / 2
      halo.material.color.lerpColors(amber, rescued, proximity)
      halo.material.opacity = 0.6 + 0.4 * pulse
      halo.scale.setScalar(1 + 0.16 * pulse + 0.38 * proximity)
      beacon.material.color.copy(halo.material.color)
      beacon.material.opacity = 0.23 + 0.5 * pulse + 0.27 * proximity
    })
  }

  if (id !== 'vr') return
  // Paired thumb and index tracking points converge, then release a pulse.
  for (const side of [-1, 1]) {
    const pinch = group(g)
    const target = ring(pinch, 0.19, 0.01, light(0x3decff))
    const glow = flare(pinch, 0, 0, 0, 1, 1, 0x15cfff)
    const tips = []
    for (const finger of [-1, 1]) {
      const tip = group(pinch)
      const curve = new T.CatmullRomCurve3([
        new T.Vector3(side * 0.44, -0.68, 0.28),
        new T.Vector3(side * (0.32 + finger * 0.19), -0.31, 0.14),
        new T.Vector3(side * (0.18 + finger * 0.13), -0.1, 0.04),
        new T.Vector3(),
      ])
      tip.add(streak(new T.TubeGeometry(curve, 18, 0.012, 6), light(0x2dcef8)))
      ball(tip, 0.021, light(0x52dfff)).position.copy(curve.points[2])
      ball(tip, 0.035, basic(0xbcffff))
      flare(tip, 0, 0, 0, 0.35, 0.35, 0x30eaff)
      tips.push(tip)
    }
    tick.push((t) => {
      const phase = t * 1.6 + side
      const closed = T.MathUtils.smoothstep(Math.cos(phase), -0.8, 0.88)
      pinch.position.set(side * (1.38 + 0.13 * Math.sin(phase)), -1.21 + 0.11 * Math.cos(phase), 0.89)
      const gap = 0.16 - 0.136 * closed
      tips[0].position.set(-side * gap, -gap * 0.5, 0)
      tips[1].position.set(side * gap, gap * 0.5, 0)
      glow.material.opacity = 0.12 + 0.55 * closed ** 3
      target.material.opacity = 0.24 + 0.61 * closed
      target.scale.setScalar(1.36 - 0.56 * closed)
    })
  }
}
