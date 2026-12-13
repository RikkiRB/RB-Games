import { asset } from './assets.js'
import { games } from './catalog.js'

// Tour only the editions RB Games actually made. The hangar shows the same
// four skins as the shipped 2D reference set and the VR prototype's miniatures.
export const skins = ['bat', 'franken', 'pumpkin', 'rainbow']
const names = ['Bat', 'Franken', 'Pumpkin', 'Rainbow']
export const beats = [
  {
    id: 'evolution',
    tab: 'Original 2D',
    label: 'Browser & Android',
    headline: ['Stay in', 'orbit'],
    color: '#ff6542',
    body: 'Our first flight was in 2D. Dodge asteroids and UFOs with short bursts of thrust. Earth’s gravity does the rest.',
    action: ['launch', 'Play in 2D'],
    extra: ['info', 'Game info'],
    duration: 11200,
  },
  {
    id: 'models',
    tab: 'Into 3D',
    label: 'The hangar',
    headline: ['From sprite', 'to ship'],
    color: '#dfabff',
    body: 'We rebuilt the 2D ships for VR, right down to the fangs. Slide across a ship to see the change, then try another design.',
    duration: 10800,
  },
  {
    id: 'vr',
    tab: 'Quest VR',
    label: 'Meta hackathon',
    headline: ['Living room', 'arcade'],
    color: '#69e6ff',
    body: 'For the Meta hackathon, we brought Earth into your living room. On Quest, pinch to steer around a miniature planet.',
    action: ['vr', 'Launch VR'],
    extra: ['quest', 'Quest view'],
    duration: 10000,
  },
  {
    id: 'one-burn',
    tab: 'One Burn',
    label: 'Reddit hackathon',
    headline: ['One', 'Burn'],
    color: '#ff9c4a',
    body: 'Reddit’s game jam gave us a new mission. One burn, four nudges and a stranded pod. Everyone flies the same daily rescue.',
    action: ['burn', 'Play on Reddit'],
    duration: 10000,
  },
  { id: 'arcade', tab: 'RB Arcade' },
]
export function isEvolution(id) {
  return beats.slice(0, -1).some((b) => b.id === id)
}

function artPair() {
  return `<div class="hull" role="group" aria-label="Compare 2D and 3D artwork">
    <i class="hull-ring"></i><i class="hull-ring inner"></i>
    <div class="compare">
      <img class="model" alt="">
      <img class="sprite" alt="">
      <i class="split"></i>
      <input type="range" min="0" max="100" value="48" aria-label="Reveal original 2D artwork">
    </div>
    <div class="hull-key"><span>2D sprite</span><strong aria-live="polite"></strong><span>VR render</span></div>
  </div>`
}
function compare(show, reduced, hold, cleanup) {
  const block = show.querySelector('.hull'),
    slider = block.querySelector('input')
  const buttons = show.querySelectorAll('[data-skin]')
  const reveal = (value) => {
    slider.value = value
    slider.setAttribute('aria-valuetext', Math.round(value) + '% original sprite')
    block.style.setProperty('--reveal', value + '%')
  }
  function change(index) {
    const key = skins[index]
    const version = block.querySelector('.model'),
      original = block.querySelector('.sprite')
    version.src = asset('vr/hangar/miniatures/ships-' + key + '.webp')
    original.src = asset('vr/hangar/reference/' + key + '-ship-noboost2.webp')
    version.alt = names[index] + ' ship in the VR hangar'
    original.alt = 'Original ' + names[index] + ' ship'
    block.querySelector('strong').textContent = names[index]
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(index === j)))
    if (!reduced.matches)
      block.querySelector('.compare').animate(
        [
          { opacity: 0.35, scale: 0.94 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 310 },
      )
  }
  let frame = 0
  const stopScan = () => cancelAnimationFrame(frame)
  function stop() {
    cancelAnimationFrame(frame)
    hold()
  }
  slider.onpointerdown = stop
  slider.oninput = () => {
    stop()
    reveal(+slider.value)
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        stop()
        change(i)
      }),
  )
  change(0)
  reveal(48)
  if (!reduced.matches) {
    const start = performance.now()
    function scan(now) {
      const f = Math.min(1, (now - start) / 6500)
      reveal(48 + 47 * Math.sin(f * Math.PI * 2))
      if (f < 1) frame = requestAnimationFrame(scan)
    }
    frame = requestAnimationFrame(scan)
    cleanup.push(stopScan)
  }
  return stopScan
}

