// ---- Song: the alphabet tune (traditional melody). b = beat, d = length in beats, m = MIDI note, l = letter to press (none = plays by itself)
const N=(b,d,m,l)=>({b,d,m,l});
const SONG=[
 N(0,1,60,'A'),N(1,1,60,'B'),N(2,1,67,'C'),N(3,1,67,'D'),N(4,1,69,'E'),N(5,1,69,'F'),N(6,2,67,'G'),
 N(8,1,65,'H'),N(9,1,65,'I'),N(10,1,64,'J'),N(11,1,64,'K'),N(12,.5,62,'L'),N(12.5,.5,62,'M'),N(13,.5,62,'N'),N(13.5,.5,62,'O'),N(14,2,60,'P'),
 N(16,1,67,'Q'),N(17,1,67,'R'),N(18,2,65,'S'),N(20,1,64,'T'),N(21,1,64,'U'),N(22,2,62,'V'),
 N(24,1,67,'W'),N(25,1,67,'X'),N(26,2,65),N(28,1,64,'Y'),N(29,1,64),N(30,2,62,'Z'),
 N(32,1,60),N(33,1,60),N(34,1,67),N(35,1,67),N(36,1,69),N(37,1,69),N(38,2,67),
 N(40,1,65),N(41,1,65),N(42,1,64),N(43,1,64),N(44,1,62),N(45,1,62),N(46,2,60)
];
const TAPS=SONG.filter(n=>n.l);              // the 26 notes the player presses
const BY={}; TAPS.forEach((n,i)=>{ n.i=i; BY[n.l]=n; });
const OUTRO=SONG.filter(n=>n.b>=32);
const END_BEAT=48, LEAD=2;
// Combo chain: every 5 in a row steps the multiplier up, and every point scored is multiplied by it.
const TIERS=[5,10,15,20];
const RUN5=['L','M','N','O','P'], RUN5_BONUS=500;        // sung so fast it sounds like one letter: pop all five clean for the bonus
const multOf=c=>c>=20?5:c>=15?4:c>=10?3:c>=5?2:1;
const MAX_SCORE=8900;                                  // 4x100 + 5x200 + 5x300 + 5x400 + 7x500, + 500 L-M-N-O-P
const CHEER={2:'WOW!',3:'SUPER!',4:'AMAZING!',5:'BRILLIANT!'};                    // ring starts closing 2 beats ahead
const BASS=[36,36,41,36, 41,36,43,36, 36,41,36,43, 36,41,36,43, 36,36,41,36, 41,36,43,36]; // one per 2 beats
// Timing windows in seconds, measured after latency correction. Wide on purpose (kindergarten), and wider on the late side.
const PERFECT_EARLY=.16, PERFECT_LATE=.20, GOOD_EARLY=.40, GOOD_LATE=.50;

const $=id=>document.getElementById(id);
const el={}; document.querySelectorAll('.b').forEach(b=>el[b.dataset.l]=b);
const state={mode:'music',bpm:100};
let ctx=null, run=null, best=0, userOff=0, hist=[];
try{best=+localStorage.getItem('abcpop.best')||0; userOff=Math.max(-.05,Math.min(.25,+localStorage.getItem('abcpop.offset')||0));}catch(e){}
function showBest(){ $('best').textContent=best?'Best '+best:''; }

