const games = Array.from(document.querySelectorAll('#games button'));
const launch = document.querySelector('#launch');
const mount = document.querySelector('#mount');
const bar = document.querySelector('.player-bar');
const menu = document.querySelector('#player-menu');
function showMenu(open) {
  bar.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => showMenu(bar.hidden));
const copy = document.querySelector('.game-copy');
const title = document.querySelector('#title');
const screen = document.querySelector('.screen');
const cabinet = document.querySelector('.cabinet');
const mask = document.querySelector('#scene-mask');
const scene = document.querySelector('#scene');
const glass = document.querySelector('#glass');
const film = document.querySelector('#film');
const expand = document.querySelector('#expand');
const liquid = document.querySelector('.liquid');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let selected = 0;
let active = null;

// Measured inside the photographed CRT glass on the 1600 × 900 master.
const corners = [[978,214],[1372,158],[1326,465],[937,472]];
function squareToQuad([[x0,y0],[x1,y1],[x2,y2],[x3,y3]]) {
  const dx1=x1-x2, dx2=x3-x2, dy1=y1-y2, dy2=y3-y2;
  const sx=x0-x1+x2-x3, sy=y0-y1+y2-y3;
  const determinant=dx1*dy2-dx2*dy1;
  const g=(sx*dy2-dx2*sy)/determinant;
  const h=(dx1*sy-sx*dy1)/determinant;
  return new DOMMatrix([
    x1-x0+g*x1,y1-y0+g*y1,0,g,
    x3-x0+h*x3,y3-y0+h*y3,0,h,
    0,0,1,0, x0,y0,0,1
  ]);
}
const monitorMatrix = squareToQuad(corners);
const inverseMonitor = monitorMatrix.inverse();
glass.style.transform = monitorMatrix.scale(1/400,1/290).toString();
games.forEach(game => {
  const img = document.createElement('img');
  img.alt = '';
  img.src = 'assets/home-arcade/' + game.dataset.art;
  img.dataset.fit = game.dataset.fit || 'cover';
  const frame=document.createElement('div'); frame.className='film-frame'; frame.append(img);
  if(game.dataset.id==='vr'){const badge=document.createElement('span');badge.className='vr-badge';badge.textContent='VR';frame.append(badge);}
  film.append(frame);
});

function browseView(rect) {
  const scale = Math.max(rect.width/1600,rect.height/900);
  const mobile = rect.width <= 710;
  const x = Math.min(0, Math.max(rect.width - scale*1600, rect.width*(mobile ? .57 : .74) - 1155*scale));
  const y = Math.min(0, Math.max(rect.height - scale*900, rect.height*(mobile ? .30 : .40) - 315*scale));
  return {x,y,scale};
}
function fitMachine() {
  if (active) return;
  const {x,y,scale} = browseView(screen.getBoundingClientRect());
  scene.style.transform = new DOMMatrix().translate(x,y).scale(scale).toString();
}
new ResizeObserver(fitMachine).observe(screen);
fitMachine();

// Both masks use exactly the same moving curve, so the game can only appear
// behind the trailing edge of the coloured liquid.
function liquidReveal(progress) {
  const edge = [];
  const lip = [];
  const centre = -12 + 124*progress;
  for (let i=0;i<=40;i++) {
    const x=i/40;
    const y=centre+4.5*Math.sin(x*7+progress*3.5)+2*Math.sin(x*15-progress*4);
    edge.push(x*100+'% '+y+'%');
    lip.unshift(x*100+'% '+(y-2.9-1.4*Math.cos(x*7+progress*4))+'%');
  }
  mask.style.clipPath = 'polygon('+edge.join(',')+',100% 100%,0 100%)';
  liquid.style.clipPath = 'polygon('+edge.concat(lip).join(',')+')';
}
function setCamera(startCorners, progress) {
  const rect = screen.getBoundingClientRect();
  // Overscan the rounded CRT rim so only the selected artwork fills the view.
  const bleedX=rect.width*.11, bleedY=rect.height*.12;
  const target=[[-bleedX,-bleedY],[rect.width+bleedX,-bleedY],
    [rect.width+bleedX,rect.height+bleedY],[-bleedX,rect.height+bleedY]];
  const quad=startCorners.map(([x,y],i)=>[
    (x-rect.left)*(1-progress)+target[i][0]*progress,
    (y-rect.top)*(1-progress)+target[i][1]*progress
  ]);
  scene.style.transform = squareToQuad(quad).multiply(inverseMonitor).toString();
}
function scrollToSection(element) {
  element.scrollIntoView({block:'start', behavior:reducedMotion.matches ? 'instant' : 'smooth'});
}

