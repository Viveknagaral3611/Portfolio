lesson(8,'Change of variables & flow likelihoods',
 'A normalizing flow learns an invertible transformation from a simple base distribution. The density changes when the transformation stretches or compresses space.',
 'If x=f(z), evaluate the base density at the inverse z and multiply by the absolute inverse Jacobian determinant. Equivalently, subtract the forward log-determinant. Log-determinants add across composed steps, evaluated at each step’s input.',
 ['x=f(z);  z=f⁻¹(x)','p_x(x)=p_z(f⁻¹(x)) |det J_(f⁻¹)(x)|','log p_x(x)=log p_z(z)−log |det J_f(z)|'],
 'Take z uniform on [0,1] and x=2z+3. Find the density of x within its interior support.',
 ['The support moves to [3,5].','The forward derivative is 2 and inverse derivative is 1/2.','p_x(x)=1×1/2=0.5 over (3,5).'],
 'Invertible transformations can reverse orientation. The absolute value keeps the Jacobian correction nonnegative.',
 ['1-6','8-2','7-5'],[
 ['Concept','Why does the density typically drop when a forward flow locally expands volume?',['The same probability mass occupies a larger volume','The base samples receive a smaller count after the inverse','The Jacobian is always negative for expansions','The transformation deletes part of the probability mass'],'Compare the volume of a small patch before and after the map.','The local density is mass per volume and the absolute forward Jacobian is the volume multiplier.'],
 ['Calculation','Suppose z is uniform on [0,1] and x=4−4z. What is p_x(2)?',['0.25','4','−0.25','1'],'Use the absolute value of the inverse derivative.','The inverse derivative is −1/4, so density is 1×1/4.']]);
lesson(8,'Affine coupling & tractable Jacobians',
 'A coupling layer leaves one block of variables fixed and uses it to scale and shift the other. The fixed block makes the inverse easy to calculate.',
 'With a split into a and b, use functions of a to get s and t. Exponentiating s prevents zero scale. The Jacobian is block triangular, so its determinant uses just the diagonal. Alternate the unchanged block between layers to transform all coordinates.',
 ['yₐ=xₐ;  y_b=x_b⊙exp(s(xₐ))+t(xₐ)','x_b=(y_b−t(yₐ))⊙exp(−s(yₐ))','Forward log |det J| = Σᵢ sᵢ(xₐ)'],
 'The changed block is scalar with y_b=2x_b+3. Invert y_b=11 and obtain the forward log-determinant.',
 ['Subtract the shift: 11−3=8.','Divide by scale, giving x_b=4.','The forward log-determinant is log 2.'],
 'The conditioner networks producing s and t do not themselves need to be invertible. The full coupling transformation is invertible.',
 ['8-1','7-4'],[
 ['Concept','Why are off-diagonal conditioner derivatives cheap to handle in a coupling log-determinant?',['The Jacobian is block triangular, so they do not affect its determinant','They are always exactly zero','They cancel the scale for every component','Their arithmetic mean is one'],'For a triangular matrix use the diagonal entries.','One split stays fixed and the other is scaled elementwise, giving a tractable triangular determinant.'],
 ['Calculation','A coupling layer scales its changing coordinates by 2 and 3. What is its forward log absolute determinant?',['ln 6','ln 5','6','1/6'],'Multiply the two diagonal scales before taking the log.','ln 2+ln 3=ln 6.']]);
lesson(8,'Forward diffusion & noise prediction',
 'Forward diffusion progressively replaces a clean example with noise. A model learns to estimate the noise in a noisy example and uses that information to reverse the process.',
 'Let βₜ be step noise variance, αₜ=1−βₜ and ᾱₜ their cumulative product. The forward marginal lets you construct xₜ in one operation. Train by randomly sampling t and ε and comparing εθ(xₜ,t) against the injected ε.',
 ['q(xₜ|xₜ₋₁)=N(√αₜ xₜ₋₁, βₜI)','xₜ = √ᾱₜ x₀ + √(1−ᾱₜ)ε,  ε∼N(0,I)','Noise prediction objective: E‖ε−εθ(xₜ,t)‖²'],
 'Let x₀=3, ᾱₜ=0.64 and ε=−1. Find xₜ for these scalar values.',
 ['Signal coefficient is √0.64=0.8.','Noise coefficient is √0.36=0.6.','xₜ=(0.8)(3)+(0.6)(−1)=1.8.'],
 'ᾱₜ is a product across steps. The coefficients in a noisy sample are square roots of ᾱₜ and 1−ᾱₜ.',
 ['6-1','7-5','8-4'],[
 ['Concept','In the usual ε-prediction diffusion objective, what is the training target?',['The sampled noise used to create xₜ','The timestep t itself','The estimated data density','A discriminator’s real/fake value'],'The training procedure already knows the random value it added.','The network output is compared with the exact sampled ε for the constructed noisy example.'],
 ['Calculation','If α₁=0.9 and α₂=0.8, what is the forward variance in q(x₂|x₀)?',['0.28','0.72','0.20','0.30'],'Find the cumulative product before taking its complement.','ᾱ₂=0.9×0.8=0.72, so variance is 1−0.72=0.28.']]);
