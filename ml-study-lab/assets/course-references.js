const connections = [
 [1,2,'Likelihood gives a probabilistic explanation for least squares and classification losses.'],
 [1,6,'Bayes’ rule turns mixture weights and component densities into responsibilities.'],
 [2,3,'Gradient descent extends loss minimization from linear models to multilayer networks.'],
 [3,4,'Initialization, regularization and skip connections help train deeper models.'],
 [3,5,'Attention layers use trainable projections, softmax and gradient-based optimization.'],
 [4,5,'Convolutions share weights over local grids. GNNs extend neighbor aggregation to irregular graphs.'],
 [4,7,'U-Net and autoencoder architectures both use encoders and decoders. Their objectives can differ.'],
 [5,8,'Autoregressive models and diffusion represent different factorizations or generation processes.'],
 [6,7,'Mixtures, PPCA and VAEs use latent variables. They differ in how they infer hidden structure.'],
 [6,8,'Markov transitions connect sampling, forward diffusion and the dynamics of an MDP.'],
 [7,8,'VAEs, flows and diffusion all learn generative models, with different training objectives and sampling paths.'],
];
const bibliography = [
 ['ASU program handbook','https://ai-ms.engineering.asu.edu/wp-content/uploads/sites/124/2025/12/Updated-2025-2026-AI-MS-Handbook-3.pdf','MAE 551 course title'],
 ['Bishop, Pattern Recognition and Machine Learning','https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf','Probability, regression, classification, PPCA, sampling and EM'],
 ['Zhang et al., Dive into Deep Learning','https://d2l.ai/','Neural networks, optimization, convolution and attention'],
 ['Vaswani et al., Attention Is All You Need','https://proceedings.neurips.cc/paper/7181-attention-is-all-you-need','Scaled dot-product attention, multihead attention and positional encoding'],
 ['Kipf & Welling, Graph Convolutional Networks','https://arxiv.org/abs/1609.02907','GCN normalization and message passing'],
 ['Kingma & Welling, Auto-Encoding Variational Bayes','https://arxiv.org/abs/1312.6114','Variational inference and reparameterization'],
 ['Dinh et al., Density Estimation Using Real NVP','https://arxiv.org/abs/1605.08803','Change of variables and affine coupling'],
 ['Ho et al., Denoising Diffusion Probabilistic Models','https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html','Forward noising, noise prediction and generation'],
 ['Sutton & Barto, Reinforcement Learning','https://mitpress.mit.edu/9780262039246/reinforcement-learning/','MDPs, returns, value functions and control']
];
