import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createItchLink } from '../dist/play/itch-link.js';

const nonce = 'ab'.repeat(16);
function site(origin = 'https://html-classic.itch.zone') {
  const sent = [], cache = new Map();
  const win = { location: { search: '?itch_origin=' + encodeURIComponent(origin) + '&itch_request=' + nonce }, opener: { postMessage: (data, target) => sent.push({ data, target }) }, sessionStorage: { setItem: (k,v) => cache.set(k,v), getItem: k => cache.get(k), removeItem: k => cache.delete(k) } };
  return { win, sent, cache };
}
test('only the known itch frame can request a handoff; credentials never cross it', () => {
  assert.equal(createItchLink(site('https://attacker.example').win), null);
  const { win, sent } = site(), link = createItchLink(win);
  link.send({ owned: true, ready: true, verification: 'server', price: '€2.99', access_token: 'secret', email: 'private@example.test' });
  assert.equal(sent[0].target, 'https://html-classic.itch.zone');
  assert.equal(sent[0].data.owned, true);
  assert.equal(sent[0].data.request, nonce);
  assert.ok(!JSON.stringify(sent).includes('secret'));
  assert.ok(!JSON.stringify(sent).includes('private'));
  link.send({ owned: true, verification: 'unverified' });
  assert.equal(sent[1].data.owned, false);
});
test('checkout return retains the handoff but a normal website visit clears it', () => {
  const { win, cache } = site(); createItchLink(win);
  win.location.search = '?checkout=complete'; assert.ok(createItchLink(win));
  win.location.search = ''; assert.equal(createItchLink(win), null); assert.equal(cache.size, 0);
});
test('itch ignores forged senders, windows, products and stale requests; verified restore unlocks', () => {
  const listeners = {}, callbacks = {}, values = new Map(), elements = [];
  const variables = { get: k => ({ setString: v => values.set(k,v), setBoolean: v => values.set(k,v), fromJSObject() {} }) };
  const gdjs = { registerRuntimeScenePreEventsCallback: f => callbacks.pre=f, registerRuntimeScenePostEventsCallback: f => callbacks.post=f };
  for (const name of ['RBPC_PurchaseUpgrade','RBPC_RestorePurchases','RBPC_RefreshOwnership','RBPC_OfflineCacheRestore','RBPC_BeginStoreInit','RBPC_NativeReady','RBPC_NativeOwned','RBPC_NativeProduct','RBPC_NativeOrder','RBPC_NativeRestore','RBPC_NativeConnect','RBPC_GetPriceDisplay']) gdjs['evtsExt__RBPC_PaidContent__'+name] = {};
  const popup = {}, win = { addEventListener: (name,fn) => listeners[name]=fn, open: () => popup };
  const document = { body: { append() {} }, createElement(tag) { const el={ tag, style: {}, events:{}, setAttribute(){}, append(){}, addEventListener(n,f){this.events[n]=f;}, showModal(){this.open=true;}, close(){this.open=false;} }; elements.push(el); return el; } };
  vm.runInNewContext(readFileSync(new URL('../dist/play/itch-store-bridge.js',import.meta.url),'utf8'), { window:win,gdjs,document,location:{origin:'https://html-classic.itch.zone'},URL,Uint8Array,crypto:{getRandomValues:a=>a.fill(0xab)} });
  const scene={getGame:()=>({getVariables:()=>variables,getVariablesForExtension:()=>variables}),getName:()=> 'TitleScreen',getObjects:()=>[],getVariables:()=>variables};
  callbacks.pre(scene); assert.equal(gdjs.evtsExt__RBPC_PaidContent__RBPC_GetPriceDisplay.func(), 'EUR 2.99'); assert.equal(gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeReady.func(), true); assert.equal(gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeOwned.func(scene,'full_content_upgrade'), false); win.RBPerigeeWeb.openAccount(); elements.find(e=>e.textContent==='Open RB Games account ↗').events.click();
  const valid = { origin:'https://rbgames.dev',source:popup,data:{type:'RB_ITCH_STATE',request:nonce,product:'full_content_upgrade',verified:true,owned:true,ready:true,price:'€2.99'} };
  for (const event of [{...valid,origin:'https://evil.test'},{...valid,source:{}},{...valid,data:{...valid.data,request:'00'.repeat(16)}},{...valid,data:{...valid.data,product:'other'}}]) { listeners.message(event);assert.equal(values.get('RBPC_Ownership'),'NotOwned'); }
  listeners.message(valid); assert.equal(values.get('RBPC_Ownership'),'Owned'); assert.equal(gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeOwned.func(scene,'full_content_upgrade'), true);
  listeners.message({...valid,data:{...valid.data,owned:false}}); assert.equal(values.get('RBPC_Ownership'),'NotOwned');
});
