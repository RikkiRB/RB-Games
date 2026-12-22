// One gentle nudge for the web and desktop versions when a step runs over while Hype Crew is
// out of sight. Asks for permission only after the player starts a run.
(() => {
  if (!('Notification' in window) || window.cordova) return;
  let timer = 0, last = '', asked = false;
  const run = () => { const R = window.__hc && window.__hc.R; return R && R.steps && R.i >= 0 && R.i < R.steps.length ? R : null; };
  document.addEventListener('click', () => {
    if (asked || Notification.permission !== 'default') return;
    setTimeout(() => { if (run() && !asked) { asked = true; try { Notification.requestPermission(); } catch (e) {} } }, 300);
  });
  function show(label) {
    if (!document.hidden && document.hasFocus()) return;
    const body = `"${label}" ran over its time. Finish it when you can, then tap DONE.`;
    const title = 'Still on it? That still counts.', opts = { body, icon: 'icons/icon-192.png', tag: 'overrun' };
    try {
      if (window.hcServiceWorker) navigator.serviceWorker.ready.then((r) => r.showNotification(title, opts)).catch(() => {});
      else new Notification(title, opts).onclick = () => window.focus();
    } catch (e) {}
  }
  setInterval(() => {
    const R = run(), ends = R && !R.pauseAt ? Math.round(R.ss + R.paused + R.dur) : 0;
    const key = R ? R.ri + ':' + R.i + ':' + Math.round(ends / 1000) : '';
    if (key === last) return;
    last = key; clearTimeout(timer);
    const wait = ends - Date.now();
    if (!ends || wait < 2000 || Notification.permission !== 'granted') { if (ends && Notification.permission === 'default') last = ''; return; }
    timer = setTimeout(() => show(String(R.steps[R.i][0]).slice(0, 80)), wait);
  }, 1000);
})();