const rail = document.querySelector('#games');
const rack = document.querySelector('.rack');
const rackControls = document.querySelector('.rack-controls');
const previousGame = rackControls.querySelector('.rack-previous');
const nextGame = rackControls.querySelector('.rack-next');
const motion = () => reducedMotion.matches ? 'instant' : 'smooth';

function updateRailControls() {
  const max = rail.scrollWidth - rail.clientWidth;
  rackControls.hidden = max < 2;
  previousGame.disabled = rail.scrollLeft < 2;
  nextGame.disabled = max - rail.scrollLeft < 2;
}
rail.addEventListener('scroll', updateRailControls, { passive: true });
new ResizeObserver(updateRailControls).observe(rail);

function stepRail(direction) {
  const step = games[1].offsetLeft - games[0].offsetLeft;
  rail.scrollBy({ left: direction * step, behavior: motion() });
}
previousGame.addEventListener('click', () => stepRail(-1));
nextGame.addEventListener('click', () => stepRail(1));

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    rack.classList.add('rack-ready');
    reveal.disconnect();
  }, { threshold: .22 });
  reveal.observe(rack);
}

function selectGame(index) {
  games[selected].removeAttribute('aria-current');
  selected = (index + games.length) % games.length;
  const game = games[selected];
  game.setAttribute('aria-current', 'true');
  screen.dataset.intro = 'false';
  film.style.transform = 'translateX('+(-100*selected)+'%)';
  launch.textContent = game.dataset.action || 'Play Game';
  launch.setAttribute('aria-label', game.dataset.action || 'Play Game: ' + game.querySelector('b').textContent);
  title.textContent = game.querySelector('b').textContent;
  document.querySelector('#genre').textContent = game.querySelector('small').textContent;
  document.querySelector('#desc').textContent = game.dataset.desc;
  launch.hidden = !(game.dataset.embed || game.dataset.external);
}

games.forEach((game, index) => {
  game.addEventListener('click', () => {
    selectGame(index);
    (launch.hidden ? title : launch).focus({preventScroll:true});
    scrollToSection(screen);
  });
});

launch.addEventListener('click', () => {
  const game = games[selected];
  if (game.dataset.external) { window.open(game.dataset.external, '_blank', 'noopener,noreferrer'); return; }
  if (!game.dataset.embed || !mount.hidden) return;
  const name = game.querySelector('b').textContent;
  const frame = document.createElement('iframe');
  frame.title = name;
  frame.allow = 'autoplay; fullscreen; gamepad; xr-spatial-tracking';
  frame.allowFullscreen = true;
  const before = screen.getBoundingClientRect();
  const view = browseView(before);
  const startCorners = corners.map(([x,y])=>[before.left+view.x+x*view.scale,before.top+view.y+y*view.scale]);
  const run = {loaded:false, tick:0, started:performance.now(), revealStart:null};
  active = run;
  frame.addEventListener('load', () => { run.loaded = true; }, {once:true});
  frame.src = game.dataset.embed;
  const status = document.querySelector('#playing');
  status.textContent = name;
  copy.hidden = true;
  expand.hidden = !(document.fullscreenEnabled && cabinet.requestFullscreen);
  document.body.classList.add('in-game');
  menu.hidden = mount.hidden = false;
  showMenu(false);
  mount.inert = true;
  games.forEach(item => item.disabled = true);
  if (game.dataset.native) {
    const [width,height] = game.dataset.native.split('x').map(Number);
    const stage = document.createElement('div');
    stage.className = 'native-game';
    stage.style.width = width+'px';
    stage.style.height = height+'px';
    // This legacy canvas is drawn at a fixed resolution inside an 8px body margin.
    frame.style.width = (width+32)+'px';
    frame.style.height = (height+32)+'px';
    frame.setAttribute('scrolling','no');
    stage.append(frame);
    mount.replaceChildren(stage);
    const fit = () => {
      const area = mount.getBoundingClientRect();
      stage.style.transform = 'translate(-50%,-50%) scale('+Math.min(area.width/width,area.height/height)+')';
    };
    run.resize = new ResizeObserver(fit);
    run.resize.observe(mount);
    fit();
  } else {
    mount.replaceChildren(frame);
  }
  menu.focus({preventScroll:true});
  const zoomMs = 800;
  const flowMs = 650;
  function animate(now) {
    if (active !== run) return;
    const elapsed = now-run.started;
    const zoom = reducedMotion.matches ? 1 : Math.min(1,elapsed/zoomMs);
    setCamera(startCorners,zoom*zoom*(3-2*zoom));
    if (zoom === 1 && run.loaded) {
      if (run.revealStart === null) run.revealStart = now;
      const t = reducedMotion.matches ? 1 : Math.min(1,(now-run.revealStart)/flowMs);
      if (t === 1) {
        mask.hidden = true;
        liquid.hidden = true;
        mount.inert = false;
        status.textContent = name;
        frame.focus({preventScroll:true});
        return;
      }
      liquid.hidden = false;
      liquidReveal(t*t*(3-2*t));
    } else if (elapsed > 2200) {
      status.textContent = elapsed > 12000 ? name+' · Still loading' : name+' · Loading';
    }
    run.tick = requestAnimationFrame(animate);
  }
  animate(run.started);
});

