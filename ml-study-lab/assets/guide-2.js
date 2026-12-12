academyTopic('Scalars, vectors, and matrices', 'What do the rows and columns represent?',
 'A scalar is one number. A vector is an ordered list of numbers. A matrix is a table of numbers. In a dataset, each row can represent one observation, with one feature per column. The ordering determines which feature each weight multiplies.',
 [
  ['One input','Temperature · Speed · Pressure','stack','x = [2, 3, 4]','This is one observation after choosing units and, perhaps, scaling the inputs. Its vector length is three.'],
  ['One set of weights','x = [2, 3, 4] · w = [1, 0, −1]','dot product','2·1 + 3·0 + 4·(−1) = −2','Multiply matching entries and sum. A zero weight ignores one feature in this particular calculation.'],
  ['Many outputs','A weight vector per output','stack rows','Weight matrix W','If W has two rows and three columns, it can map a length-three input to two output numbers.']
 ],
 'z = Wx + b, with W shaped number of outputs × number of inputs',
 'A dot product measures alignment as well as scale. Its magnitude depends on both vector lengths. Dividing a dot product by the product of the norms gives cosine similarity for nonzero vectors. Attention uses a related operation with learned projections and different scaling.',
 'Before multiplying, write the shapes. If a batch has N rows and each has d features, multiplying an N×d input by a d×m weight array in that convention produces N×m outputs.',
 ['A layer takes 3 inputs and has 4 outputs. With column-vector inputs, what is the shape of W in z=Wx+b?', ['4 × 3','3 × 4','4 × 4'], 'Each of the four outputs needs a row of three input weights.'],
 ['network','See weighted edges and neuron inputs']);
academyTopic('Functions and composition', 'How can several simple rules form a complex model?',
 'A function maps each valid input to an output. Compose functions by feeding one function’s output into another. A model can use that pattern to turn raw measurements into features and then turn those features into predictions.',
 [
  ['First rule','Input x = 2','multiply by 3','Intermediate u = 6','Call the function g(x)=3x. Its output is now the input to the next rule.'],
  ['Second rule','Intermediate u = 6','add 1','Output f(u)=7','The composed rule f(g(x)) has used both steps.'],
  ['Change the order','Input x = 2','add 1, then ×3','Output 9','In general f(g(x)) and g(f(x)) differ, even for familiar operations.']
 ],
 'If g(x)=3x and f(u)=u+1, then f(g(x))=3x+1',
 'A network stacks functions. A sequence of affine maps collapses to one affine map because matrix products and shifted biases combine. Adding a nonlinear activation between them changes the class of functions the network can represent.',
 'A common pattern is normalization → model → conversion back to physical units. Keeping input and output transforms explicit makes the resulting predictions interpretable.',
 ['If g(x)=x² and f(u)=u+2, what is f(g(3))?', ['11','25','9'], 'Square 3 to get 9, then add 2.'],
 ['network','See a network as composed layers']);
academyTopic('Slope, derivatives, and gradients', 'Which direction makes the loss smaller?',
 'A derivative describes the local change in output for a small change in input. A gradient is a list of partial derivatives, one per input variable. When a derivative of loss with respect to a weight is positive, a small decrease in that weight lowers loss locally.',
 [
  ['Choose a weight','w = 0 · Loss E=(w−3)²','evaluate','E(0)=9','Treat w as the adjustable setting. The best weight is 3 in this example.'],
  ['Find the local slope','E′(w)=2(w−3)','evaluate at 0','E′(0)=−6','A negative slope means a small increase in w lowers the loss at the current point.'],
  ['Update against the gradient','w = 0 · η = 0.1 · g = −6','w − ηg','New w = 0.6','The learning rate η sets the step size. A local slope does not guarantee that an arbitrarily large step will help.']
 ],
 'w_new = w_old − η∇E(w_old)',
 'A gradient is a local linear approximation: E(w+Δw)≈E(w)+∇E·Δw. Under ordinary Euclidean distance, the negative gradient is the direction of greatest immediate decrease for a fixed small step. Steep curvature is why bigger steps can overshoot.',
 'A simple check of a derivative is a centered finite difference, [E(w+ε)−E(w−ε)]/(2ε). It is expensive for every weight, but useful for checking a small implementation.',
 ['If a weight’s loss derivative is +2 and η=0.1, how does gradient descent move that weight?', ['It decreases by 0.2','It increases by 0.2','It decreases by 2'], 'The update subtracts η times the derivative.'],
 ['lab/descent','Change the learning rate and watch the path']);
academyTopic('Probability as a model of uncertainty', 'What can you say when you cannot predict a single outcome?',
 'Probability describes how likely outcomes are under a stated model. If outcomes are discrete, add their probabilities. With a continuous value, use area under a density curve over an interval. Conditioning means narrowing your reference group before calculating.',
 [
  ['Start with the whole population','100 parts · 10 defective','divide','Prior: 10/100 = 10%','This is the defect rate before a particular sensor alert is observed.'],
  ['Draw the new reference group','Sensor flagged 8 defective + 18 good','count','26 flagged parts','The alert can come from a defective or good part. Both routes belong in the denominator.'],
  ['Condition on the evidence','8 flagged defects out of 26 alerts','divide','Posterior: 8/26 ≈ 30.8%','Conditioning on an alert raises the probability of a defect, but most alerts in this example are still from good parts.']
 ],
 'P(A given B) = P(A and B) / P(B);  P(H given E) ∝ P(E given H)P(H)',
 'Bayes’ rule rearranges a joint probability. Likelihood treats the evidence as fixed and asks how plausible it is for different hypotheses. A posterior updates the prior and normalizes over the hypotheses. Probability density and likelihood can each exceed one when modeled as densities.',
 'A screening tool trained on balanced samples can face very different class frequencies in operation. Calibration and decision thresholds should reflect the intended population.',
 ['A detector flags 30 examples. Of those, 6 are defective. What is P(defect given flag) in this sample?', ['6/30','6 divided by the number of all defects','30 divided by the total sample size'], 'The condition fixes the denominator to the flagged examples.'],
 ['lab/bayes','Change the base rate of defects']);

