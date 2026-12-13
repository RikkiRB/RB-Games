import { asset } from './assets.js'

// Independent miniatures built from the game's actual art. No game state, script or solutions are loaded.
const pier = 'BG_DuckPond_Pier',
  house = 'BG_Boathouse_Night'
export const features = [
  {
    id: 'choices',
    tab: 'Choices',
    name: 'Branching choices',
    colour: 0xffbe70,
    body: 'Link each decision to its own scene on the storyboard. Give Clive a choice before he heads out.',
    prompt: 'It looks like rain…',
    actions: ['Wear the coat', 'Leave it behind'],
    lines: ['“Off to the pier. Best keep my deductions dry.”', '“I’ll wait out the rain in here.”'],
    views: [
      [pier, 'Coot_neutral'],
      ['BG_Boathouse_CoatOnCrate', 'Coot_bare_neutral'],
    ],
  },
  {
    id: 'expressions',
    tab: 'Faces',
    name: 'Expressions',
    colour: 0xff8fc3,
    body: 'Give Milly a different portrait for each line. A new expression changes how the player reads her words.',
    prompt: 'Direct Milly’s reaction',
    actions: ['Worried', 'Shocked'],
    lines: ['“You heard that too, didn’t you?”', '“It came from right behind us!”'],
    views: [
      [house, 'Milly_worried'],
      [house, 'Milly_shocked'],
    ],
  },
  {
    id: 'backgrounds',
    tab: 'Scenes',
    name: 'Scene changes',
    colour: 0x9ccaff,
    body: 'Keep Clive on his own layer. Switch the background to take him from the boathouse to the end of the pier.',
    prompt: 'Set the location',
    actions: ['Boathouse', 'Duck Pond Pier'],
    views: [
      [house, 'Coot_neutral'],
      [pier, 'Coot_neutral'],
    ],
  },
  {
    id: 'hotspots',
    tab: 'Hotspots',
    name: 'Hotspots',
    colour: 0x75ecf6,
    body: 'Turn part of an illustration into a place to investigate. Select the paper on the pier to add it to the notebook.',
    views: [
      [pier, 'target'],
      [pier, 'lens'],
    ],
  },
  {
    id: 'clues',
    tab: 'Clues',
    name: 'Clue tracker',
    colour: 0xc9a2ff,
    body: 'Let players look back at what they’ve found. This notebook remembers the paper you pick up at Duck Pond Pier.',
    views: [
      [pier, 'book'],
      [pier, 'entry'],
    ],
  },
]
export const period = Object.fromEntries(
  [
    ...new Set([
      'Coot_blink',
      'Coot_smug',
      ...features.flatMap((f) => f.views.flat()).filter((key) => key.includes('_')),
    ]),
  ].map((k) => [k, 'games/clive/' + k + '.png']),
)

// RB Games' six visual studies from storydev.rbgames.dev/#looks. The menus in the studies are part of the art.
// frame specifies a portion of the illustration without dialogue, for the live sky behind the storyboard.
export const looks = [
  [
    'pixel-quest',
    'Pixel quest',
    'Pocket Quest',
    'Pip at a mossy stone bridge',
    'A tiny hero, a sunlit path and a dialogue box that leaves the next jump in view.',
    '#cafa80',
    '#0a231b',
    [0.02, 0.04, 0.65, 0.56],
    '80% 36%',
  ],
  [
    'clay-mystery',
    'Clay mystery',
    'The Missing Acorn',
    'A fox examining an acorn in a bakery',
    'Warm oven light picks out the marks in the clay. The dialogue sits high to keep the evidence in sight.',
    '#ffbe78',
    '#34170e',
    [0.2, 0.5, 0.75, 0.49],
    '71% 21%',
  ],
  [
    'paper-voyage',
    'Paper voyage',
    'The Lantern Passage',
    'Nia beside a folded paper boat',
    'A river runs between layers of cut paper. A cream dialogue panel picks up the light of Nia’s lantern.',
    '#ffd788',
    '#3a102d',
    [0.2, 0.46, 0.79, 0.53],
    '96% 8%',
  ],
  [
    'urban-courier',
    'Painted city',
    'Night Delivery',
    'A courier with a bicycle on a rainy street',
    'An orange jacket cuts through a rain-soaked street. The dark dialogue panel blends into the shadows.',
    '#ff986b',
    '#082534',
    [0.2, 0.43, 0.79, 0.56],
    '84% 3%',
  ],
  [
    'orbit-guide',
    'Space guide',
    'Welcome to Orbit',
    'An astronaut in a low-poly orbital station',
    'A wide viewport frames a planet. The guide speaks from below, leaving the view into orbit clear.',
    '#9deaff',
    '#131e4d',
    [0.21, 0.01, 0.77, 0.53],
    '84% 28%',
  ],
  [
    'reef-discovery',
    'Mosaic reef',
    'Beneath the Blue',
    'An octopus among coral and stained glass',
    'Light pours through a reef of coloured glass. A deep blue dialogue box gives Professor Ink room to speak.',
    '#70f5e1',
    '#002539',
    [0.01, 0.01, 0.98, 0.55],
    '91% 24%',
  ],
].map(([id, name, title, alt, copy, accent, base, frame, position]) => ({
  id,
  name,
  title,
  alt,
  copy,
  accent,
  base,
  frame,
  position,
  path: 'assets/story-looks/' + id + '.jpg',
}))
export const storyPages = [...features, { id: 'looks', tab: '6 styles', name: 'Six visual styles' }]
const image = (key) => asset(period[key] || key)
const number = (i) => String(i + 1).padStart(2, '0')
const link = (route, label) => `<button data-route="${route}">${label}</button>`
const studio = { look: -1, clue: false, variants: [-1, 0, 0] }
// The floating nodes and the interactive stage read the same in-session choices.
export function currentView(i) {
  const f = features[i]
  const v = studio.variants[i] ?? Number(studio.clue)
  if (f.id === 'choices' && v < 0) return [house, 'Coot_neutral']
  if (f.id === 'choices' && v === 0) return [pier, 'Coot_smug']
  return f.views[v]
}
export function storyTheme(active, space) {
  const look = active && looks[studio.look],
    body = document.body
  if (look) {
    body.dataset.look = look.id
    body.style.setProperty('--hot', look.accent)
    body.style.setProperty('--tone', look.base)
    body.style.setProperty('--world', 'url("' + image(look.path) + '")')
  } else {
    delete body.dataset.look
    for (const prop of ['--hot', '--tone', '--world']) body.style.removeProperty(prop)
  }
  if (active) {
    space?.artDirection(look)
    document.getElementById('looksLink').title = look
      ? 'Current style · ' + look.name
      : 'Explore six StoryDev art styles'
  }
}

