import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { privacySignal } from '../dist/analytics-privacy.js';

const source = readFileSync(new URL('../dist/analytics.js', import.meta.url), 'utf8');
const key = 'rb-games:analytics-choice:v3';

function page({ origin = 'https://rbgames.dev', pathname = '/', navigator = {}, consent, previous, framed = false } = {}) {
  const values = new Map([[key, consent], ['rb-games:analytics-choice:v2', previous]]);
  const clicks = {};
  const images = [];
  const panel = {
    hidden: false,
    setAttribute() {},
    querySelector: name => ({ addEventListener(type, fn) { clicks[name] = fn; } }),
  };
  const top = {};
  runInNewContext(source.replace(/^import .*?;/, '').replace('import.meta.url', JSON.stringify(import.meta.url)), {
    URL, navigator, privacySignal,
    location: { origin, pathname, search: '?code=private', hash: '#token=private' },
    document: {
      referrer: 'https://social.example/private?token=private',
      body: { append() {} }, createElement: () => panel, getElementById() {},
      querySelectorAll: () => [], addEventListener() {},
    },
    window: { self: framed ? {} : top, top, innerWidth: 1024, innerHeight: 768, addEventListener() {} },
    localStorage: { getItem: k => values.get(k), setItem: (k,v) => values.set(k,v) },
    createAnalyticsController: () => ({ async start() {}, stop() {} }),
    createGa4Controller: () => ({ start() {}, stop() {} }),
    Image: class { set src(value) { images.push([new URL(value), this.referrerPolicy]); } },
  });
  return { images, panel, accept: clicks['[data-analytics-accept]'], reject: clicks['[data-analytics-reject]'] };
}

test('Metricool needs current consent, respects privacy signals and excludes game and preview pages', () => {
  for (const options of [{}, { previous: 'accepted' }, { consent: 'rejected' },
    { consent: 'accepted', navigator: { doNotTrack: '1' } },
    { consent: 'accepted', navigator: { globalPrivacyControl: true } },
    { consent: 'accepted', pathname: '/play/' }, { consent: 'accepted', pathname: '/games/clive/' },
    { consent: 'accepted', framed: true }, { consent: 'accepted', origin: 'https://preview.example' }]) {
    assert.equal(page(options).images.length, 0);
  }
  assert.equal(page({previous:'accepted'}).panel.hidden, false);
  assert.equal(page({previous:'rejected'}).panel.hidden, true);
});

test('one clean Metricool image per permitted page even after repeated acceptance', () => {
  const p = page({ pathname: '/about.html' });
  p.accept(); p.accept(); p.reject();
  assert.equal(p.images.length, 1);
  const [[url, policy]] = p.images;
  assert.equal(url.origin + url.pathname, 'https://tracker.metricool.com/c3po.jpg');
  assert.match(url.searchParams.get('hash'), /^[a-f0-9]{32}$/);
  assert.equal(url.searchParams.get('u'), 'https://rbgames.dev/about.html');
  assert.equal(url.searchParams.get('ref'), 'https://social.example');
  assert.equal(policy, 'origin');
  assert.equal(url.href.includes('private'), false);
  assert.equal(page({consent:'accepted'}).images.length, 1);
});
