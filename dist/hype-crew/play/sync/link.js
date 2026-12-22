// Hype Crew: linked devices, run hand-off, calendar and list import.
// Loads after the game script and sync.js. Uses only window.__hc (the game's hooks) and HCSync.
(function () {
  'use strict';
  function boot() {
    const hc = window.__hc;
    if (!hc || !window.HCSync || boot.done) return;
    boot.done = true;
    const sync = HCSync.create();
    const me = sync.device.id;
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    let rev = null, remoteRun = null, iOwnRun = false, takenAt = 0, busy = false, pushT = 0, lastRunKey = '', status = '';
    const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();

    // ---------- the shared document ----------
    function runDoc() {
      const R = hc.R;
      if (!R || !R.steps || R.i < 0 || R.i >= R.steps.length) return null;
      return {
        owner: me, ownerName: sync.device.name, ri: R.ri, i: R.i, n: R.steps.length,
        label: String(R.steps[R.i][0]).slice(0, 80), endsAt: R.pauseAt ? null : Math.round(R.ss + R.paused + R.dur),
        score: R.score || 0, at: Date.now(), order: R.steps.slice(0, 60).map((s) => String(s[0]).slice(0, 80)),
      };
    }
    function runForPush() {
      const r = runDoc();
      if (r) { iOwnRun = true; return r; }
      if (iOwnRun) { iOwnRun = false; return null; } // I finished or quit my run: clear it
      return undefined; // not mine: leave whatever is there
    }
    function applyRemote(doc) {
      if (!doc) return;
      // Progress: merge so no tiny win is lost, then redraw quietly.
      const merged = HCSync.mergeSave(hc.S, doc.save);
      if (JSON.stringify(merged) !== JSON.stringify(hc.S)) {
        merged.savedAt = Math.max(hc.S.savedAt || 0, (doc.save && doc.save.savedAt) || 0);
        hc.S = merged; hc.save(true);
        if (hc.screen === 'map') hc.drawMap();
      }
      remoteRun = doc.run || null;
      // My run was picked up on another device: stop here so nudges only come from there.
      if (hc.R && remoteRun && remoteRun.owner !== me && remoteRun.at > takenAt) {
        iOwnRun = false;
        hc.endRunQuiet();
        hc.toast('Run moved to ' + (remoteRun.ownerName || 'your other device') + '. Nudges follow you there.');
      }
      drawBanner();
    }

    async function push(now) {
      if (!sync.linked()) return;
      clearTimeout(pushT);
      pushT = setTimeout(async () => {
        if (busy) { push(); return; }
        busy = true;
        try { applyRemote(await sync.push({ save: hc.S, run: runForPush() })); rev = null; setStatus(''); }
        catch (e) { setStatus(e.status === 403 ? 'This device was unlinked elsewhere.' : 'Offline. Will sync when you are back.'); }
        finally { busy = false; }
      }, now ? 50 : 1500);
    }
    async function pull() {
      if (!sync.linked() || busy || document.hidden) return;
      busy = true;
      try {
        const r = await sync.revision();
        if (r !== rev) { applyRemote(await sync.pull()); rev = r; }
        setStatus('');
      } catch (e) { if (e.status === 403) setStatus('This device was unlinked elsewhere.'); }
      finally { busy = false; }
    }

    // ---------- "running on your other device" banner on the map ----------
    function drawBanner() {
      let b = $('lnkBanner');
      const show = !hc.R && remoteRun && remoteRun.owner !== me && Date.now() - remoteRun.at < 3 * 3600e3 && hc.S.routines[remoteRun.ri];
      if (!show) { if (b) b.remove(); return; }
      if (!b) {
        b = document.createElement('div');
        b.id = 'lnkBanner'; b.className = 'card';
        b.style.cssText = 'border-color:var(--gold);display:flex;gap:10px;align-items:center';
        const map = $('map'), anchor = map.querySelector('.zone');
        map.insertBefore(b, anchor);
      }
      b.innerHTML = `<div class="sp"><div class="lbl" style="color:var(--gold)">RUNNING ON ${esc((remoteRun.ownerName || 'other device').toUpperCase())}</div>
        <div style="font-weight:800">${esc(hc.S.routines[remoteRun.ri].name)} · step ${remoteRun.i + 1} of ${remoteRun.n}: ${esc(remoteRun.label)}</div></div>
        <button class="big" id="lnkHere" style="width:auto;padding:10px 14px;font-size:15px">Continue here</button>`;
    }
    function continueHere() {
      const r = remoteRun;
      if (!r || !hc.S.routines[r.ri]) return;
      takenAt = Date.now();
      hc.startRun(r.ri, { en: 'ok' });
      const R = hc.R;
      if (R && Array.isArray(r.order)) { // same steps in the same order as the other device (low battery mode, swaps, second chances)
        const pool = R.steps.concat(hc.S.routines[r.ri].steps.map((s) => s.slice())), out = [];
        for (const l of r.order) { const k = pool.findIndex((s) => String(s[0]).slice(0, 80) === l); if (k >= 0) out.push(pool.splice(k, 1)[0]); }
        if (out.length === r.order.length) R.steps.splice(0, R.steps.length, ...out);
      }
      if (R && r.i > 0 && r.i < R.steps.length) { R.i = r.i - 1; R.score = r.score || 0; hc.next(); }
      iOwnRun = true;
      push(true);
      hc.toast('Picked up from ' + (r.ownerName || 'your other device') + '. Nudges come here now.');
    }

    // ---------- settings: devices, calendar, import ----------
    function setStatus(s) { status = s; const el = $('lnkStatus'); if (el) el.textContent = statusText(); }
    function statusText() {
      if (status) return status;
      if (!sync.linked()) return 'Only on this device. Link your phone, tablet and computer to share progress.';
      const n = Object.keys((lastDoc && lastDoc.devices) || {}).length;
      return n > 1 ? `Linked: ${n} devices share progress. Nudges come from the device you are using.` : 'Sync is on. Link another device with a code.';
    }
    let lastDoc = null;
    const _apply = applyRemote;
    applyRemote = (doc) => { lastDoc = doc || lastDoc; _apply(doc); };

    let emailInfo = { email: null };
    function emailText() {
      if (!emailInfo.email) return 'Off.';
      return emailInfo.confirmed ? `On: ${emailInfo.email} at ${emailInfo.time}.` : `Check ${emailInfo.email} and tap the confirm link.`;
    }
    async function refreshEmail() {
      if (!sync.linked()) return;
      try { emailInfo = await sync.getEmail(); const el = $('emStatus'); if (el) { drawLinkSettings(); } } catch (e) {}
    }
    function calOf(r) { return (hc.S.cal && hc.S.cal[r.id]) || null; }
    function drawLinkSettings() {
      let box = $('lnkSet');
      if (!box) {
        box = document.createElement('div');
        box.id = 'lnkSet';
        box.style.cssText = 'display:flex;flex-direction:column;gap:8px';
        const set = $('set'), anchor = $('allOff');
        set.insertBefore(box, anchor);
      }
      const linked = sync.linked();
      const routines = hc.S.routines || [];
      box.innerHTML = `
        <div class="lbl" style="margin-top:6px">DEVICES · phone and Chrome in step</div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px">
          <div id="lnkStatus" style="font-weight:800;font-size:14px">${esc(statusText())}</div>
          <div id="lnkCode" class="px" style="font-size:34px;letter-spacing:4px;color:var(--gold);text-align:center" hidden></div>
          <div class="row" style="gap:8px"><button class="ghost sp" id="lnkMake">${linked ? 'Add a device' : 'Link a device'}</button><button class="ghost sp" id="lnkJoin">I have a code</button></div>
          <div class="row" id="lnkJoinRow" style="gap:8px" hidden><input id="lnkInput" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="ABC-123" style="flex:1;font:inherit;font-weight:800;font-size:18px;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff;letter-spacing:2px"><button class="big" id="lnkGo" style="width:auto;padding:10px 16px;font-size:16px">Link</button></div>
          ${linked ? '<button class="ghost" id="lnkOff">Unlink this device</button>' : ''}
          <div style="font-size:12px;color:var(--mute);font-weight:800;line-height:1.4">No account. Progress is encrypted on your device before it syncs, so RB Games cannot read it.</div>
        </div>
        <div class="lbl" style="margin-top:6px">CALENDAR · Google, Outlook or Apple</div>
        <div class="card" style="display:flex;flex-direction:column;gap:10px">
          <div style="font-size:13px;font-weight:800;color:var(--mute)">Pick a time and days for a routine. Your calendar reminds you, with a link to start.</div>
          ${routines.map((r, i) => { const c = calOf(r) || { time: '', days: [1, 2, 3, 4, 5] }; return `
            <div data-cal="${i}" style="display:flex;flex-direction:column;gap:6px">
              <div class="row" style="gap:8px"><span class="sp" style="font-weight:800">${esc(r.name)}</span>
              <input type="time" data-calt="${i}" value="${esc(c.time || '')}" aria-label="${esc(r.name)} time" style="font:inherit;font-weight:800;padding:6px 8px;border-radius:8px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff"></div>
              <div class="row" style="gap:4px">${DAYS.map((d, k) => `<button class="ghost" data-cald="${i},${k}" aria-pressed="${c.days.includes(k)}" aria-label="${DAY_NAMES[k]}" style="flex:1;padding:6px 0;${c.days.includes(k) ? 'background:var(--mint);color:#1E1631' : ''}">${d}</button>`).join('')}</div>
            </div>`; }).join('')}
          <button class="big" id="calGo">${hc.S.calUrl ? 'Update calendar' : 'Get my calendar link'}</button>
          <div id="calLinks" ${hc.S.calUrl ? '' : 'hidden'} style="display:flex;flex-direction:column;gap:6px">${calLinks()}</div>
        </div>
        <div class="lbl" style="margin-top:6px">MORNING EMAIL · optional</div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px">
          <div style="font-size:13px;font-weight:800;color:var(--mute)">A short email with the day's routines from your calendar times above, with Start links. Confirm once by email; stop any time with one tap.</div>
          <div id="emStatus" style="font-weight:800;font-size:14px">${esc(emailText())}</div>
          <input id="emAddr" type="email" autocomplete="email" placeholder="you@example.com" value="${esc(emailInfo.email || '')}" style="font:inherit;font-weight:800;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff">
          <div class="row" style="gap:8px"><span class="sp" style="font-weight:800">Send at</span><input id="emTime" type="time" value="${esc(emailInfo.time || '07:00')}" style="font:inherit;font-weight:800;padding:6px 8px;border-radius:8px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff"></div>
          <button class="big" id="emGo">${emailInfo.email ? 'Update morning email' : 'Email me each morning'}</button>
          ${emailInfo.email ? '<button class="ghost" id="emOff">Stop morning emails</button>' : ''}
        </div>
        <div class="lbl" style="margin-top:6px">IMPORT · Trello, Notion, Todoist or any list</div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px">
          <div style="font-size:13px;font-weight:800;color:var(--mute)">Copy a checklist or task list and paste it here. Each line becomes a step. Add times like "10 min" or "(5m)".</div>
          <input id="impName" placeholder="Routine name" maxlength="40" style="font:inherit;font-weight:800;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff">
          <textarea id="impText" rows="5" placeholder="- [ ] Empty the dishwasher (10m)&#10;- [ ] Reply to Sam&#10;- [ ] Walk 15 min" style="font:inherit;font-weight:700;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff;resize:vertical"></textarea>
          <button class="big" id="impGo">Make it a routine</button>
        </div>`;
    }
    function calLinks() {
      const u = hc.S.calUrl;
      if (!u) return '';
      const webcal = u.replace(/^https:/, 'webcal:');
      return `<a class="ghost" style="text-align:center;text-decoration:none;padding:10px" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}">Add to Google Calendar</a>
        <a class="ghost" style="text-align:center;text-decoration:none;padding:10px" target="_blank" rel="noopener" href="https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(u)}&name=${encodeURIComponent('Hype Crew')}">Add to Outlook</a>
        <a class="ghost" style="text-align:center;text-decoration:none;padding:10px" href="${esc(webcal)}">Apple Calendar</a>
        <button class="ghost" id="calCopy">Copy calendar link</button>`;
    }
    function readCal() {
      const cal = { ...(hc.S.cal || {}) };
      (hc.S.routines || []).forEach((r, i) => {
        const t = document.querySelector(`[data-calt="${i}"]`);
        const days = [...document.querySelectorAll(`[data-cald^="${i},"]`)].filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => +b.dataset.cald.split(',')[1]);
        if (t && t.value && days.length) cal[r.id] = { time: t.value, days }; else delete cal[r.id];
      });
      hc.S.cal = cal;
    }
    async function publishCalendar(quiet) {
      const routines = (hc.S.routines || []).map((r, index) => ({ r, index, c: calOf(r) })).filter((x) => x.c)
        .map(({ r, index, c }) => ({ index, name: r.name.slice(0, 80), time: c.time, days: c.days, steps: r.steps.slice(0, 40).map((s) => [String(s[0]).slice(0, 80), Math.min(240, Math.max(1, +s[1] || 1))]) }));
      if (!routines.length) { if (!quiet) hc.toast('Pick a time and at least one day first.'); return; }
      if (!sync.linked()) await sync.start({ save: hc.S, run: null });
      const r = await sync.setCalendar({ tz, routines });
      hc.S.calUrl = r.url; hc.save();
      if (!quiet) { drawLinkSettings(); hc.toast('Calendar ready. Add it below.'); }
    }
    function parseList(text) {
      const steps = [];
      for (let line of String(text).split(/\r?\n/)) {
        line = line.replace(/^\s*(?:[-*•▪◦]|\d+[.)]|\[[ xX]?\]|☐|☑|✓|✔)\s*/, '').replace(/^\s*(?:\[[ xX]?\]|☐|☑)\s*/, '').trim();
        if (!line) continue;
        let min = 5;
        const m = line.match(/\(?\s*(\d{1,3})\s*(?:m|min|mins|minutes)\b\.?\s*\)?/i);
        if (m) { min = Math.min(240, Math.max(1, +m[1])); line = (line.slice(0, m.index) + line.slice(m.index + m[0].length)).replace(/\s{2,}/g, ' ').replace(/[\s,:-]+$/, '').trim(); }
        if (line) steps.push([line.slice(0, 60), min, steps.length === 0 ? 1 : 0]);
        if (steps.length >= 40) break;
      }
      return steps;
    }

    document.addEventListener('click', async (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      // Firefox asks for permission before an extension may send anything. Everywhere else this is not set.
      const need = { lnkMake: 'link', lnkGo: 'link', calGo: 'calendar', emGo: 'email' }[t.id];
      if (need && window.HCConsent && !(await window.HCConsent(need))) { hc.toast('Nothing was sent. This needs your permission first.'); return; }
      if (t.id === 'lnkHere') continueHere();
      else if (t.id === 'setBtn') { setTimeout(drawLinkSettings, 0); refreshEmail(); }
      else if (t.id === 'lnkMake') {
        t.disabled = true;
        try { const code = await sync.makeCode({ save: hc.S, run: runForPush() }); const c = $('lnkCode'); c.textContent = code; c.hidden = false; setStatus('On your other device: Settings › I have a code. The code works once, for 10 minutes.'); }
        catch (err) { setStatus(err.message); }
        finally { t.disabled = false; }
      } else if (t.id === 'lnkJoin') { $('lnkJoinRow').hidden = false; $('lnkInput').focus(); }
      else if (t.id === 'lnkGo') {
        t.disabled = true;
        try { applyRemote(await sync.useCode($('lnkInput').value, { save: hc.S, run: runForPush() })); hc.toast('Linked! Progress is shared now.'); drawLinkSettings(); }
        catch (err) { setStatus(err.message); }
        finally { t.disabled = false; }
      } else if (t.id === 'lnkOff') {
        if (!t.dataset.sure) { t.dataset.sure = '1'; t.textContent = 'Tap again to unlink this device'; return; }
        await sync.unlinkThisDevice(); remoteRun = null; drawBanner(); drawLinkSettings(); hc.toast('Unlinked. Progress stays on this device.');
      } else if (t.dataset.cald) {
        const on = t.getAttribute('aria-pressed') !== 'true';
        t.setAttribute('aria-pressed', on); t.style.background = on ? 'var(--mint)' : ''; t.style.color = on ? '#1E1631' : '';
      } else if (t.id === 'calGo') {
        readCal(); t.disabled = true;
        try { await publishCalendar(false); } catch (err) { hc.toast(err.message || 'Could not reach the calendar service.'); } finally { t.disabled = false; }
      } else if (t.id === 'calCopy') {
        try { await navigator.clipboard.writeText(hc.S.calUrl); hc.toast('Calendar link copied.'); } catch (err) { prompt('Copy this calendar link:', hc.S.calUrl); }
      } else if (t.id === 'emGo') {
        const email = $('emAddr').value.trim(), time = $('emTime').value || '07:00';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { hc.toast('Check the email address.'); return; }
        readCal(); t.disabled = true;
        try {
          if (!(hc.S.routines || []).some((r) => calOf(r))) { hc.toast('Give at least one routine a time and days above first.'); return; }
          await publishCalendar(true);
          emailInfo = await sync.setEmail({ email, time, tz });
          drawLinkSettings();
          hc.toast(emailInfo.confirmed ? 'Morning email updated.' : 'Almost there: check your inbox and tap Confirm.');
        } catch (err) { hc.toast(err.message || 'Could not set up the email.'); }
        finally { t.disabled = false; }
      } else if (t.id === 'emOff') {
        try { await sync.removeEmail(); emailInfo = { email: null }; drawLinkSettings(); hc.toast('Morning emails stopped. Your address was deleted.'); } catch (err) { hc.toast(err.message); }
      } else if (t.id === 'impGo') {
        const steps = parseList($('impText').value);
        if (!steps.length) { hc.toast('Paste a list first, one step per line.'); return; }
        const name = ($('impName').value || 'Imported list').trim().slice(0, 40);
        hc.S.routines.push({ id: 'r' + Date.now(), name, steps });
        hc.save(); hc.drawMap(); drawLinkSettings();
        hc.toast(`"${name}" added with ${steps.length} steps. It's on your map.`);
      }
    });

    // Keep in step: push after saves and run changes, pull every 15 s while visible.
    addEventListener('hc:save', () => push());
    setInterval(() => {
      const r = runDoc();
      const key = r ? `${r.ri}:${r.i}:${r.endsAt === null}` : '';
      if (key !== lastRunKey) { lastRunKey = key; if (sync.linked()) push(true); drawBanner(); }
    }, 1000);
    setInterval(pull, 15000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
    addEventListener('focus', pull);
    // Calendar follows routine edits.
    addEventListener('hc:save', () => { if (hc.S.calUrl && sync.linked()) { clearTimeout(boot.calT); boot.calT = setTimeout(() => publishCalendar(true).catch(() => {}), 4000); } });
    pull();
    window.__hcLink = { sync, parseList, isRunOwner: () => !!hc.R && !(remoteRun && remoteRun.owner !== me && remoteRun.at > takenAt) };
  }
  if (window.__hc) boot(); else addEventListener('hc:ready', boot);
  addEventListener('DOMContentLoaded', boot);
})();
