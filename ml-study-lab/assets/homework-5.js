lesson(5,'Embeddings & positional encodings',
 'An embedding maps each token to a vector. Positions provide order information to a Transformer because content-based self-attention alone does not encode absolute order.',
 'A learned embedding can be implemented as a row lookup. A sinusoidal encoding uses pairs of sine and cosine waves at different frequencies. Learned embeddings and positional vectors can be added when their dimensions match. Without positional signals or position-dependent masking, self-attention is permutation-equivariant.',
 ['Token table E∈ℝⱽ ˣ ᵈ;  hₚ = E[tokenₚ] + PEₚ','PE(p,2i) = sin(p/10000²ⁱ/ᵈ)','PE(p,2i+1) = cos(p/10000²ⁱ/ᵈ)'],
 'What are the first sine and cosine positional values at p=0?',
 ['At p=0, each wave sees a zero argument.','sin(0)=0 and cos(0)=1.','The first position contains alternating 0 and 1 entries.'],
 'Token identity embeddings encode what the item is. Positional encodings supply information about where it appears.',
 ['5-2','5-6'],[
 ['Concept','Why do standard bidirectional Transformer layers need a positional signal for order-sensitive tasks?',['Self-attention without position signals is permutation-equivariant','Softmax requires tokens to be sorted alphabetically','The attention matrix is diagonal by construction','Embeddings encode all possible positions automatically'],'Imagine reordering tokens and carrying their output vectors along with them.','Content-only attention changes its outputs by the same permutation of the inputs.'],
 ['Calculation','A learned token table has 1,200 tokens and 32 embedding dimensions. How many scalars are in it?',['38,400','1,232','32,000','1,200'],'Every token has a row of 32 learned values.','1,200×32=38,400.']]);
lesson(5,'Scaled dot-product attention',
 'A query asks which items matter for one output. Keys are used to score those items, and values supply the information that gets averaged.',
 'Take dot products between queries and keys. Divide by the square root of key dimension to control logit scale, then apply softmax across keys in each query row. Multiply the weight matrix by V. Vanilla full self-attention has quadratic score-matrix size in sequence length.',
 ['A = softmax_rows(QKᵀ/√dₖ);  output = AV','With n queries and m keys, A has shape n×m','Self-attention with length n stores n² scores per head in a materialized matrix'],
 'For one query, suppose the scaled scores are [0, ln 3] and the corresponding scalar values are [2,6]. Find the output.',
 ['Exponentiate scores: [1,3].','Normalize to weights [0.25,0.75].','Weighted value = 0.25×2+0.75×6=5.'],
 'Normalize over the keys for each query. Applying softmax down columns answers a different question.',
 ['2-5','5-3','5-4'],[
 ['Concept','Why divide query–key dot products by √dₖ?',['To control logit scale and reduce premature softmax saturation','To make each query dot product zero','To force each value to have unit norm','To replace row-wise softmax with a linear map'],'Independent dot-product terms can increase aggregate variance as dimension grows.','The scaling offsets the typical growth of dot-product variance with key dimension.'],
 ['Calculation','For scaled scores [0,ln 4] and values [1,6], what is the attention output?',['5','4','3.5','4.8'],'Compute the weights [1/5,4/5], then mix the values.','(1/5)×1+(4/5)×6=5.']]);
lesson(5,'Causal masking & autoregressive factorization',
 'An autoregressive model predicts the next token using the tokens that came before. A causal attention mask prevents a position from reading future tokens during training.',
 'Add negative infinity to disallowed attention scores before the row-wise softmax so their probabilities become zero. Each position can usually read itself when inputs are offset relative to prediction targets. Apply the probability chain rule to the generated sequence.',
 ['p(x₁,…,xₙ) = ∏ₜp(xₜ|x₁,…,xₜ₋₁)','Mask: Mᵢⱼ = 0 if j≤i, −∞ if j>i'],
 'In a four-position decoder, list the positions that query 2 can read under standard causal self-attention.',
 ['Allowed key indices satisfy j≤2.','Query 2 sees keys 1 and 2.','The scores for keys 3 and 4 are masked before softmax.'],
 'Setting a banned score to zero before softmax still gives it weight because exp(0)=1.',
 ['4-6','5-2'],[
 ['Concept','Where is an additive causal mask applied in scaled dot-product attention?',['To the scores before softmax','To the values after summation','To the output logits after choosing a class','To the embedding table before token lookup'],'An infinite negative score becomes a zero exponential.','Applying it before normalization removes forbidden keys from the row’s probability mass.'],
 ['Calculation','What multiplies p(A)=0.5 and p(B|A)=0.4 to define p(A,B,C), if p(C|A,B)=0.2?',['0.2, giving joint probability 0.04','0.4, giving joint probability 0.08','0.5, giving joint probability 0.10','1.0, giving joint probability 0.20'],'Include the conditional probability of the last token given both earlier tokens.','0.5×0.4×0.2=0.04.']]);