function film(reduced) {
  return `<div class="origin-film">
    <video muted playsinline preload="auto" ${reduced.matches ? '' : 'autoplay loop'} poster="${asset('assets/perigee-gameplay-1920.webp')}" src="${asset(games.perigee.video)}" aria-label="Footage from the original 2D game"></video>
    <button class="reel-toggle" aria-label="Play gameplay footage"></button>
  </div>`
}
function mountFilm(show, hold, cleanup) {
  const video = show.querySelector('video')
  const toggle = show.querySelector('.reel-toggle')
  const sync = () => {
    toggle.textContent = video.paused ? 'Play footage' : 'Pause footage'
    toggle.setAttribute('aria-label', toggle.textContent)
  }
  video.onplay = video.onpause = sync
  sync()
  toggle.onclick = () => {
    const wasPlaying = !video.paused
    hold()
    if (!wasPlaying) video.play().catch(sync)
    else video.pause()
  }
  cleanup.push(() => {
    video.onplay = video.onpause = null
    video.pause()
  })
  return (enabled) => {
    if (enabled) video.play().catch(sync)
    else video.pause()
  }
}
function actions(b, icon) {
  if (b.id === 'models')
    return `<div class="fleet" role="group" aria-label="Ship designs">${skins.map((key, i) => `<button data-skin="${key}" aria-label="${names[i]}"><img src="${asset('vr/hangar/reference/' + key + '-ship-noboost2.webp')}" alt=""></button>`).join('')}</div>`
  const [mode, label] = b.action
  const play =
    mode === 'burn'
      ? `<a class="cta" target="_blank" rel="noopener" href="${games.burn.external}">${icon('play')}${label}</a>`
      : `<button class="cta" data-route="!${mode}">${icon('play')}${label}</button>`
  const extra = b.extra
    ? `<button data-route="${b.id === 'vr' ? '!' : ''}${b.extra[0]}">${b.extra[1]}</button>`
    : `<a href="${games.burn.links[0][1]}" target="_blank" rel="noopener">Watch demo</a>`
  return `<div class="evo-actions">${play}${extra}</div>`
}

