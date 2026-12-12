academyTopic('States, actions, rewards, and policies', 'What makes learning to act different from learning to predict?',
 'An agent observes a state, chooses an action, and receives a reward along with the next state. A policy tells the agent which action to choose or how to sample one. An action may affect future states, so the best immediate reward need not lead to the best outcome.',
 [
  ['Observe','Current state s','read','Measurements the agent can use','A state for a Markov model contains enough information to describe the next transition given the action. A raw observation might omit information.'],
  ['Act','Policy π(a|s)','select','Action a','The action can change what the agent sees and what rewards it can collect later.'],
  ['Evaluate over time','Reward now and rewards later','discount and sum','Return G','A reward is a single feedback signal. A return combines future rewards, often discounting distant ones.']
 ],
 'Gₜ = Rₜ₊₁ + γRₜ₊₂ + γ²Rₜ₊₃ + ⋯',
 'The Markov property is a modeling assumption about state sufficiency. If position alone cannot predict motion, add velocity or a history representation. Discounting provides a mathematical and practical way to emphasize nearer rewards, but it also changes which behaviors are optimal.',
 'For a controller, define the reward using the actual target and operating constraints. A proxy reward may encourage behavior that raises the score without meeting the engineering objective.',
 ['Which term in the return has discount factor 1?', ['The very next reward','The second future reward','Only the reward at the end of the episode'], 'The first reward in the return uses γ⁰.'],
 ['scope/rl','Watch an agent trade off near and distant rewards']);
academyTopic('Value functions and the Bellman relationship', 'How can you reuse estimates about future states?',
 'A value predicts future return. State value V(s) describes how much return you expect starting at s and following a policy. Action value Q(s,a) fixes the first action and follows the policy afterward. The Bellman relationship splits return into the next reward and the value of what follows.',
 [
  ['Start now','State s · action a','transition','Reward r and next state s′','A stochastic environment can lead to multiple outcomes for the same state and action.'],
  ['Split the return','Immediate r · later V(s′)','r + γV(s′)','One-step target','This uses an estimate for the return from the next state, rather than expanding all future rewards one by one.'],
  ['Average or optimize','Possible outcomes and actions','take expectation','Policy value or greedy action','An evaluation backup averages over a fixed policy. An optimality backup chooses a maximizing action where appropriate.']
 ],
 'Qπ(s,a)=E[r+γVπ(s′)|s,a];  Vπ(s)=Σₐπ(a|s)Qπ(s,a)',
 'With a known model you can compute expected backups for planning. Without one, sample transitions and learn values from experience. Bootstrapping reuses imperfect estimates and can improve sample efficiency, while requiring care about convergence.',
 'If a controller can either save energy now or avoid a costly event later, a value backup represents the future consequence that an immediate-reward rule misses.',
 ['What does Qπ(s,a) fix that Vπ(s) averages over?', ['The first action','Every future state','The immediate reward value'], 'Qπ starts with a chosen action. Vπ averages the action values under π.'],
 ['scope/rl','Animate Bellman sweeps and follow the greedy policy']);
academyTopic('TD learning, SARSA, and Q-learning', 'Which next action do you use to form a training target?',
 'Temporal-difference learning compares a current estimate to a one-step target based on real experience plus a next-state estimate. In SARSA, use the actual next action selected by the policy. In Q-learning, use the highest estimated next action value in the target.',
 [
  ['Observe transition','s, a, r, s′','choose under policy','Actual next action a′','During learning, the agent may explore and take an action that is not currently greedy.'],
  ['Choose the target','Reward and next-state action values','bootstrap','SARSA uses Q(s′,a′)','The Q-learning target instead uses maxₐQ(s′,a), even if another action was actually taken. A terminal state has no future contribution.'],
  ['Update the old estimate','Target − current estimate','multiply by η','New Q(s,a)','The difference is the TD error. This update changes the value for the visited state–action pair in the tabular case.']
 ],
 'SARSA: Q(s,a) ← Q(s,a)+η[r+γQ(s′,a′)−Q(s,a)];  Q-learning substitutes maxₐQ(s′,a)',
 'The behavior policy determines which transitions are seen. The target policy determines which behavior the update values. These coincide in ordinary on-policy SARSA and can differ in off-policy Q-learning. Exploration is still needed to supply experience for actions the greedy policy initially avoids.',
 'Compare policies under the actual exploratory behavior as well as under greedy execution. They can have different failure rates even when their greedy actions look similar.',
 ['The agent explores and chooses a low-valued next action. Which algorithm uses that lower value in its target?', ['SARSA','Q-learning','Either one always uses the maximum'], 'SARSA uses the chosen next action. Q-learning uses the maximum over candidate actions.'],
 ['lab/sarsa','Change the update size and inspect the TD target']);
academyTopic('Policy gradients and exploration', 'Can you improve decisions without a table of Q values?',
 'A policy can be a model whose outputs are probabilities of actions. A policy-gradient method adjusts those probabilities using the returns from actions it sampled. Exploration lets the agent discover alternatives rather than repeating the action currently favored by its estimates.',
 [
  ['Collect an episode','Actions sampled from πθ','interact','States, actions, and rewards','Sampling records what the agent actually tried and what followed from it.'],
  ['Assign credit','Compute return from each step','compare','A learning signal per action','If using a baseline, above-baseline returns increase the preference for the selected action locally and below-baseline returns can decrease it.'],
  ['Update policy parameters','Return signal × gradient of log policy','adjust','New action probabilities','An actor updates the policy. A critic, when present, supplies a learned value estimate to reduce variance or improve the update signal.']
 ],
 'REINFORCE direction uses (Gₜ−b(sₜ))∇θ log πθ(aₜ|sₜ), with γᵗ for a start-state discounted objective.',
 'An action-independent state baseline can reduce variance without changing the expected policy gradient. Entropy bonuses can encourage exploration. Learning curves should be compared across seeds, and a policy should be evaluated on fresh episodes or conditions after training.',
 'In real experiments, explore in a representative simulator when possible, then evaluate whether the policy transfers to different dynamics and measurement noise.',
 ['What does the actor represent in a standard actor–critic method?', ['The policy that chooses actions','The simulator’s transition law','The reward history on its own'], 'The actor chooses actions. The critic estimates a value or a related learning signal.'],
 ['lab/returns','Compare immediate and delayed rewards']);
