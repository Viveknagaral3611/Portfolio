const bishopLabs={
 curve:{
  title:'Polynomial fitting and overfitting',refs:['1.1','3.1','3.2'],
  intro:'Fit a synthetic sensor-response curve from ten noisy observations. Increase the polynomial degree and see how training and validation errors can move in different directions.',
  key:'degree',settings:[['degree','Polynomial degree',0,9,1,1],['logPenalty','Log₁₀ ridge penalty',-7,0,.25,-7]],
  formula:'min_w [Σᵢ(yᵢ − Σⱼwⱼxᵢʲ)² + λΣⱼwⱼ²]',
  deep:'A polynomial can bend in x even though the model is linear in its coefficients. Adding degrees enlarges the model class and cannot increase the optimum training squared error at λ=0. It can amplify noise and worsen validation error. Ridge penalizes coefficient magnitude. This implementation solves least squares with QR, using additional rows to encode the penalty.',
  try:'Set degree to 9 and leave the penalty off. Then raise the penalty without changing the degree. Compare the fitted curve between training points and the two error values.',
  question:['Adding degrees makes the training RMSE smaller and the validation RMSE larger. What does this suggest?',['The added flexibility may be fitting noise in this sample.','The noiseless response has been exactly recovered.','The validation observations were necessarily used during fitting.'],'More flexibility can reduce training error and still hurt generalization.']
 },
 beta:{
  title:'From beta prior to posterior',refs:['2.1','2.4'],
  intro:'Infer the repeatability of a sensor trigger from success and failure observations. The curve represents uncertainty about the trigger probability itself.',
  key:'count',settings:[['count','Observations revealed',0,12,1,0],['prior','Symmetric prior shape',1,8,1,2]],
  formula:'Beta(a,b) × Bernoulli evidence → Beta(a+s,b+f);  P(next success | data)=(a+s)/(a+b+s+f)',
  deep:'The likelihood contributes powers of θ for successes and (1−θ) for failures. Multiplying it by the beta prior adds the counts to the prior exponents. The next-trial prediction averages θ over its posterior. For more than two categories, the analogous idea pairs a Dirichlet prior with multinomial observations.',
  try:'Play the same observations with prior shapes 1 and 8. A larger symmetric prior has greater concentration near 0.5 and moves less after the first few observations.',
  question:['With a Beta(2,2) prior and three successes and one failure, what is the posterior?',['Beta(5,3)','Beta(3,1)','Beta(6,4)'],'Add successes to the first shape and failures to the second.']
 },
 bayesline:{
  title:'Bayesian regression and uncertainty',refs:['3.3','1.2'],
  intro:'Reveal one measurement at a time. Each result updates a distribution over the intercept and slope. The shaded band shows pointwise model uncertainty at each input.',
  key:'count',settings:[['count','Observations revealed',0,8,1,0],['noise','Observation noise σ',.1,.65,.05,.25],['band','Show band for',[['latent','Latent mean response'],['next','Next noisy measurement']],'latent']],
  formula:'S⁻¹ = I + ΦᵀΦ/σ²;  m = SΦᵀy/σ²;  Var(y*|x*,data) = φ*ᵀSφ* + σ²',
  deep:'This lab uses independent unit-variance Gaussian priors for the intercept and slope, and a Gaussian likelihood with fixed noise. Posterior covariance is governed by where the inputs were collected as well as how many observations you have. The displayed 95% intervals are pointwise under the assumed model.',
  try:'Switch the band from the latent mean to a noisy future measurement at the same input. Then raise σ. The measurement band includes uncertainty from a future noise draw.',
  question:['What extra variance is included for a future noisy observation?',['The observation-noise variance σ²','The squared posterior mean','The inverse sample count regardless of model'],'The observation includes both latent-function uncertainty and a new noise term.']
 },
 gp:{
  title:'Gaussian processes and kernel length scale',refs:['6.2','6.4.2','6.4.3'],
  intro:'Predict a nonlinear response from irregularly spaced noisy samples. Change the kernel length scale and see how far each measurement influences neighboring predictions.',
  key:'length',settings:[['length','RBF length scale ℓ',.06,.6,.02,.18],['noise','Observation noise σ',.04,.40,.02,.12],['observe','Condition on',[['data','Observed data'],['prior','Prior only']],'data']],
  formula:'k(x,z)=exp(−(x−z)²/(2ℓ²));  mean = k*ᵀ(K+σ²I)⁻¹y;  latent variance = k(x*,x*)−k*ᵀ(K+σ²I)⁻¹k*',
  deep:'The kernel is the covariance of function values under the prior. The RBF kernel used here has unit prior variance and a zero mean function. Observations reduce uncertainty in correlated regions. Near a data gap, a very short length scale can cause the mean to return toward the prior and the variance to rise. The interval is a conditional, pointwise latent interval.',
  try:'Sweep the length scale at fixed noise. Compare the uncertainty in the large middle gap with the region around the cluster of measurements.',
  question:['With a short RBF length scale, what happens far from every observation?',['The mean approaches the prior mean and the latent variance approaches its prior value.','The posterior mean exactly follows the nearest observed value.','The variance tends to zero because all observations are independent.'],'Kernel correlations vanish with distance, reducing the effects of the observed values on the prediction.']
 },
 margin:{
  title:'SVM soft margins and hinge loss',refs:['7.1','7.1.1','7.1.2'],
  intro:'Fit a linear score f(x)=wx to a symmetric toy dataset with two overlapping labels. The boundary stays at zero. Changing C moves the two dashed margin lines.',
  key:'logC',settings:[['logC','Log₁₀ error penalty C',-1.5,1.5,.10,0]],
  formula:'min_w ½w² + CΣᵢmax(0,1−yᵢwxᵢ);  half-margin width = 1/|w|',
  deep:'Points outside the correct margin have zero hinge loss. Points on the correct side but inside the margin still have positive hinge loss. Misclassified points have yf(x)<0. This toy fixes the intercept at zero and exactly minimizes the resulting one-dimensional piecewise quadratic objective.',
  try:'Raise C and compare the margin width with the total hinge loss. The two overlapping points can remain misclassified because a fixed linear boundary cannot satisfy all labels.',
  question:['A correctly classified point has yf(x)=0.6. What is its hinge loss?',['0.4','0','1.6'],'The hinge loss is max(0,1−0.6) even though the sign of the prediction is correct.']
 },
 vi:{
  title:'Variational inference and a factorized posterior',refs:['10.1','10.1.2'],
  intro:'Approximate a correlated Gaussian with an independent Gaussian. Use two equal variances for the approximation and see what the chosen objective rewards.',
  key:'rho',settings:[['rho','Target correlation ρ',0,.95,.05,.8],['variance','Independent variance v',.05,1.4,.05,.6],['mode','Variance selection',[['manual','Use the slider'],['best','Use the KL-minimizing value']],'manual']],
  formula:'For centered Gaussian p with variances 1 and correlation ρ, symmetric diagonal q minimizes KL(q‖p) at v = 1−ρ².',
  deep:'The tilted contours show a correlated target. A factorized approximation cannot tilt its contours. For this reverse-KL objective, broadening the independent approximation would place substantial probability where the target has low density, so the optimal independent marginal variances shrink. Matching the target marginals gives a different approximation.',
  try:'Turn on the KL-minimizing mode and raise ρ. Watch the independent contours shrink as the true distribution becomes more elongated.',
  question:['If target correlation is 0.8, what equal independent variance minimizes this example’s reverse KL?',['0.36','0.80','1.00'],'Substitute ρ=0.8 into 1−ρ².']
 },
 hmm:{
  title:'Hidden Markov model filtering and smoothing',refs:['13.2','13.2.2','8.4.4'],
  intro:'Infer whether a hidden flow regime is attached or separated from a sensor that emits high or low readings. Select a time and compare both estimates of that hidden state.',
  key:'time',settings:[['time','Selected time step',1,10,1,1],['persist','State persistence',.55,.95,.05,.85],['sensor','Sensor reliability',.55,.95,.05,.85],['sequence','Sensor sequence',[['burst','Short burst'],['noisy','Alternating readings'],['onset','Sustained onset']],'burst']],
  formula:'Filter: αₜ(j) ∝ p(yₜ|zₜ=j)Σᵢp(zₜ=j|zₜ₋₁=i)αₜ₋₁(i);  smoother: p(zₜ|y₁:T) ∝ αₜ(zₜ)βₜ(zₜ)',
  deep:'A transition updates the hidden-state probabilities before a new sensor reading arrives. The emission likelihood then reweights them. Smoothing multiplies by a backward message containing evidence after that time. At the final time there is no future evidence, so the two estimates agree.',
  try:'Choose the first high reading of a short burst. Compare filtering, which stops there, to smoothing, which sees whether the burst persists.',
  question:['Where will filtering and smoothing necessarily agree?', ['At the final observed time','Immediately after the first high reading','At any time when a reading is low'],'There is no future observation to supply additional evidence at the final time.']
 },
 boost:{
  title:'AdaBoost and weighted mistakes',refs:['14.2','14.3','14.4'],
  intro:'Combine one-split decision rules for a synthetic defect-classification dataset. Each round uses the existing example weights and redistributes them after scoring the new rule.',
  key:'round',settings:[['round','Boosting round',0,8,1,0]],
  formula:'α = ½log[(1−ε)/ε];  wᵢ ← wᵢ exp(−α yᵢh(xᵢ)) followed by normalization',
  deep:'One weak learner gets a vote tied to its weighted error ε. A mistake has yᵢh(xᵢ)=−1, which multiplies its weight by exp(α). The next round searches thresholds with these new weights. The final classification uses the sign of the sum of the weighted weak predictions. A wrong label can receive large weight repeatedly.',
  try:'Advance one round and identify which bars grew. Then compare the new stump’s threshold with the previous one.',
  question:['What typically happens to an example misclassified by a newly added weak learner with positive vote weight?', ['Its weight rises relative to correctly classified examples.','Its label is flipped.','It is discarded before the next round.'],'The exponential update multiplies misclassified and correctly classified weights by exp(α) and exp(−α), respectively.']
 },
};
const bishopLabState={values:{},timer:null,key:null,solved:{}};
for(const [key,lab] of Object.entries(bishopLabs))bishopLabState.values[key]=Object.fromEntries(lab.settings.map(([id,,...a])=>[id,a.at(-1)]));
function bishopLabSetting(setting,value){
  const [id,title,choice,hi,step]=setting;
  if(Array.isArray(choice))return networkSelect('book-parameter-'+id,title,choice,value);
  const display=id==='logPenalty'&&value===choice?'Off':(Number.isInteger(value)?String(value):Number(value.toFixed(2)).toString());
  return '<label class="academy-field" for="book-parameter-'+id+'"><span>'+escapeHtml(title)+' <output id="book-value-'+id+'">'+display+'</output></span>'
    +'<input id="book-parameter-'+id+'" type="range" min="'+choice+'" max="'+hi+'" step="'+step+'" value="'+value+'"></label>';
}
function bishopLabQuiz(key) {
  const [q,options,answer]=bishopLabs[key].question,solved=bishopLabState.solved[key];
  const order=key.length%2?[1,0,2]:[2,1,0];
  return '<h2>Check your understanding</h2><p class="academy-quiz-q">'+escapeHtml(q)+'</p><div class="answers">'
    +order.map((i,j)=>'<button type="button" class="choice '+(solved&&i===0?'correct':'')+'" data-action="book-answer" data-value="'+i+'"'+(solved?' disabled':'')+'><span class="choice-letter">'+String.fromCharCode(j+65)+'</span>'+escapeHtml(options[i])+'</button>').join('')
    +'</div><div id="book-quiz-feedback" role="status" class="'+(solved?'feedback correct':'')+'">'+(solved?'<strong>Correct.</strong> '+escapeHtml(answer):'')+'</div>';
}
function bishopLabHtml() {
  const key=route.key||'curve',lab=bishopLabs[key];
  const values=bishopLabState.values[key];bishopLabState.key=key;
  return '<div class="academy-stack book-theme"><section class="academy-banner compact"><div><span class="eyebrow">Bishop textbook experiments</span><h1>'+escapeHtml(lab.title)+'</h1><p>'+escapeHtml(lab.intro)+'</p></div><span class="academy-emblem">'+icon('flask')+'</span></section>'
   +'<div class="book-experiment-grid"><div class="academy-stack"><section class="panel card-pad scope-panel"><div class="row-between wrap"><h2>Run the experiment</h2><div class="row wrap">'+button('Animate','book-play','','primary','play')+button('Reset','book-reset','','','close')+'</div></div>'
   +'<div class="scope-controls">'+lab.settings.map(setting=>bishopLabSetting(setting,values[setting[0]])).join('')+'</div>'
   +'<canvas class="plot bishop-canvas" id="book-canvas" role="img" aria-label="'+escapeHtml(lab.title)+'"></canvas><div id="book-visual-legend" class="book-legend"></div>'
   +'<div class="scope-math" id="book-lab-output"></div><p class="callout"><strong>Try it</strong>'+escapeHtml(lab.try)+'</p></section>'
   +'<details class="panel details-panel academy-deep"><summary>Go deeper: the model and the math</summary>'+formulaList([lab.formula])+'<p>'+escapeHtml(lab.deep)+'</p></details>'
   +'<section class="panel card-pad academy-quiz" id="book-quiz">'+bishopLabQuiz(key)+'</section></div><aside class="stack"><section class="panel card-pad"><h3>Read with this experiment</h3>'+bishopRefCards(lab.refs)
   +button('Back to textbook guide','nav','book','sm ghost','left')+'</section><section class="panel card-pad"><h3>Other experiments</h3><div class="preview-list">'
   +Object.entries(bishopLabs).filter(([other])=>other!==key).map(([other,info])=>'<button data-action="booklab" data-value="'+other+'">'+icon('flask')+escapeHtml(info.title)+'</button>').join('')+'</div></section></aside></div></div>';
}
function bishopChart(canvas) {
  const w=canvas.clientWidth,h=canvas.clientHeight,ctx=canvasSize(canvas,w,h);
  canvas.style.width='';canvas.style.height='';
  const colors=plotPalette(),pos={l:w<360?32:42,r:w-17,t:18,b:h-33};
  const {l,r,t,b}=pos;
  let xMin,xMax,yMin,yMax;
  const px=x=>l+(r-l)*(x-xMin)/(xMax-xMin);
  const py=y=>b-(b-t)*(y-yMin)/(yMax-yMin);
  function text(msg,x,y,color=colors.ink,align='center'){
    ctx.fillStyle=color;ctx.font=(w<360?10:11)+'px system-ui';ctx.textAlign=align;ctx.fillText(String(msg),x,y);
  }
  function line(points,color=colors.teal,width=2,dash=[]){
    if(!points.length)return;
    ctx.beginPath();ctx.lineWidth=width;ctx.strokeStyle=color;ctx.setLineDash(dash);
    points.forEach(([x,y],i)=>i?ctx.lineTo(px(x),py(y)):ctx.moveTo(px(x),py(y)));
    ctx.stroke();ctx.setLineDash([]);
  }
  function plotArea(xl,xr,yl,yr,xText,yText,options={}){
    xMin=xl;xMax=xr;yMin=yl;yMax=yr;
    if(!options.noY)for(let j=0;j<=4;j++){
      const val=yl+(yr-yl)*j/4;
      line([[xl,val],[xr,val]],colors.line,1);
      text(Number(val.toFixed(2)),l-5,py(val)+3,colors.ink,'right');
    }
    line([[xl,yr],[xl,yl],[xr,yl]],colors.line,1);
    if(!options.noX)for(let i=0;i<=4;i++){
      const val=xl+(xr-xl)*i/4;
      text(Number(val.toFixed(2)),px(val),b+15);
    }
    text(xText,(l+r)/2,h-5);
    if(yText)text(yText,l,t-5,colors.ink,'left');
  }
  function inside(draw){
    ctx.save();ctx.beginPath();ctx.rect(l,t,r-l,b-t);ctx.clip();draw();ctx.restore();
  }
  function curve(fn,color=colors.teal,dash=[],width=2.5){
    const points=Array.from({length:161},(_,i)=>{const x=xMin+(xMax-xMin)*i/160;return [x,fn(x)];});
    inside(()=>line(points,color,width,dash));
  }
  function dot(x,y,color=colors.teal,rad=4,stroke=null) {
    ctx.beginPath();ctx.arc(px(x),py(y),rad,0,Math.PI*2);
    ctx.fillStyle=color;ctx.fill();
    if(stroke){ctx.lineWidth=1.5;ctx.strokeStyle=stroke;ctx.stroke();}
  }
  function fill(x1,x2,y1,y2,color,alpha=.16) {
    ctx.globalAlpha=alpha;ctx.fillStyle=color;
    ctx.fillRect(px(x1),py(y2),px(x2)-px(x1),py(y1)-py(y2));
    ctx.globalAlpha=1;
  }
  function confidence(predict,color=colors.purple) {
    const rows=Array.from({length:101},(_,i)=>{const x=xMin+(xMax-xMin)*i/100;const p=predict(x);return [x,p.mean,1.96*Math.sqrt(p.variance)];});
    inside(()=>{
      ctx.fillStyle=color;ctx.globalAlpha=.20;ctx.beginPath();
      rows.forEach(([x,y,d],i)=>i?ctx.lineTo(px(x),py(y+d)):ctx.moveTo(px(x),py(y+d)));
      rows.slice().reverse().forEach(([x,y,d])=>ctx.lineTo(px(x),py(y-d)));
      ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    });
    curve(x=>predict(x).mean,color);
  }
  return {colors,ctx,w,h,px,py,text,line,plotArea,dot,inside,curve,fill,confidence};
}
function drawBishopLab(){
 const canvas=document.getElementById('book-canvas'),key=bishopLabState.key;
 if(!canvas||canvas.clientWidth<60||!key)return;
 const g=bishopChart(canvas),v=bishopLabState.values[key],{teal,purple,rust,line,ink}=g.colors;
 let headline,detail,legend;
 switch(key){
  case 'curve':{
   const lambda=v.logPenalty===-7?0:10**v.logPenalty;
   const out=bishopCurveFit(v.degree,lambda);
   const fitMax=Math.max(...Array.from({length:81},(_,i)=>Math.abs(out.predict(-1+i/40))));
   const extent=Math.max(1.4,Math.min(3.5,Math.ceil(fitMax*2)/2));
   g.plotArea(-1,1,-extent,extent,'Normalized operating condition','Synthetic response');
   g.curve(bishopTruth,teal,[6,4],1.8);
   g.curve(out.predict,purple);
   g.inside(()=>bishopTraining.forEach(([x,y])=>g.dot(x,y,rust,4,g.colors.ink)));
   headline='Training RMSE '+out.train.toFixed(3)+' · Validation RMSE '+out.validation.toFixed(3);
   detail='Coefficient norm: '+out.norm.toFixed(2)+'. Ridge penalty '+(lambda?lambda.toPrecision(2):'off')+'. Validation uses 81 separate synthetic observations.';
   legend=[['violet','Fitted polynomial'],['teal','Known synthetic response'],['rust','Training observations']];
   break;
  }
  case 'beta':{
   const p=bishopBetaState(v.count,v.prior),xx=Array.from({length:100},(_,i)=>(i+.5)/100),predict=x=>bishopBetaPDF(x,p.a,p.b);
   const height=1.08*Math.max(...xx.map(predict));
   g.plotArea(.001,.999,0,height,'Trigger probability θ','Probability density');
   g.curve(x=>bishopBetaPDF(x,v.prior,v.prior),teal,[6,4],1.8);
   g.curve(predict,purple);
   const mean=p.a/(p.a+p.b);
   g.line([[mean,0],[mean,predict(mean)]],rust,1.7,[4,3]);
   headline='Posterior Beta('+p.a+', '+p.b+') · Next-trigger probability '+Math.round(100*mean)+'%';
   detail=p.successes+' successes and '+p.failures+' failures observed.';
   legend=[['violet','Posterior'],['teal','Prior'],['rust','Posterior mean']];
   break;
  }
  case 'bayesline':{
   const out=bishopBayesLine(v.count,v.noise);
   g.plotArea(-1.15,1.15,-3.6,3.6,'Normalized input','Predicted response');
   g.confidence(x=>out.predict(x,v.band==='next'));
   out.data.forEach(([x,y])=>g.dot(x,y,rust,4,ink));
   const at=out.predict(.25,v.band==='next');
   headline='Intercept '+out.mean[0].toFixed(2)+' · Slope '+out.mean[1].toFixed(2)+' · '+v.count+' observations';
   detail='At x=0.25, predictive mean '+at.mean.toFixed(2)+' and standard deviation '+Math.sqrt(at.variance).toFixed(2)+'. Band shows a 95% pointwise interval for the '+(v.band==='next'?'next observed value.':'latent response.');
   legend=[['violet','Posterior mean and interval'],['rust','Available observations']];
   break;
  }
  case 'gp':{
   const out=bishopGP(v.length,v.noise,v.observe==='data');
   g.plotArea(-1,1,-2.3,2.3,'Normalized input','Latent function');
   g.confidence(x=>out.predict(x));
   out.points.forEach(([x,y])=>g.dot(x,y,rust,4,ink));
   const at=out.predict(.15);
   headline='At x=0.15: mean '+at.mean.toFixed(2)+' · latent SD '+Math.sqrt(at.variance).toFixed(2);
   detail='Kernel length scale '+v.length.toFixed(2)+', observation noise '+v.noise.toFixed(2)+'. The shaded interval assumes this kernel and noise level.';
   legend=[['violet','GP mean and 95% latent interval'],['rust','Observations']];
   break;
  }
  case 'margin':{
   const C=10**v.logC,out=bishopMargin(C),extent=Math.max(1.4,Math.min(out.margin+.1,4));
   g.plotArea(-extent,extent,-1.45,1.45,'Feature x','Class label',{noY:true});
   g.inside(()=>{
    g.fill(-out.margin,out.margin,-1.45,1.45,purple,.13);
    g.line([[0,-1.45],[0,1.45]],ink,2);
    for(const x of [-out.margin,out.margin])g.line([[x,-1.45],[x,1.45]],purple,1.5,[6,3]);
    bishopMarginData.forEach(([x,y])=>g.dot(x,y,y>0?teal:rust,4.2,out.w*x*y<=1+1e-8?ink:null));
   });
   g.text('+1',g.px(-extent)-7,g.py(1)+4,ink,'right');
   g.text('−1',g.px(-extent)-7,g.py(-1)+4,ink,'right');
   headline='Half-margin width '+out.margin.toFixed(2)+' · Total hinge loss '+out.hinge.toFixed(2);
   detail='C='+C.toFixed(2)+'. '+out.violations+' of '+bishopMarginData.length+' points incur positive hinge loss. Outlined points lie on or within the margin or are misclassified.';
   legend=[['teal','Positive labels'],['rust','Negative labels'],['violet','Margin region']];
   break;
  }
  case 'vi':{
   const variance=v.mode==='best'?1-v.rho*v.rho:v.variance,out=bishopMeanField(v.rho,variance);
   const plotWidth=g.w-(g.w<360?32:42)-17,plotHeight=g.h-51;
   const ratio=plotWidth/plotHeight, xRadius=3*Math.max(1,ratio), yRadius=3*Math.max(1,1/ratio);
   g.plotArea(-xRadius,xRadius,-yRadius,yRadius,'Latent variable z₁','Latent variable z₂');
   function contour(a,b,angle,r,color,dash=[]) {
    const c=Math.cos(angle),s=Math.sin(angle);
    const points=Array.from({length:97},(_,i)=>{
      const theta=i*Math.PI/48,x=a*r*Math.cos(theta),y=b*r*Math.sin(theta);
      return [c*x-s*y,s*x+c*y];
    });
    g.line(points,color,2,dash);
   }
   [1,1.85].forEach(r=>{
    contour(Math.sqrt(1+v.rho),Math.sqrt(1-v.rho),Math.PI/4,r,purple);
    contour(Math.sqrt(variance),Math.sqrt(variance),0,r,teal,[6,3]);
   });
   headline='Independent variance '+variance.toFixed(3)+' · KL(q‖p) '+out.kl.toFixed(3)+' nats';
   detail='The KL-minimizing independent variance is '+out.ideal.toFixed(3)+'. The true target marginal variance is 1 in each direction.';
   legend=[['violet','Correlated target'],['teal','Factorized approximation']];
   break;
  }
  case 'hmm':{
   const obs=hmmSequences[v.sequence],result=bishopHMM(obs,v.persist,v.sensor),i=v.time-1,before=result.priors[i][1],filtered=result.forward[i][1],smooth=result.smooth[i][1];
   g.plotArea(.8,10.2,0,1,'Time step','P(separated regime)',{noX:true});
   g.fill(v.time-.23,v.time+.23,0,1,purple,.13);
   [result.forward,result.smooth].forEach((rows,j)=>g.line(rows.map((p,k)=>[k+1,p[1]]),j?purple:teal,j?2.5:2));
   g.dot(v.time,filtered,teal,4);g.dot(v.time,smooth,purple,4);
   obs.forEach((o,k)=>g.text(o?'H':'L',g.px(k+1),g.py(0)+14,o?rust:ink));
   const pct=x=>Math.round(x*100)+'%';
   headline='Time '+v.time+' · Filtered '+pct(filtered)+' · Smoothed '+pct(smooth);
   detail='Sensor '+(obs[i]?'high':'low')+'. Before using this reading, the predicted probability of separation was '+pct(before)+'. H and L mark high and low readings.';
   legend=[['teal','Filtered: evidence through t'],['violet','Smoothed: all readings'],['rust','High reading']];
   break;
  }
  case 'boost':{
   const out=bishopBoost(v.round),r=out.history.at(-1);
   const top=Math.max(.26,...out.weights)*1.12;
   g.plotArea(0,boostDataset.length,0,top,'Training examples (labeled + or −)','Example weight',{noX:true});
   boostDataset.forEach(([x,y],i)=>{
    const w=out.weights[i],color=y>0?teal:rust,wrong=r&&r.predict(x)!==y;
    g.fill(i+.18,i+.82,0,w,color,wrong ? .95 : .55);
    g.text((y>0?'+':'−')+(i+1),g.px(i+.5),g.py(0)+15);
    if(wrong)g.text('×',g.px(i+.5),g.py(w)-4,ink);
   });
   headline=r?'Round '+out.history.length+' · Stump error '+(r.error*100).toFixed(1)+'% · Ensemble mistakes '+out.errors:'Round 0 · Uniform training weights';
   detail=r?'Last split at x='+r.threshold.toFixed(2)+', vote weight '+r.alpha.toFixed(2)+'. × marks examples the last stump got wrong.':'Play to see weighted errors change the next splitting rule.';
   legend=[['teal','Positive labels'],['rust','Negative labels']];
   break;
  }
 }
 canvas.setAttribute('aria-label',bishopLabs[key].title+'. '+headline+'. '+detail);
 document.getElementById('book-visual-legend').innerHTML=legend.map(([color,name])=>'<span><i class="'+color+'"></i>'+escapeHtml(name)+'</span>').join('');
 document.getElementById('book-lab-output').innerHTML='<strong>'+escapeHtml(headline)+'</strong><p>'+escapeHtml(detail)+'</p>';
 for(const [id,,low] of bishopLabs[key].settings)if(!Array.isArray(low)){
   const el=document.getElementById('book-value-'+id);
   const s=v[id];
   el.textContent=id==='logPenalty'&&s===low?'Off':String(Number(s.toFixed(2)));
 }
}
function stopBishopLab() {
  if(bishopLabState.timer!==null)clearInterval(bishopLabState.timer);
  bishopLabState.timer=null;
  const b=document.querySelector('[data-action="book-play"]');
  if(b)b.innerHTML=icon('play')+'Animate';
}
function playBishopLab() {
  if(bishopLabState.timer!==null){stopBishopLab();return;}
  const key=bishopLabState.key,lab=bishopLabs[key],values=bishopLabState.values[key];
  const [id,,lo,hi,step]=lab.settings.find(setting=>setting[0]===lab.key);
  const slider=document.getElementById('book-parameter-'+id);
  const refresh=()=>{slider.value=values[id];drawBishopLab();};
  if(values[id]>=hi){values[id]=lo;refresh();}
  document.querySelector('[data-action="book-play"]').innerHTML=icon('pause')+'Pause';
  const stride=Math.max(1,Math.ceil((hi-lo)/step/22));
  bishopLabState.timer=setInterval(()=>{
    const tick=Math.round((values[id]-lo)/step+stride);
    values[id]=Math.min(hi,Number((lo+tick*step).toFixed(6)));
    refresh();
    if(values[id]>=hi)stopBishopLab();
  },Math.min(720,Math.max(95,5000*step*stride/(hi-lo))));
}
function resetBishopLab() {
  stopBishopLab();
  const key=bishopLabState.key,settings=bishopLabs[key].settings;
  for(const [id,,...args] of settings){
    bishopLabState.values[key][id]=args.at(-1);
    document.getElementById('book-parameter-'+id).value=args.at(-1);
  }
  drawBishopLab();
}
function checkBishopAnswer(i) {
  const key=bishopLabState.key,answer=bishopLabs[key].question[2];
  if(i===0){
    bishopLabState.solved[key]=true;
    document.getElementById('book-quiz').innerHTML=bishopLabQuiz(key);
    const status=document.getElementById('book-quiz-feedback');
    status.setAttribute('tabindex','-1');status.focus();
  } else {
    const status=document.getElementById('book-quiz-feedback');
    status.className='feedback incorrect';
    status.innerHTML='<strong>Try again.</strong> '+escapeHtml(answer);
  }
}
function mountBishopLab() {
  const c=document.getElementById('book-canvas');
  const observer=new ResizeObserver(drawBishopLab);
  observer.observe(c);
  drawBishopLab();
  cleanup.push(()=>{observer.disconnect();stopBishopLab();});
}
