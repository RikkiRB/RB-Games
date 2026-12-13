import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { games, catalog } from './src/catalog.js'
import { chapter } from './src/chapters.js'
import { beats, isEvolution, skins } from './src/evolution.js'
import { shelf } from './src/arcade.js'

function shipped(file) {
  const path = file.endsWith('/') ? file + 'index.html' : file
  assert(statSync(new URL('../dist/' + path, import.meta.url)).size > 0, path)
}
test('Perigee appears once on the flight map and its last beat is the last flight stop', () => {
  const ids = catalog.map((item) => item.id)
  assert.deepEqual(
    ids.filter((id) => ['perigee', 'vr', 'burn'].includes(id)),
    ['perigee'],
  )
  assert.equal(ids.at(-1), 'arcade')
  assert.deepEqual(
    beats.map((b) => b.id),
    ['evolution', 'models', 'vr', 'one-burn', ids.at(-1)],
  )
  for (const beat of beats.slice(0, -1)) {
    assert(isEvolution(beat.id))
    assert(beat.duration > 0)
  }
  assert(!isEvolution('arcade'))
  for (const product of catalog) assert.match(chapter(product, 'info').html, /id="panelTitle"/)
  const info = chapter(games.perigee, 'info')
  for (const page of ['evolution', 'vr', 'one-burn', 'guides']) {
    assert(info.html.includes('data-route="' + page + '"'))
  }
})
test('every comparison pairs original and VR artwork for the same ship', () => {
  assert.equal(new Set(skins).size, 4)
  for (const skin of skins) {
    shipped('vr/hangar/reference/' + skin + '-ship-noboost2.webp')
    shipped('vr/hangar/miniatures/ships-' + skin + '.webp')
  }
  shipped(games.vr.capture)
  shipped('assets/perigee-gameplay-1920.webp')
})
test('arcade cabinet buttons map to the five games and all their media', () => {
  assert.deepEqual(
    shelf.map((item) => item.id),
    ['perigee', 'vr', 'burn', 'mechanic', 'clive'],
  )
  shipped('assets/home-arcade/cabinet-2560.webp')
  for (const item of shelf) {
    const game = games[item.id]
    shipped(item.poster)
    if (game.video) shipped(game.video)
    if (item.id === 'burn') {
      const url = new URL(game.external)
      assert.equal(url.hostname, 'www.reddit.com')
      assert.match(url.pathname, /perigee_panic_one_burn_daily_orbital_rescue/)
    } else shipped(game.game)
  }
})
