const demoSpecs = {
  ...moreDemos,
  bayes:{name:'Bayes base-rate explorer',desc:'Sensitivity stays at 90% and the false-positive rate stays at 10%. Change the prior to see how the same test can mean very different things.',control:'Prior defect rate',min:1,max:80,step:1,value:10,unit:'%'},
  gaussian:{name:'Gaussian covariance explorer',desc:'Both variables have unit variance. Change their correlation and watch the equal-density contours turn and stretch.',control:'Correlation',min:-0.9,max:0.9,step:0.05,value:0.6,unit:''},
  regression:{name:'Fit a line',desc:'For points (0,1), (1,3) and (2,5) and a fixed intercept of 1, change the slope to minimize the residual sum of squares.',control:'Slope',min:-0.5,max:4.5,step:0.1,value:0.5,unit:''},
  descent:{name:'Gradient descent playground',desc:'Start at w=0 on E=(w−3)². Each dot shows one of the first five updates. Observe what happens around a learning rate of 1.',control:'Learning rate η',min:0.05,max:1.25,step:0.05,value:0.25,unit:''},
  convolution:{name:'Convolution window explorer',desc:'A 3×3 kernel scans a 7×7 grid without padding. Larger strides skip input positions. The dots mark every valid kernel center.',control:'Stride',min:1,max:3,step:1,value:2,unit:''},
  attention:{name:'Attention weight explorer',desc:'The first scaled score is 0. Adjust the second score and see how row-wise softmax changes the mix of values 2 and 6.',control:'Second scaled score',min:-4,max:4,step:0.1,value:0.5,unit:''},
  graph:{name:'Message passing explorer',desc:'Node 1 starts with a signal of 1 and the others with 0. Each round averages a node with its current neighbors and itself.',control:'Message-passing rounds',min:0,max:5,step:1,value:1,unit:''},
  mixture:{name:'Mixture responsibility explorer',desc:'Two equally weighted Gaussians have means −2 and +2, both with variance 1. Move x and see which component explains it.',control:'Observation x',min:-4,max:4,step:0.1,value:0,unit:''},
  markov:{name:'Markov chain explorer',desc:'Everything starts in state 0. Each step, 20% of state 0 moves to state 1 and 30% of state 1 moves to state 0.',control:'Transition steps',min:0,max:12,step:1,value:2,unit:''},
  vae:{name:'VAE latent posterior explorer',desc:'Compare q(z|x)=N(μ,1) to the standard normal prior. Increasing the gap between the means increases KL.',control:'Encoder mean μ',min:-3,max:3,step:0.1,value:1,unit:''},
  flow:{name:'Flow density explorer',desc:'A uniform base sample z lies in [0,1]. The flow x=a z stretches the support and decreases the density height while keeping total mass fixed.',control:'Forward scale a',min:0.5,max:4,step:0.1,value:2,unit:''},
  diffusion:{name:'Diffusion noise explorer',desc:'Each point starts on a ring, with a fixed conceptual noise draw for illustration. Move the noising schedule forward to see the signal fade.',control:'Illustrative schedule step',min:0,max:100,step:1,value:30,unit:'%'},
  returns:{name:'Discounted return explorer',desc:'Compare the contributions of rewards [2, 0, 8] as γ changes. The immediate reward always has full weight.',control:'Discount γ',min:0,max:1,step:0.05,value:0.5,unit:''},
};
const moduleDemos = [
  ['bayes','binomial','gaussian','kde'],['regression','softmax','roc'],['descent','activation','gradient'],
  ['convolution','dropout','pooling'],['attention','positions','causal','graph'],
  ['mixture','markov','em'],['vae','projection','gan'],['flow','diffusion','returns','sarsa'],
];
const demoLessons = {
  bayes:'1-2',binomial:'1-3',gaussian:'1-4',kde:'1-6',regression:'2-1',softmax:'2-5',roc:'2-6',
  descent:'3-3',activation:'3-2',gradient:'3-5',convolution:'4-4',dropout:'4-2',pooling:'4-5',
  attention:'5-2',positions:'5-1',causal:'5-3',graph:'5-5',mixture:'6-5',markov:'6-3',em:'6-6',
  vae:'7-5',projection:'7-1',gan:'7-3',flow:'8-1',diffusion:'8-3',returns:'8-5',sarsa:'8-6',
};
const specialDemos = {
  ...Object.fromEntries(Object.entries(demoLessons).map(([key,id])=>[id,key])),
  '2-2':'regression','2-3':'roc','2-4':'softmax','3-4':'descent','3-6':'gradient','4-1':'dropout',
  '5-4':'attention','5-6':'graph','6-4':'markov','7-2':'projection','7-4':'projection',
  '7-6':'vae','8-2':'flow','8-4':'diffusion',
};
const extraFlows = {
  '4-6':[['Write the DAG','List nodes, edges and parent sets.'],['Factor','Multiply each node’s conditional distribution given its parents.'],['Trace paths','Find paths between the variables of interest.'],['Check conditioning','Conditioning blocks a chain or fork at its middle node. Conditioning can open a collider.']],
  '6-3':[['Choose a state','Start with a distribution over states.'],['Transition','Use the current-state row to select where it moves.'],['Update mass','Multiply the row vector of probabilities by P.'],['Check stationarity','The stationary vector returns to itself after the transition.']],
  '6-4':[['Initialize','Choose the current state of the chain.'],['Propose','Draw a candidate from q(x′|x), or a full conditional for Gibbs.'],['Decide','Use the MH acceptance ratio, or accept a full-conditional Gibbs draw.'],['Store','Record the resulting state, including repeated states after rejection.']],
  '7-1':[['Choose a code','Sample z from a standard normal prior.'],['Project','Form Wz+μ in observation space.'],['Add noise','Add independent Gaussian noise with variance σ² per coordinate.'],['Marginalize','Average over latent draws to obtain a Gaussian with covariance WWᵀ+σ²I.']],
  '7-2':[['Observe','Start with a measured x.'],['Center','Subtract the observation mean μ.'],['Infer','Use the Gaussian posterior to find the code estimate and uncertainty.'],['Decode','Map the posterior mean back using W and add μ.']],
  '7-3':[['Generate','Sample z and map it into observation space with G.'],['Discriminate','Score samples from the dataset and generator.'],['Update D','Improve its real/fake classification.'],['Update G','Steer generated samples toward regions the current discriminator treats as real.']],
  '8-1':[['Start with z','Use a base distribution with tractable density.'],['Transform','Map x=f(z) with an invertible function.'],['Correct density','Divide by the absolute forward volume factor.'],['Compose','Repeat invertible steps and sum log-determinants.']],
  '8-2':[['Split coordinates','Separate the fixed block and the changing block.'],['Condition','Use the fixed block to compute scale and shift.'],['Transform','Scale and shift the second block, keeping the first block unchanged.'],['Correct density','Sum the log-scales for the forward log-determinant.']],
  '8-5':[['Observe','Read the current state Sₜ.'],['Choose','Sample an action using the policy.'],['Step','Collect reward Rₜ₊₁ and observe the next state.'],['Accumulate','Compute the return by discounting rewards from successive steps.']],
  '8-6':[['Choose','Select action A from the current policy.'],['Observe','Take the action and observe reward R and state S′.'],['Choose again','Select the next action A′ from the policy.'],['Update','Move Q(S,A) toward R+γQ(S′,A′) using the SARSA step.']],
};
let demoKey='';
let demoAnimation=null;
let demoSpeed=1;
function demoHtml(key, chapter) {
  const d=demoSpecs[key];
  const choices=chapter&&Array.from(new Set([...moduleDemos[chapter-1],key]));
  return '<div class="row-between wrap"><h2>'+escapeHtml(d.name)+'</h2>'
    +(choices?.length>1?'<select id="demo-select" aria-label="Choose an interactive demo" style="width:auto;max-width:100%">'+optionsHtml(choices.map(k=>[k,demoSpecs[k].name]),key)+'</select>':'')
    +'</div><p class="sub">'+escapeHtml(d.desc)+'</p><div class="demo-layout"><canvas class="plot" id="demo-canvas" role="img" aria-label="'+escapeHtml(d.name)+'"></canvas>'
    +'<div class="stack" style="gap:8px"><label class="slider-label" for="demo-slider"><span>'+escapeHtml(d.control)+'</span><output id="slider-number" for="demo-slider"></output></label>'
    +'<input id="demo-slider" type="range" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+d.value+'">'
    +'<div class="demo-observation"><div class="demo-value" id="demo-value"></div><p class="demo-interpretation">'+escapeHtml(demoTips[key])+'</p></div>'
    +'<div class="demo-toolbar">'+iconButton('Decrease parameter','demo-step','-1','minus')+iconButton('Increase parameter','demo-step','1','plus')
    +button('Play','demo-play','','sm tonal','play')+button('Reset','demo-reset','','sm')
    +'<label for="demo-speed">Speed <select id="demo-speed">'+optionsHtml([['0.5','0.5×'],['1','1×'],['2','2×']],demoSpeed)+'</select></label></div></div></div>';
}
function plotPalette() {
  const computed=getComputedStyle(document.documentElement);
  const read=(name,fallback)=>computed.getPropertyValue('--chart-'+name).trim()||fallback;
  return {purple:read('secondary','#6a49b2'),teal:read('primary','#0b7e68'),rust:read('tertiary','#b65a22'),
    soft:read('soft','#dcefe5'),strong:read('strong','#aadbc7'),ink:read('ink','#526f6c'),line:read('line','#ccded6')};
}
function drawDemo() {
  const c=document.getElementById('demo-canvas');
  const input=document.getElementById('demo-slider');
  if (!c||!input||!c.clientWidth) return;
  const v=Number(input.value),d=demoSpecs[demoKey];
  document.getElementById('slider-number').textContent=Number(v.toFixed(2))+d.unit;
  const ctx=canvasSize(c,c.clientWidth,c.clientHeight);
  c.style.width='';c.style.height='';
  const w=c.clientWidth,h=c.clientHeight;
  const x0=33,x1=w-17,y0=h-26,y1=18;
  const {purple,teal,rust,soft,strong,line,ink}=plotPalette();
  let text='';
  function path(points,color=purple,width=2){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  }
  function dot(x,y,color=purple,r=4) {
    ctx.beginPath();ctx.fillStyle=color;ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  function write(str,x,y,fill=ink,align='center') {
    ctx.font='11px system-ui';ctx.textAlign=align;ctx.fillStyle=fill;ctx.fillText(str,x,y);
  }
  function axes() {path([[x0,y1],[x0,y0],[x1,y0]],line,1);}
  function plot(fn,xmin,xmax,ymin,ymax,color=purple) {
    const points=[];
    for(let i=0;i<=100;i++){
      const step=i/100;
      const val=fn(xmin+(xmax-xmin)*step);
      const y=y0-(val-ymin)/(ymax-ymin)*(y0-y1);
      points.push([x0+step*(x1-x0),y]);
    }
    ctx.save();ctx.beginPath();ctx.rect(x0,y1,x1-x0,y0-y1);ctx.clip();path(points,color);ctx.restore();
  }
  function bars(values,labels,max=1,colors=[purple,teal,rust],showValues=true){
    axes();
    const gap=(x1-x0)/values.length,bw=Math.min(gap*.54,47);
    values.forEach((a,i)=>{
      const x=x0+gap*(i+.5);
      const tall=a/max*(y0-y1-10);
      ctx.fillStyle=colors[i%colors.length];ctx.fillRect(x-bw/2,y0-tall,bw,tall);
      write(labels[i],x,y0+16);if(showValues)write(a.toFixed(2),x,y0-tall-5,colors[i%colors.length]);
    });
  }
  switch(demoKey) {
    case 'bayes':{
      const posterior=.9*v/(.9*v+.1*(100-v));
      bars([v/100,posterior],['Prior','After alert']);
      text='P(defect | alert) = '+(posterior*100).toFixed(1)+'%';
      break;
    }
    case 'gaussian':{
      const cx=w/2,cy=h/2,scale=Math.min(w,h)*.21;
      path([[15,cy],[w-15,cy]],line,1);path([[cx,10],[cx,h-10]],line,1);
      [.8,1.35,1.9].forEach((r,i)=>{
        ctx.beginPath();ctx.strokeStyle=[purple,teal,line][i];ctx.lineWidth=2;
        ctx.ellipse(cx,cy,r*scale*Math.sqrt(1+v),r*scale*Math.sqrt(1-v),-Math.PI/4,0,Math.PI*2);ctx.stroke();
      });
      text='Covariance eigenvalues: '+(1+Math.abs(v)).toFixed(2)+' and '+(1-Math.abs(v)).toFixed(2)+'.';
      break;
    }
    case 'regression':{
      axes();const px=x=>x0+x/2*(x1-x0),py=y=>y0-(y+0.5)/11.5*(y0-y1);
      plot(x=>1+v*x,0,2,-.5,11);
      [[0,1],[1,3],[2,5]].forEach(([x,y])=>{
        path([[px(x),py(1+v*x)],[px(x),py(y)]],rust,1);
        dot(px(x),py(y),teal);
      });
      write('x = 0',x0,y0+16);write('x = 2',x1,y0+16);
      text='Residual sum of squares = '+(5*(v-2)**2).toFixed(2)+'.';
      break;
    }
    case 'descent':{
      axes();
      const history=[0];
      for(let i=0;i<5;i++) history.push(history.at(-1)-2*v*(history.at(-1)-3));
      const lo=Math.min(-1,...history)-.3,hi=Math.max(7,...history)+.3;
      const max=Math.max((lo-3)**2,(hi-3)**2)*1.08;
      const px=x=>x0+(x-lo)/(hi-lo)*(x1-x0),py=y=>y0-y/max*(y0-y1);
      plot(x=>(x-3)**2,lo,hi,0,max,purple);
      const points=history.map(a=>[px(a),py((a-3)**2)]);
      path(points,teal,1.7);
      points.forEach(([x,y],i)=>dot(x,y,i===points.length-1?rust:purple,i===points.length-1?4.5:3));
      write('minimum w = 3',px(3),y0+16);
      text='After 5 steps: w = '+history.at(-1).toFixed(2)+', E = '+((history.at(-1)-3)**2).toFixed(3)+'.';
      break;
    }
    case 'convolution':{
      const step=Math.min((h-17)/7,(w-30)/7),left=(w-step*7)/2,top=9;
      for(let i=0;i<7;i++) for(let j=0;j<7;j++){
        ctx.fillStyle=i<3&&j<3?strong:soft;ctx.fillRect(left+j*step,top+i*step,step-1,step-1);
      }
      for(let i=1;i<=5;i+=v) for(let j=1;j<=5;j+=v) dot(left+(j+.5)*step,top+(i+.5)*step,teal,3.5);
      const dim=Math.floor(4/v)+1;
      text='Output: '+dim+' × '+dim+' ('+dim**2+' kernel positions).';
      break;
    }
    case 'attention':{
      const a=1/(1+Math.exp(v)), b=1-a;
      bars([a,b],['Value 2','Value 6']);
      text='Attention output = '+(2*a+6*b).toFixed(2)+'.';
      break;
    }
    case 'graph':{
      let vals=[1,0,0,0,0];
      const points=[[.1,.45],[.32,.42],[.53,.47],[.74,.25],[.89,.65]].map(([x,y])=>[x*w,y*h]);
      for (let i=0;i<v;i++) vals=vals.map((a,j)=>j===0?(a+vals[1])/2:j===4?(a+vals[3])/2:(a+vals[j-1]+vals[j+1])/3);
      path(points,line,2);
      points.forEach(([x,y],i)=>{dot(x,y,vals[i]>0?purple:line,8+vals[i]*10);write(vals[i].toFixed(2),x,y+23);});
      text='Signal at node 5: '+vals[4].toFixed(3)+'.';
      break;
    }
    case 'mixture':{
      const left=Math.exp(-.5*(v+2)**2),right=Math.exp(-.5*(v-2)**2);
      axes();plot(x=>Math.exp(-.5*(x+2)**2),-5,5,0,1.1,purple);plot(x=>Math.exp(-.5*(x-2)**2),-5,5,0,1.1,teal);
      const x=x0+(v+5)/10*(x1-x0);path([[x,y1],[x,y0]],rust,2);write('x',x,y0+14);
      text='Left: '+(100*left/(left+right)).toFixed(1)+'% · Right: '+(100*right/(left+right)).toFixed(1)+'%';
      break;
    }
    case 'markov':{
      let p=0;
      for(let i=0;i<v;i++) p=.2*(1-p)+.7*p;
      bars([1-p,p],['State 0','State 1']);
      text='P(state 1) = '+p.toFixed(3)+'; stationary limit is 0.400.';
      break;
    }
    case 'vae':{
      axes();plot(x=>Math.exp(-(x**2)/2),-6,6,0,1.1,ink);plot(x=>Math.exp(-((x-v)**2)/2),-6,6,0,1.1,purple);
      write('Prior   ·   Encoder in violet',w/2,y0+16);
      text='KL to the prior = '+(.5*v*v).toFixed(3)+' nats.';
      break;
    }
    case 'flow':{
      axes();const px=x=>x0+(x/4.3)*(x1-x0),py=y=>y0-y/2.1*(y0-y1);
      path([[px(0),py(0)],[px(0),py(1)],[px(1),py(1)],[px(1),py(0)]],ink,2);
      path([[px(0),py(0)],[px(0),py(1/v)],[px(v),py(1/v)],[px(v),py(0)]],purple,2);
      write('Base   ·   Flow in violet',w/2,y0+16);
      text='Support width: '+v.toFixed(1)+' · Density: '+(1/v).toFixed(3)+' · Area: 1';
      break;
    }
    case 'diffusion':{
      const alpha=Math.exp(-.045*v),scale=Math.min(h,w)/5.5;
      for(let i=0;i<76;i++){
        const a=i*Math.PI*2/76;
        const u=((i*61+21)%97+0.5)/98;
        const angle=((i*23+11)%79)/79*Math.PI*2;
        const rad=Math.sqrt(-2*Math.log(u));
        const nx=rad*Math.cos(angle),ny=rad*Math.sin(angle);
        const x=Math.sqrt(alpha)*Math.cos(a)*1.5+Math.sqrt(1-alpha)*nx;
        const y=Math.sqrt(alpha)*Math.sin(a)*1.5+Math.sqrt(1-alpha)*ny;
        dot(w/2+x*scale,h/2+y*scale,i%4===0?teal:purple,2.4);
      }
      text='Signal scale: '+Math.sqrt(alpha).toFixed(2)+' · Noise scale: '+Math.sqrt(1-alpha).toFixed(2);
      break;
    }
    case 'returns':{
      const later=8*v*v;
      bars([2,0,later],['Next','2nd','3rd'],8.5);
      text='Discounted return G = '+(2+later).toFixed(2)+'.';
      break;
    }
    default: text=drawExtraDemo(demoKey,v,{ctx,w,h,x0,x1,y0,y1,purple,teal,rust,soft,strong,line,ink,axes,bars,path,dot,write,plot});
  }
  document.getElementById('demo-value').textContent=text;
  c.setAttribute('aria-label',d.name+'. '+text);
}
function stopDemoAnimation() {
  clearInterval(demoAnimation);demoAnimation=null;
  const button=document.querySelector('[data-action="demo-play"]');
  if (button) button.innerHTML=icon('play')+'Play';
}
function moveDemo(direction) {
  stopDemoAnimation();
  const slider=document.getElementById('demo-slider');
  if(direction>0)slider.stepUp();else slider.stepDown();
  drawDemo();
}
function toggleDemoAnimation() {
  if(demoAnimation!==null){stopDemoAnimation();return;}
  const slider=document.getElementById('demo-slider');
  const d=demoSpecs[demoKey];
  const b=document.querySelector('[data-action="demo-play"]');
  b.innerHTML=icon('pause')+'Pause';
  if(Number(slider.value)>=d.max)slider.value=String(d.min);
  const rangeSteps=Math.round((d.max-d.min)/d.step);
  const stride=Math.max(1,Math.ceil(rangeSteps/40));
  const update=()=>{
    const index=Math.round((Number(slider.value)-d.min)/d.step);
    slider.value=String(Math.min(d.max,Number((d.min+(index+stride)*d.step).toFixed(6))));
    drawDemo();
    if(Number(slider.value)>=d.max)stopDemoAnimation();
  };
  drawDemo();
  demoAnimation=setInterval(update,Math.max(45,Math.min(730,4650*stride/rangeSteps/demoSpeed)));
}
const labGroups=[-1,0,1,2];
let labGroup=-1;
function demoModule(key){return getModule(byLesson[demoLessons[key]].module);}
function labControlsHtml() {
  const groupButtons=labGroups.map(group=>'<button class="btn sm '+(labGroup===group?'tonal':'')+'" data-action="lab-filter" data-value="'+group+'" aria-pressed="'+(labGroup===group)+'">'+escapeHtml(group===-1?'All':groups[group].name)+'</button>').join('');
  const demos=moduleDemos.flat().filter(key=>labGroup===-1||demoModule(key).group===labGroup);
  return '<h2>Explore simulations</h2><div class="lab-chips">'+groupButtons+'</div><div class="lab-list">'+demos.map(key=>{
    const m=demoModule(key);
    return '<button class="side-button '+(key===demoKey?'active':'')+'" '+(key===demoKey?'aria-current="page" ':'')+'data-action="lab" data-value="'+key+'" '+groupAttr(m)+'>'+icon(m.icon)+escapeHtml(demoSpecs[key].name)+'</button>';
  }).join('')+'</div>';
}
function labHtml() {
  demoKey=route.demo||moduleDemos[0][0];
  const m=demoModule(demoKey);
  return '<div class="stack">'+sectionHead('Animation Lab','Choose a concept, make a prediction, then run the animation or adjust the input yourself.')
    +'<div class="lab-layout"><section class="panel card-pad lesson-panel lab-feature" id="demo-panel" '+groupAttr(m)+'>'
    +'<p class="lab-kicker">HW '+m.n+' · '+escapeHtml(m.short)+'</p>'+demoHtml(demoKey,null)
    +'<div style="margin-top:12px">'+button('Open the related lesson','lesson',demoLessons[demoKey],'tonal','book')+'</div></section>'
    +'<aside class="panel lab-menu" id="lab-menu">'+labControlsHtml()+'</aside></div></div>';
}
function mountDemo() {
  const panel=document.getElementById('demo-panel');
  const observer=new ResizeObserver(drawDemo);
  observer.observe(panel);
  drawDemo();
  cleanup.push(()=>{observer.disconnect();stopDemoAnimation();});
}
