gdjs.DemoEndCode = {};
gdjs.DemoEndCode.localVariables = [];
gdjs.DemoEndCode.idToCallbackMap = new Map();
gdjs.DemoEndCode.GDDemoEndTitleObjects1= [];
gdjs.DemoEndCode.GDDemoEndTitleObjects2= [];
gdjs.DemoEndCode.GDDemoEndSubtitleObjects1= [];
gdjs.DemoEndCode.GDDemoEndSubtitleObjects2= [];
gdjs.DemoEndCode.GDDemoEndBodyObjects1= [];
gdjs.DemoEndCode.GDDemoEndBodyObjects2= [];
gdjs.DemoEndCode.GDDemoEndFooterObjects1= [];
gdjs.DemoEndCode.GDDemoEndFooterObjects2= [];
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1= [];
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects2= [];
gdjs.DemoEndCode.GDDemoEndBGObjects1= [];
gdjs.DemoEndCode.GDDemoEndBGObjects2= [];
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects1= [];
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects2= [];
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1= [];
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects2= [];
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1= [];
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects2= [];
gdjs.DemoEndCode.GDSD_9595ButtonObjects1= [];
gdjs.DemoEndCode.GDSD_9595ButtonObjects2= [];
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects1= [];
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects2= [];
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects1= [];
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects2= [];
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects1= [];
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects2= [];
gdjs.DemoEndCode.GDSD_9595PresetObjects1= [];
gdjs.DemoEndCode.GDSD_9595PresetObjects2= [];
gdjs.DemoEndCode.GDSD_9595TabObjects1= [];
gdjs.DemoEndCode.GDSD_9595TabObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects2= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects1= [];
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects2= [];
gdjs.DemoEndCode.GDStoryDevTitleObjects1= [];
gdjs.DemoEndCode.GDStoryDevTitleObjects2= [];
gdjs.DemoEndCode.GDSD_9595DevModeObjects1= [];
gdjs.DemoEndCode.GDSD_9595DevModeObjects2= [];
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects1= [];
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects2= [];
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects1= [];
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects2= [];