function featureStage(f) {
  const [base, actor] = f.views[0],
    [other, reaction] = f.views[1]
  const picture = (key, kind) => `<img class="${kind}" alt="" src="${image(key)}" draggable="false">`
  return `<div class="art-layer">
    ${picture(base, 'scenery')}
    ${f.id === 'choices' ? picture(house, 'scenery opening') : ''}
    ${other !== base ? picture(other, 'scenery swap') : ''}
    ${period[actor] ? picture(actor, 'portrait ' + (actor === reaction ? 'fixed' : 'first')) : ''}
    ${f.id === 'choices' ? picture('Coot_smug', 'portrait smiling') : ''}
    ${period[reaction] && actor !== reaction ? picture(reaction, 'portrait swap') : ''}
    ${f.id === 'hotspots' ? '<button class="target" aria-label="Inspect the paper on the pier" data-collect="true"></button>' : ''}
    ${f.id === 'clues' ? '<div class="journal"><b>Clive’s notebook</b><strong></strong><span></span></div>' : ''}
    </div><div class="scene-line" aria-live="polite"></div>`
}
function styleControls() {
  return `<div class="palette" role="group" aria-label="Choose a StoryDev visual style">${looks
    .map(
      (look, i) =>
        `<button data-look-index="${i}"><i style="background-image:url('${image(look.path)}');background-position:${look.position}"></i>${look.name}</button>`,
    )
    .join('')}</div>`
}
export function featurePage(i) {
  const f = storyPages[i],
    styles = f.id === 'looks'
  if (styles && studio.look < 0) studio.look = 0
  return `<section class="story-show" tabindex="-1" data-mode="${f.id}">
    <div class="air" aria-hidden="true">${Array.from({ length: 28 }, (_, n) => `<i style="left:${(n * 37) % 101}%;animation-delay:-${(n * 7.37) % 13}s;--size:${2 + (n % 5)}px;--life:${7 + (n % 7)}s"></i>`).join('')}</div>
    <div class="studio-head">${link('info', 'StoryDev')}<span>/</span>${styles ? 'Art direction' : 'Clive Coot &nbsp; · &nbsp; Feature demo'}</div>
    <div class="stage" role="group" aria-label="${styles ? 'StoryDev example artwork' : 'Clive Coot scene'}">
      ${styles ? '<button class="art-layer" data-route="!image" aria-label="Enlarge visual study"><img class="study" alt=""></button><div class="study-credit">AI artwork &nbsp; · &nbsp; Visual study</div>' : featureStage(f)}
    </div>
    <section class="direction">
      <div class="scene-index" aria-live="polite"></div>
      <h2 id="panelTitle">${styles ? '' : f.name}</h2>
      <p>${styles ? '' : f.body}</p>
      ${
        styles
          ? styleControls()
          : f.actions
            ? `<h3>${f.prompt}</h3>
        <div class="take">${f.actions.map((action, k) => `<button data-variant="${k}">${action}</button>`).join('')}</div>`
            : '<div class="take investigation"></div>'
      }
      <div class="studio-actions">${styles ? '<button data-reset-look>Reset style</button>' : link('!clive', 'Play Clive')}${link('platforms', 'Get StoryDev')}</div>
    </section>
    <nav class="story-path" aria-label="StoryDev examples">
      ${storyPages.map((p, j) => `<button data-route="${p.id}" aria-current="${i === j ? 'page' : 'false'}" aria-label="${p.name}"><i></i>${p.tab}</button>`).join('')}
    </nav>
  </section>`
}

