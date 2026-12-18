import { createAnalyticsController, createGa4Controller, privacySignal } from './analytics-privacy.js';

// Earlier opt-ins did not cover Metricool. Keep earlier refusals in force.
const preferenceKey = 'rb-games:analytics-choice:v3';
let choice;
try {
  choice = localStorage.getItem(preferenceKey);
  if (!choice && localStorage.getItem('rb-games:analytics-choice:v2') === 'rejected') choice = 'rejected';
} catch { /* Storage is optional. */ }
const blocked = () => privacySignal(navigator);
const allowed = () => choice === 'accepted' && !blocked();
const analytics = createAnalyticsController({
  load: () => import('https://esm.sh/@heycatch/sdk@0.8.3'),
  allowed,
  projectKey: 'hck_pk_-AfxVE1Rh1F1WfgPab8xjrLyvLO5Ecac',
});
const ga4 = createGa4Controller({
  allowed, measurementId: 'G-FK0Y4XL4GN', window, document, location,
});
// Send the same page-view pixel as Metricool's be.js, without giving a
// third-party script access to the full page URL, fragment or referrer.
let metricoolSent = false;
function trackMetricoolVisit() {
  if (metricoolSent || !allowed() || window.self !== window.top) return;
  if (location.origin !== 'https://rbgames.dev' || /^\/(play|games|vr)(\/|$)/i.test(location.pathname)) return;
  const url = new URL('https://tracker.metricool.com/c3po.jpg');
  url.searchParams.set('hash', '2302ee86fc1c92ab4f1a12800e66573a');
  url.searchParams.set('u', location.origin + location.pathname);
  url.searchParams.set('bw', window.innerWidth);
  url.searchParams.set('bh', window.innerHeight);
  try {
    const ref = new URL(document.referrer);
    if (['https:', 'http:'].includes(ref.protocol)) url.searchParams.set('ref', ref.origin);
  } catch { /* A direct visit has no referrer. */ }
  const pixel = new Image();
  pixel.referrerPolicy = 'origin';
  pixel.src = url.href;
  metricoolSent = true;
}

function startAnalytics() {
  void analytics.start().catch(() => { /* An analytics outage never interrupts the site. */ });
  ga4.start();
  trackMetricoolVisit();
}
function stopAnalytics() {
  analytics.stop();
  // Reload after withdrawing permission so the Google tag cannot keep
  // measuring on this page. The next load omits it entirely.
  if (ga4.stop()) location.reload();
}

const panel = document.createElement('section');
panel.className = 'analytics-choice';
panel.setAttribute('aria-label', 'Website analytics choice');
panel.innerHTML = `<div><h2>Help us improve RB Games?</h2><p>With your permission, Metricool measures visits and referral sources on studio pages. Google Analytics and HeyCatch measure site use, and HeyCatch counts game starts, completed runs and selected clicks. You can play with either choice. <a href="${new URL('website-privacy.html', import.meta.url).href}">Privacy details</a></p><p class="analytics-status" role="status"></p></div><div class="analytics-actions"><button type="button" data-analytics-reject>Reject analytics</button><button type="button" data-analytics-accept>Allow analytics</button></div>`;
const gamePlayer = document.getElementById('player');
if (gamePlayer && document.getElementById('game-frame')) {
  gamePlayer.after(panel);
  panel.classList.add('analytics-choice-inline');
} else {
  document.body.append(panel);
}
const status = panel.querySelector('.analytics-status');
const accept = panel.querySelector('[data-analytics-accept]');
function show() {
  panel.hidden = false;
  accept.disabled = blocked();
  status.textContent = blocked() ? 'Your browser privacy signal keeps analytics off.' : '';
}
function save(next) {
  choice = next;
  try { localStorage.setItem(preferenceKey, next);
    if (next === 'rejected') localStorage.setItem('rb-games:story-analytics:v1', 'rejected'); } catch { /* Use this page's choice only. */ }
  panel.hidden = true;
  if (gamePlayer) panel.classList.add('analytics-choice-inline');
  if (allowed()) startAnalytics();
  else stopAnalytics();
}
accept.addEventListener('click', () => { if (!blocked()) save('accepted'); });
panel.querySelector('[data-analytics-reject]').addEventListener('click', () => save('rejected'));
document.querySelectorAll('[data-analytics-settings]').forEach(button => button.addEventListener('click', () => {
  // A modal makes the rest of the page inert. Close App options first so the
  // analytics controls remain reachable in the installed game.
  button.closest('dialog')?.close();
  panel.classList.remove('analytics-choice-inline');
  show();
  panel.querySelector('[data-analytics-reject]').focus();
}));
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  choice = event.key === null ? null : event.newValue;
  if (allowed()) startAnalytics();
  else stopAnalytics();
});
window.addEventListener('message', event => {
  const frame = document.getElementById('game-frame');
  if (!frame || event.origin !== location.origin || event.source !== frame.contentWindow) return;
  const name = { RB_WEB_GAME_START: 'game_start', RB_WEB_GAME_END: 'game_end' }[event.data?.type];
  if (!name) return;
  void analytics.trackEvent(name, { game: 'perigee_panic', platform: 'web' }).catch(() => {});
});
if (choice === 'accepted' || choice === 'rejected' || blocked()) panel.hidden = true;
else show();
if (allowed()) startAnalytics();

// Count only these intentional actions, never form values or arbitrary text.
document.addEventListener('click', event => {
  const control = event.target.closest?.('a, button');
  if (!control) return;
  const action = control.dataset.commercialAction;
  if (control.tagName === 'A' && ['enquiry_click', 'contact_profile_click', 'product_site_click', 'store_click'].includes(action)) {
    void analytics.trackEvent(action, { platform: 'web' }).catch(() => {});
    return;
  }
  let name;
  if (control.id === 'play-button') name = 'play_click';
  else if (control.tagName === 'A') {
    const url = new URL(control.href, location.href);
    if (url.origin === location.origin && url.pathname === '/play/') name = 'play_page_click';
    else if (url.hostname === 'play.google.com' && url.pathname === '/store/apps/details' && url.searchParams.get('id') === 'com.rbgames.perigeepanic') name = 'google_play_click';
  }
  if (name) void analytics.trackEvent(name, { game: 'perigee_panic', platform: 'web' }).catch(() => {});
});