// ---- Sound (all synthesised, no audio files)
const hz=m=>440*Math.pow(2,(m-69)/12);
function audio(){
  if(!ctx){const A=window.AudioContext||window.webkitAudioContext; if(!A)return null; ctx=new A(); decodeAll();}
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  return ctx;
}
function tone(m,t,len,vol,out){
  const g=ctx.createGain(); g.connect(out||ctx.destination);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(len*1.15,.4));
  for(const [type,mult,amt] of [['triangle',1,1],['sine',2,.35]]){
    const o=ctx.createOscillator(), og=ctx.createGain(); o.type=type; o.frequency.value=hz(m)*mult; og.gain.value=amt;
    o.connect(og); og.connect(g); o.start(t); o.stop(t+Math.max(len*1.15,.4)+.05);
  }
}
function tick(t,vol,out){
  const o=ctx.createOscillator(), g=ctx.createGain(); o.type='square'; o.frequency.value=1800;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+.03);
  o.connect(g); g.connect(out||ctx.destination); o.start(t); o.stop(t+.04);
}
const BUBS=['bA','bB','bC'];
function popLogo(id){                                  // a logo bubble pops, like a real one
  const b=document.getElementById(id); if(!b)return;
  b.classList.remove('pop'); void b.getBoundingClientRect(); b.classList.add('pop');
  popSound();
}
function popSound(){
  if(!ctx)return; const t=ctx.currentTime, o=ctx.createOscillator(), g=ctx.createGain();
  o.frequency.setValueAtTime(560,t); o.frequency.exponentialRampToValueAtTime(130,t+.07);
  g.gain.setValueAtTime(.35,t); g.gain.exponentialRampToValueAtTime(.0001,t+.09);
  o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.1);
}

// ---- Clock. Everything is timed against what the player HEARS, not when the browser queued the sound.
// audible(p) = the song time coming out of the speaker at performance time p (ms).
let clockOff=null;
function audible(p){
  const c=ctx.currentTime; let a;
  try{ if(ctx.getOutputTimestamp){ const ts=ctx.getOutputTimestamp();
    if(ts&&ts.contextTime>0&&ts.performanceTime>0)a=ts.contextTime+(p-ts.performanceTime)/1000; } }catch(e){}
  if(a===undefined||!(a<=c+.05&&a>=c-.4))a=c-Math.min(.25,ctx.outputLatency||ctx.baseLatency||0);
  return a;
}
function syncClock(){ const p=performance.now(), off=audible(p)-p/1000; clockOff=clockOff===null?off:clockOff+(off-clockOff)*.08; }
function songNow(p){ return p/1000+clockOff; }
function stamp(e){ const p=performance.now(); return e&&e.timeStamp>0&&Math.abs(e.timeStamp-p)<400?e.timeStamp:p; }
// The game also learns how early or late this player and device tend to be, and centres the window on that.
function learn(raw){
  hist.push(raw); if(hist.length>9)hist.shift(); if(hist.length<4)return;
  const m=hist.slice().sort((a,b)=>a-b)[hist.length>>1];
  userOff=Math.max(-.05,Math.min(.25,m*.8));
  try{localStorage.setItem('abcpop.offset',userOff.toFixed(3))}catch(e){}
}

