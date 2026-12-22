// Hype Crew device linking and sync. Shared by the phone app and the Chrome extension.
//
// A link is a random 32-byte key kept on each linked device. From it come: a public link id,
// an access token (the server keeps only its hash) and the AES-GCM key that encrypts the
// save before it leaves the device. Linking a new device moves the key once, sealed with a
// 6-character code that expires after ten minutes.
//
// Backup for one device: the key is made from a 20-character recovery code, which is also kept
// inside the encrypted save so every linked device can show it. Entering the code on a new
// device brings the save back. Links made before recovery codes show a longer code instead.
(function (root) {
  'use strict';
  const API = root.HC_SYNC_API || 'https://sync.rbgames.dev';
  const KEY_STORE = 'hc-link', RC_STORE = 'hc-recover';
  const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
  const enc = new TextEncoder(), dec = new TextDecoder();
  const subtle = root.crypto.subtle;

  const b64u = (bytes) => { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (s) => { const t = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)); return Uint8Array.from(t, (c) => c.charCodeAt(0)); };
  const cat = (...parts) => { const n = parts.reduce((a, p) => a + p.length, 0), o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o; };
  const sha = async (bytes) => new Uint8Array(await subtle.digest('SHA-256', bytes));
  const hex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

  async function derive(key) {
    const id = b64u(await sha(cat(enc.encode('hc-id:'), key))).slice(0, 22);
    const token = b64u(await sha(cat(enc.encode('hc-auth:'), key)));
    const aes = await subtle.importKey('raw', await sha(cat(enc.encode('hc-enc:'), key)), 'AES-GCM', false, ['encrypt', 'decrypt']);
    return { id, token, aes };
  }
  async function seal(aes, obj) {
    const iv = root.crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, aes, enc.encode(JSON.stringify(obj))));
    return b64u(cat(iv, ct));
  }
  async function open(aes, blob) {
    const raw = unb64u(blob);
    const pt = await subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, aes, raw.slice(12));
    return JSON.parse(dec.decode(pt));
  }
  async function codeKey(code) {
    const base = await subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
    return subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode('hype-crew-pair-v1'), iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  const codeHash = async (code) => hex(await sha(enc.encode('hc-pair:' + code)));
  const normCode = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  function newCode() {
    const r = root.crypto.getRandomValues(new Uint8Array(6));
    return [...r].map((x) => ALPHABET[x % ALPHABET.length]).join('');
  }

  // ---- recovery codes ----
  function newRecovery() {
    let s = '';
    while (s.length < 20) for (const x of root.crypto.getRandomValues(new Uint8Array(32))) if (x < 248 && s.length < 20) s += ALPHABET[x % 31];
    return s;
  }
  async function recoveryKey(code) {
    const base = await subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('hype-crew-recover-v1'), iterations: 150000, hash: 'SHA-256' }, base, 256));
  }
  function keyToLong(key) {
    let n = 0n, s = '';
    for (const b of key) n = (n << 8n) | BigInt(b);
    for (let i = 0; i < 52; i++) { s = ALPHABET[Number(n % 31n)] + s; n /= 31n; }
    return s;
  }
  function longToKey(s) {
    let n = 0n;
    for (const c of s) n = n * 31n + BigInt(ALPHABET.indexOf(c));
    if (n >> 256n) throw new Error('That code did not work. Check each letter and try again.');
    const o = new Uint8Array(32);
    for (let i = 31; i >= 0; i--) { o[i] = Number(n & 255n); n >>= 8n; }
    return o;
  }
  const normRecovery = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const validRecovery = (c) => typeof c === 'string' && c.length === 20 && [...c].every((x) => ALPHABET.includes(x));
  const groups = (s, n) => s.match(new RegExp('.{1,' + n + '}', 'g')).join('-');

  // ---- merge: never lose a tiny win. Counts take the larger, newer edits win for settings. ----
  function mergeSave(mine, theirs) {
    if (!theirs) return mine;
    if (!mine) return theirs;
    const newer = (theirs.savedAt || 0) > (mine.savedAt || 0) ? theirs : mine;
    const out = JSON.parse(JSON.stringify(newer));
    const maxMap = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) o[k] = Math.max(o[k] || 0, b[k] || 0); return o; };
    out.winLog = maxMap(mine.winLog, theirs.winLog);
    out.stars = maxMap(mine.stars, theirs.stars);
    out.best = maxMap(mine.best, theirs.best);
    out.loot = maxMap(mine.loot, theirs.loot);
    for (const k of ['wins', 'bank', 'cleared', 'perfect']) out[k] = Math.max(mine[k] || 0, theirs[k] || 0);
    out.streak = newer.streak || 0;
    out.heroesUsed = [...new Set([...(mine.heroesUsed || []), ...(theirs.heroesUsed || [])])];
    const older = newer === mine ? theirs : mine;
    out.wear = { ...(older.wear || {}), ...(newer.wear || {}) };
    out.tipsSeen = { ...(mine.tipsSeen || {}), ...(theirs.tipsSeen || {}) };
    return out;
  }

  // ---- joining: a device meets a save that already exists (link with a code, recovery code, backup file).
  // The existing save is the base, wins are never lowered, and routines from both sides are kept:
  // an edited routine beats an untouched starter one, and two different edits both stay.
  function joinSave(mine, theirs, defaults) {
    if (!theirs) return mine;
    if (!mine) return theirs;
    const out = mergeSave({ ...mine, savedAt: -1 }, { ...theirs, savedAt: theirs.savedAt || 0 });
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const starter = (r) => (defaults || []).some((d) => same(d, r));
    const list = Array.isArray(theirs.routines) ? theirs.routines.map((r) => JSON.parse(JSON.stringify(r))) : [];
    let extra = 0;
    for (const m of Array.isArray(mine.routines) ? mine.routines : []) {
      if (!m || starter(m)) continue; // an untouched starter routine adds nothing
      const k = list.findIndex((t) => t && t.id === m.id);
      if (k < 0) list.push(JSON.parse(JSON.stringify(m)));
      else if (same(list[k], m)) continue;
      else if (starter(list[k])) list[k] = JSON.parse(JSON.stringify(m));
      else list.push({ ...JSON.parse(JSON.stringify(m)), id: 'r' + Date.now() + '' + (extra++), name: (String(m.name || 'Routine').slice(0, 36) + ' (2)') });
    }
    if (list.length) out.routines = list;
    out.savedAt = Date.now();
    return out;
  }

  function deviceInfo(storage) {
    let d = null;
    try { d = JSON.parse(storage.getItem('hc-device') || 'null'); } catch (e) {}
    if (!d) {
      const ua = (root.navigator && root.navigator.userAgent) || '';
      const kind = root.chrome && root.chrome.runtime && root.chrome.runtime.id ? (/Firefox/.test(ua) ? 'Firefox' : /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : 'Chrome') : /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android phone' : /Mac/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows PC' : 'your computer';
      d = { id: b64u(root.crypto.getRandomValues(new Uint8Array(9))), name: kind };
      storage.setItem('hc-device', JSON.stringify(d));
    }
    return d;
  }

  function create({ storage = root.localStorage, fetchFn = root.fetch.bind(root), api = API } = {}) {
    let rev = 0, keys = null;
    const device = deviceInfo(storage);
    const loadKey = () => { const k = storage.getItem(KEY_STORE); return k ? unb64u(k) : null; };
    async function ready() { if (keys) return keys; const k = loadKey(); if (!k) return null; keys = await derive(k); return keys; }
    async function call(method, path, body, k) {
      const res = await fetchFn(api + path, {
        method,
        headers: { 'Content-Type': 'application/json', ...(k ? { Authorization: 'Bearer ' + k.token } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
      let data = {};
      try { data = await res.json(); } catch (e) {}
      if (!res.ok) { const e = new Error(data.error || 'Sync failed (' + res.status + ').'); e.status = res.status; e.data = data; throw e; }
      return data;
    }

    const api_ = {
      device,
      linked: () => !!storage.getItem(KEY_STORE),
      // Read the shared save. Returns { save, run, devices } or null when nothing is stored yet.
      async pull() {
        const k = await ready(); if (!k) return null;
        try {
          const r = await call('GET', `/v1/g/${k.id}/state`, null, k);
          rev = r.rev;
          const doc = await open(k.aes, r.blob);
          if (doc && validRecovery(doc.rc) && !storage.getItem(RC_STORE)) storage.setItem(RC_STORE, doc.rc);
          return doc;
        } catch (e) { if (e.status === 404) return null; throw e; }
      },
      // Write: merge with what is there, retrying once if another device saved in between.
      async push(local) {
        const k = await ready(); if (!k) return null;
        for (let attempt = 0; attempt < 3; attempt++) {
          let base = null;
          if (attempt > 0 || rev === 0) base = await api_.pull();
          const doc = {
            v: 1,
            save: local.join ? joinSave(local.save, base && base.save, local.defaults) : mergeSave(local.save, base && base.save),
            run: local.run !== undefined ? local.run : base && base.run,
            devices: { ...((base && base.devices) || {}), [device.id]: { name: device.name, seen: Date.now() } },
          };
          const rc = storage.getItem(RC_STORE) || (base && base.rc);
          if (validRecovery(rc)) doc.rc = rc;
          try {
            const r = await call('PUT', `/v1/g/${k.id}/state`, { rev, blob: await seal(k.aes, doc) }, k);
            rev = r.rev;
            return doc;
          } catch (e) { if (e.status !== 409) throw e; rev = (e.data && e.data.rev) || rev; }
        }
        throw new Error('Another device keeps saving. Try again in a moment.');
      },
      async revision() { const k = await ready(); if (!k) return null; return (await call('GET', `/v1/g/${k.id}/rev`, null, k)).rev; },
      // Turn sync on for this device without a second device yet (needed for the calendar).
      async start(local) {
        if (!api_.linked()) {
          const rc = newRecovery();
          storage.setItem(KEY_STORE, b64u(await recoveryKey(rc))); storage.setItem(RC_STORE, rc); keys = null; rev = 0;
        }
        return api_.push(local);
      },
      // The code that brings this save back on a new device. Null when nothing is backed up.
      recoveryCode() {
        const key = loadKey(); if (!key) return null;
        const rc = storage.getItem(RC_STORE);
        return validRecovery(rc) ? groups(rc, 5) : groups(keyToLong(key), 4);
      },
      // Bring a backed-up save onto this device with its recovery code. Nothing changes here unless the code is right.
      async restore(input, local) {
        const c = normRecovery(input);
        if (![...c].every((x) => ALPHABET.includes(x)) || (c.length !== 20 && c.length !== 52)) throw new Error('A recovery code has 20 letters and numbers. It never uses 0, 1, I, L or O.');
        const key = c.length === 20 ? await recoveryKey(c) : longToKey(c);
        const k = await derive(key);
        try { await call('GET', `/v1/g/${k.id}/rev`, null, k); }
        catch (e) { if (e.status === 404 || e.status === 403) throw new Error('No backup found for that code. Check each letter and try again.'); throw e; }
        storage.setItem(KEY_STORE, b64u(key));
        if (c.length === 20) storage.setItem(RC_STORE, c); else storage.removeItem(RC_STORE);
        keys = null; rev = 0;
        return api_.push({ ...local, join: true });
      },
      // Start a link (or add a device to an existing one). Shows a code for the other device.
      async makeCode(local) {
        if (!api_.linked()) await api_.start(local);
        const key = loadKey();
        for (let i = 0; i < 4; i++) {
          const code = newCode();
          const ck = await codeKey(code);
          const iv = root.crypto.getRandomValues(new Uint8Array(12));
          const sealed = b64u(cat(iv, new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, ck, key))));
          try { await call('POST', '/v1/pair', { codeHash: await codeHash(code), sealed }); return code.slice(0, 3) + '-' + code.slice(3); }
          catch (e) { if (e.status !== 409) throw e; }
        }
        throw new Error('Could not make a code. Try again.');
      },
      // Join a link with a code from the other device. Returns the merged shared document.
      async useCode(input, local) {
        const code = normCode(input);
        if (code.length !== 6) throw new Error('The code has 6 letters and numbers.');
        const r = await call('GET', `/v1/pair/${await codeHash(code)}`);
        const raw = unb64u(r.sealed);
        let key;
        try { key = new Uint8Array(await subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, await codeKey(code), raw.slice(12))); }
        catch (e) { throw new Error('That code did not work. Check it and try again.'); }
        storage.setItem(KEY_STORE, b64u(key)); storage.removeItem(RC_STORE); keys = null; rev = 0;
        return api_.push({ ...local, join: true });
      },
      async unlinkThisDevice() { storage.removeItem(KEY_STORE); storage.removeItem(RC_STORE); keys = null; rev = 0; },
      async unlinkAll() { const k = await ready(); if (k) await call('DELETE', `/v1/g/${k.id}`, null, k); return api_.unlinkThisDevice(); },
      async getEmail() { const k = await ready(); if (!k) return { email: null }; return call('GET', `/v1/g/${k.id}/email`, null, k); },
      async setEmail(data) { const k = await ready(); if (!k) throw new Error('Turn on sync first.'); return call('PUT', `/v1/g/${k.id}/email`, data, k); },
      async removeEmail() { const k = await ready(); if (!k) return; return call('DELETE', `/v1/g/${k.id}/email`, null, k); },
      async _token() { const k = await ready(); return k && k.token; },
      async setCalendar(data) { const k = await ready(); if (!k) throw new Error('Link a device first.'); return call('PUT', `/v1/g/${k.id}/calendar`, data, k); },
      async removeCalendar() { const k = await ready(); if (!k) return; return call('DELETE', `/v1/g/${k.id}/calendar`, null, k); },
    };
    return api_;
  }

  root.HCSync = { create, mergeSave, joinSave, normCode };
})(typeof window !== 'undefined' ? window : globalThis);
