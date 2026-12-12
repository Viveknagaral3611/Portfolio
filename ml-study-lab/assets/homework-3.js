lesson(3,'Forward propagation & representational power',
 'A neural network repeatedly transforms a vector. Each layer uses a weighted sum followed by an activation so the network can bend and combine features.',
 'With weights shaped output-by-input, a layer maps h to φ(Wh+b). A stack of affine layers without activations collapses to one affine layer. Universal approximation says sufficiently wide networks with suitable activations can approximate many continuous functions on compact domains. It gives no guarantee about how training will find the weights.',
 ['zˡ = Wˡhˡ⁻¹+bˡ;  hˡ = φ(zˡ)','Wˡ∈ℝⁿᵒᵘᵗ ˣ ⁿⁱⁿ','W₂(W₁x+b₁)+b₂ = (W₂W₁)x+W₂b₁+b₂'],
 'A dense layer maps 4 input features to 3 outputs. Find its weight shape and total parameters.',
 ['It computes one weight vector of length 4 per output.','W has shape 3 × 4.','There are 12 weights and 3 biases, or 15 parameters.'],
 'Biases shift affine layers. Composing affine layers with biases still gives only one affine map.',
 ['2-1','4-3'],[
 ['Concept','What lets a stack of fully connected layers represent a nonlinear function?',['Nonlinear activations between affine layers','A larger bias in the final layer','A different order of affine layers','Using more affine layers alone'],'Check what happens to the composition of two affine functions.','Intervening nonlinear activations prevent the entire model from collapsing to an affine map.'],
 ['Calculation','A dense layer has 6 inputs, 5 outputs and one bias per output. How many trainable parameters?',['35','30','36','11'],'Count the weights per output, then add the biases.','6×5+5=35.']]);
lesson(3,'Activations & their derivatives',
 'An activation changes how a neuron responds. Sigmoid squashes to a probability-like range, tanh is centered around zero, and ReLU lets positive values pass through.',
 'Sigmoid and tanh saturate in their tails. ReLU has a positive-side gradient of one and a negative-side gradient of zero. Softplus is a smooth ReLU-like activation with derivative sigmoid.',
 ['σ(z)∈(0,1),  σ′=σ(1−σ)','tanh(z)∈(−1,1),  tanh′=1−tanh²(z)','ReLU(z)=max(0,z);  derivative = 1 for z>0, 0 for z<0','softplus(z)=log(1+eᶻ),  softplus′=σ(z)'],
 'Compute sigmoid and its derivative at z=0.',
 ['e⁰=1, so σ(0)=1/2.','Apply σ′=σ(1−σ).','σ′(0)=0.25.'],
 'At zero ReLU is not differentiable. A software implementation chooses a subgradient convention.',
 ['2-4','3-6'],[
 ['Concept','Which activation has the sigmoid as its derivative everywhere?',['Softplus','ReLU','Tanh','Identity'],'Differentiate a log applied to 1+exp(z).','d log(1+eᶻ)/dz = eᶻ/(1+eᶻ) = σ(z).'],
 ['Calculation','If tanh(z)=0.6, what is its derivative at z?',['0.64','0.24','0.36','0.40'],'Use one minus the squared activation value.','1−0.6² = 0.64.']]);
lesson(3,'Gradient descent, learning rate & batching',
 'The gradient points toward increasing loss. Gradient descent steps in the opposite direction. The learning rate sets how far the step goes.',
 'Batch gradient descent uses every sample per update. SGD uses one, while mini-batches trade computation for a less noisy gradient. An epoch is a full pass through the data. A step that is too large can overshoot repeatedly or diverge.',
 ['wₜ₊₁ = wₜ − η∇E(wₜ)','Updates per epoch = ⌈N/B⌉ if the final partial batch is kept'],
 'For E=(w−3)², use w₀=0 and η=0.1. Compute the first two updates.',
 ['∇E=2(w−3), so at w₀ the gradient is −6.','w₁ = 0−0.1(−6)=0.6.','At w₁, gradient = −4.8 and w₂ = 1.08.'],
 'An epoch and an update count are different. Also check whether the last incomplete batch is discarded.',
 ['2-1','3-4'],[
 ['Concept','What changes when mini-batch size increases with a fixed dataset and no gradient accumulation?',['There are fewer updates per epoch, up to rounding','There are more updates per epoch','Each epoch uses more unique samples','Each sample receives its own update'],'Each update consumes a larger fraction of a pass.','Updates per epoch follow ⌈N/B⌉ when the last partial batch is kept, so they do not increase.'],
 ['Calculation','For 2,400 samples and batch size 120, how many updates occur in one epoch?',['20','120','2,400','19'],'Divide the sample count by the batch size.','2,400/120 = 20 complete batches.']]);
