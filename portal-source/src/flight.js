// One clock for the rail, the destination scene and the overlay.
export function flight({ space, arrive }) {
  const body = document.body,
    skip = document.getElementById('skip')
  let raf,
    pos = 0,
    last,
    speed,
    current,
    arrived,
    intro = false,
    direction
  const stars = document.createElement('canvas'),
    ctx = stars.getContext('2d')
  stars.id = 'passage'
  stars.hidden = true
  body.insertBefore(stars, document.getElementById('shade'))
  // Perspective fallback for browsers where WebGL is disabled.
  function alternate(p) {
    stars.hidden = false
    const w = (stars.width = innerWidth),
      h = (stars.height = innerHeight)
    ctx.translate(w / 2 + Math.sin(p * 15) * w * 0.09, h / 2 + Math.cos(p * 17) * h * 0.06)
    stars.style.opacity = Math.min(1, p * 8, (1 - p) * 6)
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h) * 0.6)
    light.addColorStop(0, '#acfaff')
    light.addColorStop(0.09, '#204da4')
    light.addColorStop(0.36, '#0e1749')
    light.addColorStop(1, '#020416')
    ctx.fillStyle = light
    ctx.fillRect(-w, -h, 2 * w, 2 * h)
    ctx.rotate(p * 1.3 * direction)
    for (let i = 0; i < 620; i++) {
      const a = i * 2.39,
        z = (i * 0.3249 + 8 - 8 * p) % 1,
        r = (0.07 * h) / (z + 0.017)
      ctx.beginPath()
      ctx.strokeStyle = i % 6 ? '#58bfff88' : current.colour
      if (i < 14) ctx.arc(0, 0, r, 0, Math.PI * 2)
      else {
        ctx.moveTo(r * Math.sin(a), r * Math.cos(a))
        ctx.lineTo(r * Math.sin(a) * 1.37, r * Math.cos(a) * 1.37)
      }
      ctx.stroke()
    }
  }
  function finish() {
    cancelAnimationFrame(raf)
    if (!arrived) arrive()
    arrived = true
    document.querySelector('footer').inert = false
    body.classList.remove('travel')
    stars.hidden = true
    skip.hidden = true
    intro = false
  }
  function frame(now) {
    pos = Math.min(1, pos + (Math.max(0, now - last) * speed) / 3400)
    last = now
    if (pos >= 1) {
      finish()
      return
    }
    const p = pos * pos * (3 - 2 * pos)
    if (space()) space().fly(p)
    else alternate(p)
    skip.style.setProperty('--remaining', 1 - pos)
    raf = requestAnimationFrame(frame)
  }
  skip.onclick = finish
  return {
    get intro() {
      return intro
    },
    finish,
    boost() {
      speed = 2.65
    },
    start(item, dir, entry) {
      intro = entry
      current = item
      direction = dir
      pos = entry ? 0.39 : 0
      speed = 1
      arrived = false
      document.getElementById('hero').inert = true
      document.querySelector('footer').inert = true
      body.classList.add('travel')
      skip.hidden = false
      skip.querySelector('span').textContent = item.name
      last = performance.now()
      frame(last)
    },
  }
}

export function controls({ step, blocked, boost, travelling, stop }) {
  let amount = 0,
    last = -Infinity,
    sign = 0,
    triggered = false,
    from,
    dragged = false
  addEventListener(
    'wheel',
    (e) => {
      if (blocked() || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit
      if (!delta) return
      const now = performance.now(),
        dir = Math.sign(delta)
      if (now - last > (triggered ? 170 : 420) || dir !== sign) {
        amount = 0
        triggered = false
      }
      amount += Math.abs(delta)
      last = now
      sign = dir
      if (!triggered && amount >= 10) {
        step(dir)
        amount = 0
        triggered = true
      } else if (triggered && amount >= 125) {
        if (travelling()) boost()
        else step(dir)
        amount = 0
      }
    },
    { passive: false },
  )
  addEventListener('pointerdown', (e) => {
    dragged = false
    from = !blocked() && e.isPrimary && e.button === 0 ? e : null
  })
  addEventListener('pointercancel', () => (from = null))
  function swipe(e) {
    if (!from || e.pointerId !== from.pointerId || blocked()) return
    const x = from.clientX - e.clientX,
      y = from.clientY - e.clientY
    const delta = Math.abs(x) > Math.abs(y) ? x : y
    if (Math.abs(delta) > Math.min(46, innerWidth * 0.09)) {
      from = null
      dragged = true
      step(Math.sign(delta))
    }
  }
  addEventListener('pointermove', swipe)
  addEventListener('pointerup', (e) => {
    swipe(e)
    from = null
  })
  addEventListener(
    'click',
    (e) => {
      if (dragged && e.detail) {
        e.stopImmediatePropagation()
        e.preventDefault()
        dragged = false
      }
    },
    true,
  )
  addEventListener('keydown', (e) => {
    if (blocked() || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault()
      if (travelling()) boost()
      else if (!e.repeat) step(1)
    }
    if (e.repeat) return
    if (['ArrowRight', 'ArrowDown', 'w', 'W', 'PageDown'].includes(e.key)) step(1)
    if (['ArrowLeft', 'ArrowUp', 's', 'S', 'PageUp'].includes(e.key)) step(-1)
    if (e.key === 'Escape') stop()
  })
}
