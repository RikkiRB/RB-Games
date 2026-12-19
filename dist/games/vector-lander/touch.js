// Vector Lander touch controls.
// Turns on for phones and tablets (coarse pointer or first touch). Desktop keeps mouse + keyboard.
// The joystick writes window.vlTouchStick {active,x,y} in -1..1; game.js reads it each frame
// exactly like the mouse tilt, so flight physics are unchanged.
(function () {
  'use strict';
  const stick = (window.vlTouchStick = { active: false, x: 0, y: 0 });
  const body = document.body;
  let on = false;

  function enable() {
    if (on) return;
    on = true;
    body.classList.add('touch-ui');
    // Context actions go above the thrust thumb, utilities into the top bar.
    const actions = document.querySelector('.touch-actions');
    const utils = document.querySelector('.touch-utils');
    for (const id of ['power', 'interaction', 'whistle']) {
      const b = document.getElementById(id);
      if (b) actions.appendChild(b);
    }
    const fs = document.getElementById('fullscreen');
    for (const id of ['mode', 'sound', 'reset']) {
      const b = document.getElementById(id);
      if (b) utils.insertBefore(b, fs);
    }
    // Keyboard hints ("· X", "· F") mean nothing on a touchscreen.
    const strip = (b) => {
      const t = b.textContent.replace(/\s*·\s*[A-Z]+$/, '');
      if (t !== b.textContent) b.textContent = t;
    };
    document.querySelectorAll('.touch-actions .button, .touch-utils .button').forEach((b) => {
      strip(b);
      new MutationObserver(() => strip(b)).observe(b, { childList: true, characterData: true, subtree: true });
    });
    // Game hints mention keys ("RIGHT / D", "WHISTLE · C", "PRESS R"); reword for touch.
    const keyless = (el) => {
      const t = el.textContent
        .replace(/ \/ [WASD]\b/g, '')
        .replace(/\s*·\s*[CTXF]\b/g, '')
        .replace('PRESS R TO TRY AGAIN', 'TAP RESET FLIGHT TO TRY AGAIN');
      if (t !== el.textContent) el.textContent = t;
    };
    for (const id of ['missionHint', 'msgSub', 'msgTitle']) {
      const el = document.getElementById(id);
      if (el) { keyless(el); new MutationObserver(() => keyless(el)).observe(el, { childList: true, characterData: true, subtree: true }); }
    }
    const canFull = document.fullscreenEnabled || document.webkitFullscreenEnabled;
    if (!canFull && fs) fs.remove();
  }

  if (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window && navigator.maxTouchPoints > 0) enable();
  window.addEventListener('touchstart', enable, { once: true, passive: true });

  // ---- joystick
  const zone = document.getElementById('stick');
  const knob = zone && zone.querySelector('.knob');
  let pid = null;

  function setFromEvent(e) {
    const r = zone.getBoundingClientRect();
    const radius = r.width / 2;
    let dx = (e.clientX - (r.left + radius)) / radius;
    let dy = (e.clientY - (r.top + radius)) / radius;
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    // Small dead zone in the middle so a resting thumb keeps the ship level.
    const mag = Math.min(1, Math.hypot(dx, dy));
    const scaled = mag < 0.12 ? 0 : (mag - 0.12) / 0.88;
    const k = mag ? scaled / mag : 0;
    stick.x = dx * k;
    stick.y = dy * k;
    knob.style.transform = `translate(${dx * radius * 0.62}px, ${dy * radius * 0.62}px)`;
  }
  function release() {
    pid = null;
    stick.active = false;
    stick.x = stick.y = 0;
    zone.classList.remove('held');
    knob.style.transform = '';
  }
  if (zone) {
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (pid !== null) return;
      pid = e.pointerId;
      zone.setPointerCapture(pid);
      stick.active = true;
      zone.classList.add('held');
      setFromEvent(e);
    });
    zone.addEventListener('pointermove', (e) => { if (e.pointerId === pid) setFromEvent(e); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'])
      zone.addEventListener(t, (e) => { if (e.pointerId === pid) release(); });
    window.addEventListener('blur', release);
  }

  // Held buttons light up while pressed (game.js already maps data-key presses to keys).
  document.querySelectorAll('.touch [data-key]').forEach((b) => {
    b.addEventListener('pointerdown', () => {
      b.classList.add('held');
      if (navigator.vibrate && b.classList.contains('thrust-main')) navigator.vibrate(8);
    });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => b.classList.remove('held'));
  });

  // ---- fullscreen + landscape (Android Chrome; iPhone Safari has no page fullscreen)
  const fsButton = document.getElementById('fullscreen');
  if (fsButton) fsButton.addEventListener('click', async () => {
    const d = document, el = d.documentElement;
    try {
      if (d.fullscreenElement || d.webkitFullscreenElement) {
        (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      } else {
        await (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' });
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (_) {}
  });

  // Long-press menus and double-tap zoom get in the way of holding thrust.
  document.addEventListener('contextmenu', (e) => { if (on) e.preventDefault(); });
  document.addEventListener('dblclick', (e) => { if (on) e.preventDefault(); });
})();
