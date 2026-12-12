lesson(1,'Joint, marginal & conditional probability',
 'A joint probability asks whether two events happen together. A marginal probability ignores the other event. A conditional probability zooms in on the cases where the given event happened.',
 'Use a joint table to keep track of all combinations. The sum of a row or column gives a marginal. Divide the relevant joint entry by the marginal for the condition. Independence means the joint equals the product of the marginals.',
 ['P(A | B) = P(A∩B) / P(B),  P(B) > 0','p(x) = Σᵧ p(x,y)','Independent: p(x,y) = p(x)p(y)'],
 'In 100 tests, 20 specimens failed, and 8 were both hot and failed. What fraction of failed specimens were hot?',
 ['Set A = hot and B = failed.','P(A∩B) = 8/100 and P(B) = 20/100.','P(A | B) = 8/20 = 0.40.'],
 'The denominator changes when the condition changes. P(hot | failed) and P(failed | hot) answer different questions.',
 ['1-2','4-6'],[
 ['Concept','What operation gives P(X=x) from a discrete joint distribution p(x,y)?',['Sum p(x,y) over all y','Take the largest entry at x','Divide by the number of y values','Multiply the entries at x'],'Each possible y is a disjoint way for X=x to happen.','Add the joint probabilities across every possible y.'],
 ['Calculation','P(A∩B)=0.18 and P(B)=0.30. What is P(A | B)?',['0.60','0.054','0.18','0.48'],'Divide the overlap by the probability of the event after the bar.','0.18/0.30 = 0.60.']]);
lesson(1,'Bayes’ rule & the base rate',
 'A test result changes the probability of a hypothesis. The result depends on how common the hypothesis was before the test and how often the test is positive in each group.',
 'The prior P(H) describes the starting frequency. The likelihood P(E|H) says how likely the evidence is under H. The evidence P(E) normalizes the posterior and includes all hypotheses that can produce E.',
 ['P(H | E) = P(E | H)P(H) / P(E)','P(E) = P(E | H)P(H) + P(E | Hᶜ)P(Hᶜ)'],
 'Defects occur in 10% of parts. A sensor detects 80% of defects and flags 20% of good parts. What is the probability a flagged part is defective?',
 ['Defective and flagged: 0.1 × 0.8 = 0.08.','Good and flagged: 0.9 × 0.2 = 0.18.','Divide by all flagged cases: 0.08/0.26 ≈ 30.8%.'],
 'A high detection rate can still yield many false alarms when the defect is rare.',
 ['2-3','6-5'],[
 ['Concept','In P(defect | signal), which quantity is the prior?',['P(defect)','P(signal | defect)','P(signal)','P(defect | signal)'],'The prior is defined before you see this signal.','P(defect) is the base defect rate before conditioning.'],
 ['Calculation','P(H)=0.20, P(E|H)=0.75 and P(E|Hᶜ)=0.25. What is P(H|E), to three decimals?',['0.429','0.750','0.150','0.350'],'Compute P(E) from both routes first.','P(H|E) = 0.15/(0.15 + 0.20) = 0.42857…']]);
lesson(1,'Bernoulli, binomial, categorical & multinomial',
 'Use Bernoulli for one yes/no trial and binomial for its number of successes over repeated independent trials. Categorical and multinomial extend those ideas to more than two possible outcomes.',
 'A categorical variable selects one of K categories. A multinomial vector records K category counts over n independent draws, so its counts sum to n. The combinatorial factor counts how many orderings give the same counts.',
 ['Bernoulli: P(X=x) = pˣ(1−p)¹⁻ˣ,  x∈{0,1}','Binomial: P(X=k) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ','Multinomial: P(K=k) = (n!/∏ᵢkᵢ!)∏ᵢpᵢᵏⁱ'],
 'Four independent parts each fail with probability 0.2. What is the probability exactly one fails?',
 ['There are four positions for the failure.','Each ordering has probability 0.2 × 0.8³.','Multiply by four: 0.4096.'],
 'A binomial variable counts successes. A specific sequence with the same count does not get a combinatorial multiplier.',
 ['1-5','2-5'],[
 ['Concept','Which distribution models counts of three mutually exclusive outcomes in 20 independent draws with fixed class probabilities?',['Multinomial','Categorical','Bernoulli','Univariate Gaussian'],'One draw would have a categorical distribution.','The multinomial distribution describes the vector of counts across independent categorical draws.'],
 ['Calculation','A fair coin is flipped three times. What is P(exactly two heads)?',['3/8','1/8','1/4','1/2'],'Count the possible positions of the single tail.','There are three equally likely outcomes with two heads, each with probability 1/8.']]);
