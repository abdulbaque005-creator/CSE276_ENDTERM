/* CSE276 Exam Practice Bank — Aligned with Sample Paper (Session 2026–27)
 * 120 MCQs: 30 from Units 1–3 (25%) + 90 from Units 4–6 (75%)
 * 20 Subjective (10m each): 8 from Units 1–3 (40% = 2/5) + 12 from Units 4–6 (60% = 3/5)
 * Balanced answer keys: a=30, b=30, c=30, d=30
 */

const EXAM_META = {
  "courseCode": "CSE276",
  "courseTitle": "Artificial Intelligence Foundations",
  "timeAllowed": "3 hrs",
  "omrCutoff": "90 mins",
  "maxMarks": 70,
  "partA": {
    "count": 30,
    "marksEach": 1,
    "negative": 0.25,
    "totalMarks": 30,
    "u46Share": "70–80%"
  },
  "partB": {
    "totalQuestions": 5,
    "attempt": 4,
    "marksEach": 10,
    "totalMarks": 40,
    "u13Count": 2,
    "u46Count": 3
  },
  "practiceBank": {
    "mcqs": 120,
    "subjective": 20
  }
};

const EXAM_MCQS = [
  {
    "id": "m001",
    "unit": 1,
    "co": "CO1",
    "rbt": "L1",
    "question": "At which 1956 event was the term \"Artificial Intelligence\" formally coined?",
    "options": [
      "Bletchley Park Symposium",
      "MIT AI Workshop",
      "ImageNet Challenge",
      "Dartmouth Conference"
    ],
    "answer": 3,
    "explanation": "John McCarthy and colleagues coined \"Artificial Intelligence\" at the 1956 Dartmouth Conference."
  },
  {
    "id": "m002",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "question": "Which Russell & Norvig view of AI emphasizes choosing actions that achieve the best expected outcome?",
    "options": [
      "Acting Humanly",
      "Acting Rationally",
      "Thinking Humanly",
      "Thinking Rationally"
    ],
    "answer": 1,
    "explanation": "Acting rationally focuses on rational agents selecting actions that maximize expected performance—the modern AI focus."
  },
  {
    "id": "m003",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "question": "IBM Deep Blue (which defeated Garry Kasparov in 1997) is classified under which AI type by functionality?",
    "options": [
      "Theory of Mind",
      "Limited Memory",
      "Reactive Machine",
      "Self-Aware AI"
    ],
    "answer": 2,
    "explanation": "Deep Blue reacted to the current chessboard configuration without storing past games as learning memory."
  },
  {
    "id": "m004",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "question": "Which statement accurately describes the relationship among AI, ML, DL, and Data Science?",
    "options": [
      "Data Science is a strict subset of Deep Learning",
      "All AI is Machine Learning, and all Data Science is Deep Learning",
      "DL and ML are mutually exclusive branches inside Data Science",
      "ML is a subset of AI, DL is a subset of ML, and Data Science overlaps them"
    ],
    "answer": 3,
    "explanation": "AI contains ML, ML contains DL; Data Science overlaps them using statistics and domain analysis."
  },
  {
    "id": "m005",
    "unit": 1,
    "co": "CO1",
    "rbt": "L1",
    "question": "Which of the following is NOT one of the three key drivers behind the modern AI surge?",
    "options": [
      "Big Data availability",
      "GPU/TPU and cloud computing power",
      "Manual hard-coding of every real-world rule",
      "Advanced algorithms such as Transformers"
    ],
    "answer": 2,
    "explanation": "Manual rule encoding caused symbolic bottlenecks; Big Data, GPUs, and modern algorithms drove revival."
  },
  {
    "id": "m006",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "question": "Detecting \"data drift\" and updating a deployed fraud model belong to which stage of the AI lifecycle?",
    "options": [
      "Hypothesis Framing",
      "Problem Definition",
      "Monitoring, MLOps & Retraining",
      "Initial Data Acquisition"
    ],
    "answer": 2,
    "explanation": "After deployment, MLOps monitors live performance, spots data drift, and triggers retraining with fresh data."
  },
  {
    "id": "m007",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "question": "Khan Academy’s Khanmigo and automated grading platforms are examples of AI applied to:",
    "options": [
      "Agriculture",
      "Education",
      "Manufacturing",
      "Smart Cities"
    ],
    "answer": 1,
    "explanation": "Khanmigo is an intelligent tutoring assistant that guides students step by step in education."
  },
  {
    "id": "m008",
    "unit": 1,
    "co": "CO2",
    "rbt": "L2",
    "question": "In state-space representation of an AI problem, what does the solution space represent?",
    "options": [
      "The heuristic values of all states",
      "The set of states/paths that satisfy the goal condition",
      "The set of all possible actions",
      "The measure of search algorithm performance"
    ],
    "answer": 1,
    "explanation": "Search space holds all explored states; solution space holds paths reaching the goal."
  },
  {
    "id": "m009",
    "unit": 1,
    "co": "CO2",
    "rbt": "L2",
    "question": "In the 8-Puzzle problem formulation, sliding the blank tile up/down/left/right defines which component?",
    "options": [
      "Initial State",
      "Actions",
      "Goal Test",
      "Path Cost"
    ],
    "answer": 1,
    "explanation": "Actions are legal tile slides from a state; path cost counts total slides."
  },
  {
    "id": "m010",
    "unit": 1,
    "co": "CO2",
    "rbt": "L3",
    "question": "A problem where a wrong move can be undone later (such as sliding tiles in the 8-Puzzle) has:",
    "options": [
      "Non-decomposable rewards",
      "Ignorable actions",
      "Recoverable actions",
      "Irrecoverable actions"
    ],
    "answer": 2,
    "explanation": "Recoverable actions allow backtracking/reversal without permanent loss; theorem proving uses ignorable steps."
  },
  {
    "id": "m011",
    "unit": 2,
    "co": "CO2",
    "rbt": "L1",
    "question": "Which frontier data structure makes Breadth-First Search (BFS) explore level by level?",
    "options": [
      "FIFO Queue",
      "LIFO Stack",
      "Hash Set only",
      "Binary Search Tree"
    ],
    "answer": 0,
    "explanation": "A FIFO Queue dequeues the oldest (shallowest) generated nodes first, producing level-by-level expansion."
  },
  {
    "id": "m012",
    "unit": 2,
    "co": "CO2",
    "rbt": "L2",
    "question": "When is Breadth-First Search (BFS) guaranteed to be optimal?",
    "options": [
      "Only when the graph is infinite",
      "Only when combined with a LIFO stack",
      "Always, even with arbitrary edge weights",
      "Only when all step costs are equal"
    ],
    "answer": 3,
    "explanation": "BFS finds the fewest edges, so weighted graphs need UCS or A* for optimality."
  },
  {
    "id": "m013",
    "unit": 2,
    "co": "CO2",
    "rbt": "L2",
    "question": "What is the worst-case space complexity of Depth-First Search (DFS) with branching factor b and maximum depth m?",
    "options": [
      "O(b^m)",
      "O(bm)",
      "O(1)",
      "O(b^d)"
    ],
    "answer": 1,
    "explanation": "DFS only stores nodes along the current path and unexplored siblings, requiring linear O(bm) space."
  },
  {
    "id": "m014",
    "unit": 2,
    "co": "CO2",
    "rbt": "L2",
    "question": "Which uninformed search algorithm combines DFS’s low memory usage with BFS’s completeness and optimality (equal costs)?",
    "options": [
      "Iterative Deepening DFS (IDDFS)",
      "Random Walk",
      "Greedy Best-First Search",
      "Simple Hill Climbing"
    ],
    "answer": 0,
    "explanation": "IDDFS repeats depth-limited DFS with increasing limits, keeping low memory plus BFS completeness."
  },
  {
    "id": "m015",
    "unit": 2,
    "co": "CO2",
    "rbt": "L2",
    "question": "A heuristic h(n) is called admissible if for every node n:",
    "options": [
      "h(n) ≤ actual cost from n to the goal",
      "h(n) = g(n) at all times",
      "h(n) ≥ actual cost from n to the goal",
      "h(n) always increases along a path"
    ],
    "answer": 0,
    "explanation": "Admissible heuristics never overestimate remaining cost, ensuring A* always finds an optimal path."
  },
  {
    "id": "m016",
    "unit": 2,
    "co": "CO2",
    "rbt": "L3",
    "question": "On the Campus Graph, node D has g(D) = 6 and h(D) = 2, while node C has g(C) = 5 and h(C) = 4. Which node does A* expand next?",
    "options": [
      "Cannot determine without BFS",
      "Node C (f = 9)",
      "Node D (f = 8)",
      "Both equally (f = 9)"
    ],
    "answer": 2,
    "explanation": "A* expands minimum f=g+h: D has 6+2=8 while C has 5+4=9, so D wins."
  },
  {
    "id": "m017",
    "unit": 2,
    "co": "CO2",
    "rbt": "L2",
    "question": "Which Hill Climbing pitfall occurs when all neighboring states have the same objective value as the current state?",
    "options": [
      "Plateau",
      "Admissible Trap",
      "Global Maximum",
      "Branching Explosion"
    ],
    "answer": 0,
    "explanation": "A plateau is flat with equal neighbor values; limited sideways moves help escape it."
  },
  {
    "id": "m018",
    "unit": 2,
    "co": "CO3",
    "rbt": "L2",
    "question": "What distinguishes Frames from Semantic Networks in Knowledge Representation?",
    "options": [
      "Frames store structured slots/fillers and allow procedural attachment",
      "Semantic networks require probability distributions on every edge",
      "Frames cannot represent inheritance",
      "Frames only store single Boolean propositions"
    ],
    "answer": 0,
    "explanation": "Frames resemble OOP classes with slots, fillers, defaults, and attached procedures (if-needed/if-added)."
  },
  {
    "id": "m019",
    "unit": 2,
    "co": "CO3",
    "rbt": "L2",
    "question": "Which classic 1970s expert system diagnosed bacterial blood infections and recommended antibiotics?",
    "options": [
      "XCON / R1",
      "ELIZA",
      "DENDRAL",
      "MYCIN"
    ],
    "answer": 3,
    "explanation": "MYCIN used IF–THEN rules for medical diagnosis; DENDRAL handled chemistry, XCON configured orders."
  },
  {
    "id": "m020",
    "unit": 2,
    "co": "CO3",
    "rbt": "L3",
    "question": "According to Bayes’ theorem, P(H | E) equals:",
    "options": [
      "P(H) · P(E) / P(E | H)",
      "P(E | H) · P(H) / P(E)",
      "P(E | H) · P(E) / P(H)",
      "P(H | ¬E) + P(E | H)"
    ],
    "answer": 1,
    "explanation": "Posterior P(H|E) = [Likelihood P(E|H) × Prior P(H)] / Marginal evidence P(E)."
  },
  {
    "id": "m021",
    "unit": 3,
    "co": "CO3",
    "rbt": "L1",
    "question": "In the PEAS framework, what does the letter \"P\" stand for?",
    "options": [
      "Planning Horizon",
      "Performance Measure",
      "Policy Function",
      "Percept Sequence"
    ],
    "answer": 1,
    "explanation": "PEAS stands for Performance Measure, Environment, Actuators, and Sensors in agent design."
  },
  {
    "id": "m022",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "Which of the following is NOT one of the four factors determining rationality of an agent?",
    "options": [
      "Available actions and prior knowledge",
      "Percept sequence so far",
      "Performance measure",
      "Omniscience about future hidden events"
    ],
    "answer": 3,
    "explanation": "Rationality maximizes expected performance using available info—it does not require omniscience or perfection."
  },
  {
    "id": "m023",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "For a self-driving car operating in city traffic, which items belong under \"Actuators\"?",
    "options": [
      "Roads, lanes, and pedestrians",
      "Cameras, radar, and GPS",
      "Steering, brakes, throttle, and turn signals",
      "Safety, travel time, and comfort"
    ],
    "answer": 2,
    "explanation": "Actuators are the mechanisms that execute actions on the environment (steering, brakes, signals)."
  },
  {
    "id": "m024",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "How is a chess game task environment classified?",
    "options": [
      "Fully observable, deterministic, sequential, static, discrete, multi-agent",
      "Partially observable, stochastic, continuous, single-agent",
      "Partially observable, deterministic, episodic, static, continuous",
      "Fully observable, stochastic, episodic, dynamic, discrete"
    ],
    "answer": 0,
    "explanation": "Chess has a visible board, deterministic turns, static discrete states, and two competing players."
  },
  {
    "id": "m025",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "Why does a Simple Reflex Agent struggle in partially observable environments?",
    "options": [
      "It can only work in multi-agent competitive games",
      "It has no internal memory and acts only on the current percept",
      "It requires too much RAM for deep neural layers",
      "It constantly explores random actions via a problem generator"
    ],
    "answer": 1,
    "explanation": "Without internal memory, simple reflex agents react only to current percepts and may loop."
  },
  {
    "id": "m026",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "Which agent architecture adds an internal world model specifically to handle partial observability?",
    "options": [
      "Model-Based Reflex Agent",
      "Lookup-Table Agent",
      "Purely Reactive Agent",
      "Simple Reflex Agent"
    ],
    "answer": 0,
    "explanation": "Model-based reflex agents store internal world state to track hidden aspects across steps."
  },
  {
    "id": "m027",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "A ride-sharing routing system that scores candidate routes by combining travel time, fare, safety, and comfort is best modeled as a:",
    "options": [
      "Goal-Based Agent",
      "Simple Reflex Agent",
      "Utility-Based Agent",
      "Model-Based Reflex Agent"
    ],
    "answer": 2,
    "explanation": "Utility functions score goal-reaching options to select the route with highest expected satisfaction."
  },
  {
    "id": "m028",
    "unit": 3,
    "co": "CO3",
    "rbt": "L1",
    "question": "Which component of a Learning Agent suggests exploratory actions to discover new and better strategies?",
    "options": [
      "Actuator Bus",
      "Critic",
      "Problem Generator",
      "Performance Element"
    ],
    "answer": 2,
    "explanation": "The Problem Generator encourages exploration beyond the agent’s current best-known policy."
  },
  {
    "id": "m029",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "Multiple warehouse delivery robots sharing aisle positions via a central task allocator exemplify:",
    "options": [
      "Competitive single-agent search",
      "Cooperative Multi-Agent coordination",
      "Offline unsupervised clustering",
      "Purely manual automation"
    ],
    "answer": 1,
    "explanation": "Cooperative multi-agent systems share goals and coordinate positions or tasks to prevent collisions."
  },
  {
    "id": "m030",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "question": "In human–AI collaboration (e.g., radiology AI highlighting anomalies for a doctor), which strength typically belongs to the human?",
    "options": [
      "Eliminating latency to microseconds",
      "Ethical judgment, empathy, and accountability",
      "Memorizing all pixel intensities exactly",
      "Scanning 10,000 images per minute uniformly"
    ],
    "answer": 1,
    "explanation": "AI contributes speed, consistency, and pattern detection; humans retain judgment, ethics, and final accountability."
  },
  {
    "id": "m031",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Which limitation of Symbolic AI (GOFAI) is known as the \"knowledge acquisition bottleneck\"?",
    "options": [
      "Inability to explain an IF–THEN deduction",
      "Difficulty and high cost of manually encoding vast, fuzzy real-world rules",
      "Needing billions of unlabelled images to write one rule",
      "Insufficient GPU cooling in data centers"
    ],
    "answer": 1,
    "explanation": "Manually translating messy real-world expertise into IF–THEN rules is slow, brittle, and costly."
  },
  {
    "id": "m032",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Compared to Statistical AI, Symbolic AI generally offers:",
    "options": [
      "No rules and purely random outputs",
      "Lower explainability and higher noise tolerance",
      "Higher explainability and lower data requirements",
      "Automatic feature discovery from raw audio"
    ],
    "answer": 2,
    "explanation": "Explicit logic rules are transparent and need little data, though they handle noisy/fuzzy inputs poorly."
  },
  {
    "id": "m033",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "What was a primary trigger for the First AI Winter (1974–1980)?",
    "options": [
      "Collapse of social media ad spending",
      "Overabundance of cheap GPUs",
      "Results falling short of overly optimistic promises and compute limits",
      "Ban on neural networks by the EU AI Act"
    ],
    "answer": 2,
    "explanation": "Early AI funding dropped when hardware limits prevented results matching ambitious research hype."
  },
  {
    "id": "m034",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "A self-driving car using a CNN to detect stop signs paired with a strict logic rule mandating a full stop exemplifies:",
    "options": [
      "Pure Unsupervised Clustering",
      "Pure Symbolic AI",
      "Tabular Linear Regression",
      "Hybrid / Neuro-Symbolic AI"
    ],
    "answer": 3,
    "explanation": "Neuro-symbolic AI pairs neural perception with explicit symbolic rules for reliable safety checks."
  },
  {
    "id": "m035",
    "unit": 4,
    "co": "CO4",
    "rbt": "L1",
    "question": "In Machine Learning, how does the programming paradigm differ from traditional software?",
    "options": [
      "Traditional: Data + Answers → Rules; ML: Data + Rules → Answers",
      "Both require zero training data",
      "Traditional: Data + Rules → Answers; ML: Data + Answers → Model (Rules)",
      "ML replaces data entirely with expert logic"
    ],
    "answer": 2,
    "explanation": "ML infers the mapping rules (model) directly from input data and desired outputs/labels."
  },
  {
    "id": "m036",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Why is a separate \"Test Set\" kept locked away during model development?",
    "options": [
      "To give an unbiased final score on unseen data after tuning on the validation set",
      "To speed up gradient descent",
      "To store missing values removed during cleaning",
      "To replace the training labels entirely"
    ],
    "answer": 0,
    "explanation": "Using the test set for tuning leaks information; keeping it locked ensures honest generalization evaluation."
  },
  {
    "id": "m037",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Predicting the selling price of an apartment (a continuous numeric value) is which type of ML task?",
    "options": [
      "Regression",
      "Classification",
      "Clustering",
      "Association Rule Mining"
    ],
    "answer": 0,
    "explanation": "Regression predicts continuous numeric values, whereas classification predicts discrete categories or class labels."
  },
  {
    "id": "m038",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Which algorithm is a classic \"lazy learner\" that classifies a new point using votes from its k closest examples?",
    "options": [
      "k-Nearest Neighbours (kNN)",
      "K-Means Clustering",
      "Linear Regression",
      "PCA"
    ],
    "answer": 0,
    "explanation": "kNN stores examples and classifies new points by voting among the k closest neighbors."
  },
  {
    "id": "m039",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Grouping telecom customers into similar usage segments without pre-assigned labels is an example of:",
    "options": [
      "Reinforcement Learning",
      "Supervised Classification",
      "Unsupervised Clustering (e.g., K-Means)",
      "Logistic Regression"
    ],
    "answer": 2,
    "explanation": "Unsupervised learning discovers hidden groupings in unlabelled data; K-Means iteratively assigns points and updates centroids."
  },
  {
    "id": "m040",
    "unit": 4,
    "co": "CO4",
    "rbt": "L1",
    "question": "Which technique compresses many correlated numerical features into fewer dimensions (e.g., 2D for plotting)?",
    "options": [
      "Principal Component Analysis (PCA)",
      "Hill Climbing",
      "Greedy Best-First Search",
      "Naive Bayes"
    ],
    "answer": 0,
    "explanation": "PCA is an unsupervised dimensionality reduction method that preserves maximum variance in fewer components."
  },
  {
    "id": "m041",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "In Reinforcement Learning, what defines a \"Policy\"?",
    "options": [
      "The percentage of validation samples reserved",
      "A legal document about data privacy",
      "A fixed table of IF–THEN spam keywords",
      "The mapping from a state to the action the agent chooses"
    ],
    "answer": 3,
    "explanation": "An RL policy π(s) maps observed states to actions to maximize cumulative long-term reward."
  },
  {
    "id": "m042",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "In Reinforcement Learning, the \"explore vs exploit\" trade-off balances:",
    "options": [
      "Training time vs GPU memory",
      "Precision vs batch size",
      "Trying new actions to find higher rewards vs repeating known rewarding actions",
      "Labeled vs unlabeled database joins"
    ],
    "answer": 2,
    "explanation": "Exploitation repeats known rewarding actions; exploration tests new actions seeking higher future rewards."
  },
  {
    "id": "m043",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Pre-training an LLM by predicting a masked or next word directly from raw text (without human labels) is called:",
    "options": [
      "Association mining",
      "Supervised regression",
      "Expert rule chaining",
      "Self-supervised learning"
    ],
    "answer": 3,
    "explanation": "Self-supervised learning creates supervision signals automatically from the structure of the data itself."
  },
  {
    "id": "m044",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "A model achieves 99% accuracy on training data but only 58% on unseen test data. This clearly indicates:",
    "options": [
      "Overfitting (high variance)",
      "Optimal generalization",
      "Underfitting (high bias)",
      "Zero-shot alignment"
    ],
    "answer": 0,
    "explanation": "Memorizing training noise leads to strong train scores and weak test scores—classic overfitting."
  },
  {
    "id": "m045",
    "unit": 4,
    "co": "CO4",
    "rbt": "L3",
    "question": "Given TP = 40, FN = 10, FP = 5, and TN = 45, what is the Recall of the classifier?",
    "options": [
      "80%",
      "89%",
      "45%",
      "85%"
    ],
    "answer": 0,
    "explanation": "Recall equals TP/(TP+FN), giving 40/(40+10)=40/50, which equals 80% sensitivity on actual positives."
  },
  {
    "id": "m046",
    "unit": 4,
    "co": "CO4",
    "rbt": "L3",
    "question": "Given TP = 40, FN = 10, FP = 5, and TN = 45, what is the Precision of the classifier?",
    "options": [
      "90%",
      "88.9% (~89%)",
      "80%",
      "85%"
    ],
    "answer": 1,
    "explanation": "Precision equals TP/(TP+FP), giving 40/(40+5)=40/45, approximately 88.9% accurate among predicted positives."
  },
  {
    "id": "m047",
    "unit": 4,
    "co": "CO4",
    "rbt": "L4",
    "question": "In a cancer screening model, missing an actual patient (False Negative) is far worse than a follow-up test. Which metric is prioritized?",
    "options": [
      "Recall (Sensitivity)",
      "Throughput",
      "Training Accuracy",
      "Silhouette Score"
    ],
    "answer": 0,
    "explanation": "Recall penalizes False Negatives (TP / (TP + FN)), making it critical in disease screening."
  },
  {
    "id": "m048",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Which activation function outputs max(0, x) and is the default choice for hidden layers in deep networks?",
    "options": [
      "Sigmoid",
      "Step Function",
      "Softmax",
      "ReLU"
    ],
    "answer": 3,
    "explanation": "ReLU (Rectified Linear Unit) is fast, non-linear, and mitigates vanishing gradients in hidden layers."
  },
  {
    "id": "m049",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "What is the primary role of the Softmax activation function in a multi-class classifier?",
    "options": [
      "Converts raw output scores into class probabilities summing to 100%",
      "Removes duplicate training rows",
      "Performs convolutional edge detection",
      "Sets all negative weights to +1"
    ],
    "answer": 0,
    "explanation": "Softmax normalizes logits into a valid probability distribution over mutually exclusive classes."
  },
  {
    "id": "m050",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "In neural network training, which algorithm computes how much each weight contributed to the loss (error)?",
    "options": [
      "K-Means",
      "Backpropagation",
      "BFS",
      "Tokenization"
    ],
    "answer": 1,
    "explanation": "Backpropagation applies the chain rule backward to compute gradients for updating network weights."
  },
  {
    "id": "m051",
    "unit": 4,
    "co": "CO4",
    "rbt": "L1",
    "question": "Which 2012 CNN victory on ImageNet ignited the modern Deep Learning revolution?",
    "options": [
      "BERT",
      "ELIZA",
      "AlexNet",
      "MYCIN"
    ],
    "answer": 2,
    "explanation": "AlexNet dramatically lowered ImageNet error using GPUs, ReLU, and deep convolutional layers in 2012."
  },
  {
    "id": "m052",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Which Deep Learning architecture excels at images using sliding convolution filters and pooling layers?",
    "options": [
      "Logistic Regression",
      "RNN",
      "Autoencoder",
      "CNN"
    ],
    "answer": 3,
    "explanation": "Convolutional Neural Networks (CNNs) detect hierarchical visual features from edges to shapes and objects."
  },
  {
    "id": "m053",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "What key mechanism introduced in the 2017 Transformer allows all words in a sentence to attend to each other in parallel?",
    "options": [
      "Pooling Mask",
      "Random Forest Voting",
      "Self-Attention",
      "FIFO Queue"
    ],
    "answer": 2,
    "explanation": "Self-attention removes sequential RNN bottlenecks, enabling massive GPU parallelism and long-context modeling."
  },
  {
    "id": "m054",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "In a GAN (Generative Adversarial Network), which two networks compete during training?",
    "options": [
      "Critic and Retriever",
      "Classifier and Planner",
      "Encoder and Tokenizer",
      "Generator and Discriminator"
    ],
    "answer": 3,
    "explanation": "In GANs, the Generator creates fake samples while the Discriminator distinguishes real from fake."
  },
  {
    "id": "m055",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "How do Diffusion models (e.g., Stable Diffusion) generate images?",
    "options": [
      "By storing exact copies of training images in a hash map",
      "By traversing a game tree with DFS",
      "By learning to iteratively remove noise starting from pure random noise guided by a prompt",
      "By running K-Means over RGB pixels once"
    ],
    "answer": 2,
    "explanation": "Diffusion models learn the reverse denoising process after training on progressively noised data."
  },
  {
    "id": "m056",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "What makes a \"Foundation Model\" fundamentally different from a traditional single-task ML model?",
    "options": [
      "It is pre-trained once on vast broad data and adapted to many downstream tasks",
      "It uses zero parameters",
      "It cannot accept text prompts",
      "It only runs on 8-bit microcontrollers"
    ],
    "answer": 0,
    "explanation": "Foundation models are pre-trained on broad data and adapted to many downstream tasks."
  },
  {
    "id": "m057",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Uploading a photo of a diseased leaf together with the question \"What treatment is needed?\" demonstrates:",
    "options": [
      "Multimodal AI",
      "Reactive Rule Matching",
      "Static Graph Compilation",
      "Tabular Regression"
    ],
    "answer": 0,
    "explanation": "Multimodal AI jointly processes multiple data types including text, images, audio, and video."
  },
  {
    "id": "m058",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "How does Agentic AI differ from a standard single-turn Q&A chatbot?",
    "options": [
      "Agentic AI plans multi-step workflows, calls external tools/APIs, observes results, and adapts toward a goal",
      "Agentic AI cannot use language models",
      "Agentic AI never uses guardrails or human sign-off",
      "Agentic AI only classifies spam emails"
    ],
    "answer": 0,
    "explanation": "Agentic AI plans, calls tools, observes results, and adapts rather than answering once."
  },
  {
    "id": "m059",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Which advantage does Edge AI provide over Cloud AI for autonomous braking or phone face-unlock?",
    "options": [
      "Low latency, offline capability, and stronger local privacy",
      "No need for model compression",
      "Zero battery consumption always",
      "Unlimited terabytes of RAM"
    ],
    "answer": 0,
    "explanation": "Running inference directly on-device avoids network round-trips, works offline, and keeps sensitive data local."
  },
  {
    "id": "m060",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "question": "Shrinking a model’s weights from 32-bit floating point to 8-bit integers (roughly 4× smaller) is known as:",
    "options": [
      "Knowledge Distillation",
      "Tokenization",
      "Pruning",
      "Quantization"
    ],
    "answer": 3,
    "explanation": "Quantization reduces numerical precision of weights/activations; pruning drops weights, and distillation trains a smaller student."
  },
  {
    "id": "m061",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "What is the core distinction between Discriminative AI and Generative AI?",
    "options": [
      "Discriminative AI learns class boundaries to predict/label; Generative AI learns the data distribution to create new content",
      "Generative AI never uses neural networks",
      "Discriminative AI cannot be used for spam or fraud detection",
      "Discriminative AI creates new media; Generative AI only labels images"
    ],
    "answer": 0,
    "explanation": "Discriminative AI predicts labels or scores; Generative AI learns distributions to create new content."
  },
  {
    "id": "m062",
    "unit": 5,
    "co": "CO5",
    "rbt": "L1",
    "question": "Which generative model family powers modern LLMs like GPT, Gemini, Claude, and Llama?",
    "options": [
      "Autoregressive Transformers",
      "Breadth-First Trees",
      "K-Means Clustering",
      "Simple Linear Regressors"
    ],
    "answer": 0,
    "explanation": "Modern LLMs are Transformer models trained to predict the next token autoregressively."
  },
  {
    "id": "m063",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Approximately how much English text does 1 LLM token represent on average?",
    "options": [
      "About ¾ of an English word",
      "About 50 characters",
      "About 10 full sentences",
      "Exactly 1 entire paragraph"
    ],
    "answer": 0,
    "explanation": "Subword tokenizers split words into pieces, averaging roughly three-quarters of a word per token."
  },
  {
    "id": "m064",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "What happens when a conversation plus pasted documents exceed an LLM’s context window?",
    "options": [
      "All embeddings become zero",
      "Earlier tokens are dropped/forgotten or truncated outside the window",
      "The prompt converts into a CNN automatically",
      "The model automatically expands its RAM forever"
    ],
    "answer": 1,
    "explanation": "Context windows cap total tokens; older text beyond that limit gets dropped or truncated."
  },
  {
    "id": "m065",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which similarity measure is most commonly used to compare two LLM text embeddings in vector search?",
    "options": [
      "Manhattan pixel count",
      "Cosine similarity",
      "Edit distance of raw ASCII bytes",
      "Hamming parity bit"
    ],
    "answer": 1,
    "explanation": "Cosine similarity measures the angle between dense embedding vectors, capturing semantic closeness."
  },
  {
    "id": "m066",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "What is the purpose of RLHF (Reinforcement Learning from Human Feedback) when building an LLM?",
    "options": [
      "To compress weights from 32-bit to 4-bit",
      "To scrape PDFs from university websites",
      "To align the model using human preference rankings for helpful, safe outputs",
      "To tokenize HTML tags faster"
    ],
    "answer": 2,
    "explanation": "After pre-training and instruction fine-tuning, RLHF aligns outputs with human helpfulness and safety preferences."
  },
  {
    "id": "m067",
    "unit": 5,
    "co": "CO5",
    "rbt": "L3",
    "question": "You want an LLM to output strictly deterministic, factual Python code or exact JSON extraction. Which Temperature setting is best?",
    "options": [
      "Temperature has no effect on code",
      "Low (0.0 – 0.3)",
      "Random above 2.0",
      "High (1.2 – 1.8)"
    ],
    "answer": 1,
    "explanation": "Low temperature sharpens token probabilities for focused, repeatable outputs; high temperature favors creative variety."
  },
  {
    "id": "m068",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "In LLM decoding, what does Top-p (nucleus sampling) with p = 0.9 do?",
    "options": [
      "Stops output after 9 sentences",
      "Always returns the top 90% of the entire vocabulary",
      "Removes 90% of the prompt",
      "Samples from the smallest set of top tokens whose cumulative probabilities sum to at least 0.9"
    ],
    "answer": 3,
    "explanation": "Nucleus sampling dynamically limits choices to the highest-probability tokens summing to p."
  },
  {
    "id": "m069",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which advantage does an open-weight LLM (e.g., Llama, Mistral, Qwen) hold over a closed proprietary API?",
    "options": [
      "Immune to prompt injection",
      "Zero hardware needed even for huge models",
      "Can be self-hosted for local privacy, offline use, and deep customization",
      "Guaranteed zero hallucinations forever"
    ],
    "answer": 2,
    "explanation": "Open-weight models allow self-hosting for local privacy, offline operation, and custom fine-tuning."
  },
  {
    "id": "m070",
    "unit": 5,
    "co": "CO5",
    "rbt": "L1",
    "question": "Which five elements form the anatomy of a well-structured prompt?",
    "options": [
      "Title, Bibliography, Abstract, Index, Footer",
      "Sensors, Actuators, Environment, Policy, Reward",
      "Role, Task, Context, Format, Constraints",
      "Input, Pooling, Softmax, Dropout, Loss"
    ],
    "answer": 2,
    "explanation": "Specifying Role, Task, Context, Format, and Constraints removes ambiguity and raises output quality."
  },
  {
    "id": "m071",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Giving an LLM 2–3 solved input/output examples inside the prompt to enforce a specific classification format is called:",
    "options": [
      "Data poisoning",
      "Zero-shot prompting",
      "Static graph compilation",
      "Few-shot prompting"
    ],
    "answer": 3,
    "explanation": "Few-shot prompting demonstrates the desired pattern through concrete examples without retraining weights."
  },
  {
    "id": "m072",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Asking an LLM to \"show your reasoning step by step\" before answering a math or logic problem uses:",
    "options": [
      "Model quantization",
      "Differential privacy",
      "Zero-shot truncation",
      "Chain-of-Thought (CoT) prompting"
    ],
    "answer": 3,
    "explanation": "CoT encourages intermediate reasoning steps, improving accuracy on multi-step math and logic tasks."
  },
  {
    "id": "m073",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which prompting pattern interleaves reasoning thoughts with calling external tools and reading their outputs?",
    "options": [
      "Max-pooling",
      "ReAct (Reason + Act)",
      "Single-word prompting",
      "One-hot encoding"
    ],
    "answer": 1,
    "explanation": "ReAct alternates reasoning thoughts, tool actions, and observations until completing the user task."
  },
  {
    "id": "m074",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Running the same Chain-of-Thought prompt multiple times and picking the majority answer is known as:",
    "options": [
      "Token Pruning",
      "Self-Consistency",
      "Gradient Clipping",
      "Backtracking DFS"
    ],
    "answer": 1,
    "explanation": "Self-consistency samples diverse reasoning paths and selects the most frequent final answer."
  },
  {
    "id": "m075",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Why do prompt engineers wrap untrusted user text inside delimiters such as ### or triple quotes?",
    "options": [
      "To double the context window size",
      "To encrypt the text using AES-256",
      "To clearly separate instructions from data and reduce confusion or injection",
      "To convert text into an image"
    ],
    "answer": 2,
    "explanation": "Delimiters mark boundaries between system instructions and input data so the model treats data properly."
  },
  {
    "id": "m076",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which three major LLM gaps does Retrieval-Augmented Generation (RAG) directly address?",
    "options": [
      "Eliminating all tokenization completely",
      "Frozen knowledge cutoff, lack of private/domain data, and hallucination",
      "Sorting arrays, compiling Java, and drawing bar charts",
      "Slow GPUs, missing CSS, and low screen brightness"
    ],
    "answer": 1,
    "explanation": "RAG retrieves fresh or private document chunks at query time to ground LLM answers."
  },
  {
    "id": "m077",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "In a two-stage RAG pipeline, what happens during the offline \"Indexing\" stage?",
    "options": [
      "The LLM weights are fully retrained from scratch for every query",
      "The user types a question and downloads model checkpoints",
      "A human manually grades every generated answer",
      "Documents are split into chunks, embedded as vectors, and stored in a Vector Database"
    ],
    "answer": 3,
    "explanation": "Indexing prepares searchable embeddings in a vector DB (e.g., FAISS, Chroma, Pinecone) before queries arrive."
  },
  {
    "id": "m078",
    "unit": 5,
    "co": "CO5",
    "rbt": "L3",
    "question": "A university wants a helpdesk chatbot that quotes exact attendance rules from its updated 2026 PDF Handbook with page citations. Which approach is best?",
    "options": [
      "Pure zero-shot prompting with no documents",
      "Full pre-training of a new 70B model daily",
      "RAG (Retrieval-Augmented Generation)",
      "Simple Reflex thermostat rules"
    ],
    "answer": 2,
    "explanation": "RAG requires no weight retraining, handles updated PDFs immediately, and returns source citations."
  },
  {
    "id": "m079",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "What is a \"Hallucination\" in a Large Language Model?",
    "options": [
      "A GPU hardware overheating alarm",
      "Fluent, confident output that is factually false, fabricated, or unsupported by sources",
      "Refusing to answer because a prompt is harmful",
      "Slow latency over mobile networks"
    ],
    "answer": 1,
    "explanation": "LLMs predict likely tokens, not truth, so they sometimes fabricate confident false statements."
  },
  {
    "id": "m080",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which real-world incident illustrated the legal danger of LLM fabricated citations and wrong policies?",
    "options": [
      "Barcode scanners failing in supermarkets",
      "AlexNet winning ImageNet in 2012",
      "IBM Deep Blue beating Kasparov in 1997",
      "US lawyers submitting fake chatbot legal cases (2023) and an airline chatbot giving wrong refund rules (2024)"
    ],
    "answer": 3,
    "explanation": "Both legal incidents showed why high-stakes AI outputs require grounding and human verification."
  },
  {
    "id": "m081",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Which XAI technique assigns game-theory-based contribution scores showing how each feature pushed a prediction up or down?",
    "options": [
      "SHAP",
      "BFS",
      "Pruning",
      "K-Means"
    ],
    "answer": 0,
    "explanation": "SHAP (SHapley Additive exPlanations) computes fair per-feature contributions using Shapley values."
  },
  {
    "id": "m082",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "How does LIME explain a single black-box prediction?",
    "options": [
      "By adding differential privacy noise to the label",
      "By retraining the neural network from zero on half the data",
      "By deleting all hidden layers permanently",
      "By fitting a simple interpretable local surrogate model around that single instance"
    ],
    "answer": 3,
    "explanation": "LIME builds a simple local surrogate model around one prediction to explain it."
  },
  {
    "id": "m083",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "\"If your monthly income were ₹5,000 higher, the loan would have been approved.\" What XAI method is this?",
    "options": [
      "Dropout mask",
      "Counterfactual explanation",
      "Grad-CAM heat-map",
      "Model Card"
    ],
    "answer": 1,
    "explanation": "Counterfactuals describe the smallest realistic change to inputs that flips the model’s decision."
  },
  {
    "id": "m084",
    "unit": 5,
    "co": "CO5",
    "rbt": "L3",
    "question": "A loan model approves 60% of Group A applicants and 30% of Group B applicants. What is the Demographic Parity Gap?",
    "options": [
      "15 percentage points",
      "30 percentage points",
      "90 percentage points",
      "0 percentage points"
    ],
    "answer": 1,
    "explanation": "Demographic parity compares approval rates: |60% − 30%| = 30 percentage points."
  },
  {
    "id": "m085",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Why did a pincode/zip-code feature cause hidden bias in some credit or ad models even after removing race or gender?",
    "options": [
      "It forced the learning rate to zero",
      "It acted as a proxy feature correlated with sensitive demographics",
      "Pincodes are too long for neural networks",
      "SQL cannot index numeric strings"
    ],
    "answer": 1,
    "explanation": "Proxy features encode sensitive attributes indirectly, perpetuating historical bias even without explicit demographic columns."
  },
  {
    "id": "m086",
    "unit": 5,
    "co": "CO5",
    "rbt": "L1",
    "question": "Which standardized document summarizes a trained AI model’s purpose, training data, limits, and tested demographic groups?",
    "options": [
      "Model Card",
      "Makefile",
      "Sitemap XML",
      "Stack Trace"
    ],
    "answer": 0,
    "explanation": "Model Cards improve transparency; Datasheets for Datasets similarly document dataset provenance, gaps, and consent."
  },
  {
    "id": "m087",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Training a model directly on users’ phones and sharing only model weight updates—not raw personal data—describes:",
    "options": [
      "Prompt Injection",
      "Centralized Scraping",
      "Federated Learning",
      "Data Poisoning"
    ],
    "answer": 2,
    "explanation": "Federated learning preserves privacy by keeping raw training data local while aggregating weight updates."
  },
  {
    "id": "m088",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Hidden text embedded on a webpage that instructs a summarizing LLM to ignore its system rules and leak secrets is called:",
    "options": [
      "Batch Normalization",
      "Quantization",
      "Prompt Injection",
      "Knowledge Distillation"
    ],
    "answer": 2,
    "explanation": "Prompt injection hijacks an LLM’s instruction-following behavior via malicious instructions inside untrusted data."
  },
  {
    "id": "m089",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "question": "Under the EU AI Act (2024), which risk tier covers applications like social scoring and manipulative AI?",
    "options": [
      "Limited Risk (disclosure only)",
      "High Risk (strict audits)",
      "Minimal Risk (free use)",
      "Unacceptable Risk (banned)"
    ],
    "answer": 3,
    "explanation": "EU AI Act bans social scoring (Unacceptable Risk) and audits High Risk systems strictly."
  },
  {
    "id": "m090",
    "unit": 5,
    "co": "CO5",
    "rbt": "L1",
    "question": "Which major Indian data protection law governs personal data consent and privacy in AI systems?",
    "options": [
      "HIPAA, 1996",
      "Sarbanes–Oxley Act",
      "EU AI Act, 2024",
      "Digital Personal Data Protection (DPDP) Act, 2023"
    ],
    "answer": 3,
    "explanation": "India’s DPDP Act (2023) complements initiatives like the IndiaAI Mission and MeitY responsible AI guidelines."
  },
  {
    "id": "m091",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "In the 6-layer AI stack, which layer sits directly above \"Frameworks\" (TensorFlow, PyTorch, scikit-learn)?",
    "options": [
      "End-User Applications",
      "Language & Data Tools",
      "Hardware & Cloud",
      "Models & Hubs (Hugging Face, Ollama)"
    ],
    "answer": 3,
    "explanation": "Bottom-to-top: Hardware → Language/Data → Frameworks → Models & Hubs → Orchestration/Vector DBs → Applications."
  },
  {
    "id": "m092",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Why are GPUs dramatically faster than CPUs for training deep neural networks and LLMs?",
    "options": [
      "GPUs remove the need for electricity",
      "GPUs automatically clean missing CSV rows",
      "GPUs run Python without an operating system",
      "GPUs have thousands of parallel cores suited for massive matrix multiplications"
    ],
    "answer": 3,
    "explanation": "CPUs have few general-purpose cores; GPUs execute thousands of parallel matrix operations simultaneously."
  },
  {
    "id": "m093",
    "unit": 6,
    "co": "CO6",
    "rbt": "L1",
    "question": "What is the primary role of an NPU (Neural Processing Unit) inside modern smartphones and laptops?",
    "options": [
      "Running low-power on-device AI tasks like face unlock and live blur",
      "Mining cloud databases remotely",
      "Compiling C++ desktop GUIs",
      "Replacing the SSD hard drive"
    ],
    "answer": 0,
    "explanation": "NPUs accelerate local AI inference efficiently with minimal battery drain."
  },
  {
    "id": "m094",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which Python library provides fast vectorized N-dimensional arrays that underpin nearly the entire ML/DL stack?",
    "options": [
      "Pytest",
      "Flask",
      "BeautifulSoup",
      "NumPy"
    ],
    "answer": 3,
    "explanation": "NumPy delivers C-backed multi-dimensional arrays and linear algebra operations used by Pandas, scikit-learn, and more."
  },
  {
    "id": "m095",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which Python library is primarily used for tabular DataFrames (loading CSV/Excel, handling missing values, filtering, groupby)?",
    "options": [
      "Seaborn",
      "spaCy",
      "OpenCV",
      "Pandas"
    ],
    "answer": 3,
    "explanation": "Pandas simplifies structured data loading, cleaning, slicing, and aggregation via DataFrames."
  },
  {
    "id": "m096",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "For classical ML algorithms (Linear Regression, Decision Trees, SVM, K-Means, PCA) and evaluation utilities, developers rely on:",
    "options": [
      "Kubernetes",
      "Docker",
      "scikit-learn",
      "Ollama"
    ],
    "answer": 2,
    "explanation": "scikit-learn provides unified .fit()/.predict() APIs for supervised, unsupervised, cross-validation, and metrics."
  },
  {
    "id": "m097",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which Python tool pair is widely used to plot histograms, scatter charts, and correlation/confusion heat-maps?",
    "options": [
      "Matplotlib & Seaborn",
      "LangChain & LlamaIndex",
      "FAISS & Chroma",
      "Git & DVC"
    ],
    "answer": 0,
    "explanation": "Matplotlib is Python’s foundational plotting library; Seaborn builds clean statistical visuals (like heat-maps) on top."
  },
  {
    "id": "m098",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "A color RGB image of size 224×224 pixels is represented as a tensor of what rank?",
    "options": [
      "0-D Scalar",
      "1-D Vector",
      "6-D Tensor",
      "3-D Tensor (224 × 224 × 3)"
    ],
    "answer": 3,
    "explanation": "RGB images hold height×width×channels (3-D tensor); batches add a fourth dimension for size."
  },
  {
    "id": "m099",
    "unit": 6,
    "co": "CO6",
    "rbt": "L1",
    "question": "Which high-level API ships built into TensorFlow 2 to make building and training neural networks concise?",
    "options": [
      "pgvector",
      "Ollama",
      "Keras",
      "LangSmith"
    ],
    "answer": 2,
    "explanation": "Keras provides the built-in high-level neural network API integrated inside TensorFlow 2."
  },
  {
    "id": "m100",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Why did PyTorch become the dominant framework among AI researchers and LLM libraries (like Hugging Face)?",
    "options": [
      "It only supports static compile-first graphs",
      "It eliminates Python completely",
      "It runs only on Google TPUs",
      "It offers Pythonic dynamic computational graphs that are easy to inspect and debug"
    ],
    "answer": 3,
    "explanation": "PyTorch dynamic graphs execute like normal Python, simplifying debugging and rapid LLM research."
  },
  {
    "id": "m101",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which TensorFlow component is specifically designed to deploy compressed models onto mobile and edge devices?",
    "options": [
      "TensorBoard",
      "GitHub Actions",
      "TF Data",
      "TF Lite"
    ],
    "answer": 3,
    "explanation": "TF Lite deploys compressed models on mobile/edge; TF.js targets browsers and TF Serving servers."
  },
  {
    "id": "m102",
    "unit": 6,
    "co": "CO6",
    "rbt": "L1",
    "question": "What open standard format allows models trained in PyTorch or TensorFlow to be exported and run across different runtimes?",
    "options": [
      "YAML",
      "ONNX",
      "HTML5",
      "CSV"
    ],
    "answer": 1,
    "explanation": "ONNX (Open Neural Network Exchange) acts as a portable interoperability format between ML/DL frameworks."
  },
  {
    "id": "m103",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which Hugging Face feature lets developers host and share free interactive web demos of AI models?",
    "options": [
      "DVC Remotes",
      "CUDA Driver Pack",
      "Hugging Face Spaces",
      "Chroma Indexer"
    ],
    "answer": 2,
    "explanation": "Hugging Face combines the Model Hub, Datasets, transformers library, Spaces demos, and community leaderboards."
  },
  {
    "id": "m104",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "On the model adaptation ladder, which technique cheaply fine-tunes a small add-on adapter layer instead of all model weights?",
    "options": [
      "Zero-shot deletion",
      "PEFT / LoRA",
      "Full Pre-training",
      "Grid Search BFS"
    ],
    "answer": 1,
    "explanation": "PEFT/LoRA adapts a large model at low memory/compute cost compared to full fine-tuning."
  },
  {
    "id": "m105",
    "unit": 6,
    "co": "CO6",
    "rbt": "L1",
    "question": "Which local port does Ollama serve its local LLM API on by default?",
    "options": [
      "localhost:3000",
      "localhost:11434",
      "localhost:8080",
      "localhost:5432"
    ],
    "answer": 1,
    "explanation": "Ollama runs models locally (e.g., ollama run llama3) via http://localhost:11434 with no cloud dependency."
  },
  {
    "id": "m106",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Why are Ollama models typically downloaded pre-quantised (e.g., 4-bit or 8-bit)?",
    "options": [
      "To increase file size for backups",
      "To reduce RAM usage and speed up local inference with minimal quality loss",
      "To convert LLMs into SQL tables",
      "To force internet connectivity"
    ],
    "answer": 1,
    "explanation": "Quantisation shrinks model precision (16-bit → 8/4-bit) so capable LLMs fit comfortably on consumer laptops."
  },
  {
    "id": "m107",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which key trade-off distinguishes running an LLM locally with Ollama from calling a Cloud API?",
    "options": [
      "Local models charge per generated word",
      "Local models are always larger than cloud models",
      "Local gives stronger privacy, offline use, and zero per-token fees; Cloud offers frontier quality and elastic scale",
      "Cloud APIs never require internet access"
    ],
    "answer": 2,
    "explanation": "Local inference protects sensitive data and avoids per-token billing, though bounded by laptop hardware."
  },
  {
    "id": "m108",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "What is the main role of LangChain in modern AI applications?",
    "options": [
      "Replacing Python syntax with assembly",
      "Training diffusion models from raw noise only",
      "Orchestrating LLMs with prompt templates, memory, retrievers, vector stores, and tools/agents",
      "Fabricating GPU silicon wafers"
    ],
    "answer": 2,
    "explanation": "LangChain acts as modular \"LEGO blocks\" chaining models, prompts, data retrieval, memory, and tools together."
  },
  {
    "id": "m109",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which framework extends orchestration specifically for stateful, controllable, branching multi-step agent workflows?",
    "options": [
      "LangGraph",
      "Seaborn",
      "NumPy",
      "Matplotlib"
    ],
    "answer": 0,
    "explanation": "LangGraph builds stateful branching agent workflows; CrewAI handles teams and LlamaIndex handles RAG."
  },
  {
    "id": "m110",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Why does a query for \"cheap hostel\" match a document containing \"low-cost accommodation\" inside a Vector Database?",
    "options": [
      "SQL LIKE wildcard sorting",
      "Random coin toss sampling",
      "Semantic similarity search over dense meaning embeddings",
      "Exact alphabetical string matching"
    ],
    "answer": 2,
    "explanation": "Vector DBs retrieve semantically close embedding vectors using cosine/distance metrics rather than exact keyword overlap."
  },
  {
    "id": "m111",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which indexing approach makes searching millions of vectors drastically faster than brute force?",
    "options": [
      "ANN (Approximate Nearest Neighbour), e.g., HNSW or IVF",
      "Linear bubble sort",
      "Manual CSV lookup",
      "DFS with no visited set"
    ],
    "answer": 0,
    "explanation": "ANN algorithms like HNSW (layered graph) and IVF (clustering) trade tiny exactness for massive speedups."
  },
  {
    "id": "m112",
    "unit": 6,
    "co": "CO6",
    "rbt": "L1",
    "question": "Which Vector Database option runs directly as an extension inside PostgreSQL?",
    "options": [
      "TensorBoard",
      "Keras",
      "OpenCV",
      "pgvector"
    ],
    "answer": 3,
    "explanation": "pgvector adds vector storage and similarity search right into existing PostgreSQL databases."
  },
  {
    "id": "m113",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which open-source MLOps tool specializes in versioning large datasets and ML models alongside Git?",
    "options": [
      "CSS Grid",
      "NLTK",
      "DVC (Data Version Control)",
      "Matplotlib"
    ],
    "answer": 2,
    "explanation": "Git versions source code while DVC versions large datasets and machine learning models."
  },
  {
    "id": "m114",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which tool pair is commonly used to package an ML model as a reproducible REST API service for deployment?",
    "options": [
      "Docker & FastAPI",
      "ReLU & Softmax",
      "Excel & Paint",
      "BFS & DFS"
    ],
    "answer": 0,
    "explanation": "FastAPI serves model predictions over HTTP; Docker containers package dependencies reproducibly for cloud/edge."
  },
  {
    "id": "m115",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "What is the purpose of LangSmith in an LLMOps workflow?",
    "options": [
      "Cooling data-center racks",
      "Drawing confusion matrices",
      "Training image classifiers",
      "Monitoring, tracing, and logging LLM prompts/outputs and failures"
    ],
    "answer": 3,
    "explanation": "LangSmith traces chains, prompts, latencies, and errors in production LLM apps."
  },
  {
    "id": "m116",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which emerging hardware paradigm builds brain-inspired, ultra-low-power spiking chips?",
    "options": [
      "CRT monitors",
      "Neuromorphic chips",
      "Magnetic floppy drives",
      "Linear printers"
    ],
    "answer": 1,
    "explanation": "Neuromorphic computing mimics biological neurons for extreme energy efficiency; Quantum targets optimization/chemistry."
  },
  {
    "id": "m117",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "A virtual real-time replica of a factory, city grid, or jet engine updated by sensor data for AI simulation is called a:",
    "options": [
      "Plateau",
      "Digital Twin",
      "Model Card",
      "Tokenizer"
    ],
    "answer": 1,
    "explanation": "Digital twins simulate physical assets in real time to optimize performance and predict failures safely."
  },
  {
    "id": "m118",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which capability gap still separates today’s ANI/LLMs from true Artificial General Intelligence (AGI)?",
    "options": [
      "Speed of multiplying two matrices",
      "Consistent common sense, reliable planning, cross-domain transfer, and physical-world grounding",
      "Ability to generate English sentences",
      "Running on a cloud server"
    ],
    "answer": 1,
    "explanation": "AGI remains unachieved due to gaps in reasoning reliability, physical understanding, few-shot generalization, and autonomy."
  },
  {
    "id": "m119",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Which three elements make up the main environmental footprint of large-scale AI?",
    "options": [
      "Electricity (training & queries), water (data-center cooling), and hardware mining/e-waste",
      "Paper usage, ink cartridges, and postal mail",
      "None—cloud AI consumes zero physical resources",
      "Screen glare, keyboard clicks, and Wi-Fi SSIDs"
    ],
    "answer": 0,
    "explanation": "Sustainable AI tracks energy consumption, cooling water, and embodied carbon/e-waste from accelerators."
  },
  {
    "id": "m120",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "question": "Choosing a Small Language Model (SLM) with RAG and quantization instead of retraining a giant frontier model illustrates:",
    "options": [
      "Overfitting",
      "Adversarial Perturbation",
      "Data Poisoning",
      "Green AI (making AI itself greener)"
    ],
    "answer": 3,
    "explanation": "Green AI reduces AI’s footprint via right-sizing, reuse (RAG), compression, caching, and efficient hardware."
  }
];

