academyTopic('Regression from a baseline to a line', 'What does it mean to fit a line?',
 'Regression predicts a quantity. A constant model predicts the same number every time. A line adds a slope so the prediction can respond to the input. The intercept is its prediction when the input is zero.',
 [
  ['Baseline','Targets: 1, 3, 5','average','Always predict 3','Under squared error, the training-set mean is the best constant prediction.'],
  ['Add a slope','Inputs: 0, 1, 2','fit a line','Predict 1 + 2x','The new weights let the model track the rise in the measured target.'],
  ['Measure residuals','Observed y − predicted y','sum squares','Choose the lowest squared error','A residual is the difference for one example. The choice of loss determines how strongly large residuals affect the fit.']
 ],
 'ŷ = wᵀx+b;  mean squared error = Σ(ŷᵢ−yᵢ)²/N',
 'Least squares is maximum likelihood under independent Gaussian observation errors with common variance. Correlated or unequal-variance errors motivate a different objective. A model can be linear in parameters while using nonlinear basis functions such as x².',
 'Use a residual plot. A residual trend against thickness suggests the model might be missing dependence on thickness. Larger residual spread in one region suggests the common-variance assumption deserves checking.',
 ['Increasing the slope of ŷ=1+wx from 1 to 2 changes which prediction by the largest amount?', ['x=3','x=1','x=0'], 'The change is exactly x for these nonnegative inputs.'],
 ['lab/regression','Drag the slope to minimize the residuals']);
academyTopic('From a score to a probability', 'How does a classifier say how sure it is?',
 'A classifier can compute a score and convert it to a probability. Sigmoid maps one score into (0,1) for a binary decision. Softmax converts several class scores into probabilities that sum to one.',
 [
  ['Compute a score','Features and weights','weighted sum','Logit z','A logit is the raw score before the probability transformation. It can be positive or negative.'],
  ['Convert the score','z = 0','sigmoid','p = 0.5','At zero score, neither class is preferred. A larger score raises the predicted probability of class 1.'],
  ['Train with the observed class','True class = 1 · p = 0.2','−log p','Loss ≈ 1.609','The model assigned little mass to the true class, so it receives a larger penalty than a confident correct prediction.']
 ],
 'sigmoid(z)=1/(1+e⁻ᶻ);  softmax(z)ᵢ=eᶻⁱ/Σⱼeᶻʲ;  L=−log p(true class)',
 'For binary cross-entropy paired with sigmoid, the derivative with respect to the logit simplifies to p−y. This is different from differentiating squared error after sigmoid. For softmax, adding the same constant to all logits leaves probabilities unchanged. Implementations subtract the largest logit for numerical stability.',
 'A predicted probability and a decision threshold serve different roles. You can change the alarm threshold without changing the fitted probabilities.',
 ['The true class is 1, and the model’s probability for it is p=0.1. What increases confidence in the correct class and lowers cross-entropy?', ['Raise p','Lower p','Leave p unchanged and lower the decision threshold'], 'The log-loss uses the probability of the observed class. The decision threshold does not change that probability.'],
 ['lab/softmax','Change one logit and watch all probabilities move']);
academyTopic('Measure performance and choose a threshold', 'When does high accuracy hide a bad model?',
 'If 99 out of 100 parts are good, a predictor that always says “good” gets 99% accuracy while missing every defect. Look at the kinds of errors that matter. Precision measures the fraction of alerts that are correct, and recall measures the fraction of real positives you caught.',
 [
  ['Keep scores','A probability or score per example','rank','Best candidates first','A score can order examples before you decide which ones receive an alert.'],
  ['Apply a cutoff','Score ≥ threshold','threshold','Positive or negative','Lowering a threshold can catch more positives while increasing false alarms.'],
  ['Choose by consequence','Missed defects · False alarms','weigh','Operating point','The best threshold depends on relative costs or acceptable error rates. For example, inspection capacity may cap the alerts you can handle.']
 ],
 'precision = TP/(TP+FP);  recall = TP/(TP+FN);  FPR = FP/(FP+TN)',
 'ROC plots recall versus FPR across cutoffs. On very imbalanced data, false positives can dominate the alert stream even if FPR is small, so inspect precision as well. Calibration is a separate property: predictions around 0.8 should be correct about 80% of the time for the class in the relevant population.',
 'Report error for meaningful regions separately. A tiny global displacement RMSE can coexist with a large error near a stress concentration or boundary.',
 ['A lower threshold flags more examples, including some formerly missed defects. Which quantity is guaranteed not to fall on a fixed evaluation set?', ['Recall','Precision','Accuracy'], 'Lowering the threshold cannot remove an already detected positive, so recall cannot decrease.'],
 ['lab/roc','Move the threshold along an ROC curve']);
academyTopic('Regularization and the generalization gap', 'Why can a model get better on training data and worse on new data?',
 'A flexible model can learn useful patterns and also memorize peculiarities of the data you gave it. When training error improves but validation error worsens, the model may be overfitting. Regularization changes training to favor solutions that generalize better.',
 [
  ['Fit the dataset','More flexibility or more training','reduce','Training error can fall','More degrees of freedom give the model more ways to adapt to the observations.'],
  ['Look at held-out data','Train loss falls · Validation loss rises','diagnose','Generalization gap','A gap is evidence to investigate. It may reflect overfitting or a difference between the splits.'],
  ['Constrain and re-evaluate','L2 penalty · L1 penalty · Early stopping','compare','Use validation to tune','Try regularization, gather more representative data, or choose a simpler model. Keep your final test separate.']
 ],
 'regularized objective = training loss + λR(w);  L2 often uses R=½Σwᵢ²',
 'L2 discourages large weights smoothly. L1 can produce exact zeros under many optimization setups. Dropout samples masks during training, and early stopping uses validation behavior to choose a checkpoint. These mechanisms differ, so a validation comparison is more informative than treating them as interchangeable.',
 'Review both the learning curves and a few failure cases. A smaller gap obtained by making both training and validation loss very large is not useful.',
 ['Which split should you use to choose the regularization strength λ?', ['Validation','Final test','Training alone, choosing the smallest training loss'], 'Tune with validation and save the test set for the frozen procedure.'],
 ['lab/dropout','Change a dropout mask and watch the activations']);