// ---- Letter voices. These are real recordings, supplied as files; the game never fakes a voice.
// Drop a voices/letters.json next to the page, either
//   {"file":"letters.mp3","clips":{"A":[start,length], ...}}   (one recording, 26 marked clips)
// or {"files":{"A":"A.mp3", ...}}                               (26 separate files)
// With no such file the game simply plays the tune without voices.
const VOX={on:false,buf:null,clips:null,solo:null};   // the 26 sung letters
const CD ={on:false,buf:null,clips:null,solo:null};   // the spoken count-in
const CD_WORDS=['3','2','1','go'];
// voices/countdown.json holds children counting the game in, either
//   {"file":"countdown.mp3","clips":{"3":[start,len],"2":[...],"1":[...],"go":[...]}}
// or {"files":{"3":"3.mp3","2":"2.mp3","1":"1.mp3","go":"go.mp3"}}
// Bytes are fetched the moment the page loads, so the very first count-in is never silent;
// they are decoded as soon as an AudioContext exists (which needs a tap first on iOS).
const RAW={};
const VOICE_PACK=true;         // voices/ holds the spoken letters
const PACKS=[['vox','letters.json']];   // add ['cd','countdown.json'] when a count-in pack exists
async function prefetch(){
  if(!VOICE_PACK)return;       // no pack shipped: melody and ticks only
  for(const [key,file] of PACKS){
    try{
      const r=await fetch('voices/'+file,{cache:'no-store'}); if(!r.ok)continue;
      const m=await r.json(), bytes={};
      const grab=async u=>{ const q=await fetch('voices/'+u); if(!q.ok)throw 0; return q.arrayBuffer(); };
      if(m.file)bytes[m.file]=await grab(m.file);
      else if(m.files)await Promise.all(Object.values(m.files).map(async u=>{ bytes[u]=await grab(u); }));
      else continue;
      RAW[key]={m,bytes};
    }catch(e){}
  }
  decodeAll();
}
async function decodeAll(){
  if(!ctx)return;
  for(const [key,T] of [['vox',VOX],['cd',CD]]){
    const R=RAW[key]; if(!R||T.on||T.busy)continue; T.busy=true;
    try{
      const dec=async u=>ctx.decodeAudioData(R.bytes[u].slice(0));
      if(R.m.file){ T.buf=await dec(R.m.file); T.clips=R.m.clips||{}; }
      else { T.solo={}; await Promise.all(Object.entries(R.m.files).map(async ([k,u])=>{ T.solo[k]=await dec(u); })); }
      T.on=true;
    }catch(e){}
    T.busy=false;
  }
}
function loadVoices(){ decodeAll(); }
// Sings one letter. Returns false when no recording is loaded, so the caller can fall back to the tune.
function play(T,key,when,out,vol){
  if(!T.on)return false;
  const g=ctx.createGain(); g.gain.value=vol===undefined?1:vol; g.connect(out||ctx.destination);
  const s=ctx.createBufferSource();
  if(T.solo){ const b=T.solo[key]; if(!b)return false; s.buffer=b; s.connect(g); s.start(when||ctx.currentTime); }
  else{ const c=T.clips[key]; if(!c)return false; s.buffer=T.buf; s.connect(g); s.start(when||ctx.currentTime,c[0],c[1]); }
  return true;
}
function say(letter,when,out,vol){ return play(VOX,letter,when,out,vol); }
function countIn(word,when,out){ return play(CD,word,when,out,1); }
function sparkle(){                                   // a small chime on a perfect press
  if(!ctx)return; const t=ctx.currentTime;
  [1568,2093,2637].forEach((f,i)=>{ const o=ctx.createOscillator(),g=ctx.createGain();
    o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(.0001,t+i*.035);
    g.gain.exponentialRampToValueAtTime(.12,t+i*.035+.01); g.gain.exponentialRampToValueAtTime(.0001,t+i*.035+.35);
    o.connect(g); g.connect(ctx.destination); o.start(t+i*.035); o.stop(t+i*.035+.4); });
}
// ---- the four toy bubbles: press any time, they just make a sound.
// Each one cycles through four variations of its own character, so repeated pressing stays interesting.
function ping(f,at,dur,vol,type){
  const o=ctx.createOscillator(),gn=ctx.createGain();
  o.type=type||'sine'; o.frequency.value=f;
  gn.gain.setValueAtTime(.0001,at); gn.gain.exponentialRampToValueAtTime(vol,at+.008);
  gn.gain.exponentialRampToValueAtTime(.0001,at+dur);
  o.connect(gn); gn.connect(ctx.destination); o.start(at); o.stop(at+dur+.05);
}
function flute(m,at,dur,vol){                       // breathy ocarina tone with a little vibrato
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),gn=ctx.createGain(),
        lf=ctx.createOscillator(),la=ctx.createGain(),o2g=ctx.createGain();
  o.type='sine'; o2.type='triangle'; o.frequency.value=hz(m); o2.frequency.value=hz(m);
  lf.frequency.value=5.5; la.gain.value=7; lf.connect(la); la.connect(o.detune); la.connect(o2.detune);
  o2g.gain.value=.22; o2.connect(o2g);
  gn.gain.setValueAtTime(.0001,at); gn.gain.linearRampToValueAtTime(vol,at+.07);
  gn.gain.setValueAtTime(vol,at+dur*.6); gn.gain.exponentialRampToValueAtTime(.0001,at+dur);
  o.connect(gn); o2g.connect(gn); gn.connect(ctx.destination);
  [o,o2,lf].forEach(n=>{ n.start(at); n.stop(at+dur+.06); });
}
function bellHit(f0,at,vol,len){                    // inharmonic partials, the ring of a real bell
  [[1,.5],[2.76,.26],[5.4,.14],[8.9,.07]].forEach(([k,a])=>{
    const o=ctx.createOscillator(),gn=ctx.createGain(); o.type='sine'; o.frequency.value=f0*k;
    gn.gain.setValueAtTime(a*vol,at); gn.gain.exponentialRampToValueAtTime(.0001,at+len/k);
    o.connect(gn); gn.connect(ctx.destination); o.start(at); o.stop(at+len+.1);
  });
}
function noiseBurst(at,dur,vol,freq,q){
  const n=Math.max(256,Math.floor(ctx.sampleRate*dur));
  const buf=ctx.createBuffer(1,n,ctx.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const s=ctx.createBufferSource(),gn=ctx.createGain(),bp=ctx.createBiquadFilter();
  s.buffer=buf; gn.gain.value=vol; bp.type='bandpass'; bp.frequency.value=freq; bp.Q.value=q||1;
  s.connect(bp); bp.connect(gn); gn.connect(ctx.destination); s.start(at);
}
function boom(f1,f2,at,dur,vol){
  const o=ctx.createOscillator(),gn=ctx.createGain(); o.type='sine';
  o.frequency.setValueAtTime(f1,at); o.frequency.exponentialRampToValueAtTime(f2,at+dur*.5);
  gn.gain.setValueAtTime(vol,at); gn.gain.exponentialRampToValueAtTime(.0001,at+dur);
  o.connect(gn); gn.connect(ctx.destination); o.start(at); o.stop(at+dur+.05);
}
const TOY_SOUND={
  star:[                                            // sparkles, always high and bright
    t=>[1318,1760,2093,2637,3136].forEach((f,i)=>ping(f,t+i*.055,.5,.15)),
    t=>[3136,2637,2093,1760,1318].forEach((f,i)=>ping(f,t+i*.055,.5,.15)),
    t=>[2093,3136,2093,3136,2637,3951].forEach((f,i)=>ping(f,t+i*.05,.4,.13)),
    t=>{ for(let i=0;i<9;i++)ping(1046*Math.pow(2,i/7),t+i*.035,.35,.1); ping(4186,t+.34,.9,.12); }
  ],
  ocarina:[                                         // short flute phrases, same breathy tone
    t=>[72,76,79].forEach((m,i)=>flute(m,t+i*.2,.3,.2)),
    t=>[79,76,72].forEach((m,i)=>flute(m,t+i*.2,.3,.2)),
    t=>[76,79,81,79].forEach((m,i)=>flute(m,t+i*.16,.26,.2)),
    t=>{ flute(72,t,.26,.19); flute(79,t+.22,.26,.19); flute(76,t+.44,.62,.2); }
  ],
  bell:[                                            // chime, deep bell, triangle, two-note glock
    t=>bellHit(880,t,.32,2.2),
    t=>bellHit(466,t,.34,3.2),
    t=>{ bellHit(1760,t,.22,1.3); ping(2637,t,.6,.08); },
    t=>{ bellHit(1047,t,.26,1.6); bellHit(1319,t+.17,.24,1.6); }
  ],
  drum:[                                            // tom, bongo, kick, woodblock
    t=>{ boom(190,48,t,.34,.5); noiseBurst(t,.05,.18,900); },
    t=>{ boom(420,180,t,.18,.42); noiseBurst(t,.03,.14,1800,2); },
    t=>{ boom(95,35,t,.42,.6); noiseBurst(t,.04,.1,400); },
    t=>{ ping(1200,t,.07,.3,'square'); noiseBurst(t,.035,.22,2400,3); }
  ]
};
const toyStep={};
function toyPress(kind,b){
  if(!audio())return;
  const bank=TOY_SOUND[kind];
  if(bank){ const n=toyStep[kind]||0; bank[n%bank.length](ctx.currentTime); toyStep[kind]=n+1; }
  b.classList.add('in'); setTimeout(()=>b.classList.remove('in'),260);
  fingerTo(b,true); FX.burst(b,2); buzz(12);
}
function buzz(ms){ try{ navigator.vibrate&&navigator.vibrate(ms); }catch(e){} }

// ---- Screen helpers
function feedback(text,cls){
  const f=$('fb'); f.textContent=text; f.className=cls||''; void f.offsetWidth; f.classList.add('kick');
}
function wobble(b,cls){ b.classList.remove('nope','lost'); void b.offsetWidth; b.classList.add(cls); }
function clearBoard(){
  for(const l in el){ el[l].classList.remove('in','next','nope','lost'); el[l].style.removeProperty('--r'); el[l].style.removeProperty('--o'); el[l].style.removeProperty('z-index'); }
}
function hud(){
  $('score').textContent=run?run.score:0;
  const m=run?run.mult:1, el=$('mult');
  el.textContent='x'+m; el.classList.toggle('on',m>1);
  $('combo').textContent=run&&run.combo>1?run.combo+' in a row':'';
}
function multAnim(cls){ const el=$('mult'); el.classList.remove('up','down'); void el.offsetWidth; el.classList.add(cls); }
function tierSound(m){                                  // a short rising fanfare as the multiplier steps up
  if(!ctx)return; const t=ctx.currentTime, base=440*Math.pow(2,(m-2)/6);
  [0,4,7,12].forEach((s,i)=>{ const o=ctx.createOscillator(),gn=ctx.createGain();
    o.type='triangle'; o.frequency.value=base*Math.pow(2,s/12);
    const at=t+i*.06; gn.gain.setValueAtTime(.0001,at); gn.gain.exponentialRampToValueAtTime(.2,at+.01);
    gn.gain.exponentialRampToValueAtTime(.0001,at+.4);
    o.connect(gn); gn.connect(ctx.destination); o.start(at); o.stop(at+.45); });
}
// The comic finger: glides to a bubble, and jabs it when it is pressed.
const finger=$('finger'); let fingerAt=null, handId='glove';
try{ handId=localStorage.getItem('abcpop.hand')||'glove'; }catch(e){}
function setHand(id,save){
  const d=HANDS.byId(id); handId=d.id;
  finger.innerHTML=HANDS.svg(d,false);
  document.querySelectorAll('#handPick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hand===handId));
  if(save){ try{localStorage.setItem('abcpop.hand',handId)}catch(e){} }
  fingerTo(fingerAt);
}
function buildPicker(){
  const wrap=$('handPick'); if(!wrap||wrap.children.length)return;
  wrap.innerHTML=HANDS.list.map(d=>'<button type="button" data-hand="'+d.id+'" aria-pressed="false" title="'+d.name+'" aria-label="'+d.name+'">'+HANDS.svg(d,true)+'</button>').join('');
  wrap.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ setHand(b.dataset.hand,true); FX.burst(el.A,1); } });
}
function fingerTo(b,jab){
  const s=$('stage').getBoundingClientRect(); let x,y;
  const fw=Math.max(54,((b?b.getBoundingClientRect().width:(s.width-28)/6)*1.5));
  finger.style.setProperty('--fw',fw.toFixed(0)+'px');
  finger.classList.toggle('parked',!b);           // out of sight when it is not pointing at anything
  if(b){ const r=b.getBoundingClientRect(); x=r.left+r.width/2-s.left; y=r.top+r.height/2-s.top; }
  else{ x=s.width-fw*.95; y=s.height-fw*1.15; }
  finger.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'; fingerAt=b||null;
  if(jab){ finger.classList.remove('jab'); void finger.offsetWidth; finger.classList.add('jab'); }
}
const firstOpen=()=>{ for(let i=0;i<TAPS.length;i++)if(!run.done[i])return TAPS[i]; return null; };

