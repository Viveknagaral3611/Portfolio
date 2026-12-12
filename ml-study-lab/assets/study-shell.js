const icons = {
  map:'M8 18l-6 3V6l6-3 8 3 6-3v15l-6 3z M8 3v15m8-12v15',
  book:'M12 7c-2-3-6-4-10-3v15c4-1 8 0 10 2 2-2 6-3 10-2V4c-4-1-8 0-10 3v14',
  pulse:'M3 12h4l3-7 4 14 3-7h4',
  target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0m-5 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0m-5 0h.01',
  chart:'M3 3v17h18M6 15l5-5 4 2 5-6',
  network:'M6 6h.01M6 18h.01M18 12h.01M8 7l8 4m-8 6 8-4M8.5 6A2.5 2.5 0 1 1 3.5 6a2.5 2.5 0 1 1 5 0m0 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m12-6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  layers:'M2 9l10-6 10 6-10 6zm2 4 8 5 8-5m-16 4 8 5 8-5',
  share:'M12 5v6m0 0-6 4m6-4 6 4m-4-12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  shuffle:'M3 7h2c5 0 7 10 12 10h4m-4-4 4 4-4 4M3 17h2c5 0 7-10 12-10h4m-4-4 4 4-4 4',
  box:'M3 7l9-4 9 4v10l-9 4-9-4zm0 0 9 5 9-5m-9 5v9',
  dice:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4m1 5h.01m4 4h.01m4 4h.01',
  orbit:'M12 12h.01M5 5c3-3 8-2 12 2s5 9 2 12-8 2-12-2S2 8 5 5Zm14 0c3 3 2 8-2 12s-9 5-12 2-2-8 2-12 9-5 12-2Z',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  menu:'M4 6h16M4 12h16M4 18h16',
  close:'m6 6 12 12M18 6 6 18',
  right:'M4 12h15m-6-6 6 6-6 6',
  left:'M20 12H5m6-6-6 6 6 6',
  sun:'M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m0-15v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2',
  moon:'M20.7 15.4A8.9 8.9 0 0 1 8.6 3.3 9 9 0 1 0 20.7 15.4Z',
  check:'m4 12 5 5L20 6',
  bolt:'m13 2-9 12h7l-1 8 10-12h-7z',
  flask:'M9 3h6m-5 0v6l-6 10a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 16h10',
  plus:'M12 5v14M5 12h14',
  minus:'M5 12h14',
  fit:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  play:'m8 5 12 7-12 7z',
  pause:'M9 5v14m6-14v14',
  formula:'M5 20c3 0 3-5 4-10s2-7 5-7m-9 9h9m3 3 5 5m0-5-5 5',
  link:'m10 13 4-4m-5 7-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m3-1 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0',
  timer:'M12 8v5l3 1m6-2a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
};
function icon(name) {
  return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
}
const views = [['learn','Learning path','book'],['book','Bishop textbook','book'],['network','Neural Network Studio','network'],['scope','Model microscopes','layers'],['lab','Simulation library','flask'],['quiz','Practice studio','target'],['formulas','Formula reference','formula'],['map','Homework map','map'],['progress','My progress','chart']];
const byLesson = Object.fromEntries(lessons.map(item=>[item.id,item]));
const byQuestion = Object.fromEntries(questions.map(item=>[item.id,item]));
const getModule = n=>modules[Number(n)-1];
const chapterLessons = n=>lessons.filter(item=>item.module===n);
const main = document.getElementById('main-content');
const sidebar = document.getElementById('sidebar');
const searchDialog = document.getElementById('search-dialog');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'ml-first-principles-v1';
let storageAvailable = true;
function readState() {
  try {return JSON.parse(localStorage.getItem(storageKey));}
  catch {storageAvailable = false;return null;}
}
const saved = readState();
let state = {done:{}, firstAnswers:{}, answers:{}, history:[], last:'1-1', session:null, theme:'light', academyLast:null, academyDone:{}, bishopRead:{}};
if (saved && typeof saved==='object') {
  for (const key of ['done','firstAnswers','answers','academyDone','bishopRead']) if (saved[key] && typeof saved[key]==='object') state[key]=saved[key];
  if (Array.isArray(saved.history)) state.history=saved.history;
  if (byLesson[saved.last]) state.last=saved.last;
  if (saved.theme==='dark') state.theme='dark';
  if (Number.isInteger(saved.academyLast)&&academyLessons[saved.academyLast-1])state.academyLast=saved.academyLast;
  if (saved.session && Array.isArray(saved.session.items) && saved.session.items.length && saved.session.items.every(item=>byQuestion[item.id] && Array.isArray(item.order) && item.order.length===4) && Number.isInteger(saved.session.index) && saved.session.index>=0 && saved.session.index<saved.session.items.length) state.session=saved.session;
}
let route = {view:'map'};
let focusOnRoute = false;
let selection = 1;
let mapGroup = -1;
let tourTimer = null;
let tourIndex = -1;
let zoom = 1;
let flowIndex = 0;
let flowTimer = null;
let cleanup = [];
let quizSettings = {scope:'all',kind:'all',size:'8'};
let quizMessage = '';
let showHint = false;
let results = null;
let reviewExit = false;
function persist() {
  try {localStorage.setItem(storageKey,JSON.stringify(state));}
  catch {storageAvailable=false;}
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
const num = n=>String(n).padStart(2,'0');
const completion = ()=>lessons.filter(item=>state.done[item.id]).length;
const resolvedAccuracy = ()=>Object.values(state.firstAnswers).filter(item=>item.correct).length;
const answeredCount = ()=>Object.keys(state.firstAnswers).length;
const missCount = ()=>questions.filter(question=>state.answers[question.id]?.correct===false).length;
const groupStyle = m=>'--group:'+groups[m.group].color+';--tint:'+groups[m.group].tint;
const groupAttr = m=>'data-group="'+m.group+'" style="'+groupStyle(m)+'"';
const label = (text,theme='')=>'<span class="pill '+theme+'">'+escapeHtml(text)+'</span>';
function button(text, action, data='', variant='', symbol='', disabled=false) {
  return '<button type="button" class="btn '+variant+'" data-action="'+action+'" data-value="'+escapeHtml(data)+'"'+(disabled?' disabled':'')+'>'+ (symbol?icon(symbol):'')+escapeHtml(text)+'</button>';
}
function iconButton(text, action, data, symbol, disabled=false) {
  return '<button type="button" class="btn icon-only" data-action="'+action+'" data-value="'+escapeHtml(data)+'" title="'+escapeHtml(text)+'" aria-label="'+escapeHtml(text)+'"'+(disabled?' disabled':'')+'>'+icon(symbol)+'</button>';
}
function sectionHead(title,sub,extra='') {
  return '<header class="page-head"><span class="eyebrow">'+escapeHtml(extra||'MAE 451 / 551')+'</span><h1>'+escapeHtml(title)+'</h1><p class="sub">'+escapeHtml(sub)+'</p></header>';
}
function formulaList(formulas) {
  return '<div class="formulas">'+formulas.map(text=>'<div class="formula">'+escapeHtml(text)+'</div>').join('')+'</div>';
}
function teardown() {
  cleanup.forEach(dispose=>dispose());
  cleanup=[];
  clearInterval(flowTimer);
  flowTimer=null;
  stopStory();
  stopTour();
  stopAcademy();
}
function navigate(hash) {
  const target = '#'+hash;
  setMenu(false);
  if (location.hash===target) {parseRoute(); return;}
  focusOnRoute=true;
  location.hash=target;
}
function parseRoute() {
  const [view,param] = location.hash.slice(1).split('/');
  if (view==='main-content') {main.focus();return;}
  route = views.some(item=>item[0]===view) ? {view} : {view:'learn'};
  if (view==='lesson' && byLesson[param]) {
    route={view,id:param};
    state.last=param; selection=byLesson[param].module; persist();
  }
  if(view==='path' && Number.isInteger(Number(param)) && academyLessons[Number(param)-1]) {
    route={view,id:Number(param)};
    state.academyLast=route.id;
    persist();
  }
  if(view==='book') {
    const section=Object.hasOwn(allBishopSections,param)?allBishopSections[param]:null;
    const n=Number(param);
    route={view,chapter:section?.chapter||(Number.isInteger(n)&&bishopChapters[n-1]?n:1),section:section?.section};
  }
  if(view==='booklab')route={view,key:Object.hasOwn(bishopLabs,param)?param:'curve'};
  if(view==='network') route={view,variant:param==='single'||param==='xor'?param:undefined};
  if(view==='scope') route={view,scope:scopeTabs.some(([id])=>id===param)?param:'conv'};
  if (view==='lab' && Object.hasOwn(demoSpecs,param)) route={view,demo:param};
  if (view==='quiz' && !param) reviewExit=false;
  flowIndex=0;
  storyCurrent=0;
  academyFrame=0;
  render();
  if (focusOnRoute) {
    window.scrollTo({top:0,behavior:'instant'});
    main.focus({preventScroll:true});
    focusOnRoute=false;
  }
}
function applyTheme() {
  document.documentElement.dataset.theme=state.theme;
  const toggle=document.getElementById('theme-button');
  const dark=state.theme==='dark';
  const label=dark?'Switch to light mode':'Switch to dark mode';
  toggle.setAttribute('aria-label',label);
  toggle.title=label;
  toggle.innerHTML=icon(dark?'sun':'moon');
}
function toggleTheme() {
  state.theme=state.theme==='dark'?'light':'dark';
  persist();
  applyTheme();
  if(route.view==='learn') {main.innerHTML=learningHome();return;}
  if(route.view==='book') {main.innerHTML=bishopHtml();return;}
  if(route.view==='booklab') {main.innerHTML=bishopLabHtml();mountBishopLab();return;}
  if(route.view==='path') {main.innerHTML=academyLessonHtml();showAcademyFrame(0);return;}
  if(route.view==='network') {main.innerHTML=networkHtml();mountNetwork();return;}
  if(route.view==='scope') {main.innerHTML=scopeHtml();mountScope();return;}
  if(route.view==='map')mapRefresh();
  if(route.view==='lesson'||route.view==='lab')drawDemo();
  if(route.view==='network')updateNetwork();
  if(route.view==='booklab')drawBishopLab();
}
function goLesson(id) {navigate('lesson/'+id);}
function resumeLesson(n) {
  const set=chapterLessons(n);
  if (byLesson[state.last].module===n && !state.done[state.last]) return state.last;
  return (set.find(item=>!state.done[item.id]) || set[0]).id;
}
function updateShell() {
  const passed=academyLessons.filter(item=>state.academyDone[item.id]).length;
  const currentChapter=route.view==='path'?academyLessons[route.id-1].chapter:-1;
  sidebar.innerHTML='<button class="brand" data-action="nav" data-value="learn"><span class="brand-icon">'+icon('orbit')+'</span><span><strong>ML Field Guide</strong><small>From First Principles</small></span></button>'
    +'<div class="side-label">Learn and explore</div>'
    +views.map(([id,title,symbol])=>{
      const active=route.view===id||(route.view==='path'&&id==='learn')||(route.view==='booklab'&&id==='book');
      return '<button class="side-button '+(active?'active':'')+'" '+(active?'aria-current="page" ':'')+'data-action="nav" data-value="'+id+'">'+icon(symbol)+escapeHtml(title)+'</button>';
    }).join('')
    +'<div class="side-label">Guided chapters</div><div class="module-nav">'
    +academyChapters.map(([title],chapter)=>'<button class="side-button '+(chapter===currentChapter?'active':'')+'" data-action="path" data-value="'+(chapter*4+1)+'"><span class="num">'+num(chapter+1)+'</span>'+escapeHtml(title)+'</button>').join('')
    +'</div><div class="side-spacer"></div><div class="side-progress"><div class="row-between row"><strong>Checkpoints passed</strong><span>'+passed+'/'+academyLessons.length+'</span></div><progress aria-label="Learning path progress" max="'+academyLessons.length+'" value="'+passed+'"></progress></div>';
  const current=views.find(item=>item[0]===route.view);
  const title=route.view==='path'?'Chapter '+(currentChapter+1):route.view==='lesson'?'Homework '+byLesson[route.id].module:route.view==='booklab'?'Textbook experiment':current[1];
  document.getElementById('top-title').innerHTML=icon(current?.[2]||'book')+escapeHtml(title);
}
function setMenu(open) {
  sidebar.classList.toggle('open',open);
  document.getElementById('menu-button').setAttribute('aria-expanded',String(open));
}
function statsHtml() {
  const total=answeredCount();
  return '<div class="stats">'
   +[['book',modules.length+' modules',lessons.length+' guided lessons'],['flask',questions.length+' questions','Concepts and calculations'],['target',total?Math.round(100*resolvedAccuracy()/total)+'%':'—','First-attempt accuracy']]
    .map(([symbol,big,small])=>'<div class="panel stat"><span class="symbol">'+icon(symbol)+'</span><span><strong>'+big+'</strong><small>'+small+'</small></span></div>').join('')
   +'</div>';
}
const mapPositions = [[2,138],[27,48],[52,48],[76,48],[76,138],[27,231],[52,231],[76,231]];
function previewHtml(n) {
  const m=getModule(n);
  return '<div class="map-preview" '+groupAttr(m)+'>'
   +'<span class="pill dot" style="background:var(--tint);color:var(--group)">Homework '+m.n+'</span>'
   +'<div class="preview-head"><span class="topic-symbol">'+icon(m.icon)+'</span><h3>'+escapeHtml(m.title)+'</h3></div>'
   +'<p class="sub">'+escapeHtml(m.desc)+'</p><div class="preview-list">'
   +chapterLessons(n).map(lesson=>'<button data-action="lesson" data-value="'+lesson.id+'">'+icon(state.done[lesson.id]?'check':'right')+escapeHtml(lesson.title)+'</button>').join('')
   +'</div>'+button('Open module','module',m.n,'primary full-width','book')
   +'</div>';
}
function connectionsHtml(n) {
  const links=connections.filter(([a,b])=>a===n||b===n);
  return '<section class="panel card-pad"><h3>Concept connections</h3><div class="connection-list">'+links.map(([a,b,desc])=>{
    const m=getModule(a===n?b:a);
    return '<div class="connection-item"><button class="bare-link" data-action="module" data-value="'+m.n+'">'+icon('link')+'<strong>HW '+m.n+' · '+escapeHtml(m.short)+'</strong></button><p class="sub" style="font-size:12px">'+escapeHtml(desc)+'</p></div>';
  }).join('')+'</div></section>';
}
function mapHtml() {
  const continueTo=state.done[state.last] && completion()<lessons.length ? (lessons.find(item=>!state.done[item.id])).id : state.last;
  return '<div class="stack">'
   +'<section class="hero"><canvas id="hero-art" aria-hidden="true"></canvas><div><span class="eyebrow">MAE 451 / 551 · Homework 1–8</span><h1>Applied Machine Learning</h1><p>Trace the course from probability to reinforcement learning, work through animated examples, and test your understanding.</p>'
   +'<div class="row wrap hero-actions">'+button(completion()>0||state.last!=='1-1'?'Continue studying':'Start studying','lesson',continueTo,'primary','right')+button('Open Animation Lab','nav','lab','hero-secondary','flask')+'</div></div></section>'
   +statsHtml()
   +'<div class="dashboard-grid"><section class="panel map-panel"><div class="map-header row-between"><div><h2>Course mind map</h2><p class="sub">Select a topic to reveal its lessons and connections.</p></div><div class="map-tools"><span id="zoom-tools"></span></div></div>'
   +'<div class="map-toolbar row-between wrap"><div class="legend" id="legend"></div>'+button('Play map tour','tour','','sm tonal','play')+'</div>'
   +'<div class="map-window" id="map-window"><div id="map-canvas-size"><div class="map-inner" id="map-inner"><canvas id="map-edges" class="map-edges" aria-hidden="true"></canvas>'
   +modules.map(m=>'<button class="map-node" data-action="node" data-value="'+m.n+'" data-group="'+m.group+'" style="'+groupStyle(m)+';left:'+mapPositions[m.n-1][0]+'%;top:'+mapPositions[m.n-1][1]+'px"><span class="symbol">'+icon(m.icon)+'</span><span><small>HW '+num(m.n)+'</small><strong>'+escapeHtml(m.short)+'</strong></span></button>').join('')
   +'</div></div></div><div class="connections-foot" id="map-note" aria-live="polite"></div></section><aside class="stack"><section class="panel" id="map-preview" aria-label="Selected module">'+previewHtml(selection)+'</section><div id="connections-box">'+connectionsHtml(selection)+'</div></aside></div>'
   +sourcesHtml()+'</div>';
}
function sourcesHtml() {
  return '<details class="panel details-panel"><summary>Course coverage and references</summary><p class="sub">The modules follow the recovered MAE 451/551 homework outlines for HW 1–8 and earlier exam review. The original handouts, syllabus and lecture files were unavailable here. Lessons and quiz questions are original practice aligned to the recovered topics.</p><ul class="source-ul">'
    +bibliography.map(([name,url,topics])=>'<li><span>'+escapeHtml(topics)+'</span> · <a target="_blank" rel="noopener noreferrer" href="'+escapeHtml(url)+'">'+escapeHtml(name)+'</a></li>').join('')
    +'</ul></details>';
}
function refreshMapControls() {
  document.getElementById('legend').innerHTML=[{name:'All topics'},...groups].map((g,i)=>
    '<button data-action="group" data-value="'+(i-1)+'" aria-pressed="'+(i-1===mapGroup)+'">'+(g.color?'<i data-group="'+(i-1)+'" style="--group:'+g.color+'"></i>':'')+escapeHtml(g.name)+'</button>').join('');
  document.getElementById('zoom-tools').innerHTML=iconButton('Zoom out','zoom','-1','minus',zoom<=0.8)
    +iconButton('Zoom in','zoom','1','plus',zoom>=1.35)
    +iconButton('Reset zoom','zoom','0','fit');
  document.querySelectorAll('.map-node').forEach(node=>{
    const n=Number(node.dataset.value);
    node.classList.toggle('selected',n===selection);
    node.classList.toggle('dimmed',mapGroup!==-1&&getModule(n).group!==mapGroup);
    node.setAttribute('aria-pressed',String(n===selection));
  });
  const neighbors=connections.filter(([a,b])=>a===selection||b===selection).length;
  const note=document.getElementById('map-note');
  note.textContent=tourIndex<0
    ?'Highlighted paths show '+neighbors+' concept connections for HW '+selection+'.'
    :'Tour '+(tourIndex+1)+' of '+mapTour.length+' · '+mapTour[tourIndex][1];
}
let mapRefresh=()=>{};
function initMap() {
  const win=document.getElementById('map-window');
  const inner=document.getElementById('map-inner');
  const sizing=document.getElementById('map-canvas-size');
  const c=document.getElementById('map-edges');
  const nodes=Array.from(inner.querySelectorAll('.map-node'));
  let edges = [];
  let ctx;
  let frame;
  let activeColor, line, inactiveLine;
  function resize() {
    const baseWidth=Math.max(480,win.clientWidth);
    inner.style.width=baseWidth+'px';
    inner.style.transform='scale('+zoom+')';
    sizing.style.width=baseWidth*zoom+'px';
    sizing.style.height=328*zoom+'px';
    ctx=canvasSize(c,baseWidth,328);
    activeColor=getComputedStyle(nodes[selection-1]).getPropertyValue('--group').trim()||groups[getModule(selection).group].color;
    const palette=plotPalette();
    line=palette.ink;
    inactiveLine=palette.line;
    edges=connections.map(([a,b])=>{
      const first=nodes[a-1],second=nodes[b-1];
      const x=first.offsetLeft+first.offsetWidth/2,y=first.offsetTop+first.offsetHeight/2;
      const xx=second.offsetLeft+second.offsetWidth/2,yy=second.offsetTop+second.offsetHeight/2;
      const sameColumn=Math.abs(xx-x)<15;
      if (sameColumn) return {a,b,path:[x,y,x,y+(yy-y)*.55,xx,yy-(yy-y)*.55,xx,yy]};
      return {a,b,path:[x,y,x+(xx-x)*.55,y,xx-(xx-x)*.55,yy,xx,yy]};
    });
  }
  function draw(now=0) {
    if (!ctx) return;
    ctx.clearRect(0,0,inner.clientWidth,328);
    const sorted=[...edges].sort((a,b)=>Number(a.a===selection||a.b===selection)-Number(b.a===selection||b.b===selection));
    sorted.forEach(({a,b,path})=>{
      const selected=a===selection||b===selection;
      const muted=mapGroup!==-1&&getModule(a).group!==mapGroup&&getModule(b).group!==mapGroup;
      ctx.beginPath();
      ctx.moveTo(path[0],path[1]);
      ctx.bezierCurveTo(...path.slice(2));
      ctx.strokeStyle=selected?activeColor:muted?inactiveLine:line;
      ctx.globalAlpha=selected?1:.44;
      ctx.lineWidth=selected?2.4:1;
      ctx.setLineDash(selected?[4,5]:[]);
      ctx.lineDashOffset=selected&&!reducedMotion.matches?-now*.014:0;
      ctx.stroke();
    });
    if (!reducedMotion.matches) frame=requestAnimationFrame(draw);
  }
  function refresh() {resize();cancelAnimationFrame(frame);draw();}
  const observed=new ResizeObserver(refresh);
  observed.observe(win);
  mapRefresh=refresh;
  refreshMapControls();
  refresh();
  cleanup.push(()=>{observed.disconnect();cancelAnimationFrame(frame);});
  heroArt();
}
function selectNode(n) {
  selection=n;
  document.getElementById('map-preview').innerHTML=previewHtml(n);
  document.getElementById('connections-box').innerHTML=connectionsHtml(n);
  refreshMapControls();
  mapRefresh();
}
const mapTour=[
  [1,'Probability gives us likelihoods, uncertainty and a way to update beliefs.'],
  [2,'Regression and classification turn those ideas into losses for predicting outputs.'],
  [3,'Neural networks minimize those losses using gradients and backpropagation.'],
  [4,'Convolutions share weights over grids. Regularization helps the resulting models generalize.'],
  [5,'Attention weights information from tokens. Graph networks aggregate messages from neighbors.'],
  [6,'Return to the probability branch. Sampling estimates expectations and EM infers hidden component labels.'],
  [7,'Latent-variable models use hidden representations to explain or generate observations.'],
  [8,'Flows transform densities, diffusion reverses noise, and reinforcement learning uses state transitions and rewards.'],
];
function stopTour(reset=true) {
  if(tourTimer!==null)clearInterval(tourTimer);
  tourTimer=null;
  if(reset)tourIndex=-1;
  const control=document.querySelector('[data-action="tour"]');
  if(control) control.innerHTML=icon('play')+(tourIndex===mapTour.length-1?'Replay map tour':tourIndex>=0?'Resume map tour':'Play map tour');
}
function showTourStop(index) {
  tourIndex=index;
  const n=mapTour[index][0];
  selectNode(n);
  const win=document.getElementById('map-window');
  const node=win.querySelector('[data-action="node"][data-value="'+n+'"]');
  if(node&&win.scrollWidth>win.clientWidth) {
    win.scrollTo({left:(node.offsetLeft+node.offsetWidth/2)*zoom-win.clientWidth/2,behavior:reducedMotion.matches?'auto':'smooth'});
  }
}
function toggleTour() {
  if(tourTimer!==null){stopTour(false);return;}
  mapGroup=-1;
  if(tourIndex<0||tourIndex===mapTour.length-1) showTourStop(0);
  document.querySelector('[data-action="tour"]').innerHTML=icon('pause')+'Pause tour';
  tourTimer=setInterval(()=>{
    if(tourIndex===mapTour.length-1){stopTour(false);return;}
    showTourStop(tourIndex+1);
  },4200);
}
function canvasSize(canvas,w=canvas.clientWidth,h=canvas.clientHeight) {
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.max(1,Math.round(w*ratio));
  canvas.height=Math.max(1,Math.round(h*ratio));
  canvas.style.width=w+'px'; 
  canvas.style.height=h+'px';
  const ctx=canvas.getContext('2d');
  ctx.setTransform(ratio,0,0,ratio,0,0);
  return ctx;
}
function heroArt() {
  const c=document.getElementById('hero-art');
  let ctx,w,h,frame;
  const dots=[[.36,.51], [.56,.23],[.61,.77],[.75,.35],[.86,.62],[.22,.76],[.41,.18],[.94,.32],[.88,.86]];
  const pairs=[[0,1],[0,2],[0,3],[0,5],[0,6],[1,3],[1,6],[2,3],[2,4],[2,5],[3,4],[3,7],[4,7],[4,8]];
  function reset() {
    c.style.width='';c.style.height='';
    w=c.clientWidth;h=c.clientHeight;ctx=canvasSize(c,w,h);
  }
  function draw(t=0) {
    if (!ctx) return;
    ctx.clearRect(0,0,w,h);
    const pos=dots.map(([x,y],i)=>[x*w+Math.sin(t/1800+i)*3,y*h+Math.cos(t/1900+i)*4]);
    const glow=ctx.createRadialGradient(w*.65,h*.5,2,w*.65,h*.5,w*.4);
    glow.addColorStop(0,'#89e6bb45');glow.addColorStop(1,'#89e6bb00');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    ctx.lineWidth=1;ctx.strokeStyle='#abf3d368';
    for (const [a,b] of pairs) {
      ctx.beginPath();ctx.moveTo(...pos[a]);ctx.lineTo(...pos[b]);ctx.stroke();
    }
    pos.forEach(([x,y],i)=>{
      ctx.beginPath();ctx.arc(x,y,i===0?17:8,0,Math.PI*2);ctx.fillStyle='#abf3d338';ctx.fill();
      ctx.beginPath();ctx.arc(x,y,i===0?7:3.4,0,Math.PI*2);ctx.fillStyle=i===2||i===4?'#ffc49b':'#d7fee8';ctx.fill();
    });
    if (!reducedMotion.matches) frame=requestAnimationFrame(draw);
  }
  const resize=()=>{reset();cancelAnimationFrame(frame);draw();};
  const parent=c.parentElement;
  const observer=new ResizeObserver(resize);
  observer.observe(parent);
  resize();
  cleanup.push(()=>{observer.disconnect();cancelAnimationFrame(frame);});
}
