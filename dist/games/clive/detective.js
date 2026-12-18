// Field investigations for A Bald-Faced Lie. Each clue is awarded to the
// current story state. A separate collection records milestones across replays.
window.CootFiles = (() => {
  'use strict';
  const key = 'rb.clive.fieldbook.1';
  const places = ['Pier','Salon','Bridge'];
  const endings = ['END_CLEAN_BUST','END_GLARE_CHAOS','END_NEW_WIG'];
  const titles = ['By-the-book bust','The blinding gambit','Under new management'];
  const nodeSets = [
    /^(PIER_HUB|INSPECT_LOCK|INSPECT_REEDS|INSPECT_RECEIPT|ROCCO_|PIER_TIMELINE|ACT1_END|SALON_DISPLAY)/,
    /^(ACT2_START|INSPECT_LEDGER|VESPER_)/,
    /^(PUMP_SHED|BRIDGE_PREP|ACT3_BRIDGE|END_)/
  ];
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const solved = new Set(places.filter(p=>stored.solved?.includes?.(p)));
  const seen = new Set(endings.filter(p=>stored.seen?.includes?.(p)));
  let unlocked = Math.max(-1,Math.min(2,Number.isInteger(stored.unlocked)?stored.unlocked:-1));
  let active, audio, available = true;
  function persist(){
    try { localStorage.setItem(key,JSON.stringify({unlocked,solved:[...solved],seen:[...seen]})); }
    catch { available=false; }
  }
  function el(tag,text,style){
    const e=document.createElement(tag); if(text)e.textContent=text; if(style)e.className=style; return e;
  }
  function control(label,fn,style){
    const b=el('button',label,style);b.type='button';
    b.onclick=e=>{e.stopPropagation();fn(e)};return b;
  }
  function link(label,url){
    const e=el('a',label);e.href=url;e.target='_blank';e.rel='noopener';return e;
  }
  function init(scene,ui){
    const game=scene.getGame(), vars=scene.getVariables(), read=k=>vars.get(k).getAsNumber();
    const dialog=el('dialog',null,'coot-file');dialog.setAttribute('aria-label','Clive Coot’s case file');
    const consume=()=>vars.get('VN_UIClickConsumed').setNumber(1);
    const stop=e=>{e.stopPropagation();consume()};
    for(const event of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup','wheel'])dialog.addEventListener(event,stop);
    const start=control('Case file',()=>open(), 'file-btn');start.setAttribute('aria-haspopup','dialog');
    for(const event of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend'])start.addEventListener(event,stop);
    ui.hud.append(start);document.body.append(dialog);
    let place=-1,previous=null,lastPanel,waiting,wasPaused=false;
    const visited=new Set(), win=[], stages=[];
    function sound(...notes){
      if(read('VN_Muted') || !read('VN_MasterVolume'))return;
      try{
        audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
        notes.forEach((hz,i)=>{
          const o=audio.createOscillator(), gain=audio.createGain(),t=audio.currentTime+i*.12;
          o.type='sine';o.frequency.value=hz;o.connect(gain);gain.connect(audio.destination);
          gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075*read('VN_MasterVolume')/100,t+.012);
          gain.gain.exponentialRampToValueAtTime(.0001,t+.32);o.start(t);o.stop(t+.34);
        });
      }catch{}
    }
    function award(i){
      // A solved side case from another playthrough never grants items on load.
      if(place>=i && !lastPanel && i<2){
        const state=game.getVariables().get('VN_StateJSON');
        let data;try{data=JSON.parse(state.getAsString())}catch{return}
        if(!data)return;
        data.inventory??=[];data.flags??={};
        const items=i===0?[['soggy_receipt','has_receipt'],['orange_fluff','has_fluff']]:[['ledger_page','has_ledger']];
        for(const [item,flag] of items){
          if(!data.inventory.includes(item))data.inventory.push(item);
          data.flags[flag]=true;
        }
        state.setString(JSON.stringify(data));
      }
    }
    function results(){
      if(!lastPanel)return;
      const e=lastPanel.querySelector('.file-result');
      if(e)e.textContent=solved.size+'/3 field tests  ·  '+seen.size+'/3 endings. '+(solved.size===3?'Your detective print is ready.':'Use Case file to finish any missed tests.');
    }
    function update(){
      start.textContent=unlocked<0?'Case file':'Case file '+solved.size+'/3';
      results();
    }
    function close(){
      if(!dialog.open)return;
      dialog.close();game.pause(wasPaused);consume();update();
    }
    dialog.oncancel=e=>{e.preventDefault();close()};
    function open(index){
      if(dialog.open||document.getElementById('coot-sort-board'))return;
      ui.close();consume();wasPaused=game.isPaused();game.pause(true);
      try{
        render(index??(lastPanel||place<0?-1:place));dialog.showModal();dialog.scrollTop=0;
      }catch(e){game.pause(wasPaused);console.warn('Case file unavailable',e)}
    }
    function render(i){

      const header=el('header'),nav=el('nav'),pane=el('div',null,'pane'),side=el('div'),photo=el('div',null,'photo');
      const foot=el('div',null,'foot');
      nav.setAttribute('aria-label','Investigations');
      header.append(el('b','DUCK POND   /   CASE 01'),control(lastPanel?'Back to results':'Back to story',close));
      ['File',...places].forEach((label,j)=>{
        const id=j-1,button=control((solved.has(label)?'✓ ':'')+label,()=>render(id));
        button.disabled=id>unlocked;button.setAttribute('aria-pressed',String(i===id));nav.append(button);
      });
      const image=el('img');
      image.src=(['BG_DuckPond_Pier','BG_Lagoon_Salon','BG_South_Bridge'][i]||'BG_Boathouse_CoatOnCrate')+'.png';
      image.alt=['The pier, a box and reeds by the water.','Salon with a lit mirror and a desk.','The lantern and pump shed at opposite ends of the bridge.'][i]||'Clive’s coat at the boathouse';
      photo.append(image);
      const note=el('div',null,'note');note.setAttribute('role','status');
      const say=s=>{note.textContent=s};
      foot.append(el('small',available?'Stamps and endings saved on this device.':'Progress lasts for this session.'),link('Explore StoryDev','https://storydev.rbgames.dev/'));
      const privacy=control('Analytics settings',()=>{},'muted');
      privacy.setAttribute('data-story-privacy','');
      foot.append(privacy);
      pane.append(photo,side);dialog.replaceChildren(header,nav,pane,foot);dialog.scrollTop=0;
      if(dialog.open)nav.children[i+1].focus({preventScroll:true});
      if(i<0){
        const portrait=el('img');portrait.src='Coot_smug.png';portrait.alt='Clive Coot';
        portrait.style.cssText='position:absolute;inset:5% auto auto 12%;height:104%;width:76%;object-fit:contain';photo.append(portrait);
        side.append(el('div',solved.size+' / 3 FIELD TESTS','stamp'),el('h2','Detective’s notebook'),
          el('p',unlocked<0?'Follow the story to the pier to open your first field test.':solved.size<3?'Complete the three field tests to earn a detective print. Reopen any unlocked location above.':'All three tests cracked. Even the mac is impressed.'));
        if(solved.size===3){
          const download=control('Save detective print',async()=>{
            download.disabled=true;download.textContent='Developing…';
            try{await printCard();download.textContent='Save another copy'}catch{download.textContent='Try download again'}
            finally{download.disabled=false}
          });
          side.append(download);
        }
        side.append(el('h3','Endings found   ·   '+seen.size+' / 3'));
        const list=el('ol');endings.forEach((id,j)=>list.append(el('li',seen.has(id)?titles[j]:'Undiscovered')));side.append(list);
        return;
      }
      const st=stages[i]??={found:new Set(),step:0};
      const found=st.found,buttons=[],actions=el('div',null,'actions'),controls=el('div',null,'controls');
      const title=el('h2',['The lock at the pier','The matching entry','A signal in the dark'][i]);
      const intro=el('p'),label=el('div','FIELD TEST   '+(i+1)+' / 3','stamp');
      side.append(label,title,intro,actions,note,controls);
      let misses=0;
      const hints=[
        ['Look at the brass lock on the left.','There’s something pale on the boards.','Search the tall reeds on the right.'],
        ['Look under the mirror for a smudge.','Check the open book on the right.'],
        ['The lantern is on the left. The shed door is on the right.']
      ];
      const asides=[
        ['Another wet plank. That makes thirty-seven.','Nothing here but my reflection. Excellent beak, though.','Try the box, the boards or the reeds.'],
        ['Lavender shampoo. No alibi.','The towels are keeping quiet.','Try the mirror or the book.'],
        ['The water replies with a plop.','No reply from the railing.','Try the light or the shed door.']
      ];
      photo.onclick=()=>{say(asides[i][misses++%3]);sound(155)};
      function target(name,x,y,w,h,fn){
        const j=buttons.length;
        const b=control('',()=>{b.classList.remove('mark');b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),320);fn(j)});
        b.setAttribute('aria-label',name);b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
        if(found.has(j))b.classList.add('found');buttons.push(b);photo.append(b);
      }
      function done(message){
        pane.classList.remove("quiz");win[i]=true;solved.add(places[i]);persist();award(i);update();sound(392,523,659,784);
        for(const b of buttons)b.disabled=true;
        photo.onclick=null;
        label.textContent='✓  TEST SOLVED   ·   '+solved.size+' OF 3';label.className='stamp';
        intro.textContent=message;
        const reward=solved.size===3?'Your detective print is in the file.':(3-solved.size===1?'One more test for your detective print.':'Two more tests for your detective print.');
        say(reward);
        actions.replaceChildren();controls.replaceChildren(control(lastPanel?'Back to results':'Continue story',close),control('Case file',()=>render(-1),'muted'));
        nav.children[i+1].textContent='✓ '+places[i];controls.firstChild.focus({preventScroll:true});
      }
      function question(){
        pane.classList.add('quiz');
        intro.textContent=i===0?'The hinge is sound. There are scratches around the keyhole and no pry marks. How was the box most likely opened?':'The pier receipt says wig adhesive at 11:45 pm. Which line in the ledger matches both details?';
        say(i===0?'What fits a keyhole without breaking the lock?':'Watch the time as well as the item.');
        for(const b of buttons)b.disabled=true;
        photo.onclick=null;
        const answers=i===0?['With a key','By pulling off the hinge','Rocco broke the lock']:['11:15 pm   ·   Wig adhesive','11:45 pm   ·   Wig adhesive','11:45 pm   ·   Lavender wax'];
        actions.replaceChildren(...answers.map((answer,j)=>control(answer,()=>{
          if(j===i)done(i===0?'A key fits the evidence. It tells us how the box opened, but we still need to find out who borrowed it.':'The torn edges fit. Vesper paid for the adhesive at 11:45 pm. The next entry is rent for the pump shed.');
          else{say(i===0?(j===2?'The scratches alone can’t name a suspect. Try again.':'The hinge is still in place. Look at the keyhole.'):(j===0?'Right item. Check the minutes.':'Right time. Check what was bought.'));sound(220,165)}
        })));
        controls.replaceChildren(control('Hint',()=>say(i===0?'Think of what normally opens a lock.':'Look for 45 minutes past eleven and the word adhesive.'),'muted'));
      }
      if(i<2){
        const clues=i===0?[
          ['Lock',15,49,15,27,'There are scratches near the keyhole. No pry marks.'],
          ['Paper',54,64,16,19,'A receipt for wig adhesive, stamped 11:45 pm.'],
          ['Reeds',92,52,15,44,'Orange fluff caught inside a folded reed.']
        ]:[
          ['Mirror',35,26,22,32,'Orange ink on the frame. Someone has been keeping accounts.'],
          ['Ledger',77,53,22,21,'The open ledger has three transactions. Check the receipt against them.']
        ];
        intro.textContent=i===0?'Find the lock, a scrap of paper and the reeds. Tap each one to inspect it.':'Find the mirror with the ink mark and the open ledger. Tap both to compare the records.';
        const count=()=>label.textContent=places[i].toUpperCase()+'   ·   '+found.size+' / '+clues.length+' FOUND';
        function next(){controls.replaceChildren(control(i===0?'Test your theory':'Compare entries',question))}
        clues.forEach(([name,x,y,w,h,msg])=>target(name,x,y,w,h,j=>{
          found.add(j);buttons[j].classList.add('found');count();say(msg);sound(440+70*j,660+70*j);
          if(found.size===clues.length)next();
        }));
        count();say('Select Hint to highlight a place to search.');
        controls.append(control('Hint',()=>{
          const j=buttons.findIndex((b,k)=>!found.has(k));
          if(j>=0){buttons[j].classList.add('mark');say(hints[i][j])}
        },'muted'));
        if(found.size===clues.length)next();
      }else{
        const signal=[0,1,1,0],names=['Lamp','Door'];
        intro.textContent='Barnaby knows our signal. Flash the lamp and knock on the shed door in this order.';
        const strip=el('div',null,'lampcode');actions.append(strip);
        function show(){strip.replaceChildren(...signal.map((id,j)=>el('span',(j<st.step?'✓ ':'')+names[id],j<st.step?'lit':'')))}
        function hit(j){
          if(signal[st.step]!==j){sound(164);say('A quiet splash. Try the '+names[signal[st.step]].toLowerCase()+' next.');return}
          sound(j===0?880:261);st.step++;show();
          if(st.step===signal.length){done('Two taps answer from the shed. Barnaby heard you! Give him a moment to tell his side.');return}
          say((j===0?'A flash on the water.':'Knock!')+' '+st.step+' of 4.');
        }
        target('Lantern',14,23,16,31,hit);target('Shed door',87,30,15,22,hit);
        show();say('Tap the objects in the picture. Take your time.');
        controls.append(control('Hint',()=>{buttons[signal[st.step]].classList.add('mark');say(hints[2][0])},'muted'));
      }
      if(win[i]){
        actions.replaceChildren();controls.replaceChildren(control('Play again',()=>{win[i]=false;stages[i]=null;render(i)}),control('Case file',()=>render(-1),'muted'));
        intro.textContent='Test solved. Your stamp is in the case file.';label.textContent='✓ '+places[i].toUpperCase();
        buttons.forEach(b=>b.disabled=true);photo.onclick=null;say('Try the test again or return to the story.');
      }
    }
    function tick(node,panel){
      if(panel&&(panel!==lastPanel||panel.dataset.outcome!==node)){
        panel.dataset.outcome=node;
        window.dispatchEvent(new CustomEvent('rb-story-end', {detail:{ending:node,fresh:!seen.has(node)}}));
        lastPanel=panel;seen.add(node);unlocked=2;persist();
        const card=panel.firstElementChild;
        if(!card.querySelector('.file-result')){
          card.append(el('p',null,'file-result'),control('Open case file',()=>open(-1),'file-btn'));
          const more=el('p');more.append(link('Play Bellwick free','https://rbgames.dev/games/bellwick/'),'  ·  ',link('Get StoryDev','https://storydev.rbgames.dev/#downloads'));card.append(more);
        }
        update();
      }
      if(!panel)lastPanel=null;
      if(node===previous)return;
      previous=node;place=nodeSets.findIndex(re=>re.test(node));
      if(place>unlocked){unlocked=place;persist()}
      update();
      if(['PIER_HUB','ACT2_START','PUMP_SHED'].includes(node)&&!visited.has(node)&&!solved.has(places[place])){
        visited.add(node);clearTimeout(waiting);
        waiting=setTimeout(()=>{
          if(previous===node&&!dialog.open&&!read('VN_SystemMenuVisible')&&!read('VN_NameInputActive')&&!game.isPaused()&&!document.hidden)open(place);
        },650);
      }
    }
    return {scene,tick,destroy(){clearTimeout(waiting);close();dialog.remove();start.remove()}};
  }
  async function printCard(){
    const load=async file=>{const img=new Image();img.src=file;await img.decode();return img};
    const [bg,coot]=await Promise.all([load('BG_DuckPond_Pier.png'),load('Coot_smug.png')]);
    const canvas=el('canvas');canvas.width=1600;canvas.height=1000;
    const ctx=canvas.getContext('2d');ctx.drawImage(bg,0,0,1600,1000);
    const shade=ctx.createLinearGradient(0,0,1450,0);shade.addColorStop(0,'#160d18');shade.addColorStop(.52,'#1a111fd9');shade.addColorStop(1,'#2d102000');
    ctx.fillStyle=shade;ctx.fillRect(0,0,1600,1000);ctx.drawImage(coot,695,100,940,920);
    ctx.strokeStyle='#f8c779';ctx.lineWidth=5;ctx.strokeRect(32,32,1536,936);ctx.lineWidth=2;ctx.strokeRect(45,45,1510,910);
    function write(text,y,size,color='#ffeed1'){ctx.fillStyle=color;ctx.font='bold '+size+'px Georgia, serif';ctx.fillText(text,105,y,740)}
    write('D U C K   P O N D    /    0 1',200,36,'#ffcb86');write('Clive Coot',388,130);write('A Bald-Faced Lie',475,64,'#ffd28c');
    write('Honorary detective',694,59);write('Pier  •  Salon  •  South Bridge',766,39);write('RB GAMES    /    MADE WITH STORYDEV',901,28,'#ffe2aa');
    const a=el('a');a.download='Clive-Coot-Detective.png';a.href=canvas.toDataURL();document.body.append(a);a.click();a.remove();
  }
  return {
    tick(scene,ui,node,panel){
      if(active?.scene!==scene){active?.destroy();active=init(scene,ui)}
      active.tick(node,panel);
    },
    leave(scene){if(active?.scene===scene){active.destroy();active=null}}
  };
})();
