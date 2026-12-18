// Lightweight preview player for StoryDev pack scripts (compiled VNStory nodes).
// Supports dialogue, choices (with has_item conditions), @goto, @giveitem/@takeitem,
// @score/@feedback/@complete, @weather and @filter (as CSS moods). Other commands are skipped.
export function mountPlayer(el, url, { limit = Infinity, onLimit } = {}) {
  const ui = el; ui.classList.add('sdp');
  ui.innerHTML = `<div class="sdp-stage"><div class="sdp-mood"></div><div class="sdp-box" aria-live="polite"><div class="sdp-who"></div><div class="sdp-text"></div><div class="sdp-choices"></div><button class="sdp-next" type="button">Continue ▸</button></div></div>`;
  const who = ui.querySelector('.sdp-who'), text = ui.querySelector('.sdp-text'), choicesEl = ui.querySelector('.sdp-choices'), next = ui.querySelector('.sdp-next'), mood = ui.querySelector('.sdp-mood');
  let story, node, i, items = new Set(), decisions = 0, score = null, feedback = '';
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = s => esc(s).replace(/\[(clue|italic|bold|slow|shake|wave|glow)\](.*?)\[\/\1\]/g, '<span class="sdp-$1">$2</span>').replace(/\[color=(#[0-9a-fA-F]{6})\](.*?)\[\/color\]/g, '<span style="color:$1">$2</span>');
  const cond = c => !c || c.split('&&').every(p => { const m = /has_item\(([\w.-]+)\)/.exec(p); return m ? items.has(m[1]) : true; });
  function go(n) { node = n; i = 0; step(); }
  function step() {
    const list = story.nodes[node] || [];
    while (i < list.length) {
      const x = list[i++];
      if (x.type === 'dialogue') { show(x); return; }
      if (x.type === 'choice') { choose(x.choices); return; }
      const a = x.args || [];
      switch (x.name) {
        case 'goto': return go(a[0]);
        case 'giveitem': case 'give': items.add(a[0]); break;
        case 'takeitem': case 'take': items.delete(a[0]); break;
        case 'score': score = +a[0]; break;
        case 'feedback': feedback = a.join(' '); break;
        case 'complete': return finish();
        case 'weather': mood.dataset.weather = a[0]; break;
        case 'filter': mood.dataset.filter = a[0]; break;
      }
    }
    finish();
  }
  function show(x) {
    choicesEl.innerHTML = ''; next.hidden = false;
    who.textContent = x.speaker === 'Narrator' ? '' : x.speaker; who.hidden = x.speaker === 'Narrator';
    text.innerHTML = fmt(x.text); text.classList.toggle('sdp-narr', x.speaker === 'Narrator');
    next.onclick = step; next.focus({ preventScroll: true });
  }
  function choose(cs) {
    if (decisions >= limit) { next.hidden = true; who.hidden = true; text.innerHTML = '<b>That’s the end of the free preview.</b> The full pack includes every route and ending, and you can edit all of it in StoryDev.'; choicesEl.innerHTML = ''; onLimit && onLimit(); return; }
    next.hidden = true; choicesEl.innerHTML = '';
    cs.forEach(c => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sdp-choice'; b.innerHTML = fmt(c.text);
      if (!cond(c.condition)) { b.disabled = true; b.title = 'You need more evidence for this'; b.innerHTML += ' <small>🔒 needs more clues</small>'; }
      b.onclick = () => { decisions++; go(c.target); };
      choicesEl.appendChild(b);
    });
    choicesEl.querySelector('button:not([disabled])')?.focus({ preventScroll: true });
  }
  function finish() {
    next.hidden = true; choicesEl.innerHTML = ''; who.hidden = true;
    text.innerHTML = (score !== null ? `<div class="sdp-score">Score: ${score} / 10</div>${feedback ? `<p>${esc(feedback)}</p>` : ''}` : '<b>The End.</b>');
    const again = document.createElement('button'); again.type = 'button'; again.className = 'sdp-choice'; again.textContent = 'Play again';
    again.onclick = () => { items.clear(); decisions = 0; score = null; feedback = ''; mood.dataset.weather = ''; mood.dataset.filter = ''; go(story.start); };
    choicesEl.appendChild(again);
  }
  fetch(url).then(r => r.json()).then(s => { story = s; go(s.start); }).catch(() => { text.textContent = 'The preview could not load. Please refresh the page.'; });
}