gdjs.DemoEndCode.userFunc0x1559928 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Story-owned appearance. This is deliberately separate from the editor skin.
(() => {
  const game = runtimeScene.getGame();
  if (game.storyDevAppearance) return;
  const fonts = game.getGameData().resources.resources.filter(r => r.kind === 'font').map(r => r.name);
  const copy = value => JSON.parse(JSON.stringify(value));
  const hex = value => '#' + value.split(';').map(n => Number(n).toString(16).padStart(2, '0')).join('');
  const limits = {x:[0,1080], y:[0,620], width:[200,1280], height:[100,720], padding:[0,64], fontSize:[12,64], nameSize:[12,64], opacity:[0,100]};
  const cameraDefaults = () => ({mode:'none',zoom:115,duration:6,focusX:50,focusY:50});
  const parseCamera = value => {
    if(value===undefined)return cameraDefaults();
    if(!value || !['none','push-in','pull-out','pan-left','pan-right'].includes(value.mode))throw Error('Unknown scene camera movement.');
    const camera={mode:value.mode};
    for(const [key,min,max] of [['zoom',100,160],['duration',1,30],['focusX',0,100],['focusY',0,100]]){
      if(!Number.isFinite(value[key])||value[key]<min||value[key]>max)throw Error('Invalid camera setting: '+key);
      camera[key]=value[key];
    }
    return camera;
  };
  const playerMenuDefaults = () => ({enabled:true,history:true,relationships:true,textSpeed:true,audio:true,developer:false,width:520,title:'Game menu',labels:{settings:'Settings',history:'History',relationships:'Relationships',textSpeed:'Text speed',audio:'Volume',slow:'Slow',normal:'Normal',fast:'Fast',instant:'Instant',mute:'Mute',unmute:'Unmute',newer:'Newer',older:'Older',close:'Close'}});
  const parsePlayerMenu = value => {
    const defaults=playerMenuDefaults();if(value===undefined)return defaults;
    if(!value||typeof value!=='object')throw Error('Invalid player menu.');
    const result={};
    for(const key of ['enabled','history','relationships','textSpeed','audio','developer']){if(typeof value[key]!=='boolean')throw Error('Invalid player menu option: '+key);result[key]=value[key];}
    if(!Number.isFinite(value.width)||value.width<420||value.width>760)throw Error('Player menu width must be 420–760 px.');result.width=value.width;
    const label=(text,key)=>{if(typeof text!=='string'||!text.trim()||text.trim().length>40)throw Error('Use 1–40 characters for '+key+'.');return text.trim();};
    result.title=label(value.title,'menu title');result.labels={};
    for(const key of Object.keys(defaults.labels))result.labels[key]=label(value.labels?.[key],key);
    return result;
  };
  const initial = () => ({version:1, dialogue:null, menu:'top',preset:null,camera:cameraDefaults(),playerMenu:playerMenuDefaults()});
  const presets = [
    {id:'newsprint-bottom',name:'Newsprint · Bottom wrapper',pack:'newsprint',skin:'newsprint',menu:'bottom',
      dialogue:{x:24,y:466,width:1232,height:160,padding:24,font:'Nunito-SemiBold.ttf',fontSize:30,nameSize:27,textColor:'#f5f1e2',nameColor:'#ff7364',boxColor:'#121216',opacity:96,shape:'square'}},
    {id:'newsprint-side',name:'Newsprint · Right pop-out',pack:'newsprint',skin:'newsprint',menu:'right',
      dialogue:{x:24,y:466,width:970,height:180,padding:24,font:'Nunito-SemiBold.ttf',fontSize:30,nameSize:27,textColor:'#f5f1e2',nameColor:'#ff7364',boxColor:'#121216',opacity:96,shape:'clipped'}},
    {id:'theatre-side',name:'Paper Theatre · Left pop-out',pack:'paper-theatre',skin:'theatre',menu:'left',stage:{ActorX:780,ActorW:480},
      dialogue:{x:288,y:82,width:500,height:212,padding:24,font:'Nunito-SemiBold.ttf',fontSize:28,nameSize:25,textColor:'#241e46',nameColor:'#4b3192',boxColor:'#efeafd',opacity:98,shape:'rounded'}},
    {id:'theatre-bottom',name:'Paper Theatre · Bottom wrapper',pack:'paper-theatre',skin:'theatre',menu:'bottom',
      dialogue:{x:24,y:456,width:1232,height:170,padding:28,font:'Nunito-SemiBold.ttf',fontSize:30,nameSize:27,textColor:'#241e46',nameColor:'#4b3192',boxColor:'#efeafd',opacity:98,shape:'pill'}}
  ];
  const api = game.storyDevAppearance = {
    fonts, limits, presets, shapes:['square','rounded','pill','clipped'], state:initial(), revision:0, parseCamera,parsePlayerMenu,
    defaults() {
      const look = game.storyDevPacks?.look, skin = game.storyDevUI?.skins[game.storyDevUI.current];
      return {x:look?.PanelX ?? 26, y:look?.PanelY ?? 449, width:look?.PanelW ?? 552, height:look?.PanelH ?? 248,
        padding:18, font:'Nunito-Light.ttf', fontSize:look?.TextSize ?? 20, nameSize:look?.NameSize ?? 27,
        textColor:look ? hex(look.TextColour) : (skin?.text || '#f7f5ef'),
        nameColor:look ? hex(look.NameColour) : (skin?.text || '#f7f5ef'),
        boxColor:look ? hex(look.PanelColour) : '#202225', opacity:look ? Math.round(look.PanelOpacity / 2.55) : 65,shape:'rounded'};
    },
    parse(value) {
      if (value === undefined) return initial(); // Documents made before the appearance editor.
      if (!value || value.version !== 1 || !['top','bottom','left','right'].includes(value.menu)) throw Error('Unsupported story appearance.');
      const userPreset=typeof value.preset==='string'&&/^user-[0-9a-f-]{36}$/i.test(value.preset);
      const preset=presets.some(p=>p.id===value.preset)||userPreset?value.preset:null;
      const presetName=userPreset&&typeof value.presetName==='string'?value.presetName.trim().slice(0,80):null;
      const identity=presetName?{presetName}:{};
      const camera=parseCamera(value.camera);
      const playerMenu=parsePlayerMenu(value.playerMenu);
      if (value.dialogue === null) return {version:1, dialogue:null, menu:value.menu,preset,...identity,camera,playerMenu};
      const d = value.dialogue;
      if (!d || typeof d !== 'object') throw Error('Invalid dialogue appearance.');
      const result = {};
      for (const [key,[min,max]] of Object.entries(limits)) {
        if (!Number.isFinite(d[key]) || d[key] < min || d[key] > max) throw Error('Invalid dialogue setting: ' + key);
        result[key] = d[key];
      }
      if (d.x+d.width > 1280 || d.y+d.height > 720 || d.padding*2 > d.width-48 || d.padding*2+Math.ceil(d.nameSize*1.4)+8+d.fontSize*1.4 > d.height) throw Error('The dialogue box or its padding does not fit the stage.');
      if (!fonts.includes(d.font)) throw Error('The story uses a font that is not bundled in this template.');
      result.font = d.font;
      result.shape=d.shape===undefined?'rounded':d.shape;
      if(!this.shapes.includes(result.shape))throw Error('Unknown dialogue box shape.');
      for (const key of ['textColor','nameColor','boxColor']) {
        if (typeof d[key] !== 'string' || !/^#[0-9a-f]{6}$/i.test(d[key])) throw Error('Invalid dialogue colour.');
        result[key] = d[key].toLowerCase();
      }
      return {version:1, dialogue:result, menu:value.menu,preset,...identity,camera,playerMenu};
    },
    fit(d) {
      d = {...d};
      for (const [key,[min,max]] of Object.entries(limits)) d[key] = Math.round(Math.max(min, Math.min(max, Number(d[key]))));
      d.padding = Math.min(d.padding, Math.floor((d.width-48)/2));
      d.height = Math.max(d.height, Math.ceil(d.padding*2+d.nameSize*1.4+8+d.fontSize*1.4));
      d.x = Math.min(d.x, 1280-d.width); d.y = Math.min(d.y, 720-d.height);
      return d;
    },
    current() { return copy(this.state.dialogue || this.fit(this.defaults())); },
    change(patch) { this.state.dialogue=this.fit({...this.current(),...patch}); this.state.preset=null;this.revision++; },
    setMenu(menu) { if(!['top','bottom','left','right'].includes(menu))return;this.state.menu=menu;this.state.preset=null;this.revision++; },
    setCamera(patch) { this.state.camera=parseCamera({...this.state.camera,...patch});this.state.preset=null;this.revision++; },
    setPlayerMenu(patch) { this.state.playerMenu=parsePlayerMenu({...this.state.playerMenu,...patch,labels:{...this.state.playerMenu.labels,...patch.labels}});this.state.preset=null;this.revision++; },
    resetDialogue() { this.state.dialogue=null;this.state.preset=null;this.revision++; },
    restore(value) { this.state=this.parse(value); this.revision++; },
    snapshot() { return copy(this.state); },
    rgb(value) { return [1,3,5].map(i=>parseInt(value.slice(i,i+2),16)).join(';'); },
    safeBox(d) {
      const left=this.state.menu==='left'?284:12,right=this.state.menu==='right'?1020:1268;
      const top=this.state.menu==='top'?82:12,bottom=this.state.menu==='bottom'?642:708;
      const width=Math.min(d.width,right-left),height=Math.min(d.height,bottom-top);
      return {x:Math.max(left,Math.min(d.x,right-width)),y:Math.max(top,Math.min(d.y,bottom-height)),width,height,top,bottom};
    },
    radius(width,height,shape) { return shape==='square'||shape==='clipped'?0:shape==='pill'?Math.min(60,width/2,height/2):20; },
    inset(d,height) { return d.shape==='pill'?Math.max(d.padding,Math.ceil(this.radius(d.width,height,d.shape)*.55)):d.padding; },
    path(ctx,width,height,shape) {
      const x=1,y=1,w=Math.max(1,width-2),h=Math.max(1,height-2);ctx.beginPath();
      if(shape==='clipped'){
        const cut=Math.min(16,w/4,h/4);ctx.moveTo(x+cut,y);ctx.lineTo(x+w-cut,y);ctx.lineTo(x+w,y+cut);ctx.lineTo(x+w,y+h-cut);ctx.lineTo(x+w-cut,y+h);ctx.lineTo(x+cut,y+h);ctx.lineTo(x,y+h-cut);ctx.lineTo(x,y+cut);ctx.closePath();
      }else ctx.roundRect(x,y,w,h,this.radius(w,h,shape));
    },
    choiceGeometry(box,padding,headerHeight,rowHeights) {
      const gap=12,headerGap=14;
      const needed=2*padding+headerHeight+headerGap+rowHeights.reduce((sum,h)=>sum+h,0)+Math.max(0,rowHeights.length-1)*gap;
      const height=Math.min(box.bottom-box.top,Math.max(box.height,needed));
      const y=Math.max(box.top,Math.min(box.y,box.bottom-height));
      let nextY=y+padding+headerHeight+headerGap;
      return {...box,y,height,padding,headerY:y+padding,rows:rowHeights.map(h=>{const row={x:box.x+padding,y:nextY,width:box.width-2*padding,height:h};nextY+=h+gap;return row;}),overflow:needed>height};
    }
  };
})();
};
gdjs.DemoEndCode.userFunc0x15da698 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Story-owned player welcome. The creator tour is deliberately separate.
(() => {
  const game=runtimeScene.getGame();if(game.storyDevWelcome)return;
  if(typeof FontFace!=='undefined')for(const [file,weight] of [['Nunito-Light.ttf','400'],['Nunito-SemiBold.ttf','600']]){const resource=game.getResourceLoader().getResource(file);if(resource){const font=new FontFace('StoryDevUI','url('+JSON.stringify(game.getResourceLoader().getFullUrl(resource.file))+')',{weight});font.load().then(face=>document.fonts.add(face)).catch(()=>{});}}
  const initial=()=>({version:1,enabled:true,title:'Before you begin',message:'Read the scene, then choose how you respond. Your choices decide what happens next.',button:'Begin'});
  const api=game.storyDevWelcome={state:initial(),parse(value){
    if(value===undefined)return initial();
    if(!value||value.version!==1||typeof value.enabled!=='boolean')throw Error('Unsupported player welcome.');
    const result={version:1,enabled:value.enabled};
    for(const [key,max] of [['title',80],['message',600],['button',32]]){
      if(typeof value[key]!=='string'||!value[key].trim()||value[key].length>max)throw Error('Invalid player welcome '+key+'.');
      result[key]=value[key].trim();
    }return result;
  },restore(value){this.state=this.parse(value);},snapshot(){return JSON.parse(JSON.stringify(this.state));}};
  try{const saved=game.getVariables().get('SD_PlayerWelcomeJSON').getAsString();if(saved)api.restore(JSON.parse(saved));}catch(error){}
})();
};
gdjs.DemoEndCode.userFunc0x137d940 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Shared by the cinematic and responsive course players.
(() => {
  const game = runtimeScene.getGame();
  if (game.storyDevReports) return;
  const download = (name, data, type) => {
    const url = URL.createObjectURL(new Blob([data], {type}));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };
  game.storyDevReports = {
    newRun(scene) {
      return {scene, id: crypto.randomUUID(), title: 'Training', score: 0,
        completed: false, feedback: '', startedAt: new Date().toISOString(),
        startedTime: performance.now(), choices: [], feedbackHistory: [], learner: ''};
    },
    data(run) {
      return {format: 'storydev-learner-report', version: 1, attemptId: run.id,
        course: run.title, learner: run.learner, startedAt: run.startedAt,
        completedAt: run.completedAt, durationSeconds: run.durationSeconds,
        score: run.score, maximumScore: run.maxScore, percentage: run.percentage,
        passed: run.passed, choices: run.choices, feedback: run.feedbackHistory};
    },
    addControls(card, run) {
      const label = document.createElement('label');
      label.textContent = 'Learner name or ID ';
      label.style.cssText='display:grid;gap:7px;margin:18px 0';
      const input = document.createElement('input');
      input.type = 'text'; input.maxLength = 120; input.value = run.learner;
      input.style.cssText='font:inherit;box-sizing:border-box;min-height:44px;padding:8px 12px;width:100%;border:1px solid var(--sd-border,#888);border-radius:7px';
      input.autocomplete = 'off';
      input.oninput = () => {run.learner = input.value.trim();};
      label.append(input);
      const list = document.createElement('ol');
      for (const choice of run.choices) {
        const item = document.createElement('li');
        item.textContent = choice.answer;
        list.append(item);
      }
      const feedback = document.createElement('ul');
      for (const text of run.feedbackHistory) {
        const item = document.createElement('li'); item.textContent = text;
        feedback.append(item);
      }
      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin:20px 0';
      const action = (text, fn) => {
        const button = document.createElement('button');
        button.type = 'button'; button.textContent = text; button.onclick = fn;
        button.style.cssText = 'padding:12px;border-radius:6px;cursor:pointer';
        actions.append(button);
      };
      action('Download results JSON', () => download('StoryDev-results.json',
        JSON.stringify(this.data(run), null, 2), 'application/json'));
      action('Download printable report', () => {
        const data = this.data(run);
        const report = document.implementation.createHTMLDocument(data.course + ' — Results');
        report.documentElement.lang = 'en';
        const encoding = report.createElement('meta'); encoding.setAttribute('charset', 'utf-8'); report.head.prepend(encoding);
        const meta = report.createElement('meta'); meta.name = 'viewport';
        meta.content = 'width=device-width, initial-scale=1'; report.head.append(meta);
        const style = report.createElement('style');
        style.textContent = 'body{font:17px system-ui,sans-serif;line-height:1.6;max-width:800px;margin:40px auto;padding:24px;color:#17213a}h1{line-height:1.2}button{padding:12px;font:inherit}@media print{button{display:none}body{margin:0}}';
        const palette=game.storyDevUI?.skins[game.storyDevUI.current];
        if(palette)style.textContent+='body{background:'+palette.background+';color:'+palette.text+'}button{background:'+palette.panel+';color:'+palette.text+';border:1px solid '+palette.border+'}@media print{body{background:white;color:#17213a}}';
        report.head.append(style);
        const add = (tag, text) => {
          const element = report.createElement(tag); element.textContent = text;
          report.body.append(element);
        };
        add('h1', data.course);
        add('p', 'Learner — ' + (data.learner || 'Name not provided'));
        add('p', 'Attempt — ' + data.attemptId);
        add('p', 'Completed — ' + data.completedAt);
        add('p', 'Duration — ' + data.durationSeconds + ' seconds');
        add('p', 'Score — ' + data.score + ' / ' + (data.maximumScore ?? 'unavailable') +
          (data.percentage === null ? '' : ' (' + data.percentage + '%)'));
        add('p', data.passed === null ? 'Pass result unavailable' : data.passed ? 'Passed' : 'Not passed');
        add('h2', 'Choices');
        for (const [i, choice] of data.choices.entries()) add('p', (i + 1) + '. ' + choice.answer);
        add('h2', 'Feedback');
        for (const text of data.feedback) add('p', text);
        const print = report.createElement('button'); print.textContent = 'Print / Save as PDF';
        print.setAttribute('onclick', 'window.print()'); report.body.append(print);
        add('p', 'Generated from this learner’s local StoryDev attempt.');
        download('StoryDev-report.html', '<!doctype html>\n' + report.documentElement.outerHTML, 'text/html');
      });
      const note = document.createElement('p');
      note.textContent = 'Download your results to keep or share them. This course keeps the current attempt in this session.';
      note.style.fontSize = '14px';
      card.append(label, list, feedback, actions, note);
    }
  };
})();
};
gdjs.DemoEndCode.userFunc0x9c1e20 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Original StoryDev interface skins. Panels are drawn locally from colour tokens.
(() => {
  const game = runtimeScene.getGame();
  if (!game.storyDevUI) {
    const skins = {
      'studio-dark': {name:'Studio Dark', background:'#0c1320', panel:'#1b2539', text:'#f5f2ff', accent:'#c3a9ff', border:'#566580', radius:'9px', opacity:1},
      'lavender-light': {name:'Lavender Light', background:'#f7f3ed', panel:'#f2eaf9', text:'#2a2438', accent:'#6946ac', border:'#a38eb2', radius:'12px', opacity:1},
      glass: {name:'Glass', background:'#17191b', panel:'rgba(25,27,30,.48)', text:'#f7f5ef', accent:'#f0e5c9', border:'rgba(255,255,255,.45)', radius:'16px', opacity:.48},
      newsprint: {name:'Newsprint', background:'#d7d2c5', panel:'#f4efdf', text:'#262424', accent:'#a52f32', border:'#393736', radius:'2px', opacity:.97},
      theatre: {name:'Paper Theatre', background:'#302745', panel:'#eae3f6', text:'#31284c', accent:'#71499d', border:'#8b72ad', radius:'8px', opacity:.96}
    };
    const textures = new Map();
    const manager = game.getImageManager();
    const nativeTexture = manager.getPIXITexture.bind(manager);
    manager.getPIXITexture = name => textures.get(name) || nativeTexture(name);
    const style = document.createElement('style'); style.id = 'storydev-ui-skins';
    style.textContent = `
      [id^=sdt-],#storydev-pack-panel,#storydev-open-packs,#storydev-creator-bar{font-family:Nunito,system-ui,sans-serif!important;color:var(--sd-text)!important}
      #sdt-tools-drawer,#sdt-tools-drawer header,#sdt-mobile-player section,#sdt-training-overlay>div,#storydev-pack-panel{background:var(--sd-panel)!important;color:var(--sd-text)!important;border:1px solid var(--sd-border)!important;border-radius:var(--sd-radius)!important;backdrop-filter:blur(22px);box-shadow:0 14px 55px #0005!important}
      #sdt-training-overlay{background:#08101b66!important}
      #sdt-mobile-player{background:var(--sd-bg)!important}
      [id^=sdt-] button,[id^=sdt-] select,#storydev-tools-toggle,#storydev-pack-panel button,#storydev-pack-panel select,#storydev-open-packs,#storydev-creator-bar button,#storydev-creator-bar select{background:var(--sd-panel)!important;color:var(--sd-text)!important;border:1px solid var(--sd-border)!important;border-radius:var(--sd-radius)!important;font:inherit;min-height:42px;box-sizing:border-box;padding:9px 13px;cursor:pointer}
      [id^=sdt-] button:hover,#storydev-pack-panel button:hover{outline:2px solid var(--sd-accent)}
      [id^=sdt-] button:focus-visible,#storydev-pack-panel button:focus-visible{outline:3px solid var(--sd-accent);outline-offset:2px}
      [id^=sdt-] p,[id^=sdt-] h1,[id^=sdt-] h2,#storydev-pack-panel output,#storydev-pack-panel pre{color:var(--sd-text)!important}
      textarea,input[type=text]{background:var(--sd-panel)!important;color:var(--sd-text)!important;border-color:var(--sd-border)!important}
      #storydev-creator-bar{position:static;display:grid;grid-template-columns:1fr;gap:8px;margin:12px 16px;padding:10px;background:var(--sd-panel);border:1px solid var(--sd-border);border-radius:var(--sd-radius);font:14px system-ui}
      #storydev-creator-bar label{display:grid;gap:6px}
      #storydev-creator-bar select,#sdt-tools-drawer select{width:100%}
      #sdt-tools-drawer summary,#sdt-tools-drawer details{background:var(--sd-panel)!important;color:var(--sd-text)!important;border-color:var(--sd-border)!important}
      #sdt-tools-drawer button{width:100%;text-align:center;display:flex;align-items:center;justify-content:center}
      #storydev-pack-panel button,#storydev-tools-toggle{display:inline-flex;align-items:center;justify-content:center;text-align:center}
      #sdt-tools-drawer header button{width:70px}
      html[data-storydev-skin=glass] #sdt-tools-drawer,
      html[data-storydev-skin=glass] #storydev-pack-panel,
      html[data-storydev-skin=glass] #sdt-training-overlay>div{
        background:linear-gradient(135deg,#ffffff25,#20222570 40%,#101214a8)!important;
        backdrop-filter:blur(28px) saturate(115%);-webkit-backdrop-filter:blur(28px) saturate(115%);
        box-shadow:inset 0 1px 0 #ffffff80,inset 0 -1px 0 #ffffff18,0 20px 60px #0007!important;
      }
      html[data-storydev-skin=glass] #sdt-tools-drawer button,
      html[data-storydev-skin=glass] #storydev-tools-toggle,
      html[data-storydev-skin=glass] #storydev-pack-panel button{
        background:linear-gradient(160deg,#ffffff26,#ffffff08 50%,#0000001f)!important;
        box-shadow:inset 0 1px 0 #ffffff57,0 3px 12px #0002;
      }
      html[data-storydev-skin=glass] textarea,
      html[data-storydev-skin=glass] input[type=text]{background:#11131554!important}
      html[data-storydev-skin=glass] select option{background:#252729;color:#f7f5ef}


    `;
    style.textContent+=`
      html{background:var(--sd-bg,#0c1320)}
      html[data-storydev-skin=newsprint]{--sd-workspace-pattern:repeating-linear-gradient(0deg,#3937361f 0 1px,transparent 1px 18px)}
      html[data-storydev-skin=theatre]{--sd-workspace-pattern:linear-gradient(45deg,#8b72ad24 25%,transparent 25% 75%,#8b72ad24 75%)}
      html[data-storydev-skin=glass]{--sd-workspace-pattern:linear-gradient(145deg,#95877920,#ffffff05 52%,#70645e20)}
      #storydev-welcome-screen:has([data-theme-picker]){
        color:var(--sd-text);background:linear-gradient(130deg,var(--sd-bg),var(--sd-panel));
      }
      #storydev-welcome-screen:has([data-theme-picker]) :is(p,small){color:inherit}
      #storydev-welcome-screen:has([data-theme-picker]) .sd-kicker{color:inherit}
      #storydev-welcome-screen:has([data-theme-picker]) section{border-color:var(--sd-border);background:var(--sd-panel);border-radius:var(--sd-radius)}
      #storydev-welcome-screen:has([data-theme-picker]) :is(button,select){border-color:var(--sd-border);background:var(--sd-panel);color:var(--sd-text);border-radius:var(--sd-radius)}
      #storydev-welcome-screen:has([data-theme-picker]) button:first-of-type{box-shadow:inset 4px 0 var(--sd-accent)}
      #storydev-welcome-screen [data-theme-picker]{display:flex;gap:8px;align-items:center;margin-top:8px}
      #storydev-welcome-screen [data-theme-picker] select{min-height:42px;padding:4px 8px;font:inherit;border:1px solid var(--sd-border)}
      #storydev-welcome-screen{padding-top:max(clamp(10px,4vw,48px),env(safe-area-inset-top));padding-bottom:max(12px,env(safe-area-inset-bottom))}
    `;
    document.head.append(style);
    game.storyDevUI = {
      skins, current:'studio-dark', version:0,
      set(id) {
        if (!Object.hasOwn(skins,id)) return;
        this.current=id; this.version++;
        document.documentElement.dataset.storydevSkin=id;
        document.documentElement.style.colorScheme=['glass','studio-dark'].includes(id)?'dark':'light';
        try { localStorage.setItem('storydev.interface.theme',id); } catch (_) {}
        for (const [key,value] of Object.entries({bg:skins[id].background,panel:skins[id].panel,text:skins[id].text,accent:skins[id].accent,border:skins[id].border,radius:skins[id].radius}))
          document.documentElement.style.setProperty('--sd-'+key,value);
      },
      backdrop() {
        if (!textures.has('glass-backdrop')) {
          const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;
          const ctx=canvas.getContext('2d');
          ctx.fillStyle='#17191b';ctx.fillRect(0,0,1280,720);
          ctx.filter='blur(65px)';
          for(const [x,y,rx,ry,colour] of [[170,170,270,160,'#b1a18c'],[790,110,410,100,'#797e79'],[1090,550,250,240,'#7a624d'],[430,610,320,160,'#323a38']]){
            ctx.fillStyle=colour;ctx.beginPath();ctx.ellipse(x,y,rx,ry,-.4,0,Math.PI*2);ctx.fill();
          }
          ctx.filter='none';
          const vignette=ctx.createRadialGradient(640,330,180,640,360,760);
          vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#00000099');
          ctx.fillStyle=vignette;ctx.fillRect(0,0,1280,720);
          textures.set('glass-backdrop',manager.getInvalidPIXITexture().constructor.from(canvas));
        }
        return textures.get('glass-backdrop');
      },
      texture(width,height,button,hover) {
        const key=[this.current,width,height,button,hover].join('/');
        if (!textures.has(key)) {
          const canvas=document.createElement('canvas'); canvas.width=width;canvas.height=height;
          const ctx=canvas.getContext('2d'), skin=skins[this.current];
          if (this.current==='glass') {
            const radius=Math.min(12,width/4,height/4);
            ctx.beginPath();ctx.roundRect(1,1,width-2,height-2,radius);ctx.clip();
            const body=ctx.createLinearGradient(0,0,width*.35,height);
            body.addColorStop(0,hover?'rgba(255,255,255,.25)':'rgba(255,255,255,.16)');
            body.addColorStop(.45,'rgba(20,22,25,.4)');
            body.addColorStop(1,'rgba(12,14,16,.58)');
            ctx.fillStyle=body;ctx.fillRect(0,0,width,height);
            const reflection=ctx.createLinearGradient(0,0,width,height*.6);
            reflection.addColorStop(0,'#ffffff24');reflection.addColorStop(.28,'#ffffff02');
            reflection.addColorStop(.52,'#ffffff00');reflection.addColorStop(.58,'#ffffff14');reflection.addColorStop(.69,'#ffffff00');
            ctx.fillStyle=reflection;ctx.fillRect(0,0,width,height);
            // Fine, deterministic grain gives the clear surface a frosted finish.
            ctx.fillStyle='rgba(255,255,255,.035)';
            for(let y=3;y<height;y+=3)for(let x=3;x<width;x+=3)
              if((x*17+y*13)%11<3)ctx.fillRect(x,y,1,1);
            ctx.strokeStyle=hover?'rgba(255,255,255,.85)':'rgba(255,255,255,.43)';
            ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(1,1,width-2,height-2,radius);ctx.stroke();
            ctx.strokeStyle='rgba(255,255,255,.19)';ctx.lineWidth=1;
            ctx.beginPath();ctx.moveTo(radius,3);ctx.lineTo(width-radius,3);ctx.stroke();
          } else {
          ctx.fillStyle=skin.panel;ctx.globalAlpha=skin.opacity;
          ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
          const glow=ctx.createLinearGradient(0,0,0,height);
          glow.addColorStop(0,hover?'#ffffff40':'#ffffff1f');glow.addColorStop(1,'#ffffff00');
          ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
          ctx.strokeStyle=hover?skin.accent:skin.border;ctx.lineWidth=2;ctx.strokeRect(1,1,width-2,height-2);
          if(button){ctx.fillStyle=skin.accent;ctx.fillRect(1,height-4,width-2,3);}
          }
          textures.set(key,manager.getInvalidPIXITexture().constructor.from(canvas));
        }
        return {name:key,texture:textures.get(key)};
      }
    };
    let savedSkin;
    try { savedSkin=localStorage.getItem('storydev.interface.theme'); } catch (_) {}
    game.storyDevUI.set(Object.hasOwn(skins,savedSkin) ? savedSkin : 'studio-dark');
  }
  const ui=game.storyDevUI, skin=ui.skins[ui.current];
  const colour=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  runtimeScene.setBackgroundColor(...colour(skin.background));
  if (runtimeScene.getName()==='VN_StoryManager') {
    let backdrop=runtimeScene.storyDevGlassBackdrop;
    if(!backdrop){
      backdrop=runtimeScene.createObject('SD_UISkinBackdrop');
      backdrop.setZOrder(-10000);backdrop.setPosition(0,0);
      runtimeScene.storyDevGlassBackdrop=backdrop;
    }
    backdrop.hide(ui.current!=='glass');
    if(ui.current==='glass'){
      backdrop.getRendererObject().texture=ui.backdrop();
      backdrop.getRendererObject().width=1280;backdrop.getRendererObject().height=720;
    }
  }
  const definitions=[...game.getSceneData(runtimeScene.getName()).objects,...game.getInitialObjectsData()];
  const byName=new Map(definitions.map(object=>[object.name,object]));
  for (const object of runtimeScene.getAdhocListOfAllInstances()) {
    const name=object.getName(), data=byName.get(name);
    if (!data || name.startsWith('SD_Tutorial') || name.startsWith('SD_Pack')) continue;
    if (data.type==='TextObject::Text' && !(game.storyDevPacks?.look && ['VN_DialogueText','VN_SpeakerName'].includes(name))) {
      object.setColor(colour(skin.text).join(';'));
    }
    const panel=data.type==='PanelSpriteObject::PanelSprite';
    const button=data.type==='Sprite' && /^(SD_(Button|ChoiceButton|OpenManager|DevMode|Preset|Tab)|RedButton)/.test(name);
    if (!panel && !button) continue;
    if (panel) {
      if(object.__storyDevSkin===ui.version)continue;
      const tile=ui.texture(256,256,false,false);
      object.setTexture(tile.name,runtimeScene);
      object.setColor('255;255;255');
      object.__storyDevSkin=ui.version;
    } else {
      const sprite=object.getRendererObject();
      if(!sprite?.texture)continue;
      const tile=ui.texture(sprite.texture.width,sprite.texture.height,true,object.cursorOnObject());
      sprite.texture=tile.texture;object.setColor('255;255;255');
    }
  }
})();
};
gdjs.DemoEndCode.userFunc0x161b848 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Align labels to the existing button rectangles without resizing the buttons.
(() => {
  const names = {
    basic:'VN_QuickDemoButton',romance:'VN_DemoRomanceButton',
    conditions:'VN_DemoConditionsButton',showcase:'VN_DemoShowcaseButton',
    reset:'VN_ResetStateButton',back:'VN_BackButton',selectall:'VN_SelectAllButton',
    paste:'VN_PasteButton',validate:'VN_ValidateButton',preview:'VN_ApplyButton',
    mode:'VN_ModeButton',fix:'VN_FixButton'
  };
  const centre = (label, button) => {
    if (!label || !button || button.isHidden()) return;
    label.setWrapping(true);
    label.setWrappingWidth(Math.max(24,button.getWidth()-16));
    label.setTextAlignment('center');
    label.setVerticalTextAlignment('top');
    label.setX(button.getX()+8);
    label.setY(button.getY()+(button.getHeight()-label.getHeight())/2);
  };
  if (runtimeScene.getName()==='VN_StoryManager') {
    for (const type of ['SD_Preset','SD_Button','SD_ButtonPrimary','SD_ButtonDanger']) {
      for (const button of runtimeScene.getObjects(type)) {
        const action=button.getVariables().get('SD_Action').getAsString().toLowerCase();
        centre(runtimeScene.getObjects(names[action]||'')[0],button);
      }
    }
    centre(runtimeScene.getObjects('VN_DEVMode')[0],runtimeScene.getObjects('SD_DevMode')[0]);
  }
  if (runtimeScene.getName()==='Main') {
    for (const button of runtimeScene.getObjects('SD_ChoiceButton')) {
      const slot=button.getVariables().get('ChoiceIndex').getAsString();
      centre(runtimeScene.getObjects('VN_Choice'+slot)[0],button);
    }
  }
})();
};
gdjs.DemoEndCode.eventsList0 = function(runtimeScene) {

{


gdjs.DemoEndCode.userFunc0x1559928(runtimeScene);

}


{


gdjs.DemoEndCode.userFunc0x15da698(runtimeScene);

}


{


gdjs.DemoEndCode.userFunc0x137d940(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DemoEndBG"), gdjs.DemoEndCode.GDDemoEndBGObjects1);
{for(var i = 0, len = gdjs.DemoEndCode.GDDemoEndBGObjects1.length ;i < len;++i) {
    gdjs.DemoEndCode.GDDemoEndBGObjects1[i].getBehavior("Animation").setAnimationName("BG_SeasideRoad_Night");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DemoEndReturnButton"), gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1.length;i<l;++i) {
    if ( gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1[k] = gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1[i];
        ++k;
    }
}
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Titlescreen", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("StoryDevLinkButton"), gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1.length;i<l;++i) {
    if ( gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1[k] = gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1[i];
        ++k;
    }
}
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Titlescreen", false);
}
{gdjs.evtTools.window.openURL("https://rb-games.itch.io/storydev-vn", runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RB_Games_Logo"), gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1.length;i<l;++i) {
    if ( gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1[k] = gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1[i];
        ++k;
    }
}
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Titlescreen", false);
}
{gdjs.evtTools.window.openURL("https://rb-games.itch.io/", runtimeScene);
}
}

}


