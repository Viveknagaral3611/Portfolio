function render() {
  teardown();
  updateShell();
  applyTheme();
  if(route.view==='learn') {main.innerHTML=learningHome();return;}
  if(route.view==='book') {main.innerHTML=bishopHtml();return;}
  if(route.view==='booklab') {main.innerHTML=bishopLabHtml();mountBishopLab();return;}
  if(route.view==='path') {main.innerHTML=academyLessonHtml();showAcademyFrame(0);return;}
  if(route.view==='network') {main.innerHTML=networkHtml();mountNetwork();return;}
  if(route.view==='scope') {main.innerHTML=scopeHtml();mountScope();return;}
  if(route.view==='map') {main.innerHTML=mapHtml();initMap();return;}
  if(route.view==='lesson') {main.innerHTML=lessonHtml(byLesson[route.id]);setStory(0);mountDemo();setFlow(0);return;}
  if(route.view==='lab') {main.innerHTML=labHtml();mountDemo();return;}
  if(route.view==='quiz') {main.innerHTML=state.session?questionHtml():results?resultHtml():practiceHome();updateQuizAvailability();return;}
  if(route.view==='formulas') {main.innerHTML=formulaHtml();filterFormulas();return;}
  main.innerHTML=progressHtml();
}
let nextQuiz = null;
function queueQuiz(pool,count,title,mode) {
  if (!state.session) {startSession(pool,count,title,mode);return;}
  nextQuiz={pool,count,title,mode};
  showHint=false;
  reviewExit=true;
  if(route.view==='quiz')renderQuiz();
  else navigate('quiz/pause');
}
function chooseAnswer(target) {
  const s=state.session;
  if(!s||Number.isInteger(s.picks[s.items[s.index].id]))return;
  s.pending=Number(target.dataset.value);
  persist();
  quizMessage='';
  main.querySelector('[role="alert"]')?.remove();
  main.querySelectorAll('.choice').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===target)));
  target.focus({preventScroll:true});
}
document.getElementById('menu-button').innerHTML=icon('menu');
document.getElementById('search-button').innerHTML=icon('search')+'<span>Search the course</span><kbd>/</kbd>';
document.getElementById('search-button').setAttribute('aria-label','Search the course');
document.getElementById('close-search').innerHTML=icon('close');
function openSearch() {
  if(searchDialog.open) return;
  setMenu(false);
  const input=document.getElementById('search-input');
  input.value='';
  searchContent();
  searchDialog.showModal();
  input.focus();
}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-action]');
  if (!b || b.disabled) {
    if(!event.target.closest('#sidebar')&&!event.target.closest('#menu-button'))setMenu(false);
    return;
  }
  const {action,value}=b.dataset;
  if(action==='path'&&searchDialog.open) searchDialog.close();
  if(handleBishopAction(action,value))return;
  if(handleAcademyAction(action,value))return;
  switch(action){
    case 'menu': setMenu(!sidebar.classList.contains('open'));break;
    case 'nav': navigate(value);break;
    case 'theme': toggleTheme();break;
    case 'lab': navigate('lab/'+value);break;
    case 'lab-filter':
      labGroup=Number(value);
      document.getElementById('lab-menu').innerHTML=labControlsHtml();
      document.querySelector('[data-action="lab-filter"][data-value="'+value+'"]').focus();
      break;
    case 'search': openSearch();break;
    case 'close-search': searchDialog.close();break;
    case 'lesson':
      if(searchDialog.open) searchDialog.close();
      goLesson(value);
      break;
    case 'module': goLesson(resumeLesson(Number(value)));break;
    case 'node': stopTour();selectNode(Number(value));break;
    case 'tour': toggleTour();break;
    case 'group': {
      stopTour();mapGroup=Number(value);
      if(mapGroup!==-1&&getModule(selection).group!==mapGroup) selectNode(modules.find(m=>m.group===mapGroup).n);
      else{refreshMapControls();mapRefresh();}
      document.querySelector('[data-action="group"][data-value="'+value+'"]')?.focus();
      break;
    }
    case 'zoom': {
      zoom=Number(value)===0?1:Math.max(.8,Math.min(1.35,zoom+Number(value)*.15));
      refreshMapControls();mapRefresh();
      (document.querySelector('[data-action="zoom"][data-value="'+value+'"]:not(:disabled)')||document.querySelector('[data-action="zoom"][data-value="0"]')).focus();
      break;
    }
    case 'flow-step': stopFlow();setFlow(Number(value));break;
    case 'flow-play': playFlow();break;
    case 'story-move': stopStory();setStory(storyCurrent+Number(value));break;
    case 'story-play': playStory();break;
    case 'demo-step': moveDemo(Number(value));break;
    case 'demo-play': toggleDemoAnimation();break;
    case 'demo-reset': {
      stopDemoAnimation();document.getElementById('demo-slider').value=demoSpecs[demoKey].value;drawDemo();break;
    }
    case 'done': updateDone(value);break;
    case 'quick': queueQuiz(questions.filter(q=>q.lesson===value),2,byLesson[value].title,'practice');break;
    case 'start-practice': {
      const pool=practicePool();
      startSession(pool,Math.min(Number(quizSettings.size),pool.length),'Practice quiz','practice');break;
    }
    case 'mock': {
      const names={early:'Midterm mock exam',late:'Final mock exam',all:'Cumulative mock exam'};
      queueQuiz(questions.filter(q=>scopeMatch(value,q.module)),32,names[value],'exam');break;
    }
    case 'missed': {
      const pool=questions.filter(q=>state.answers[q.id]?.correct===false);
      queueQuiz(pool,pool.length,'Missed question review','practice');break;
    }
    case 'answer': chooseAnswer(b);break;
    case 'submit':
      if(state.session.pending===null||state.session.pending===undefined) {
        quizMessage='Choose an answer before continuing.';
        renderQuiz();
        document.querySelector('.choice')?.focus({preventScroll:true});
      } else {
        submitChoice();
        document.getElementById('quiz-feedback')?.focus({preventScroll:true});
      }
      break;
    case 'next-question': nextQuestion();break;
    case 'hint':
      showHint=!showHint;renderQuiz();
      document.querySelector('[data-action="hint"]')?.focus({preventScroll:true});break;
    case 'pause-quiz': reviewExit=true;nextQuiz=null;renderQuiz();break;
    case 'resume-quiz': reviewExit=false;nextQuiz=null;renderQuiz();break;
    case 'discard-quiz': {
      state.session=null;reviewExit=false;results=null;showHint=false;quizMessage='';
      persist();
      if(nextQuiz){const task=nextQuiz;nextQuiz=null;startSession(task.pool,task.count,task.title,task.mode);}
      else renderQuiz();
      break;
    }
    case 'new-quiz': results=null;renderQuiz();break;
  }
});
document.addEventListener('input',event=>{
  handleAcademyInput(event.target.id,event.target.value);
  handleBishopInput(event.target.id,event);
  switch(event.target.id){
    case 'demo-slider': stopDemoAnimation();drawDemo();break;
    case 'story-scrubber': stopStory();setStory(Number(event.target.value));break;
    case 'formula-search': filterFormulas();break;
    case 'search-input': searchContent();break;
  }
});
document.addEventListener('change',event=>{
  const val=event.target.value;
  updateLabConfiguration(event.target.id,val,event);
  handleBishopChange(event.target.id,event);
  switch(event.target.id){
    case 'academy-speed': academySpeed=Number(val);if(academyTimer!==null){stopAcademy();playAcademy();}break;
    case 'quiz-scope': quizSettings.scope=val;updateQuizAvailability();break;
    case 'quiz-kind': quizSettings.kind=val;updateQuizAvailability();break;
    case 'quiz-size': quizSettings.size=val;break;
    case 'formula-module': filterFormulas();break;
    case 'story-speed': storySpeed=Number(val);if(storyTimer!==null){stopStory();playStory();}break;
    case 'demo-speed': demoSpeed=Number(val);if(demoAnimation!==null){stopDemoAnimation();toggleDemoAnimation();}break;
    case 'demo-select':
      stopDemoAnimation();demoKey=val;
      document.getElementById('demo-panel').innerHTML=demoHtml(demoKey,byLesson[route.id].module);
      drawDemo();document.getElementById('demo-select')?.focus();
      break;
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&sidebar.classList.contains('open')) {
    setMenu(false);document.getElementById('menu-button').focus();
  }
  if((event.key==='/'&&!event.target.closest('input,textarea,select'))||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k')){
    event.preventDefault();openSearch();
  }
  if(searchDialog.open&&event.target.id==='search-input'&&event.key==='Enter'){
    const first=searchDialog.querySelector('#search-results button');
    if(first){event.preventDefault();first.click();}
  }
});
searchDialog.addEventListener('click',event=>{if(event.target===searchDialog)searchDialog.close();});
window.addEventListener('hashchange',parseRoute);
parseRoute();