lesson(5,'Multihead, self- & cross-attention',
 'One head makes one learned comparison of tokens. Multiple heads use separate projections to capture different relationships. Cross-attention lets one sequence consult another.',
 'Self-attention takes queries, keys and values from the same sequence. In encoder–decoder cross-attention, decoder states supply queries and encoder states supply keys and values. Concatenate the head outputs and apply an output projection.',
 ['headᵢ = Attention(QW_Q⁽ⁱ⁾, KW_K⁽ⁱ⁾, VW_V⁽ⁱ⁾)','MultiHead = Concat(head₁,…,headₕ)W_out','Score matrix per head = N_query × N_key'],
 'A decoder with 3 target positions attends to 6 encoder positions. Give the score shape and number of output token representations.',
 ['There is one row per decoder query and one column per encoder key.','Score shape is 3×6.','There are 3 outputs, each combining encoder values for one decoder position.'],
 'Cross-attention output length is the query length, even when the source providing the values is longer.',
 ['5-2','5-6'],[
 ['Concept','What usually supplies keys and values in encoder–decoder cross-attention?',['Encoder representations','Only future decoder tokens','The final output vocabulary','The causal mask rows'],'The decoder uses these representations as the sequence it consults.','The decoder supplies queries and uses keys and values from the encoded source.'],
 ['Calculation','Eight heads each output 16 features per query. How wide is the concatenated vector before output projection?',['128','16','24','256'],'Concatenate along the feature dimension.','8×16=128 features.']]);
lesson(5,'Graph adjacency, message passing & GCN',
 'A graph model exchanges information between neighboring nodes. Stacking layers lets information travel farther across edges.',
 'The adjacency matrix records edges and the degree counts incident neighbors for a simple undirected graph. A standard GCN adds self-loops and uses symmetric degree normalization. The node feature matrix is multiplied by the normalized adjacency on the left and trainable feature weights on the right.',
 ['Ã = A+I;  D̃ᵢᵢ = ΣⱼÃᵢⱼ','H_next = σ(D̃⁻½ Ã D̃⁻½ H W)','Normalized edge weight ij = Ãᵢⱼ/√(d̃ᵢd̃ⱼ)'],
 'For graph 1—2—3, compute the normalized edge coefficient for 1 to 2 after adding self-loops.',
 ['The loop-augmented degrees of nodes 1 and 2 are 2 and 3.','Ã₁₂ is 1.','The normalized coefficient is 1/√6 ≈ 0.408.'],
 'Compute the degree after adding the self-loops when using the loop-augmented normalization.',
 ['4-4','5-6'],[
 ['Concept','What do self-loops add to a message-passing layer?',['A route for each node to include its previous features','A direct edge between every pair of nodes','An extra class label for every node','A guarantee that node degrees become equal'],'A loop connects one node back to itself.','The aggregation sees the node’s own feature vector along with its neighbors.'],
 ['Calculation','With numerator 1 and loop-augmented degrees 4 and 9, what is the symmetric GCN edge coefficient?',['1/6','1/13','1/36','1/3'],'Take the square root of the product of endpoint degrees.','1/√(4×9)=1/6.']]);
lesson(5,'Graph attention, equivariance & graph pooling',
 'A graph attention network learns how strongly to weight each neighbor. Node outputs should follow a relabeling of nodes, while a graph-level output should stay the same.',
 'Graph attention normalizes learned weights over the target node’s eligible neighbors. Shared message functions and symmetric aggregation make node outputs permutation-equivariant. A symmetric readout such as sum, mean or max produces a permutation-invariant graph representation.',
 ['αᵢⱼ = exp(eᵢⱼ)/Σₖ∈N(i)exp(eᵢₖ),  j∈N(i)','Equivariance: f(PAPᵀ,PH) = P f(A,H)','Invariant mean readout: g(H)=(1/n)Σᵢhᵢ'],
 'A node gets neighbor weights 0.25 and 0.75 with scalar messages 2 and 10. Find the aggregate.',
 ['Multiply each message by its weight.','The terms are 0.50 and 7.50.','Sum them to get 8.'],
 'A vector indexed by nodes ordinarily reorders with the nodes. Invariance applies after a suitable graph-level readout.',
 ['5-1','5-5'],[
 ['Concept','Which operation can give a graph-level invariant readout over node embeddings?',['Sum over all nodes','Read only the first indexed node','Concatenate in input index order','Use a separate weight per arbitrary node index'],'The readout should treat node order as irrelevant.','The sum of a collection of embeddings is independent of their input ordering.'],
 ['Calculation','A graph has scalar node features [2,5,8]. What does mean pooling return?',['5','15','8','3'],'Average over all three nodes.','(2+5+8)/3=5.']]);

