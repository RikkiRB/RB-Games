// Hype Crew: backup, linked devices, run hand-off, calendar and list import.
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
    const isApp = !!window.cordova || (location.protocol === 'https:' && location.hostname === 'localhost'); // phone app: no downloads, so backups are copied as text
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

    // A save that already existed (other device, recovery code, backup file) becomes this device's save.
    function adopt(save) {
      hc.S = { ...hc.S, ...save };
      hc.save(true);
      hc.drawMap();
      if (hc.screen === 'set') hc.drawSet();
    }
    const joinLocal = () => ({ save: hc.S, run: runForPush(), defaults: hc.DEF.routines });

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
      if (!sync.linked()) return 'Not linked. Link your phone, tablet and computer to share progress.';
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
        <div class="lbl" style="margin-top:6px">BACKUP · keep your tiny wins safe</div>
        <div class="card" id="bkCard" style="display:flex;flex-direction:column;gap:8px;${linked ? '' : 'border-color:var(--gold)'}">
          <div style="font-weight:800;font-size:14px">${linked ? '<span style="color:var(--mint)">Backed up.</span> Every tiny win is saved as you go.' : 'Not backed up. Your progress lives only on this device. If the app is deleted or the device is lost, it goes too.'}</div>
          ${linked ? `<button class="ghost" id="rcShow">Show my recovery code</button>
          <div id="rcBox" hidden style="display:flex;flex-direction:column;gap:8px">
            <div id="rcCode" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:800;font-size:19px;letter-spacing:.5px;color:var(--gold);text-align:center;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all"></div>
            <button class="ghost" id="rcCopy">Copy code</button>
            <div style="font-size:12px;color:var(--mute);font-weight:800;line-height:1.4">Keep this code somewhere safe: a password manager, your notes or a screenshot. New phone or reinstall? Open Settings and tap "I have a recovery code". Anyone with this code can open your backup, so keep it to yourself.</div>
          </div>` : '<button class="big" id="bkOn" style="min-height:52px;font-size:20px">Turn on backup</button>'}
          <button class="ghost" id="rcJoin">I have a recovery code</button>
          <div id="rcJoinRow" hidden style="display:flex;flex-direction:column;gap:8px"><input id="rcInput" maxlength="80" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE-FGHJK-MNPQR-STUVW" style="font:inherit;font-weight:800;font-size:16px;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff;letter-spacing:1px"><button class="big" id="rcGo" style="min-height:48px;font-size:18px">Bring my progress back</button></div>
          <div id="bkStatus" role="status" style="font-weight:800;font-size:13px;color:var(--gold)" hidden></div>
          <div style="font-size:12px;color:var(--mute);font-weight:800;line-height:1.4">Optional and free. No account. Your progress is encrypted on this device first, so RB Games cannot read it.</div>
          <div class="row" style="gap:8px"><button class="ghost sp" id="bkSave">${isApp ? 'Copy a backup' : 'Save a backup'}</button><button class="ghost sp" id="bkLoad">Load a backup</button></div>
          <div id="bkLoadRow" hidden style="display:flex;flex-direction:column;gap:8px">
            ${isApp ? '<textarea id="bkText" rows="3" placeholder="Paste your backup text here" style="font:inherit;font-weight:700;font-size:13px;padding:10px;border-radius:10px;border:2px solid var(--line,#3a2f55);background:#1E1631;color:#fff"></textarea><button class="ghost" id="bkPaste">Load the pasted backup</button>' : ''}
            <button class="ghost" id="bkPick">Choose a backup file</button><input type="file" id="bkFile" accept=".json,application/json,text/plain" hidden>
          </div>
          <div style="font-size:12px;color:var(--mute);font-weight:800;line-height:1.4">A backup ${isApp ? 'text' : 'file'} is a copy you keep yourself. Nothing goes online. It does not update itself, so make a new one now and then.</div>
          ${linked ? '<button class="ghost" id="bkDel" style="font-size:13px;min-height:40px">Delete my online backup</button>' : ''}
        </div>
        <div class="lbl" style="margin-top:6px">DEVICES · phone, tablet and computer in step</div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px">
          <div id="lnkStatus" style="font-weight:800;font-size:14px">${esc(statusText())}</div>
          <div id="lnkCode" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:800;font-size:32px;letter-spacing:4px;color:var(--gold);text-align:center" hidden></div>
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
    // ---------- backup: status line, file, the one-time offer ----------
    function bkSay(t) { const el = $('bkStatus'); if (el) { el.textContent = t; el.hidden = !t; } else if (t) hc.toast(t); }
    function backupText() { return JSON.stringify({ app: 'hype-crew', v: 1, made: new Date().toISOString(), save: hc.S }); }
    function loadBackup(text) {
      let b = null;
      try { b = JSON.parse(String(text).trim()); } catch (e) {}
      const sv = b && b.app === 'hype-crew' && b.save;
      const okRoutine = (r) => r && typeof r.id === 'string' && typeof r.name === 'string' && Array.isArray(r.steps) && r.steps.every((x) => Array.isArray(x) && typeof x[0] === 'string' && Number.isFinite(+x[1]));
      if (!sv || typeof sv !== 'object' || !Array.isArray(sv.routines) || !sv.routines.every(okRoutine) || typeof (sv.wins || 0) !== 'number') { bkSay('That is not a Hype Crew backup. Nothing was changed.'); return; }
      adopt(HCSync.joinSave(hc.S, sv, hc.DEF.routines));
      hc.save(); drawLinkSettings();
      bkSay(`Backup loaded: ${hc.S.wins || 0} tiny wins and ${hc.S.routines.length} routine${hc.S.routines.length === 1 ? '' : 's'}. Nothing you had here was lowered.`);
    }
    async function copyText(text, done) {
      try { await navigator.clipboard.writeText(text); hc.toast(done); }
      catch (err) { prompt('Copy this:', text); }
    }
    function saveBackup() {
      const text = backupText();
      if (isApp) { copyText(text, 'Backup copied. Paste it somewhere safe, like a note or an email to yourself.'); }
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
        a.download = `hype-crew-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        bkSay('Backup file saved to your downloads.');
      }
      hc.S.bkFileAt = Date.now(); hc.save(true); drawOffer();
    }
    document.addEventListener('change', (e) => {
      if (e.target.id !== 'bkFile' || !e.target.files[0]) return;
      const f = e.target.files[0];
      if (f.size > 2e6) { bkSay('That file is too big to be a Hype Crew backup.'); return; }
      const fr = new FileReader();
      fr.onload = () => loadBackup(fr.result);
      fr.onerror = () => bkSay('Could not read that file.');
      fr.readAsText(f);
      e.target.value = '';
    });
    // The hero offers a backup once at 10 tiny wins and, if declined, one last time at 100.
    function offerDue() {
      const S = hc.S, w = S.wins || 0;
      if (sync.linked() || S.bkFileAt || hc.R || hc.screen !== 'map') return false;
      return (w >= 10 && !S.bkAsk) || (w >= 100 && S.bkAsk === 1);
    }
    function drawOffer() {
      let b = $('bkOffer');
      if (!offerDue()) { if (b) b.remove(); return; }
      if (b) return;
      b = document.createElement('div');
      b.id = 'bkOffer'; b.className = 'card';
      b.style.cssText = 'border-color:var(--gold);display:flex;flex-direction:column;gap:10px';
      const map = $('map'), anchor = map.querySelector('.zone');
      map.insertBefore(b, anchor);
      b.innerHTML = `<div class="row" style="gap:10px;align-items:center"><img src="${esc(hc.heroFace())}" alt="" width="48" height="48" style="image-rendering:pixelated;object-fit:contain">
        <div class="sp"><div class="lbl" style="color:var(--gold)">${esc(hc.heroName().toUpperCase())}</div>
        <div style="font-weight:800;line-height:1.35">${hc.S.wins} tiny wins! Want to keep them safe? Right now they only live on this device.</div></div></div>
        <div class="row" style="gap:8px"><button class="big sp" id="bkYes" style="min-height:46px;font-size:17px">Keep them safe</button><button class="ghost" id="bkNo">Not now</button></div>`;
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
      const need = { lnkMake: 'link', lnkGo: 'link', bkOn: 'link', rcGo: 'link', calGo: 'calendar', emGo: 'email' }[t.id];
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
        try { const doc = await sync.useCode($('lnkInput').value, joinLocal()); adopt(doc.save); applyRemote(doc); hc.toast('Linked! Progress is shared now.'); drawLinkSettings(); }
        catch (err) { setStatus(err.message); }
        finally { t.disabled = false; }
      } else if (t.id === 'bkOn') {
        t.disabled = true; bkSay('Backing up…');
        try { applyRemote(await sync.start({ save: hc.S, run: runForPush() })); drawLinkSettings(); $('rcShow').click(); bkSay('Backup is on. Save this recovery code now: it is the key to your progress.'); }
        catch (err) { bkSay(navigator.onLine === false ? 'You are offline. Try again when you are back online.' : (err.message || 'Could not reach the backup service. Try again.')); t.disabled = false; }
      } else if (t.id === 'rcShow') {
        const box = $('rcBox'); box.hidden = !box.hidden; box.style.display = box.hidden ? 'none' : 'flex';
        $('rcCode').textContent = sync.recoveryCode() || ''; t.textContent = box.hidden ? 'Show my recovery code' : 'Hide my recovery code';
      } else if (t.id === 'rcCopy') { copyText(sync.recoveryCode(), 'Recovery code copied. Paste it somewhere safe.'); }
      else if (t.id === 'rcJoin') { const r = $('rcJoinRow'); r.hidden = !r.hidden; r.style.display = r.hidden ? 'none' : 'flex'; if (!r.hidden) $('rcInput').focus(); }
      else if (t.id === 'rcGo') {
        t.disabled = true; bkSay('Looking for your backup…');
        try {
          const doc = await sync.restore($('rcInput').value, joinLocal());
          adopt(doc.save); applyRemote(doc); drawLinkSettings();
          bkSay(`Welcome back! ${hc.S.wins || 0} tiny wins and ${hc.S.routines.length} routine${hc.S.routines.length === 1 ? '' : 's'} are on this device, and backup is on.`);
        } catch (err) { bkSay(navigator.onLine === false ? 'You are offline. Try again when you are back online.' : (err.message || 'Could not reach the backup service. Try again.')); t.disabled = false; }
      } else if (t.id === 'bkSave') saveBackup();
      else if (t.id === 'bkLoad') { const r = $('bkLoadRow'); r.hidden = !r.hidden; r.style.display = r.hidden ? 'none' : 'flex'; }
      else if (t.id === 'bkPick') $('bkFile').click();
      else if (t.id === 'bkPaste') loadBackup($('bkText').value);
      else if (t.id === 'bkDel') {
        if (!t.dataset.sure) { t.dataset.sure = '1'; t.textContent = 'Tap again: deletes the online copy for all your devices'; return; }
        try { await sync.removeCalendar().catch(() => {}); await sync.unlinkAll(); delete hc.S.calUrl; hc.save(true); remoteRun = null; drawBanner(); drawLinkSettings(); bkSay('Online backup deleted. Your progress is still on this device.'); }
        catch (err) { bkSay(err.message || 'Could not reach the backup service. Try again.'); }
      } else if (t.id === 'bkYes') { $('setBtn').click(); setTimeout(() => { const c = $('bkCard'); if (c) c.scrollIntoView({ block: 'start' }); }, 60); }
      else if (t.id === 'bkNo') { hc.S.bkAsk = (hc.S.bkAsk || 0) + 1; hc.save(true); drawOffer(); hc.toast('No problem. Backup is in Settings whenever you want it.'); }
      else if (t.id === 'lnkOff') {
        if (!t.dataset.sure) { t.dataset.sure = '1'; t.textContent = 'Tap again to unlink this device'; return; }
        await sync.unlinkThisDevice(); remoteRun = null; drawBanner(); drawLinkSettings(); hc.toast('Unlinked. Progress stays on this device, but it is no longer backed up.');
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
      drawOffer();
    }, 1000);
    setInterval(pull, 15000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
    addEventListener('focus', pull);
    // Calendar follows routine edits.
    addEventListener('hc:save', () => { if (hc.S.calUrl && sync.linked()) { clearTimeout(boot.calT); boot.calT = setTimeout(() => publishCalendar(true).catch(() => {}), 4000); } });
    // The web version asks the browser not to clear the game's data on its own (after the first win, once).
    addEventListener('hc:save', () => {
      try {
        if (location.protocol !== 'https:' || location.hostname === 'localhost' || !(hc.S.wins > 0) || localStorage.getItem('hc-persist')) return;
        localStorage.setItem('hc-persist', '1');
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      } catch (e) {}
    });
    pull();
    window.__hcLink = { sync, parseList, isRunOwner: () => !!hc.R && !(remoteRun && remoteRun.owner !== me && remoteRun.at > takenAt) };
  }
  if (window.__hc) boot(); else addEventListener('hc:ready', boot);
  addEventListener('DOMContentLoaded', boot);
})();