lesson(1,'Expectation, covariance & Gaussian geometry',
 'Expectation is the long-run average. Variance measures spread along one variable. Covariance describes whether two variables tend to rise together.',
 'A multivariate Gaussian has elliptical constant-density contours. The eigenvectors of its covariance are the ellipse axes, and the square roots of its eigenvalues scale their lengths. In a jointly Gaussian model, zero covariance implies independence.',
 ['Var(X) = E[X²] − E[X]²','Cov(X,Y) = E[XY] − E[X]E[Y]','ρ(X,Y) = Cov(X,Y)/(σₓσᵧ)','Gaussian contours: (x−μ)ᵀΣ⁻¹(x−μ) = constant'],
 'For covariance diag(9,1), compare the contour axes of a two-dimensional Gaussian.',
 ['A diagonal covariance has coordinate eigenvectors.','Standard deviations are √9 = 3 and √1 = 1.','The ellipse is three times as long along the first axis.'],
 'Uncorrelated variables can still be dependent outside the jointly Gaussian setting.',
 ['1-6','7-1'],[
 ['Concept','What determines the orientation of a Gaussian covariance ellipse?',['Eigenvectors of the covariance','Entries of the mean vector','The determinant alone','The trace alone'],'The orientation is a set of directions, so it needs more than a scalar.','Covariance eigenvectors give the principal directions of the ellipse.'],
 ['Calculation','If E[X]=2 and E[X²]=10, what is Var(X)?',['6','8','10','14'],'Subtract the square of the mean from the second moment.','Var(X) = 10 − 2² = 6.']]);
lesson(1,'Likelihood & maximum likelihood estimation',
 'Likelihood asks which parameter setting makes the data you actually observed most plausible. Maximum likelihood chooses the setting with the highest likelihood.',
 'With independent observations, the joint likelihood is a product, so its log is a sum. Logs preserve the maximizing parameter. Under a Gaussian model with unknown mean and variance, the MLE of the variance uses N in the denominator.',
 ['ℓ(θ) = Σᵢ log p(xᵢ | θ) for independent observations','Bernoulli p̂ = (Σᵢ xᵢ)/N','Gaussian μ̂ = x̄;  σ̂² = (1/N)Σᵢ(xᵢ−x̄)²'],
 'Find the Bernoulli MLE for outcomes 1, 0, 1, 1, 0.',
 ['There are three successes and two failures.','ℓ(p) = 3 log p + 2 log(1−p).','Set its derivative to zero: p̂ = 3/5 = 0.6.'],
 'Likelihood is a function of the parameter for fixed data. You need a prior to turn it into a posterior density over the parameter.',
 ['2-1','6-6'],[
 ['Concept','Why is it valid to maximize log likelihood instead of likelihood?',['Log is strictly increasing','Log makes every likelihood linear','Log makes all observations independent','Log turns parameters into observations'],'Ask what log does to the ordering of positive values.','Both functions rank positive likelihood values in the same order.'],
 ['Calculation','Measurements are 2, 4, 6. What is the Gaussian MLE of variance with unknown mean?',['8/3','4','2','14/3'],'The Gaussian MLE averages the squared residuals over N observations.','Mean is 4. Squared residuals are 4, 0, 4, so the MLE is 8/3.']]);
lesson(1,'Density, kernels & nearest neighbors',
 'Probability is the area under a density curve over an interval. A density estimate builds this curve directly from observations.',
 'Kernel density estimation places a normalized kernel at each sample and averages. Its bandwidth sets how wide each contribution is. A k-nearest-neighbor estimate instead expands a neighborhood at the query point until it contains k samples, so denser regions use smaller volumes.',
 ['KDE, 1D: p̂(x) = (1/(Nh))Σᵢ K((x−xᵢ)/h)','kNN density: p̂(x) = k/(NV), with V the enclosing volume'],
 'There are 100 samples. The smallest interval centered at x enclosing five samples has length 0.2. Estimate the density at x.',
 ['Set k=5, N=100 and V=0.2.','Compute 5/(100×0.2) = 0.25 per unit x.','The estimate is a density. The interval contains an empirical probability of 5/100.'],
 'A probability density can exceed one. Its total integral is one.',
 ['6-1','6-5'],[
 ['Concept','What typically happens to a Gaussian KDE as the bandwidth increases moderately?',['The estimate becomes smoother','The estimate puts spikes closer to each sample','The integral becomes greater than one','The sample count increases'],'Each kernel spreads over a wider region.','A larger bandwidth smooths small local variations and can wash out real modes.'],
 ['Calculation','A kNN estimate uses k=4, N=40 and enclosing volume 0.05. What is p̂(x)?',['2','0.10','0.05','0.50'],'Use the empirical mass k/N and divide by volume.','(4/40)/0.05 = 2 per unit volume.']]);

