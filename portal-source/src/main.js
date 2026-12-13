import { asset, portable } from './assets.js'
import { catalog, sectors, games } from './catalog.js'
import { createSpace } from './space.js'
import { flight, controls } from './flight.js'
import { features, featurePage, mountStory, storyPages, storyTheme } from './story.js'
import { chapter } from './chapters.js'
import { createEvolution, isEvolution } from './evolution.js'
import { createArcade } from './arcade.js'
const $ = (id) => document.getElementById(id)
if (portable)
  document.documentElement.style.setProperty('--scene', 'url(' + asset('assets/art/orbit-sky.webp') + ')')
const shapes = {
  pause: '<path fill="currentColor" d="M5 4h4v16H5zM15 4h4v16h-4z"/>',
  retro: 'M3 4h18v13H3zM7 20h10M8 9v1m8-1v1M9 13h6',
  cube: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  arcade: 'M4 3h16v3l-2 8 2 3v4H4v-4l2-3-2-8zM4 6h16M6 14h12M4 17h16M8 11V9m5 2h.5m2-2h.5',
  evolution: '<circle cx="12" cy="12" r="9.5"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>',
  play: '<path d="M5 3v18l15-9z" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v.5"/>',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  shrink: 'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6',
  close: 'M5 5l14 14m0-14L5 19',
  prev: 'M14 5l-7 7 7 7',
  next: 'M10 5l7 7-7 7',
  Games:
    'M8 5h8q4 0 5 5l1.5 7q.5 4-3 3l-4-4H8.5l-4 4q-3.5 1-3-3L3 10q1-5 5-5z M6 10.5h5m-2.5-2.5v5m7-1h.2m2-3h.2',
  Software: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  Services: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/>',
  Studio:
    '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="12" ry="3" transform="rotate(-35 12 12)"/>',
  perigee:
    'M9 16c-1-1 0-5 3-8s6-5 10-6c-1 5-2 7-6 11s-6 4-7 3z M9 10L3 9l2-2 8-1 M14 16l1 5 2-2 1-8M6 17l-4 4m5-1-2 2',
  mechanic: 'M12 2v3M4 6h16v13H4zM8 11v1m8-1v1M9 16h6M2 10v5m20-5v5',
  clive: 'M3 19h18M5 18l2-12 5 2 5-2 2 12M6 14h12',
  burn: 'M12 2c1 6-7 8-7 14a7 7 0 0014 0c0-3-1-5-3-7l-2 4z',
  vr: 'M3 7q9-2 18 0l1 10q-4 4-10-2-6 6-10 2zM7 11h2m6 0h2',
  storydev: 'M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15',
  desk: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-10 0v2h2v-2',
  focus: '<circle cx="10" cy="10" r="7"/><path d="M15 15l7 7M7 10h6m-3-3v6"/>',
  external: 'M5 19L19 5M6 5h13v13',
  email: 'M2 4h20v16H2zM2 5l10 8L22 5',
}
function icon(name) {
  const d = shapes[name] || shapes.Services
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24">' +
    (d.startsWith('<') ? d : '<path d="' + d + '"/>') +
    '</svg>'
  )
}
const panel = $('panel'),
  pane = $('pane'),
  player = $('player'),
  canvas = $('webgl'),
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
// Old bookmarks land on the spoiler-free feature reveal.
if (/^#(storydev\/node-\d+|train|midnight)(\/.*)?$/.test(location.hash))
  history.replaceState(null, '', '#storydev')
const redirects = {
  '#orbit': '#perigee',
  '#one-burn': '#perigee/one-burn',
  '#contact': '#studio/contact',
  '#games-select': '#perigee',
  '#games': '#perigee',
  '#software': '#storydev',
  '#about': '#studio/about',
}
function normaliseLink() {
  const hash = location.hash
  const destination =
    redirects[hash] ||
    (/^#vr(?:\/|$)/.test(hash) ? '#perigee/vr' : /^#burn(?:\/|$)/.test(hash) ? '#perigee/one-burn' : null)
  if (destination) history.replaceState(null, '', destination)
}
normaliseLink()
const preferences = $('flightPreferences')
const current = () =>
  Math.max(
    0,
    catalog.findIndex((item) => item.id === location.hash.slice(1).split('/')[0]),
  )
let index = current(),
  auto = false,
  timer,
  lock = false,
  audio,
  gain,
  sound = false,
  space
const arcade = createArcade({
  $,
  icon,
  reduced,
  play: () => launch(),
  isBusy: () => lock || player.open || panel.open,
})
const evolution = createEvolution({
  pane,
  panel,
  icon,
  reduced,
  onBeat(id, advance) {
    if (id === 'arcade') {
      arcade.select('perigee')
      travel(catalog.findIndex((p) => p.id === 'arcade'))
    } else details(id, false, advance)
  },
})
const two = (n) => String(n).padStart(2, '0')
function listenAudio() {
  if (!audio) {
    audio = new AudioContext()
    gain = audio.createGain()
    gain.gain.value = 0
    gain.connect(audio.destination)
    for (const [j, hz] of [55, 82.4, 110.2, 164.8, 220, 329.6, 440.4].entries()) {
      const o = audio.createOscillator(),
        lfo = audio.createOscillator(),
        m = audio.createGain(),
        amp = audio.createGain()
      o.frequency.value = hz
      lfo.frequency.value = 0.037 + 0.014 * j
      m.gain.value = 0.032
      amp.gain.value = 0.05
      lfo.connect(m).connect(amp.gain)
      o.connect(amp).connect(gain)
      o.start()
      lfo.start()
    }
  }
  audio.resume()
  sound = !sound
  $('sound').setAttribute('aria-pressed', String(sound))
  $('audioText').textContent = sound ? 'Sound on' : 'Sound off'
  volume()
}
function volume() {
  if (gain)
    gain.gain.setTargetAtTime(
      sound && !player.open && !document.hidden && !pane.querySelector('video:not([data-paused])') ? 0.55 : 0,
      audio.currentTime,
      0.12,
    )
}
function whoosh() {
  if (!audio || !sound) return
  const now = audio.currentTime,
    buffer = audio.createBuffer(1, audio.sampleRate * 3.2, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = audio.createBufferSource(),
    filter = audio.createBiquadFilter(),
    amp = audio.createGain()
  src.buffer = buffer
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(130, now)
  filter.frequency.exponentialRampToValueAtTime(1800, now + 1.1)
  filter.frequency.exponentialRampToValueAtTime(70, now + 3.12)
  amp.gain.setValueAtTime(0, now)
  amp.gain.linearRampToValueAtTime(0.32, now + 1.1)
  amp.gain.linearRampToValueAtTime(0, now + 3.1)
  src.connect(filter).connect(amp).connect(gain)
  src.start()
}
try {
  space = createSpace(canvas, (id) => details(id))
} catch (error) {
  canvas.hidden = true
  console.warn('Using still artwork', error)
}
canvas.addEventListener('webglcontextlost', () => {
  space?.pause(true)
  space = null
  canvas.hidden = true
  render()
})
function render() {
  const item = catalog[index]
  $('hero').inert = false
  $('prev').title = 'Previous · ' + catalog[(index + catalog.length - 1) % catalog.length].name
  $('next').title = 'Next · ' + catalog[(index + 1) % catalog.length].name
  document.body.dataset.id = item.id
  document.documentElement.style.setProperty('--hot', item.colour)
  requestAnimationFrame(alignArrows)
  document.title = item.name + ' — RB Games'
  $('title').style.transform = ''
  $('title').innerHTML = item.title.map((l) => '<span>' + l + '</span>').join(' ')
  $('category').textContent = sectors[item.sector]
  $('genre').textContent = item.genre
  $('desc').textContent = item.desc
  const action = item.action || 'Play game'
  $('launch').innerHTML =
    icon(item.game || item.demo ? 'play' : item.id === 'studio' ? 'email' : item.id) + action
  $('inspect').innerHTML = icon('info') + (item.more || (item.sector ? 'Details' : 'Game info'))
  if (item.id === 'storydev') {
    $('inspect').innerHTML = icon('play') + 'Play Clive'
    $('toolsLink').hidden = false
  } else $('toolsLink').hidden = true
  $('family').hidden = item.id !== 'perigee'
  if (item.id === 'perigee') $('inspect').innerHTML = icon('evolution') + 'Watch evolution'
  arcade.display(item.id === 'arcade')
  space?.pause(item.id === 'arcade')
  $('storyLinks').hidden = item.id !== 'storydev'
  storyTheme(item.id === 'storydev', space)
  $('index').textContent = two(index + 1)
  $('total').textContent = two(catalog.length)
  ;[...$('dock').children].forEach((el, k) => el.setAttribute('aria-current', String(item.sector === k)))
  if (!space && item.id !== 'arcade') {
    $('sky').style.backgroundImage = 'url(' + asset('assets/stills/' + item.id + '.webp') + ')'
  }
}
function alignArrows() {
  const top = $('hero').offsetTop
  if (!document.body.classList.contains('travel'))
    document.documentElement.style.setProperty('--arrows', Math.round(top + 7) + 'px')
}
new ResizeObserver(alignArrows).observe($('hero'))
document.fonts.ready.then(alignArrows)
addEventListener('resize', alignArrows)
$('hero').addEventListener('transitionend', alignArrows)

let route = '',
  returnTo = '',
  direction = 1
const locationPage = () => location.hash.split('/')[1] || ''
function address(id = '', replace = false) {
  const hash = '#' + catalog[index].id + (id ? '/' + id : '')
  if (location.hash === hash) return
  try {
    if (replace) history.replaceState(null, '', hash)
    else history.pushState(null, '', hash)
  } catch {
    location.hash = hash
  }
}
function schedule() {
  clearTimeout(timer)
  $('tour').innerHTML = icon(auto ? 'close' : 'play') + '<span>' + (auto ? 'Stop' : 'Tour') + '</span>'
  $('tour').setAttribute('aria-pressed', String(auto))
  $('tour').setAttribute('aria-label', auto ? 'Stop guided flight' : 'Start guided flight')
  if (auto && !lock && !player.open && !panel.open && !document.hidden)
    timer = setTimeout(() => travel(index + 1, true), 9000)
}
function arrive() {
  space?.change(index, true)
  lock = false
  render()
  requestAnimationFrame(alignArrows)
  if (route) details(route, true)
  if (catalog[index].id === 'arcade') auto = false
  schedule()
}
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || lock || panel.open || player.open || reduced.matches) return
  const x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5
  $('title').style.transform =
    'rotateY(' + -6 * x + 'deg) rotateX(' + 6 * y + 'deg) translate3d(' + -9 * x + 'px,' + -7 * y + 'px,0)'
})
const flightPath = flight({ space: () => space, arrive })
function travel(i, touring = false, pop = false, page = '') {
  if (player.open) return
  if (lock) {
    route = ''
    flightPath.finish()
  }
  endEvolution()
  auto = touring
  route = page
  panel.close()
  space?.inspect(false)
  direction = i < index ? -1 : 1
  i = (i + catalog.length) % catalog.length
  const changed = i !== index
  index = i
  if (!pop) address(page)
  if (!changed || reduced.matches) {
    arrive()
    return
  }
  lock = true
  schedule()
  space?.pause(false)
  space?.change(i, false, direction)
  whoosh()
  flightPath.start(catalog[i], direction, false)
}
function step(dir) {
  if (lock && !flightPath.intro && dir === direction) {
    flightPath.boost()
    return
  }
  travel(index + dir)
}
function tour() {
  auto = !auto
  panel.close()
  if (auto) travel(index + 1, true)
  else schedule()
}
$('tour').onclick = tour
function openPane(isMap) {
  clearTimeout(timer)
  panel.className = isMap ? 'map' : ''
  if (!panel.open) panel.showModal()
  pane.scrollTop = 0
  ;(pane.querySelector('.story-show') || pane).focus({ preventScroll: true })
  space?.inspect(!isMap)
}
function map() {
  if (lock) flightPath.finish()
  pane.innerHTML =
    '<div class="map-title">RB Games &nbsp; / &nbsp; No Rules. Just Games.</div><h2 id="panelTitle">Flight map</h2><div class="map-list">' +
    sectors
      .map(
        (s, k) =>
          '<section><h3>' +
          s +
          '</h3>' +
          catalog
            .map((p, i) =>
              p.sector === k
                ? '<button class="stop" aria-current="' +
                  (i === index) +
                  '" data-stop="' +
                  i +
                  '"><small>' +
                  two(i + 1) +
                  '</small>' +
                  icon(p.id === 'studio' ? 'Studio' : p.id) +
                  p.name +
                  '</button>'
                : '',
            )
            .join('') +
          '</section>',
      )
      .join('') +
    '</div><button id="autofly">' +
    (auto ? 'Stop guided flight' : icon('play') + 'Start guided flight') +
    '</button>'
  pane.querySelectorAll('[data-stop]').forEach((b) => (b.onclick = () => travel(+b.dataset.stop)))

  pane.append(preferences)
  preferences.hidden = false
  $('autofly').onclick = tour
  openPane(true)
}
function endEvolution() {
  if (!evolution.active()) return
  evolution.stop()
  space?.edition('perigee')
  if (!space) $('sky').style.backgroundImage = 'url(' + asset('assets/stills/perigee.webp') + ')'
}
function details(id = 'info', pop = false, advance = false) {
  if (lock || player.open) return
  route = id
  if (!pop) address(id, advance && evolution.active())
  if (catalog[index].id === 'perigee' && isEvolution(id)) {
    auto = false
    schedule()
    openPane(false)
    space?.inspect(false)
    const scene = id === 'one-burn' ? 'burn' : id === 'vr' ? 'vr' : 'perigee'
    space?.edition(scene)
    space?.pause(scene === 'perigee')
    if (!space) $('sky').style.backgroundImage = 'url(' + asset('assets/stills/' + scene + '.webp') + ')'
    evolution.show(id, advance)
    volume()
    return
  }
  endEvolution()
  const node = storyPages.findIndex((f) => f.id === id)
  if (catalog[index].id === 'storydev' && node >= 0) {
    pane.innerHTML = featurePage(node)
    openPane(false)
    panel.className = 'branch'
    space?.inspect(false)
    mountStory(pane, node, space, details)
    space?.pause(true)
    volume()
    return
  }
  space?.pause(catalog[index].id === 'arcade')
  const data = chapter(catalog[index], id)
  pane.innerHTML = data.html
  if ($('go')) $('go').innerHTML = $('launch').innerHTML
  openPane(false)
  space?.inspect(true, data.picture)
  const movie = pane.querySelector('video')
  if (movie) {
    movie.dataset.paused = 'true'
    movie.onplaying = () => {
      delete movie.dataset.paused
      volume()
    }
    movie.onpause = () => {
      movie.dataset.paused = 'true'
      volume()
    }
  }
  volume()
}
pane.onclick = (e) => {
  const dest = e.target.closest('button')?.dataset.route
  if (!dest) return
  if (dest.startsWith('#')) {
    const [id, page] = dest.slice(1).split('/')
    travel(
      catalog.findIndex((p) => p.id === id),
      false,
      false,
      page,
    )
  } else if (dest.startsWith('!')) launch(dest.slice(1))
  else details(dest, false, dest === 'evolution' && !reduced.matches)
}
function launch(mode = 'launch') {
  if (lock || player.open) return
  auto = false
  schedule()
  const home = catalog[index]
  const p = mode === 'vr' ? games.vr : home.id === 'arcade' && mode === 'launch' ? arcade.current() : home
  if (p.external) {
    window.open(p.external, '_blank', 'noopener,noreferrer')
    return
  }
  const extras = {
    quest: [games.vr.capture, 'Perigee Panic · Meta Quest gameplay', 'img'],
    movie: [p.movie, 'Ten worlds. One StoryDev.', 'video'],
    image: [pane.querySelector('.media, .study')?.src, $('panelTitle')?.textContent, 'img'],
    clive: ['games/clive/', 'Clive Coot: A Bald-Faced Lie', 'iframe'],
  }
  const [url, title, type] = extras[mode] || [
    p.game || (p.demo && p.video),
    p.name,
    p.demo ? 'video' : 'iframe',
  ]
  if (!url) {
    const page = {
      services: 'info',
      studio: 'contact',
      desk: 'desk-tour',
      storydev: features[0].id,
    }[p.id]
    details(page)
    return
  }
  if (portable && location.protocol === 'file:' && type === 'iframe') {
    localGame(title)
    return
  }
  returnTo = panel.open ? route : ''
  const src = asset(url)
  endEvolution()
  panel.close()
  player.showModal()
  if (home.id === 'arcade' && mode === 'launch') arcade.enter(player)
  volume()
  space?.pause(true)
  $('mount').classList.add('starting')
  $('playerTitle').textContent = title
  $('direct').href = src
  $('direct').hidden = type !== 'iframe'
  const child = document.createElement(type)
  if (type === 'video') child.controls = child.autoplay = child.playsInline = true
  if (type === 'img') {
    child.alt = title
    child.onclick = () => player.close()
  }
  if (type === 'iframe') {
    if (p.id === 'perigee' && mode === 'launch') child.id = 'game-frame'
    child.title = title
    child.allow = 'fullscreen; autoplay; gamepad; xr-spatial-tracking'
  }
  child.addEventListener(
    type === 'video' ? 'playing' : 'load',
    () => $('mount').classList.remove('starting'),
    { once: true },
  )
  child.src = src
  $('mount').replaceChildren(child)
  child.focus()
}
function localGame(title) {
  openPane(false)
  pane.innerHTML =
    '<div class="map-title">Local game player</div><h2 id="panelTitle"></h2><p>To play this build inside the flight, open <strong>Start RB Games.cmd</strong> on Windows or <strong>Start RB Games.command</strong> on macOS in your full edition. Both use Python 3. You can also run <strong>py start.py</strong> on Windows or <strong>python3 start.py</strong> on Mac or Linux. The full portal opens in your browser.</p><div class="links"><button data-route="info">Back to details</button></div>'
  $('panelTitle').textContent = title
}
async function toggleFull(el) {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await el.requestFullscreen()
  } catch {
    el.querySelector('video')?.webkitEnterFullscreen?.()
  }
}
function fsState() {
  for (const id of ['fullscreen', 'expand']) {
    const b = $(id)
    b.innerHTML = icon(document.fullscreenElement ? 'shrink' : 'expand')
    b.title = document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen'
    b.setAttribute('aria-label', b.title)
    if (!document.fullscreenEnabled) b.style.display = 'none'
  }
}
$('dock').innerHTML = sectors.map((s) => '<button>' + icon(s) + s + '</button>').join('')
;[...$('dock').children].forEach(
  (el, k) => (el.onclick = () => travel(catalog.findIndex((p) => p.sector === k))),
)
for (const id of ['prev', 'next']) {
  $(id).innerHTML = icon(id)
  $(id).onclick = () => travel(index + (id === 'prev' ? -1 : 1))
}
$('home').onclick = () => travel(0)
$('scroll').onclick = () => travel(index + 1)
$('menu').onclick = map
$('sound').onclick = listenAudio
$('inspect').onclick = () => {
  const id = catalog[index].id
  if (id === 'perigee') details('evolution', false, !reduced.matches)
  else if (id === 'storydev') launch('clive')
  else if (id === 'arcade') arcade.next()
  else details(id === 'services' ? 'contact' : 'info')
}
$('family').onclick = (e) => {
  const chapter = e.target.closest('button')?.dataset.chapter
  if (chapter) details(chapter)
}
$('looksLink').onclick = () => details('looks')
$('toolsLink').onclick = () => details()
$('launch').onclick = () => launch()
$('fullscreen').onclick = () => toggleFull(document.documentElement)
$('expand').onclick = () => toggleFull(player)
document.addEventListener('fullscreenchange', fsState)
fsState()
panel.querySelector('.close').innerHTML = icon('close')
panel.querySelector('.close').onclick = () => panel.close()
panel.onclick = (e) => {
  if (e.target !== panel) return
  panel.close()
}
panel.onclose = () => {
  if (panel.open) return
  endEvolution()
  pane.replaceChildren()
  if (!player.open) space?.pause(!lock && catalog[index].id === 'arcade')
  space?.inspect(false)
  if (!player.open && !lock && route) {
    route = ''
    address()
  }
  volume()
  schedule()
}
$('exit').onclick = () => player.close()
player.onclose = () => {
  if (document.fullscreenElement === player) document.exitFullscreen()
  arcade.exit(player)
  $('mount').replaceChildren()
  $('account').hidden = true
  space?.pause(!lock && catalog[index].id === 'arcade')
  volume()
  if (returnTo && returnTo === locationPage()) details(returnTo, true)
  else $('launch').focus()
  returnTo = ''
  schedule()
}
$('account').querySelector('button').onclick = () => ($('account').hidden = true)
addEventListener('message', (e) => {
  if (e.origin !== location.origin || !player.open || e.source !== $('mount').firstChild?.contentWindow)
    return
  if (['storydev.privacy', 'storydev.credits'].includes(e.data?.info)) {
    returnTo = e.data.info
    address(returnTo)
    player.close()
  }
  if (['RB_WEB_RESTORE', 'RB_WEB_BUY'].includes(e.data?.type)) $('account').hidden = false
})
addEventListener('popstate', () => {
  normaliseLink()
  if (player.open) {
    returnTo = ''
    player.close()
  }
  if (current() === index && locationPage() === route) return
  travel(current(), false, true, locationPage())
})
document.addEventListener('visibilitychange', () => {
  schedule()
  volume()
  space?.pause(
    player.open ||
      document.hidden ||
      (!lock && catalog[index].id === 'arcade') ||
      (panel.open && (panel.classList.contains('branch') || ['evolution', 'models'].includes(route))),
  )
})

controls({
  step,
  blocked: () => player.open || panel.open,
  travelling: () => lock && !flightPath.intro,
  boost: () => flightPath.boost(),
  stop: () => {
    auto = false
    if (lock) flightPath.finish()
    schedule()
  },
})
addEventListener('keydown', (e) => {
  if (!player.open && !panel.open && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'm') map()
})
render()
schedule()
space?.change(index, true)
if (locationPage()) details(locationPage(), true, locationPage() === 'evolution' && !reduced.matches)
else if (!location.hash && !reduced.matches) {
  lock = true
  flightPath.start(catalog[index], 1, true)
}
