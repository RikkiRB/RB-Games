import { articles } from './articles.js'
import { asset } from './assets.js'

const email = ['Email Rik', 'mailto:rikki@rbgames.dev']
const beta = [
  'Request early access',
  'mailto:dev@rbgames.dev?subject=Release%20Desk%20early%20access%20request',
]
const clive = ['Play Clive Coot', '!clive']
const inside = ['Try StoryDev features', '#storydev/choices']
const looks = ['Six visual styles', '#storydev/looks']
const story = ['Visit StoryDev', '#storydev']
const services = ['All services', '#services/info']
const contact = ['Project enquiry', 'contact']
const desktop = ['Desktop · itch.io', 'https://rb-games.itch.io/storydev-vn']
const ios = ['iPhone & iPad · App Store', 'https://apps.apple.com/app/id6840199727']
const choices = {
  arcade: [
    ['Play in the arcade', '#arcade'],
    ['Perigee Panic', '#perigee'],
    ['Mechanic Panic', '#mechanic'],
    ['Clive Coot', '#clive'],
  ],
  perigee: [
    ['Watch the evolution', 'evolution'],
    ['Meta Quest', 'vr'],
    ['One Burn', 'one-burn'],
    ['Player guides', 'guides'],
    ['Game support', 'perigee-panic-support-privacy'],
    ['Privacy', 'perigee-panic-privacy'],
  ],
  mechanic: [['Meet the developer', '#studio/about']],
  clive: [inside, looks, story],
  storydev: [
    ['Tour the creator', 'creator'],
    inside,
    looks,
    ['Downloads & pricing', 'platforms'],
    ['Interactive training', 'training'],
    ['Watch the trailer', '!movie'],
    clive,
    ['Licence & support', 'support'],
  ],
  desk: [
    ['Tour the beta', 'desk-tour'],
    ['Pilot guide', 'pilot'],
    ['Beta FAQ', 'beta'],
    beta,
    ['Terms', 'desk.terms'],
    ['Privacy', 'desk.privacy'],
  ],
  focus: [['More software', '#storydev'], contact],
  services: [
    ['Websites', 'websites'],
    ['Game development', 'game-development'],
    ['Interactive training', 'training'],
    ['AI integration', 'ai-integration'],
    ['IT automation', 'it-automation'],
    ['Google Workspace', 'google-workspace'],
    contact,
  ],
  studio: [
    ['About Rik', 'about'],
    ['Studio updates', 'updates'],
    ['Griddle Me This', 'griddle'],
    ['Player guides', '#perigee/guides'],
    ['Privacy & support', 'privacyHub'],
    contact,
  ],
}
const pages = {
  guides: [
    'Player guides',
    [
      ['Staying in orbit', 'orbit'],
      ['Gravity, pickups & cosmetics', 'hangar'],
      ['Browser & Android', 'mobile'],
      ['About the author', '#studio/author'],
      ['Web player privacy', 'play_privacy'],
    ],
  ],
  orbit: [
    'Staying in orbit',
    [
      ['More guides', 'guides'],
      ['Gravity & pickups', 'hangar'],
    ],
  ],
  hangar: ['Gravity & pickups', [['More guides', 'guides']]],
  mobile: ['Browser & Android', [['More guides', 'guides']]],
  mission: [
    'Daily rescue',
    [
      [
        'Launch on Reddit',
        'https://www.reddit.com/r/perigee_one_burn_dev/comments/1y3j089/perigee_panic_one_burn_daily_orbital_rescue/',
      ],
      ['Fly Perigee Panic here', '#perigee'],
    ],
    null,
    'Choose a launch angle and use one burn to send the rescue ship around Earth. You have four nudges to correct its path. Reddit runs the daily challenge and stores your pilot identity and shared distress beacons.',
  ],
  creator: [
    'Storyboard',
    [
      ['Script editor', 'script'],
      ['Project settings', 'project'],
      looks,
      clive,
      ['Downloads & pricing', 'platforms'],
    ],
    'storydev-storyboard.webp',
  ],
  script: [
    'Script editor',
    [['Storyboard', 'creator'], ['Project settings', 'project'], ['Training example', 'training'], clive],
    'script.webp',
  ],
  project: [
    'Project settings',
    [
      ['Storyboard', 'creator'],
      looks,
      ['Interactive training', 'training'],
      ['Downloads & pricing', 'platforms'],
    ],
    'project.webp',
  ],
  platforms: ['Get StoryDev', [desktop, ios, ['Licence', 'storydev.licence'], ['Support', 'support']]],
  support: [
    'Licence & support',
    [
      ['Licence', 'storydev.licence'],
      ['Privacy', 'storydev.privacy'],
      ['Delete account', 'storydev.delete-account'],
      ['Credits', 'storydev.credits'],
      ['Affiliates', 'storydev.affiliates'],
      ['Legal notice', 'storydev.imprint'],
      ['Email support', 'mailto:dev.outpost503@passinbox.com'],
    ],
    null,
    'For help with StoryDev, include your device, the app version and what happened when you tried to preview or export your project.',
  ],
  training: [
    'Interactive training',
    [
      ['View the script', '#storydev/script'],
      ['View sample report', 'storydev.reports_workplace-safety'],
      ['Course design', 'reports'],
      ['Editions', '#storydev/platforms'],
      contact,
    ],
    'storydev-storyboard.webp',
  ],
  reports: [
    'Courses & reports',
    [['Training example', 'training'], ['Sample report', 'storydev.reports_workplace-safety'], contact],
  ],
  'storydev.reports_workplace-safety': [
    'Workplace safety report',
    [
      ['Training example', 'training'],
      ['View the script', '#storydev/script'],
      ['Course design', 'reports'],
    ],
  ],
  'desk-tour': [
    'Product profile',
    [['Asset library', 'library'], ['Release guide', 'release'], ['Pilot', 'pilot'], beta],
    'product-profile.png',
  ],
  library: [
    'Asset library',
    [['Release guide', 'release'], ['Product profile', 'desk-tour'], beta],
    'asset-library.png',
    'Check artwork for duplicates and keep store images with the listing drafts they belong to. Select a destination to review the assets before you send a build.',
  ],
  release: [
    'Release guide',
    [['Apple distribution', 'apple'], ['Pilot', 'pilot'], beta],
    'release-guide.png',
  ],
  apple: [
    'Apple distribution',
    [['Pilot', 'pilot'], beta],
    'apple-distribution.png',
    'Review the signed build and its destination before the handoff. Apple processes the upload and makes the review decision.',
  ],
  pilot: [
    'Perigee Panic pilot',
    [['Release guide', 'release'], ['Beta FAQ', 'beta'], beta],
    'release-desk.png',
  ],
  beta: ['Private beta', [beta, ['Terms', 'desk.terms'], ['Privacy', 'desk.privacy']]],
  websites: [
    'Websites',
    [contact, ['See the games', '#perigee'], services],
    null,
    'A playable launch page, a product walkthrough or an interactive studio portfolio starts with one decision. What should the visitor be able to do first? Bring your existing site, artwork, trailers or browser build and tell Rik which devices your audience uses.',
  ],
  'game-development': ['Game development', [contact, ['Play Mechanic Panic', '#mechanic'], inside, services]],
  'ai-integration': ['AI integration', [contact, story, services]],
  'google-workspace': ['Google Workspace', [contact, ['IT automation', 'it-automation'], services]],
  'it-automation': ['IT automation', [contact, ['See Release Desk', '#desk'], services]],
  about: [
    'Rikki Robertson-Brown',
    [['Author profile', 'author'], ['Explore services', '#services/info'], contact],
  ],
  author: [
    'About the author',
    [['Player guides', '#perigee/guides'], ['Updates', 'updates'], inside, clive, contact],
  ],
  updates: [
    'Studio updates',
    [story, looks, clive, ['Player guides', '#perigee/guides'], ['Explore VR', '#perigee/vr']],
  ],
  griddle: [
    'Griddle Me This',
    [
      ['Follow on itch.io', 'https://rb-games.itch.io/griddle-me-this'],
      ['Explore games', '#perigee'],
    ],
    'griddle-me-this.webp',
    'Coming soon from RB Games.',
  ],
  contact: [
    'Get in touch',
    [email, ['LinkedIn', 'https://www.linkedin.com/in/rikkirobertsonbrown/'], services],
    null,
    'Email rikki@rbgames.dev for projects, publishing and collaborations. For a project enquiry, include what you want to make, who will use it and the devices it needs to run on.',
  ],
  privacyHub: [
    'Privacy & support',
    [
      ['Live website', 'website-privacy'],
      ['Perigee Panic', 'perigee-panic-privacy'],
      ['Web player', 'play_privacy'],
      ['Game support', 'perigee-panic-support-privacy'],
      ['Sig Folio privacy policy', 'privacy'],
      ['StoryDev', '#storydev/support'],
      ['Release Desk', '#desk/desk.privacy'],
      email,
    ],
    null,
    'These notices describe the live studio sites and games. The showcase itself does not install the live website analytics tracker.',
  ],
}
const labels = {
  'storydev.licence': 'StoryDev licence',
  'storydev.credits': 'StoryDev credits',
  'storydev.privacy': 'StoryDev privacy',
  'storydev.delete-account': 'Delete your account',
  'storydev.imprint': 'Legal notice',
  'storydev.affiliates': 'StoryDev affiliates',
  'desk.terms': 'Beta terms',
  'desk.privacy': 'Release Desk privacy',
  'perigee-panic-privacy': 'Perigee Panic privacy',
  'perigee-panic-support-privacy': 'Game support',
  play_privacy: 'Web player privacy',
  'website-privacy': 'Live website privacy',
  privacy: 'Sig Folio privacy',
}
for (const [id, title] of Object.entries(labels))
  pages[id] = [
    title,
    id.startsWith('storydev.')
      ? [['StoryDev support', '#storydev/support']]
      : id.startsWith('desk.')
        ? [beta]
        : [email],
  ]
