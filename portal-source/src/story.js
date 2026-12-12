// The showcase is deliberately independent of the playable game's story data.
export const features = [
  {
    id: 'choices',
    name: 'Branching choices',
    colour: 0xffbe70,
    body: 'Connect two replies to different scenes on the StoryDev storyboard. In Clive Coot, a choice can even change the artwork you see next.',
    demo: 'Try a costume change',
    actions: ['With coat', 'Without coat'],
    views: [
      ['BG_Boathouse_CoatOnCrate', 'Coot_neutral'],
      ['BG_Boathouse_CoatOnCrate', 'Coot_bare_neutral'],
    ],
  },
  {
    id: 'expressions',
    name: 'Expressions',
    colour: 0xff8fc3,
    body: 'Give a character a set of portraits. Choose one for each line of dialogue to show a reaction before the character speaks.',
    demo: 'Direct Milly’s reaction',
    actions: ['Worried', 'Shocked'],
    views: [
      ['BG_Boathouse_Night', 'Milly_worried'],
      ['BG_Boathouse_Night', 'Milly_shocked'],
    ],
  },
  {
    id: 'backgrounds',
    name: 'Scene changes',
    colour: 0x9ccaff,
    body: 'Stage your scene with a background and a separate character layer. Change the light at Clive’s boathouse while keeping him in the shot.',
    demo: 'Change the backdrop',
    actions: ['Dusk', 'Night'],
    views: [
      ['BG_Boathouse_CoatOnCrate', 'Coot_neutral'],
      ['BG_Boathouse_Night', 'Coot_neutral'],
    ],
  },
  {
    id: 'hotspots',
    name: 'Hotspots',
    colour: 0x75ecf6,
    body: 'Turn part of a background into a place the player can investigate. Clive’s locations use these hotspots to reward a closer look.',
    demo: 'Try a sample hotspot',
    actions: ['Show target', 'Inspect'],
    views: [
      ['BG_DuckPond_Pier', 'target'],
      ['BG_DuckPond_Pier', 'lens'],
    ],
  },
  {
    id: 'clues',
    name: 'Clue tracker',
    colour: 0xc9a2ff,
    body: 'Give players a notebook that grows as they explore. StoryDev keeps track of what Clive has collected so the player can review it later.',
    demo: 'Try a sample notebook',
    actions: ['Empty', 'Add a clue'],
    views: [
      ['BG_Boathouse_Night', 'book'],
      ['BG_Boathouse_Night', 'entry'],
    ],
  },
]
export const period = Object.fromEntries(
  [
    ...new Set(['Coot_blink', ...features.flatMap((f) => f.views.flat()).filter((key) => key.includes('_'))]),
  ].map((k) => [k, 'games/clive/' + k + '.png']),
)
export function featurePage(i) {
  const f = features[i],
    next = features[(i + 1) % features.length]
  return `<div class="map-title">StoryDev &nbsp; / &nbsp; 0${i + 1} of 0${features.length}</div>
 <h2 id="panelTitle">${f.name}</h2><p>${f.body}</p>
 <h3>${f.demo}</h3>
 <div class="try-feature">${f.actions.map((action, k) => `<button data-variant="${k}" aria-pressed="${!k}">${action}</button>`).join('')}</div>
 <div class="links"><button data-route="${next.id}">${next.name} →</button><button data-route="platforms">Get StoryDev ›</button><button data-route="!clive">Play Clive ›</button></div>`
}
