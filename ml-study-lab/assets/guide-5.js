academyTopic('Convolutions and spatial features', 'How does a network look for the same pattern anywhere?',
 'A convolutional layer slides a small array of weights over an image or field. The same weights are reused at different locations. For each location, the products are summed into one entry in a feature map. Different filters learn to respond to different local patterns.',
 [
  ['Select a neighborhood','A patch of pixels','slide a kernel','One local receptive field','Stride is the shift between patch centers. Padding extends the input at the border.'],
  ['Compare the patch with the weights','Pixel values and kernel weights','multiply and sum','One feature value','A vertical edge kernel can respond strongly where the left and right sides of a patch differ.'],
  ['Stack layers','Local responses across the image','combine','Larger effective receptive fields','Pooling or striding reduces resolution. In a U-Net, matching-resolution skips pass spatial detail into the decoder for dense output.']
 ],
 'For dilation 1: output width = floor((N+2P−K)/S)+1',
 'Shared weights provide a useful inductive bias for spatially recurring features. With suitable boundary handling, unit-stride convolution shifts its result when its input shifts. Padding and subsampling can complicate exact equivariance. A convolutional output can be position-sensitive while a later global readout is invariant to some shifts.',
 'An edge detector can respond to a boundary in a displacement field but also to image annotations or a color bar. Use actual field values or remove unrelated rendering elements before training.',
 ['What changes the number of learned parameters of a normal convolution?', ['Adding another output filter','Moving a fixed filter to another location','Changing stride with kernel and channels fixed'], 'Weights are shared across locations. An extra filter needs a separate set of weights.'],
 ['scope/conv','Slide a real filter over a small image']);
academyTopic('Attention, one query at a time', 'How does one token decide what information to use?',
 'A token is an item in a sequence, such as a word or time step. Attention compares a query with keys, turns the scores into weights, and combines values. “Query” is what one position looks for. “Key” is what each candidate position is scored by. “Value” is what it sends if selected.',
 [
  ['Compare','One query + one key per token','dot products','One score per candidate','Scores can be negative. Similar directions often score highly, while vector magnitude also matters.'],
  ['Normalize','Scores [0, ln 3]','row softmax','Weights [0.25, 0.75]','Softmax converts scores into a row that sums to one. A causal mask can remove future positions before normalization.'],
  ['Mix information','Weights [0.25, 0.75] · Values [2, 6]','weighted sum','Context value 5','The result is 0.25×2+0.75×6. Query and key determine who contributes. The values determine what gets mixed.']
 ],
 'Attention(Q,K,V) = softmax_rows(QKᵀ/√dₖ + mask)V',
 'Scaling dot products by √dₖ helps control their magnitude as the key dimension increases. Standard multihead attention uses different learned projections per head. The weights are routing coefficients in a specific forward pass and do not automatically measure causal importance.',
 'In the microscope, select a different query, toggle a causal mask, and change temperature. Watch the scores, weights and weighted value update.',
 ['Which quantity supplies the actual content combined in the output?', ['Values','Keys alone','The mask'], 'The query and keys produce weights. Those weights multiply the values.'],
 ['scope/attention','Inspect the score, weight, and value of each token']);
academyTopic('How a Transformer uses attention', 'What gets added around attention to make a full model?',
 'Attention mixes information across tokens. A Transformer also uses a feed-forward network on each token, residual connections, and normalization. Positional information tells the model something about order. In a decoder, a causal mask can stop a token from reading future tokens.',
 [
  ['Represent position','Token embedding + position information','combine','Input vectors','Content-only attention without position signals or an order-dependent mask is permutation-equivariant.'],
  ['Route and transform','Attention heads + shared tokenwise MLP','compose','Updated token vectors','Heads use distinct projections. Feed-forward layers process each output position separately. Residual paths carry previous features forward.'],
  ['Predict a sequence','Previous tokens are available','mask future','Predict the next token','An autoregressive factorization trains each conditional on earlier items. During generation, the model feeds predicted tokens back in.']
 ],
 'p(x₁,…,xₜ) = ∏ᵢ p(xᵢ | x₁,…,xᵢ₋₁);  full attention forms n×n scores per head',
 'Encoder self-attention can mix information bidirectionally. Decoder causal attention limits what each position can see. Cross-attention uses queries from one sequence and keys/values from another. Sequence length, attention patterns, and feature width shape memory and compute costs.',
 'For a measured time series, choose whether future measurements are available. A real-time forecaster must not use information from after the prediction time.',
 ['In encoder–decoder cross-attention, what sets the number of output vectors?', ['Number of queries','Number of keys only','Number of value dimensions'], 'There is one aggregated output per query row.'],
 ['lab/causal','Move a query through a causal attention mask']);
academyTopic('Graph networks and message passing', 'What if there is no regular grid?',
 'A graph contains nodes and edges. A graph neural network updates a node using messages from its neighbors. A molecular atom, a mesh point, or a component in a mechanical assembly can be a node. Edges describe which items exchange information.',
 [
  ['Represent the structure','Node features and edges','choose','For each node, a neighbor set','Adding self-loops lets each node contribute its previous features to its own update.'],
  ['Collect messages','Neighbor features','sum, mean, or attention','Aggregated message','Sum pooling is insensitive to the order of neighbors. Normalization can limit the scale of updates at high-degree nodes.'],
  ['Repeat and read out','One hop per message-passing layer','stack','Node predictions or graph prediction','A global readout can pool node features into a single quantity for the whole graph.']
 ],
 'One example: h′ᵢ = activation(mean of transformed neighbor features, including self)',
 'Node relabeling should reorder node outputs in the same way, known as permutation equivariance. A graph-level prediction can instead be invariant. More layers enlarge the accessible neighborhood, though repeated averaging can make node embeddings less distinguishable.',
 'On a finite-element mesh, distinguish geometric position and material conditions from the arbitrary integer IDs of the nodes.',
 ['After one local message-passing round, can a node directly depend on a node two hops away if input features contain no global information?', ['No, it needs another round or a direct connection','Yes, because the weight matrix is shared','Yes, if the readout is permutation-invariant'], 'A local layer gathers from adjacent nodes only. The next round can gather information those nodes just received.'],
 ['lab/graph','Watch a signal travel from node to node']);

