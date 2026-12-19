/* Celebration effects: confetti, sparks, rings, flying letters and banners,
   all drawn on one canvas laid over the board. Nothing here makes sound. */
window.FX=(function(){
const COLS=['#ee4b3a','#f58a2e','#f2c230','#35b9a2','#4d86e8','#a56fdd'];
const CAP=440;
let cv,cx,stage,W=0,H=0,dpr=1,parts=[],notes=[],raf=0,last=0,calm=false;
const M=80;   // the canvas overhangs the stage by this much on every side, so pops burst out over the border
try{calm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}

function mount(s){
  stage=s;
  cv=document.createElement('canvas'); cv.id='fx'; cv.setAttribute('aria-hidden','true');
  stage.appendChild(cv); cx=cv.getContext('2d');
  resize(); addEventListener('resize',resize);
}
function resize(){
  if(!stage||!cv)return;
  const r=stage.getBoundingClientRect();
  dpr=Math.min(2,window.devicePixelRatio||1); W=r.width+2*M; H=r.height+2*M;
  cv.width=Math.max(1,Math.round(W*dpr)); cv.height=Math.max(1,Math.round(H*dpr));
  cv.style.width=W+'px'; cv.style.height=H+'px'; cx.setTransform(dpr,0,0,dpr,0,0);
}
// Where a bubble sits, in canvas coordinates.
function spot(elm){
  const a=elm.getBoundingClientRect(), b=stage.getBoundingClientRect();
  return {x:a.left+a.width/2-b.left+M, y:a.top+a.height/2-b.top+M, r:a.width/2};
}
function colOf(elm){ const c=+getComputedStyle(elm).getPropertyValue('--c'); return COLS[c]||'#fff'; }

function add(p){ if(parts.length<CAP)parts.push(p); }
function wake(){ if(!raf){ last=performance.now(); raf=requestAnimationFrame(frame); } }

// A burst of confetti and sparks out of one bubble. power 1 = a good press, 2 = a perfect one.
function burst(elm,power){
  if(!cx)return; const s=spot(elm), col=colOf(elm);
  const n=calm?0:Math.round((power>1.5?22:11)*1);
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2, v=(power>1.5?2.6:1.8)*(.5+Math.random())*s.r*.09;
    add({x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-s.r*.05,g:.13,drag:.985,
      age:0,life:700+Math.random()*450,size:s.r*(.16+Math.random()*.16),
      col:Math.random()<.3?'#fff':col,shape:Math.random()<.45?'star':'bar',
      rot:Math.random()*6.3,vr:(Math.random()-.5)*.35});
  }
  for(let i=0;i<(calm?0:6);i++){
    const a=Math.random()*Math.PI*2, v=(.4+Math.random())*s.r*.14;
    add({x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.02,drag:.93,
      age:0,life:260+Math.random()*180,size:s.r*.09,col:'#fff',shape:'dot',rot:0,vr:0});
  }
  notes.push({kind:'ring',x:s.x,y:s.y,r0:s.r*.7,r1:s.r*(power>1.5?2.5:1.9),col:col,age:0,life:calm?220:400});
  wake();
}
// The letter itself floats up out of the bubble, big enough to read across a room.
function letter(elm,ch,power){
  if(!cx)return; const s=spot(elm);
  notes.push({kind:'letter',ch:ch,x:s.x,y:s.y,col:colOf(elm),size:s.r*(power>1.5?2.3:1.8),
    age:0,life:calm?500:780,rise:s.r*1.5});
  wake();
}
// A short cheer across the middle of the board, for combo milestones.
function banner(text){
  if(!cx)return;
  notes.push({kind:'banner',text:text,x:W/2,y:H*.5,age:0,life:1100});
  wake();
}
// End of the song: confetti falls over the whole board.
function finale(){
  if(!cx)return;
  const n=calm?0:150;
  for(let i=0;i<n;i++)add({x:Math.random()*W,y:-20-Math.random()*H*.7,
    vx:(Math.random()-.5)*1.2,vy:1.2+Math.random()*2.4,g:.045,drag:.999,
    age:0,life:2200+Math.random()*1200,size:5+Math.random()*7,
    col:COLS[(Math.random()*6)|0],shape:Math.random()<.5?'star':'bar',
    rot:Math.random()*6.3,vr:(Math.random()-.5)*.3});
  wake();
}
function clear(){ parts.length=0; notes.length=0; if(cx)cx.clearRect(0,0,W,H); }

function star(p){
  cx.beginPath();
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5-Math.PI/2, r=i%2?p.size*.42:p.size;
    cx[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);
  }
  cx.closePath(); cx.fill();
}
function frame(now){
  raf=0;
  const dt=Math.min(50,now-last)/16.67; last=now;
  cx.clearRect(0,0,W,H);
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i]; p.age+=dt*16.67;
    if(p.age>=p.life){ parts.splice(i,1); continue; }
    p.vy+=p.g*dt; p.vx*=p.drag; p.vy*=p.drag;
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt;
    const k=1-p.age/p.life;
    cx.save(); cx.globalAlpha=Math.min(1,k*2.2); cx.translate(p.x,p.y); cx.rotate(p.rot); cx.fillStyle=p.col;
    if(p.shape==='star')star(p);
    else if(p.shape==='dot'){ cx.beginPath(); cx.arc(0,0,p.size*k,0,6.3); cx.fill(); }
    else cx.fillRect(-p.size*.5,-p.size*.28,p.size,p.size*.56);
    cx.restore();
  }
  for(let i=notes.length-1;i>=0;i--){
    const n=notes[i]; n.age+=dt*16.67;
    if(n.age>=n.life){ notes.splice(i,1); continue; }
    const k=n.age/n.life;
    cx.save();
    if(n.kind==='ring'){
      cx.globalAlpha=(1-k)*.85; cx.strokeStyle=n.col; cx.lineWidth=Math.max(2,6*(1-k));
      cx.beginPath(); cx.arc(n.x,n.y,n.r0+(n.r1-n.r0)*(1-Math.pow(1-k,2)),0,6.3); cx.stroke();
    }else if(n.kind==='letter'){
      const pop=k<.18?.6+.4*(k/.18)*1.35:1.08-.08*((k-.18)/.82);
      cx.globalAlpha=k<.6?1:1-(k-.6)/.4;
      cx.translate(n.x,n.y-n.rise*k); cx.scale(pop,pop);
      cx.font='800 '+n.size.toFixed(0)+'px "Baloo 2", system-ui, sans-serif';
      cx.textAlign='center'; cx.textBaseline='middle';
      cx.lineWidth=n.size*.17; cx.strokeStyle='rgba(43,29,18,.85)'; cx.lineJoin='round';
      cx.strokeText(n.ch,0,0); cx.fillStyle='#fff'; cx.fillText(n.ch,0,0);
    }else{
      const pop=k<.2?.5+.5*(k/.2)*1.3:1.05;
      cx.globalAlpha=k<.7?1:1-(k-.7)/.3;
      cx.translate(n.x,n.y); cx.scale(pop,pop); cx.rotate(-.05);
      cx.font='800 '+Math.max(22,Math.min(44,W*.1)).toFixed(0)+'px "Baloo 2", system-ui, sans-serif';
      cx.textAlign='center'; cx.textBaseline='middle';
      cx.lineWidth=9; cx.strokeStyle='rgba(43,29,18,.9)'; cx.lineJoin='round';
      cx.strokeText(n.text,0,0); cx.fillStyle='#ffd84d'; cx.fillText(n.text,0,0);
    }
    cx.restore();
  }
  if(parts.length||notes.length)raf=requestAnimationFrame(frame);
}
return {mount,burst,letter,banner,finale,clear,resize};
})();
