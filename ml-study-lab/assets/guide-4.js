academyTopic('One neuron, from inputs to output', 'What does a neuron actually compute?',
 'A neuron multiplies each input by a weight, adds those products and a bias, and applies an activation function. A weight controls how strongly an input contributes. A bias moves the threshold so it is not fixed at zero.',
 [
  ['Multiply each connection','x=[2,1] · w=[0.5,−1]','elementwise','Products [1,−1]','The positive connection adds one. The negative connection subtracts one.'],
  ['Add and shift','1 − 1 · bias b=1','sum','Preactivation z=1','The terms cancel before the bias. The bias alone makes this neuron activate.'],
  ['Apply an activation','z=1','sigmoid','Output ≈ 0.731','For a binary output neuron, sigmoid converts the raw value into a probability-like output. A hidden layer can use tanh or ReLU instead.']
 ],
 'z = Σᵢwᵢxᵢ+b;  a=activation(z)',
 'With sigmoid and a cutoff of 0.5, the decision boundary is wᵀx+b=0. Changing weights rotates the boundary, while changing the bias shifts it for fixed weights. Hidden neurons reuse the same weighted-sum operation to create useful intermediate features.',
 'In the studio, choose AND and select architecture “Single neuron.” Compare [1,0] and [1,1] while watching each edge and the output threshold.',
 ['If one input is exactly zero, what contribution does its weight make to the preactivation?', ['Zero','The weight itself','The bias'], 'That connection contributes w×0, while the bias is added separately.'],
 ['network/single','Open a single neuron']);
academyTopic('Hidden layers and XOR', 'Why isn’t a single straight line enough?',
 'AND and OR can be separated by a line in a two-input plot. XOR means exactly one input is on. Its positive points sit at opposite corners, so no single line separates the classes. Nonlinear hidden units can build more than one boundary and combine them.',
 [
  ['Plot the task','(0,0) and (1,1) are negative','arrange','(0,1) and (1,0) are positive','Color the two opposite corners positive. Try drawing one line that leaves both positives on the same side and both negatives on the other.'],
  ['Create intermediate features','x₁+x₂ · Two thresholds','activate','One unit reacts at 1, another at 2','In a conceptual threshold network, one hidden unit can recognize at least one input on, while another recognizes both inputs on.'],
  ['Combine features','At least one ON and not both ON','read out','XOR','The output can give the first feature a positive weight and the second a negative weight. This constructs a band between two thresholds.']
 ],
 'Two affine layers collapse into one if there is no nonlinear activation between them.',
 'Nonlinear layers can bend or partition the feature space. ReLU networks are piecewise affine, while tanh is smooth. A model class able to represent a function can still fail to find suitable weights due to optimization, initialization, or inadequate examples.',
 'Run XOR first with a single neuron, then use the two-neuron hidden layer. Compare the learned probability map over input space and the loss on the same four training examples.',
 ['What happens if you stack affine layers with no nonlinear activation?', ['The resulting transform is still affine','The layers can always solve XOR','The output becomes a probability automatically'], 'Composing affine maps gives another affine map, regardless of the number of layers.'],
 ['network/xor','See XOR with and without hidden layers']);
academyTopic('Backpropagation without skipping steps', 'How does the loss tell an early weight what to change?',
 'During a forward pass, each node saves the value it computed. During backpropagation, each node applies a local derivative and passes the loss sensitivity backward. At branches, contributions from different downstream paths add.',
 [
  ['Forward','x=2 · w=0.5 · z=wx','evaluate','z=1 · Loss ½(z−3)²=2','This small example uses a linear output so the chain rule is easy to follow.'],
  ['Backward to the score','Loss ½(z−3)²','differentiate','dL/dz=z−3=−2','Changing z a little changes the loss at rate −2. The minus sign says an increase in z lowers the loss locally.'],
  ['Backward to the weight','dL/dz=−2 · dz/dw=x=2','multiply','dL/dw=−4','The weight affects z, and z affects the loss. Multiply the two sensitivities along that path.']
 ],
 'For sigmoid + binary cross-entropy: δ_out=p−y;  δ_hidden=w_out δ_out × activation′(z_hidden)',
 'The weight gradient on an edge is the input activation times the receiving node’s error signal. A bias has a multiplier of one. Reverse-mode autodiff does this efficiently for a scalar objective and many parameters. Backprop computes derivatives, while the optimizer decides how to use them.',
 'Use “Trace one pass” in the studio and step back from loss to output and hidden layers. Click an edge to see its weight, the single-example gradient and the batch gradient.',
 ['For a local edge with input activation zero, what is its single-example weight-gradient contribution?', ['Zero','Always one','Always the receiving neuron’s bias'], 'The local gradient is input activation multiplied by the receiving error signal.'],
 ['network','Trace real forward and backward calculations']);
academyTopic('Train, inspect, and debug a network', 'Why can training become slow or unstable?',
 'Training updates all weights together using gradients. A tiny learning rate crawls. An overly large one can overshoot. Deep layers may also receive small gradients when many local derivatives multiply, or larger gradients when several layers amplify them.',
 [
  ['Start with meaningful inputs','Features in different units','scale and initialize','Comparable starting ranges','Check the units and spread of your inputs before assuming the optimizer is at fault.'],
  ['Observe the updates','Loss · Gradients · Predictions','monitor','Training behavior','A falling batch loss only confirms better training fit. Flat loss can come from saturation, a poor learning rate, broken gradients, or an unsuitable model.'],
  ['Change one thing','Learning rate or activation','rerun','Compare against the same baseline','Control the dataset, starting weights, and split to isolate what made a difference.']
 ],
 'batch gradient = mean of example gradients;  gradient descent: θ ← θ − ηg',
 'Tanh derivatives are 1−a², so saturated units pass almost no gradient. ReLU has slope one on its active side, but zero on its negative side. Initialization, residual connections, normalization and optimizer choices help control how signals and derivatives propagate. Check validation loss for overfitting even when training behaves well.',
 'Try the same seed on XOR with tanh and ReLU in the studio. Different activation choices and initial states can affect how quickly the loss drops.',
 ['Your weight gradient is nearly zero for saturated tanh units. What is one mechanism responsible?', ['tanh has a small local derivative at large |z|','Sigmoid turns every weight into zero','The data automatically switch to test mode'], 'For tanh(z) near ±1, its derivative 1−tanh²(z) is near zero.'],
 ['network','Run training and compare activations']);

