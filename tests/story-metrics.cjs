// Local integration test. Serve the exported games from disk and intercept all analytics.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../dist'),origin='https://rbgames.dev',panel='#rb-story-privacy';
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--enable-unsafe-swiftshader']});
try {
for(const game of ['bellwick','clive']){
 const p=await browser.newPage({viewport:game==='clive'?{width:844,height:390}:{width:390,height:844}});
 const url=origin+'/games/'+game+'/',pixels=[],errors=[];let loads=0;
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,120))});
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.hostname==='tracker.metricool.com'){pixels.push(u.searchParams.get('u'));return r.fulfill({status:204})}
  if(u.hostname==='esm.sh'){loads++;return r.fulfill({contentType:'text/javascript',body:'export const analytics={init(){},optInCapturing(){},optOutCapturing(){},trackEvent(n,v){(window.log??=[]).push([n,v])}}'})}
  if(u.origin!==origin)return r.abort();
  const file=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+'/'))return r.abort();
  return r.fulfill({path:file});
 });
 const events=()=>p.evaluate(()=>window.log||[]);
 const settings=()=>p.locator('[data-story-privacy]').click();
 const allow=()=>p.locator(panel+' button').last().click();
 await p.goto(url+'?secret=hidden#test');
 await p.waitForSelector(panel+'[open]');assert.equal(loads+pixels.length,0);
 if(game==='bellwick'){
  await p.locator(panel+' button').first().click();await p.waitForFunction(()=>typeof game==='object'&&game?.id==='START');
  await p.evaluate(()=>doTap(605,562));assert.equal(await p.evaluate(()=>game.id),'KNOCK');assert.equal(loads+pixels.length,0);
  await settings();await allow();await p.waitForTimeout(200);assert.deepEqual(await events(),[]);
  await settings();await allow();assert.deepEqual(pixels,[url]);
  await p.evaluate(()=>{
   function action(dest){const b=game.layout().find(o=>o.action===dest);if(!b)throw Error(game.id+' to '+dest);doTap(b.x+b.w/2,b.y+b.h/2)}
   for(const dest of ['RATTLE','POP','SQUARE_0','TOYS_0','KEY_0','TRAIN_0','PIP_0','SQUARE_2','BAKE_2','CRUMBS_2','CRUMB_2','SQUARE_3','MARKET_3','LEFT_3','GLOW_3','HOLLY_3','SQUARE_7','BELLS_7','BELLS_7_3','BELLS_7_31','END_312_7','BELLS_7','BELLS_7_3','BELLS_7_31','END_312_7','START','KNOCK'])action(dest);
  });
  await p.locator('#get').click();
  await p.evaluate(()=>{let a=document.getElementById('desktop');a.onclick=e=>e.preventDefault();a.click();document.getElementById('stores').close()});
  assert.deepEqual((await events()).map(e=>e[0]),['game_end','ending_unlocked','game_end','game_start','storydev_link_click','storydev_purchase_click']);
  await settings();await p.locator(panel+' button').first().click();await p.locator('#get').click();assert.equal((await events()).length,6);
  await p.reload();assert.equal(pixels.length,1);assert.equal(loads,1);
 }else{
  await allow();await p.locator('#storydev-player-welcome button').click();
  await p.waitForSelector('.file-btn');assert.deepEqual(pixels,[url]);
  await p.locator('.file-btn').click();await settings();await allow();
  await p.locator('.coot-file header button').click();
  await p.evaluate(()=>{const fn=CootFiles.tick;CootFiles.tick=(s,...rest)=>{window.scene=s;return fn(s,...rest)}});
  await p.waitForFunction(()=>window.scene);
  for(const node of ['END_GLARE_CHAOS','END_NEW_WIG_NOMAC','END_CLEAN_BUST','END_GLARE_CHAOS_NOMAC']){
   await p.evaluate(node=>{const v=scene.getVariables();v.get('VN_CurrentNode').setString(node);
    v.get('VN_EntryIndex').setNumber(JSON.parse(scene.getGame().getVariables().get('VN_ImportedStoryJSON').getAsString()).nodes[node].length);
    for(const k of ['VN_IsTyping','VN_ChoicesVisible','VN_AdvanceRequested','VN_CommandAdvancePending'])v.get(k).setNumber(0);
    v.get('VN_LoadEntryRequested').setNumber(1)},node);
   await p.waitForSelector('[data-outcome="'+node.replace('_NOMAC','')+'"]');
  }
  await p.evaluate(()=>{let a=document.querySelector('#coot-case-complete a:last-child');a.onclick=e=>e.preventDefault();a.click()});
  const names=(await events()).map(e=>e[0]);assert.equal(names.filter(n=>n==='game_start').length,1);assert.equal(names.filter(n=>n==='game_end').length,4);assert.equal(names.filter(n=>n==='ending_unlocked').length,3);assert.equal(names.at(-1),'storydev_link_click');
  await p.addInitScript(()=>Object.defineProperty(navigator,'globalPrivacyControl',{value:true}));await p.reload();assert.equal(pixels.length,1);assert.equal(loads,1);
 }
 assert.deepEqual(errors,[]);console.log(game,'PASS');await p.close();
}
}finally{await browser.close()}
})()
