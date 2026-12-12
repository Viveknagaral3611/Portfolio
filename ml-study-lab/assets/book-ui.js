let bishopPdfUrl='';
let bishopPdfName='';
const bishopFilters=['All chapters','Foundations','Predictive models','Inference','With experiments'];
let bishopFilter=bishopFilters[0];
let bishopSearch='';
const bishopToPdf=printed=>printed+20;
function bishopPages(start,end) {
  return start===end?'p. '+start:'pp. '+start+'–'+end;
}
function bishopOpenPdf(start,end=start) {
  const page=bishopToPdf(start);
  return '<a class="btn sm book-page-link" href="'+(bishopPdfUrl||bishopSource)+'#page='+page+'" data-book-page="'+page+'" target="_blank" rel="noopener noreferrer" aria-label="Open printed '+bishopPages(start,end)+' (PDF page '+page+'), opens in a new tab">'+icon('book')+escapeHtml(bishopPages(start,end))+'</a>';
}
function bishopRefCards(ids) {
  return '<div class="book-ref-cards">'+ids.map(id=>{
    const ref=allBishopSections[id];
    return '<div class="book-ref"><button type="button" class="bare-link" data-action="book-jump" data-value="'+id+'"><strong>§'+id+' · '+escapeHtml(ref.title)+'</strong></button>'
     +'<div class="row wrap">'+bishopOpenPdf(ref.start,ref.end)+'<small class="sub">PDF '+bishopToPdf(ref.start)+'–'+bishopToPdf(ref.end)+'</small></div></div>';
  }).join('')+'</div>';
}
function bishopReferencePanel(ids,extension) {
  return '<section class="panel card-pad book-linked"><div class="row-between wrap"><h3>'+(extension?.length>1?'Textbook foundations':'Read in Bishop')+'</h3><span class="book-accent-label">PRML</span></div>'
  +bishopRefCards(ids)+(extension?'<p class="book-source-note">'+escapeHtml(extension[0])+'</p>'+(extension[1]?'<a class="book-source-external" href="'+escapeHtml(extension[2])+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(extension[1])+' ↗</a>':''):'')
  +'</section>';
}
function bishopLessonPanel(item) {
  return bishopReferencePanel(bishopLessonRefs[item.id-1],bishopExtensions[item.id]||(item.id>=29?bishopRL:null));
}
function bishopHomeworkPanel(item) {
  const [module,lesson]=item.id.split('-').map(Number);
  const extension=module===5?bishopExtensions[lesson<=4?18:20]:
    module===7?(lesson===3?bishopExtensions[25]:lesson>=5?bishopExtensions[26]:null):
    module===8?(lesson<=2?bishopExtensions[27]:lesson<=4?bishopExtensions[28]:bishopRL):null;
  return bishopReferencePanel(bishopHomeworkRefs[module-1][lesson-1],extension);
}
function bishopFeatureHtml() {
  return '<section class="panel card-pad book-feature"><div class="book-feature-icon">'+icon('book')+'</div><div><span class="eyebrow">Christopher M. Bishop · 2006</span><h2>Study with the textbook</h2><p class="sub">Use the reading guide for all 14 chapters, then run experiments inspired by the book with original data.</p></div>'
   +'<div class="row wrap">'+button('Open Bishop guide','nav','book','primary','right')+button('Try overfitting','booklab','curve','tonal','flask')+'</div></section>';
}
function bishopChapterMatches(chapter,query) {
  const hay=normalize(chapter.title+' '+chapter.theme+' '+chapter.goal+' '+chapter.sections.flat().join(' '));
  return query.split(/\s+/).every(s=>hay.includes(s));
}
function bishopChapterList() {
  const query=normalize(bishopSearch);
  const candidates=bishopChapters.map((chapter,i)=>({chapter,n:i+1})).filter(({chapter})=>{
    return (bishopFilter==='All chapters'||bishopFilter===chapter.theme||(bishopFilter==='With experiments'&&chapter.lab))&&bishopChapterMatches(chapter,query);
  });
  if(!candidates.length)return '<p class="book-empty sub">No matching chapters. Try a shorter search or another filter.</p>';
  return candidates.map(({chapter:c,n})=>{
    const active=n===route.chapter,read=Boolean(state.bishopRead[n]);
    return '<button type="button" class="book-chapter-tile '+(active?'active':'')+'" data-action="book-chapter" data-value="'+n+'" aria-pressed="'+active+'">'
     +'<span class="book-chapter-number">'+num(n)+'</span><span><strong>'+escapeHtml(c.title)+'</strong><small>'+escapeHtml(c.theme)+' · p. '+c.start+'</small></span><span class="book-chapter-state">'+(read?icon('check'):c.lab?icon('flask'):'')+'</span></button>';
  }).join('');
}
function bishopSelectionHtml(n,section) {
  const chapter=bishopChapters[n-1],read=Boolean(state.bishopRead[n]);
  return '<div class="row-between wrap"><span class="book-accent-label">Chapter '+n+' · '+escapeHtml(chapter.theme)+'</span>'+bishopOpenPdf(chapter.start)+'</div>'
   +'<h2>'+escapeHtml(chapter.title)+'</h2><p class="sub">'+escapeHtml(chapter.goal)+'</p>'
   +'<div class="row wrap book-selected-actions">'+(chapter.lab?button('Run the experiment','booklab',chapter.lab,'primary','flask'):button(chapter.demo[1],'academy-go',chapter.demo[0],'primary','flask'))
   +button('Related beginner lesson','path',chapter.lesson,'tonal','book')
   +button(read?'Reading complete · undo':'Mark chapter read','book-read',n,'sm ghost','check')+'</div>'
   +'<div class="book-reading-points">'+chapter.sections.map(([id,title,start,end,focus])=>{
    const opened=section===id;
    return '<section class="book-reading-point '+(opened?'focused':'')+'" id="bishop-section-'+id.replaceAll('.','-')+'"><div><span class="book-sec-num">§'+id+'</span><h3>'+escapeHtml(title)+'</h3></div>'
     +'<p>'+escapeHtml(focus)+'</p><div class="row wrap">'+bishopOpenPdf(start,end)+'<small class="sub">PDF pages '+bishopToPdf(start)+'–'+bishopToPdf(end)+'</small></div></section>';
   }).join('')+'</div>';
}
function bishopExperimentTiles() {
  return Object.entries(bishopLabs).map(([key,lab])=>'<button class="book-experiment-tile" type="button" data-action="booklab" data-value="'+key+'"><span class="book-exp-symbol">'+icon('flask')+'</span><span><strong>'+escapeHtml(lab.title)+'</strong><small>'+lab.refs.slice(0,2).map(id=>'§'+id).join(' · ')+'</small></span>'+icon('right')+'</button>').join('');
}
function bishopHtml() {
  const read=bishopChapters.filter((_,i)=>state.bishopRead[i+1]).length;
  return '<div class="academy-stack book-theme"><section class="academy-banner compact"><div><span class="eyebrow">Textbook companion · Christopher M. Bishop · 2006</span><h1>Pattern Recognition and Machine Learning</h1><p>Read a chapter, try its ideas in a simulation, then connect them to the beginner lesson. Page numbers match the attached edition.</p></div><span class="academy-emblem">'+icon('book')+'</span></section>'
   +'<section class="panel card-pad book-reader-bar"><div><strong>Open your PDF at the cited page</strong><p class="sub" id="bishop-pdf-status">'+(bishopPdfUrl?'Using '+escapeHtml(bishopPdfName)+'.':'Page links open the Microsoft Research copy. For offline reading, select your downloaded book.')+'</p></div><label class="btn tonal bishop-file-label" for="bishop-pdf-file">'+icon('book')+'Select local PDF<input id="bishop-pdf-file" type="file" accept="application/pdf,.pdf"></label></section>'
   +'<div class="book-layout"><section class="panel card-pad book-index"><div class="row-between"><h2>Chapter guide</h2><span class="pill" id="bishop-read-count">'+read+' / 14 read</span></div>'
   +'<input type="search" class="text-input" id="bish-book-search" value="'+escapeHtml(bishopSearch)+'" placeholder="Find a chapter or concept" aria-label="Search Bishop chapters">'
   +'<div class="row wrap book-chips">'+bishopFilters.map(filter=>'<button class="btn sm '+(filter===bishopFilter?'tonal':'')+'" data-action="book-filter" data-value="'+filter+'" aria-pressed="'+(filter===bishopFilter)+'">'+filter+'</button>').join('')+'</div>'
   +'<div id="bishop-chapters" class="book-chapters" aria-label="Textbook chapters">'+bishopChapterList()+'</div></section>'
   +'<section class="panel card-pad book-selection" id="bishop-selection" aria-label="Selected textbook chapter">'+bishopSelectionHtml(route.chapter||1,route.section)+'</section></div>'
   +'<section class="panel card-pad"><div class="section-title"><h2>Textbook experiments</h2><p class="sub">Change the model settings, compare predictions, and check what you learned.</p></div><div class="book-experiment-list">'+bishopExperimentTiles()+'</div></section>'
   +'<details class="panel details-panel"><summary>How the textbook and lessons fit together</summary><p>The book provides foundations for probability, predictive models, neural networks and inference. Modern attention, graph neural networks, generative models and reinforcement-learning lessons point to supplementary sources. The experiments and practice questions use original examples and data.</p><p>Page links show printed page numbers on their buttons. For example, printed page 1 is PDF page 21.</p></details></div>';
}
function bishopSelectPdf(file) {
  if(!file||!(/\.pdf$/i.test(file.name)||file.type==='application/pdf'))return;
  if(bishopPdfUrl)URL.revokeObjectURL(bishopPdfUrl);
  bishopPdfUrl=URL.createObjectURL(file);
  bishopPdfName=file.name;
  const status=document.getElementById('bishop-pdf-status');
  if(status)status.textContent='Using '+bishopPdfName+' for this session.';
  document.querySelectorAll('[data-book-page]').forEach(link=>link.href=bishopPdfUrl+'#page='+link.dataset.bookPage);
}
function bishopSetRead(chapter) {
  if(state.bishopRead[chapter])delete state.bishopRead[chapter];else state.bishopRead[chapter]=true;
  persist();
  document.getElementById('bishop-selection').innerHTML=bishopSelectionHtml(chapter,route.section);
  document.getElementById('bishop-chapters').innerHTML=bishopChapterList();
  document.getElementById('bishop-read-count').textContent=Object.keys(state.bishopRead).length+' / 14 read';
  document.querySelector('[data-action="book-read"]').focus({preventScroll:true});
}
function handleBishopAction(action,value) {
  switch(action) {
   case 'booklab': if(searchDialog.open)searchDialog.close();navigate('booklab/'+value);break;
   case 'book-jump': case 'book-chapter':
    if(searchDialog.open)searchDialog.close();
    navigate('book/'+value);break;
   case 'book-filter':
    bishopFilter=value;
    document.querySelectorAll('[data-action="book-filter"]').forEach(b=>{
      const active=b.dataset.value===bishopFilter;
      b.setAttribute('aria-pressed',String(active));b.classList.toggle('tonal',active);
    });
    document.getElementById('bishop-chapters').innerHTML=bishopChapterList();break;
   case 'book-read': bishopSetRead(Number(value));break;
   case 'book-play': playBishopLab();break;
   case 'book-reset': resetBishopLab();break;
   case 'book-answer': checkBishopAnswer(Number(value));break;
   default:return false;
  }
  return true;
}
function handleBishopInput(id,event) {
  if(id==='bish-book-search'){
    bishopSearch=event.target.value;
    document.getElementById('bishop-chapters').innerHTML=bishopChapterList();
    return;
  }
  if(!id.startsWith('book-parameter-')||event.target.tagName!=='INPUT')return;
  const value=Number(event.target.value);
  if(Number.isFinite(value)) {
    stopBishopLab();
    bishopLabState.values[bishopLabState.key][id.slice('book-parameter-'.length)]=value;
    drawBishopLab();
  }
}
function handleBishopChange(id,event) {
  if(id==='bishop-pdf-file')bishopSelectPdf(event.target.files[0]);
  if(id.startsWith('book-parameter-')&&event.target.tagName==='SELECT'){
    stopBishopLab();
    bishopLabState.values[bishopLabState.key][id.slice('book-parameter-'.length)]=event.target.value;
    drawBishopLab();
  }
}
