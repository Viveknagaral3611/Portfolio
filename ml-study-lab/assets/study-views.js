function lessonHtml(item) {
  const m=getModule(item.module);
  const chapter=chapterLessons(m.n);
  const index=chapter.indexOf(item),next=lessons[lessons.indexOf(item)+1];
  const done=chapter.filter(lesson=>state.done[lesson.id]).length;
  demoKey=specialDemos[item.id]||moduleDemos[m.n-1][0];
  const flow=extraFlows[item.id]||m.flow;
  return '<div class="stack">'
    +'<header class="page-head lesson-head" '+groupAttr(m)+'><span class="pill dot" style="background:var(--tint);color:var(--group)">Homework '+m.n+' · Lesson '+(index+1)+' of '+chapter.length+'</span>'
    +'<h1>'+escapeHtml(item.title)+'</h1><p class="sub">'+escapeHtml(m.title)+'</p></header>'
    +'<div class="lesson-layout" '+groupAttr(m)+'><div class="stack">'
    +'<section class="panel card-pad lesson-panel body-copy"><h2>The idea</h2><p>'+escapeHtml(item.simple)+'</p><p>'+escapeHtml(item.detail)+'</p>'+formulaList(item.formula)+'</section>'
    +storyboardHtml(item)
    +'<section id="demo-panel" class="panel card-pad lesson-panel">'+demoHtml(demoKey,m.n)+'</section>'
    +'<section class="panel card-pad lesson-panel"><div class="row-between wrap"><h2>Process flow</h2>'+button('Play flow','flow-play','','sm tonal','play')+'</div>'
    +'<div class="flow-track" role="group" aria-label="Process steps" style="--step-count:'+flow.length+'">'+flow.map(([step],i)=>'<button type="button" data-action="flow-step" data-value="'+i+'" class="flow-step" aria-pressed="'+(i===0)+'">'+escapeHtml(step)+'</button>').join('')
    +'</div><p class="flow-readout" id="flow-readout" aria-live="polite">'+escapeHtml(flow[0][1])+'</p></section>'
    +'<div class="callout"><strong>Watch for</strong>'+escapeHtml(item.trap)+'</div>'
    +'<section class="panel card-pad"><div class="row wrap">'+button('Practice this lesson','quick',item.id,'tonal','target')
    +completionButton(item.id)
    +(next?button('Next lesson','lesson',next.id,'','right'):button('Back to course map','nav','map','','map'))+'</div></section>'
    +'</div><aside class="stack">'
    +'<section class="panel"><div class="card-pad" style="padding-bottom:4px"><div class="row-between"><h3>In this module</h3><span class="sub" id="chapter-count">'+done+'/'+chapter.length+'</span></div><progress id="chapter-progress" aria-label="Module progress" max="'+chapter.length+'" value="'+done+'"></progress></div><div class="lesson-tabs">'
    +chapter.map((l,i)=>'<button class="side-button '+(l===item?'active':'')+'" '+(l===item?'aria-current="page" ':'')+'data-action="lesson" data-value="'+l.id+'">'+(state.done[l.id]?'<span class="on">'+icon('check')+'</span>':'<span class="tab-no">'+(i+1)+'</span>')+escapeHtml(l.title)+'</button>').join('')
    +'</div></section><section class="panel card-pad"><h3>Related lessons</h3><div class="preview-list" style="margin-bottom:0">'+item.refs.map(id=>'<button data-action="lesson" data-value="'+id+'">'+icon('link')+escapeHtml(byLesson[id].title)+'</button>').join('')+'</div></section>'
    +bishopHomeworkPanel(item)+'</aside></div></div>';
}
function setFlow(index) {
  const item=byLesson[route.id];
  const steps=extraFlows[item.id]||getModule(item.module).flow;
  flowIndex=index;
  document.getElementById('flow-readout').textContent=steps[index][1];
  document.querySelectorAll('.flow-step').forEach((b,i)=>{
    b.classList.toggle('active',i===index);
    b.setAttribute('aria-pressed',String(i===index));
  });
}
function stopFlow() {
  clearInterval(flowTimer);flowTimer=null;
  const b=document.querySelector('[data-action="flow-play"]');
  if(b) b.innerHTML=icon('play')+'Play flow';
}
function playFlow() {
  if(flowTimer){stopFlow();return;}
  const b=document.querySelector('[data-action="flow-play"]');
  b.innerHTML=icon('pause')+'Pause';
  const last=document.querySelectorAll('.flow-step').length-1;
  if(flowIndex===last) setFlow(0);
  flowTimer=setInterval(()=>{
    if(flowIndex===last){stopFlow();return;}
    setFlow(flowIndex+1);
  },1350);
}
function completionButton(id) {
  return button(state.done[id]?'Completed · undo':'Mark as complete','done',id,state.done[id]?'':'primary','check');
}
function updateDone(id) {
  if(state.done[id]) delete state.done[id]; else state.done[id]=true;
  persist();
  updateShell();
  const chapter=chapterLessons(byLesson[id].module);
  const done=chapter.filter(item=>state.done[item.id]).length;
  document.getElementById('chapter-count').textContent=done+'/'+chapter.length;
  document.getElementById('chapter-progress').value=done;
  const lessonTab=document.querySelector('.lesson-tabs button[data-value="'+id+'"]');
  lessonTab.firstElementChild.outerHTML=state.done[id]?'<span class="on">'+icon('check')+'</span>':'<span class="tab-no">'+(chapter.indexOf(byLesson[id])+1)+'</span>';
  document.querySelector('[data-action="done"]').outerHTML=completionButton(id);
  document.querySelector('[data-action="done"]').focus({preventScroll:true});
}
function optionsHtml(options,current) {
  return options.map(([value,title])=>'<option value="'+escapeHtml(value)+'"'+(String(value)===String(current)?' selected':'')+'>'+escapeHtml(title)+'</option>').join('');
}
function selectField(id,title,options,current) {
  return '<label class="field" for="'+id+'"><span>'+escapeHtml(title)+'</span><select id="'+id+'">'+optionsHtml(options,current)+'</select></label>';
}
function practiceHome() {
  return '<div class="stack">'+sectionHead('Practice studio','Build a short quiz, revisit missed questions or take a 32-question mock exam.')
  +'<div class="practice-layout"><section class="panel card-pad stack"><div class="section-title"><h2>Build a quiz</h2><p class="sub">See the solution after each answer. Hints are available before you check.</p></div>'
  +selectField('quiz-scope','Topic scope',[['all','All homework topics'],['early','Homework 1–4'],['late','Homework 5–8'],...modules.map(m=>[m.n,'HW '+m.n+' · '+m.short])],quizSettings.scope)
  +selectField('quiz-kind','Question type',[['all','Mixed concepts and calculations'],['Concept','Concepts only'],['Calculation','Calculations only']],quizSettings.kind)
  +selectField('quiz-size','Number of questions',[['4','4 questions'],['6','6 questions'],['8','8 questions'],['12','12 questions'],['16','16 questions']],quizSettings.size)
  +'<p class="sub" id="quiz-available" style="font-size:12px"></p><div class="row wrap">'+button('Start quiz','start-practice','','primary','play')+'</div></section>'
  +'<aside class="stack"><section class="panel card-pad stack"><div><h2>Mock exams</h2><p class="sub" style="margin-top:5px">32 multiple-choice questions. Review the solutions after submitting the last answer.</p></div>'
  +button('Midterm · HW 1–4','mock','early','tonal','timer')+button('Final · HW 5–8','mock','late','tonal','timer')+button('Cumulative · HW 1–8','mock','all','tonal','timer')
  +'</section><section class="panel card-pad stack"><div><h2>Practice missed questions</h2><p class="sub" style="margin-top:5px">'+missCount()+' questions need another try.</p></div>'
  +button('Review missed questions','missed','','','right',missCount()===0)+'</section></aside></div></div>';
}
function practicePool() {
  return questions.filter(q=>scopeMatch(quizSettings.scope,q.module)&&(quizSettings.kind==='all'||q.kind===quizSettings.kind));
}
function updateQuizAvailability() {
  const picker=document.getElementById('quiz-size');
  if(!picker)return;
  const count=practicePool().length;
  for(const option of picker.options)option.disabled=Number(option.value)>count;
  if(Number(quizSettings.size)>count){
    quizSettings.size=Array.from(picker.options).filter(option=>!option.disabled).at(-1).value;
    picker.value=quizSettings.size;
  }
  document.getElementById('quiz-available').textContent=count+' questions available for these filters.';
}
function scopeMatch(scope,n) {
  return scope==='all'||(scope==='early'&&n<=4)||(scope==='late'&&n>=5)||Number(scope)===n;
}
function shuffle(input) {
  const values=[...input];
  for (let i=values.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}
function balanced(pool,count) {
  const buckets=shuffle(modules).map(m=>shuffle(pool.filter(q=>q.module===m.n)).sort((a,b)=>Number(Boolean(state.answers[a.id]))-Number(Boolean(state.answers[b.id]))));
  const chosen=[];
  while(chosen.length<count && buckets.some(items=>items.length)){
    for(const bucket of buckets) if(bucket.length&&chosen.length<count) chosen.push(bucket.shift());
  }
  return shuffle(chosen);
}
function startSession(pool,count,title,mode) {
  if(!pool.length) return;
  state.session={items:balanced(pool,count).map(q=>({id:q.id,order:shuffle([0,1,2,3])})),index:0,picks:{},pending:null,title,mode};
  results=null;showHint=false;reviewExit=false;quizMessage='';
  persist();
  if(route.view==='quiz') renderQuiz();
  else navigate('quiz');
}
function renderQuiz() {
  render();
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
function submitChoice() {
  const session=state.session;
  if(session.pending===null||session.pending===undefined)return;
  const item=session.items[session.index];
  session.picks[item.id]=session.pending;
  const entry={correct:session.pending===0,at:Date.now()};
  if(!state.firstAnswers[item.id]) state.firstAnswers[item.id]=entry;
  state.answers[item.id]=entry;
  persist();
  if(session.mode==='exam') nextQuestion();
  else renderQuiz();
}
function nextQuestion() {
  const session=state.session;
  if(session.index+1>=session.items.length){
    const score=session.items.filter(item=>session.picks[item.id]===0).length;
    state.history.unshift({title:session.title,count:session.items.length,score,at:Date.now()});
    state.history=state.history.slice(0,20);
    results={session,score};
    state.session=null;
  } else {
    session.index++;
    session.pending=null;
  }
  showHint=false;quizMessage='';
  persist();renderQuiz();
}
function questionHtml() {
  const s=state.session;
  if (reviewExit) {
    return '<section class="panel card-pad quiz-card stack"><h2>Leave this quiz?</h2><p class="sub">Resume later to keep your place, or discard this session to start a different quiz. Submitted answers remain in your progress.</p><div class="row wrap">'
      +button('Resume quiz','resume-quiz','','primary','play')+button(nextQuiz?'Start the new quiz':'Choose another quiz','discard-quiz','','danger','close')+button('Back to course map','nav','map','','map')+'</div></section>';
  }
  const item=s.items[s.index],q=byQuestion[item.id];
  const picked=s.picks[q.id];
  const locked=Number.isInteger(picked);
  const count=s.items.length;
  return '<div class="stack">'
    +sectionHead(s.title,s.mode==='exam'?'Choose one answer for each question, then review your score and worked solutions.':'Use the hint if you need it. Check your answer to see the worked explanation.')
    +'<section class="panel card-pad quiz-card stack" style="gap:11px">'
    +'<div class="row-between wrap"><div class="row wrap">'+label('HW '+q.module)+label(q.kind)+'</div><span class="sub">Question '+(s.index+1)+' of '+count+'</span></div>'
    +'<progress aria-label="Quiz progress" max="'+count+'" value="'+(s.index+(locked?1:0))+'"></progress>'
    +'<h2 class="question">'+escapeHtml(q.prompt)+'</h2><div class="answers" role="group" aria-label="Answer choices">'
    +item.order.map((choice,i)=>'<button type="button" class="choice '+(locked?(choice===0?'correct':choice===picked?'incorrect':''):'')+'" aria-pressed="'+(locked?choice===picked:choice===s.pending)+'" data-action="answer" data-value="'+choice+'" '+(locked?'disabled':'')+'><span class="choice-letter">'+String.fromCharCode(65+i)+'</span>'+escapeHtml(q.options[choice])+(locked&&choice===0?'<span class="sr-only"> (correct answer)</span>':'')+'</button>').join('')
    +'</div>'
    +(locked?'<div tabindex="-1" id="quiz-feedback" role="status" class="feedback '+(picked===0?'correct':'incorrect')+'"><p><strong>'+(picked===0?'Correct.':'The correct answer is '+String.fromCharCode(65+item.order.indexOf(0))+'.')+'</strong></p><p>'+escapeHtml(q.solution)+'</p></div>':'')
    +(showHint&&!locked?'<p class="feedback" role="status"><strong>Hint</strong> · '+escapeHtml(q.hint)+'</p>':'')
    +(quizMessage?'<p class="callout" role="alert">'+escapeHtml(quizMessage)+'</p>':'')
    +'<div class="row wrap">'
    +(locked?button(s.index+1===count?'See results':'Next question','next-question','','primary','right')
       :button(s.mode==='exam'?(s.index+1===count?'Submit exam':'Save answer & next'):'Check answer','submit','','primary','check'))
    +(!locked&&s.mode!=='exam'?button(showHint?'Hide hint':'Show hint','hint','','','bolt'):'')
    +button('Pause quiz','pause-quiz','','ghost','pause')+'</div></section></div>';
}
function resultHtml() {
  const {session:s,score}=results, count=s.items.length;
  return '<div class="stack">'+sectionHead('Quiz results',s.title)
    +'<section class="panel card-pad quiz-card stack"><div class="row-between wrap"><h2>'+score+' of '+count+' correct</h2>'+label(Math.round(score/count*100)+'%')+'</div>'
    +'<progress aria-label="Quiz score" max="'+count+'" value="'+score+'"></progress><div class="row wrap">'+button('New quiz','new-quiz','','primary','target')
    +button('Practice missed questions','missed','','tonal','right',missCount()===0)+button('See my progress','nav','progress','','chart')+'</div></section>'
    +'<div class="quiz-card stack" style="gap:7px">'+s.items.map((item,i)=>{
      const q=byQuestion[item.id],pick=s.picks[item.id];
      return '<details class="panel details-panel"><summary>'+num(i+1)+' · '+(pick===0?'Correct':'Missed')+' · '+escapeHtml(q.prompt)+'</summary>'
        +'<p><strong>Your answer</strong> · '+escapeHtml(q.options[pick]||'Unanswered')+'</p><p><strong>Correct answer</strong> · '+escapeHtml(q.options[0])+'</p>'
        +'<p class="sub">'+escapeHtml(q.solution)+'</p>'+button('Open lesson','lesson',q.lesson,'sm ghost','book')+'</details>';
    }).join('')+'</div></div>';
}
function formulaHtml() {
  return '<div class="stack">'+sectionHead('Formula reference','Filter by homework or search for a method, variable or formula.')+'<section class="panel card-pad">'
    +'<div class="row wrap"><input class="text-input" id="formula-search" type="search" placeholder="Search formulas" aria-label="Search formulas" style="flex:1;min-width:180px">'
    +'<select id="formula-module" style="width:auto;max-width:100%" aria-label="Filter formulas by homework">'+optionsHtml([['all','All homework topics'],...modules.map(m=>[m.n,'HW '+m.n+' · '+m.short])],'all')+'</select></div></section>'
    +'<div class="formula-grid" id="formula-grid"></div></div>';
}
function filterFormulas() {
  const scope=document.getElementById('formula-module').value;
  const value=normalize(document.getElementById('formula-search').value);
  const items=lessons.filter(item=>scopeMatch(scope,item.module)&&matchesLesson(item,value));
  document.getElementById('formula-grid').innerHTML=items.length?items.map(item=>'<section class="panel card-pad"><div class="row wrap">'+label('HW '+item.module)
    +'<button class="bare-link" data-action="lesson" data-value="'+item.id+'">'+escapeHtml(item.title)+'</button></div>'+formulaList(item.formula)+'</section>').join('')
    :'<p class="sub">No formulas match. Try a shorter search.</p>';
}
function progressHtml() {
  const pathDone=academyLessons.filter(item=>state.academyDone[item.id]).length;
  return '<div class="stack">'+sectionHead('My progress','Review your learning-path checkpoints, homework lessons, and recent quiz scores.')
    +'<section class="panel card-pad stack"><h2>'+pathDone+' of '+academyLessons.length+' learning-path checkpoints passed</h2><progress aria-label="Learning path checkpoints" max="'+academyLessons.length+'" value="'+pathDone+'"></progress><div>'+button('Continue learning','path',nextAcademy(),'tonal','right')+'</div></section>'
    +'<section class="panel card-pad stack"><div class="row-between wrap"><h2>'+bishopChapters.filter((_,i)=>state.bishopRead[i+1]).length+' of 14 Bishop chapters read</h2>'
    +button('Open textbook guide','nav','book','tonal','book')+'</div></section>'
    +statsHtml()+'<section class="panel card-pad stack"><div class="row-between wrap"><h2>'+completion()+' of '+lessons.length+' lessons complete</h2>'
    +button('Review missed questions','missed','','tonal','right',missCount()===0)+'</div><progress aria-label="Course completion" max="'+lessons.length+'" value="'+completion()+'"></progress>'
    +'<p class="sub">'+(storageAvailable?'Progress and quiz history are saved in this browser.':'Progress is available for this session. This browser blocked local saving.')+'</p></section>'
    +'<div class="track-grid">'+modules.map(m=>{
      const items=chapterLessons(m.n);
      const done=items.filter(item=>state.done[item.id]).length;
      const attempts=questions.filter(q=>q.module===m.n&&state.firstAnswers[q.id]);
      const accuracy=attempts.length?Math.round(100*attempts.filter(q=>state.firstAnswers[q.id].correct).length/attempts.length)+'%':'—';
      return '<section class="panel track-card" '+groupAttr(m)+'><div class="row-between">'+label('HW '+m.n)+'<strong>'+done+'/'+items.length+'</strong></div>'
        +'<h3>'+escapeHtml(m.title)+'</h3><progress aria-label="'+escapeHtml(m.short)+' completed" max="'+items.length+'" value="'+done+'"></progress>'
        +'<p class="sub">First-attempt accuracy '+accuracy+' · '+attempts.length+' questions tried</p><div>'+button('Study this module','module',m.n,'sm ghost','right')+'</div></section>';
    }).join('')+'</div>'
    +'<section class="panel card-pad"><h2>Recent quiz scores</h2><div class="connection-list">'+(state.history.length?state.history.map(item=>'<div class="connection-item"><div class="row-between wrap"><strong>'+escapeHtml(item.title)+'</strong><span>'+item.score+'/'+item.count+'</span></div><p class="sub">'+new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(item.at)+'</p></div>').join('')
      :'<p class="sub">Completed quizzes will appear here.</p>')+'</div></section></div>';
}
function normalize(str) {
  return String(str).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').trim();
}
function matchesLesson(lesson,query) {
  const aliases={'1-2':'posterior signal defect base rate conditional','2-1':'ordinary OLS linalg fit gaussian','2-6':'true positive rate false positive rate receiver operating characteristic','3-6':'gradient backprop derivatives reverse mode','4-5':'upscaling upsampling transpose pixel','5-2':'transformer qkv attention','5-5':'GCN graph convolution','6-6':'expectation maximization EM', '7-1':'PPCA principal component analysis latent','7-5':'VAE variational autoencoder ELBO Kullback Leibler','8-1':'change of variables normalizing flows jacobian','8-3':'DDPM diffusion noising','8-6':'RL reinforcement learning Bellman SARSA policy gradients'};
  const hay=normalize([lesson.title,lesson.simple,lesson.detail,lesson.formula.join(' '),getModule(lesson.module).title,'HW '+lesson.module,aliases[lesson.id]||''].join(' '));
  return query.split(/\s+/).every(term=>hay.includes(term));
}
function searchContent() {
  const query=normalize(document.getElementById('search-input').value);
  const guides=academyLessons.filter(item=>query.split(/\s+/).every(term=>normalize([item.title,item.basic,item.deeper,item.formula].join(' ')).includes(term)));
  const lessonsFound=query?lessons.filter(item=>matchesLesson(item,query)):[];
  const items=guides.map(item=>'<button class="bare-link" data-action="path" data-value="'+item.id+'">'+escapeHtml(item.title)+'<small>Guided · Ch '+(item.chapter+1)+'</small></button>')
    .concat(lessonsFound.map(item=>'<button class="bare-link" data-action="lesson" data-value="'+item.id+'">'+escapeHtml(item.title)+'<small>HW '+item.module+'</small></button>'));
  if(query) {
    const sections=Object.values(allBishopSections).filter(ref=>query.split(/\s+/).every(term=>normalize('bishop '+ref.section+' '+ref.title+' '+ref.focus).includes(term)));
    items.push(...sections.map(ref=>'<button class="bare-link" data-action="book-jump" data-value="'+ref.section+'">'+escapeHtml(ref.title)+'<small>Bishop §'+ref.section+'</small></button>'));
    for(const [key,lab] of Object.entries(bishopLabs))if(query.split(/\s+/).every(term=>normalize(lab.title).includes(term))) {
      items.push('<button class="bare-link" data-action="booklab" data-value="'+key+'">'+escapeHtml(lab.title)+'<small>Textbook lab</small></button>');
    }
  }
  document.getElementById('search-results').innerHTML=items.join('')||'<p class="sub">No matching lessons. Try a shorter search.</p>';
}
