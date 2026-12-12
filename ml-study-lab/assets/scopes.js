const scopeTabs=[['conv','Convolution microscope','layers'],['attention','Attention microscope','network'],['rl','Reward grid','pulse']];
const convPatterns={
  wall:[[0,0,0,6,6],[0,0,0,6,6],[0,0,0,6,6],[0,0,0,6,6],[0,0,0,6,6]],
  dot:[[0,0,0,0,0],[0,0,1,0,0],[0,1,8,1,0],[0,0,1,0,0],[0,0,0,0,0]],
  checker:[[0,5,0,5,0],[5,0,5,0,5],[0,5,0,5,0],[5,0,5,0,5],[0,5,0,5,0]],
};
const convFilters={
  vertical:[[-1,0,1],[-2,0,2],[-1,0,1]],
  horizontal:[[-1,-2,-1],[0,0,0],[1,2,1]],
  blur:[[1/9,1/9,1/9],[1/9,1/9,1/9],[1/9,1/9,1/9]],
};
const conv={sample:'wall',filter:'vertical',stride:1,cursor:0,timer:null};
function convTrace(pattern,filter,stride,cursor) {
  const size=Math.floor((5-3)/stride)+1,row=Math.floor(cursor/size)*stride,col=(cursor%size)*stride;
  const product=filter.flatMap((line,i)=>line.map((weight,j)=>({value:pattern[row+i][col+j],weight,product:weight*pattern[row+i][col+j]})));
  return {size,row,col,product,sum:product.reduce((total,item)=>total+item.product,0)};
}
function scopeNav(active) {
  return '<div class="row wrap scope-nav">'+scopeTabs.map(([id,name,symbol])=>button(name,'scope',id,id===active?'primary':'',symbol)).join('')+'</div>';
}
function scopeHtml() {
  const id=route.scope||'conv';
  return '<div class="academy-stack">'
    +'<section class="academy-banner compact"><div><span class="eyebrow">Hands-on models</span><h1>Model microscopes</h1><p>Inspect the numbers that produce a feature, an attention output, or a decision about a future reward.</p></div><span class="academy-emblem">'+icon('flask')+'</span></section>'
    +scopeNav(id)+(id==='attention'?attentionScopeHtml():id==='rl'?gridScopeHtml():convScopeHtml())+'</div>';
}
function convScopeHtml() {
  return '<section class="panel card-pad scope-panel"><div class="row-between wrap"><div><h2>Convolution microscope</h2><p class="sub">Slide a 3×3 filter across a 5×5 input with no padding.</p></div>'+button('Play scan','conv-play','','primary','play')+'</div>'
    +'<div class="scope-controls">'
    +networkSelect('conv-sample','Input',[['wall','Vertical boundary'],['dot','Bright spot'],['checker','Checkerboard']],conv.sample)
    +networkSelect('conv-filter','Kernel',[['vertical','Vertical edge'],['horizontal','Horizontal edge'],['blur','Box blur']],conv.filter)
    +networkSelect('conv-stride','Stride',[[1,'1 pixel'],[2,'2 pixels']],conv.stride)
    +'</div><div class="scope-conv-grids" id="conv-grids"></div><div class="row wrap scope-controlbar">'
    +iconButton('Previous window','conv-move','-1','left')+'<input type="range" id="conv-scrub" min="0" max="8" value="0" aria-label="Convolution window">'
    +iconButton('Next window','conv-move','1','right')+'</div><div class="scope-math" id="conv-detail" aria-live="polite"></div>'
    +'<p class="scope-footnote">Switch from vertical to horizontal edge detection on the boundary image. Then use the same input and stride with the blur kernel. Which response is large, and where?</p>'
    +button('Study convolution and feature maps','path','17','tonal','book')+'</section>';
}
function scopeGrid(heading,size,values) {
  return '<div class="scope-grid-block"><h3>'+heading+'</h3><div class="scope-grid" style="--cells:'+size+'">'
    +values.map(([value,style])=>'<span class="scope-cell '+style+'">'+value+'</span>').join('')+'</div></div>';
}
function refreshConv() {
  const input=convPatterns[conv.sample],filter=convFilters[conv.filter],t=convTrace(input,filter,conv.stride,conv.cursor);
  const inGrid=input.flatMap((line,i)=>line.map((value,j)=>[value,'pixel shade-'+value+(i>=t.row&&i<t.row+3&&j>=t.col&&j<t.col+3?' in-window':'')]));
  const kernels=filter.flat().map(value=>[conv.filter==='blur'?'1/9':value,value<0?'negative':value>0?'positive':'']);
  const out=Array.from({length:t.size*t.size},(_,i)=>{
    const value=i<=conv.cursor?nFmt(convTrace(input,filter,conv.stride,i).sum,conv.filter==='blur'?2:0):'·';
    return [value,(i===conv.cursor?'current ':'')+(i<=conv.cursor?'computed':'')];
  });
  document.getElementById('conv-grids').innerHTML=scopeGrid('Input image',5,inGrid)+scopeGrid('Kernel',3,kernels)+scopeGrid('Feature map',t.size,out);
  const math=t.product.map(({value,weight})=>value+'×'+(weight<0?'('+weight+')':conv.filter==='blur'?'(1/9)':weight)).join(' + ');
  document.getElementById('conv-detail').innerHTML='<strong>Window '+(conv.cursor+1)+' of '+t.size*t.size+' · score '+nFmt(t.sum,conv.filter==='blur'?3:0)+'</strong><p>Elementwise products summed: '+escapeHtml(math)+'.</p>';
  const inputElement=document.getElementById('conv-scrub');
  inputElement.max=t.size*t.size-1;inputElement.value=conv.cursor;
  inputElement.setAttribute('aria-valuetext','Window '+(conv.cursor+1)+' of '+t.size*t.size);
}
function stopConv() {
  if(conv.timer!==null)clearInterval(conv.timer);
  conv.timer=null;
  const b=document.querySelector('[data-action="conv-play"]');
  if(b)b.innerHTML=icon('play')+'Play scan';
}
function moveConv(i) {
  const size=Math.floor(2/conv.stride)+1;
  conv.cursor=Math.max(0,Math.min(size*size-1,i));
  refreshConv();
}
function playConv() {
  if(conv.timer!==null){stopConv();return;}
  const last=(Math.floor(2/conv.stride)+1)**2-1;
  if(conv.cursor===last)moveConv(0);
  document.querySelector('[data-action="conv-play"]').innerHTML=icon('pause')+'Pause scan';
  conv.timer=setInterval(()=>{
    if(conv.cursor===last){stopConv();return;}
    moveConv(conv.cursor+1);
  },880);
}
const attentionWords=['Fast','flow','slows','near','wall'];
const attentionProjections={
  motion:{label:'Motion head',q:[[1.6,.3],[1.1,.5],[1.9,.2],[.3,1],[.2,1.4]],k:[[1.7,.2],[1.3,.5],[1.8,.1],[.2,1.1],[.1,1.7]],v:[.9,.65,-.8,.06,.12]},
  location:{label:'Location head',q:[[.4,.3],[.6,.4],[.5,.2],[1.1,.4],[1.5,.35]],k:[[.2,.4],[.5,.9],[.4,.6],[1.2,.5],[1.7,.3]],v:[.1,.15,.35,.7,.95]},
};
const attn={head:'motion',query:2,causal:false,temperature:1,stage:0,timer:null};
function attentionTraceToken(head,query,causal,temperature) {
  const toy=attentionProjections[head],q=toy.q[query];
  const raw=toy.k.map(k=>q[0]*k[0]+q[1]*k[1]);
  const scores=raw.map((value,i)=>causal&&i>query?-Infinity:value/Math.SQRT2/temperature);
  const weights=sampleSoftmax(scores);
  return {q,keys:toy.k,raw,scores,weights,v:toy.v,contributions:weights.map((w,i)=>w*toy.v[i]),value:weights.reduce((sum,w,i)=>sum+w*toy.v[i],0)};
}
function attentionScopeHtml() {
  return '<section class="panel card-pad scope-panel"><div class="row-between wrap"><div><h2>Attention microscope</h2><p class="sub">One query reads five tokens. This toy model supplies two sets of query, key, and value projections so you can inspect every number.</p></div>'
    +button('Play explanation','attn-play','','primary','play')+'</div>'
    +'<div class="scope-controls">'
    +networkSelect('attn-head','Projection set',[['motion','Motion head'],['location','Location head']],attn.head)
    +'<label class="academy-field" for="attn-temp"><span>Softmax temperature <output id="attn-temp-text">'+attn.temperature.toFixed(2)+'</output></span><input id="attn-temp" type="range" min="0.25" max="2.5" step="0.05" value="'+attn.temperature+'"></label>'
    +'<label class="toggle-check"><input type="checkbox" id="attn-causal"'+(attn.causal?' checked':'')+'> Mask future tokens</label></div>'
    +'<h3>Choose a query token</h3><div class="row wrap attn-tokens" id="attn-tokens"></div><div class="row wrap attn-controls" id="attn-stages"></div>'
    +'<div class="attn-board" id="attn-board"></div><div class="scope-math" id="attn-detail" aria-live="polite"></div>'
    +'<p class="scope-footnote">Choose “slows” and turn on the future mask. The weights for “near” and “wall” become zero, and softmax redistributes their mass across the remaining keys.</p>'
    +button('Study query, key, and value','path','18','tonal','book')+'</section>';
}
function refreshAttention() {
  const t=attentionTraceToken(attn.head,attn.query,attn.causal,attn.temperature);
  document.getElementById('attn-tokens').innerHTML=attentionWords.map((word,i)=>'<button class="btn '+(i===attn.query?'primary':'')+'" data-action="attn-query" data-value="'+i+'" aria-pressed="'+(i===attn.query)+'">'+word+'</button>').join('');
  document.getElementById('attn-stages').innerHTML=['1. Compare queries and keys','2. Normalize the scores','3. Mix the values'].map((step,i)=>'<button class="btn sm '+(i===attn.stage?'tonal':'')+'" data-action="attn-stage" data-value="'+i+'" aria-pressed="'+(i===attn.stage)+'">'+step+'</button>').join('');
  document.getElementById('attn-temp-text').textContent=attn.temperature.toFixed(2);
  document.getElementById('attn-board').innerHTML=attentionWords.map((word,i)=>{
    const masked=t.scores[i]===-Infinity;
    const lines=[
      ['Key ['+t.keys[i].map(x=>x.toFixed(1)).join(', ')+']','q·k = '+t.raw[i].toFixed(2)],
      [masked?'Future token · masked':'Scaled score '+t.scores[i].toFixed(2),(t.weights[i]*100).toFixed(1)+'% attention'],
      ['Value '+t.v[i].toFixed(2)+' × '+t.weights[i].toFixed(3),'Contribution '+t.contributions[i].toFixed(3)]
    ][attn.stage];
    return '<div class="attn-key '+(i===attn.query?'query ':'')+(masked&&attn.stage>0?'masked':'')+'"><strong>'+word+'</strong><small>'+lines[0]+'</small><span>'+lines[1]+'</span>'
      +'<i style="--weight:'+100*t.weights[i]+'%" '+(attn.stage===0?'hidden':'')+'></i></div>';
  }).join('');
  const explain=[
    ['Query ['+t.q.join(', ')+']','Multiply matching query and key coordinates and add. At this stage we show raw dot products before scaling.'],
    ['The weights sum to '+t.weights.reduce((sum,w)=>sum+w,0).toFixed(2),'The score divides q·k by √2 and by temperature. Softmax exponentiates the visible scores and normalizes them. A masked score becomes −∞, giving it weight zero.'],
    ['Context output = '+t.value.toFixed(3),'Multiply each value by its attention weight and sum the contributions. A negative value can lower the result even when its attention weight is positive.']
  ][attn.stage];
  document.getElementById('attn-detail').innerHTML='<strong>'+escapeHtml(explain[0])+'</strong><p>'+escapeHtml(explain[1])+'</p>';
}
function stopAttention() {
  if(attn.timer!==null)clearInterval(attn.timer);
  attn.timer=null;
  const b=document.querySelector('[data-action="attn-play"]');
  if(b)b.innerHTML=icon('play')+'Play explanation';
}
function playAttention() {
  if(attn.timer!==null){stopAttention();return;}
  if(attn.stage===2)attn.stage=0;
  refreshAttention();
  document.querySelector('[data-action="attn-play"]').innerHTML=icon('pause')+'Pause';
  attn.timer=setInterval(()=>{
    if(attn.stage===2){stopAttention();return;}
    attn.stage++;refreshAttention();
  },2600);
}
const gridSpec={rows:4,cols:5,start:15,goal:4,exit:19,walls:[6,7,13]};
const gridActions=[[-1,0,'↑'],[0,1,'→'],[1,0,'↓'],[0,-1,'←']];
const rewardGrid={gamma:.92,cost:-.08,values:Array(20).fill(0),iterations:0,position:15,path:[],timer:null,message:''};
function gridTerminal(i){return i===gridSpec.goal||i===gridSpec.exit;}
function eligibleGridActions(i) {
  const r=Math.floor(i/gridSpec.cols),c=i%gridSpec.cols;
  return gridActions.flatMap(([dr,dc,arrow])=>{
    const row=r+dr,col=c+dc,j=row*gridSpec.cols+col;
    return row>=0&&row<gridSpec.rows&&col>=0&&col<gridSpec.cols&&!gridSpec.walls.includes(j)?[{j,arrow}]:[];
  });
}
function gridReward(j,stepCost) {return j===gridSpec.goal ? 1 : (j===gridSpec.exit ? .34 : stepCost);}
function gridChoice(i,values,gamma,cost) {
  return eligibleGridActions(i).map(action=>({...action,score:gridReward(action.j,cost)+(gridTerminal(action.j)?0:gamma*values[action.j])}))
    .sort((a,b)=>b.score-a.score)[0];
}
function gridBackup(values,gamma,cost) {
  return values.map((_,i)=>gridTerminal(i)||gridSpec.walls.includes(i)?0:gridChoice(i,values,gamma,cost).score);
}
function gridScopeHtml() {
  return '<section class="panel card-pad scope-panel"><div class="row-between wrap"><div><h2>Reward grid</h2><p class="sub">An agent starts in the bottom-left cell. The near exit pays 0.34. The distant goal pays 1.00. Each regular move has a cost.</p></div></div>'
    +'<div class="scope-controls"><label class="academy-field" for="grid-gamma"><span>Future reward γ <output id="grid-gamma-value"></output></span><input type="range" id="grid-gamma" min="0" max="1" step="0.01" value="'+rewardGrid.gamma+'"></label>'
    +'<label class="academy-field" for="grid-cost"><span>Reward per regular move <output id="grid-cost-value"></output></span><input type="range" id="grid-cost" min="-0.2" max="0" step="0.01" value="'+rewardGrid.cost+'"></label></div>'
    +'<div class="reward-workspace"><div class="reward-grid" id="reward-grid" aria-label="Grid cell values and greedy actions"></div>'
    +'<div class="stack reward-actions"><div id="grid-report" class="scope-math" aria-live="polite"></div><div class="row wrap">'
    +button('One Bellman sweep','grid-one','','tonal','right')+button('Animate sweeps','grid-run','','primary','play')+button('Follow greedy agent','grid-agent','','','target')
    +button('Reset values','grid-reset','','ghost')+'</div></div></div>'
    +'<p class="scope-footnote">Start at zero and play several sweeps. Watch possible rewards propagate away from the endings. Raise the move cost or reduce γ to see when the closer exit becomes preferable.</p>'
    +button('Study value functions','path','30','tonal','book')+'</section>';
}
function refreshGrid() {
  const g=rewardGrid;
  document.getElementById('grid-gamma-value').textContent=g.gamma.toFixed(2);
  document.getElementById('grid-cost-value').textContent=g.cost.toFixed(2);
  document.getElementById('reward-grid').innerHTML=g.values.map((v,i)=>{
    const wall=gridSpec.walls.includes(i),terminal=gridTerminal(i),choice=wall||terminal?null:gridChoice(i,g.values,g.gamma,g.cost);
    const state=wall?'Wall':i===gridSpec.goal?'Goal +1':i===gridSpec.exit?'Exit +0.34':i===gridSpec.start?'Start':'';
    return '<div class="reward-cell '+(wall?'wall':terminal?'terminal':v>=0?'gain':'loss')+(g.position===i?' agent':'')+(g.path.includes(i)?' visited':'')+'">'
      +'<strong>'+(wall?'■':terminal?'★':choice.arrow)+'</strong><small>'+(state||nFmt(v,2))+'</small></div>';
  }).join('');
  const value=g.values[gridSpec.start];
  const choice=gridChoice(gridSpec.start,g.values,g.gamma,g.cost);
  document.getElementById('grid-report').innerHTML='<strong>Sweep '+g.iterations+' · Start value '+nFmt(value,2)+'</strong><p>'
   +escapeHtml(g.message||'Greedy move from start: '+choice.arrow+'. A sweep uses previous values for every cell, then updates them together.')+'</p>';
}
function stopGrid() {
  if(rewardGrid.timer!==null)clearInterval(rewardGrid.timer);
  rewardGrid.timer=null;
  for(const [action,label] of [['grid-run','Animate sweeps'],['grid-agent','Follow greedy agent']]) {
    const b=document.querySelector('[data-action="'+action+'"]');
    if(b)b.innerHTML=icon(action==='grid-run'?'play':'target')+label;
  }
}
function resetRewardGrid() {
  stopGrid();
  Object.assign(rewardGrid,{values:Array(20).fill(0),iterations:0,position:gridSpec.start,path:[],message:''});
  refreshGrid();
}
function stepRewardGrid() {
  const g=rewardGrid;
  g.values=gridBackup(g.values,g.gamma,g.cost);
  g.iterations++;
  g.message='';g.position=gridSpec.start;g.path=[];
  refreshGrid();
}
function runRewardGrid(agent=false) {
  const active=rewardGrid.timer!==null;
  stopGrid();
  if(active)return;
  const g=rewardGrid;
  if(agent){g.position=gridSpec.start;g.path=[gridSpec.start];g.message='Following the current greedy policy.';refreshGrid();}
  let steps=0;
  document.querySelector('[data-action="'+(agent?'grid-agent':'grid-run')+'"]').innerHTML=icon('pause')+'Pause';
  g.timer=setInterval(()=>{
    steps++;
    if(!agent)stepRewardGrid();
    else {
      const from=g.position,action=gridChoice(from,g.values,g.gamma,g.cost);
      g.position=action.j;
      const loop=g.path.includes(g.position);
      g.path.push(g.position);
      g.message=gridTerminal(g.position)?'Reached '+(g.position===gridSpec.goal?'the distant goal.':'the near exit.'):loop?'This policy revisited a cell. Try more sweeps or change γ.':'The agent moved '+action.arrow+' using its current value estimates.';
      refreshGrid();
      if(gridTerminal(g.position)||loop){stopGrid();return;}
    }
    if(steps>=(agent?22:16))stopGrid();
  },agent?620:475);
}
function mountScope() {
  const id=route.scope||'conv';
  if(id==='conv'){refreshConv();cleanup.push(stopConv);}
  else if(id==='attention'){refreshAttention();cleanup.push(stopAttention);}
  else{refreshGrid();cleanup.push(stopGrid);}
}