const bodies = {
  release: 'pilot',
  pilot: 'release-desk',
}
const esc = (t) =>
  t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export function chapter(p, id) {
  if (!Object.hasOwn(pages, id)) id = 'info'
  const [title, actions, picture, text] = pages[id] || [
    p.name,
    choices[p.id],
    p.sector === 0 && !p.video ? p.art : null,
    p.copy,
  ]
  const isRoot = !pages[id]
  const links = [...actions]
  if (isRoot) links.push(...(p.links || []))
  const media = picture
    ? '<button class="zoom" data-route="!image" aria-label="Enlarge image"><img class="media" alt="' +
      esc(title) +
      '" src="' +
      asset(picture.startsWith('games/') ? picture : 'assets/art/' + picture) +
      '"></button>'
    : isRoot && p.video && !p.sector
      ? '<video controls playsinline class="media" poster="' +
        asset('assets/art/' + p.art) +
        '" src="' +
        asset(p.video) +
        '"></video>'
      : ''
  const body = (isRoot ? [] : articles[bodies[id] || id] || [])
    .map((line) => {
      const tag = line[0] === 'h' ? 'h3' : 'p'
      return '<' + tag + '>' + esc(line.slice(1)) + '</' + tag + '>'
    })
    .join('')
  const nav = links
    .map(([label, route]) =>
      /^(https:|mailto:)/.test(route)
        ? '<a href="' +
          esc(route) +
          '" target="_blank" rel="noopener">' +
          esc(label) +
          ' <svg class="out" viewBox="0 0 24 24" aria-label="External"><path d="M5 19 19 5M6 5h13v13"/></svg></a>'
        : '<button data-route="' + route + '">' + esc(label) + ' ›</button>',
    )
    .join('')
  const back = isRoot ? '' : '<button class="return" data-route="info">‹ ' + esc(p.name) + '</button>'
  const play = (isRoot && (p.game || p.demo)) || ['guides', 'orbit', 'mobile', 'hangar'].includes(id)
  return {
    title,
    picture,
    html:
      back +
      '<div class="map-title">' +
      esc(p.genre) +
      '</div><h2 id="panelTitle">' +
      esc(title) +
      '</h2>' +
      media +
      (text ? '<p>' + esc(text) + '</p>' : '') +
      (play ? '<button class="cta" id="go" data-route="!launch"></button>' : '') +
      '<div class="links">' +
      nav +
      '</div>' +
      body,
  }
}
