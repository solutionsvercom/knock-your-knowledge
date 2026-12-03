/** Authored quizzes from KYK Introduction to AI module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const INTRO = [
  q(
    "t01-v01-q1",
    "Who coined the term 'Artificial Intelligence' at the Dartmouth Workshop in 1956?",
    ["Alan Turing", "John McCarthy", "Marvin Minsky", "Geoffrey Hinton"],
    1
  ),
  q(
    "t01-v01-q2",
    "What test was proposed by Alan Turing in 1950 to evaluate if a machine can exhibit human-like intelligence?",
    [
      "The Dartmouth Test",
      "The Imitation Game / Turing Test",
      "The Perceptron Evaluation",
      "The Backpropagation Check",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "How is Artificial Narrow Intelligence (ANI) distinguished from Artificial General Intelligence (AGI)?",
    [
      "ANI performs general human reasoning across all fields; AGI plays chess.",
      "ANI operates on quantum hardware; AGI runs on GPUs.",
      "ANI is designed for specific tasks; AGI refers to hypothetical human-level cognitive AI.",
      "ANI requires neural networks; AGI uses rule-based IF-ELSE statements.",
    ],
    2
  ),
  q(
    "t01-v01-q4",
    "Which major branch of AI focuses on enabling machines to understand, interpret, and generate human languages?",
    ["Robotics", "Computer Vision", "Natural Language Processing (NLP)", "Expert Systems"],
    2
  ),
  q(
    "t01-v01-q5",
    "What historical event in AI development occurred in 1997 involving IBM Deep Blue?",
    [
      "Passing the Turing Test in natural English",
      "Defeating world chess champion Garry Kasparov",
      "Inventing the backpropagation algorithm",
      "Creating the first autonomous self-driving car",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Which basic building block of artificial neural networks represents a single-layer mathematical neuron?",
    ["Decision Tree", "Perceptron", "Transformer", "Support Vector Machine"],
    1
  ),
  q(
    "t01-v01-q7",
    "What is the primary function of the backpropagation algorithm during neural network training?",
    [
      "Generating synthetic training images",
      "Calculating error gradients to update network weights and biases",
      "Converting text into speech audio",
      "Exporting models to ONNX formats",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "Which AI Ethics principle addresses preventing algorithmic discrimination stemming from historical training data?",
    ["High Throughput", "Fairness & Bias Mitigation", "Model Quantization", "Hyperparameter Tuning"],
    1
  ),
];

const CORE = [
  q(
    "t01-v02-q1",
    "Which machine learning paradigm trains models using labeled dataset pairs of inputs and ground-truth target outputs?",
    ["Unsupervised Learning", "Supervised Learning", "Reinforcement Learning", "Clustering"],
    1
  ),
  q(
    "t01-v02-q2",
    "What core component of an artificial neuron multiplies input features before adding a bias term?",
    ["Loss Function", "Weights", "Hyperparameters", "Activation Threshold"],
    1
  ),
  q(
    "t01-v02-q3",
    "What algorithm calculates partial error gradients backwards through neural network layers to update weights during training?",
    ["K-Means Clustering", "Backpropagation", "Decision Tree Splitting", "Principal Component Analysis"],
    1
  ),
  q(
    "t01-v02-q4",
    "Which neural network architecture uses spatial convolutional filters to extract features from image datasets?",
    [
      "Recurrent Neural Network (RNN)",
      "Convolutional Neural Network (CNN)",
      "Multilayer Perceptron (MLP)",
      "Transformer",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "What key architectural mechanism enables Transformer models to weigh contextual connections between all tokens in a sequence simultaneously?",
    ["Recurrent Memory Cells", "Self-Attention", "Max Pooling", "Gradient Clipping"],
    1
  ),
  q(
    "t01-v02-q6",
    "In machine learning, what term refers to settings configured before model training begins (e.g. learning rate, number of hidden layers)?",
    ["Model Parameters", "Hyperparameters", "Loss Metrics", "Feature Embeddings"],
    1
  ),
  q(
    "t01-v02-q7",
    "What machine learning paradigm trains autonomous agents to take actions in an environment to maximize cumulative rewards?",
    ["Supervised Classification", "Reinforcement Learning", "Unsupervised Clustering", "Feature Scaling"],
    1
  ),
  q(
    "t01-v02-q8",
    "What AI Ethics requirement ensures automated neural network predictions can be audited and interpreted by human operators?",
    [
      "Model Quantization",
      "Explainability & Transparency (XAI)",
      "Distributed Training",
      "Data Imputation",
    ],
    1
  ),
];

const HANDS_ON = [
  q(
    "t01-v03-q1",
    "What is the primary function of setting manual seeds (e.g. torch.manual_seed(42)) in PyTorch code?",
    [
      "To speed up GPU matrix multiplication",
      "To ensure exact pseudo-random number reproducibility across different runs",
      "To convert 2D matrices into 1D vectors",
      "To automatically download pre-trained model weights",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "Which method in PyTorch moves a tensor or model to GPU hardware memory for accelerated execution?",
    ["tensor.gpu()", "tensor.to('cuda')", "tensor.accelerate()", "tensor.compile()"],
    1
  ),
  q(
    "t01-v03-q3",
    "What PyTorch method zeroes out parameter gradients prior to executing a new backward pass in a training loop?",
    ["loss.backward()", "optimizer.zero_grad()", "optimizer.step()", "model.eval()"],
    1
  ),
  q(
    "t01-v03-q4",
    "In a PyTorch custom class subclassing nn.Module, which method must be overridden to define computation flow?",
    ["__init__()", "forward()", "predict()", "fit()"],
    1
  ),
  q(
    "t01-v03-q5",
    "Which evaluation metric represents the harmonic mean of Precision and Recall in classification models?",
    ["Accuracy", "F1-Score", "Mean Squared Error", "R-Squared"],
    1
  ),
  q(
    "t01-v03-q6",
    "What operational advantage does hosting AI agent state on a server (e.g. Agentspan) provide?",
    [
      "It eliminates the need for Python code",
      "It ensures state resilience, allowing tasks to resume if local Python processes crash",
      "It converts LLM tokens into SQL queries",
      "It bypasses API key authentication",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "Which PyTorch module defines a fully connected linear neural network layer?",
    ["nn.Conv2d", "nn.Linear", "nn.LSTM", "nn.Embedding"],
    1
  ),
  q(
    "t01-v03-q8",
    "What method updates PyTorch model parameters using computed gradients and the active optimization algorithm?",
    ["loss.backward()", "optimizer.step()", "model.train()", "torch.no_grad()"],
    1
  ),
];

const PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary purpose of establishing a simple baseline model before building a complex deep neural network?",
    [
      "To bypass data preprocessing entirely",
      "To establish a minimum benchmark performance metric to measure deep learning improvements against",
      "To format hyperparameter grid search logs",
      "To export models to C++ binaries",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "Why is it critical to separate datasets into disjoint Training, Validation, and Test sets?",
    [
      "To speed up GPU batch processing",
      "To evaluate true generalization performance and prevent data leakage during hyperparameter tuning",
      "To convert numerical features into categorical strings",
      "To reduce disk storage requirements",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "Which metric provides a balanced evaluation of classification models on imbalanced datasets by calculating the harmonic mean of Precision and Recall?",
    ["Accuracy", "F1-Score", "Mean Absolute Error (MAE)", "R-Squared"],
    1
  ),
  q(
    "t01-v04-q4",
    "What tool or framework allows wrapping PyTorch or TensorFlow model inference into interactive web user interfaces for portfolio demonstration?",
    ["Streamlit / Gradio", "SQLite3", "Nodemon", "Webpack"],
    0
  ),
  q(
    "t01-v04-q5",
    "Which technique helps prevent overfitting in deep neural networks by randomly deactivating a fraction of neurons during training?",
    ["One-Hot Encoding", "Dropout", "Batch Normalization", "K-Fold Cross Validation"],
    1
  ),
  q(
    "t01-v04-q6",
    "What core component of Responsible AI focuses on auditing models to explain individual automated prediction pathways to human users?",
    [
      "Explainable AI (XAI) & Transparency",
      "Model Quantization",
      "Grid Search Optimization",
      "Feature Scaling",
    ],
    0
  ),
  q(
    "t01-v04-q7",
    "When deploying an AI model as a REST API microservice, what lightweight Python framework is commonly used to serve low-latency prediction endpoints?",
    ["FastAPI / Flask", "React.js", "Pygame", "Jupyter Notebook"],
    0
  ),
  q(
    "t01-v04-q8",
    "What element is essential for a professional AI capstone portfolio repository on GitHub?",
    [
      "Hardcoded API secret keys in source files",
      "Clear README documentation with problem statement, installation steps, architecture diagrams, and reproduction instructions",
      "Deleting all test suite scripts",
      "Storing raw 100GB datasets directly in Git commits",
    ],
    1
  ),
];

export const AI_FUNDAMENTALS_MODULE1_QUIZZES = {
  "t01-v01": INTRO,
  "t01-v02": CORE,
  "t01-v03": HANDS_ON,
  "t01-v04": PROJECT,
};

const ML_INTRO = [
  q(
    "t02-v01-q1",
    "How did Arthur Samuel famously define Machine Learning in 1959?",
    [
      "A system of nested IF-ELSE conditional rules",
      "The field of study that gives computers the ability to learn without being explicitly programmed",
      "A method for compiling C++ code into assembly language",
      "Storing data in relational SQL tables",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "In Tom Mitchell's formal ML framework (Task T, Performance P, Experience E), what does 'E' represent?",
    ["Error Rate", "Experience (data/interactions)", "Execution Speed", "Evaluation Metric"],
    1
  ),
  q(
    "t02-v01-q3",
    "How does Machine Learning fundamentally differ from Traditional Software Programming?",
    [
      "ML takes Data + Rules to output Answers",
      "ML takes Data + Answers (labels) to learn Rules/Models that generalize to new inputs",
      "Traditional programming requires GPUs; ML runs only on CPUs",
      "Traditional programming uses neural networks exclusively",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "Which Learning Paradigm operates on datasets containing explicit target labels (Y)?",
    ["Unsupervised Learning", "Supervised Learning", "Clustering", "Heuristic Optimization"],
    1
  ),
  q(
    "t02-v01-q5",
    "What type of ML task predicts continuous numerical output values (e.g. house prices or stock trends)?",
    ["Classification", "Regression", "Clustering", "Dimensionality Reduction"],
    1
  ),
  q(
    "t02-v01-q6",
    "Which learning paradigm discovers hidden clusters or patterns in completely UNLABELED datasets?",
    ["Supervised Learning", "Unsupervised Learning", "Binary Classification", "Linear Regression"],
    1
  ),
  q(
    "t02-v01-q7",
    "What learning framework optimizes an autonomous agent's decision policy through environment interaction rewards?",
    ["Supervised Learning", "Reinforcement Learning", "Supervised Regression", "Naive Bayes"],
    1
  ),
  q(
    "t02-v01-q8",
    "Why is a dataset split into separate Training, Validation, and Test sets?",
    [
      "To increase model training speed on GPUs",
      "To evaluate true generalization performance and prevent overfitting during hyperparameter tuning",
      "To convert numerical features into categorical strings",
      "To compress database storage",
    ],
    1
  ),
];

const ML_CORE = [
  q(
    "t02-v02-q1",
    "Which error component stems from overly simplifying assumptions in a model, leading to underfitting?",
    ["High Variance", "High Bias", "Irreducible Error", "Bayes Error"],
    1
  ),
  q(
    "t02-v02-q2",
    "What phenomenon occurs when a model memorizes training set noise, yielding low training error but high test error?",
    ["Underfitting", "Overfitting", "High Bias", "Convergence"],
    1
  ),
  q(
    "t02-v02-q3",
    "How do model parameters differ from hyperparameters?",
    [
      "Parameters are set before training; Hyperparameters are learned from data",
      "Parameters are learned from training data; Hyperparameters are set prior to training",
      "Parameters apply only to regression; Hyperparameters apply to classification",
      "Parameters are evaluated on test data only",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "Which ensemble method combines parallel independent base models trained on bootstrap subsets to reduce variance?",
    ["Boosting", "Bagging (Bootstrap Aggregating)", "Stacking", "Feature Selection"],
    1
  ),
  q(
    "t02-v02-q5",
    "Which sequential ensemble algorithm fits weak learners iteratively on residual errors to reduce bias?",
    ["Random Forest", "Boosting (e.g. AdaBoost, XGBoost)", "K-Means", "Principal Component Analysis"],
    1
  ),
  q(
    "t02-v02-q6",
    "What evaluation metric calculates the harmonic mean of Precision and Recall?",
    ["Accuracy", "F1-Score", "Mean Squared Error (MSE)", "ROC-AUC"],
    1
  ),
  q(
    "t02-v02-q7",
    "Which regression metric measures the proportion of target variance explained by model predictions?",
    ["Mean Absolute Error (MAE)", "R-squared (R^2)", "Confusion Matrix", "Recall"],
    1
  ),
  q(
    "t02-v02-q8",
    "What search technique samples hyperparameter configurations randomly from probability distributions?",
    ["Grid Search", "Random Search", "Linear Search", "Exhaustive Search"],
    1
  ),
];

const ML_HANDS_ON = [
  q(
    "t02-v03-q1",
    "Which Scikit-Learn function splits datasets into isolated training and testing subsets?",
    ["data_slice()", "train_test_split()", "kfold_split()", "dataset_partition()"],
    1
  ),
  q(
    "t02-v03-q2",
    "Why must feature scaling parameters be computed EXCLUSIVELY on the training dataset?",
    [
      "To reduce RAM memory usage",
      "To prevent data leakage from the test set into model training",
      "To convert numerical features into text strings",
      "To force weights to equal zero",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "Which Scikit-Learn method fits a transformer object on data and immediately applies the transformation in one call?",
    ["transform_fit()", "fit_transform()", "run_scaler()", "apply_fit()"],
    1
  ),
  q(
    "t02-v03-q4",
    "What Scikit-Learn parameter in `train_test_split` ensures class distributions in classification targets remain balanced across splits?",
    ["balance=True", "stratify=y", "shuffle=False", "normalize=True"],
    1
  ),
  q(
    "t02-v03-q5",
    "Which Scikit-Learn tool performs exhaustive search over a specified hyperparameter grid using cross-validation?",
    ["RandomSearch", "GridSearchCV", "AutoTuner", "HyperParamOptimizer"],
    1
  ),
  q(
    "t02-v03-q6",
    "What feature attribute in trained DecisionTree or RandomForest estimators provides relative feature predictive contributions?",
    ["model.coef_", "model.feature_importances_", "model.weights_", "model.score_"],
    1
  ),
  q(
    "t02-v03-q7",
    "Which classification metric represents the proportion of true positive predictions among all positive predictions made by the model?",
    ["Recall", "Precision", "Accuracy", "Specificity"],
    1
  ),
  q(
    "t02-v03-q8",
    "What function in Scikit-Learn computes cross-validation performance scores across k folds in a single execution?",
    ["cross_val_score()", "evaluate_folds()", "kfold_score()", "model_validate()"],
    0
  ),
];

const ML_PROJECT = [
  q(
    "t02-v04-q1",
    "What is the primary reason for establishing a simple baseline model before building complex neural networks?",
    [
      "Baseline models eliminate the need for data cleaning",
      "Baseline models provide a benchmark metric to verify if complex algorithms add real value",
      "Baseline models automatically tune hyperparameters",
      "Baseline models compress large datasets into SQL tables",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "Why is it crucial to keep the Test dataset isolated during hyperparameter tuning and model selection?",
    [
      "To save GPU memory",
      "To prevent data leakage and obtain an unbiased estimate of true generalization error",
      "To convert numerical columns into categorical strings",
      "Test datasets are only used in unsupervised learning",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Which Python library module is commonly used to serialize and save trained Scikit-Learn models to disk?",
    ["Joblib / Pickle", "Pandas", "Matplotlib", "Requests"],
    0
  ),
  q(
    "t02-v04-q4",
    "In a MERN or Python ML stack, what tool enables building rapid interactive web UIs for demonstrating models?",
    ["Streamlit or Gradio", "SQLite3", "Nodemon", "Webpack"],
    0
  ),
  q(
    "t02-v04-q5",
    "Which metric provides a balanced evaluation on imbalanced datasets by calculating the harmonic mean of Precision and Recall?",
    ["Accuracy", "F1-Score", "Mean Squared Error (MSE)", "R-Squared"],
    1
  ),
  q(
    "t02-v04-q6",
    "What is the recommended root folder structure for a clean, recruiter-ready Machine Learning repository?",
    [
      "All files stored in a single folder without subdirectories",
      "/data, /notebooks, /src, /model, app.py, and README.md",
      "Storing raw datasets inside node_modules",
      "Deleting source code and keeping only binary weights",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "What evaluation metric is best suited for regression problems when large prediction errors need to be heavily penalized?",
    ["Root Mean Squared Error (RMSE)", "Accuracy", "F1-Score", "Silhouette Score"],
    0
  ),
  q(
    "t02-v04-q8",
    "What essential component transforms a Jupyter Notebook into a complete portfolio-ready project?",
    [
      "Deleting code comments",
      "Clear README documentation with problem statement, methodology, results, and deployment steps",
      "Hardcoding credentials in source files",
      "Committing 10GB raw video files to Git",
    ],
    1
  ),
];

export const AI_FUNDAMENTALS_MODULE2_QUIZZES = {
  "t02-v01": ML_INTRO,
  "t02-v02": ML_CORE,
  "t02-v03": ML_HANDS_ON,
  "t02-v04": ML_PROJECT,
};

const NN_INTRO = [
  q(
    "t03-v01-q1",
    "Who introduced the first mathematical model of an artificial neuron (Threshold Logic Unit) in 1943?",
    [
      "Frank Rosenblatt and Bernard Widrow",
      "Warren McCulloch and Walter Pitts",
      "David Rumelhart and Geoffrey Hinton",
      "Alan Turing and John von Neumann",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "What fundamental limitation of the single-layer Perceptron was highlighted by Minsky and Papert in 1969?",
    [
      "It cannot process floating-point numbers.",
      "It cannot solve non-linearly separable problems like the XOR gate.",
      "It cannot utilize matrix multiplication.",
      "It requires GPU hardware acceleration.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "In an artificial neuron, what mathematical operation is performed prior to applying the activation function?",
    [
      "Calculating the derivative matrix",
      "Computing the weighted sum of inputs plus bias (z = sum(w_i * x_i) + b)",
      "Executing backpropagation error assignment",
      "Performing Euclidean distance clustering",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "Why are non-linear activation functions necessary when stacking multiple layers in a neural network?",
    [
      "Without non-linearity, stacking linear layers reduces to a single simple linear transformation.",
      "To convert binary outputs into integer labels.",
      "To prevent weights from being updated during training.",
      "To store parameters in browser cookies.",
    ],
    0
  ),
  q(
    "t03-v01-q5",
    "Which activation function computes f(z) = max(0, z), outputting 0 for negative values and z for positive values?",
    ["Sigmoid", "Rectified Linear Unit (ReLU)", "Hyperbolic Tangent (Tanh)", "Softmax"],
    1
  ),
  q(
    "t03-v01-q6",
    "What name is given to the unidirectional pass of input data through hidden layers to produce a final prediction?",
    ["Backpropagation", "Forward Propagation (Forward Pass)", "Gradient Descent", "Cross-Validation"],
    1
  ),
  q(
    "t03-v01-q7",
    "What core mathematical principle allows Backpropagation to calculate loss gradients backward through multiple layers?",
    ["The Pythagorean Theorem", "The Chain Rule of Calculus", "Bayes' Theorem", "Euclidean Distance"],
    1
  ),
  q(
    "t03-v01-q8",
    "What optimization algorithm adjusts neural network weights in the direction opposite to the computed loss gradient?",
    ["K-Means Clustering", "Gradient Descent", "Principal Component Analysis", "Decision Tree Pruning"],
    1
  ),
];

const NN_CORE = [
  q(
    "t03-v02-q1",
    "What is the linear combination formula computed at layer l in forward propagation?",
    [
      "Z[l] = W[l] / A[l-1] + b[l]",
      "Z[l] = W[l] * A[l-1] + b[l]",
      "Z[l] = sigmoid(W[l])",
      "Z[l] = W[l] + b[l] * A[l-1]",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "Which mathematical technique allows backpropagation to calculate error gradients with respect to early layer weights?",
    ["Taylor Series Expansion", "Chain Rule of Calculus", "L'Hopital's Rule", "Fourier Transform"],
    1
  ),
  q(
    "t03-v02-q3",
    "Which activation function is most susceptible to the Vanishing Gradient Problem in deep architectures?",
    ["ReLU", "Leaky ReLU", "Sigmoid", "Linear"],
    2
  ),
  q(
    "t03-v02-q4",
    "According to the Universal Approximation Theorem, what is required for a feedforward network to approximate continuous functions?",
    [
      "At least 100 hidden layers",
      "A single hidden layer with a finite number of non-linear neurons",
      "Linear activation functions exclusively",
      "Unweighted connections",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "What loss function is standard for training multi-class classification neural networks?",
    [
      "Mean Squared Error (MSE)",
      "Categorical Cross-Entropy (Softmax Loss)",
      "Hinge Loss",
      "Mean Absolute Error (MAE)",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "How does Gradient Descent update weight matrices W given learning rate alpha and gradient dL/dW?",
    [
      "W = W + alpha * dL/dW",
      "W = W - alpha * dL/dW",
      "W = dL/dW / alpha",
      "W = W * alpha",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "What is the primary benefit of the Rectified Linear Unit (ReLU) activation function f(z) = max(0, z)?",
    [
      "Outputs values strictly between -1 and +1",
      "Constant gradient of 1 for z > 0, preventing vanishing gradients",
      "Smooth differentiable curve everywhere",
      "Eliminates need for bias terms",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "What activation function is typically placed at the output layer for multi-class single-label classification?",
    ["Sigmoid", "Softmax", "ReLU", "Linear"],
    1
  ),
];

const NN_HANDS_ON = [
  q(
    "t03-v03-q1",
    "Which Python function in PyTorch clears accumulated parameter gradients before executing a new backward pass?",
    ["loss.backward()", "optimizer.zero_grad()", "optimizer.step()", "model.eval()"],
    1
  ),
  q(
    "t03-v03-q2",
    "When implementing a custom neural network class in PyTorch, which method must be overridden to define computation?",
    ["__init__()", "forward()", "predict()", "train()"],
    1
  ),
  q(
    "t03-v03-q3",
    "What matrix operation symbol is used in Python 3.5+ / NumPy for performing matrix multiplication?",
    ["*", "@", "%", "^"],
    1
  ),
  q(
    "t03-v03-q4",
    "Which method moves a PyTorch model or tensor to GPU hardware memory for accelerated computation?",
    ["model.gpu()", "model.to('cuda')", "model.accelerate()", "model.compile()"],
    1
  ),
  q(
    "t03-v03-q5",
    "What is the primary function of setting manual random seeds (e.g. np.random.seed(42)) during weight initialization?",
    [
      "To speed up matrix multiplication",
      "To ensure exact pseudo-random weight reproducibility across runs",
      "To prevent model overfitting",
      "To scale input values between 0 and 1",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In PyTorch, what function executes automatic differentiation to compute gradients across all network parameters?",
    ["optimizer.step()", "loss.backward()", "model.train()", "torch.no_grad()"],
    1
  ),
  q(
    "t03-v03-q7",
    "Which Keras layer flattens multi-dimensional input images (e.g., 28x28) into a 1D feature array (784)?",
    ["Dense", "Flatten", "Conv2D", "Reshape"],
    1
  ),
  q(
    "t03-v03-q8",
    "What operational benefit does server-side state persistence provide for AI agent execution?",
    [
      "Eliminates the need for Python code",
      "Ensures agent state persists and tasks resume if local processes crash",
      "Converts text into SQL automatically",
      "Bypasses API authentication key checks",
    ],
    1
  ),
];

const NN_PROJECT = [
  q(
    "t03-v04-q1",
    "What is the primary reason for establishing a simple baseline model before building a complex deep neural network?",
    [
      "Baseline models eliminate the need for data cleaning.",
      "Baseline models provide a benchmark metric to verify if deep learning architectures add real value.",
      "Baseline models automatically tune hyperparameter grids.",
      "Baseline models compress large datasets into SQL databases.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "Why is it critical to isolate the Test dataset during hyperparameter tuning and model selection?",
    [
      "To speed up GPU batch matrix multiplication.",
      "To prevent data leakage and obtain an unbiased estimate of true generalization error.",
      "To convert numerical features into categorical strings.",
      "Test datasets are only used in unsupervised learning.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "In PyTorch, which method clears accumulated parameter gradients before executing a new backward pass?",
    ["loss.backward()", "optimizer.zero_grad()", "optimizer.step()", "model.eval()"],
    1
  ),
  q(
    "t03-v04-q4",
    "Which initialization technique maintains activation variance across deep layers when using ReLU activation functions?",
    [
      "Zero Initialization",
      "Kaiming (He) Initialization",
      "One Initialization",
      "Random Large Uniform Initialization",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "Which regularization technique deactivates a random fraction of neurons during each forward pass during training?",
    ["One-Hot Encoding", "Dropout", "Batch Normalization", "K-Fold Cross Validation"],
    1
  ),
  q(
    "t03-v04-q6",
    "What function in Keras/TensorFlow normalizes raw output logits into a valid probability distribution summing to 1?",
    ["Sigmoid", "Softmax", "ReLU", "Linear"],
    1
  ),
  q(
    "t03-v04-q7",
    "Which tool enables building interactive web applications for demonstrating trained deep learning models to recruiters?",
    ["Streamlit / Gradio", "SQLite3", "Nodemon", "Webpack"],
    0
  ),
  q(
    "t03-v04-q8",
    "What essential component transforms a GitHub neural network repository into a professional portfolio submission?",
    [
      "Deleting code comments",
      "Comprehensive README documentation with problem statement, architecture diagrams, loss curves, and reproduction steps.",
      "Hardcoding secret API keys in source code",
      "Committing 10GB raw video files to Git",
    ],
    1
  ),
];

export const AI_FUNDAMENTALS_MODULE3_QUIZZES = {
  "t03-v01": NN_INTRO,
  "t03-v02": NN_CORE,
  "t03-v03": NN_HANDS_ON,
  "t03-v04": NN_PROJECT,
};

const NLP_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary difference between Natural Language Understanding (NLU) and Natural Language Generation (NLG)?",
    [
      "NLU requires GPUs, whereas NLG runs on CPUs.",
      "NLU parses text to extract meaning/sentiment, while NLG produces output text or summaries.",
      "NLU handles audio speech processing, while NLG handles written text.",
      "NLU uses rule-based systems exclusively, while NLG uses deep learning.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "Which text preprocessing step splits a continuous block of raw text into smaller individual units?",
    ["Lemmatization", "Stemming", "Tokenization", "Part-of-Speech Tagging"],
    2
  ),
  q(
    "t04-v01-q3",
    "How does Stemming fundamentally differ from Lemmatization?",
    [
      "Stemming uses dictionary headwords, while Lemmatization chops suffixes crudely.",
      "Stemming is a crude heuristic that chops affixes, while Lemmatization uses morphological analysis and dictionaries.",
      "Stemming is slower and more computationally expensive than Lemmatization.",
      "Stemming preserves parts of speech, while Lemmatization ignores word context.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "What is the stemmed output of the word 'studies' using a typical Porter Stemmer vs. its lemmatized output?",
    [
      "Stemmed: 'study' | Lemmatized: 'studi'",
      "Stemmed: 'studi' | Lemmatized: 'study'",
      "Stemmed: 'stud' | Lemmatized: 'studies'",
      "Stemmed: 'studying' | Lemmatized: 'study'",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "Which core NLP task identifies and classifies specific proper nouns in text, such as names of people, locations, and organizations?",
    [
      "Sentiment Analysis",
      "Part-of-Speech Tagging",
      "Named Entity Recognition (NER)",
      "Syntactic Parsing",
    ],
    2
  ),
  q(
    "t04-v01-q6",
    "Which python library is specifically known for high-speed, production-ready NLP processing pipelines?",
    ["NLTK", "spaCy", "Matplotlib", "NumPy"],
    1
  ),
  q(
    "t04-v01-q7",
    "What major historical revolution occurred in NLP during the late 1980s and 1990s?",
    [
      "Shift from deep learning to rule-based grammar systems.",
      "Shift from handcrafted symbolic rules to data-driven statistical and probabilistic models.",
      "Invention of large language models (LLMs).",
      "Complete abandonment of tokenization techniques.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "Why do modern Large Language Models (LLMs) largely skip traditional stemming and lemmatization steps?",
    [
      "LLMs cannot process text data.",
      "Subword tokenization (BPE/WordPiece) breaks words into meaningful fragments, allowing models to learn relationships natively.",
      "Stemming and lemmatization are illegal in open-source AI frameworks.",
      "LLMs only operate on numerical image pixels.",
    ],
    1
  ),
];

const NLP_CORE = [
  q(
    "t04-v02-q1",
    "What fundamental hypothesis states that words occurring in similar contexts share similar semantic meanings?",
    [
      "Zipf's Law",
      "The Distributional Hypothesis",
      "The Markov Property",
      "The Church-Turing Thesis",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "In TF-IDF vectorization, what effect does the Inverse Document Frequency (IDF) component have?",
    [
      "Increases the weight of words that appear in every document",
      "Downweights terms that appear frequently across the overall corpus while highlighting rare words",
      "Converts text into one-hot encoded binary vectors",
      "Replaces words with character n-grams",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "Which Word2Vec model architecture predicts a target word given its surrounding context words?",
    ["Skip-gram", "Continuous Bag-of-Words (CBOW)", "GloVe", "FastText"],
    1
  ),
  q(
    "t04-v02-q4",
    "What architectural innovation allows FastText to generate meaningful embeddings for out-of-vocabulary (OOV) words?",
    [
      "Global matrix factorization",
      "Representing words as bags of character n-grams",
      "Bi-directional self-attention",
      "Recurrent memory cells",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "In a Sequence-to-Sequence model with Attention, what primary bottleneck does the attention mechanism eliminate?",
    [
      "Tokenization latency",
      "The bottleneck of compressing an entire source sequence into a single fixed-length context vector",
      "Gradient descent learning rate tuning",
      "Character-level vocabulary limits",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "What core formula computes scaled dot-product attention in the Transformer architecture?",
    [
      "Attention(Q,K,V) = Q * K * V",
      "Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) * V",
      "Attention(Q,K,V) = sigmoid(W_1 Q + W_2 K)",
      "Attention(Q,K,V) = max(0, QK^T)",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "Which pre-training objective requires the BERT model to predict masked tokens bidirectionally from surrounding context?",
    [
      "Autoregressive Causal Language Modeling",
      "Masked Language Modeling (MLM)",
      "Continuous Skip-gram",
      "Sequence-to-sequence translation",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "Why are positional encodings explicitly added to token embeddings in Transformer models?",
    [
      "To scale vector dimensions to 300",
      "Because self-attention is permutation-invariant and lacks inherent sequence order awareness",
      "To perform word sense disambiguation",
      "To prevent overfitting on small training corpora",
    ],
    1
  ),
];

const NLP_HANDS_ON = [
  q(
    "t04-v03-q1",
    "Which NLTK function splits a raw text string into a list of individual word tokens?",
    ["nltk.split()", "word_tokenize()", "nltk.extract_tokens()", "spacy.tokenize()"],
    1
  ),
  q(
    "t04-v03-q2",
    "What is the primary difference in output between NLTK's PorterStemmer and WordNetLemmatizer for 'studies'?",
    [
      "PorterStemmer outputs 'study', Lemmatizer outputs 'studi'",
      "PorterStemmer outputs 'studi', Lemmatizer outputs 'study'",
      "Both output 'studi'",
      "Both output 'study'",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "In spaCy, which attribute of a processed Doc object contains all extracted named entities?",
    ["doc.tokens", "doc.ents", "doc.entities", "doc.tags"],
    1
  ),
  q(
    "t04-v03-q4",
    "Which Scikit-Learn class converts a collection of text documents into a matrix of TF-IDF features?",
    ["CountVectorizer", "TfidfVectorizer", "Word2VecTransformer", "TextMatrixEncoder"],
    1
  ),
  q(
    "t04-v03-q5",
    "Which Scikit-Learn class combines feature extraction and model estimation into a single reusable object?",
    [
      "sklearn.pipeline.Pipeline",
      "sklearn.model.Wrapper",
      "sklearn.compose.TextProcessor",
      "sklearn.chain.Sequence",
    ],
    0
  ),
  q(
    "t04-v03-q6",
    "How do you create a quick pre-trained sentiment analysis model using Hugging Face Transformers?",
    [
      "model = AutoModel.sentiment()",
      "classifier = pipeline('sentiment-analysis')",
      "model = nltk.SentimentAnalyzer()",
      "classifier = torch.load('sentiment')",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "What is the role of AutoTokenizer in the Hugging Face library?",
    [
      "To cache GPU memory allocations",
      "To convert text into numerical token IDs and attention masks required by transformer models",
      "To train neural networks from scratch",
      "To scrape web pages for text data",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "Which pipeline task in Hugging Face allows classifying text into arbitrary custom categories without prior training?",
    ["ner", "zero-shot-classification", "fill-mask", "text-generation"],
    1
  ),
];

const NLP_PROJECT = [
  q(
    "t04-v04-q1",
    "What is the primary reason for building a simple TF-IDF + Logistic Regression baseline before fine-tuning a BERT model?",
    [
      "Baseline models eliminate the need for tokenization.",
      "Baseline models provide a fast performance benchmark to verify if transformer complexity adds real value.",
      "TF-IDF models automatically deploy REST APIs to AWS.",
      "Logistic Regression works exclusively on uncleaned text data.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "Which Scikit-Learn class combines text preprocessing, vectorization, and model training into a single reusable workflow?",
    [
      "sklearn.compose.ColumnTransformer",
      "sklearn.pipeline.Pipeline",
      "sklearn.model_selection.GridSearchCV",
      "sklearn.preprocessing.LabelEncoder",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "Which Python library module is commonly used to serialize and save a trained Scikit-Learn NLP pipeline to disk?",
    ["joblib / pickle", "pandas", "requests", "matplotlib"],
    0
  ),
  q(
    "t04-v04-q4",
    "Which evaluation metric is specially designed for machine translation by measuring n-gram precision against reference translations?",
    ["ROUGE", "BLEU", "Accuracy", "Mean Squared Error"],
    1
  ),
  q(
    "t04-v04-q5",
    "Which evaluation metric focuses on recall and is standard for automatic text summarization tasks?",
    ["BLEU", "ROUGE", "Perplexity", "Cosine Distance"],
    1
  ),
  q(
    "t04-v04-q6",
    "What method in Hugging Face's Transformers library instantiates a pre-trained model architecture with pre-trained weights?",
    [
      "AutoModel.load_weights()",
      "AutoModel.from_pretrained('bert-base-uncased')",
      "AutoModel.build_pipeline()",
      "AutoModel.initialize()",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "Which lightweight Python frameworks allow creating interactive web UIs for demonstrating NLP models directly?",
    ["Streamlit / Gradio", "SQLite3", "Webpack", "Gulp"],
    0
  ),
  q(
    "t04-v04-q8",
    "What essential component transforms an NLP code repository into a recruiter-ready portfolio project?",
    [
      "Deleting unit test suites",
      "Clear README documentation with problem statement, methodology, evaluation metrics, and deployment instructions.",
      "Committing 10GB raw text corpora directly to Git",
      "Hardcoding secret credentials in source files",
    ],
    1
  ),
];

export const AI_FUNDAMENTALS_MODULE4_QUIZZES = {
  "t04-v01": NLP_INTRO,
  "t04-v02": NLP_CORE,
  "t04-v03": NLP_HANDS_ON,
  "t04-v04": NLP_PROJECT,
};

const RW_INTRO = [
  q(
    "t05-v01-q1",
    "According to retail case studies, what percentage of Amazon's total sales revenue is directly driven by its AI recommendation system?",
    ["15%", "25%", "35%", "50%"],
    2
  ),
  q(
    "t05-v01-q2",
    "What financial recovery milestone did the U.S. Treasury achieve using AI fraud detection tools in 2024?",
    ["$500 million", "$1.2 billion", "$4 billion+", "$10 billion"],
    2
  ),
  q(
    "t05-v01-q3",
    "According to the Stanford Digital Economy Lab study on 51 enterprise AI deployments, what percentage of implementation challenges were non-technical?",
    ["23%", "45%", "61%", "77%"],
    3
  ),
  q(
    "t05-v01-q4",
    "What clinical outcome did Corewell Health achieve by implementing AI predictive risk stratification?",
    [
      "Reduced hospital stay lengths by 90%",
      "Prevented 200 patient readmissions and saved $5 million",
      "Eliminated all emergency room wait times",
      "Replaced human radiologists in all diagnoses",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "In Siemens industrial manufacturing facilities, what is the main operational purpose of AI predictive maintenance?",
    [
      "Automatically order raw steel",
      "Analyze sensor data to anticipate machine failures and eliminate unexpected downtime",
      "Replace factory floor workers with humanoid robots",
      "Conduct financial audits",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "How many digital client interactions has Bank of America's virtual assistant 'Erica' surpassed?",
    ["1 million", "500 million", "5 billion", "26 billion+"],
    3
  ),
  q(
    "t05-v01-q7",
    "What median productivity gain was observed in enterprise deployments of Agentic AI compared to Human-in-the-Loop systems?",
    ["12%", "22%", "40%", "71%"],
    3
  ),
  q(
    "t05-v01-q8",
    "What percentage of successful enterprise AI projects studied by Stanford had experienced a prior failed project?",
    ["15%", "33%", "61%", "95%"],
    2
  ),
];

const RW_CORE = [
  q(
    "t05-v02-q1",
    "Why is establishing a clear operational baseline essential before deploying an AI use case?",
    [
      "Baselines automatically generate training labels.",
      "It enables measuring true performance lift and prevents crediting the model for unrelated process improvements.",
      "Baselines automatically write the required API endpoints.",
      "It converts unformatted text into SQL database tables.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "Which component typically consumes the majority of engineering effort during enterprise AI deployment?",
    [
      "Training the core model weights alone",
      "Selecting font styles for the user interface",
      "Integrations, identity controls, review queues, monitoring, and exception paths",
      "Training custom hardware processors",
    ],
    2
  ),
  q(
    "t05-v02-q3",
    "What is the recommended starting point when prioritizing an enterprise AI roadmap?",
    [
      "Deploying generative models for every department at once",
      "Starting with high-volume, data-heavy, repetitive business problems with clear operational pain",
      "Waiting for Artificial General Intelligence (AGI) to be released",
      "Replacing all human review steps in legal workflows",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "How does risk level dictate the architectural design of an enterprise AI use case?",
    [
      "High-risk decisions (e.g. legal, credit, medical) require mandatory human review and auditability, whereas low-risk tasks can automate more freely.",
      "Risk level only affects cloud server storage costs.",
      "High-risk tasks should always use rule-based regex without machine learning.",
      "Risk level determines the color palette of the application.",
    ],
    0
  ),
  q(
    "t05-v02-q5",
    "What core characteristic distinguishes Agentic AI from basic rule-based automation?",
    [
      "Agentic AI only runs scheduled cron jobs.",
      "Agentic AI can reason, plan, and autonomously execute multi-step workflows across integrated tools.",
      "Agentic AI operates only on offline desktop spreadsheets.",
      "Agentic AI cannot process natural language inputs.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "In manufacturing AI, how do digital twins create operational value?",
    [
      "By replacing physical factories entirely",
      "By simulating virtual representations of physical assets to model scenarios and optimize maintenance without interrupting live operations",
      "By printing 3D spare parts on demand",
      "By conducting manual employee attendance checks",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "Why is data readiness considered the primary foundation for enterprise AI success?",
    [
      "AI models ignore input data quality.",
      "Poor data quality, fragmented sources, and lack of version control directly cause model failure and inaccurate predictions.",
      "Data readiness is only needed for marketing copy generation.",
      "Data readiness replaces the need for software security.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "Which stage follows the Pilot phase in a structured enterprise AI roadmap?",
    [
      "Shutdown",
      "Exploration",
      "Go-Live (Integration with production systems and workflows)",
      "Manual Data Entry",
    ],
    2
  ),
];

const RW_HANDS_ON = [
  q(
    "t05-v03-q1",
    "Which Streamlit component is used to display a small loading indicator while processing heavy PDF embeddings?",
    ["st.progress()", "st.spinner()", "st.loader()", "st.waiting()"],
    1
  ),
  q(
    "t05-v03-q2",
    "Why is overlap (e.g. 200 characters) included when splitting a PDF with RecursiveCharacterTextSplitter?",
    [
      "To duplicate file size for backup",
      "To preserve continuous semantic context across chunk boundaries",
      "To bypass vector database storage limits",
      "To convert text into image matrices",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "Which Hugging Face embedding model is commonly used for fast, lightweight local text vectorization?",
    ["gpt-4o", "all-MiniLM-L6-v2", "resnet-50", "yolo-v8"],
    1
  ),
  q(
    "t05-v03-q4",
    "How does Streamlit persist chat history across user input reruns in a web application?",
    ["Local text file writing", "st.session_state", "Cookies in browser cache", "Global SQL databases"],
    1
  ),
  q(
    "t05-v03-q5",
    "What rule in a RAG system prompt effectively prevents model hallucinations when answering user queries?",
    [
      "'Be creative and invent missing facts'",
      "'Answer strictly from the provided context; say \"I don't know\" if missing'",
      "'Search Google if the PDF lacks information'",
      "'Ignore document text and rely on pre-training'",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "In PyPDFLoader, what does one returned 'document' object represent?",
    ["The entire PDF file", "One single page of the PDF", "One single line of text", "One image file"],
    1
  ),
  q(
    "t05-v03-q7",
    "Why should API keys (e.g., GROQ_API_KEY) be loaded from .env files rather than hardcoded in source code?",
    [
      ".env files accelerate Python execution speed",
      "To keep secrets out of source control (e.g. GitHub) and prevent unauthorized usage",
      ".env files compress text data",
      "Hardcoded keys cause syntax errors in Python",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "What risk mitigation strategy should be implemented when deploying autonomous AI agents that handle sensitive actions?",
    [
      "Allow the agent full unrestricted access to all APIs",
      "Implement Human-in-the-Loop review steps before executing destructive or financial actions",
      "Disable logging and audit trails",
      "Hardcode passwords inside system prompts",
    ],
    1
  ),
];

const RW_PROJECT = [
  q(
    "t05-v04-q1",
    "What is the primary objective of conducting a formal AI project post-mortem?",
    [
      "To assign personal blame to individual software engineers",
      "To analyze failure modes, document operational lessons, and refine future AI strategy",
      "To delete all training data and model checkpoints",
      "To request additional venture capital funding",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "According to research on enterprise AI implementations, what percentage of project challenges stem from 'invisible' non-technical costs?",
    ["15%", "35%", "50%", "77%"],
    3
  ),
  q(
    "t05-v04-q3",
    "What phenomenon occurs when a deployed AI model's accuracy degrades over time due to shifting real-world data?",
    ["Overfitting", "Model Drift (or Covariate Shift)", "Underfitting", "Vanishing Gradient"],
    1
  ),
  q(
    "t05-v04-q4",
    "When should an enterprise team pivot an AI project rather than terminate it completely?",
    [
      "When the problem statement keeps changing constantly",
      "When the core business problem remains valid, but technical feedback points to a superior architectural approach",
      "When total cost of ownership exceeds projected ROI by 10x",
      "When all stakeholders abandon the initiative",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "What essential safeguard should be implemented before an autonomous AI agent executes high-consequence financial actions?",
    [
      "Remove all API logging",
      "Human-in-the-Loop review checkpoints",
      "Increase learning rate to 10.0",
      "Hardcode passwords in system prompts",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "In an MLOps pipeline, what is the primary role of automated model monitoring dashboards?",
    [
      "Generating marketing slides for investors",
      "Continuously tracking latency, prediction distributions, data quality, and model accuracy in production",
      "Writing unit tests automatically",
      "Converting Python code into HTML",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "According to enterprise AI maturity research, what differentiates best-in-class companies achieving up to 13% ROI?",
    [
      "Relying solely on ad-hoc unmonitored pilots",
      "Developing mature capabilities across strategy, operating models, AIOps, data, skills, and human-centered culture",
      "Replacing all human workers with autonomous scripts",
      "Avoiding all open-source AI frameworks",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "What is the recommended root repository structure for a recruiter-ready AI capstone project on GitHub?",
    [
      "Storing all code and datasets in a single flat folder without folders",
      "/data, /notebooks, /src, /models, app.py, and a comprehensive README.md",
      "Uploading raw video recordings inside the Git history",
      "Omitting setup instructions and requirements.txt",
    ],
    1
  ),
];

export const AI_FUNDAMENTALS_MODULE5_QUIZZES = {
  "t05-v01": RW_INTRO,
  "t05-v02": RW_CORE,
  "t05-v03": RW_HANDS_ON,
  "t05-v04": RW_PROJECT,
};

export const AI_FUNDAMENTALS_QUIZZES = {
  ...AI_FUNDAMENTALS_MODULE1_QUIZZES,
  ...AI_FUNDAMENTALS_MODULE2_QUIZZES,
  ...AI_FUNDAMENTALS_MODULE3_QUIZZES,
  ...AI_FUNDAMENTALS_MODULE4_QUIZZES,
  ...AI_FUNDAMENTALS_MODULE5_QUIZZES,
};
