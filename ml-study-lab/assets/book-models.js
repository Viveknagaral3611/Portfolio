function bishopDot(a,b) {
  return a.reduce((sum,x,i)=>sum+x*b[i],0);
}
// Householder QR. The ridge penalty is represented by extra rows of sqrt(lambda) I.
function bishopLeastSquares(design,target,lambda) {
  const A=design.map(row=>[...row]),b=[...target],width=A[0].length;
  if(lambda>0) for(let j=0;j<width;j++) {
    A.push(Array.from({length:width},(_,k)=>k===j?Math.sqrt(lambda):0));
    b.push(0);
  }
  for(let k=0;k<width;k++) {
    const v=A.slice(k).map(row=>row[k]);
    const len=Math.hypot(...v);
    if(len<1e-14)throw new Error('Degenerate polynomial basis');
    v[0]+=(v[0]>=0?1:-1)*len;
    const norm=Math.hypot(...v);
    for(let i=0;i<v.length;i++)v[i]/=norm;
    for(let j=k;j<width;j++) {
      const scale=2*v.reduce((sum,x,i)=>sum+x*A[i+k][j],0);
      for(let i=0;i<v.length;i++)A[i+k][j]-=scale*v[i];
    }
    const s=2*v.reduce((sum,x,i)=>sum+x*b[i+k],0);
    for(let i=0;i<v.length;i++)b[i+k]-=s*v[i];
  }
  const weights=Array(width).fill(0);
  for(let k=width-1;k>=0;k--) {
    let value=b[k];
    for(let j=k+1;j<width;j++)value-=A[k][j]*weights[j];
    weights[k]=value/A[k][k];
  }
  return weights;
}
const bishopTruth=x=>.7*Math.sin(4.6*x)+.24*Math.cos(8.2*x)+.25*x;
const bishopFitNoise=[.16,-.19,.10,.05,-.13,.23,-.10,.03,-.15,.14];
const bishopTraining=Array.from({length:10},(_,i)=>{
  const x=-1+2*i/9;
  return [x,bishopTruth(x)+bishopFitNoise[i]];
});
const bishopValidation=Array.from({length:81},(_,i)=>{
  const x=-.99+1.98*i/80;
  return [x,bishopTruth(x)+.07*Math.sin(19*x+.2)];
});
function bishopCurveFit(degree,lambda) {
  const design=bishopTraining.map(([x])=>Array.from({length:degree+1},(_,i)=>x**i));
  const w=bishopLeastSquares(design,bishopTraining.map(([,y])=>y),lambda);
  const predict=x=>w.reduceRight((y,a)=>y*x+a,0);
  const rmse=data=>Math.sqrt(data.reduce((sum,[x,y])=>sum+(predict(x)-y)**2,0)/data.length);
  return {predict,train:rmse(bishopTraining),validation:rmse(bishopValidation),norm:Math.hypot(...w)};
}
const betaSequence=[0,1,1,0,1,1,1,0,1,0,1,1];
function bishopBetaState(count,prior) {
  const successes=betaSequence.slice(0,count).reduce((sum,x)=>sum+x,0);
  return {successes,failures:count-successes,a:prior+successes,b:prior+count-successes};
}
function bishopLogGamma(x) {
  // Lanczos approximation for positive arguments.
  if(x<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*x))-bishopLogGamma(1-x);
  const coefficients=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
  const z=x-1,t=z+7.5;
  const series=coefficients.reduce((sum,p,i)=>sum+p/(z+i+1),.99999999999980993);
  return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(series);
}
function bishopBetaPDF(x,a,b) {
  const logNorm=bishopLogGamma(a+b)-bishopLogGamma(a)-bishopLogGamma(b);
  return Math.exp(logNorm+(a-1)*Math.log(x)+(b-1)*Math.log1p(-x));
}
const bayesLineData=[[-.82,-.40],[.55,.95],[-.35,.19],[.17,.48],[.88,1.42],[.38,.57],[-.65,-.13],[.75,1.17]];
function bishopBayesLine(count,noise) {
  const beta=1/(noise*noise),data=bayesLineData.slice(0,count);
  let a=1,d=1,b=0,u=0,v=0;
  for(const [x,y] of data) {
    a+=beta;
    b+=beta*x;
    d+=beta*x*x;
    u+=beta*y;
    v+=beta*x*y;
  }
  const det=a*d-b*b, s00=d/det,s01=-b/det,s11=a/det;
  const mean=[s00*u+s01*v,s01*u+s11*v];
  const predict=(x,next=false)=>({mean:mean[0]+mean[1]*x,variance:Math.max(0,s00+2*x*s01+x*x*s11+(next?noise*noise:0))});
  return {data,mean,predict};
}
function bishopPositiveSolve(A,b) {
  const L=A.map(row=>row.map(()=>0));
  for(let i=0;i<A.length;i++)for(let j=0;j<=i;j++){
    let a=A[i][j];
    for(let k=0;k<j;k++)a-=L[i][k]*L[j][k];
    L[i][j]=i===j?Math.sqrt(a):a/L[j][j];
  }
  const c=Array(A.length).fill(0),x=Array(A.length).fill(0);
  for(let i=0;i<A.length;i++) {
    let s=b[i];for(let j=0;j<i;j++)s-=L[i][j]*c[j];
    c[i]=s/L[i][i];
  }
  for(let i=A.length-1;i>=0;i--) {
    let s=c[i];for(let j=i+1;j<A.length;j++)s-=L[j][i]*x[j];
    x[i]=s/L[i][i];
  }
  return x;
}
const bishopGPData=[[-.75,-.55],[-.53,.15],[-.27,.76],[-.13,.64],[.47,-.40],[.70,-.70],[.86,-.25]];
function bishopGP(length,noise,observe) {
  const points=observe?bishopGPData:[];
  if(!points.length)return {points,predict:(_x,next=false)=>({mean:0,variance:1+(next?noise*noise:0)})};
  const k=(x,z)=>Math.exp(-.5*((x-z)/length)**2);
  const K=points.map(([x],i)=>points.map(([z],j)=>k(x,z)+(i===j?noise*noise:0)));
  const alpha=bishopPositiveSolve(K,points.map(([,y])=>y));
  return {points,predict(x,next=false){
    const cross=points.map(([z])=>k(x,z));
    return {mean:bishopDot(cross,alpha),variance:Math.max(0,1-bishopDot(cross,bishopPositiveSolve(K,cross))+(next?noise*noise:0))};
  }};
}
const bishopMarginData=[[1.15,1],[.83,1],[.55,1],[.25,1],[-.30,1],[-1.15,-1],[-.83,-1],[-.55,-1],[-.25,-1],[.30,-1]];
function bishopMargin(C) {
  const ms=bishopMarginData.map(([x,y])=>x*y);
  const breaks=Array.from(new Set(ms.map(m=>1/m))).sort((a,b)=>a-b);
  const candidates=[0,...breaks];
  for(let j=0;j<=breaks.length;j++){
    const lo=breaks[j-1]??-Infinity, hi=breaks[j]??Infinity;
    const t=lo===-Infinity?hi-1:hi===Infinity?lo+1:(lo+hi)/2;
    const w=C*ms.reduce((sum,m)=>sum+(t*m<1?m:0),0);
    if(w>=lo&&w<=hi)candidates.push(w);
  }
  const hinge=w=>ms.reduce((sum,m)=>sum+Math.max(0,1-w*m),0);
  const objective=w=>.5*w*w+C*hinge(w);
  const w=candidates.reduce((best,current)=>objective(current)<objective(best)?current:best,candidates[0]);
  return {w,objective:objective(w),hinge:hinge(w),margin:w?1/Math.abs(w):Infinity,violations:ms.filter(m=>w*m<1-1e-8).length};
}
function bishopMeanField(rho,variance) {
  const det=1-rho*rho;
  return {ideal:det,kl:.5*(2*variance/det-2+Math.log(det)-2*Math.log(variance))};
}
const hmmSequences={
  burst:[0,0,1,1,1,0,1,0,0,0],
  noisy:[1,0,1,0,0,1,0,1,0,1],
  onset:[0,0,0,0,1,1,1,1,1,1],
};
function bishopHMM(observations,persistence,sensor) {
  const rec=observations.map(o=>o===1?[1-sensor,sensor]:[sensor,1-sensor]);
  const transition=[[persistence,1-persistence],[1-persistence,persistence]];
  const norm=x=>{const sum=x[0]+x[1];return x.map(v=>v/sum);};
  const forward=[],priors=[];
  for(let t=0;t<observations.length;t++){
    const prior=t===0?[.8,.2]:[0,1].map(j=>forward[t-1][0]*transition[0][j]+forward[t-1][1]*transition[1][j]);
    priors.push(prior);
    forward.push(norm(prior.map((v,i)=>v*rec[t][i])));
  }
  const backward=observations.map(()=>[1,1]);
  for(let t=observations.length-2;t>=0;t--){
    backward[t]=norm(transition.map(row=>row.reduce((sum,w,j)=>sum+w*rec[t+1][j]*backward[t+1][j],0)));
  }
  return {priors,forward,smooth:forward.map((row,t)=>norm(row.map((p,i)=>p*backward[t][i])))};
}
const boostDataset=[[-.91,-1],[-.72,-1],[-.44,1],[-.19,1],[.06,-1],[.31,1],[.61,1],[.91,-1]];
function bishopBoost(rounds) {
  let weights=boostDataset.map(()=>1/boostDataset.length);
  const history=[];
  const thresholds=[-1,...boostDataset.slice(1).map(([x],i)=>(boostDataset[i][0]+x)/2),1];
  for(let r=0;r<rounds;r++){
    let best;
    for(const threshold of thresholds)for(const polarity of [-1,1]){
      const predict=x=>polarity*(x>=threshold?1:-1);
      const error=boostDataset.reduce((sum,[x,y],i)=>sum+(predict(x)===y?0:weights[i]),0);
      if(!best||error<best.error-1e-12)best={threshold,polarity,predict,error};
    }
    if(best.error>=.5-1e-12)break;
    const error=Math.max(1e-12,best.error);
    const alpha=.5*Math.log((1-error)/error);
    const before=[...weights];
    weights=weights.map((w,i)=>w*Math.exp(-alpha*boostDataset[i][1]*best.predict(boostDataset[i][0])));
    const norm=weights.reduce((sum,w)=>sum+w,0);
    weights=weights.map(w=>w/norm);
    history.push({...best,alpha,before,after:[...weights]});
    if(best.error<1e-12)break;
  }
  const score=x=>history.reduce((sum,stump)=>sum+stump.alpha*stump.predict(x),0);
  const errors=history.length?boostDataset.filter(([x,y])=>(score(x)>=0?1:-1)!==y).length:null;
  return {history,weights,score,errors};
}
