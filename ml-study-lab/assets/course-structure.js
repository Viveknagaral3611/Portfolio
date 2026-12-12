const groups = [
  {name:'Foundations', color:'#0c765f', tint:'#dff3e9'},
  {name:'Deep learning', color:'#6041a6', tint:'#eee8fc'},
  {name:'Probabilistic & generative models', color:'#a45723', tint:'#fff0e3'},
];
const modules = [
  {n:1, group:0, icon:'dice', title:'Probability & estimation', short:'Probability', desc:'Reason about uncertain data and estimate the distributions behind it.', deps:[], next:[2,6], flow:[['Observe','Identify the events, observations and possible outcomes.'],['Model','Choose a discrete mass function or a continuous density.'],['Condition','Update with Bayes’ rule or marginalize unknown outcomes.'],['Estimate','Fit parameters with likelihood or estimate a density directly.']]},
  {n:2, group:0, icon:'chart', title:'Regression & classification', short:'Regression & classification', desc:'Predict a number or choose a class, then evaluate the decision.', deps:[1], next:[3], flow:[['Represent','Create features or basis functions from the inputs.'],['Predict','Produce a real number, a score or a class probability.'],['Fit','Minimize squared error or cross-entropy.'],['Evaluate','Use held-out errors, confusion metrics or ROC curves.']]},
  {n:3, group:1, icon:'network', title:'Neural networks & optimization', short:'Neural networks', desc:'Build a network, compute its gradients and see how the weights learn.', deps:[2], next:[4,5], flow:[['Forward pass','Multiply by weights, add biases and apply nonlinear activations.'],['Loss','Measure the difference between the prediction and the target.'],['Backward pass','Use the chain rule to send sensitivities back through the network.'],['Update','Apply the optimizer to the gradients, then run the next batch.']]},
  {n:4, group:1, icon:'layers', title:'CNNs, regularization & graphical models', short:'CNNs & regularization', desc:'Make models generalize, work with grids and express conditional independence.', deps:[1,3], next:[5,7], flow:[['Input grid','Start with a spatial field, such as a displacement map.'],['Convolve','Apply shared weights to local neighborhoods.'],['Reduce or expand','Pool for lower resolution or upsample for dense prediction.'],['Generalize','Check validation behavior and tune regularization.']]},
  {n:5, group:1, icon:'share', title:'Transformers & graph neural networks', short:'Transformers & GNNs', desc:'Learn how tokens and graph nodes combine information from one another.', deps:[3,4], next:[8], flow:[['Embed','Represent each token or node as a vector.'],['Compare','Compute query–key scores or choose graph neighbors.'],['Aggregate','Mix values using attention or normalized graph messages.'],['Predict','Read out token-level, node-level or whole-graph outputs.']]},
  {n:6, group:2, icon:'shuffle', title:'Sampling, Markov chains & EM', short:'Sampling & EM', desc:'Estimate expectations and fit models when some information is hidden.', deps:[1], next:[7,8], flow:[['Initialize','Assign mixture weights, means and covariances.'],['E-step','Find soft component assignments for each observation.'],['M-step','Re-estimate parameters using the assignments as weights.'],['Check & repeat','Check the observed likelihood and iterate until stable.']]},
  {n:7, group:2, icon:'box', title:'PPCA, GANs & autoencoders', short:'Latent-variable models', desc:'Compress data, learn structured latent variables and generate new examples.', deps:[4,6], next:[8], flow:[['Encode','Map each input to a latent code or a posterior distribution.'],['Sample','For a VAE, use z = μ + σ ⊙ ε to pass gradients through sampling.'],['Decode','Predict the observations from the code.'],['Train','Combine reconstruction with KL for a VAE. A standard autoencoder uses reconstruction.']]},
  {n:8, group:2, icon:'orbit', title:'Flows, diffusion & reinforcement learning', short:'Flows, diffusion & RL', desc:'Transform densities, learn to denoise and choose actions that pay off over time.', deps:[5,6,7], next:[], flow:[['Start with data','Take a clean training example x₀.'],['Add noise','Sample a timestep and use its schedule to form xₜ.'],['Learn the noise','Train εθ(xₜ,t) to estimate the injected noise.'],['Generate','Start from noise and iterate the learned reverse process.']]},
];
const lessons = [];
const questions = [];
function lesson(module, title, simple, detail, formula, example, steps, trap, refs, quiz) {
  const number = lessons.filter(item => item.module === module).length + 1;
  const id = module + '-' + number;
  lessons.push({id, module, title, simple, detail, formula, example, steps, trap, refs});
  quiz.forEach(([kind, prompt, options, hint, solution], index) => {
    questions.push({id:id+'q'+(index+1), lesson:id, module, kind, prompt, options, hint, solution});
  });
}
