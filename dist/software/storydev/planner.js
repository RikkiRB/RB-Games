// Course planner: a trainer fills in decisions, plays the result and takes the StoryDev script away.
// Everything stays in the browser. Nothing is sent anywhere.
import { mountPlayer } from '/store/packs/player.js';

const KEY = 'sd-course-plan';
const MAX = 5;
const EXAMPLE = {
  title: 'Front desk: the visitor without a pass',
  coach: 'Sam',
  decisions: [
    {
      scene: 'Monday, 8:45. At the side entrance a man in a hi-vis vest is juggling two coffees. "Could you badge me in? My pass is in the van."',
      good: 'Politely point him to reception to sign in',
      goodFb: 'Exactly right. Reception can check who he is and give him a visitor pass. Friendly and safe are not opposites.',
      bad1: 'Hold the door. He looks like a delivery driver',
      bad1Fb: 'Kind instinct, risky result. Anyone can wear a hi-vis vest. Send visitors to reception every time.',
      bad2: 'Ignore him and walk in',
      bad2Fb: 'Walking past is not safer: he may follow you in. A quick "Reception is just round the corner" protects everyone.',
    },
    {
      scene: 'Ten minutes later an email arrives: "Your password expires today. Confirm it here." The sender address ends in harbour-co.support.',
      good: 'Report it with the phishing button and delete it',
      goodFb: 'Good catch. The address is close to ours but not ours, and real IT never asks for your password by email.',
      bad1: 'Click the link to see if it looks real',
      bad1Fb: 'Looking is already a risk: the page can be a copy of ours. Check the sender address first and report anything odd.',
      bad2: 'Forward it to the team to warn them',
      bad2Fb: 'Good intention, but forwarding spreads the link. Report it and let IT warn everyone.',
    },
  ],
  clean: 'A clean run. You chose the safe option every time without being told.',
  coached: 'Passed with coaching. Play again and see if you can spot the safe option first time.',
};
const BLANK = { scene: '', good: '', goodFb: '', bad1: '', bad1Fb: '', bad2: '', bad2Fb: '' };
const FIELDS = [
  ['scene', 'What is happening?', 'Two or three lines. Who is there, what just happened, what the learner can see. A name, a time, a detail.', 3],
  ['good', 'The best response', 'What you want people to do.', 1],
  ['goodFb', 'What the coach says', 'Why it works, in a coach’s voice.', 3],
  ['bad1', 'A tempting wrong response', 'Kind, quick or common. Not silly.', 1],
  ['bad1Fb', 'What the coach says', 'The consequence, then the better move.', 3],
  ['bad2', 'Another tempting wrong response', 'The one people pick when they are busy.', 1],
  ['bad2Fb', 'What the coach says', 'The consequence, then the better move.', 3],
];

const clean = s => String(s || '').replace(/\s+/g, ' ').replace(/->/g, '→').trim();
const copy = o => JSON.parse(JSON.stringify(o));

function load() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p && Array.isArray(p.decisions) && p.decisions.length) return p;
  } catch (e) { /* storage unavailable: start from the example */ }
  return copy(EXAMPLE);
}
function save(plan) { try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch (e) { /* keep working without storage */ } }

// One plan becomes named scenes. A wrong answer moves the learner to the coached route for the rest of the course.
export function build(plan) {
  const coach = clean(plan.coach) || 'Trainer';
  const ds = plan.decisions.map(d => Object.fromEntries(Object.entries(BLANK).map(([k]) => [k, clean(d[k])])));
  const n = ds.length, scenes = [];
  const name = (i, t) => (i === 0 ? 'START' : `${t}${i + 1}`);
  const after = (i, t) => (i + 1 < n ? name(i + 1, t) : t === 'C' ? 'END_CLEAN' : 'END_COACHED');
  ds.forEach((d, i) => {
    (i === 0 ? ['C'] : ['C', 'R']).forEach(t => {
      const id = name(i, t);
      const answers = [
        { text: d.good || 'The best response', target: `${id}_OK` },
        { text: d.bad1 || 'A tempting wrong response', target: `${id}_X1` },
        { text: d.bad2 || 'Another tempting wrong response', target: `${id}_X2` },
      ];
      for (let r = 0; r < i % 3; r++) answers.push(answers.shift()); // the best answer is not always first
      scenes.push({ id, title: i === 0 ? clean(plan.title) || 'My training course' : '', lines: [['Narrator', d.scene || 'Describe the situation here.']], answers });
      scenes.push({ id: `${id}_OK`, lines: [[coach, d.goodFb || 'Good choice.']], go: after(i, t) });
      scenes.push({ id: `${id}_X1`, lines: [[coach, d.bad1Fb || 'Not quite. Here is the better move.']], go: after(i, 'R') });
      scenes.push({ id: `${id}_X2`, lines: [[coach, d.bad2Fb || 'Not quite. Here is the better move.']], go: after(i, 'R') });
    });
  });
  scenes.push({ id: 'END_CLEAN', end: [10, clean(plan.clean) || 'A clean run.'] });
  scenes.push({ id: 'END_COACHED', end: [6, clean(plan.coached) || 'Passed with coaching.'] });

  const script = scenes.map(s => {
    const out = [`:: ${s.id}`];
    if (s.title) out.push(`@trainingtitle ${s.title}`);
    (s.lines || []).forEach(([who, text]) => out.push(`${who}: ${text}`));
    (s.answers || []).forEach(a => out.push(`? ${a.text} -> ${a.target}`));
    if (s.go) out.push(`@goto ${s.go}`);
    if (s.end) out.push(`@score ${s.end[0]}`, `@feedback ${s.end[1]}`, '@complete');
    return out.join('\n');
  }).join('\n\n') + '\n';

  const nodes = {};
  scenes.forEach(s => {
    const list = nodes[s.id] = [];
    (s.lines || []).forEach(([speaker, text]) => list.push({ type: 'dialogue', speaker, text }));
    if (s.answers) list.push({ type: 'choice', choices: s.answers });
    if (s.go) list.push({ type: 'command', name: 'goto', args: [s.go] });
    if (s.end) list.push({ type: 'command', name: 'score', args: [String(s.end[0])] }, { type: 'command', name: 'feedback', args: [s.end[1]] }, { type: 'command', name: 'complete', args: [] });
  });
  return { script, story: { title: clean(plan.title), training: true, start: 'START', nodes } };
}

