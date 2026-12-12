const moreDemos = {
  binomial:{name:'Binomial trial outcomes',desc:'Ten independent parts each fail with probability p. Change p to shift the distribution of the number of failures.',control:'Failure probability p',min:.05,max:.95,step:.05,value:.25,unit:''},
  kde:{name:'Kernel density bandwidth',desc:'Six measurements lie in two clusters. Each measurement contributes a Gaussian kernel. The curve is their average density.',control:'Bandwidth h',min:.10,max:1.50,step:.05,value:.30,unit:''},
  softmax:{name:'Softmax competition',desc:'Class A has score 0. Class C has score 1.5. Change the score for B and see every class probability update.',control:'Score for class B',min:-4,max:5,step:.1,value:.5,unit:''},
  roc:{name:'Classification threshold and ROC',desc:'Apply a threshold to four defect scores and four good-part scores. The marked point moves along the ROC curve as you change the threshold.',control:'Positive decision threshold',min:0,max:1,step:.02,value:.50,unit:''},
  activation:{name:'Activation functions at one input',desc:'Move along ReLU, sigmoid and tanh together. The markers give the output of each activation at the same preactivation.',control:'Preactivation z',min:-4,max:4,step:.1,value:0,unit:''},
  gradient:{name:'How gradients shrink with depth',desc:'Each layer has a local derivative of 0.8. Change the number of layers between the loss and a parameter to see the cumulative derivative.',control:'Layers traversed',min:1,max:20,step:1,value:5,unit:''},
  dropout:{name:'Inverted dropout masks',desc:'Four activations start at [1, 2, 3, 4]. Change the keep probability and see which units survive under a fixed set of uniform draws.',control:'Keep probability q',min:.15,max:1,step:.05,value:.60,unit:''},
  pooling:{name:'Max pooling windows',desc:'A 2×2 kernel with stride 2 pools a 4×4 grid. Move across the four windows and see each maximum appear in its output position.',control:'Window number',min:1,max:4,step:1,value:1,unit:''},
  positions:{name:'Sinusoidal positional encoding',desc:'Two sine–cosine pairs encode position using two frequencies with d=4. Move the position to see its four encoding channels.',control:'Token position',min:0,max:40,step:1,value:4,unit:''},
  causal:{name:'Causal attention mask',desc:'Move the query to a new token. Teal cells show accessible keys and crossed cells show future keys blocked before softmax.',control:'Query position',min:1,max:6,step:1,value:3,unit:''},
  em:{name:'EM mixture fitting',desc:'Step through EM for two unit-variance Gaussians. The data stay fixed while responsibilities, mixing weights and means update.',control:'EM iterations',min:0,max:10,step:1,value:0,unit:''},
  projection:{name:'PCA and reconstruction error',desc:'Rotate a candidate one-dimensional axis through centered 2D samples. Lines to the axis show the residuals from projection.',control:'Axis angle (degrees)',min:0,max:180,step:2,value:0,unit:'°'},
  gan:{name:'GAN mode coverage',desc:'Real samples are split equally between two modes. Move generated mass from right to left and see how the best discriminator responds.',control:'Generated mass on left mode',min:0,max:100,step:5,value:30,unit:'%'},
  sarsa:{name:'SARSA update step',desc:'Current Q is 3. Reward 2 and the chosen next-action value 4 at γ=0.5 give a target of 4. Adjust the learning rate to see how far Q moves.',control:'Learning rate η',min:0,max:1,step:.05,value:.2,unit:''},
};
const demoTips = {
  bayes:'Try a prior below 5%. Watch how a small number of true defects competes with alerts from the much larger group of good parts.',
  gaussian:'Cross zero to flip the direction of the long axis. At zero, both axes have equal width.',
  regression:'The squared residuals reach zero at slope 2. The vertical segments show their unsquared lengths.',
  descent:'Below η=0.5, the iterates approach from the same side. Between 0.5 and 1 they alternate sides with shrinking error.',
  convolution:'Try stride 1 and then 3. The kernel footprint is the same size, but the set of centers changes.',
  attention:'A higher score shifts more weight toward the value 6. At a score of zero, the output is their mean.',
  graph:'Node 5 needs at least four rounds to receive any signal from node 1.',
  mixture:'At x=0 the components have equal responsibility. Farther to one side, the nearer component dominates.',
  markov:'Mass moves every round even as the total probability of each state settles toward its stationary value.',
  vae:'The two densities coincide at μ=0. Try ±2 to see that the same separation gives the same KL.',
  flow:'Doubling the support width halves the density, keeping the area under the curve at one.',
  diffusion:'Watch the ring dissolve as the signal coefficient falls. The dots use the same illustrative noise draws at each step.',
  returns:'Set γ=0, then γ=1. The return moves from the next reward alone to the undiscounted sum.',
  binomial:'At p=0.5 the distribution is symmetric. Toward p=1, the mass moves toward ten failures.',
  kde:'A narrow bandwidth makes local peaks visible. Increasing it can blend the two groups into one apparent mode.',
  softmax:'Raise the score of B. The other two probabilities fall even though their own logits stay fixed.',
  roc:'Watch the false-positive and true-positive rates change as a score crosses the threshold. Tied scores would cross together.',
  activation:'Near zero, compare how abruptly ReLU changes slope with the smooth sigmoid and tanh curves.',
  gradient:'Compare one layer with twenty. Backpropagation multiplies local factors, making even a modest attenuation compound.',
  dropout:'Decreasing q makes fewer units survive and scales each survivor by a larger factor.',
  pooling:'The output position follows the window. Only its largest input value is carried forward.',
  positions:'The slower sine–cosine pair changes only a little over these positions. Each pair encodes the same position at a different frequency.',
  causal:'The first query sees one key. The last can use the entire sequence. Every future key has zero attention weight for its query.',
  em:'At iteration zero both means start close to the center. Each E-step and M-step can move them toward their respective clusters.',
  projection:'Look for the angle with the smallest total squared residual, near the main direction of the point cloud.',
  gan:'Set the generated left mass to 50%. Both optimal discriminator outputs become 0.5 because the distributions match.',
  sarsa:'With η=0, Q stays at the old estimate. With η=1, it moves all the way to the bootstrap target.',
};
function sampleSoftmax(scores) {
  const max=Math.max(...scores);
  const weights=scores.map(x=>Math.exp(x-max));
  const total=weights.reduce((sum,x)=>sum+x,0);
  return weights.map(x=>x/total);
}
function binomialMasses(n,p) {
  const out=[(1-p)**n];
  for(let k=1;k<=n;k++)out.push(out[k-1]*(n-k+1)/k*p/(1-p));
  return out;
}
function fitToyMixture(iterations) {
  const data=[-3.1,-2.7,-2.2,-1.8,-1.4,1.5,2.2,2.5,3.2];
  let means=[-.55,.55], weight=.5, responsibilities=[];
  for(let index=0;index<=iterations;index++){
    responsibilities=data.map(x=>{
      const a=weight*Math.exp(-.5*(x-means[0])**2),b=(1-weight)*Math.exp(-.5*(x-means[1])**2);
      return a/(a+b);
    });
    if(index===iterations)break;
    const left=responsibilities.reduce((a,b)=>a+b,0);
    means=[data.reduce((sum,x,i)=>sum+x*responsibilities[i],0)/left,
      data.reduce((sum,x,i)=>sum+x*(1-responsibilities[i]),0)/(data.length-left)];
    weight=left/data.length;
  }
  return {data,means,weight,responsibilities};
}
function drawExtraDemo(key,v,g) {
  const {ctx,w,h,x0,x1,y0,y1,purple,teal,rust,soft,strong,line,ink,axes,bars,path,dot,write,plot}=g;
  const px=(value,low,high)=>x0+(x1-x0)*(value-low)/(high-low);
  const py=(value,low,high)=>y0-(y0-y1)*(value-low)/(high-low);
  const sigmoid=x=>1/(1+Math.exp(-x));
  const gaussian=x=>Math.exp(-.5*x*x)/Math.sqrt(2*Math.PI);
  switch(key){
    case 'binomial':{
      const mass=binomialMasses(10,v);
      bars(mass,mass.map((_,i)=>String(i)),.67,[teal],false);
      const peak=mass.indexOf(Math.max(...mass));
      return 'Mean failures: '+(10*v).toFixed(1)+' out of 10. Most likely count: '+peak+'.';
    }
    case 'kde':{
      const samples=[-2.1,-1.85,-1.5,1.0,1.4,1.95];
      const density=x=>samples.reduce((sum,u)=>sum+gaussian((x-u)/v)/v/samples.length,0);
      axes();
      samples.forEach(u=>plot(x=>gaussian((x-u)/v)/v/samples.length,-4,4,0,.86,line));
      plot(density,-4,4,0,.86,teal);
      samples.forEach(x=>dot(px(x,-4,4),y0,rust,2.7));
      write('measurement x',w*.5,y0+17);
      return 'Bandwidth '+v.toFixed(2)+'. Estimated density at x=0: '+density(0).toFixed(3)+'.';
    }
    case 'softmax':{
      const values=sampleSoftmax([0,v,1.5]);
      bars(values,['Class A','Class B','Class C'],1,[teal,purple,rust]);
      return 'p(A), p(B), p(C) = '+values.map(x=>(x*100).toFixed(1)+'%').join(', ')+'.';
    }
    case 'roc':{
      const positive=[.94,.82,.64,.28],negative=[.76,.51,.24,.12];
      const rates=threshold=>[negative.filter(x=>x>=threshold).length/4,positive.filter(x=>x>=threshold).length/4];
      const point=([fpr,tpr])=>[px(fpr,0,1),py(tpr,0,1)];
      const cuts=[1,...[...positive,...negative].sort((a,b)=>b-a),0];
      axes();
      path([point([0,0]),point([1,1])],line,1);
      path(cuts.map(cut=>point(rates(cut))),teal,2.3);
      const [fpr,tpr]=rates(v),[x,y]=point([fpr,tpr]);
      dot(x,y,rust,6);write('FPR',x1-6,y0+17);write('TPR',x0-4,y1-4,ink,'left');
      return 'False-positive rate: '+(100*fpr).toFixed(0)+'% · True-positive rate: '+(100*tpr).toFixed(0)+'%';
    }
    case 'activation':{
      const types=[[x=>Math.max(0,x),teal,'ReLU'],[sigmoid,purple,'Sigmoid'],[x=>Math.tanh(x),rust,'Tanh']];
      axes();
      path([[px(0,-4,4),y1],[px(0,-4,4),y0]],line,1);
      path([[x0,py(0,-1.2,4.2)],[x1,py(0,-1.2,4.2)]],line,1);
      types.forEach(([fn,color,label],i)=>{
        plot(fn,-4,4,-1.2,4.2,color);
        dot(px(v,-4,4),py(fn(v),-1.2,4.2),color,4.3);
        write(label,x0+(x1-x0)/3*(i+.5),y0+17,color);
      });
      return 'ReLU '+types[0][0](v).toFixed(2)+' · Sigmoid '+sigmoid(v).toFixed(2)+' · Tanh '+Math.tanh(v).toFixed(2);
    }
    case 'gradient':{
      const ratio=.8**v;
      axes();
      path(Array.from({length:21},(_,i)=>[px(i,0,20),py(.8**i,0,1)]),purple,2.5);
      path([[px(v,0,20),py(ratio,0,1)],[px(v,0,20),y0]],rust,1.3);
      dot(px(v,0,20),py(ratio,0,1),rust,5);
      write('layers traversed',w*.53,y0+16);
      return 'Gradient retained: '+(ratio*100).toFixed(2)+'% of the original.';
    }
    case 'dropout':{
      const draws=[.14,.43,.71,.91],a=[1,2,3,4];
      const mask=draws.map(u=>u<v),after=a.map((x,i)=>mask[i]?x/v:0);
      bars(after,['Unit 1','Unit 2','Unit 3','Unit 4'],7.5,mask.map(x=>x?purple:line));
      return 'Mask: ['+mask.map(Number).join(', ')+'] · Rescale factor: '+(1/v).toFixed(2)+'.';
    }
    case 'pooling':{
      const grid=[[1,7,2,3],[4,5,8,1],[1,4,2,6],[9,3,5,7]];
      const values=[7,8,9,7];
      const cell=Math.min(29,(w-45)/6,(h-39)/4);
      const x=(w-6*cell-12)/2,y=(h-4*cell)/2;
      grid.forEach((row,i)=>row.forEach((a,j)=>{
        const chunk=Math.floor(i/2)*2+Math.floor(j/2)+1;
        ctx.fillStyle=chunk===v?strong:soft;
        ctx.fillRect(x+j*cell,y+i*cell,cell-2,cell-2);
        write(String(a),x+(j+.5)*cell-1,y+(i+.62)*cell);
      }));
      values.forEach((a,i)=>{
        const left=x+4*cell+12+(i%2)*cell,top=y+cell+Math.floor(i/2)*cell;
        ctx.fillStyle=i===v-1?strong:soft;ctx.fillRect(left,top,cell-2,cell-2);
        write(i<v?String(a):'·',left+cell/2-1,top+.62*cell);
      });
      return 'Window '+v+' of 4 → maximum '+values[v-1]+'.';
    }
    case 'positions':{
      const types=[[Math.sin,teal],[Math.cos,purple],[x=>Math.sin(x/100),rust],[x=>Math.cos(x/100),ink]];
      axes();types.forEach(([fn,col])=>{
        plot(fn,0,40,-1.13,1.13,col);
        dot(px(v,0,40),py(fn(v),-1.13,1.13),col,3.4);
      });
      write('token position',w*.51,y0+16);
      return 'PE('+v+') = ['+types.map(([fn])=>fn(v).toFixed(2)).join(', ')+'].';
    }
    case 'causal':{
      const side=Math.min(26,(w-35)/6,(h-37)/6);
      const left=(w-side*6)/2+4,top=23;
      for(let i=0;i<6;i++)for(let j=0;j<6;j++){
        const allowed=j<=i,current=v===i+1;
        ctx.fillStyle=allowed?(current?strong:soft):line;
        ctx.fillRect(left+j*side,top+i*side,side-2,side-2);
        if(!allowed&&current){write('×',left+(j+.5)*side-1,top+(i+.66)*side,ink);}
      }
      for(let i=0;i<6;i++){
        write(String(i+1),left+(i+.5)*side,top-5);
        write(String(i+1),left-10,top+(i+.67)*side,i===v-1?teal:ink);
      }
      return 'Query '+v+' sees '+v+' of 6 keys. '+(6-v)+' future keys are masked.';
    }
    case 'em':{
      const {data,means,weight,responsibilities}=fitToyMixture(v);
      axes();
      plot(x=>weight*gaussian(x-means[0]),-4,4,0,.45,teal);
      plot(x=>(1-weight)*gaussian(x-means[1]),-4,4,0,.45,purple);
      plot(x=>weight*gaussian(x-means[0])+(1-weight)*gaussian(x-means[1]),-4,4,0,.45,ink);
      data.forEach((x,i)=>dot(px(x,-4,4),y0,responsibilities[i]>.5?teal:purple,3));
      means.forEach((x,i)=>dot(px(x,-4,4),py((i===0?weight:1-weight)*gaussian(0),0,.45),i===0?teal:purple,4.1));
      write('measurement x',w*.51,y0+16);
      return 'Means: '+means.map(x=>x.toFixed(2)).join(', ')+' · Left weight: '+(weight*100).toFixed(1)+'%.';
    }
    case 'projection':{
      const points=[[-2.7,-1.9],[-1.8,-1.6],[-1.2,-.4],[-.7,-.65],[.7,.65],[1.2,.4],[1.8,1.6],[2.7,1.9]];
      const angle=v*Math.PI/180,ux=Math.cos(angle),uy=Math.sin(angle),scale=Math.min(w,h)/7.8;
      const toScreen=([x,y])=>[w/2+x*scale,h/2-y*scale];
      path([[x0,h/2],[x1,h/2]],line,1);path([[w/2,y1],[w/2,y0]],line,1);
      path([toScreen([-3.1*ux,-3.1*uy]),toScreen([3.1*ux,3.1*uy])],purple,2);
      let residual=0;
      points.forEach(([x,y])=>{
        const along=x*ux+y*uy,q=[along*ux,along*uy];
        residual+=(x-q[0])**2+(y-q[1])**2;
        path([toScreen([x,y]),toScreen(q)],rust,1.1);
        dot(...toScreen([x,y]),teal,3.6);dot(...toScreen(q),purple,2.3);
      });
      return 'Sum of squared reconstruction errors: '+residual.toFixed(2)+'.';
    }
    case 'gan':{
      const f=v/100,dl=.5/(.5+f),dr=.5/(1.5-f);
      bars([.5,f,.5,1-f],['Real L','Fake L','Real R','Fake R'],1,[teal,purple,teal,purple]);
      return 'Optimal discriminator · Left: '+dl.toFixed(2)+' · Right: '+dr.toFixed(2)+'.';
    }
    case 'sarsa':{
      const next=3+v;
      bars([3,next,4],['Before','Updated','Target'],4.7,[purple,teal,rust]);
      return 'Updated Q = 3 + '+v.toFixed(2)+' × (4 − 3) = '+next.toFixed(2)+'.';
    }
  }
}
