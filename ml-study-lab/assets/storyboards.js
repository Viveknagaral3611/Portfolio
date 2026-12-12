// Each step contains a heading, one or more inputs, an operation, and a result.
// Tile text uses "~" between its label, displayed value, and optional bar fraction.
const stories = [
 [
  [['Identify the outcomes',['All tests~100','Failed tests~20~.20'],'focus','Given failure~20 specimens'],['Find the overlap',['Failed and hot~8','All tests~100'],'÷','Joint probability~0.08~.08'],['Zoom in on failed cases',['Failed and hot~8','Failed tests~20'],'÷','Hot among failed~40%~.40']],
  [['Find true alerts',['Defect rate~10%~.10','Sensitivity~80%~.80'],'×','Defective and flagged~8%~.08'],['Find false alerts',['Good-part rate~90%~.90','False positive rate~20%~.20'],'×','Good and flagged~18%~.18'],['Condition on the alert',['True alerts~8%~.08','All alerts~26%~.26'],'÷','Defective given alert~30.8%~.308']],
  [['Count the positions',['Trials~4','Failures required~1'],'choose','Possible sequences~4'],['Weight one sequence',['One failure~0.20~.20','Three passes~0.8³~.512'],'×','One ordering~0.1024~.1024'],['Add the disjoint sequences',['Orderings~4','Probability each~0.1024~.1024'],'×','Exactly one failure~0.4096~.4096']],
  [['Find the principal axes',['Covariance~diag(9, 1)'],'eigenvectors','Directions~x₁ and x₂'],['Convert variance to width',['First eigenvalue~9','Second eigenvalue~1'],'square root','Standard deviations~3 and 1'],['Compare the ellipse axes',['First width~3~1','Second width~1~.333'],'÷','Aspect ratio~3 : 1']],
  [['Count observations',['Successes~3~.60','Failures~2~.40'],'combine','Trials~5'],['Write the log likelihood',['Success term~3 log p','Failure term~2 log(1−p)'],'+','Log likelihood~ℓ(p)'],['Find the maximum',['Successes~3','Trials~5'],'÷','Fitted probability~0.60~.60']],
  [['Find the neighborhood',['Samples~100','Neighbors~5'],'enclose','Interval length~0.20'],['Turn mass into density',['Empirical mass~0.05~.05','Interval length~0.20'],'÷','Local density~0.25'],['Read the units',['Probability mass~5%~.05','Density~0.25 per x unit'],'× volume','Mass in interval~0.05~.05']],
 ],
 [
  [['Build the features',['Input~x','Basis~1 and x'],'stack','Design shape~3 × 2'],['Fit the line',['Intercept from x=0~1','Rise per unit x~2'],'solve','Weights~[1, 2]'],['Predict with the fit',['Model~1 + 2x','At x=2~2'],'evaluate','Predicted y~5']],
  [['Evaluate the score',['Point~(0, 0)','Offset~−10'],'evaluate','Score~−10'],['Measure the normal',['First component~3','Second component~4'],'norm','Normal length~5'],['Turn score into distance',['Score~−10','Normal length~5'],'÷','Signed distance~−2']],
  [['Find the cost of flagging',['Good-part probability~0.80~.80','False-alarm cost~1'],'×','Flag risk~0.8'],['Find the cost of passing',['Defect probability~0.20~.20','Miss cost~8'],'×','Pass risk~1.6'],['Choose the lower risk',['Flag risk~0.8~.50','Pass risk~1.6~1'],'compare','Decision~Flag the part']],
  [['Find the score error',['Prediction~0.25~.25','Target~1~1'],'−','Prediction error~−0.75'],['Propagate to the weight',['Score error~−0.75','Feature x~2'],'×','Weight gradient~−1.5'],['Read the update direction',['Gradient~−1.5','Step~−η × gradient'],'update','Weight moves~Up']],
  [['Exponentiate the scores',['Outer scores~0 and 0','Middle score~ln 2'],'exp','Weights~[1, 2, 1]'],['Normalize the row',['Weights~[1, 2, 1]','Sum~4'],'÷','Probabilities~[0.25, 0.5, 0.25]'],['Score the true class',['True class~Middle','Assigned probability~0.5~.5'],'− log','Loss~ln 2 ≈ 0.693']],
  [['Check alert precision',['True alerts~8','All alerts~12'],'÷','Precision~66.7%~.667'],['Check detection recall',['Caught positives~8','Actual positives~10'],'÷','Recall~80%~.80'],['Check false alarm rate',['False alerts~4','Actual negatives~90'],'÷','FPR~4.44%~.044']],
 ],
 [
  [['Count a neuron’s inputs',['Input features~4','Weights per output~4'],'connect','Per-neuron weights~4'],['Build the matrix',['Output neurons~3','Input features~4'],'shape','Weight matrix~3 × 4'],['Count the biases',['Weights~12~.8','Biases~3~.2'],'+','Parameters~15']],
  [['Exponentiate the input',['Preactivation~0'],'exp','e⁰~1'],['Apply sigmoid',['Numerator~1','Denominator~1 + 1'],'÷','Activation~0.50~.50'],['Differentiate sigmoid',['Activation~0.50~.50','Complement~0.50~.50'],'×','Derivative~0.25~.25']],
  [['Find the gradient',['Current weight~0','Target minimum~3'],'2(w−3)','Gradient~−6'],['Take the first step',['Current weight~0','Learning rate~0.10~.10'],'− ηg','New weight~0.60'],['Take the next step',['Current weight~0.60','New gradient~−4.8'],'− ηg','Second weight~1.08']],
  [['Differentiate each square',['First term~w₁²','Second term~100w₂²'],'twice','Hessian diagonal~[2, 200]'],['Compare the curvatures',['Flat direction~2~.01','Steep direction~200~1'],'ratio','Curvature ratio~100 : 1'],['Check update stability',['Largest curvature~200','Bound~2/200'],'derive','Stable rate~0 < η < 0.01']],
  [['Count fan-in',['Inputs per unit~100','ReLU scaling factor~2'],'÷','Initial variance~0.020'],['Convert the sampler setting',['Weight variance~0.020'],'square root','Standard deviation~0.141'],['Read the two scales',['Sampler scale~0.141','Square the scale~0.141²'],'≈','Target variance~0.020']],
  [['Differentiate the loss',['Prediction~0.50~.50','Target~1~1'],'−','dE/da~−0.50'],['Gather local gradients',['Activation gradient~0.25~.25','Feature x~2'],'×','da/dw~0.50'],['Send the gradient back',['dE/da~−0.50','da/dw~0.50'],'×','dE/dw~−0.25']],
 ],
 [
  [['Compare training fits',['Model A~0.02~.04','Model B~0.10~.20'],'compare','Lower training error~A'],['Compare the generalization gaps',['A validation gap~0.39~.78','B validation gap~0.04~.08'],'compare','Larger gap~A'],['Compare held-out errors',['A validation~0.41~.82','B validation~0.14~.28'],'compare','Lower validation error~B']],
  [['Drop the activation',['Activation~6','Drop probability~25%~.25'],'mask 0','Dropped result~0'],['Keep and rescale',['Activation~6','Keep probability~75%~.75'],'÷','Kept result~8'],['Find the expected value',['Dropped contribution~0','Kept contribution~0.75 × 8'],'+','Expected activation~6']],
  [['Add the skip',['Input x~2','Residual F(x)~0.4'],'+','Output~2.4'],['Differentiate the residual',['F′(x)~0.2x','Input x~2'],'substitute','Residual gradient~0.4'],['Include the direct path',['Skip gradient~1','Residual gradient~0.4'],'+','Total gradient~1.4']],
  [['Count valid output positions',['Input width~32','Kernel / stride~3 / 2','Padding~1'],'size','Width and height~16 × 16'],['Stack the filter outputs',['Output grid~16 × 16','Filters~16'],'stack','Output tensor~16 × 16 × 16'],['Count learnable weights',['Per filter~3 × 3 × 3 + 1','Filters~16'],'×','Trainable parameters~448']],
  [['Expand by stride',['Input width~8','Stride~2'],'(8−1) × 2','Spaced positions~14'],['Apply the border terms',['Padding correction~−2','Kernel correction~+4'],'combine','Net correction~+2'],['Compute the new width',['Spaced positions~14','Net correction~2'],'+','Output width~16']],
  [['Read the parent sets',['Root~A','Parent of B~A','Parent of C~B'],'factor','DAG~A → B → C'],['Multiply the local terms',['p(A)~prior','p(B∣A)~child B','p(C∣B)~child C'],'×','Joint~p(A,B,C)'],['Condition on the middle node',['Path~A → B → C','Observe~B'],'block','Remaining dependence~A ⟂ C ∣ B']],
 ],
 [
  [['Set the position',['First index~0','Frequency~any defined value'],'×','Wave argument~0'],['Evaluate the first pair',['Sine channel~sin(0)','Cosine channel~cos(0)'],'evaluate','First pair~[0, 1]'],['Repeat across channels',['Sine positions~0','Cosine positions~1'],'interleave','Position vector~[0, 1, 0, 1, …]']],
  [['Exponentiate the scores',['Key 1 score~0','Key 2 score~ln 3'],'exp','Weights~[1, 3]'],['Normalize the weights',['Weights~[1, 3]','Row sum~4'],'÷','Attention~[0.25, 0.75]'],['Mix the values',['First term~0.25 × 2','Second term~0.75 × 6'],'+','Attention output~5']],
  [['Compare the coordinates',['Query index~2','Key indices~1, 2, 3, 4'],'j ≤ i','Keep keys~1 and 2'],['Block future positions',['Key 3~−∞','Key 4~−∞'],'exp','Future weights~0 and 0'],['Normalize allowed scores',['Visible~1 and 2','Blocked~3 and 4'],'softmax','Attention rows read~Past + present']],
  [['Choose the two sequences',['Decoder length~3','Encoder length~6'],'assign','Queries / keys~3 / 6'],['Compare every query with the keys',['Score rows~3','Score columns~6'],'shape','Score matrix~3 × 6'],['Read the output length',['Queries~3','Values available~6 per query'],'mix','Output tokens~3']],
  [['Add self-loops',['Node 1 degree~1','Node 2 degree~2'],'+ 1','New degrees~2, 3'],['Find the normalization',['d̃₁~2','d̃₂~3'],'square root','Denominator~√6'],['Apply it to the edge',['Edge weight~1','Denominator~√6'],'÷','GCN coefficient~0.408~.408']],
  [['Weight each message',['First weight × value~0.25 × 2','Second weight × value~0.75 × 10'],'×','Contributions~0.50, 7.50'],['Read both contributions',['Neighbor 1~0.50~.0625','Neighbor 2~7.50~.9375'],'combine','Two weighted messages~Ready'],['Aggregate',['Small contribution~0.50','Large contribution~7.50'],'+','Updated feature~8.00']],
 ],
 [
  [['Integrate the density',['Density~2x','Support~[0, 1]'],'integrate','CDF~F(x) = x²'],['Set the uniform draw',['Uniform draw~0.36~.36','Target~F(x)'],'invert','Equation~x² = 0.36'],['Return a sample',['Equation~x² = 0.36','Valid support~[0, 1]'],'square root','Draw~0.60~.60']],
  [['Evaluate the envelope',['Target-to-proposal ratio~1.50','Envelope M~2.00'],'÷','Accept threshold~0.75~.75'],['Check the random draw',['Uniform draw~0.80~.80','Threshold~0.75~.75'],'compare','Draw exceeds threshold~Yes'],['Make the decision',['Acceptance needs~U ≤ 0.75','Observed U~0.80~.80'],'test','Proposal~Rejected']],
  [['Write the flow balance',['0 → 1 rate~0.20~.20','1 → 0 rate~0.30~.30'],'balance','At equilibrium~0.2π₀ = 0.3π₁'],['Normalize probabilities',['Flow balance~0.2π₀ = 0.3π₁','Total mass~π₀ + π₁ = 1'],'solve','Probability ratio~3 : 2'],['Read the stationary state',['State 0~0.60~.60','State 1~0.40~.40'],'verify','Mass after one step~[0.60, 0.40]']],
  [['Compare proposal directions',['Proposal~Symmetric','Forward / reverse~Equal'],'cancel','Proposal ratio~1'],['Compare target densities',['Candidate density~3','Current density~6'],'÷','Target ratio~0.50~.50'],['Cap the acceptance probability',['Ratio~0.50~.50','Upper bound~1~1'],'min','Accept probability~50%~.50']],
  [['Weight both densities',['Component 1~0.25 × 0.8','Component 2~0.75 × 0.2'],'×','Contributions~0.20, 0.15'],['Add the mixture density',['Component 1~0.20','Component 2~0.15'],'+','Mixture density~0.35'],['Normalize component 1',['Contribution~0.20','Total density~0.35'],'÷','Responsibility~57.1%~.571']],
  [['Count soft membership',['At x = 0~0.8~.8','At x = 10~0.2~.2'],'+','Effective count~1'],['Re-estimate the mean',['Weighted sum~0×0.8 + 10×0.2','Effective count~1'],'÷','Updated mean~2'],['Re-estimate the mixture weight',['Effective count~1','Observations~2'],'÷','Mixture weight~0.5~.5']],
 ],
 [
  [['Project the latent variation',['Loading W~[2, 0]ᵀ','Latent variance~1'],'outer product','Latent covariance~diag(4, 0)'],['Find the noise covariance',['Noise variance~1','Isotropic noise~Both dimensions'],'multiply','Noise covariance~diag(1, 1)'],['Add both sources',['Latent covariance~diag(4, 0)','Noise covariance~diag(1, 1)'],'+','Marginal covariance~diag(5, 1)']],
  [['Find posterior scale',['Loading W~2','Noise variance~1'],'W² + σ²','M~5'],['Compute posterior mean',['Centered x~3','W / M~2 / 5'],'×','Posterior mean~1.2'],['Compute posterior variance',['Noise variance~1','M~5'],'÷','Posterior variance~0.20~.20']],
  [['Add real and fake densities',['Real~0.30','Generated~0.10'],'+','Total density~0.40'],['Compute D*',['Real density~0.30','Total density~0.40'],'÷','Real probability~0.75~.75'],['Read the discriminator',['Real share~75%~.75','Generated share~25%~.25'],'compare','Optimal output~D* = 0.75']],
  [['Find the residual vector',['Input~[1, 3]','Reconstruction~[2, 1]'],'−','Residual~[−1, 2]'],['Square each residual',['First~−1','Second~2'],'square','Squared terms~[1, 4]'],['Accumulate the error',['First term~1','Second term~4'],'+','Squared error~5']],
  [['Read the posterior parameters',['Mean μ~1','Variance σ²~1'],'substitute','Squared mean~1'],['Compute the scale term',['Variance~1','Log variance~0'],'substitute','σ² − 1 − log σ²~0'],['Add the contributions',['Mean term~1','Scale term~0'],'× ½','KL~0.50 nats']],
  [['Read the observed bit',['Pixel~Off','Target x~0'],'select','Needed probability~1 − p'],['Find its probability',['Total mass~1','On probability~0.8~.8'],'−','Off probability~0.20~.2'],['Evaluate reconstruction loss',['Probability of x=0~0.20~.2'],'− log','Negative log likelihood~1.609']],
 ],
 [
  [['Map the base support',['Base z interval~[0, 1]','Mapping~2z + 3'],'transform','x support~[3, 5]'],['Get the inverse volume factor',['Forward derivative~2','Mapping~z = (x − 3)/2'],'invert','Inverse derivative~0.50'],['Transform the density',['Base density~1.00','Inverse factor~0.50'],'×','New density~0.50']],
  [['Undo the translation',['Observed y~11','Shift~3'],'−','Scaled input~8'],['Undo the scaling',['Scaled input~8','Forward scale~2'],'÷','Original x~4'],['Apply the density correction',['Forward scale~2'],'log','Forward log det~ln 2']],
  [['Scale the clean input',['x₀~3','Signal coefficient~0.80~.8'],'×','Clean contribution~2.4'],['Scale the injected noise',['ε~−1','Noise coefficient~0.60~.6'],'×','Noise contribution~−0.6'],['Combine signal and noise',['Signal~2.4','Noise~−0.6'],'+','Noisy sample xₜ~1.8']],
  [['Estimate the noise contribution',['Predicted ε~1','Noise coefficient~0.60~.6'],'×','Estimated noise~0.60'],['Subtract the noise',['Noisy sample xₜ~2.20','Estimated noise~0.60'],'−','Signal left~1.60'],['Undo signal scaling',['Signal left~1.60','Signal coefficient~0.80~.8'],'÷','Clean estimate~2.00']],
  [['Count the immediate payout',['Immediate reward~2','Discount~1~1'],'×','Contribution~2'],['Discount the later rewards',['Second~0 × 0.5','Third~8 × 0.25'],'+','Later contributions~2'],['Add immediate and later terms',['Immediate~2','Later~2'],'+','Discounted return~4']],
  [['Construct the SARSA target',['Reward~2','Discounted next Q~0.5 × 4'],'+','TD target~4'],['Find the prediction error',['TD target~4','Current Q~3'],'−','TD error~1'],['Move the estimate toward the target',['Current Q~3','Correction~0.2 × 1'],'+','Updated Q~3.2']],
 ],
];
const operationSymbols={focus:'↦',combine:'+',enclose:'⊂',stack:'↧',solve:'→',evaluate:'→',norm:'‖ · ‖',compare:'↔',substitute:'↳',derive:'→',mask:'⊙','mask 0':'⊙',interleave:'↔',assign:'↦',shape:'▦',mix:'Σ',factor:'∏',block:'⊣',square:'x²','square root':'√',eigenvectors:'→',min:'min',cancel:'⇄',balance:'⇄',verify:'✓',test:'?',invert:'↶',transform:'↦',update:'↑','outer product':'⊗',multiply:'×',choose:'→','twice':'∂²'};
let storyCurrent=0;
let storyTimer=null;
let storySpeed=1;
function dataTile(entry,kind='') {
  const [title,value,width]=entry.split('~');
  return '<div class="data-tile '+kind+'"><small>'+escapeHtml(title)+'</small><strong>'+escapeHtml(value)+'</strong>'
      +(width?'<i aria-hidden="true" style="--bar:'+Math.round(Number(width)*100)+'%"></i>':'')+'</div>';
}
function storyboardFrame(item,index) {
  const [m,n]=item.id.split('-').map(Number);
  const [heading,inputs,operation,output]=stories[m-1][n-1][index];
  const symbol=operationSymbols[operation]||operation;
  return '<h3 class="anim-stage-title">Step '+(index+1)+' · '+escapeHtml(heading)+'</h3><div class="anim-diagram"><div class="anim-inputs">'
    +inputs.map(raw=>dataTile(raw)).join('')+'</div><div class="anim-op"><span>'+escapeHtml(symbol)+'</span>'
    +(symbol===operation?'':'<small>'+escapeHtml(operation)+'</small>')+'</div>'+dataTile(output,'result')+'</div>';
}
function storyboardHtml(item) {
  return '<section class="panel anim-board"><div class="anim-board-head"><span class="eyebrow">Animated worked example</span><h2>'+escapeHtml(item.example)+'</h2><p class="sub">Play the calculation or move through it one step at a time.</p></div>'
    +'<div class="anim-stage" id="story-stage" aria-label="Worked example animation">'+storyboardFrame(item,0)+'</div>'
    +'<div class="story-transport"><div class="story-toolbar">'+iconButton('Previous step','story-move','-1','left',true)
    +button('Play steps','story-play','','primary sm','play')+iconButton('Next step','story-move','1','right')
    +'<label for="story-speed">Playback speed <select id="story-speed">'+optionsHtml([['0.65','0.65×'],['1','1×'],['1.5','1.5×']],storySpeed)+'</select></label></div>'
    +'<input type="range" id="story-scrubber" min="0" max="2" value="0" aria-label="Worked example step" aria-valuetext="Step 1 of 3">'
    +'<p id="story-narration" aria-live="polite">'+escapeHtml(item.steps[0])+'</p></div>'
    +'<details class="story-read-all"><summary>Read the full solution</summary><ol class="steps">'+item.steps.map(text=>'<li>'+escapeHtml(text)+'</li>').join('')+'</ol></details>'
    +'</section>';
}
function setStory(index) {
  const item=byLesson[route.id];
  storyCurrent=Math.max(0,Math.min(2,index));
  document.getElementById('story-stage').innerHTML=storyboardFrame(item,storyCurrent);
  document.getElementById('story-narration').textContent=item.steps[storyCurrent];
  const scrub=document.getElementById('story-scrubber');
  scrub.value=storyCurrent;
  scrub.setAttribute('aria-valuetext','Step '+(storyCurrent+1)+' of 3');
  document.querySelector('[data-action="story-move"][data-value="-1"]').disabled=storyCurrent===0;
  document.querySelector('[data-action="story-move"][data-value="1"]').disabled=storyCurrent===2;
  if(!storyTimer)stopStory();
}
function stopStory() {
  if(storyTimer!==null)clearInterval(storyTimer);
  storyTimer=null;
  const b=document.querySelector('[data-action="story-play"]');
  if(b)b.innerHTML=icon('play')+(storyCurrent===2?'Replay steps':'Play steps');
}
function playStory() {
  if(storyTimer!==null){stopStory();return;}
  if(storyCurrent===2)setStory(0);
  const b=document.querySelector('[data-action="story-play"]');
  b.innerHTML=icon('pause')+'Pause';
  storyTimer=setInterval(()=>{
    setStory(storyCurrent+1);
    if(storyCurrent===2)stopStory();
  },2400/storySpeed);
}