const EXAM_SUBJECTIVE = [
  {
    "id": "s01",
    "unit": 1,
    "co": "CO1",
    "rbt": "L2",
    "marks": 10,
    "question": "Differentiate between AI, Machine Learning, Deep Learning, and Data Science with examples. Explain the 7-stage AI development lifecycle and illustrate how AI is applied in any four syllabus domains.",
    "answerKey": [
      "[3m] Hierarchy & Comparison: AI (broad, rules/search/logic/learning) ⊃ ML (learns patterns from data, e.g., spam filter) ⊃ DL (multi-layer NNs, e.g., CNN tumor detection); Data Science overlaps using stats/EDA/domain expertise (e.g., business trend analysis). Include compact comparison table (Goal, Approach, Data Need, Example).",
      "[4m] 7-Stage AI Lifecycle: (1) Problem Definition → (2) Data Acquisition & Prep → (3) Model Selection & Training → (4) Evaluation & Refinement → (5) Deployment → (6) Monitoring & MLOps (data drift) → (7) Retraining / Continuous Improvement loop.",
      "[3m] Four Domain Applications (0.75m each with 1 real example): Healthcare (PathAI/Watson), Agriculture (Plantix/John Deere), Finance (Mastercard fraud), Education (Khanmigo), Manufacturing/Robotics (Siemens/FANUC/ABB), or Smart Cities (Barcelona)."
    ]
  },
  {
    "id": "s02",
    "unit": 1,
    "co": "CO2",
    "rbt": "L2",
    "marks": 10,
    "question": "Explain how an AI problem is formulated using state-space representation, and discuss the role of problem characteristics, search space, and solution space in problem solving. Illustrate using the 8-Puzzle or Campus Route Planning.",
    "answerKey": [
      "[3m] 5 Components of Problem Formulation + Example (8-Puzzle or Campus Route): Initial State, Actions, Transition Model, Goal Test, Path Cost.",
      "[2m] State-Space Representation: graph where nodes = reachable states, edges = actions, edge weights = costs.",
      "[2m] Problem Characteristics (4): Decomposable, Ignorable actions, Recoverable actions, Predictable outcome — explain how each guides algorithm choice.",
      "[3m] Search Space vs Solution Space + Performance Measures: Search space = all states explored; Solution space = goal-satisfying path returned. Mention Completeness, Optimality, Time & Space complexity."
    ]
  },
  {
    "id": "s03",
    "unit": 2,
    "co": "CO2",
    "rbt": "L3",
    "marks": 10,
    "question": "Compare Breadth-First Search (BFS), Depth-First Search (DFS), Greedy Best-First Search, Hill Climbing, and A* Search in terms of data structure, completeness, optimality, time, and space complexity. Explain admissible and consistent heuristics with examples.",
    "answerKey": [
      "[5m] Comparison Table (1m per algorithm row): BFS (FIFO, Complete, Optimal*, O(b^d), O(b^d)), DFS (LIFO, No*, No, O(b^m), O(bm)), Greedy (PQ by h, No*, No, O(b^m), O(b^m)), Hill Climbing (no frontier, No, No, varies, O(1)), A* (PQ by f=g+h, Complete, Optimal*, O(b^d), O(b^d)). Note *conditions.",
      "[2m] Heuristic Examples: Manhattan distance |x1−x2|+|y1−y2| (grids/8-puzzle), Euclidean straight-line (GPS/drones), Misplaced tiles (8-puzzle).",
      "[3m] Admissible vs Consistent: Admissible h(n) ≤ h*(n) guarantees A* optimality; Consistent h(n) ≤ cost(n,n′)+h(n′) (triangle inequality ⇒ admissible, f(n) non-decreasing)."
    ]
  },
  {
    "id": "s04",
    "unit": 2,
    "co": "CO2",
    "rbt": "L3",
    "marks": 10,
    "question": "Trace A* Search on the Campus Delivery Graph (S→A:2, S→B:5, A→C:3, A→D:4, B→D:2, B→E:6, C→G:6, D→G:3, E→G:2 with h: S=7, A=5, B=6, C=4, D=2, E=1, G=0). Also explain three common pitfalls of Hill Climbing and how to overcome each.",
    "answerKey": [
      "[5m] Step-by-step A* Trace: (1) S(g=0,h=7,f=7) → frontier A(g2,f7), B(g5,f11). (2) A(f7) → D(g6,f8), C(g5,f9), B(f11). (3) D(f8) → G(g9,f9), C(f9), B(f11). (4) C(f9) → G(g11,f11 ignored/worse). (5) G(g9,f9) confirmed minimum! Path = S→A→D→G, total cost = 9 (B & E pruned).",
      "[1m] Why optimal: h(n) is admissible (e.g., h(D)=2 ≤ 3, h(A)=5 ≤ 7, h(S)=7 ≤ 9).",
      "[4m] Hill Climbing Pitfalls & Fixes: Local Maximum (fix: random restarts, simulated annealing); Plateau (fix: limited sideways moves); Ridge (fix: multi-step/diagonal moves). Note O(1) space & no backtracking root cause."
    ]
  },
  {
    "id": "s05",
    "unit": 2,
    "co": "CO3",
    "rbt": "L2",
    "marks": 10,
    "question": "Describe Knowledge Representation schemes: Semantic Networks, Frames, Production Systems/Expert Systems, and Logic (Propositional vs FOL). Explain how Bayes’ theorem enables reasoning under uncertainty with a medical screening example.",
    "answerKey": [
      "[3m] Semantic Networks vs Frames: Graph of nodes/labelled edges (is-a, WordNet, Knowledge Graph, SNOMED CT) vs slot-and-filler OOP-like records with defaults & procedural attachment. Note strengths & limits.",
      "[2m] Production & Expert Systems: Working Memory + Rule Base + Inference Engine (Match–Select–Execute), Forward vs Backward chaining, Explanation Facility; cite MYCIN, DENDRAL, or XCON.",
      "[2m] Propositional vs FOL: Connectives/Modus Ponens vs objects, predicates & quantifiers ∀/∃; give FOL example ∀x (Student(x) ∧ Studies(x,AI) → Understands(x,SearchAlgorithms)).",
      "[3m] Bayes’ Theorem: P(H|E) = [P(E|H)·P(H)] / P(E). Rare disease (0.1% prior, 95% sens, 5% FPR) gives P(D|+) = 0.00095 / (0.00095 + 0.04995) ≈ 1.9% — explains base-rate fallacy."
    ]
  },
  {
    "id": "s06",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "marks": 10,
    "question": "Define an intelligent agent and rationality. Construct complete PEAS descriptions for (a) a robotic vacuum cleaner, (b) a self-driving car, and (c) an e-commerce shopping assistant. Classify their task environments across all six dimensions.",
    "answerKey": [
      "[2m] Agent & Rationality: Perceive (sensors) → Decide → Act (actuators) loop. 4 factors of rationality: Performance Measure, Percept Sequence, Prior Knowledge, Available Actions (rational ≠ omniscient).",
      "[4m] PEAS Table for all 3 systems (~1.3m each): Vacuum (dirt/time/energy | room | wheels/brush/suction | bump/dirt/cliff); AV (safety/time/comfort | roads/traffic | steering/brake/signal | cam/GPS/lidar); Shopping (recs/sales | site | display/email | clicks/search/history).",
      "[4m] 6 Environment Dimensions: Observability, Deterministic/Stochastic, Episodic/Sequential, Static/Dynamic, Discrete/Continuous, Single/Multi-agent — accurately classify Vacuum vs Self-Driving Car (and note right-hand side = harder design)."
    ]
  },
  {
    "id": "s07",
    "unit": 3,
    "co": "CO3",
    "rbt": "L2",
    "marks": 10,
    "question": "Explain the five intelligent agent architectures in order of increasing intelligence. Draw/outline the four internal components of a Learning Agent and compare all five architectures using a structured table.",
    "answerKey": [
      "[5m] 5 Architectures (1m each with example): Simple Reflex (IF–THEN, current percept, thermostat), Model-Based Reflex (internal world state, vacuum w/ memory), Goal-Based (explicit goal/planning, GPS), Utility-Based (scores trade-offs, ride-sharing), Learning Agent (improves from feedback, spam filter).",
      "[3m] Learning Agent 4 Components: Performance Element (selects actions), Critic (evaluates vs feedback), Learning Element (updates performance element), Problem Generator (suggests exploration).",
      "[2m] Summary Comparison Matrix: columns Memory?, Goal?, Utility/Compare?, Learns?, Example."
    ]
  },
  {
    "id": "s08",
    "unit": 3,
    "co": "CO3",
    "rbt": "L3",
    "marks": 10,
    "question": "Discuss Autonomous Intelligent Systems, Multi-Agent Systems (cooperation, competition, and coordination), and Human–AI collaboration. Illustrate with a warehouse delivery robot scenario and three real-world collaboration pairs.",
    "answerKey": [
      "[2.5m] Autonomy Spectrum: Manual → Assisted (cruise control) → Semi-Autonomous (lane-keep/auto-brake) → Fully Autonomous (self-driving, no wheel).",
      "[4m] Multi-Agent Systems: Cooperative (shared goal, delivery drones) vs Competitive (conflicting goals, chess); Coordination via zoning, turn-taking, or central coordinator. Trace warehouse robot example (3 packages → assign → parallel execution → broadcast positions to avoid collisions).",
      "[3.5m] Human–AI Collaboration: Contrast AI strengths (speed, scale, consistency, patterns) vs Human strengths (judgment, ethics, empathy, accountability). Cite 3 pairs (Radiology AI + doctor, Autopilot + pilot, Copilot + developer, Fraud flag + analyst)."
    ]
  },
  {
    "id": "s09",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "marks": 10,
    "question": "Trace the evolution from Symbolic AI to Statistical AI and modern hybrid systems, highlighting the AI booms and winters. Compare Symbolic and Statistical AI across key dimensions and explain why Neuro-Symbolic AI is valuable.",
    "answerKey": [
      "[3.5m] Booms & Winters Timeline: Boom 1 (1956–74) → Winter 1 (1974–80, hype > compute) → Boom 2 (1980s expert systems: MYCIN, XCON) → Winter 2 (late 80s–90s, costly upkeep/hardware collapse) → Revival (2000s+ data + GPUs + algos) → 2012 AlexNet, 2017 Transformer, 2020s GenAI/Agents.",
      "[4m] Comparison Table (Symbolic vs Statistical): Knowledge source (rules vs data), Reasoning (logic vs probability), Noise tolerance (brittle vs robust), Explainability (high vs lower), Data need (little vs large), Bottleneck (knowledge acquisition vs data/bias/compute).",
      "[2.5m] Hybrid / Neuro-Symbolic AI: combines neural perception + symbolic rule safety. Examples: AV (CNN detects stop sign + rule enforces stop), banking bot (LLM + policy guardrails), search (ML ranking + knowledge graph)."
    ]
  },
  {
    "id": "s10",
    "unit": 4,
    "co": "CO4",
    "rbt": "L3",
    "marks": 10,
    "question": "Explain Supervised, Unsupervised, and Reinforcement Learning (plus Semi- and Self-supervised learning) with examples. Discuss Overfitting vs Underfitting, and compute Accuracy, Precision, Recall, and F1 for TP=40, FN=10, FP=5, TN=45.",
    "answerKey": [
      "[4m] ML Types: Supervised (labelled; Classification vs Regression; Linear/Logistic, Tree, kNN, NB, RF, SVM); Unsupervised (unlabelled; K-Means steps, PCA, Association, Anomaly); RL (state-action-reward-policy, explore/exploit, AlphaGo/RLHF); Semi-supervised & Self-supervised (masked/next-word LLMs).",
      "[2.5m] Overfitting vs Underfitting: High variance (great train, poor test — fix: more data, simpler model, regularization, dropout, CV, early stopping) vs High bias (poor both — fix: richer model, features, train longer).",
      "[3.5m] Confusion Matrix Math (show formulas!): Accuracy = (40+45)/100 = 85%; Precision = 40/45 = 88.9% (vital for spam); Recall = 40/50 = 80% (vital for cancer); F1 = 2·P·R/(P+R) ≈ 84.2%."
    ]
  },
  {
    "id": "s11",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "marks": 10,
    "question": "Describe how an artificial neuron and deep neural network learn (forward pass, loss, backpropagation, gradient descent, activations). Compare five Deep Learning architectures (CNN, RNN/LSTM, Transformer, Autoencoder, GAN/Diffusion) and state key limitations.",
    "answerKey": [
      "[3.5m] Neuron & Training: y = f(Σ xi·wi + b); activations (ReLU, Sigmoid, Tanh, Softmax); loop = Forward → Loss → Backprop → Gradient Descent (epochs, learning rate). Briefly contrast ML vs DL (features, data, GPU, explainability).",
      "[5m] Architectures (1m each): CNN (filters+pooling, vision/X-ray/lanes), RNN/LSTM/GRU (gated sequence memory, speech/time-series), Transformer (parallel self-attention, GPT/BERT/Gemini), Autoencoder (encoder-code-decoder, anomaly/denoise), GAN (generator vs discriminator) & Diffusion (reverse denoising, Stable Diffusion/DALL·E).",
      "[1.5m] Limitations: data-hungry, high compute/energy, black-box, bias, adversarial attacks, hallucinations."
    ]
  },
  {
    "id": "s12",
    "unit": 4,
    "co": "CO4",
    "rbt": "L2",
    "marks": 10,
    "question": "Explain Foundation Models, Multimodal AI, Agentic AI, and Edge/Tiny AI (TinyML). Compare Cloud AI, Edge AI, and TinyML, and describe three model compression techniques that enable on-device deployment.",
    "answerKey": [
      "[3m] Foundation Models & Multimodal AI: Pre-train once on broad data → adapt via prompting/RAG/fine-tuning/RLHF (GPT, Gemini, Llama, CLIP). Multimodal unifies text, image, audio, video (photo+Q→ID, speech↔speech, text→video).",
      "[2.5m] Agentic AI: Chatbot (1 reply, no action) vs Agentic AI (Goal → Plan → Act/Tools → Observe → Reflect + Memory + Guardrails/human sign-off). Cite coding/travel/refund agents.",
      "[2.5m] Cloud vs Edge vs TinyML Table: Location, Memory (GB–TB / MB–GB / KBs), Power (kW / W / mW), Latency, Examples (LLMs / face unlock / wake-word, ESP32 sensors). Benefits: low latency, privacy, offline.",
      "[2m] Compression: Quantization (32→8/4 bit), Pruning (remove low-impact weights), Knowledge Distillation (teacher → student), plus efficient archs (MobileNet, SLMs)."
    ]
  },
  {
    "id": "s13",
    "unit": 5,
    "co": "CO5",
    "rbt": "L2",
    "marks": 10,
    "question": "Explain the end-to-end architecture of a Large Language Model (LLM) from prompt text to generated token. Discuss tokenization, context window, embeddings, training stages, decoding controls (Temperature, Top-p), and open-weight vs closed API models.",
    "answerKey": [
      "[3m] Inference Pipeline: Prompt → Tokenizer (subwords, ~¾ word/token) → Embeddings (cosine similarity) → Transformer layers (self-attention) → Next-token probabilities → repeat. Define Context Window & truncation risk.",
      "[2.5m] Training Stages: (1) Self-supervised Pre-training (trillions tokens), (2) Supervised Instruction Fine-tuning, (3) RLHF Alignment (human preference ranking), (4) Safety evaluation.",
      "[2.5m] Decoding Controls: Temperature (0–0.3 factual/code, 0.5–0.8 balanced, >1 creative), Top-p nucleus sampling, Max tokens, System prompt.",
      "[2m] Closed API (GPT/Gemini/Claude — pay/token, cloud data) vs Open-Weight (Llama/Mistral/Qwen — Ollama/HF local privacy, customizable). Note strengths & weaknesses (math, cutoff, hallucination)."
    ]
  },
  {
    "id": "s14",
    "unit": 5,
    "co": "CO5",
    "rbt": "L3",
    "marks": 10,
    "question": "What is Prompt Engineering? Describe the five-part anatomy of an effective prompt and explain six prompt design techniques with brief examples. Outline an iterative prompt-improvement loop and best practices.",
    "answerKey": [
      "[2m] 5-Part Anatomy: Role + Task + Context + Format + Constraints (give brief CSE example).",
      "[5m] Six Techniques (choose any 6, ~0.8m each): Zero-shot, Few-shot, Chain-of-Thought (CoT), Role/System prompting, Prompt Chaining, Self-Consistency, ReAct (Reason+Act), Tree of Thoughts, Reflection, Delimiters (###).",
      "[3m] Improvement Loop & Do’s/Don’ts: Draft → Run → Spot gap → Change 1 variable/version → Test on more cases. Do: specify format/length, allow “I don’t know”, use examples. Avoid: vague prompts, contradictions, pasting secrets."
    ]
  },
  {
    "id": "s15",
    "unit": 5,
    "co": "CO5",
    "rbt": "L4",
    "marks": 10,
    "question": "Explain Retrieval-Augmented Generation (RAG) with its two-stage Indexing and Query pipeline. Compare Prompting, RAG, and Fine-tuning. Also explain LLM hallucinations (causes, types) and a five-layer defence-in-depth mitigation strategy.",
    "answerKey": [
      "[3m] Two-Stage RAG: Offline Indexing (Docs → chunks 200–500w → Embed → Vector DB: FAISS/Chroma/Pinecone); Online Query (Q → Embed → Top-k Hybrid Retrieve → Prompt w/ context + cite → LLM). Fixes frozen knowledge, private data, hallucination.",
      "[2m] Comparison Table: Prompting (no weight change, format/tone, lowest cost, no citations) vs RAG (no weight change, fresh/private docs, low–med, citations) vs Fine-tuning (changes weights, style/skill, high, no citations).",
      "[2m] Hallucination Types & Causes: Factual, Fabricated citations, Logical, Context drift, Instruction, Visual. Causes: token prediction ≠ truth, data gaps, cutoff, pressure to answer, ambiguous prompt, high temp.",
      "[3m] 5-Layer Defence + Real Cases: (1) Base tuning → (2) Careful prompt + low temp → (3) RAG/tools → (4) Auto verification/citations → (5) Human-in-the-loop. Mention 2023 lawyers fake cases / 2024 airline chatbot refund ruling."
    ]
  },
  {
    "id": "s16",
    "unit": 5,
    "co": "CO5",
    "rbt": "L4",
    "marks": 10,
    "question": "Explain Explainable AI (XAI) techniques and how to measure/mitigate bias and fairness in AI. Discuss AI privacy, security threats, governance frameworks (including EU AI Act tiers and India’s DPDP Act), and ethical/societal implications.",
    "answerKey": [
      "[2.5m] XAI: Inherently interpretable (linear/trees/rules) vs Post-hoc (Global/Local). Methods: LIME (local surrogate), SHAP (game-theory contributions), Grad-CAM (CNN heat-maps), Counterfactuals (“₹5k higher income”).",
      "[2.5m] Fairness, Bias & Transparency: Sources (data, algorithmic/proxy, human/label; Amazon hiring/face recognition/COMPAS). Metrics: Demographic Parity (60% vs 30% = 30-pt gap), Equal Opportunity, Calibration. Mitigate pre/in/post + monitor. Transparency: Model Cards, Datasheets, disclosure, audit trails.",
      "[2.5m] Privacy & Security: Data minimisation, anonymisation, Differential Privacy, Federated Learning; DPDP Act (2023), GDPR. Threats: Adversarial examples, Data poisoning, Prompt injection, Model theft/leakage, Deepfakes.",
      "[2.5m] Governance & Ethics: EU AI Act 4 tiers (Unacceptable banned, High strict rules, Limited transparency, Minimal free); NIST AI RMF, ISO/IEC 42001, IndiaAI Mission. Impacts: jobs, misinformation, copyright, energy/water, digital divide, 5-Q ethical check."
    ]
  },
  {
    "id": "s17",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "marks": 10,
    "question": "Draw and explain the 6-layer modern AI development stack. Describe the roles of CPU, GPU, TPU, and NPU, and explain the core Python AI ecosystem libraries with a typical ML pipeline.",
    "answerKey": [
      "[3.5m] 6-Layer AI Stack (bottom→top): (1) Hardware & Cloud, (2) Language & Data (Python/NumPy/Pandas/Jupyter), (3) Frameworks (TF/PyTorch/scikit-learn), (4) Models & Hubs (HF/Ollama/APIs), (5) Orchestration (LangChain/Agents/Vector DBs), (6) Applications. Mention key stakeholders.",
      "[2.5m] Hardware: CPU (few strong cores, prep/small ML), GPU (thousands parallel cores, DL/LLM matrix math), TPU (Google matrix ASIC, cloud scale), NPU (low-power phone/laptop AI block). Cloud: Colab, Kaggle, SageMaker, Vertex AI, Azure ML.",
      "[4m] Python Libraries & Pipeline: NumPy (N-D arrays), Pandas (DataFrames/cleaning), Matplotlib/Seaborn (EDA/heat-maps), scikit-learn (classic ML + CV/metrics), TF/PyTorch (DL), Transformers/NLTK/spaCy (NLP), OpenCV (vision). Pipeline: Load → Clean → Split → Fit/Predict → Evaluate."
    ]
  },
  {
    "id": "s18",
    "unit": 6,
    "co": "CO6",
    "rbt": "L2",
    "marks": 10,
    "question": "Compare TensorFlow and PyTorch across origin, high-level APIs, static vs dynamic computational graphs, debugging, and deployment ecosystems. Also explain Hugging Face, Ollama (local vs cloud APIs), and quantization.",
    "answerKey": [
      "[4m] TensorFlow vs PyTorch: Shared core (tensors 0D–4D, autodiff, Adam/SGD, GPU/TPU). Compare TF (Google 2015, Keras, static TF1 → eager TF2, TF Lite/TF.js/TFX/TF Serving, production/mobile) vs PyTorch (Meta/LF 2016, dynamic Pythonic graphs, easy debug, dominant in research/LLMs/HF, TorchServe/ExecuTorch). Mention JAX, Keras 3, ONNX.",
      "[3m] Hugging Face: Model Hub, Datasets, transformers, Spaces, model selection criteria (task, RAM, licence, model card, language), adaptation ladder (Prompt → RAG → PEFT/LoRA → Full fine-tune).",
      "[3m] Ollama & Quantization: Local server localhost:11434, commands (pull/run/list), pre-quantised 16→8/4-bit weights. Table comparing Local (privacy, offline, free after HW, HW-bound) vs Cloud API (pay/token, internet, frontier quality/scale)."
    ]
  },
  {
    "id": "s19",
    "unit": 6,
    "co": "CO6",
    "rbt": "L3",
    "marks": 10,
    "question": "Explain how LangChain and Vector Databases work together in a Campus AI Assistant architecture. Describe ANN indexing (HNSW, IVF), popular Vector DBs, and outline the 8-stage MLOps/LLMOps development workflow with tools.",
    "answerKey": [
      "[3m] LangChain & Architecture: Model wrappers, prompt templates, chains, memory, retrievers, ReAct agents. Peers: LangGraph, LlamaIndex, Haystack, CrewAI/AutoGen. Campus flow: Web chat → LangChain → Chroma (Handbook PDFs) + Ollama (llama3) → cited answer + error log.",
      "[3m] Vector Databases: Store embeddings (semantic match vs keyword). ANN indexing (HNSW layered graph, IVF clustering, quantization) + metadata filters. Examples: FAISS, Chroma, Pinecone, Milvus/Weaviate/Qdrant, pgvector.",
      "[4m] 8-Stage MLOps Workflow & Tools: Define → Collect → Prepare → Train baseline → Evaluate (fairness/robustness) → Deploy → Monitor drift → Retrain. Tools: Git/GitHub (code), DVC/HF (data/models), MLflow/W&B/TensorBoard (experiments), Docker/FastAPI/K8s (deploy), LangSmith (LLM monitoring)."
    ]
  },
  {
    "id": "s20",
    "unit": 6,
    "co": "CO6",
    "rbt": "L4",
    "marks": 10,
    "question": "Analyze key future trends in AI (including emerging technologies like quantum, neuromorphic chips, digital twins, and AIoT). Distinguish ANI, AGI, and ASI with current gaps and safety concerns, and explain both sides of Sustainable AI.",
    "answerKey": [
      "[3m] Future Trends & Emerging Tech: Agentic multi-agent teams, multimodal, SLMs/on-device NPUs, AI+Robotics, AI for Science, Regulation/Trust. Linked tech: Quantum (chem/opt), Neuromorphic (low-power spiking), Digital Twins, AIoT, Robotics/drones, 6G edge.",
      "[3.5m] ANI vs AGI vs ASI: Narrow (today, single tasks) vs General (human-level across tasks, unachieved) vs Superintelligence (beyond humans, speculative). Gaps: common sense, reliable planning, cross-domain transfer, physical grounding. Debate: promise (science/medicine/tutors) vs risks (misuse, jobs, misalignment) & safety (alignment, red-teaming, governance).",
      "[3.5m] Sustainable AI (2 sides): Footprint (electricity, cooling water, mining/e-waste). Green AI (right-size SLMs, RAG reuse, quantization/pruning/distillation, clean energy, caching). AI for Sustainability (smart grids, precision irrigation, climate/flood forecasting, transport routing, wildlife monitoring)."
    ]
  }
];
