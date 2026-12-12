lesson(7,'Latent variables, PCA & probabilistic PCA',
 'Latent variables are hidden quantities that help explain observations. PCA finds directions of greatest variation. PPCA describes similar low-dimensional structure with an explicit probability model.',
 'PCA projects centered data onto covariance eigenvectors with the largest eigenvalues. In PPCA, a standard Gaussian latent vector passes through a linear map and receives independent isotropic Gaussian noise. Marginalizing the latent vector produces a Gaussian with low-rank covariance plus a noise floor.',
 ['PCA code: z = U_qᵀ(x−μ)','PPCA: z∼N(0,I),  x|z∼N(Wz+μ,σ²I)','x∼N(μ, WWᵀ+σ²I)'],
 'A 2D PPCA model has one latent variable, W=[2,0]ᵀ and σ²=1. Find the marginal covariance.',
 ['The latent variable contributes WWᵀ=diag(4,0).','Noise contributes diag(1,1).','Their sum is diag(5,1).'],
 'The PPCA noise adds covariance in every observed direction. It does not contribute only within the latent subspace.',
 ['1-4','6-5','7-2'],[
 ['Concept','Which PCA components give the best linear rank-q least-squares reconstruction of centered data?',['Eigenvectors with the q largest covariance eigenvalues','Eigenvectors with the q smallest covariance eigenvalues','q arbitrary original coordinate axes','The q largest entries of the mean vector'],'Preserving variance minimizes the residual sum of squares.','The leading eigenvectors retain the largest total projection variance.'],
 ['Calculation','For a one-dimensional PPCA observation with scalar W=3, unit latent variance and σ²=2, what is Var(x)?',['11','5','9','6'],'The linear loading is squared in the variance calculation.','W²+σ²=9+2=11.']]);
lesson(7,'PPCA posterior & reconstruction',
 'The PPCA posterior gives the plausible latent coordinates of an observed point. Observation noise determines how certain the model is and how strongly the posterior shrinks toward the prior.',
 'Complete the square in the Gaussian joint to obtain the posterior. Wᵀ(x−μ) is the latent-space projection, and M accounts for scale and noise. Decode the posterior mean as W E[z|x]+μ to get a latent reconstruction.',
 ['M = WᵀW+σ²I','E[z|x] = M⁻¹Wᵀ(x−μ)','Cov(z|x) = σ²M⁻¹'],
 'For scalar W=2, μ=0, σ²=1 and x=3, find the posterior mean and variance.',
 ['M=2²+1=5.','Mean = (1/5)×2×3=1.2.','Variance = 1/5=0.2.'],
 'The marginal observed covariance and the latent posterior covariance act in different spaces and can have different dimensions.',
 ['7-1','7-4'],[
 ['Concept','At fixed W, what happens to the PPCA posterior mean for a given x as isotropic noise variance grows very large?',['It approaches the zero prior mean','It approaches the observed vector x','It grows without bound','It becomes independent of W at every finite variance'],'Higher observation noise makes the prior more influential.','M⁻¹ shrinks as σ² increases, driving M⁻¹Wᵀ(x−μ) toward zero.'],
 ['Calculation','If W=1, σ²=3, μ=1 and x=9, what is E[z|x] in scalar PPCA?',['2','8','3','1'],'Center x and divide W(x−μ) by W²+σ².','(9−1)/(1+3)=2.']]);
lesson(7,'GANs, the optimal discriminator & mode collapse',
 'A GAN generator proposes fake samples. A discriminator tries to distinguish real samples from fake ones. The generator learns through the discriminator’s response.',
 'In the original minimax game, the discriminator maximizes the log probability of correct real/fake labels. At fixed generator, the best discriminator is the ratio of real density to total real and generated density where that total is positive. If the two distributions match, the discriminator reports 1/2 there. Mode collapse means the generator represents only a subset of the data’s variety.',
 ['V(D,G)=E_data[log D(x)]+E_z[log(1−D(G(z)))]','D*(x) = p_data(x)/(p_data(x)+p_g(x))','Common non-saturating generator loss: −E_z[log D(G(z))]'],
 'At one point, p_data(x)=0.3 and p_g(x)=0.1. What is the optimal discriminator value?',
 ['The total density is 0.4.','Divide real density by the total.','D*(x)=0.3/0.4=0.75.'],
 'High realism in a few outputs says little about coverage. Check sample variety to spot mode collapse.',
 ['7-4','8-3'],[
 ['Concept','What is mode collapse?',['The generator produces too narrow a range of samples','The discriminator assigns the same score to matching distributions','The decoder uses all coordinates equally','The model produces independent samples from every real mode'],'A plausible output can still represent only one kind of example.','Several latent inputs map to similar outputs and data modes are missed.'],
 ['Calculation','Where p_data=0.2 and p_g=0.6, what is D*?',['0.25','0.75','0.20','0.33'],'Divide real density by the sum of both densities.','0.2/(0.2+0.6)=0.25.']]);
