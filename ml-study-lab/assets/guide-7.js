academyTopic('Generative learning and GANs', 'How can a model produce examples that do not appear in the dataset?',
 'A generative model tries to capture a distribution, so it can produce plausible new samples. A GAN turns a random vector into a generated example. A second model, the discriminator, learns to distinguish real from generated examples. The generator uses that feedback to improve.',
 [
  ['Start with noise','Random vector z','generator G','Generated example','Different draws of z are meant to produce different samples.'],
  ['Give feedback','Real examples + generated examples','discriminator D','Real/fake scores','The discriminator learns where the generated distribution differs from the real distribution.'],
  ['Update both players','Discriminator gradient','train generator','More plausible samples','A generator might still concentrate on a few plausible outputs. This loss of diversity is called mode collapse.']
 ],
 'For fixed G, D*(x)=p_data(x)/[p_data(x)+p_G(x)] wherever the denominator is positive.',
 'In the ideal equilibrium matching data and generated distributions, the optimal discriminator returns 0.5 on their shared support. Observing a 0.5 score in practice is weaker evidence: the discriminator may simply be undertrained. GANs generally do not provide tractable pointwise model likelihoods.',
 'When judging generated fields, inspect both plausible individual outputs and variation across many samples. Quantitative coverage and physical constraints can reveal errors absent from a few images.',
 ['Generated samples all look realistic, but they cover only one of three modes in the training data. What failed?', ['Diversity or mode coverage','The model necessarily memorized every example','The samples can no longer be represented as vectors'], 'Quality of one mode does not guarantee the distribution covers the others.'],
 ['lab/gan','Move generated mass between two modes']);
academyTopic('Autoencoders, VAEs, and the ELBO', 'What makes a latent space usable for sampling?',
 'An autoencoder compresses an input and tries to reconstruct it. A variational autoencoder, or VAE, adds a probability model. Its encoder returns a distribution of latent codes for each input. During training, a decoder learns to reconstruct from these codes, and a penalty encourages the distributions to be close to a common prior.',
 [
  ['Encode','Observed input x','encoder','Latent mean μ and scale σ','Each input gives a distribution over codes, rather than a single point.'],
  ['Sample differentiably','ε ~ standard normal','z = μ + σε','A differentiable latent draw','Randomness comes from ε. For a given draw, gradients can still flow through μ and σ.'],
  ['Balance two terms','Reconstruction and prior fit','maximize ELBO','A usable generative model','Reconstruction rewards retaining information. The KL term penalizes a posterior that diverges from the chosen prior.']
 ],
 'ELBO = E_q[log p(x|z)] − KL(q(z|x) ‖ p(z));  log p(x) − ELBO = KL(q(z|x) ‖ p(z|x))',
 'The last KL uses the model’s true posterior, which is often intractable. The training KL instead compares the approximate posterior with the chosen prior. Too much regularization or an overly strong decoder can lead to a latent code that carries little information about x.',
 'A Bernoulli decoder fits genuinely binary outcomes. A Gaussian likelihood with fixed variance gives squared-error reconstruction up to a constant and scale for real-valued data.',
 ['Why use ε independent of encoder parameters in z=μ+σε?', ['It leaves a differentiable path from z to μ and σ','It removes all randomness from z','It forces every latent code to equal μ'], 'The random draw stays fixed during a local gradient calculation while μ and σ can change.'],
 ['lab/vae','Compare a latent posterior with its prior']);
academyTopic('Normalizing flows and density changes', 'How do you stretch a distribution without losing probability?',
 'A normalizing flow transforms a sample from a simple distribution using an invertible function. The transformation can stretch one region and compress another. The same probability mass occupies more or less volume, so its density changes.',
 [
  ['Sample from a base','z ∼ Uniform(0,1)','x=2z+3','Samples on [3,5]','The original interval has unit width. The new interval has width two.'],
  ['Correct the density','Base density 1 · Stretch 2','divide by stretch','Density 0.5','The new area is width 2 × density 0.5 = 1. This preserves total probability mass.'],
  ['Compose learned transformations','Several invertible steps','sum log-volume corrections','A tractable log likelihood','Each step adds its own correction at the point entering that step.']
 ],
 'log pₓ(x)=log p_z(z)−log|det J_f(z)|, with x=f(z)',
 'An affine coupling layer scales and shifts one block conditioned on the other. The Jacobian is triangular in a suitable coordinate ordering, so the determinant is cheap. The conditioner itself need not be invertible. In a standard bijective flow the base and data dimensions match.',
 'Check how the data were preprocessed before comparing likelihoods. Rescaling units changes a continuous density, so include the corresponding Jacobian correction if appropriate.',
 ['If an invertible map locally triples the volume, what happens to the density there?', ['It is divided by three','It is multiplied by three','It remains the same'], 'A fixed mass spread across three times the volume has one-third the density.'],
 ['lab/flow','Stretch the distribution and verify its area']);
academyTopic('Diffusion, forward noise and reverse generation', 'How can learning to remove noise generate a sample?',
 'Diffusion training adds a controlled amount of noise to a clean example. The model sees the noisy result and the current noise level. In a common setup it learns to predict the injected noise. To generate, start from noise and repeatedly use the learned model inside a reverse sampler.',
 [
  ['Corrupt a known example','Clean x₀ + Gaussian ε','mix at step t','Noisy sample xₜ','A noise schedule controls how much information about x₀ remains.'],
  ['Learn from supervised targets','xₜ and timestep t','predict the noise','Compare to ε','The training algorithm knows the noise it added, so it can use it as a target.'],
  ['Generate from noise','Approximate Gaussian start','repeat reverse steps','A generated sample','In generation, training examples are not available to clean up. The scheduler uses model predictions to update the sample at each step.']
 ],
 'xₜ = √ᾱₜ x₀ + √(1−ᾱₜ)ε;  noise-prediction loss = E‖ε−εθ(xₜ,t)‖²',
 'The forward noising chain and learned reverse sampler are two different processes. A predicted clean image from one noisy step is an estimate. A DDPM sampler uses timestep-dependent coefficients and can inject fresh randomness, while other samplers can use deterministic trajectories.',
 'The scatter demo illustrates the forward corruption of a known shape. Slide it backward to review the known trajectory. Actual generation needs the learned reverse model because the clean shape is unknown.',
 ['In common ε-prediction training, where does the target noise come from?', ['The same random draw used to construct the noisy training input','An unknown real-world measurement','A discriminator’s probability output'], 'The training code sampled the noise before constructing xₜ, so the target is available.'],
 ['lab/diffusion','Watch a simple shape dissolve as noise grows']);