// ---- Game
function start(){
  if(!audio()){ feedback('No sound here',''); return; }
  clearBoard(); FX.clear(); loadVoices();
  const spb=60/state.bpm;
  run={mode:state.mode,spb,done:new Array(26).fill(false),left:26,score:0,combo:0,maxCombo:0,mult:1,bestMult:1,perfect:0,good:0,miss:0,got:{},run5:false,out:ctx.createGain(),t0:0,ending:false,
       early:Math.min(GOOD_EARLY,.8*spb),late:Math.min(GOOD_LATE,.95*spb)};
  run.out.connect(ctx.destination);
  $('result').hidden=true; $('setup').hidden=true;
  $('go').textContent='Stop'; $('go').classList.add('stop');
  hud(); clockOff=null; syncClock();
  if(run.mode==='music'){
    const t0=run.t0=ctx.currentTime+.15+4*spb;
    for(let i=0;i<4;i++){ const ct=t0-(4-i)*spb;                               // count-in: 3, 2, 1, Go!
      if(!countIn(CD_WORDS[i],ct,run.out))tick(ct,.12,run.out);
      const at=Math.max(0,(ct-ctx.currentTime)*1000), r=run;
      if(i<3) setTimeout(()=>{ if(run===r)popLogo(BUBS[i]); },at);            // A, B, C pop on 3, 2, 1
      else BUBS.forEach((id,k)=>setTimeout(()=>{ if(run===r)popLogo(id); },at+k*80));  // all three on Go!
    }
    const mel=VOX.on?.1:.2;                                                   // voices lead when they are loaded
    for(const n of SONG)tone(n.m,t0+n.b*spb,n.d*spb,n.l?mel*.42:mel,run.out);  // melody; pressed notes sit back so your press leads
    BASS.forEach((m,i)=>tone(m,t0+i*2*spb,1.6*spb,.16,run.out));             // bass
    for(let b=0;b<END_BEAT;b++)tick(t0+b*spb,b%2?.02:.035,run.out);           // soft pulse
    fingerTo(el.A);
  }else{
    feedback('Press A','');
    el.A.classList.add('next'); fingerTo(el.A);
  }
  paintTip();
  requestAnimationFrame(frame);
}
function stop(showResult){
  if(!run)return;
  const r=run; run=null;
  try{ r.out.gain.setValueAtTime(0,ctx.currentTime); setTimeout(()=>r.out.disconnect(),100); }catch(e){}
  for(const l in el){ el[l].classList.remove('next'); el[l].style.removeProperty('--o'); el[l].style.removeProperty('z-index'); }
  $('setup').hidden=false; $('go').textContent=showResult?'Play again':'Start'; $('go').classList.remove('stop');
  $('bar').firstElementChild.style.width='0'; fingerTo(null);
  if(showResult){ result(r); FX.finale(); }
  else { FX.clear(); feedback('Ready?',''); clearBoard(); $('score').textContent=0; $('combo').textContent=''; $('mult').textContent='x1'; $('mult').classList.remove('on'); }
}
function result(r){
  const box=$('result'); box.hidden=false;
  if(r.mode==='free'){
    box.innerHTML='<div class="stars">★★★</div><p>All 26 popped. Try it with the music next.</p>';
    feedback('Well done!','perfect'); return;
  }
  const stars=r.score>=5200?3:r.score>=2600?2:1;
  if(r.score>best){ best=r.score; try{localStorage.setItem('abcpop.best',best)}catch(e){} showBest(); }
  box.innerHTML='<div class="stars">'+'★'.repeat(stars)+'<s>'+'★'.repeat(3-stars)+'</s></div>'+
    '<p><b>'+r.score+'</b> of '+MAX_SCORE+' points</p>'+
    '<p>longest combo <b>'+r.maxCombo+'</b> · best multiplier <b>x'+r.bestMult+'</b></p>'+
    '<p>'+r.perfect+' perfect · '+r.good+' great · '+r.miss+' not pressed</p>'+
    (r.run5?'<p class="bonus">Elemenopee bonus <b>+'+RUN5_BONUS+'</b></p>':'');
  feedback(stars===3?'Brilliant!':stars===2?'Nice!':'Keep going!',stars===1?'good':'perfect');
}
function run5(){                                      // L-M-N-O-P popped clean, all five
  run.run5=true; run.score+=RUN5_BONUS;
  FX.banner('ELEMENOPEE!'); feedback('ELEMENOPEE!','perfect');
  if(ctx){ const t=ctx.currentTime;
    [74,78,81,86].forEach((m,i)=>tone(m,t+i*.075,.32,.19,run.out)); }
  buzz([0,30,40,30,40,70]);
}
function judge(kind,n){
  const b=el[n.l];
  b.classList.remove('next'); b.style.setProperty('--o',0); b.style.removeProperty('z-index');
  if(kind==='miss'){
    run.miss++; run.combo=0;
    if(run.mult>1){ run.mult=1; multAnim('down'); }
    wobble(b,'lost'); feedback('Oops','miss'); say(n.l,0,run.out,.55);
  }
  else{
    run[kind]++; run.combo++; run.maxCombo=Math.max(run.maxCombo,run.combo);
    const m=multOf(run.combo), up=m>run.mult;
    run.mult=m; run.bestMult=Math.max(run.bestMult,m);
    run.score+=(kind==='perfect'?100:50)*m;             // every point rides the multiplier
    b.classList.add('in'); popSound(); fingerTo(b,true);
    tone(n.m,ctx.currentTime,n.d*run.spb,VOX.on?.12:.26,run.out);   // your press plays the tune
    say(n.l,0,run.out);
    const strong=kind==='perfect'?2:1;
    FX.burst(b,up?2.5:strong); FX.letter(b,n.l,strong);
    if(kind==='perfect'){ sparkle(); buzz(18); } else buzz(10);
    feedback(kind==='perfect'?'Perfect!':'Great!',kind);
    if(up){ multAnim('up'); tierSound(m); FX.banner(CHEER[m]+'  x'+m); buzz([0,20,40,30]); }
    else if(run.combo===26)FX.banner('ALL 26!');
  }
  run.got[n.l]=kind;
  if(kind!=='miss'&&n.l==='P'&&RUN5.every(l=>run.got[l]&&run.got[l]!=='miss'))run5();
  run.done[n.i]=true; run.left--; hud();
}
function press(letter,e){
  const b=el[letter]; if(!b)return;
  if(!run){                                   // idle: the board is just a toy
    if(!audio())return; loadVoices(); b.classList.toggle('in'); popSound(); fingerTo(b,true); FX.burst(b,1);
    if(!say(letter))tone(BY[letter].m,ctx.currentTime,.5,.2); return;
  }
  if(run.ending)return;
  const n=BY[letter];
  if(run.mode==='free'){
    const want=firstOpen(); if(n!==want){ wobble(b,'nope'); return; }
    tone(n.m,ctx.currentTime,n.d*run.spb,VOX.on?.12:.22,run.out); say(n.l,0,run.out); popSound(); fingerTo(b,true);
    FX.burst(b,2); FX.letter(b,n.l,2); buzz(14);
    b.classList.remove('next'); b.classList.add('in'); run.done[n.i]=true; run.left--; run.score=26-run.left;
    $('score').textContent=run.score+' / 26';
    const nx=firstOpen();
    if(nx){ el[nx.l].classList.add('next'); feedback('Press '+nx.l,''); const r=run; setTimeout(()=>{ if(run===r&&firstOpen()===nx)fingerTo(el[nx.l]); },260); }
    else{                                     // finished: play the closing phrase, then show the result
      run.ending=true; feedback('♪','perfect'); FX.finale();
      const t=ctx.currentTime+run.spb, s=run.spb;
      for(const o of OUTRO)tone(o.m,t+(o.b-32)*s,o.d*s,.2,run.out);
      const r=run; setTimeout(()=>{ if(run===r)stop(true); },(17*s+.3)*1000);
    }
    return;
  }
  // With the music: every letter is judged against its own note, so a correct press is never charged to a different note.
  if(run.done[n.i]){ return; }
  const raw=songNow(stamp(e))-(run.t0+n.b*run.spb), dt=raw-userOff;
  if(dt<-run.early){ wobble(b,'nope'); feedback('Wait for it',''); return; }
  learn(raw);
  judge(dt>=-PERFECT_EARLY&&dt<=PERFECT_LATE?'perfect':'good',n);
}
function frame(){
  if(!run)return;
  if(run.mode==='music'){
    syncClock();
    const now=songNow(performance.now()), beat=(now-run.t0)/run.spb;
    if(beat<0&&run.left===26){ const c=Math.ceil(-beat); if($('fb').textContent!==String(c)&&c<=4)feedback(String(c),''); }
    let nextB=null, shown=0;
    for(let i=0;i<TAPS.length&&shown<6;i++){
      if(run.done[i])continue;
      const n=TAPS[i], b=el[n.l], left=n.b-beat;
      if(-left*run.spb-userOff>run.late){ judge('miss',n); continue; }   // only when nobody pressed it at all
      shown++;
      if(left<=LEAD){ const p=Math.max(0,left/LEAD); b.style.setProperty('--r',(1+p*1.3).toFixed(3)); b.style.setProperty('--o',(1-p*.7).toFixed(2)); b.style.zIndex=2; if(!nextB)nextB=b; }
      b.classList.toggle('next',b===nextB);
    }
    if(nextB&&fingerAt!==nextB&&!finger.classList.contains('jab'))fingerTo(nextB);
    $('bar').firstElementChild.style.width=Math.max(0,Math.min(100,beat/END_BEAT*100))+'%';
    if(beat>=END_BEAT+.5){ stop(true); return; }
  }else{
    $('bar').firstElementChild.style.width=((26-run.left)/26*100)+'%';
  }
  requestAnimationFrame(frame);
}
finger.addEventListener('animationend',()=>finger.classList.remove('jab'));

