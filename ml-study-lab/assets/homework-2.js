lesson(2,'Least squares, design matrices & Gaussian noise',
 'Regression predicts a real-valued target. A linear-basis model is linear in its weights even when the input features are curved, such as x².',
 'Put one observation in each row of Φ and one feature in each column. Squared-error minimization yields the normal equations. With independent, constant-variance Gaussian errors, maximizing likelihood in the weights gives the same objective. Numerical solvers such as QR can avoid the explicit inverse.',
 ['ŷ = Φw,  Φ∈ℝᴺˣᴹ','E(w) = ½‖Φw−t‖²','ΦᵀΦw = Φᵀt'],
 'Fit a line with intercept to points (0,1), (1,3) and (2,5).',
 ['Take features [1,x] and let each point define a row.','Solve Φw=t because the data lie exactly on one line.','w=[1,2]ᵀ, so ŷ=1+2x.'],
 'An expression using (ΦᵀΦ)⁻¹ assumes full column rank. Redundant columns can make that inverse undefined.',
 ['1-5','3-3'],[
 ['Concept','Which error model makes least squares the maximum-likelihood fit for the weights?',['Independent zero-mean Gaussian errors with common variance','Independent Laplace errors with common scale','Bernoulli errors with a logistic link','Gaussian errors with unequal known variances and an unweighted loss'],'The negative log likelihood must be proportional to a sum of squared residuals.','The Gaussian log density contains a squared residual divided by 2σ². Common variance gives each sample equal weight.'],
 ['Calculation','For 30 samples and features [1,x,x²], what is the design-matrix shape?',['30 × 3','3 × 30','30 × 2','3 × 3'],'One row per sample, one column per feature.','There are 30 rows and the intercept contributes a third feature column.']]);
lesson(2,'Linear discriminants & decision boundaries',
 'A linear classifier can use a score to split the feature space. The boundary is where two competing scores tie, or where a single signed score is zero.',
 'For a binary score g(x)=wᵀx+b, w is normal to the boundary and b shifts it. A generative classifier models p(x|class) and class priors, then uses Bayes. A discriminative model learns p(class|x) or the decision boundary directly.',
 ['Boundary: wᵀx+b = 0','Signed distance: (wᵀx+b)/‖w‖₂,  w≠0','Multiclass rule: pick argmaxₖ gₖ(x)'],
 'For g(x)=3x₁+4x₂−10, find the signed distance from (0,0) to the boundary.',
 ['Evaluate g at the point: −10.','Compute ‖w‖₂=√(3²+4²)=5.','Signed distance = −10/5 = −2.'],
 'The score has a scale. Its sign identifies the side, and division by ‖w‖ converts it to geometric distance.',
 ['2-3','2-4'],[
 ['Concept','Which approach is generative classification?',['Fit p(x|class) and combine it with a class prior','Fit p(class|x) directly using logistic regression','Train a separating hyperplane directly','Learn a threshold on a discriminative score'],'A generative classifier models how the input arises in each class.','A class-conditional input model plus the prior defines a joint model of inputs and classes.'],
 ['Calculation','If g(x)=6x₁+8x₂−20, what is the signed distance at (1,1)?',['−0.6','−6','0.6','−2'],'Normalize the score by the length of the weight vector.','g(1,1)=−6 and ‖w‖=10, so the signed distance is −0.6.']]);
lesson(2,'Bayes decisions & expected loss',
 'When a missed defect costs more than a false alarm, the most probable class may not be the best action. Choose the action with the smallest expected cost.',
 'Average the cost of a candidate action under the posterior over true classes. With zero cost for correct decisions and equal costs for all mistakes, minimum risk reduces to choosing the largest posterior.',
 ['R(a|x) = Σ꜀ L(a,c)P(c|x)','Choose a*(x) = argminₐ R(a|x)','Binary threshold = C_FP / (C_FP+C_FN), zero correct-decision cost'],
 'The defect posterior is 0.2. A false alarm costs 1 and a missed defect costs 8. Should you flag the part?',
 ['Risk of flagging = (1−0.2)×1 = 0.8.','Risk of passing = 0.2×8 = 1.6.','Flag it. The threshold is 1/9 ≈ 0.111.'],
 'Put the cost on the state that makes the action wrong. A false alarm cost is weighted by the probability of a good part.',
 ['1-2','8-5'],[
 ['Concept','What happens to the positive decision threshold as false-negative cost rises, holding false-positive cost fixed?',['It decreases','It increases','It stays at 0.5','It becomes the class prior'],'Avoiding missed positives should become easier.','C_FP/(C_FP+C_FN) decreases as C_FN increases.'],
 ['Calculation','If C_FP=2 and C_FN=6, what positive posterior threshold minimizes conditional risk?',['0.25','0.50','0.75','0.33'],'Set the risks of the two actions equal.','Solve 2(1−p)=6p, yielding p=0.25.']]);
