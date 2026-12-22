// Offline support, and an "Install" row in Settings where the browser allows it.
(() => {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('sw.js').then(() => { window.hcServiceWorker = true; }).catch(() => {});
  let ask = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function draw() {
    if (standalone || document.getElementById('hcInstall') || !(ask || apple)) return;
    const at = document.getElementById('dBack'); if (!at) return;
    const box = document.createElement('div'); box.id = 'hcInstall';
    box.style.cssText = 'background:var(--panel);border:2px solid var(--mint);border-radius:14px;padding:14px;font-weight:800;line-height:1.5';
    box.innerHTML = '<div class="lbl">INSTALL HYPE CREW</div><div style="font-size:14px;margin:6px 0 10px"></div>';
    box.children[1].textContent = ask ? 'Keep it one tap away, full screen and offline.' : 'In Safari, tap Share, then "Add to Home Screen". It opens full screen and works offline.';
    if (ask) { const b = document.createElement('button'); b.textContent = 'Install'; b.style.cssText = 'width:100%;padding:12px;background:var(--gold);color:#1E1631;border-radius:8px;font-weight:800;text-align:center'; b.onclick = async () => { ask.prompt(); await ask.userChoice; ask = null; box.remove(); }; box.append(b); }
    const set = document.getElementById('tipsReset'); const sec = set && set.closest('section'); if (sec) sec.insertBefore(box, sec.children[1] || null);
  }
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', () => { const b = document.getElementById('hcInstall'); if (b) b.remove(); });
  document.addEventListener('click', (e) => { if (e.target.closest('#setBtn')) setTimeout(draw, 0); });
})();
