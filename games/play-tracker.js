/* Counts how long a game has been played — in this browser only.
   Nothing is sent anywhere, no cookies, no identifiers. The player can read
   their own totals back with RBPlay.all(); nobody else ever sees them. */
(function(){
  var KEY='rb-games:play:v1';
  var el=document.currentScript;
  var slug=(el&&el.dataset.game)||location.pathname.replace(/\/+$/,'').split('/').pop()||'game';
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } }
  function write(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
  var o=read(), g=o[slug]||{seconds:0,sessions:0,last:0};
  g.sessions++; g.last=Date.now(); o[slug]=g; write(o);
  var last=Date.now(), active=!document.hidden;
  function flush(){
    var now=Date.now();
    if(active){
      var s=read(), e=s[slug]||{seconds:0,sessions:0,last:0};
      e.seconds+=Math.round((now-last)/1000); e.last=now; s[slug]=e; write(s);
    }
    last=now;
  }
  setInterval(flush,15000);
  document.addEventListener('visibilitychange',function(){ flush(); active=!document.hidden; last=Date.now(); });
  addEventListener('pagehide',flush);
  window.RBPlay={all:read,slug:slug,flush:flush};
})();
