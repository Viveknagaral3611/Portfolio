lesson(4,'Bias–variance & generalization',
 'A model can miss the pattern because it is too restrictive, or fit the particular training examples so closely that it performs poorly on new data.',
 'For squared-error prediction at a fixed x, expected test error decomposes into squared bias, model variance across training sets and irreducible noise. Train on training data, tune choices with validation and reserve the test set for the final assessment.',
 ['Expected squared prediction error = Bias² + Variance + Noise','Bias = E[ŷ(x)] − f(x)'],
 'Model A has training error 0.02 and validation error 0.41. Model B has errors 0.10 and 0.14 under the same split.',
 ['A fits the training set more closely.','Its large train–validation gap suggests overfitting.','B has lower held-out validation error on this split.'],
 'Training error by itself cannot tell you whether performance will generalize to unseen data.',
 ['4-2','2-6'],[
 ['Concept','Which error pattern typically signals high variance?',['Low training error and much higher validation error','High training and validation errors of comparable size','Low, similar training and validation errors','Zero validation error with no training data'],'High variance means the fitted model depends heavily on the training sample.','A large gap with low training error suggests the model has fit features that fail to generalize.'],
 ['Calculation','Squared bias is 0.09, variance 0.16 and noise variance 0.04. What is expected test MSE?',['0.29','0.25','0.21','0.40'],'All three terms are already squared-error quantities.','0.09+0.16+0.04=0.29.']]);
lesson(4,'L1, L2, dropout & early stopping',
 'Regularization limits how closely a model can chase training noise. You can penalize weights, randomly drop units during training or stop before the validation error rises.',
 'L1 penalizes absolute weights and promotes sparsity. L2 penalizes squares and shrinks weights smoothly. In inverted dropout, a unit kept with probability q is scaled by 1/q during training. Evaluation uses all units with no dropout scaling.',
 ['L1: λΣᵢ|wᵢ|;  L2: (λ/2)Σᵢwᵢ²','L2 contribution to gradient: λw','Inverted dropout: h̃ = mh/q,  m∼Bernoulli(q)'],
 'An activation equals 6 and the keep probability is 0.75. What values can inverted dropout return?',
 ['Dropped with probability 0.25: output 0.','Kept with probability 0.75: output 6/0.75 = 8.','Expected output = 0.25×0+0.75×8=6.'],
 'The dropout parameter may be a drop probability. Convert it to the keep probability before using 1/q.',
 ['4-1','3-3'],[
 ['Concept','Which penalty is associated with producing exact zero weights?',['L1','L2','Squared error on outputs','Cross-entropy on predictions'],'The absolute-value penalty has a corner at zero.','The L1 subgradient at zero can balance a range of data-loss gradients, giving sparse solutions.'],
 ['Calculation','For weight w=−4 and λ=0.3, what is the gradient contribution from (λ/2)w²?',['−1.2','1.2','−2.4','2.4'],'Differentiate the penalty using the factor of one-half.','λw = 0.3(−4)=−1.2.']]);
lesson(4,'Residual connections',
 'A residual block learns a change to its input and adds that change back. If the best transformation is close to the identity, the learned branch only needs to make a small adjustment.',
 'The identity skip gives the gradient a direct additive path. When input and output shapes differ, a projection can align shapes before the sum. Addition and concatenation are distinct operations.',
 ['y = x + F(x)','∂y/∂x = I + J_F(x)','With shape projection: y = Wx + F(x)'],
 'For a scalar residual block F(x)=0.1x², calculate the output and local derivative at x=2.',
 ['F(2)=0.4, so y=2.4.','F′(x)=0.2x, giving F′(2)=0.4.','The skip adds 1 to the derivative, for 1.4.'],
 'A residual connection helps gradient flow. The learned branch can still amplify or cancel part of the skip contribution.',
 ['3-5','5-4'],[
 ['Concept','Why must a simple residual addition check tensor shapes?',['The two branches need compatible shapes for elementwise addition','The operation creates a new spatial dimension','The skip always doubles the number of channels','Convolution requires both branches to have zero padding'],'Each output element combines corresponding elements from both paths.','Compatible spatial sizes and channels allow a pointwise sum, with projection if dimensions differ.'],
 ['Calculation','If F(x)=3x and y=x+F(x), what is dy/dx?',['4','3','1','0'],'Differentiate both the skip and learned branch.','The direct path contributes 1 and F contributes 3.']]);