// ---- Controls
function hit(b,e){ if(b.dataset.toy)toyPress(b.dataset.toy,b); else press(b.dataset.l,e); }
$('board').addEventListener('pointerdown',e=>{ const b=e.target.closest('.b'); if(b){ e.preventDefault(); hit(b,e); } });
$('board').addEventListener('keydown',e=>{ const b=e.target.closest('.b'); if(b&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); hit(b,e); } });
addEventListener('keydown',e=>{ if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return; const k=e.key.toUpperCase(); if(k.length===1&&k>='A'&&k<='Z')press(k,e); });
$('go').addEventListener('click',()=>run?stop(false):start());
function paintTip(){
  $('tip').textContent=state.mode==='music'?'Press each bubble as its white ring closes on it. A little early or late still counts.':'No timer. Press the glowing bubble to play the next note.';
}
function paint(){
  document.querySelectorAll('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===state.mode));
  document.querySelectorAll('#tempoSeg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.bpm===state.bpm));
  paintTip();
}
$('modeSeg').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ state.mode=b.dataset.mode; paint(); } });
$('tempoSeg').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ state.bpm=+b.dataset.bpm; paint(); } });
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&run)stop(false); });
addEventListener('resize',()=>fingerTo(fingerAt));

function boot(d){ FX.mount($('stage')); prefetch(); buildPicker(); if(d&&d.hand)handId=d.hand; setHand(handId,false); if(d&&d.mode)state.mode=d.mode==='free'?'free':'music'; if(d&&[72,100,126].includes(d.bpm))state.bpm=d.bpm; paint(); showBest(); fingerTo(null); }
const hot=window.claude&&window.claude.hot;
if(hot){ hot.snapshot&&hot.snapshot(()=>({mode:state.mode,bpm:state.bpm,hand:handId})); }
if(hot&&hot.ready)hot.ready(boot); else boot((hot&&hot.data)||{});
