const networkInputs=[[0,0],[0,1],[1,0],[1,1]];
const networkTargets={and:[0,0,0,1],or:[0,1,1,1],xor:[0,1,1,0]};
function networkSigmoid(z) {
  if(z>=0)return 1/(1+Math.exp(-z));
  const e=Math.exp(z);
  return e/(1+e);
}
function createNetwork(width,seed) {
  let random=seed>>>0;
  const weight=()=>{
    random=(Math.imul(1664525,random)+1013904223)>>>0;
    return (2*random/4294967296-1)*1.6;
  };
  return {
    hidden:Array.from({length:width},()=>({w:[weight(),weight()],b:weight()*.4})),
    output:{w:Array.from({length:width||2},()=>weight()),b:weight()*.35},
  };
}
function networkActivation(z,kind) {
  if(kind==='relu')return [Math.max(0,z),Number(z>0)];
  if(kind==='linear')return [z,1];
  const value=Math.tanh(z);
  return [value,1-value*value];
}
function networkForward(model,x,activation) {
  const hidden=model.hidden.map(({w,b})=>{
    const z=w[0]*x[0]+w[1]*x[1]+b;
    const [a,jac]=networkActivation(z,activation);
    return {z,a,jac};
  });
  const features=hidden.length?hidden.map(h=>h.a):x;
  const z=features.reduce((sum,a,i)=>sum+model.output.w[i]*a,model.output.b);
  return {hidden,features,z,p:networkSigmoid(z)};
}
function networkTrace(model,x,target,activation) {
  const forward=networkForward(model,x,activation);
  const delta=forward.p-target;
  const loss=Math.max(forward.z,0)-target*forward.z+Math.log1p(Math.exp(-Math.abs(forward.z)));
  const hiddenDelta=forward.hidden.map(({jac},i)=>model.output.w[i]*delta*jac);
  return {...forward,delta,loss,hiddenDelta,gradient:{
    hidden:hiddenDelta.map(g=>({w:x.map(a=>g*a),b:g})),
    output:{w:forward.features.map(a=>a*delta),b:delta}
  }};
}
function averageNetworkGradient(model,task,activation) {
  const traces=networkInputs.map((x,i)=>networkTrace(model,x,networkTargets[task][i],activation));
  const average=fn=>traces.reduce((sum,trace)=>sum+fn(trace),0)/traces.length;
  return {
    hidden:model.hidden.map((item,i)=>({w:item.w.map((_,j)=>average(t=>t.gradient.hidden[i].w[j])),b:average(t=>t.gradient.hidden[i].b)})),
    output:{w:model.output.w.map((_,j)=>average(t=>t.gradient.output.w[j])),b:average(t=>t.gradient.output.b)},
    loss:average(t=>t.loss),accuracy:traces.filter((t,i)=>Number(t.p>=.5)===networkTargets[task][i]).length/traces.length,traces,
  };
}
function networkUpdate(model,gradient,rate) {
  function updateWeights(layer,change) {
    layer.w.forEach((w,i)=>{layer.w[i]=w-rate*change.w[i];});
    layer.b-=rate*change.b;
  }
  model.hidden.forEach((layer,i)=>updateWeights(layer,gradient.hidden[i]));
  updateWeights(model.output,gradient.output);
}
const networkStages=['Input','Hidden layer','Prediction','Loss','Output gradient','Hidden gradients','Update'];
const net={task:'xor',width:2,activation:'tanh',lr:.8,seed:4,model:null,row:1,stage:0,epochs:0,
  history:[],edge:'out-0',traceTimer:null,trainTimer:null,frame:null,lastStart:0,inspect:'output',variant:null};
