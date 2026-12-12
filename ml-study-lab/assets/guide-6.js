academyTopic('Monte Carlo and importance weights', 'How can random draws answer a deterministic question?',
 'Averages over many random draws can estimate an expected value. This is Monte Carlo. Instead of calculating a difficult integral exactly, sample from a distribution and average the function of interest. Variation across repeated draws is part of the estimate.',
 [
  ['Choose what to estimate','Expected cost E[f(X)]','sample','Start with draws from p','If x is a load condition, f(x) could be the deflection predicted under that condition.'],
  ['Compute the running average','f(x₁), …, f(xₙ)','average','Estimated expectation','For independent samples with finite variance, standard error typically shrinks like 1/√n.'],
  ['Use an easier proposal if needed','Samples from proposal q','reweight by p/q','Approximate the same expectation','q needs support where your target contribution is nonzero. Very uneven weights can leave you with a low effective sample size.']
 ],
 'Eₚ[f] ≈ (1/N)Σ f(xᵢ), xᵢ∼p;  importance version uses (p(xᵢ)/q(xᵢ))f(xᵢ)',
 'If you know a CDF F, inverse-CDF sampling changes a uniform draw u to x=F⁻¹(u). Rejection sampling changes the density by accepting some proposal draws. Importance sampling keeps draws and changes their weights. These are different ways to connect an easy proposal to a desired distribution.',
 'Simple random sampling may miss rare but expensive failure conditions. A proposal can visit those regions more often, with weights that restore the desired prevalence.',
 ['How many independent draws are typically needed to cut Monte Carlo standard error in half?', ['Four times as many','Twice as many','Half as many'], 'Because error scales as 1/√n, reducing it by two requires multiplying n by four.'],
 ['lab/binomial','Visualize the probability of repeated trial outcomes']);
academyTopic('Markov chains and MCMC', 'How do many small moves produce samples from a target?',
 'A Markov chain updates a state using the current state and a transition rule. A stationary distribution is one whose total probability mass remains unchanged after a step. MCMC designs transitions so that the desired distribution is stationary and the chain can explore it.',
 [
  ['Move between states','Current state x','propose','Candidate x′','A proposal can be easy to sample even when the target density is complicated.'],
  ['Correct the move','Target density and forward/reverse proposal','accept or keep','Next state','Metropolis–Hastings may reject the candidate. Record the repeated current state when it does.'],
  ['Estimate after exploration','Dependent chain states','average','Target expectation estimate','Autocorrelation reduces the amount of independent information. Compare chains and inspect mixing before trusting an estimate.']
 ],
 'Stationarity πP=π;  MH acceptance=min(1, [p(x′)q(x|x′)]/[p(x)q(x′|x)])',
 'Detailed balance is sufficient for stationarity. A chain also needs appropriate exploration properties to converge from its starting state. Gibbs sampling draws from the full conditional of a coordinate. Its successive samples can still be highly correlated.',
 'Starting two chains on opposite sides of a suspected multimodal posterior helps reveal when they have not crossed between modes.',
 ['An MH proposal is rejected. What is the next recorded state?', ['The current state again','The proposed state','No state is recorded, so the rejection disappears'], 'A rejection is a self-transition. Dropping it generally changes the empirical distribution of states.'],
 ['lab/markov','Animate probability mass through a chain']);
academyTopic('Mixtures and expectation–maximization', 'How can a model fit groups when the labels are unknown?',
 'A mixture model says each observation came from one of several components, though you do not directly see which one. A responsibility is the model’s probability that a particular component generated an observation. EM alternates between estimating responsibilities and refitting the parameters.',
 [
  ['Initialize','Two means, component spreads, and weights','predict','Plausible components','Different starting choices can lead to different final fits.'],
  ['E-step','Current model and a data point','condition','Soft memberships','Multiply each component density at that point by its weight and normalize across components.'],
  ['M-step','Soft memberships across the data','refit','Updated means and weights','A component mean is a weighted average. The memberships act as fractional counts instead of assigning each point to exactly one cluster.']
 ],
 'rᵢₖ = πₖ pₖ(xᵢ)/Σⱼπⱼpⱼ(xᵢ);  μₖ = Σᵢrᵢₖxᵢ/Σᵢrᵢₖ',
 'With exact updates, EM does not decrease the observed-data likelihood. It can settle at local optima. For an unconstrained Gaussian mixture, a component can also collapse around a point and drive likelihood unbounded. Regularized covariances or constrained widths prevent that specific degeneracy.',
 'Do not label clusters as separate physical regimes just because the model found two components. Compare memberships to controlled operating conditions or independent measurements.',
 ['Which quantities sum to one across components for a single data point?', ['Posterior responsibilities','The component densities evaluated at the point','The distances to component means'], 'The responsibilities are probabilities over the possible hidden component for that observation.'],
 ['lab/em','Watch E-steps and M-steps move the components']);
academyTopic('PCA, latent coordinates, and reconstruction', 'Can a smaller set of numbers represent a large field?',
 'Principal component analysis finds directions that capture the most variation in centered data. Project onto a few directions to obtain a short code. You can reconstruct an approximation by using those projected coordinates and restoring the mean.',
 [
  ['Center the observations','Data matrix and training mean','subtract','Variations around the mean','Mean subtraction makes PCA describe changes around a common reference.'],
  ['Project','Covariance eigenvectors','keep leading directions','Latent coordinates','The first direction preserves the most variance among unit-length directions. Later directions are orthogonal to the previous ones.'],
  ['Reconstruct','Coordinates × modes','add mean','Approximate field','Low-rank reconstruction keeps the chosen directions. Discarded modes explain what the short code left out.']
 ],
 'z = Uₖᵀ(x−μ);  x̂ = μ + Uₖz;  PPCA: cov(x)=WWᵀ+σ²I',
 'For centered data, leading PCA modes minimize squared reconstruction error among rank-k orthogonal projections. POD in engineering often uses the same SVD idea, with an inner product and weighting selected for the physical domain. PPCA adds a latent Gaussian model plus isotropic measurement noise.',
 'For displacement fields, use the coordinate and mesh weighting appropriate to the quantity you care about. Validate errors near high-gradient regions that low-energy modes can still affect.',
 ['In a standard PCA reconstruction, what does adding one more principal component do to training-set squared reconstruction error?', ['It cannot increase the error','It always makes the error exactly zero','It increases the error because more noise is introduced'], 'The old projection remains available as a special case, and the added orthogonal direction can explain additional variance.'],
 ['lab/projection','Rotate the basis and watch the residuals']);

