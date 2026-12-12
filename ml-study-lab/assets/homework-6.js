lesson(6,'Monte Carlo & inverse CDF sampling',
 'Monte Carlo approximates an expectation using random draws. Inverse CDF sampling turns a uniform draw into a draw from a chosen distribution.',
 'For independent, identically distributed draws with finite variance, the sample mean has standard error proportional to 1/√N. To sample using a CDF, draw U uniformly on (0,1) and invert. For discrete distributions, choose the first value with cumulative probability at least U.',
 ['Eₚ[f(X)] ≈ (1/N)Σᵢ f(xᵢ),  xᵢ∼p','SE = SD(f(X))/√N for independent draws','X = F⁻¹(U),  U∼Uniform(0,1)'],
 'For density p(x)=2x on [0,1], obtain a sample from U=0.36.',
 ['Integrate the density to get F(x)=x².','Solve F(x)=0.36, choosing the root in [0,1].','x=0.6.'],
 'The inverse is applied to the cumulative distribution function. Applying it to the density gives a different operation.',
 ['1-6','6-2'],[
 ['Concept','How many independent draws are needed to halve the Monte Carlo standard error, all else fixed?',['Four times as many','Twice as many','Half as many','The original number'],'The error shrinks with the square root of sample count.','1/√(4N) is half of 1/√N.'],
 ['Calculation','If F(x)=x³ on [0,1], what sample corresponds to U=0.125?',['0.5','0.125','0.375','0.25'],'Solve x³=0.125.','0.5³=0.125.']]);
lesson(6,'Rejection & importance sampling',
 'A proposal distribution gives samples that are easier to draw. Rejection sampling keeps some draws. Importance sampling keeps draws and reweights their contributions.',
 'Rejection requires an envelope Mq(x)≥p(x). With normalized p and q, average acceptance is 1/M. Importance sampling replaces the target expectation with a proposal expectation weighted by p/q. When p is known only up to a constant, self-normalized weights are useful, with finite-sample bias in general.',
 ['Rejection accept if U ≤ p(x)/(Mq(x)), x∼q','Importance: Eₚ[f]=E_q[f(X)p(X)/q(X)]','Self-normalized estimate: Σᵢwᵢf(xᵢ)/Σᵢwᵢ'],
 'At a proposal draw x, the ratio p(x)/q(x) is 1.5 and M=2. Would a uniform draw of 0.80 be accepted?',
 ['Compute the acceptance threshold: 1.5/2=0.75.','Compare U=0.80 with 0.75.','Reject this draw.'],
 'The proposal must cover the relevant target support. Missing it cannot be fixed by weighting available samples.',
 ['6-1','6-4'],[
 ['Concept','How does standard importance sampling account for draws from a proposal rather than the target?',['Weight the integrand by the target-to-proposal density ratio','Discard every draw with target density below one','Use the proposal-to-target ratio','Give greater weight to every frequent proposal draw'],'The proposal probability should cancel inside the expectation.','Multiplying f by p/q under q gives the integral of f under p.'],
 ['Calculation','For normalized target and proposal with valid envelope M=5, what is the expected rejection-sampling acceptance rate?',['20%','5%','50%','80%'],'Integrate q(x) times the local acceptance probability over x.','∫q(x)p(x)/(5q(x))dx = 1/5.']]);
lesson(6,'Markov chains, stationarity & detailed balance',
 'A Markov chain moves between states. Its next-state probabilities depend on the current state. A stationary distribution keeps the same proportions after one update.',
 'Adopt row-stochastic notation: Pᵢⱼ means i→j and each row sums to one. Detailed balance makes the stationary flow in both directions along each edge equal. It is sufficient for stationarity. Finite irreducible, aperiodic chains converge to their unique stationary distribution.',
 ['p_next = pP,  π=πP,  Σᵢπᵢ=1','Detailed balance: πᵢPᵢⱼ=πⱼPⱼᵢ','Two states with switch rates a and b: π=(b/(a+b),a/(a+b)), a+b>0'],
 'The switch probabilities are P(0→1)=0.2 and P(1→0)=0.3. Find the stationary distribution.',
 ['At equilibrium, flow balance gives 0.2π₀=0.3π₁.','Use π₀+π₁=1.','π₀=0.6, π₁=0.4.'],
 'Detailed balance is sufficient for stationarity. Chains with circulating steady-state flow can be stationary without detailed balance.',
 ['6-4','8-5'],[
 ['Concept','What is valid for every row-stochastic transition matrix?',['Each row is a next-state distribution given the current state','Each column must sum to one','Every stationary distribution is uniform','Every stationary chain is reversible'],'The first index is the starting state.','A row includes all possibilities for the next state for a fixed current state.'],
 ['Calculation','If P(0→1)=0.10 and P(1→0)=0.30, what is the stationary probability of state 1?',['0.25','0.75','0.30','0.40'],'Solve π₀×0.10=π₁×0.30, with π₀+π₁=1.','π₁=0.10/(0.10+0.30)=0.25.']]);
