import { build } from 'esbuild'
import { readFile, writeFile, unlink } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const { outputFiles } = await build({
  entryPoints: ['src/main.js'],
  format: 'esm',
  bundle: true,
  minify: true,
  write: false,
})
const retired = []
let html = await readFile('../dist/index.html', 'utf8')
for (const [type, data] of [
  ['js', outputFiles[0].contents],
  [
    'css',
    Buffer.concat(
      await Promise.all(['style.css', 'evolution.css', 'arcade.css'].map((file) => readFile(file))),
    ),
  ],
]) {
  const file = 'flight-' + createHash('sha256').update(data).digest('hex').slice(0, 12) + '.' + type
  const old = html.match(new RegExp('flight-[0-9a-f]{12}\\.' + type))?.[0]
  if (!old) throw new Error('Missing portal entry for ' + type)
  if (file !== old) {
    await writeFile('../dist/' + file, data)
    html = html.replace(old, file)
    // Only retire a generated asset if the contents still match its fingerprint.
    const previous = await readFile('../dist/' + old)
    if (old.includes(createHash('sha256').update(previous).digest('hex').slice(0, 12))) {
      retired.push(old)
    }
  }
  console.log(file)
}
await writeFile('../dist/index.html', html)
for (const old of retired) await unlink('../dist/' + old)
