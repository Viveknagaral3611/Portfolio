academyTopic('What is machine learning?', 'How can a computer guess an answer you did not give it?',
 'A model is a rule that turns an input into a prediction. In machine learning, you adjust that rule using examples. Suppose you want to predict the deflection of a plate. You have inputs such as force and thickness and a target, the deflection observed for that particular plate.',
 [
  ['One example','Force 50 N · Thickness 2 mm','observed','Deflection 0.4 mm','The known answer is called the target or label. Collect multiple input–target pairs so the model can see how the answer changes.'],
  ['Learn from examples','Many forces and thicknesses','fit','A rule with adjustable settings','The rule could be as simple as a line. Its adjustable settings are called parameters. Training chooses parameter values that make the rule fit the data.'],
  ['Make a prediction','A new force and thickness','apply','Estimated deflection','At prediction time, only the input is available. The estimated answer may be wrong, so evaluation uses examples whose true answers are known.']
 ],
 'prediction = model(input; parameters)',
 'A dataset is a set of examples sampled from a process. The model is one choice of function class. Training selects one member of that class, typically by minimizing an average loss. You cannot assume an accurate rule outside the ranges and conditions your evaluation actually covers.',
 'In an engineering dataset, each simulation case can be one example. Force, material, and geometry are features. A displacement field can be the target, even though it contains many values.',
 ['Which item is a target when training a model to predict deflection?', ['The measured deflection','The applied force','The model’s adjustable slope'], 'The target is the quantity the model is asked to predict. Force is an input and the slope is learned.'],
 ['lab/regression','Explore a model you can change']);
academyTopic('What kind of learning problem is this?', 'What changes when you remove the answers or let the model act?',
 'Supervised learning uses known answers. Unsupervised learning looks for structure in observations without supplied labels for the structure of interest. Self-supervised learning gets training targets from the data itself. Reinforcement learning learns decisions from rewards that arrive after actions.',
 [
  ['Supervised','Image + known defect label','predict','Defect probability','A known target tells you which prediction to reward. Regression predicts a quantity and classification predicts a category or category probability.'],
  ['Unsupervised / self-supervised','Many unlabeled measurements','discover','Groups or representations','Clustering can uncover groups. A self-supervised task can hide part of a measurement and use the hidden portion as its target.'],
  ['Reinforcement learning','State → action → next state','earn','Rewards over time','A good action may only pay off later. The agent also changes the data it receives by choosing new actions.']
 ],
 'Supervised: (input, target) · Unsupervised: inputs · RL: (state, action, reward, next state)',
 'A model architecture and a learning objective are separate choices. A neural network can be a classifier, an autoencoder, or a policy. Even within one architecture, the data and objective determine which behavior the weights learn.',
 'To predict a fluid pressure field from operating conditions, use supervised learning if you have matched conditions and fields. To identify flow regimes from unlabeled measurements, start with exploratory clustering.',
 ['You have vibration traces with no fault labels and want to discover recurring patterns. Which problem does this initially resemble?', ['Unsupervised learning','Binary supervised classification','Reinforcement learning'], 'You are looking for structure in the traces. There is no supplied class label or sequence of agent actions.'],
 ['lab/mixture','Explore overlapping groups']);
academyTopic('The training loop', 'How does a wrong prediction change a model?',
 'Training repeats three ideas. Make a prediction, measure how bad it is with a loss, and adjust the model to make that loss smaller. One adjustment is an update. One pass through all the training examples is an epoch.',
 [
  ['Predict','Current model + example','compute','Predicted value: 6','Suppose the model estimates 6 and the known answer is 4. The prediction depends on the current parameter values.'],
  ['Measure error','Prediction 6 · Target 4','square error','Loss: (6−4)² = 4','A loss converts a mistake into a score. Squaring makes positive and negative errors count equally and penalizes larger misses more.'],
  ['Improve the model','Current loss + parameters','update','Change that reduces average loss','Loss gives a score. Its derivatives tell us how the score responds to individual changes in the model. You will see that process inside a network later.']
 ],
 'training loop: predict → calculate loss → calculate gradients → update parameters',
 'The loss on one example may fall while loss on another rises. Batch training averages contributions across examples. The optimizer aims to reduce the overall objective, which can include a penalty on the parameters as well as prediction error.',
 'Compare a new predictor to a simple baseline before deciding how much the added complexity helps. A useful first baseline for a numeric target is the training-set mean.',
 ['A batch contains 10 examples and training has 100 examples. How many updates are in one epoch if every batch is used once?', ['10','1','100'], 'Ten batches of ten examples make one full pass through the data.'],
 ['lab/descent','Watch updates change a parameter']);
academyTopic('Train, tune, and test', 'How do you catch a model that memorized the examples?',
 'Hide some examples before training. Use training data to fit parameters, validation data to choose what works, and test data for the final independent check. Generalization means doing well on new examples from the conditions you intend to use.',
 [
  ['Training set','Fit the weights','optimize','Parameters','The algorithm can see these inputs and targets during training.'],
  ['Validation set','Compare candidate models','choose','Architecture or settings','Use held-out validation examples to select a learning rate, stopping point, or model. Repeated choices can adapt to this set too.'],
  ['Test set','Fresh examples','measure','Final performance estimate','Keep the test set away from model and preprocessing decisions. Group related examples before splitting so near-duplicates cannot leak across sets.']
 ],
 'split by the unit that must generalize → fit preprocessing on training only → score held-out data',
 'Leakage happens when information unavailable at prediction time affects the model. Standardization from all splits is one example. Randomly splitting overlapping windows from a single experiment is another. Models can also fail under distribution shift even when a clean in-distribution test looks good.',
 'For displacement fields, hold out entire simulations or material/geometry groups if that is how you intend to deploy the model. Splitting pixels from the same field would test a much easier problem.',
 ['To predict results for a new wind-tunnel run, which split best limits leakage when adjacent frames are highly correlated?', ['Hold out entire runs','Randomly mix all frames before splitting','Use every tenth frame from every run as test data'], 'If all frames from a test run stay together, nearby frames from that run cannot appear in training.'],
 ['practice','Practice the basics']);

