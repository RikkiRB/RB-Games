import {createAnalyticsController, privacySignal} from '../analytics-privacy.js';

const games = {
  '/games/chime/': 'the_thirteenth_chime',
  '/games/bellwick/': 'bellwick',
  '/games/clive/': 'clive_coot',
};
const path = location.pathname.replace(/index\.html$/, '');
if (games[path] && location.origin === 'https://rbgames.dev' && window.self === window.top) {
  setup(games[path]);
}

function setup(game) {
  const key = 'rb-games:story-analytics:v1';
  const siteKey = 'rb-games:analytics-choice:v3';
  let choice;
  try {
    choice = localStorage.getItem(key);
    if (!choice && (localStorage.getItem(siteKey) || localStorage.getItem('rb-games:analytics-choice:v2')) === 'rejected') choice = 'rejected';
  } catch {}
  const blocked = () => privacySignal(navigator);
  const allowed = () => choice === 'accepted' && !blocked();
  const analytics = createAnalyticsController({
    allowed, projectKey: 'hck_pk_-AfxVE1Rh1F1WfgPab8xjrLyvLO5Ecac',
    load: () => import('https://esm.sh/@heycatch/sdk@0.8.3'),
  });
  let counted = false;
  function refresh() {
    if (!allowed()) { analytics.stop(); return; }
    void analytics.start().catch(() => {});
    if (counted) return;
    counted = true;
    const url = new URL('https://tracker.metricool.com/c3po.jpg');
    url.searchParams.set('hash', '2302ee86fc1c92ab4f1a12800e66573a');
    url.searchParams.set('u', location.origin + path);
    url.searchParams.set('bw', innerWidth);
    url.searchParams.set('bh', innerHeight);
    try {
      const ref = new URL(document.referrer);
      if (['https:', 'http:'].includes(ref.protocol)) url.searchParams.set('ref', ref.origin);
    } catch {}
    const pixel = new Image();
    pixel.referrerPolicy = 'origin';
    pixel.src = url.href;
  }
  function count(name, fields = {}) {
    if (allowed()) void analytics.trackEvent(name, {game, platform:'web', ...fields}).catch(() => {});
  }
  const panel = document.createElement('dialog');
  panel.id = 'rb-story-privacy';
  panel.setAttribute('aria-labelledby','rb-choice-title');
  panel.innerHTML = `<h2 id="rb-choice-title">Help improve our free games?</h2>
    <p>Allow Metricool to count visits and HeyCatch to measure play, endings and StoryDev clicks in both Bellwick games and Clive Coot? All three games work either way.</p>
    <p><a href="/website-privacy.html" target="_blank" rel="noopener">Privacy details</a> · <span></span></p>
    <div><button type="button">Reject analytics</button><button type="button">Allow analytics</button></div>`;
  document.body.append(panel);
  const [reject, accept] = panel.querySelectorAll('button');
  function open() {
    accept.disabled = blocked();
    panel.querySelector('span').textContent = blocked() ? 'Off by browser preference' : allowed() ? 'Currently on' : 'Currently off';
    if (!panel.open) panel.showModal();
  }
  function save(next) {
    choice = next;
    try { localStorage.setItem(key, next); } catch {}
    panel.close();
    refresh();
  }
  reject.onclick = () => save('rejected');
  accept.onclick = () => { if (!blocked()) save('accepted'); };
  for (const type of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','keydown','keyup','click'])
    panel.addEventListener(type, e => e.stopPropagation());
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) choice = e.newValue;
    else if (e.key === siteKey && e.newValue === 'rejected') choice = 'rejected';
    else return;
    refresh();
  });
  // Only game-defined outcomes, never arbitrary story text or player input.
  const endings = game === 'the_thirteenth_chime' ? ['CHOIR','TABLE','SNOW','SECRET'] : game === 'bellwick' ? ['123','321','113','213','312'] :
    ['END_CLEAN_BUST','END_GLARE_CHAOS','END_NEW_WIG'];
  window.addEventListener('rb-story-start', () => count('game_start'));
  window.addEventListener('rb-story-end', e => {
    const ending = e.detail?.ending;
    if (!endings.includes(ending)) return;
    count('game_end', {ending});
    if (e.detail.fresh === true) count('ending_unlocked', {ending});
  });
  document.addEventListener('submit', e => {
    if (game === 'clive_coot' && e.target.closest('#storydev-player-welcome')) count('game_start');
  }, true);
  const destinations = new Map([
    ['https://rb-games.itch.io/storydev-vn/purchase','desktop_checkout'],
    ['https://apps.apple.com/app/id6840199727','app_store'],
    ['https://rb-games.itch.io/storydev-vn','desktop_details'],
    ['https://storydev.rbgames.dev/','website'],
    ['https://storydev.rbgames.dev/#downloads','downloads'],
  ]);
  document.addEventListener('click', e => {
    const el = e.target.closest?.('button,a');
    if (!el) return;
    if (el.hasAttribute('data-story-privacy')) { open(); return; }
    const destination = destinations.get(el.href);
    if (destination) count(['app_store','desktop_checkout'].includes(destination) ?
      'storydev_purchase_click' : 'storydev_link_click', {destination});
    else if (game === 'bellwick' && ['get','explore'].includes(el.id))
      count('storydev_link_click', {destination:'store_menu'});
  }, true);
  if (!choice && !blocked()) open();
  if (allowed()) refresh();
}