function resetNetwork() {
  net.model=createNetwork(net.width,net.seed);
  net.epochs=0;net.stage=0;net.inspect='output';net.edge='out-0';
  net.history=[{epoch:0,loss:averageNetworkGradient(net.model,net.task,net.activation).loss}];
}
function prepareNetwork(variant) {
  if(variant!==net.variant) {
    net.variant=variant;
    net.task=variant==='single'?'and':'xor';
    net.width=variant==='single'?0:2;
    net.activation='tanh';
    resetNetwork();
  }
  if(!net.model)resetNetwork();
}
const nFmt=(x,d=3)=>Math.abs(x)<0.5*10**(-d)?Number(0).toFixed(d):x.toFixed(d);
function networkSelect(id,label,options,value) {
  return '<label class="academy-field"><span>'+escapeHtml(label)+'</span><select id="'+id+'">'+optionsHtml(options,value)+'</select></label>';
}
function networkEdgeChoices() {
  const hidden=net.model.hidden.flatMap((_,i)=>[['h'+i+'-0','Input 1 → Hidden '+(i+1)],['h'+i+'-1','Input 2 → Hidden '+(i+1)],['h'+i+'-b','Hidden '+(i+1)+' bias']]);
  return [...hidden,...net.model.output.w.map((_,i)=>['out-'+i,(net.width?'Hidden ':'Input ')+(i+1)+' → Output']),['out-b','Output bias']];
}
function networkHtml() {
  prepareNetwork(route.variant);
  const title=net.width?'Neural Network Studio':'Single Neuron Studio';
  return '<div class="academy-stack">'
   +'<section class="academy-banner compact"><div><span class="eyebrow">Hands-on model</span><h1>'+title+'</h1><p>Pick a data point, trace how the model uses it, then train on all four rows. Every weight, gradient, and plotted prediction comes from the model running here.</p></div><span class="academy-emblem">'+icon('network')+'</span></section>'
   +'<section class="panel card-pad"><div class="network-controls">'
   +networkSelect('net-task','Task',[['and','AND · both inputs on'],['or','OR · at least one on'],['xor','XOR · exactly one on']],net.task)
   +networkSelect('net-width','Architecture',[[0,'Single output neuron'],[2,'2 hidden neurons'],[4,'4 hidden neurons']],net.width)
   +networkSelect('net-activation','Hidden activation',[['tanh','Tanh'],['relu','ReLU'],['linear','Linear']],net.activation)
   +networkSelect('net-seed','Starting weights',[[4,'Seed 4'],[8,'Seed 8'],[19,'Seed 19']],net.seed)
   +'<label class="academy-field net-rate" for="net-rate"><span>Learning rate <output id="net-rate-value">'+net.lr.toFixed(2)+'</output></span><input type="range" id="net-rate" min="0.05" max="2" step="0.05" value="'+net.lr+'"></label></div></section>'
   +'<div class="network-workspace"><section class="panel net-diagram"><div class="card-pad"><div class="row-between wrap"><div><h2>Trace one pass</h2><p class="sub">Choose a row and step through the actual calculation.</p></div>'+button('Play trace','net-play','','primary','play')+'</div>'
   +'<div class="row wrap net-row-picker" id="net-rows"></div></div>'
   +'<div class="net-graph" id="net-graph"><canvas id="net-canvas" aria-hidden="true"></canvas><div id="net-nodes"></div></div>'
   +'<div class="card-pad net-transport"><div class="net-stages" id="net-stages"></div><div class="row-between wrap">'+iconButton('Previous stage','net-stage-delta','-1','left')+'<input type="range" id="net-scrub" min="0" max="6" value="0" aria-label="Network trace stage">'+iconButton('Next stage','net-stage-delta','1','right')+'</div>'
   +'<div id="net-explain" class="net-explain" aria-live="polite"></div></div></section>'
   +'<aside class="stack"><section class="panel card-pad"><h2>Inspect a weight</h2><p class="sub">Click a connection or select it below. Edit its value to change the model yourself.</p>'
   +networkSelect('net-edge','Connection',networkEdgeChoices(),net.edge)+'<label class="academy-field" for="net-weight"><span>Current weight or bias</span><input class="text-input" id="net-weight" type="number" step="0.05" min="-20" max="20"></label>'
   +'<div id="net-edge-reading"></div></section><section class="panel card-pad"><h2>Train the model</h2><p class="sub">Each epoch uses all four rows and updates the weights once.</p><div id="net-training" class="row wrap net-training"></div>'
   +'<div class="row wrap">'+button('Train 1 epoch','net-train','1','tonal','right')+button('Train 100','net-train','100')+button('Run 500','net-run','','primary','play')+button('Reset model','net-reset','','ghost')+'</div></section></aside></div>'
   +'<div class="network-charts"><section class="panel card-pad"><h2>Decision map</h2><p class="sub">Horizontal axis: input 1. Vertical axis: input 2. Color shows the predicted probability of class 1.</p><canvas class="plot academy-plot" id="net-boundary" role="img" aria-label="Predicted probability across the two inputs"></canvas>'
   +'<div class="net-key"><span>0</span><i></i><span>1</span><span>● Training point</span><span>◎ Selected point</span></div></section>'
   +'<section class="panel card-pad"><h2>Loss over training</h2><p class="sub">Mean binary cross-entropy on the four training rows. Lower means the targets received more probability.</p><canvas class="plot academy-plot" id="net-loss" role="img" aria-label="Training loss history"></canvas></section></div>'
   +'<section class="panel card-pad"><h2>Experiments to try</h2><div class="academy-experiments"><div><strong>One neuron</strong><p>Try AND, then XOR with the same architecture. Compare the straight decision boundary and training accuracy.</p></div><div><strong>Hidden layers</strong><p>Train XOR with tanh, then switch to linear hidden activations. Look at the loss and whether the boundary can bend.</p></div><div><strong>Follow a gradient</strong><p>Before training, select a row and an edge. The proposed update shows where that weight moves when all four gradients are averaged.</p></div></div></section></div>';
}
function networkSnapshot() {
  const fit=averageNetworkGradient(net.model,net.task,net.activation);
  const target=networkTargets[net.task][net.row];
  return {fit,trace:fit.traces[net.row],target,x:networkInputs[net.row]};
}
function networkNodePositions() {
  const hidden=net.model.hidden.map((_,i)=>({name:'Hidden '+(i+1),id:'h'+i,x:.48,y:(i+1)/(net.width+1)}));
  return [
    {name:'Input 1',id:'x0',x:.16,y:.31},{name:'Input 2',id:'x1',x:.16,y:.69},
    ...hidden,{name:'Output',id:'output',x:.82,y:.5},
  ];
}
function networkEdges(nodes) {
  const ids=Object.fromEntries(nodes.map(node=>[node.id,node]));
  const hidden=net.model.hidden.flatMap((layer,i)=>layer.w.map((w,j)=>({from:ids['x'+j],to:ids['h'+i],key:'h'+i+'-'+j,w,kind:'hidden'})));
  const output=net.model.output.w.map((w,i)=>({from:ids[(net.width?'h':'x')+i],to:ids.output,key:'out-'+i,w,kind:'output'}));
  return [...hidden,...output];
}
function drawNetworkGraph(now=performance.now()) {
  const c=document.getElementById('net-canvas');
  if(!c)return;
  const w=c.clientWidth,h=c.clientHeight,ctx=canvasSize(c,w,h);
  c.style.width='';c.style.height='';
  const palette=plotPalette();
  const nodes=networkNodePositions();
  const direction=net.stage>=4&&net.stage<=5?-1:1;
  const elapsed=Math.max(0,now-net.lastStart);
  const edges=networkEdges(nodes);
  for(const {from,to,key,w:weight,kind} of edges) {
    const x=from.x*w,y=from.y*h,xx=to.x*w,yy=to.y*h;
    const active=(net.stage===1||net.stage===5)?kind==='hidden':(net.stage===2||net.stage===4)&&kind==='output';
    const selected=net.edge===key;
    ctx.strokeStyle=weight<0?palette.rust:palette.teal;
    ctx.globalAlpha=(selected||active)?0.95:0.24;
    ctx.lineWidth=selected?4.2:Math.min(3.7,1.1+Math.abs(weight)*.33);
    ctx.setLineDash(weight<0?[7,4]:[]);
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke();
    if(active&&elapsed<1550) {
      let f=Math.min(1,elapsed/1250);
      if(direction<0)f=1-f;
      ctx.globalAlpha=1;ctx.fillStyle=weight<0?palette.rust:palette.teal;
      ctx.beginPath();ctx.arc(x+(xx-x)*f,y+(yy-y)*f,5,0,2*Math.PI);ctx.fill();
    }
  }
  if(!reducedMotion.matches&&elapsed<1550)net.frame=requestAnimationFrame(drawNetworkGraph);
}
function nearestEdge(event) {
  const canvas=event.currentTarget;
  const rect=canvas.getBoundingClientRect(), w=rect.width,h=rect.height;
  const x=event.clientX-rect.left,y=event.clientY-rect.top;
  const edges=networkEdges(networkNodePositions()).map(edge=>{
    const x1=edge.from.x*w,y1=edge.from.y*h,dx=edge.to.x*w-x1,dy=edge.to.y*h-y1;
    const t=Math.max(.10,Math.min(.90,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));
    return {key:edge.key,distance:Math.hypot(x-x1-dx*t,y-y1-dy*t)};
  }).sort((a,b)=>a.distance-b.distance);
  if(edges[0].distance<20){
    net.edge=edges[0].key;
    document.getElementById('net-edge').value=net.edge;
    updateNetwork();
  }
}
function inspectEdge(model,key) {
  const [layer,index]=key.split('-');
  const weights=layer==='out'?model.output:model.hidden[Number(layer.slice(1))];
  return index==='b'?weights.b:weights.w[Number(index)];
}
function setNetworkWeight(value) {
  if(!Number.isFinite(value))return;
  stopNetworkAnimations();
  const [layer,index]=net.edge.split('-');
  const target=layer==='out'?net.model.output:net.model.hidden[Number(layer.slice(1))];
  if(index==='b')target.b=Math.max(-20,Math.min(20,value));
  else target.w[Number(index)]=Math.max(-20,Math.min(20,value));
  net.history=[{epoch:net.epochs,loss:networkSnapshot().fit.loss}];
  document.getElementById('net-weight').value=nFmt(inspectEdge(net.model,net.edge),4);
  updateNetwork();
}
function networkExplain(snapshot) {
  const {trace,target,x,fit}=snapshot;
  const hidden=trace.hidden.map((v,i)=>'h'+(i+1)+' = '+nFmt(v.a)).join(' · ');
  return [
    ['Start with labeled data','Use x = ['+x.join(', ')+'] with target y = '+target+'. The target is reserved for loss and gradients. It is never fed into the forward calculation.'],
    ['Multiply, add, activate',net.width?'Each hidden unit uses its own weights and bias, then '+net.activation+' converts its score to an activation. '+hidden+'.':'This architecture has no hidden layer. Its output neuron receives the two inputs directly.'],
    ['Make a prediction','Output logit z = '+nFmt(trace.z)+'. Sigmoid gives p = '+nFmt(trace.p)+'. At threshold 0.5, this predicts class '+Number(trace.p>=.5)+'.'],
    ['Measure prediction error','The target is '+target+', and this row’s binary cross-entropy is '+nFmt(trace.loss)+'. A worse probability for the true class produces a larger loss.'],
    ['Send the error backward','The sigmoid and cross-entropy derivatives combine to give δ_out = p − y = '+nFmt(trace.delta)+'. Each output weight’s gradient is this error times its incoming activation.'],
    ['Apply each local derivative',net.width?'Each hidden error is the output error × its output weight × its local activation derivative. Hidden errors: '+trace.hiddenDelta.map(v=>nFmt(v)).join(', ')+'. A zero local derivative blocks this path.':'There are no hidden paths here. The two incoming activations multiply δ_out to give the two weight gradients.'],
    ['Average gradients and update','The mean loss over four rows is '+nFmt(fit.loss)+'. Training subtracts learning rate × mean gradient from each weight. The inspector previews that update. Use “Train 1 epoch” to apply it.'],
  ][net.stage];
}
function updateNetworkGraph(snapshot) {
  const {trace,x}=snapshot;
  const target=document.getElementById('net-nodes');
  const activeIds=net.stage===0||(!net.width&&net.stage===5)?['x0','x1']:net.stage===1||net.stage===5?net.model.hidden.map((_,i)=>'h'+i):['output'];
  target.innerHTML=networkNodePositions().map(node=>{
    const value=node.id==='output'?'p '+nFmt(trace.p,2):node.id.startsWith('x')?x[Number(node.id.slice(1))]:nFmt(trace.hidden[Number(node.id.slice(1))].a,2);
    return '<button type="button" data-action="net-node" data-value="'+node.id+'" class="net-node '+(activeIds.includes(node.id)?'firing':'')+(node.id===net.inspect?' inspected':'')+'" style="--nx:'+node.x*100+'%;--ny:'+node.y*100+'%"><small>'+node.name+'</small><strong>'+value+'</strong></button>';
  }).join('');
  if(net.frame!==null)cancelAnimationFrame(net.frame);
  drawNetworkGraph();
}
function updateNetInspector(snapshot) {
  const {trace,fit}=snapshot;
  const curr=inspectEdge(net.model,net.edge), row=inspectEdge(trace.gradient,net.edge), batch=inspectEdge(fit,net.edge);
  const input=document.getElementById('net-weight');
  if(input!==document.activeElement)input.value=nFmt(curr,4);
  const xlabel=net.inspect==='output'?'Output z='+nFmt(trace.z)+' · δ='+nFmt(trace.delta):
    net.inspect.startsWith('h')?('Hidden z='+nFmt(trace.hidden[Number(net.inspect.slice(1))].z)+' · activation derivative='+nFmt(trace.hidden[Number(net.inspect.slice(1))].jac)):
    ('Input value = '+snapshot.x[Number(net.inspect.slice(1))]);
  document.getElementById('net-edge-reading').innerHTML='<div class="net-inspect-read"><strong>'+escapeHtml(xlabel)+'</strong><dl>'
    +[['Example gradient',row],['Batch mean gradient',batch],['After one epoch',curr-net.lr*batch]].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+nFmt(value)+'</dd></div>').join('')+'</dl></div>';
}
function drawNetworkCharts(snapshot) {
  const palette=plotPalette();
  const boundary=document.getElementById('net-boundary');
  const history=document.getElementById('net-loss');
  const fixed=(ctx,color,points,width=1)=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  };
  if(boundary.clientWidth<100||history.clientWidth<100)return;
  const bw=boundary.clientWidth,bh=boundary.clientHeight,bctx=canvasSize(boundary,bw,bh);
  boundary.style.width='';boundary.style.height='';
  const side=Math.min(bw-54,bh-35),left=(bw-side)/2,top=8,cells=31;
  for(let col=0;col<cells;col++)for(let row=0;row<cells;row++){
    const p=networkForward(net.model,[(col+.5)*1.32/cells-.16,(cells-row-.5)*1.32/cells-.16],net.activation).p;
    bctx.fillStyle='rgb('+Math.round(239-151*p)+','+Math.round(160+58*p)+','+Math.round(135+53*p)+')';
    bctx.fillRect(left+col*side/cells,top+row*side/cells,side/cells+.3,side/cells+.3);
  }
  networkInputs.forEach(([x,y],i)=>{
    const px=left+(x+.16)*side/1.32,py=top+(1.16-y)*side/1.32,positive=networkTargets[net.task][i];
    bctx.beginPath();bctx.fillStyle=positive?'#125749':'#943e2e';bctx.strokeStyle='#fff';bctx.lineWidth=3;
    bctx.arc(px,py,i===net.row?8:6,0,2*Math.PI);bctx.fill();bctx.stroke();
    if(i===net.row){bctx.beginPath();bctx.strokeStyle='#183b32';bctx.lineWidth=1.5;bctx.arc(px,py,11,0,2*Math.PI);bctx.stroke();}
  });
  bctx.fillStyle=palette.ink;bctx.font='11px system-ui';
  bctx.fillText('input 1',left+side/2-16,top+side+16);
  bctx.fillText('1',left+side-5,top+side+12);
  bctx.fillText('0',left,top+side+12);
  bctx.fillText('input 2',7,top+side/2);
  boundary.setAttribute('aria-label','Decision map for '+net.task.toUpperCase()+'. Selected input has predicted probability '+nFmt(snapshot.trace.p)+'.');
  const w=history.clientWidth,h=history.clientHeight,ctx=canvasSize(history,w,h);
  history.style.width='';history.style.height='';
  const x0=40,y0=h-29,x1=w-16,y1=15,first=net.history[0].epoch;
  const size=Math.max(1,net.epochs-first);
  const max=Math.max(.75,...net.history.map(point=>point.loss))*1.10;
  const gx=epoch=>x0+(epoch-first)/size*(x1-x0),gy=loss=>y0-loss/max*(y0-y1);
  ctx.font='11px system-ui';ctx.fillStyle=palette.ink;
  for(let i=0;i<=4;i++){
    const value=i*max/4;
    fixed(ctx,palette.line,[[x0,gy(value)],[x1,gy(value)]]);
    ctx.fillText(value.toFixed(2),7,gy(value)+4);
  }
  fixed(ctx,palette.teal,net.history.map(({epoch,loss})=>[gx(epoch),gy(loss)]),2.6);
  const point=net.history.at(-1);
  ctx.fillStyle=palette.teal;ctx.beginPath();ctx.arc(gx(point.epoch),gy(point.loss),4,0,2*Math.PI);ctx.fill();
  ctx.fillStyle=palette.ink;ctx.fillText(String(first),x0,y0+15);
  if(net.epochs!==first)ctx.fillText(String(net.epochs),x1-27,y0+15);
  ctx.fillText('epoch',(x0+x1)/2-14,y0+15);
  history.setAttribute('aria-label','Training loss after '+net.epochs+' epochs: '+nFmt(snapshot.fit.loss)+'.');
}
function updateNetwork() {
  const snapshot=networkSnapshot();
  document.getElementById('net-rows').innerHTML=networkInputs.map(([a,b],i)=>'<button type="button" data-action="net-row" data-value="'+i+'" aria-pressed="'+(net.row===i)+'" class="btn sm '+(net.row===i?'tonal':'')+'">['+a+', '+b+'] → '+networkTargets[net.task][i]+'</button>').join('');
  document.getElementById('net-stages').innerHTML=networkStages.map((stage,i)=>'<button type="button" data-action="net-stage" data-value="'+i+'" aria-pressed="'+(net.stage===i)+'" class="net-stage '+(i===net.stage?'active':'')+'">'+stage+'</button>').join('');
  document.getElementById('net-scrub').value=net.stage;
  document.getElementById('net-scrub').setAttribute('aria-valuetext',networkStages[net.stage]);
  const [headline,explanation]=networkExplain(snapshot);
  document.getElementById('net-explain').innerHTML='<strong>'+escapeHtml(headline)+'</strong><p>'+escapeHtml(explanation)+'</p>';
  document.getElementById('net-training').innerHTML=label(net.epochs+' epochs')+label('Loss '+nFmt(snapshot.fit.loss))+label(Math.round(snapshot.fit.accuracy*100)+'% correct');
  document.getElementById('net-activation').disabled=net.width===0;
  updateNetworkGraph(snapshot);
  updateNetInspector(snapshot);
  drawNetworkCharts(snapshot);
}
function trainNetwork(count) {
  for(let i=0;i<count;i++) {
    const gradient=averageNetworkGradient(net.model,net.task,net.activation);
    networkUpdate(net.model,gradient,net.lr);
    net.epochs++;
    if(i===count-1||net.epochs%10===0){
      const loss=averageNetworkGradient(net.model,net.task,net.activation).loss;
      net.history.push({epoch:net.epochs,loss});
      if(net.history.length>800)net.history.shift();
    }
  }
}
function setNetworkStage(stage) {
  net.stage=Math.max(0,Math.min(networkStages.length-1,stage));
  net.lastStart=performance.now();
  updateNetwork();
}
function refreshNetworkButtons() {
  const play=document.querySelector('[data-action="net-play"]'),run=document.querySelector('[data-action="net-run"]');
  if(play)play.innerHTML=icon(net.traceTimer===null?'play':'pause')+(net.traceTimer===null?'Play trace':'Pause trace');
  if(run)run.innerHTML=icon(net.trainTimer===null?'play':'pause')+(net.trainTimer===null?'Run 500':'Pause training');
}
function stopNetworkAnimations() {
  if(net.traceTimer!==null)clearInterval(net.traceTimer);
  if(net.trainTimer!==null)clearInterval(net.trainTimer);
  if(net.frame!==null)cancelAnimationFrame(net.frame);
  net.traceTimer=net.trainTimer=net.frame=null;
  refreshNetworkButtons();
}
function playNetworkTrace() {
  const playing=net.traceTimer!==null;
  stopNetworkAnimations();
  if(playing)return;
  if(net.stage>=networkStages.length-1)net.stage=0;
  setNetworkStage(net.stage);
  net.traceTimer=setInterval(()=>{
    if(net.stage===networkStages.length-1){stopNetworkAnimations();return;}
    setNetworkStage(net.stage+1);
  },2450);
  refreshNetworkButtons();
}
function runNetworkTraining() {
  const running=net.trainTimer!==null;
  stopNetworkAnimations();
  if(running)return;
  let remaining=500;
  net.stage=6;
  net.trainTimer=setInterval(()=>{
    const count=Math.min(10,remaining);
    trainNetwork(count);remaining-=count;
    updateNetwork();
    if(remaining<=0)stopNetworkAnimations();
  },125);
  refreshNetworkButtons();
}
function mountNetwork() {
  net.lastStart=performance.now();
  const board=document.getElementById('net-graph');
  const resize=new ResizeObserver(()=>{if(net.frame!==null)cancelAnimationFrame(net.frame);drawNetworkGraph();drawNetworkCharts(networkSnapshot());});
  resize.observe(board);
  resize.observe(document.getElementById('net-boundary'));
  document.getElementById('net-canvas').addEventListener('click',nearestEdge);
  updateNetwork();
  cleanup.push(()=>{resize.disconnect();stopNetworkAnimations();});
}