export function createEvolution({ pane, panel, icon, reduced, onBeat }) {
  let cleanup = [],
    playing = false,
    current = -1,
    clock,
    stepButton,
    progress,
    saved = 0,
    start = 0
  let syncMedia
  const cancel = () => {
    syncMedia = null
    clearTimeout(clock)
    for (const f of cleanup) f()
    cleanup = []
  }
  function run(enabled, initial = false) {
    clearTimeout(clock)
    if (playing) saved += performance.now() - start
    playing = enabled
    if (!initial || enabled) syncMedia?.(enabled)
    const duration = beats[current].duration
    start = performance.now()
    stepButton.innerHTML = icon(playing ? 'pause' : 'play') + (playing ? 'Pause' : 'Tour')
    stepButton.setAttribute('aria-label', playing ? 'Pause evolution' : 'Continue evolution')
    progress.style.animationPlayState = playing ? 'running' : 'paused'
    if (playing) clock = setTimeout(() => onBeat(beats[current + 1].id, true), Math.max(0, duration - saved))
  }
  function stop() {
    cancel()
    current = -1
    playing = false
    panel.style.removeProperty('--beat')
  }
  let lastWheel = 0
  function show(id, autoplay) {
    cancel()
    current = beats.findIndex((b) => b.id === id)
    const b = beats[current]
    playing = false
    saved = 0
    panel.className = 'evolution'
    panel.style.setProperty('--beat', b.color)
    pane.innerHTML = `<section class="orbit-story" data-scene="${id}">
      <header class="evo-header"><img src="${asset('assets/perigee-logo-original.png')}" alt="Perigee Panic"><span>Evolution</span><button class="film-control"></button></header>
      ${id === 'models' ? artPair() : id === 'evolution' ? film(reduced) : ''}
      <div class="orbit-copy">
        <div class="kicker"><i class="slash"></i>${b.label}</div>
        <h2 id="panelTitle">${b.headline[0]}<em>${b.headline[1]}</em></h2>
        <p>${b.body}</p>
        ${actions(b, icon)}
        ${id === 'one-burn' ? `<a class="source" href="${games.burn.links[1][1]}" target="_blank" rel="noopener">View the Devpost entry</a>` : ''}
      </div>
      <nav class="beat-track" aria-label="Perigee Panic evolution">${beats.map((v, i) => `<button data-beat="${v.id}" aria-current="${i === current ? 'step' : 'false'}" class="${i < current ? 'visited' : ''}"><span>${icon(['retro', 'cube', 'vr', 'burn', 'arcade'][i])}</span>${v.tab}${i === current ? '<i style="--span:' + b.duration + 'ms"></i>' : ''}</button>`).join('')}</nav>
    </section>`
    const view = pane.querySelector('.orbit-story')
    stepButton = view.querySelector('.film-control')
    progress = view.querySelector('.beat-track i')
    stepButton.onclick = () => run(!playing)
    view
      .querySelectorAll('[data-beat]')
      .forEach((button) => (button.onclick = () => onBeat(button.dataset.beat, false)))
    function hold() {
      if (playing) run(false)
    }
    if (id === 'models') {
      const stopScan = compare(view, reduced, hold, cleanup)
      syncMedia = (enabled) => {
        if (!enabled) stopScan()
      }
    }
    if (id === 'evolution') syncMedia = mountFilm(view, hold, cleanup)
    view.querySelectorAll('a').forEach((el) => el.addEventListener('click', hold))
    const advance = (dir) => {
      const next = beats[current + dir]
      if (next) onBeat(next.id, false)
    }
    const keys = (e) => {
      if (!panel.open || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input')) return
      if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault()
        advance(e.key === 'ArrowRight' ? 1 : -1)
      }
    }
    let distance = 0,
      moved = true
    view.onwheel = (e) => {
      if (e.ctrlKey || pane.scrollHeight > pane.clientHeight + 1) return
      e.preventDefault()
      const now = performance.now()
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const gap = now - lastWheel
      lastWheel = now
      if (gap > 180) {
        distance = 0
        moved = false
      }
      if (moved) return
      distance += delta * (e.deltaMode === 0 ? 1 : 24)
      if (Math.abs(distance) >= 55) {
        const direction = Math.sign(distance)
        moved = true
        advance(direction)
      }
    }
    let from
    view.ontouchstart = (e) => {
      from = e.target.closest('input') ? null : e.touches[0]
    }
    view.ontouchend = (e) => {
      if (!from) return
      const end = e.changedTouches[0]
      const dx = end.clientX - from.clientX
      if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - from.clientY) * 1.5)) advance(dx < 0 ? 1 : -1)
      from = null
    }
    const hide = () => {
      if (document.hidden) hold()
    }
    document.addEventListener('keydown', keys)
    document.addEventListener('visibilitychange', hide)
    cleanup.push(
      () => document.removeEventListener('keydown', keys),
      () => document.removeEventListener('visibilitychange', hide),
    )
    run(autoplay, true)
    pane.focus({ preventScroll: true })
  }
  return { show, stop, active: () => current >= 0 }
}