lesson(7,'Autoencoders & bottlenecks',
 'An encoder compresses the input into a code. A decoder uses the code to reconstruct the input. Training rewards retaining the useful parts of the original.',
 'A bottleneck, denoising task or another constraint prevents an easy identity solution. With centered data, a linear undercomplete autoencoder trained to a global optimum of squared reconstruction loss learns the principal subspace. Its latent axes are not necessarily the PCA axes.',
 ['z = enc(x);  x̂ = dec(z)','Squared reconstruction loss: ‖x−x̂‖²','Denoising variant: reconstruct clean x from corrupted x̃'],
 'Let x=[1,3] and x̂=[2,1]. Find the squared reconstruction error summed over features.',
 ['Residual x−x̂ = [−1,2].','Squared residuals are [1,4].','The sum is 5. The mean across features would be 2.5.'],
 'Reconstructing observed inputs well does not guarantee arbitrary latent vectors decode to realistic samples.',
 ['7-1','7-5','8-3'],[
 ['Concept','What does a denoising autoencoder typically receive and predict?',['Corrupted input and a clean target','Clean input and a random target','A class label and its noise distribution','One sample’s latent code and a different clean sample'],'The useful features should help remove corruption.','Training gives the encoder a corrupted version and asks the decoder to recover the original.'],
 ['Calculation','For x=[2,0] and x̂=[1,2], what is the mean squared reconstruction error across features?',['2.5','5','1.5','3'],'Add the two squared residuals, then divide by two.','Residuals are 1 and −2. Their squares average to 5/2=2.5.']]);
lesson(7,'VAE, ELBO, KL & reparameterization',
 'A variational autoencoder maps each input to a distribution of codes. Reconstruction makes those codes useful. A penalty encourages the encoder’s distributions to stay close to a simple prior.',
 'The ELBO is a lower bound on log pθ(x), with gap KL(qφ(z|x)‖pθ(z|x)). Optimize a reconstruction log likelihood and subtract KL to the prior. A Gaussian encoder turns a standard normal draw into z through μ and σ, allowing gradients to flow to those parameters.',
 ['ELBO = E_q[log pθ(x|z)] − KL(qφ(z|x)‖p(z))','z=μ+σ⊙ε,  ε∼N(0,I)','KL to N(0,I), diagonal q: ½Σᵢ(μᵢ²+σᵢ²−1−log σᵢ²)'],
 'For one code dimension with μ=1 and σ²=1, compute the KL to a standard normal.',
 ['Insert μ²=1 and σ²=1.','log σ²=log 1=0.','KL = ½(1+1−1−0)=0.5 nats.'],
 'The usual training loss is negative ELBO. It adds the KL penalty to negative reconstruction log likelihood.',
 ['6-6','7-6','8-3'],[
 ['Concept','What is the fixed-noise part of Gaussian VAE reparameterization?',['ε drawn from a standard normal','μ produced by the encoder','σ produced by the encoder','z drawn from the decoded likelihood'],'The random source should be independent of learned encoder parameters.','The encoder transforms a sample ε∼N(0,I) into a differentiable expression for z.'],
 ['Calculation','A Gaussian encoder has μ=0 and σ²=4. What is KL to N(0,1), to three decimals?',['0.807','1.500','0.307','2.193'],'Use the natural log of the variance, then multiply the bracket by one-half.','½(4−1−ln 4)≈0.807 nats.']]);
lesson(7,'Gaussian & Bernoulli decoder likelihoods',
 'The decoder predicts a distribution for the data. Choose the likelihood to match the observation you want to model.',
 'Independent Bernoulli outputs give binary cross-entropy for binary observations. A Gaussian decoder with fixed variance gives squared reconstruction error scaled by 1/(2σ²), up to a constant. Learning the variance adds a log-variance term.',
 ['Bernoulli NLL: −Σᵢ[xᵢlog pᵢ+(1−xᵢ)log(1−pᵢ)]','Fixed-variance Gaussian NLL: ‖x−μ(z)‖²/(2σ²) + constant'],
 'A Bernoulli decoder predicts 0.8 for a pixel that is off. What is its negative log likelihood?',
 ['The observed target is x=0.','Its probability is 1−0.8=0.2.','NLL=−ln(0.2)=ln 5 ≈ 1.609.'],
 'A sigmoid output can give a Bernoulli probability for a binary target. A Gaussian likelihood for real-valued measurements uses a different observation model.',
 ['2-4','7-5'],[
 ['Concept','Which likelihood directly yields squared reconstruction error up to scale and a constant?',['Gaussian with fixed variance','Bernoulli with a learned probability','Categorical with three classes','Uniform with fixed finite support'],'Look for an exponent proportional to the negative squared residual.','Taking the negative log of a fixed-variance Gaussian yields the squared residual divided by 2σ².'],
 ['Calculation','A Bernoulli decoder assigns p=0.25 to a binary observation of 1. What is the NLL?',['ln 4','ln(4/3)','0.25','0'],'The modeled probability of the outcome x=1 is p.','−ln(0.25)=ln 4.']]);