lesson(3,'Curvature, momentum, RMSProp & Adam',
 'Some loss surfaces are steep in one direction and flat in another. A single learning rate may bounce across the steep direction while moving slowly along the flat one.',
 'The Hessian measures local second derivatives. Momentum smooths successive gradients. RMSProp scales by a moving average of squared gradients. Adam combines moving averages of the gradients and their squares, with bias correction for zero initialization.',
 ['Hᵢⱼ = ∂²E/(∂wᵢ∂wⱼ)','First moment: mₜ = β₁mₜ₋₁ + (1−β₁)gₜ','Second moment: vₜ = β₂vₜ₋₁ + (1−β₂)gₜ²','Adam step: −η m̂ₜ/(√v̂ₜ+ε),  m̂ₜ=mₜ/(1−β₁ᵗ),  v̂ₜ=vₜ/(1−β₂ᵗ)'],
 'For E=w₁²+100w₂², compare the curvature along the two axes.',
 ['Differentiate twice along each axis.','Hessian diagonal entries are 2 and 200.','Direction 2 is 100 times stiffer. Plain gradient descent needs η<0.01 for stability in both directions.'],
 'RMSProp’s second moment tracks squared gradients. It does not directly estimate the Hessian.',
 ['3-3','3-5'],[
 ['Concept','Which state does Adam track for each parameter?',['Moving averages of the gradient and squared gradient','The exact Hessian and inverse Hessian','The gradient and its batch median','The minimum and maximum training losses'],'Think of the quantities in the numerator and denominator of the update.','Adam tracks first and uncentered second moments of the gradient.'],
 ['Calculation','For E=2w₁²+5w₂², what is the Hessian?',['diag(4,10)','diag(2,5)','diag(4,5)','diag(0,0)'],'Differentiate each squared term twice.','The diagonal terms are 4 and 10, with zero mixed derivatives.']]);
lesson(3,'Initialization & vanishing gradients',
 'Weights that start too small or too large can shrink or amplify signals at each layer. Choose initialization scales that suit the layer width and activation.',
 'Under simplifying independence assumptions, linear variance preservation requires Var(W)≈1/fan-in. Xavier uses both fan-in and fan-out to balance propagation and is often paired with tanh. He fan-in scaling uses 2/fan-in to account for the ReLU’s zeroed negative region. Gradients multiply local derivatives, so repeated small factors vanish.',
 ['Xavier variance ≈ 2/(fan-in+fan-out)','He fan-in variance ≈ 2/fan-in for ReLU','Across L scalar layers with derivative a: multiplier aᴸ'],
 'A ReLU layer has fan-in 100. Find the He variance and standard deviation.',
 ['Variance = 2/100 = 0.02.','Standard deviation is the square root of variance.','Initialize weights with standard deviation ≈ 0.141 for the normal variant.'],
 'Initialization formulas often specify variance. Convert to standard deviation if the random sampler asks for scale.',
 ['3-6','4-3'],[
 ['Concept','Why do many Jacobian factors with norms well below one cause vanishing gradients?',['Their product shrinks as depth increases','Their sum grows as depth increases','Their product becomes independent of depth','They force all network activations to be linear'],'Backprop composes derivatives by multiplication.','For factors bounded by a<1, the product norm is bounded by a quantity that decays like aᴸ.'],
 ['Calculation','Ten consecutive scalar derivatives equal 0.5. What multiplier reaches the earliest layer?',['1/1024','1/20','1/512','5'],'Use repeated multiplication.','(1/2)¹⁰=1/1024.']]);
lesson(3,'Backpropagation & automatic differentiation',
 'Backprop applies the chain rule from the loss back to each parameter. It reuses derivatives computed at downstream nodes.',
 'Reverse-mode autodiff computes gradients of a scalar output with respect to many inputs efficiently. Forward mode propagates a derivative direction from inputs to outputs. For column-vector activations, a layer weight gradient is the outer product of its preactivation error and the layer input.',
 ['δˡ = ((Wˡ⁺¹)ᵀδˡ⁺¹) ⊙ φ′(zˡ)','∂E/∂Wˡ = δˡ(hˡ⁻¹)ᵀ;  ∂E/∂bˡ = δˡ','Squared error + sigmoid: ∂E/∂w = (a−t)a(1−a)x'],
 'For a single sigmoid neuron with x=2, a=0.5, target t=1 and E=½(a−t)², find ∂E/∂w.',
 ['dE/da = −0.5 and da/dz=0.25.','dz/dw = x = 2.','Multiply: (−0.5)(0.25)(2)=−0.25.'],
 'When an intermediate value contributes through multiple paths, add its gradient contributions from all those paths.',
 ['2-4','3-2'],[
 ['Concept','Which mode is typically efficient for a scalar loss and a very large set of parameters?',['Reverse-mode autodiff','One forward-mode pass per parameter','One finite-difference evaluation per parameter','Symbolic expansion of every path'],'One backward pass can reuse derivatives from the single output.','Reverse mode accumulates derivatives from the scalar output to every input.'],
 ['Calculation','If y=(3x+1)², what is dy/dx at x=1?',['24','8','12','16'],'Differentiate the square and then the inner affine function.','2(3x+1)×3 = 24 when x=1.']]);