function updateStyle(show, space) {
  const i = studio.look,
    look = looks[i]
  storyTheme(true, space)
  const art = show.querySelector('.study')
  const previous = art.getAttribute('src')
  if (previous && previous !== image(look.path) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // At most one outgoing image, even while swiping through looks quickly.
    show.querySelector('.outgoing')?.remove()
    const old = art.cloneNode()
    old.className = 'outgoing'
    old.alt = ''
    art.after(old)
    old.onanimationend = () => old.remove()
  }
  art.src = image(look.path)
  art.alt = look.alt
  show.querySelector('.scene-index').textContent = 'Style ' + number(i) + ' / 06   ·   ' + look.name
  show.querySelector('h2').textContent = look.title
  show.querySelector('p').textContent = look.copy
  for (const b of show.querySelectorAll('[data-look-index]'))
    b.setAttribute('aria-pressed', String(+b.dataset.lookIndex === i))
}
function updateFeature(show, i, space) {
  space?.updateStoryboard()
  const f = features[i],
    mode = f.id,
    v = studio.variants[i] ?? Number(studio.clue)
  show.dataset.variant = String(v)
  const stage = show.querySelector('.stage')
  const bg = image(currentView(i)[0])
  show.style.setProperty('--set', 'url("' + bg + '")')
  show.querySelector('.scene-index').textContent = 'Feature ' + number(i) + ' / 05'
  for (const b of show.querySelectorAll('[data-variant]'))
    b.setAttribute('aria-pressed', String(+b.dataset.variant === v))
  const line = stage.querySelector('.scene-line')
  if (f.actions) {
    line.textContent = v < 0 ? 'What should Clive do?' : (f.lines || f.actions)[v]
  } else if (mode === 'hotspots') {
    line.textContent = studio.clue ? 'Paper added to the notebook' : 'Duck Pond Pier'
    const target = stage.querySelector('.target')
    target.setAttribute('aria-label', studio.clue ? 'Open notebook' : 'Inspect the paper on the pier')
    show.querySelector('.take').innerHTML = studio.clue
      ? link('clues', 'Open notebook')
      : '<button data-collect="true">Inspect paper</button>'
  } else {
    line.textContent = studio.clue ? '1 clue collected' : 'No clues collected'
    const journal = stage.querySelector('.journal')
    journal.querySelector('strong').textContent = studio.clue ? '01   /   Folded paper' : 'No entries yet'
    journal.querySelector('span').textContent = studio.clue
      ? 'Found on the boards at Duck Pond Pier.'
      : 'Investigate the pier to record a clue.'
    show.querySelector('.take').innerHTML = studio.clue
      ? '<button data-collect="false">Clear notebook</button>'
      : link('hotspots', 'Look for a clue')
  }
}
export function mountStory(pane, i, space, go) {
  const show = pane.querySelector('.story-show'),
    styles = storyPages[i].id === 'looks'
  const draw = () => (styles ? updateStyle(show, space) : updateFeature(show, i, space))
  draw()
  show.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-route')) return
    const { lookIndex, variant, collect, resetLook } = button.dataset
    if (resetLook != null) {
      studio.look = -1
      storyTheme(true, space)
      pane.closest('dialog').close()
      return
    }
    if (lookIndex != null) studio.look = +lookIndex
    else if (variant != null) studio.variants[i] = +variant
    else if (collect != null) {
      if (studio.clue && collect === 'true') {
        go('clues')
        return
      }
      studio.clue = collect === 'true'
    }
    draw()
    if (!button.isConnected) show.querySelector('.take button')?.focus({ preventScroll: true })
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const stage = show.querySelector('.stage')
  show.onpointermove = (e) => {
    if (e.pointerType !== 'mouse' || motion.matches) return
    stage.style.setProperty('--rx', (0.5 - e.clientY / innerHeight) * 4 + 'deg')
    stage.style.setProperty('--ry', (e.clientX / innerWidth - 0.65) * 6 + 'deg')
  }
  // The keyboard and swipe controls act within the module, without triggering a flight.
  function step(dir) {
    if (styles) {
      studio.look = (studio.look + dir + looks.length) % looks.length
      draw()
      show.querySelector('[aria-pressed="true"]').focus({ preventScroll: true })
    } else go(storyPages[(i + dir + storyPages.length) % storyPages.length].id)
  }
  show.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || e.metaKey || e.altKey || e.ctrlKey) return
    e.preventDefault()
    step(e.key === 'ArrowRight' ? 1 : -1)
  }
  let touch
  stage.ontouchstart = (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null
  }
  stage.ontouchend = (e) => {
    const end = e.changedTouches[0]
    if (!touch || !end) return
    const dx = end.clientX - touch.clientX,
      dy = end.clientY - touch.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) step(dx < 0 ? 1 : -1)
    touch = null
  }
}