lesson(6,'Metropolis–Hastings & Gibbs sampling',
 'MCMC makes dependent draws by moving around a space. Metropolis–Hastings proposes a move and may reject it. Gibbs updates variables using their full conditional distributions.',
 'Metropolis–Hastings corrects for proposal asymmetry by comparing both forward and reverse proposal densities. A symmetric proposal cancels these terms. In Gibbs sampling, a coordinate draw from its full conditional is accepted automatically. Poor mixing can leave many strongly correlated draws.',
 ['α(x,x′)=min(1, p(x′)q(x|x′)/(p(x)q(x′|x)))','Gibbs update: xᵢ ← draw from p(xᵢ|x₋ᵢ)','Reject an MH proposal by retaining the current sample'],
 'A symmetric proposal moves from a point of unnormalized density 6 to one of density 3. What is the acceptance probability?',
 ['Symmetry cancels the proposal factors.','The unknown target normalizer also cancels.','Use min(1,3/6)=0.5.'],
 'Rejected MH moves stay in the chain as repeated values. Dropping them generally changes the empirical distribution.',
 ['6-3','4-6'],[
 ['Concept','What distribution is used to update one variable in exact Gibbs sampling?',['Its full conditional given current values of the other variables','Its marginal distribution regardless of the chain state','A uniform distribution over all joint states','A proposal requiring a separate MH rejection step'],'Use the conditional defined by the current values of all other coordinates.','Drawing from the full conditional leaves the target invariant and needs no rejection.'],
 ['Calculation','For a proposal from x to y, p(y)/p(x)=2, q(y|x)=0.8 and q(x|y)=0.2. Find the MH acceptance probability.',['0.5','1','0.25','0.8'],'Multiply the target ratio by reverse over forward proposal density.','min(1,2×0.2/0.8)=0.5.']]);
lesson(6,'Gaussian mixtures & responsibilities',
 'A Gaussian mixture assumes each observation came from one of several Gaussian components. The component identity is hidden. A responsibility is its posterior probability for a particular observation.',
 'Each component contributes its prior weight times its Gaussian density at the observation. Sum those contributions for the mixture density, then divide each contribution by the sum for the responsibilities. A small prior can offset a high likelihood.',
 ['p(x)=Σₖπₖ N(x|μₖ,Σₖ)','rᵢₖ = πₖN(xᵢ|μₖ,Σₖ) / ΣⱼπⱼN(xᵢ|μⱼ,Σⱼ)','Σₖrᵢₖ=1 for each observation'],
 'The mixture weights are [0.25,0.75], and component densities at x are [0.8,0.2]. Find the responsibility of component 1.',
 ['Weighted contributions are 0.25×0.8=0.20 and 0.75×0.2=0.15.','Mixture density is 0.35.','r₁ = 0.20/0.35=4/7 ≈ 0.571.'],
 'Compare weighted densities. The largest unweighted density need not have the largest responsibility.',
 ['1-2','6-6','7-1'],[
 ['Concept','Which quantities sum to one across components for a fixed observation?',['Responsibilities','Unweighted Gaussian density values','Component variances','Distances to the component means'],'Look for the posterior distribution over hidden labels.','Each responsibility is a posterior component probability, and the components exhaust the possibilities.'],
 ['Calculation','Weights are [0.6,0.4]. At x the densities are [0.2,0.3]. What is the first responsibility?',['0.5','0.6','0.4','0.2'],'Compute the two weighted contributions.','Both products equal 0.12, so each explains half of the mixture density.']]);
lesson(6,'Expectation–maximization',
 'EM switches between estimating hidden assignments and fitting the parameters using those assignments. The data stay fixed through both steps.',
 'The E-step computes the posterior of latent variables under current parameters and therefore the expected complete-data log likelihood. The M-step maximizes that expectation. Exact EM does not decrease the observed-data likelihood, but can converge to a local optimum and can be sensitive to initialization.',
 ['Nₖ=Σᵢrᵢₖ;  πₖ←Nₖ/N','μₖ←Σᵢrᵢₖxᵢ/Nₖ','Σₖ←Σᵢrᵢₖ(xᵢ−μₖ)(xᵢ−μₖ)ᵀ/Nₖ'],
 'For observations 0 and 10, component 1 has responsibilities 0.8 and 0.2. Find its updated mean and mixture weight.',
 ['Effective count N₁=0.8+0.2=1.','Weighted mean = (0×0.8+10×0.2)/1=2.','Mixture weight = 1/2.'],
 'Use a component’s effective count Nₖ for its mean and covariance. Its mixture weight uses the total number of observations N.',
 ['6-5','7-5'],[
 ['Concept','Which computation belongs to the E-step for a Gaussian mixture?',['Compute responsibilities with the current parameters','Replace means with weighted averages','Update weights with effective counts','Recompute covariances around the new means'],'The E-step estimates missing component information.','It infers the posterior component probabilities with parameters fixed.'],
 ['Calculation','Four data points have responsibilities 0.8, 0.6, 0.4 and 0.2 for component 1. What is its updated mixture weight?',['0.5','2','0.25','0.8'],'Sum the responsibilities, then divide by the sample count.','N₁=2 and N=4, so π₁=0.5.']]);

