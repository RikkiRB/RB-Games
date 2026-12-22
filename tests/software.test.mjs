import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const file = path => new URL('../dist/' + path.replace(/^\//, ''), import.meta.url);
const read = path => readFileSync(file(path), 'utf8');
const directory = read('software/index.html');
const home = read('index.html');
const sitemap = read('sitemap.xml');
const products = JSON.parse(read('products.json')).products;
const shop = products.find(p => p.id === 'shopcheck');

test('public directory is linked and its local links and images exist', () => {
  assert.match(home, /<nav aria-label="Main">[^]*?href="\/software\/">Software &amp; Projects<\/a>/);
  assert.match(sitemap, /<loc>https:\/\/rbgames.dev\/software\/<\/loc>/);
  for (const [, url] of directory.matchAll(/(?:src|href)="(\/[^"]*|#[^"]+)"/g)) {
    const [path, fragment] = url.split('#');
    if (!path) {
      assert.ok(directory.includes('id="' + fragment + '"'), url);
    } else {
      assert.ok(existsSync(file(path.endsWith('/') ? path + 'index.html' : path)), url);
    }
  }
  for (const [, path] of read('software/projects.css').matchAll(/url\((\/[^)]+)\)/g)) {
    assert.ok(existsSync(file(path)), path);
  }
  for (const [, alt] of directory.matchAll(/<img\b([^>]*)>/g)) {
    assert.match(alt, /\balt="/);
  }
});

test('the public catalogue distinguishes the two Chrome extensions and the web game', () => {
  for (const id of ['hype-crew', 'my-record-bag', 'abc-pop-along']) {
    const p = products.find(item => item.id === id);
    assert.ok(p);
    const article = directory.split('<article id="' + id + '">')[1].split('</article>')[0];
    assert.ok(article.includes(p.title));
    assert.ok(article.includes('href="' + new URL(p.url).pathname + '"'));
    assert.ok(sitemap.includes('<loc>' + p.url + '</loc>'));
    if (id === 'abc-pop-along') {
      assert.equal(p.category, 'Game');
      assert.doesNotMatch(article, /Chrome extension/);
    } else {
      assert.equal(p.category, 'Browser extension');
      assert.match(article, /Chrome extension/);
    }
  }
});

test('ShopCheck links and public versions agree across the website', () => {
  assert.equal(shop.firefox, 'https://addons.mozilla.org/firefox/addon/shopcheck-returns/');
  assert.equal(shop.source, 'https://github.com/RikkiRB/ShopCheck');
  for (const path of ['index.html', 'software/index.html', 'store/index.html',
    'shopcheck/index.html', 'learn/check-online-shop-return-policy/index.html']) {
    const html = read(path);
    for (const link of [shop.store, shop.firefox, shop.source]) {
      assert.ok(html.includes('href="' + link + '"'), path + ' missing ' + link);
    }
    for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)) {
      const data = JSON.parse(raw);
      const entry = data['@graph']?.find(p => p.name?.startsWith('ShopCheck'));
      if (entry) {
        assert.equal(entry.softwareVersion, shop.version);
        assert.deepEqual(entry.downloadUrl, [shop.store, shop.firefox]);
      }
    }
  }
  for (const path of ['shopcheck/index.html', 'shopcheck/privacy.html']) {
    assert.ok(read(path).includes('Version ' + shop.version), path);
  }
});
