import test from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import * as T from 'three'
import { features, looks, period } from './src/story.js'
import { makeTunnel } from './src/tunnel.js'
import { catalog } from './src/catalog.js'
import { chapter } from './src/chapters.js'

test('all six art directions and all character layers have local artwork', () => {
  assert.equal(new Set(looks.map((l) => l.path)).size, 6)
  for (const path of [...looks.map((l) => l.path), ...Object.values(period)]) {
    assert(statSync(new URL('../dist/' + path, import.meta.url)).size > 0, path)
  }
})
test('the scene demo keeps Clive in place and the expressions demo keeps the setting in place', () => {
  const scenes = features.find((f) => f.id === 'backgrounds')
  assert.deepEqual(scenes.actions, ['Boathouse', 'Duck Pond Pier'])
  assert.deepEqual(scenes.views, [
    ['BG_Boathouse_Night', 'Coot_neutral'],
    ['BG_DuckPond_Pier', 'Coot_neutral'],
  ])
  const reactions = features.find((f) => f.id === 'expressions')
  assert.equal(reactions.views[0][0], reactions.views[1][0])
  assert.deepEqual(
    reactions.views.map((v) => v[1]),
    reactions.actions.map((name) => 'Milly_' + name.toLowerCase()),
  )
})
test('StoryDev creator tour opens the right explanation and screenshot', () => {
  const item = catalog.find((p) => p.id === 'storydev')
  for (const [id, picture, description] of [
    ['creator', 'storydev-storyboard.webp', /choice/i],
    ['script', 'script.webp', /dialogue/i],
    ['project', 'project.webp', /look preset/i],
    ['training', 'storydev-storyboard.webp', /hazard/i],
  ]) {
    const page = chapter(item, id)
    assert.equal(page.picture, picture)
    assert.match(page.html, /<p>/)
    assert.match(page.html, description)
  }
})
test('nose and cockpit stay above the exhaust and hull throughout both flight directions', () => {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.05, 500)
  let ship
  const flight = makeTunnel(scene, camera, (parent, ticks, pose) => {
    assert.equal(pose, 'tunnel')
    ship = new T.Group()
    parent.add(ship)
    return ship
  })
  const vertical = (x, y, z) => new T.Vector3(x, y, z).applyMatrix4(ship.matrixWorld).project(camera).y
  for (const aspect of [0.4, 1, 1.8, 2.4]) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    for (const dir of [-1, 1]) {
      let count = 0
      for (let k = 0; k <= 200; k++) {
        flight(k / 200, k / 10, 0xffffff, dir)
        scene.updateMatrixWorld(true)
        if (!ship.parent.visible) continue
        count++
        assert(vertical(0.8, 0, 0) > vertical(-1, 0, 0))
        assert(vertical(0.085, 0.136, 0.521) > vertical(0.085, 0, 0))
      }
      assert(count > 100)
    }
  }
})