lesson(8,'Reverse diffusion & sample generation',
 'At generation time, start with noise. The reverse model repeatedly estimates which part of the current input should be removed, gradually revealing structure.',
 'The model conditions its prediction on the current sample and timestep. Use the scheduler’s reverse update to combine that prediction with the current sample. An ancestral DDPM sampler can inject fresh Gaussian noise at intermediate steps. Other samplers can be deterministic.',
 ['x̂₀ = (xₜ − √(1−ᾱₜ) εθ(xₜ,t))/√ᾱₜ','Generation typically starts x_T∼N(0,I) and iterates t=T,…,1'],
 'A noisy scalar is xₜ=2.2 with ᾱₜ=0.64 and estimated ε=1. Find x̂₀.',
 ['Noise estimate contributes √0.36×1=0.6.','Subtract it: 2.2−0.6=1.6.','Divide by √0.64=0.8, giving x̂₀=2.'],
 'A direct clean estimate from one timestep is a prediction. The reverse sampler uses it or the noise estimate as part of a scheduled update.',
 ['8-3','7-3'],[
 ['Concept','What is the usual starting point for generating an unconditional DDPM sample?',['A draw from a standard Gaussian','A clean training image','A sampled class posterior','A decoded deterministic PCA code'],'The end of the forward process is designed to resemble a simple noise distribution.','The learned reverse process starts from a Gaussian noise sample and progressively denoises it.'],
 ['Calculation','Let ᾱₜ=0.36, xₜ=1.4 and predicted ε=1. Compute x̂₀.',['1','0.6','2.33','3.67'],'The signal and noise coefficients are 0.6 and 0.8.','(1.4−0.8)/0.6=1.']]);
lesson(8,'RL setup, policies & discounted return',
 'An agent sees a state, chooses an action and receives a reward as its environment changes. A policy chooses actions to obtain high reward over time.',
 'An MDP describes states, actions, transition probabilities and rewards, with the current state sufficient for predicting the next transition given the action. A policy can specify probabilities over actions. Discounting makes later rewards contribute less when γ<1.',
 ['π(a|s) = probability of action a at state s','Gₜ = Rₜ₊₁+γRₜ₊₂+γ²Rₜ₊₃+⋯','Gₜ = Rₜ₊₁+γGₜ₊₁'],
 'An episode gives the next three rewards 2, 0 and 8. Find the return at γ=0.5.',
 ['The immediate reward contributes 2×1=2.','The second contributes 0×0.5=0.','The third contributes 8×0.25=2, for total Gₜ=4.'],
 'The very next reward has a coefficient of one. Save the first factor of γ for the following reward.',
 ['6-3','8-6'],[
 ['Concept','Which quantity describes a stochastic policy?',['A probability distribution over actions for each state','A probability distribution over states for each reward','The sum of all future rewards for a fixed episode','The environment’s transition distribution after an action'],'The policy controls choices available to the agent.','π(a|s) assigns action probabilities conditional on a state.'],
 ['Calculation','The next rewards are 1, −2 and 4, then the episode ends. Find the return for γ=0.5.',['1','2','0','3'],'Keep the signs and use powers 0, 1 and 2.','1+0.5(−2)+0.25(4)=1.']]);
lesson(8,'Value functions, Bellman, REINFORCE & SARSA',
 'A value estimates future return. V answers for a state under a policy. Q answers for a state and a specified first action. A greedy policy chooses the largest estimated Q.',
 'The Bellman relation separates the immediate reward from expected future value. REINFORCE uses sampled returns to adjust the policy directly. SARSA is on-policy temporal-difference control and bootstraps from the next action actually selected by the policy. Q-learning uses a max over next actions as its target.',
 ['Vπ(s)=Σₐπ(a|s)Qπ(s,a);  Qπ(s,a)=Eπ[R+γVπ(S′)|s,a]','Greedy action = argmaxₐ Q(s,a)','REINFORCE direction: Gₜ∇log πθ(Aₜ|Sₜ) (with γᵗ for the start-state discounted objective)','SARSA: Q←Q+η[R+γQ(S′,A′)−Q(S,A)]'],
 'In SARSA, Q(s,a)=3, observed reward is 2, the chosen next action’s Q is 4, γ=0.5 and η=0.2. Find the update.',
 ['Target is 2+0.5×4=4.','TD error is 4−3=1.','New Q = 3+0.2×1=3.2.'],
 'The SARSA target uses the next action selected by the behavior policy. Q-learning uses the largest available next-action value.',
 ['8-5','3-3'],[
 ['Concept','What distinguishes ordinary SARSA from Q-learning in their bootstrap targets?',['SARSA uses the next chosen action; Q-learning uses the maximum next-action value','SARSA uses the maximum; Q-learning uses the chosen next action','SARSA uses the full episode return; Q-learning uses only immediate reward','SARSA uses no reward; Q-learning always omits discounting'],'Decode the final A in state–action–reward–state–action.','SARSA bootstraps from Q(S′,A′) for the next actual action. Q-learning bootstraps from maxₐQ(S′,a).'],
 ['Calculation','A policy chooses actions with probabilities [0.25,0.75] and values Q(s,·)=[8,4]. What is Vπ(s)?',['5','6','8','4'],'Use a policy-weighted average.','0.25×8+0.75×4=5.']]);

