import { games } from './catalog.js'
import { asset } from './assets.js'

export const shelf = [
  [
    'perigee',
    'Perigee Panic',
    '2D',
    'assets/home-arcade/orbit.webp',
    'Defend Earth in the original 2D game.',
  ],
  [
    'vr',
    'Perigee Panic VR',
    'VR',
    'assets/home-arcade/vr-title.png',
    'Pinch to steer on Quest or try the desktop controls.',
  ],
  [
    'burn',
    'One Burn',
    'Reddit',
    'assets/art/one-burn.png',
    'Rescue a stranded pod in today’s Reddit challenge.',
  ],
  [
    'mechanic',
    'Mechanic Panic',
    'PIP',
    'assets/home-arcade/mechanic.webp',
    'Operate on PIP with a mouse and keyboard.',
  ],
  ['clive', 'Clive Coot', 'Clive', 'assets/stills/clive.webp', 'Take the case in A Bald-Faced Lie.'],
].map(([id, title, short, poster, copy]) => ({ id, title, short, poster, copy }))

// The original cabinet glass was surveyed on the 1600 × 900 master.
// Keep all screen content, controls and launch origin in the same camera space.
const corners = [
  [978, 214],
  [1372, 158],
  [1326, 465],
  [937, 472],
]
const keys = [
  [1016, 602],
  [1061, 605],
  [1104, 608],
  [1162, 609],
  [1208, 612],
  [1258, 615],
]
function projection([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const u = x1 - x2,
    v = x3 - x2,
    s = y1 - y2,
    t = y3 - y2,
    a = x0 - x1 + x2 - x3,
    b = y0 - y1 + y2 - y3
  const g = (a * t - v * b) / (u * t - v * s),
    h = (u * b - a * s) / (u * t - v * s)
  return new DOMMatrix([
    x1 - x0 + g * x1,
    y1 - y0 + g * y1,
    0,
    g,
    x3 - x0 + h * x3,
    y3 - y0 + h * y3,
    0,
    h,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ]).scale(1 / 400, 1 / 290)
}

export function createArcade({ $, icon, reduced, play, isBusy }) {
  let index = 0,
    visible = false,
    camera,
    media,
    glass,
    previews,
    zoom
  const rack = $('rack'),
    cabinet = $('cabinet')
  const current = () => games[shelf[index].id]
  function layout() {
    if (!visible) return
    const w = innerWidth,
      h = innerHeight,
      phone = w <= h
    const scale = phone
      ? Math.min(w / 743, (h * 0.47) / 695)
      : Math.min(h / 757, Math.max(w / 1600, Math.min(h / 900, (w * 0.56) / 810)))
    const x = phone ? w * 0.54 - 1154 * scale : w - 1600 * scale
    const y = phone ? Math.max(h * 0.072, 48) : Math.max(-25 * scale, (h - 900 * scale) * 0.18)
    camera.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + scale + ')'
  }
  function load() {
    rack.innerHTML = shelf
      .map(
        ({ id, title, short }) =>
          `<button data-game="${id}" aria-label="Select ${title}" title="${title}">${icon(id)}<span>${short}</span></button>`,
      )
      .join('')
    cabinet.innerHTML = `<div class="cab-shift"><div class="machine">
      <img class="case" alt="" draggable="false" src="${asset('assets/home-arcade/cabinet-2560.webp')}">
      <button class="crt" tabindex="-1"><span class="phosphor"></span></button>
      <button class="stick" aria-label="Select next game" tabindex="-1"></button>
      ${keys.map(([x, y], i) => `<button tabindex="-1" aria-label="${i === 5 ? 'Start game' : 'Select ' + shelf[i].title}" class="key" style="left:${x}px;top:${y}px"></button>`).join('')}
    </div></div>`
    camera = cabinet.querySelector('.machine')
    glass = cabinet.querySelector('.crt')
    previews = cabinet.querySelector('.phosphor')
    glass.style.transform = projection(corners).toString()
    glass.onclick = play
    cabinet.querySelector('.stick').onclick = next
    rack.querySelectorAll('button').forEach((el, i) => (el.onclick = () => select(shelf[i].id)))
    cabinet
      .querySelectorAll('.key')
      .forEach((el, i) => (el.onclick = () => (i === 5 ? play() : select(shelf[i].id))))
    addEventListener('resize', layout)
    addEventListener('pointermove', (e) => {
      if (!visible || reduced.matches || isBusy() || e.pointerType !== 'mouse') return
      // Move the glass and cabinet together so the picture never slips off the tube.
      camera.parentNode.style.transform =
        'perspective(1400px) rotateY(' +
        (e.clientX / innerWidth - 0.5) * 1.3 +
        'deg) rotateX(' +
        (0.5 - e.clientY / innerHeight) * 1.15 +
        'deg) scale(1.015)'
    })
  }
  function selection() {
    const item = shelf[index],
      game = current()
    document.body.dataset.cartridge = item.id
    $('genre').textContent = 'RB Arcade'
    const [first, ...rest] = item.title.split(' ')
    $('title').innerHTML = '<span>' + first + '</span> <span>' + rest.join(' ') + '</span>'
    $('desc').textContent = item.copy
    $('launch').innerHTML = icon('play') + (game.external ? 'Play on Reddit' : 'Start game')
    $('inspect').innerHTML = icon('next') + 'Next game'
    document.documentElement.style.setProperty('--hot', game.colour)
    rack
      .querySelectorAll('button')
      .forEach((button, j) => button.setAttribute('aria-pressed', String(j === index)))
    cabinet.querySelectorAll('.key').forEach((key, j) => key.classList.toggle('lit', j === index || j === 5))
    glass.setAttribute('aria-label', 'Play ' + item.title)
    media?.pause()
    media = null
    const still = document.createElement('img')
    still.src = asset(item.poster)
    still.alt = ''
    previews.replaceChildren(still)
    if (game.video && !reduced.matches) {
      media = document.createElement('video')
      media.loop = media.muted = media.playsInline = true
      media.poster = still.src
      media.src = asset(game.video)
      previews.append(media)
      media.play().catch(() => {})
    }
    if (!reduced.matches)
      previews.animate(
        [
          { opacity: 0.25, transform: 'scaleY(.04)' },
          { opacity: 1, transform: 'scaleY(1.07)', offset: 0.65 },
          { opacity: 1, transform: 'scaleY(1)' },
        ],
        { duration: 420, easing: 'ease-out' },
      )
  }
  function select(id) {
    index = shelf.findIndex((t) => t.id === id)
    if (visible) selection()
  }
  function next() {
    select(shelf[(index + 1) % shelf.length].id)
  }
  function display(show) {
    visible = show
    rack.hidden = cabinet.hidden = !show
    if (!show) {
      media?.pause()
      media = null
      previews?.replaceChildren()
      delete document.body.dataset.cartridge
      return
    }
    if (!camera) load()
    layout()
    selection()
  }
  function enter(player) {
    media?.pause()
    if (reduced.matches) return
    const { x, y, width, height } = glass.getBoundingClientRect()
    const cx = x + width / 2,
      cy = y + height / 2
    const size = Math.max(innerWidth / width, innerHeight / height)
    cabinet.style.transformOrigin = cx + 'px ' + cy + 'px'
    const duration = 740,
      easing = 'cubic-bezier(.5,0,.24,1)'
    zoom = cabinet.animate(
      [
        { transform: 'none' },
        {
          transform:
            'translate(' +
            (innerWidth / 2 - cx) +
            'px,' +
            (innerHeight / 2 - cy) +
            'px) scale(' +
            size * 1.25 +
            ')',
        },
      ],
      { duration, easing },
    )
    player.classList.add('from-cabinet')
    player.animate(
      [
        {
          transform:
            'translate(' +
            (cx - innerWidth / 2) +
            'px,' +
            (cy - innerHeight / 2) +
            'px) scale(' +
            width / innerWidth +
            ',' +
            height / innerHeight +
            ')',
          opacity: 0,
        },
        { opacity: 0, offset: 0.34 },
        { transform: 'none', opacity: 1 },
      ],
      { duration, easing },
    )
  }
  function exit(player) {
    zoom?.cancel()
    player.classList.remove('from-cabinet')
    if (visible) media?.play().catch(() => {})
  }
  return { current, select, next, display, enter, exit }
}