export function mountPlanner(root) {
  let plan = load(), blob = null;
  root.innerHTML = `
    <div class="pl-top">
      <label>Course title<input data-k="title" maxlength="80"></label>
      <label>Coach’s name<input data-k="coach" maxlength="30"></label>
    </div>
    <ol class="pl-list"></ol>
    <p class="pl-row"><button type="button" class="pl-add">+ Add a decision</button> <span class="pl-count"></span></p>
    <div class="pl-top">
      <label>Ending after a clean run (10 points)<input data-k="clean" maxlength="160"></label>
      <label>Ending after coaching (6 points)<input data-k="coached" maxlength="160"></label>
    </div>
    <p class="pl-row"><button type="button" class="pl-play pl-main">▶ Play my course</button> <button type="button" class="pl-example">Load the example</button> <button type="button" class="pl-clear">Start empty</button></p>
    <div class="pl-out" hidden>
      <h3 tabindex="-1">Your course</h3>
      <div class="pl-player"></div>
      <h3>Your StoryDev script</h3>
      <p>Paste this into Training Builder in StoryDev, then add pictures, voices and a learner report, and export it as an HTML course.</p>
      <textarea class="pl-script" readonly rows="12" aria-label="StoryDev script for your course"></textarea>
      <p class="pl-row"><button type="button" class="pl-copy">Copy the script</button> <button type="button" class="pl-save">Download as a text file</button> <span class="pl-said" role="status"></span></p>
    </div>`;
  const list = root.querySelector('.pl-list'), out = root.querySelector('.pl-out'), box = root.querySelector('.pl-script'), said = root.querySelector('.pl-said');

  function draw() {
    root.querySelectorAll('.pl-top [data-k]').forEach(el => { el.value = plan[el.dataset.k] || ''; });
    list.innerHTML = '';
    plan.decisions.forEach((d, i) => {
      const li = document.createElement('li');
      li.innerHTML = `<div class="pl-head"><strong>Decision ${i + 1}</strong>${plan.decisions.length > 1 ? '<button type="button" class="pl-del">Remove</button>' : ''}</div>`;
      FIELDS.forEach(([k, label, hint, rows]) => {
        const lab = document.createElement('label');
        lab.className = `pl-f pl-${k}`;
        lab.append(label);
        const el = document.createElement(rows > 1 ? 'textarea' : 'input');
        if (rows > 1) el.rows = rows;
        el.placeholder = hint; el.value = d[k] || ''; el.maxLength = 400;
        el.addEventListener('input', () => { d[k] = el.value; save(plan); });
        lab.append(el); li.append(lab);
      });
      li.querySelector('.pl-del')?.addEventListener('click', () => { plan.decisions.splice(i, 1); save(plan); draw(); });
      list.append(li);
    });
    root.querySelector('.pl-add').disabled = plan.decisions.length >= MAX;
    root.querySelector('.pl-count').textContent = `${plan.decisions.length} of ${MAX}. Three to five works well for a short course.`;
  }
  function play() {
    const made = build(plan);
    box.value = made.script;
    if (blob) URL.revokeObjectURL(blob);
    blob = URL.createObjectURL(new Blob([JSON.stringify(made.story)], { type: 'application/json' }));
    out.hidden = false;
    mountPlayer(root.querySelector('.pl-player'), blob);
    out.querySelector('h3').focus({ preventScroll: true });
    out.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  root.querySelectorAll('.pl-top [data-k]').forEach(el => el.addEventListener('input', () => { plan[el.dataset.k] = el.value; save(plan); }));
  root.querySelector('.pl-add').addEventListener('click', () => { plan.decisions.push({ ...BLANK }); save(plan); draw(); list.lastElementChild.querySelector('textarea').focus(); });
  root.querySelector('.pl-play').addEventListener('click', play);
  root.querySelector('.pl-example').addEventListener('click', () => { plan = copy(EXAMPLE); save(plan); out.hidden = true; draw(); });
  root.querySelector('.pl-clear').addEventListener('click', () => { plan = { title: '', coach: '', decisions: [{ ...BLANK }], clean: '', coached: '' }; save(plan); out.hidden = true; draw(); });
  root.querySelector('.pl-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(box.value); said.textContent = 'Copied.'; }
    catch (e) { box.select(); said.textContent = 'Select the text and copy it.'; }
  });
  root.querySelector('.pl-save').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([box.value], { type: 'text/plain' }));
    a.download = ((clean(plan.title) || 'my-course').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-course') + '.storydev.txt';
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    said.textContent = 'Downloaded.';
  });
  draw();
}

const el = document.getElementById('planner-app');
if (el) mountPlanner(el);