{


gdjs.DemoEndCode.userFunc0x9c1e20(runtimeScene);

}


{


gdjs.DemoEndCode.userFunc0x161b848(runtimeScene);

}


};

gdjs.DemoEndCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DemoEndCode.GDDemoEndTitleObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndTitleObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndSubtitleObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndSubtitleObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndBodyObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndBodyObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndFooterObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndFooterObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndBGObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndBGObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects2.length = 0;
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1.length = 0;
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects2.length = 0;
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1.length = 0;
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595PresetObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595PresetObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595TabObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595TabObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDStoryDevTitleObjects1.length = 0;
gdjs.DemoEndCode.GDStoryDevTitleObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595DevModeObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595DevModeObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects2.length = 0;

gdjs.DemoEndCode.eventsList0(runtimeScene);
gdjs.DemoEndCode.GDDemoEndTitleObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndTitleObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndSubtitleObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndSubtitleObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndBodyObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndBodyObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndFooterObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndFooterObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndReturnButtonObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndBGObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndBGObjects2.length = 0;
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects1.length = 0;
gdjs.DemoEndCode.GDDemoEndStoryDevVNObjects2.length = 0;
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects1.length = 0;
gdjs.DemoEndCode.GDStoryDevLinkButtonObjects2.length = 0;
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects1.length = 0;
gdjs.DemoEndCode.GDRB_9595Games_9595LogoObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonDangerObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ButtonPrimaryObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595OpenManagerObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595PresetObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595PresetObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595TabObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595TabObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Base_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Debug_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Info_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595DarkObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595Panel_9595Warning_9595LightObjects2.length = 0;
gdjs.DemoEndCode.GDStoryDevTitleObjects1.length = 0;
gdjs.DemoEndCode.GDStoryDevTitleObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595DevModeObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595DevModeObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595ChoiceButtonObjects2.length = 0;
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects1.length = 0;
gdjs.DemoEndCode.GDSD_9595UISkinBackdropObjects2.length = 0;


return;

}

gdjs['DemoEndCode'] = gdjs.DemoEndCode;
