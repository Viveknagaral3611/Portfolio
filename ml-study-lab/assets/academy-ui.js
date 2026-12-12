const chapterTerms=[
  [['Feature','An input the model can use.'],['Target','The answer associated with a training example.'],['Parameter','A quantity the model adjusts during training.'],['Epoch','One pass through the training data.']],
  [['Vector','An ordered list of numbers.'],['Dot product','Multiply matching entries, then sum.'],['Derivative','Local sensitivity to one input.'],['Gradient','A vector of derivatives.']],
  [['Residual','Observed value minus predicted value.'],['Logit','A raw class score before sigmoid or softmax.'],['Threshold','The score cutoff for an action or class decision.'],['Calibration','Agreement between predicted probabilities and observed frequencies.']],
  [['Activation','The rule applied after a weighted sum and bias.'],['Forward pass','Compute predictions from inputs.'],['Backpropagation','Apply the chain rule backward to get gradients.'],['Learning rate','Scale of a gradient update.']],
  [['Kernel','A small array of reusable weights.'],['Token','One item in a sequence.'],['Head','One set of attention projections.'],['Message passing','Update nodes by gathering information along edges.']],
  [['Expectation','The probability-weighted average of a quantity.'],['Latent variable','A quantity the model uses but does not directly observe.'],['Responsibility','Posterior probability of a component for a given observation.'],['Stationarity','A distribution remains unchanged by a transition.']],
  [['Prior','A distribution specified before observing an example.'],['Decoder','Maps a representation to outputs or output parameters.'],['KL divergence','A direction-dependent measure of how distributions differ.'],['Jacobian','A matrix of local partial derivatives for a vector-valued map.']],
  [['Policy','A rule or distribution for choosing actions.'],['Return','Cumulative future rewards, typically discounted.'],['Value','Expected return.'],['Bootstrap','Use a current estimate as part of an update target.']]
];
let academyFrame=0,academyTimer=null,academySpeed=1;
function academyCardIndex(item) {return (item.id-1)%4+1;}
function academyProgress(chapter) {
  return academyLessons.filter(item=>item.chapter===chapter&&state.academyDone[item.id]).length;
}
function nextAcademy() {
  if(state.academyLast&&!state.academyDone[state.academyLast])return state.academyLast;
  return academyLessons.find(item=>!state.academyDone[item.id])?.id||state.academyLast||1;
}
function learningHome() {
  const n=nextAcademy(),done=academyLessons.filter(item=>state.academyDone[item.id]).length;
  const hiddenDemo='<div class="path-hero-figure" aria-hidden="true"><div class="hero-figure-label">How a model learns</div><div class="hero-loop"><div><span>'+icon('layers')+'</span><strong>Data</strong></div><i>→</i><div><span>'+icon('network')+'</span><strong>Prediction</strong></div><i>→</i><div><span>'+icon('target')+'</span><strong>Error</strong></div></div><div class="hero-loop-back"><span>Use the error to improve the model</span></div></div>';
  return '<div class="academy-stack">'
    +'<section class="academy-banner"><div><span class="eyebrow">A course you can start from scratch</span><h1>Machine Learning<br>from First Principles</h1><p>Start with a single prediction. Build the math as you need it, then look inside models and see how they learn.</p><div class="row wrap hero-actions">'
    +button(done||state.academyLast?'Continue learning':'Start with Lesson 1','path',n,'primary','right')
    +button('Open Neural Network Studio','network','base','hero-secondary','network')+'</div></div>'+hiddenDemo+'</section>'
    +'<div class="academy-overview"><div class="panel academy-metric"><span>'+icon('book')+'</span><div><strong>'+academyLessons.length+' guided lessons</strong><small>From features and targets to learning from actions</small></div></div>'
    +'<div class="panel academy-metric"><span>'+icon('flask')+'</span><div><strong>4 hands-on model studios</strong><small>Neural networks, convolution, attention, and value iteration</small></div></div>'
    +'<div class="panel academy-metric"><span>'+icon('check')+'</span><div><strong>'+done+' of '+academyLessons.length+' checkpoints passed</strong><small>Progress is saved in this browser</small></div></div></div>'
    +bishopFeatureHtml()
    +'<section class="academy-path"><div class="section-title row-between wrap"><div><h2>Learning path</h2><p class="sub">Work through the chapters in order, or jump to a topic you want to understand.</p></div></div>'
    +'<div class="academy-chapters">'+academyChapters.map(([title,desc,symbol],chapter)=>{
      const completed=academyProgress(chapter);
      return '<article class="panel academy-chapter" data-accent="'+Math.floor(chapter/2)+'"><div class="row-between"><span class="chapter-symbol">'+icon(symbol)+'</span><span class="chapter-tag">Chapter '+(chapter+1)+'</span></div>'
       +'<h3>'+escapeHtml(title)+'</h3><p class="sub">'+escapeHtml(desc)+'</p><div class="chapter-bar" aria-label="'+completed+' of 4 checkpoints passed"><progress max="4" value="'+completed+'" aria-label="Chapter '+(chapter+1)+' checkpoints"></progress><small>'+completed+'/4</small></div>'
       +'<ul>'+academyLessons.filter(item=>item.chapter===chapter).map(item=>'<li><button class="bare-link" data-action="path" data-value="'+item.id+'">'+icon(state.academyDone[item.id]?'check':'right')+escapeHtml(item.title)+'</button></li>').join('')+'</ul></article>';
    }).join('')+'</div></section>'
    +'<section class="panel card-pad academy-reading"><h2>Keep exploring</h2><p class="sub">Use the additional simulations and practice studio to explore a topic again. The homework map is available when you want to connect the material to MAE 451/551.</p><div class="row wrap">'
    +button('Simulation library','nav','lab','tonal','flask')+button('Practice studio','nav','quiz','','target')+button('Homework map','nav','map','','map')+'</div></section>'
    +'<details class="panel details-panel"><summary>References for deeper study</summary><ul class="source-ul">'
    +[['Stanford CS229 lecture notes','https://cs229.stanford.edu/syllabus-new.html'],...bibliography.slice(1).map(([name,url])=>[name,url])].map(([name,url])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+escapeHtml(url)+'">'+escapeHtml(name)+'</a></li>').join('')
    +'</ul></details></div>';
}
function academyVisual(item,i) {
  const [title,input,operation,output]=item.frames[i];
  return '<div class="academy-frame-title">Step '+(i+1)+' of '+item.frames.length+' · '+escapeHtml(title)+'</div><div class="academy-frame-diagram"><div class="academy-quantity"><small>Start with</small><strong>'+escapeHtml(input)+'</strong></div>'
    +'<div class="academy-arrow"><b aria-hidden="true">⟶</b><span>'+escapeHtml(operation)+'</span></div><div class="academy-quantity result"><small>Get</small><strong>'+escapeHtml(output)+'</strong></div></div>';
}
function academyQuiz(item) {
  const [question,options,feedback]=item.checkpoint;
  const correct=state.academyDone[item.id];
  const order=[0,1,2].map((_,i)=>(i+item.id)%3);
  return '<h2>Check your understanding</h2><p class="academy-quiz-q">'+escapeHtml(question)+'</p><div class="answers">'
    +order.map((value,index)=>'<button class="choice '+(correct&&value===0?'correct':'')+'" type="button" data-action="academy-answer" data-value="'+value+'"'
      +(correct?' disabled':'')+'><span class="choice-letter">'+String.fromCharCode(65+index)+'</span>'+escapeHtml(options[value])+'</button>').join('')
    +'</div><div id="academy-feedback" role="status" class="'+(correct?'feedback correct':'')+'">'+(correct?'<strong>Correct.</strong> '+escapeHtml(feedback):'')+'</div>';
}
function academyLessonHtml() {
  const item=academyLessons[route.id-1],chapter=academyChapters[item.chapter];
  const related=academyLessons.filter(l=>l.chapter===item.chapter);
  const previous=item.id>1?button('Previous lesson','path',item.id-1,'','left'):'';
  const next=item.id<academyLessons.length?button('Next lesson','path',item.id+1,'primary','right'):button('Back to the learning path','nav','learn','primary','book');
  const [destination,labTitle]=item.lab;
  return '<div class="academy-stack" data-accent="'+Math.floor(item.chapter/2)+'"><header class="page-head academy-lesson-title"><div class="row wrap">'
    +button('Learning path','nav','learn','sm ghost','left')+label('Chapter '+(item.chapter+1)+' · '+chapter[0])+label('Lesson '+academyCardIndex(item)+' of 4')+'</div>'
    +'<h1>'+escapeHtml(item.title)+'</h1><p class="sub">'+escapeHtml(item.question)+'</p></header>'
    +'<div class="academy-lesson-grid"><div class="academy-stack"><section class="panel card-pad body-copy"><h2>In plain language</h2><p>'+escapeHtml(item.basic)+'</p></section>'
    +'<section class="panel academy-visual"><div class="card-pad row-between wrap"><div><h2>See it happen</h2><p class="sub">Play the explanation, or move from step to step yourself.</p></div>'+button('Play explanation','academy-play','','primary','play')+'</div>'
    +'<div class="academy-frame" id="academy-frame">'+academyVisual(item,0)+'</div><div class="card-pad academy-transport"><div class="row wrap">'
      +iconButton('Previous step','academy-frame','-1','left',true)+'<input type="range" id="academy-frame-scrub" min="0" max="'+(item.frames.length-1)+'" value="0" aria-label="Explanation step">'
      +iconButton('Next step','academy-frame','1','right')+'<label for="academy-speed">Speed</label><select id="academy-speed" aria-label="Playback speed">'+optionsHtml([[.65,'0.65×'],[1,'1×'],[1.5,'1.5×']],academySpeed)+'</select></div>'
    +'<p id="academy-frame-caption" aria-live="polite">'+escapeHtml(item.frames[0][4])+'</p></div></section>'
    +'<section class="panel card-pad academy-application"><h2>Try it yourself</h2><p>'+escapeHtml(item.transfer)+'</p>'+button(labTitle,'academy-go',destination,'tonal','flask')+'</section>'
    +'<details class="panel details-panel academy-deep"><summary>Go deeper: math and interpretation</summary>'+formulaList([item.formula])+'<p>'+escapeHtml(item.deeper)+'</p></details>'
    +'<section class="panel card-pad academy-quiz" id="academy-quiz">'+academyQuiz(item)+'</section><div class="row-between wrap">'+previous+next+'</div></div>'
    +'<aside class="stack"><section class="panel card-pad"><div class="row-between wrap"><h3>'+escapeHtml(chapter[0])+'</h3><small class="sub" id="academy-count">'+academyProgress(item.chapter)+'/4</small></div>'
    +'<progress id="academy-progress" aria-label="Chapter checkpoints" max="4" value="'+academyProgress(item.chapter)+'"></progress><div class="lesson-tabs academy-tabs">'
    +related.map(l=>'<button class="side-button '+(l.id===item.id?'active':'')+'" data-action="path" data-value="'+l.id+'" '+(l.id===item.id?'aria-current="page"':'')+'><span class="tab-no">'+academyCardIndex(l)+'</span>'+escapeHtml(l.title)+'</button>').join('')+'</div></section>'
    +bishopLessonPanel(item)
    +'<section class="panel card-pad"><h3>Words to know</h3><dl class="academy-terms">'+chapterTerms[item.chapter].map(([word,desc])=>'<div><dt>'+escapeHtml(word)+'</dt><dd>'+escapeHtml(desc)+'</dd></div>').join('')+'</dl></section></aside></div></div>';
}
function stopAcademy() {
  if(academyTimer!==null)clearInterval(academyTimer);
  academyTimer=null;
  const b=document.querySelector('[data-action="academy-play"]');
  if(b)b.innerHTML=icon('play')+'Play explanation';
}
function showAcademyFrame(step) {
  const item=academyLessons[route.id-1];
  academyFrame=Math.max(0,Math.min(item.frames.length-1,step));
  document.getElementById('academy-frame').innerHTML=academyVisual(item,academyFrame);
  document.getElementById('academy-frame-caption').textContent=item.frames[academyFrame][4];
  const scrub=document.getElementById('academy-frame-scrub');
  scrub.value=academyFrame;
  scrub.setAttribute('aria-valuetext','Step '+(academyFrame+1)+' of '+item.frames.length);
  document.querySelector('[data-action="academy-frame"][data-value="-1"]').disabled=academyFrame===0;
  document.querySelector('[data-action="academy-frame"][data-value="1"]').disabled=academyFrame===item.frames.length-1;
}
function playAcademy() {
  if(academyTimer!==null){stopAcademy();return;}
  const last=academyLessons[route.id-1].frames.length-1;
  if(academyFrame===last)showAcademyFrame(0);
  document.querySelector('[data-action="academy-play"]').innerHTML=icon('pause')+'Pause explanation';
  academyTimer=setInterval(()=>{
    if(academyFrame===last){stopAcademy();return;}
    showAcademyFrame(academyFrame+1);
  },3450/academySpeed);
}
function chooseAcademyAnswer(value) {
  const item=academyLessons[route.id-1],feedback=document.getElementById('academy-feedback');
  if(value===0){
    state.academyDone[item.id]=true;
    persist();
    document.getElementById('academy-quiz').innerHTML=academyQuiz(item);
    document.getElementById('academy-count').textContent=academyProgress(item.chapter)+'/4';
    document.getElementById('academy-progress').value=academyProgress(item.chapter);
    const status=document.getElementById('academy-feedback');
    status.setAttribute('tabindex','-1');
    status.focus();
  } else {
    feedback.className='feedback incorrect';
    feedback.innerHTML='<strong>Try again.</strong> '+escapeHtml(item.checkpoint[2]);
    const option=document.querySelector('[data-action="academy-answer"][data-value="'+value+'"]');
    option.classList.add('incorrect');
    option.setAttribute('aria-pressed','true');
  }
}
function updateLabConfiguration(id,val,event) {
  if(id==='net-edge'){
    net.edge=val;
    updateNetwork();
    return;
  }
  if(id==='net-weight'){
    if(val!=='')setNetworkWeight(Number(val));
    return;
  }
  const setting={ 'net-task':'task','net-width':'width','net-activation':'activation','net-seed':'seed'}[id];
  if(setting) {
    stopNetworkAnimations();
    net[setting]=id==='net-width'||id==='net-seed'?Number(val):val;
    resetNetwork();
    document.getElementById('net-edge').innerHTML=optionsHtml(networkEdgeChoices(),net.edge);
    updateNetwork();
    return;
  }
  if(id==='conv-sample'||id==='conv-filter'||id==='conv-stride') {
    stopConv();
    conv[id.slice(5)]=id==='conv-stride'?Number(val):val;
    moveConv(0);
    return;
  }
  if(id==='attn-head'||id==='attn-causal') {
    stopAttention();
    if(id==='attn-head')attn.head=val;else attn.causal=event.target.checked;
    refreshAttention();
  }
}
function handleAcademyAction(action,value) {
  switch(action){
    case 'path': navigate(value?'path/'+value:'learn');break;
    case 'academy-frame': stopAcademy();showAcademyFrame(academyFrame+Number(value));break;
    case 'academy-play': playAcademy();break;
    case 'academy-go': navigate(value==='practice'?'quiz':value);break;
    case 'academy-answer': chooseAcademyAnswer(Number(value));break;
    case 'network': navigate(value==='base'?'network':'network/'+value);break;
    case 'net-row':
      stopNetworkAnimations();
      net.row=Number(value);setNetworkStage(0);
      document.querySelector('[data-action="net-row"][data-value="'+value+'"]')?.focus({preventScroll:true});
      break;
    case 'net-node':
      net.inspect=value;updateNetwork();
      document.querySelector('[data-action="net-node"][data-value="'+value+'"]')?.focus({preventScroll:true});
      break;
    case 'net-stage': case 'net-stage-delta':
      stopNetworkAnimations();
      setNetworkStage(action==='net-stage'?Number(value):net.stage+Number(value));
      if(action==='net-stage')document.querySelector('[data-action="net-stage"][data-value="'+value+'"]')?.focus();
      break;
    case 'net-play': playNetworkTrace();break;
    case 'net-train':
      stopNetworkAnimations();trainNetwork(Number(value));setNetworkStage(6);break;
    case 'net-run': runNetworkTraining();break;
    case 'net-reset':
      stopNetworkAnimations();resetNetwork();
      document.getElementById('net-edge').value=net.edge;
      updateNetwork();break;
    case 'scope': navigate('scope/'+value);break;
    case 'conv-move': stopConv();moveConv(conv.cursor+Number(value));break;
    case 'conv-play': playConv();break;
    case 'attn-query': case 'attn-stage':
      stopAttention();
      if(action==='attn-query')attn.query=Number(value);else attn.stage=Number(value);
      refreshAttention();
      document.querySelector('[data-action="'+action+'"][data-value="'+value+'"]')?.focus();
      break;
    case 'attn-play': playAttention();break;
    case 'grid-one': stopGrid();stepRewardGrid();break;
    case 'grid-run': runRewardGrid();break;
    case 'grid-agent': runRewardGrid(true);break;
    case 'grid-reset': resetRewardGrid();break;
    default:return false;
  }
  return true;
}
function handleAcademyInput(id,value) {
  switch(id) {
    case 'academy-frame-scrub': stopAcademy();showAcademyFrame(Number(value));break;
    case 'net-rate':
      net.lr=Number(value);document.getElementById('net-rate-value').textContent=net.lr.toFixed(2);
      updateNetInspector(networkSnapshot());
      break;
    case 'net-scrub': stopNetworkAnimations();setNetworkStage(Number(value));break;
    case 'conv-scrub': stopConv();moveConv(Number(value));break;
    case 'attn-temp': stopAttention();attn.temperature=Number(value);refreshAttention();break;
    case 'grid-gamma': rewardGrid.gamma=Number(value);resetRewardGrid();break;
    case 'grid-cost': rewardGrid.cost=Number(value);resetRewardGrid();break;
  }
}