lesson(2,'Logistic regression & binary cross-entropy',
 'Logistic regression turns a linear score into the probability of class 1. Cross-entropy penalizes the model when it assigns small probability to the true class.',
 'Sigmoid maps any real score to (0,1). The binary loss is the negative log probability of the observed label. Applying the chain rule through the log loss and sigmoid simplifies the gradient to a prediction error times the input.',
 ['z = wᵀx+b;  p = σ(z) = 1/(1+e⁻ᶻ)','L = −[t log p + (1−t)log(1−p)]','∇w L = (p−t)x;  ∂L/∂b = p−t'],
 'If x=2, t=1 and p=0.25, find the loss gradient for the scalar weight.',
 ['Residual p−t = −0.75.','Multiply by x=2 to get −1.5.','A small gradient descent update increases w and raises p for this positive x.'],
 'The simplified (p−t)x gradient applies to sigmoid with binary cross-entropy. Squared error introduces an extra sigmoid derivative.',
 ['3-2','3-6'],[
 ['Concept','When the true binary label is 1, what is the cross-entropy loss?',['−log p','−log(1−p)','p−1','−p log p'],'Take the negative log of the assigned probability of the observed label.','With t=1, the second term vanishes.'],
 ['Calculation','For scalar x=3, t=0 and p=0.2, what is ∂L/∂w for sigmoid cross-entropy?',['0.6','−0.6','0.2','2.4'],'Use the prediction error at the score, then multiply by x.','(0.2−0)×3=0.6.']]);
lesson(2,'Softmax & multiclass cross-entropy',
 'Softmax takes class scores and returns a probability distribution. Raising one score shifts probability toward that class by sharing the denominator across all classes.',
 'For logits z, exponentiate and normalize. Subtracting the largest logit improves numerical stability and leaves the probabilities unchanged. With a one-hot target, the loss is the negative log of the predicted probability of the correct class.',
 ['pₖ = eᶻᵏ / Σⱼ eᶻʲ','L = −Σₖ tₖ log pₖ','∂L/∂zₖ = pₖ−tₖ'],
 'Logits are [0, ln 2, 0]. Compute the probabilities and loss when the middle class is correct.',
 ['The unnormalized weights are [1,2,1].','Divide by 4 to get [0.25,0.5,0.25].','The loss is −ln(0.5)=ln 2≈0.693.'],
 'Softmax probabilities depend on score differences. Adding the same constant to every logit changes none of them.',
 ['2-4','5-2'],[
 ['Concept','Which change preserves all softmax probabilities?',['Add the same constant to every logit','Double each logit','Zero the largest logit','Apply sigmoid to each logit first'],'A common exponential factor can cancel.','Adding c multiplies every numerator and the denominator by eᶜ.'],
 ['Calculation','With logits [ln 3,0,0], what is the first-class probability?',['0.60','0.75','0.33','0.50'],'Exponentiate each logit before dividing.','The weights are [3,1,1], so the first probability is 3/5.']]);
lesson(2,'Confusion matrix, ROC & AUC',
 'Precision asks how many alerts are real. Recall asks how many real positives were caught. An ROC curve shows how detection and false alarms trade off when the alert threshold moves.',
 'Accuracy can hide failure on a rare class. Precision uses predicted positives; recall uses actual positives. ROC uses true positive rate versus false positive rate. AUC measures ranking quality and assigns half credit for ties.',
 ['Precision = TP/(TP+FP);  recall/TPR = TP/(TP+FN)','FPR = FP/(FP+TN);  accuracy = (TP+TN)/N','AUC = P(s₊>s₋) + ½P(s₊=s₋)'],
 'A detector yields TP=8, FP=4, FN=2 and TN=86. Find precision, recall and FPR.',
 ['Precision = 8/12 ≈ 0.667.','Recall = 8/10 = 0.8.','FPR = 4/90 ≈ 0.044.'],
 'A false positive rate divides by all actual negatives. Precision uses all predicted positives.',
 ['2-3','4-1'],[
 ['Concept','Which denominator defines recall?',['All actual positives','All predicted positives','All actual negatives','All predictions'],'Recall tracks how much of the real positive population was detected.','Recall divides true positives by TP+FN.'],
 ['Calculation','TP=12, FN=8, FP=3, TN=27. What is the ROC point (FPR,TPR)?',['(0.10, 0.60)','(0.20, 0.60)','(0.10, 0.80)','(0.40, 0.80)'],'Use actual negatives for the x-value and actual positives for the y-value.','FPR=3/(3+27)=0.10 and TPR=12/(12+8)=0.60.']]);
