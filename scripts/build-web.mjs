import { readdir, readFile, writeFile, mkdir, rename, unlink } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const play = path.join(root, 'dist/play');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await walk(full));
    else result.push(full);
  }
  return result;
}
// Give every exported asset a release-specific URL, including GDevelop scripts
// which use stable names across exports. Keep old bookmarks working.
const game = path.join(play, 'game');
let entries = await readdir(game);
let release;
for (const name of entries.filter(name => /^build-[a-f0-9]{16}$/.test(name))) {
  try { await readFile(path.join(game, name, 'data.js')); release = name; break; } catch {}
}
if (entries.includes('data.js')) {
  const optimizeArgs = [path.join(root, 'scripts/optimize-web-export.py'), game];
  execFileSync(process.env.PYTHON || 'python3', optimizeArgs, { stdio: 'inherit' });
  entries = await readdir(game);
  const digest = createHash('sha256');
  for (const file of await walk(game)) {
    digest.update(path.relative(game, file)).update(await readFile(file));
  }
  release = 'build-' + digest.digest('hex').slice(0, 16);
  const destination = path.join(game, release);
  await mkdir(destination);
  // Keep existing version directories available to pages and installed apps already in use.
  for (const entry of entries) {
    if (/^build-[a-f0-9]{16}$/.test(entry)) continue;
    await rename(path.join(game, entry), path.join(destination, entry));
  }
  const index = path.join(destination, 'index.html');
  const html = (await readFile(index, 'utf8')).replace('<script src="../game-bridge.js"></script>', '');
  await writeFile(index, html.replace('</head>', '<script src="../../game-bridge.js"></script></head>'));
}
if (!release) throw new Error('Missing exported game');
// A previously shipped launcher points to this removed build. Link straight to
// the current release: an old worker may have cached game/index.html itself.
const legacy = path.join(game, 'build-c14e267f242191b1');
await mkdir(legacy, { recursive: true });
const target = '../' + release + '/';
await writeFile(path.join(legacy, 'index.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' + target + '"><title>Opening PERIGEE PANIC</title></head><body><p>Opening the current game… <a href="' + target + '">Continue</a></p><script>location.replace(new URL(' + JSON.stringify(target) + ', location.href).href);</script></body></html>');
await writeFile(path.join(game, 'index.html'), '<meta http-equiv="refresh" content="0;url=./' + release + '/">');
const player = 'player-' + release + '.html';
// The shell can change without a new game export: give its script a content-specific URL.
const shellHash = createHash('sha256').update(await readFile(path.join(play, 'app.js'))).update(await readFile(path.join(play, 'app.css'))).digest('hex').slice(0, 16);
const app = 'app-build-' + shellHash + '.js';
for (const old of await readdir(play)) {
  if (/^(player-build-[a-f0-9]{16}\.html|app-build-[a-f0-9]{16}\.js)$/.test(old) && old !== player && old !== app) {
    if (old.startsWith('player-')) await writeFile(path.join(play, old), '<script>location.replace("./"+location.search+location.hash)</script>');
    // Keep old scripts for cached pages and installed apps still referring to them.
  }
}
const layout = (await readFile(path.join(play, 'index.html'), 'utf8')).replace(/src="app(?:-build-[a-f0-9]{16})?\.js"/, 'src="' + app + '"');
await writeFile(path.join(play, 'index.html'), layout);
await writeFile(path.join(play, player), layout);
await writeFile(path.join(play, app), (await readFile(path.join(play, 'app.js'), 'utf8')).replace("src = 'game/'", "src = 'game/" + release + "/'"));
const home = path.join(play, '../index.html');
await writeFile(home, (await readFile(home, 'utf8')).replace(/href="play\/(?:player-build-[a-f0-9]{16}\.html)?"/g, 'href="play/' + player + '"'));
const manifest = path.join(play, 'manifest.webmanifest');
const settings = JSON.parse(await readFile(manifest, 'utf8'));
settings.start_url = './' + player + '?app=1';
await writeFile(manifest, JSON.stringify(settings, null, 2) + '\n');
const shell = ['index.html', 'app.css', 'app.js', 'app-mode.js', 'auth-return.js', 'auth-code.js', 'license.js', 'config.js', 'game-bridge.js', 'manifest.webmanifest', 'privacy.html', 'icons/icon-192.png', 'icons/icon-512.png', '../styles.css', '../analytics.js', '../analytics-privacy.js', '../analytics.css', '../website-privacy.html', '../assets/rb-games-horizontal.svg', '../assets/earth.png', '../assets/ship.png', '../assets/earth-256.webp', '../assets/ship-400.webp'];
shell.push('itch-link.js', player, app);
const assets = [...shell, ...await walk(path.join(play, 'game')).then(files => files.map(file => path.relative(play, file).replaceAll(path.sep, '/')))].sort();
const hash = createHash('sha256');
let totalBytes = 0;
for (const file of assets) {
  const bytes = await readFile(path.join(play, file));
  if (bytes.length >= 100 * 1024 * 1024) throw new Error('GitHub file size limit exceeded: ' + file);
  totalBytes += bytes.length; hash.update(file); hash.update(bytes);
}
const version = hash.digest('hex').slice(0, 16);
await writeFile(path.join(play, 'asset-manifest.json'), JSON.stringify({ version, totalBytes, assets }, null, 2) + '\n');
const template = await readFile(path.join(root, 'scripts/service-worker.template.js'), 'utf8');
await writeFile(path.join(play, 'sw.js'), template.replace('__VERSION__', JSON.stringify(version)).replace('__ASSETS__', JSON.stringify(assets)).replace('__SHELL__', JSON.stringify([...shell, 'asset-manifest.json'])));
console.log('Web release ' + version + ': ' + assets.length + ' files, ' + Math.ceil(totalBytes / 1048576) + ' MB.');