expand.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement === cabinet) await document.exitFullscreen();
    else await cabinet.requestFullscreen();
  } catch {
    expand.hidden = true;
  }
});
document.addEventListener('fullscreenchange', () => {
  expand.textContent = document.fullscreenElement === cabinet ? 'Exit fullscreen' : 'Fullscreen';
});

document.querySelector('#close').addEventListener('click', () => {
  if (document.fullscreenElement === cabinet) document.exitFullscreen().catch(() => {});
  document.body.classList.remove('in-game');
  if (active) cancelAnimationFrame(active.tick);
  active?.resize?.disconnect();
  menu.hidden = true;
  showMenu(false);
  active = null;
  liquid.hidden = true;
  mask.hidden = false;
  mask.style.clipPath = '';
  mount.inert = false;
  mount.replaceChildren();
  bar.hidden = mount.hidden = true;
  copy.hidden = false;
  fitMachine();
  games.forEach(item => item.disabled = false);
  selectGame(selected);
  launch.focus({preventScroll:true});
  scrollToSection(screen);
});

function move(step, focusCartridge = false) {
  selectGame(selected + step);
  const game = games[selected];
  if (focusCartridge) game.focus({ preventScroll: true });
  const railBounds = rail.getBoundingClientRect();
  const bounds = game.getBoundingClientRect();
  if (bounds.left < railBounds.left || bounds.right > railBounds.right) {
    rail.scrollBy({ left: bounds.left - railBounds.left - 4, behavior: motion() });
  }
}
document.addEventListener('keydown', event => {
  if (!mount.hidden || event.altKey || event.ctrlKey || event.metaKey) return;
  if (document.activeElement !== launch && !games.includes(document.activeElement)) return;
  if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(event.key)) {
    event.preventDefault();
    move(['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1, games.includes(document.activeElement));
  } else if (event.key === 'Enter' && games.includes(document.activeElement)) {
    event.preventDefault();
    selectGame(games.indexOf(document.activeElement));
    launch.click();
  }
});

let previous = [];
let polling = false;
function pollPad() {
  const pad = Array.from(navigator.getGamepads()).find(p => p && p.mapping === 'standard');
  if (!pad) {
    polling = false;
    previous = [];
    return;
  }
  const pressed = pad.buttons.map(button => button.pressed);
  const hit = n => pressed[n] && !previous[n];
  if (!document.hidden && mount.hidden && previous.length) {
    if (hit(12) || hit(14)) move(-1);
    else if (hit(13) || hit(15)) move(1);
    else if (hit(0)) launch.click();
  }
  previous = pressed;
  requestAnimationFrame(pollPad);
}
function startPad() {
  if (polling || !navigator.getGamepads) return;
  polling = true;
  pollPad();
}
window.addEventListener('gamepadconnected', startPad);
try { startPad(); } catch { polling = false; }

function selectLinkedGame() {
  if (active) return;
  const id = location.hash.slice(1);
  const index = games.findIndex(game => game.dataset.id === id);
  if (index >= 0) selectGame(index);
}
window.addEventListener('hashchange', selectLinkedGame);
selectLinkedGame();

document.querySelector('#year').textContent = String(new Date().getFullYear());

const address = window.RB_GAMES_CONFIG?.contactEmail;
if (address && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
  const [user, domain] = address.split('@');
  document.querySelector('#contact-link').href =
    'mailto:' + encodeURIComponent(user) + '@' + encodeURIComponent(domain) + '?subject=RB%20Games%20project%20enquiry';
}

document.querySelector('.hero-contact').addEventListener('click', () => {
  document.querySelector('#contact-title').focus({ preventScroll: true });
});

document.querySelectorAll('.journeys .links a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const game = games.find(item => item.dataset.id === link.hash.slice(1));
    if (!game) return;
    event.preventDefault();
    game.click();
  });
});

const projectDetails = Array.from(document.querySelectorAll('.product-entry > details'));
function openLinkedProject() {
  const project = projectDetails.find(detail => '#' + detail.parentElement.id === location.hash);
  if (project) project.open = true;
}

projectDetails.forEach(detail => detail.addEventListener('toggle', () => {
  if (detail.open) {
    projectDetails.forEach(other => {
      if (other !== detail) other.open = false;
    });
  } else {
    detail.querySelector('video')?.pause();
  }
}));
window.addEventListener('hashchange', openLinkedProject);
openLinkedProject();