lesson(4,'Convolution sizes & parameter counts',
 'A filter scans local neighborhoods using the same weights in each location. Stride skips positions, and padding can keep boundary locations in the output.',
 'Apply the size equation separately to height and width. A dense ungrouped convolution uses one kernel per input-output channel pair, with one optional bias per output channel. Sharing weights keeps the parameter count independent of spatial image size.',
 ['N_out = ⌊(N+2P−D(K−1)−1)/S⌋+1','Parameters with bias = (KₕK𝓌C_in+1)C_out'],
 'A 32×32 input with 3 channels is convolved with 16 filters of size 3×3, stride 2, padding 1 and dilation 1.',
 ['Spatial size = ⌊(32+2−3)/2⌋+1 = 16.','Output is 16×16×16 when written height × width × channels.','Parameters = (3×3×3+1)×16 = 448.'],
 'Stride changes the number of output locations, while filter dimensions and channel counts set the number of trainable weights.',
 ['4-5','5-5'],[
 ['Concept','Which quantity changes parameter count in an ordinary convolution when all other settings stay fixed?',['Number of output channels','Input image width','Padding','Stride'],'Parameters belong to filters and are shared across positions.','Each extra output channel needs its own bank of incoming-channel kernels and bias, if used.'],
 ['Calculation','For input width 14, kernel 5, padding 1, stride 3 and dilation 1, what is the output width?',['4','5','6','3'],'Take the floor before adding one.','⌊(14+2−5)/3⌋+1 = ⌊11/3⌋+1 = 4.']]);
lesson(4,'Pooling, transposed convolution & U-Net',
 'Pooling makes a feature map smaller. A transposed convolution can learn to increase resolution. U-Net brings fine detail from the encoder into the decoder through skip connections.',
 'Max pooling returns the largest input activation in each window and uses no trainable weights. Transposed convolution is related to the transpose of the convolution linear operator. A typical U-Net merges matching-resolution features to retain location detail in dense predictions.',
 ['Transposed-convolution size: (N−1)S−2P+D(K−1)+O+1','Often U-Net skips concatenate encoder and decoder feature channels'],
 'Upsample a width-8 feature using a transposed convolution with K=4, S=2, P=1, D=1 and O=0.',
 ['Start with (8−1)×2=14.','Subtract 2×1, then add 1×(4−1)+0+1.','Output width = 16.'],
 'Transposed convolution enlarges a representation. It does not generally recover values discarded by convolution or pooling.',
 ['4-3','4-4'],[
 ['Concept','Why does U-Net merge same-resolution encoder features into the decoder?',['To recover access to fine spatial detail','To remove the need for an input grid','To make every layer fully connected','To collapse output to one class label'],'The bottleneck coarsens location information.','High-resolution encoder features expose structure the bottleneck representation may have lost.'],
 ['Calculation','Apply 2×2 max pooling with stride 2 and no padding to a 10×14 grid. What is the output size?',['5×7','9×13','6×8','2×2'],'Each non-overlapping window provides one output.','5 windows fit vertically and 7 fit horizontally.']]);
lesson(4,'Directed graphical models & independence',
 'A directed graphical model encodes which variables each local distribution depends on. The graph lets you write a joint distribution as smaller conditional terms.',
 'For a DAG, multiply the conditional density of each node given its parents. Conditioning blocks paths through an ordinary chain or fork when the middle node is observed. A collider is blocked by default and can open if observed or if one of its descendants is observed.',
 ['General chain rule: p(x₁,…,xₙ)=∏ᵢp(xᵢ|x₁,…,xᵢ₋₁)','DAG factorization: p(x)=∏ᵢp(xᵢ|pa(xᵢ))'],
 'For the chain A→B→C, factor the joint and determine whether A and C are independent given B.',
 ['A has no parents, B has parent A and C has parent B.','p(A,B,C)=p(A)p(B|A)p(C|B).','Conditioning on B blocks the only path, so A and C are conditionally independent.'],
 'Conditioning on a common effect can induce dependence between causes. Identify the arrow directions first.',
 ['1-1','5-5','6-4'],[
 ['Concept','For U→W←V with no other edges, which operation can induce an association between U and V?',['Condition on W','Marginalize W','Sample U and V independently from their priors','Rename the two root nodes'],'W is a collider.','Observing the common effect W opens the path between its causes.'],
 ['Calculation','In A→B→C, suppose P(A=1)=0.5, P(B=1|A=1)=0.4 and P(C=1|B=1)=0.25. What is P(A=1,B=1,C=1)?',['0.05','0.10','0.20','0.25'],'Multiply the local factors for the specified outcomes.','0.5×0.4×0.25=0.05.']]);
