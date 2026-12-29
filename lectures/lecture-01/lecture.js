const course={"title": "Nonlinear Optimization Models & Minimizers", "number": "01", "filename": "lecture-01.ipynb"};
const lecture=[
 {
  "id": "l01-welcome",
  "title": "Nonlinear Optimization & Modern AI Training",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Lecture 1</div>\n<h1 class=\"cover-title\">Nonlinear Optimization<br>&amp; Modern AI Training</h1>\n<p class=\"cover-sub\">In ISE 5405, linear objectives over polyhedra guaranteed that any corner minimum is globally optimal. In engineering design and machine learning, objectives and constraints curve—creating multiple valleys, saddle points, and scale challenges.</p>\n<div class=\"cover-outcomes\">\n  <div class=\"cover-outcomes-title\">Today’s Learning Outcomes</div>\n  <ol>\n    <li>Bridge linear programming (ISE 5405) to the general nonlinear program \\(\\min_{w \\in S} f(w)\\).</li>\n    <li>Formulate three core ML/AI optimization models: regression, hard-margin SVM, and neural networks.</li>\n    <li>Define and prove the difference between <strong>local</strong>, <strong>strict local</strong>, and <strong>global</strong> minimizers.</li>\n  </ol>\n</div>",
  "bottom": "",
  "layout": "cover",
  "section": "ISE 5406 · Lecture 1 · Course Introduction",
  "figure": "hero-landscape"
 },
 {
  "id": "l01-bridge",
  "title": "What changes when linearity disappears?",
  "body": "<p>ISE 5406 builds directly on the optimization mindset from ISE 5405—decisions, feasible sets, and optimality certificates—while moving into curved objectives, nonlinear constraints, and massive data-driven models.</p>",
  "bottom": "<blockquote><p><strong>Four-unit arc:</strong> (1) Convex Foundations → (2) Deterministic &amp; Proximal Solvers → (3) AutoDiff &amp; Stochastic AI Training → (4) Constrained Theory, Farkas/KKT &amp; Duality.</p></blockquote>",
  "layout": "pair",
  "section": "Course Introduction · From ISE 5405 to ISE 5406",
  "left": "<p><strong>ISE 5405 · Linear Programming</strong></p>\n<p>\\[\\min_{x \\in \\mathbb{R}^n}\\; c^\\top x \\quad \\text{s.t.}\\quad Ax \\le b\\]</p>\n<ul><li>Objective &amp; constraints are affine; feasible set is a polyhedron.</li><li>Optima occur at vertices (extreme points).</li><li>Every local minimum is automatically global; LP duality certifies optimality.</li></ul>",
  "right": "<p><strong>ISE 5406 · Nonlinear Programming &amp; AI</strong></p>\n<p>\\[\\min_{w \\in S}\\; f(w), \\quad S = \\{w : g_i(w)\\le 0,\\; h_j(w)=0\\}\\]</p>\n<ul><li>Optima may lie in the interior or along curved boundaries.</li><li>Nonconvexity creates multiple local minima and saddle points.</li><li>Algorithms iterate using gradients/Hessians; certificates rely on convexity, constraint qualifications, and KKT/duality.</li></ul>"
 },
 {
  "id": "l01-formulation",
  "title": "Anatomy of a nonlinear optimization problem",
  "body": "<p>Every optimization model specifies <strong>what can be changed</strong> (the decision), <strong>what is allowed</strong> (the feasible set), and <strong>how candidates are scored</strong> (the objective):</p>\n<p>\\[\\min_{w \\in S}\\; f(w), \\qquad S = \\bigl\\{w \\in \\mathbb{R}^d : g_i(w) \\le 0 \\ (i=1,\\dots,m),\\; h_j(w) = 0 \\ (j=1,\\dots,p)\\bigr\\}.\\]</p>\n<table><thead><tr><th style=\"text-align:left\">Symbol</th><th style=\"text-align:left\">Role in ISE 5406</th><th style=\"text-align:left\">Remarks</th></tr></thead><tbody><tr><td style=\"text-align:left\">\\(w \\in \\mathbb{R}^d\\)</td><td style=\"text-align:left\">Decision / parameter vector</td><td style=\"text-align:left\">Fixed data uses \\(\\{(a_i, y_i)\\}_{i=1}^n\\) so inputs never collide with decisions</td></tr><tr><td style=\"text-align:left\">\\(f: \\mathbb{R}^d \\to \\mathbb{R}\\)</td><td style=\"text-align:left\">Objective (or training loss)</td><td style=\"text-align:left\">Maximizing \\(u(w)\\) is equivalent to minimizing \\(-u(w)\\)</td></tr><tr><td style=\"text-align:left\">\\(S \\subseteq \\mathbb{R}^d\\)</td><td style=\"text-align:left\">Feasible set</td><td style=\"text-align:left\">Unconstrained when \\(S = \\mathbb{R}^d\\) (\\(m = p = 0\\)); constrained otherwise</td></tr><tr><td style=\"text-align:left\">\\(f^\\star\\), \\(\\operatorname*{argmin}_{w\\in S} f(w)\\)</td><td style=\"text-align:left\">Optimal value &amp; minimizer set</td><td style=\"text-align:left\">\\(f^\\star = \\inf_{w\\in S} f(w)\\) is a <strong>number</strong>; \\(\\operatorname*{argmin}\\) is a <strong>set of vectors</strong></td></tr></tbody></table>\n<blockquote><p>A problem is a <strong>nonlinear program (NLP)</strong> whenever \\(f\\), any \\(g_i\\), or any \\(h_j\\) is not an affine function of \\(w\\).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "General Theory · Standard Form & Notation",
  "compact": true
 },
 {
  "id": "l01-reg-setup",
  "title": "Fitting a predictive model from training data",
  "body": "<p>Suppose we observe \\(n = 4\\) input–output pairs \\((a_i, y_i)\\)—for example, server load \\(a_i\\) and response metric \\(y_i\\)—and want a linear prediction rule \\(\\hat{y}(a) = w a\\) parameterized by a single weight \\(w \\in \\mathbb{R}\\):</p>\n<table><thead><tr><th style=\"text-align:center\">Sample \\(i\\)</th><th style=\"text-align:right\">Input feature \\(a_i\\)</th><th style=\"text-align:right\">Observed target \\(y_i\\)</th><th style=\"text-align:right\">Prediction \\(\\hat{y}_i = w a_i\\) (at \\(w=2\\))</th><th style=\"text-align:right\">Residual \\(e_i = \\hat{y}_i - y_i\\)</th><th style=\"text-align:right\">Squared error \\(e_i^2\\)</th></tr></thead><tbody><tr><td style=\"text-align:center\">1</td><td style=\"text-align:right\">1</td><td style=\"text-align:right\">1</td><td style=\"text-align:right\">2</td><td style=\"text-align:right\">\\(+1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">2</td><td style=\"text-align:right\">2</td><td style=\"text-align:right\">5</td><td style=\"text-align:right\">4</td><td style=\"text-align:right\">\\(-1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">3</td><td style=\"text-align:right\">3</td><td style=\"text-align:right\">7</td><td style=\"text-align:right\">6</td><td style=\"text-align:right\">\\(-1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">4</td><td style=\"text-align:right\">4</td><td style=\"text-align:right\">7</td><td style=\"text-align:right\">8</td><td style=\"text-align:right\">\\(+1\\)</td><td style=\"text-align:right\">1</td></tr></tbody></table>\n<p>At \\(w = 2\\), the signed residuals sum to \\(+1 - 1 - 1 + 1 = 0\\) even though every prediction misses by \\(1\\). Squaring prevents cancellation and defines the <strong>mean squared error (MSE)</strong>:</p>\n<p>\\[F(w) = \\frac{1}{4}\\sum_{i=1}^{4}(w a_i - y_i)^2, \\qquad F(2) = \\frac{1 + 1 + 1 + 1}{4} = 1.\\]</p>\n<blockquote><p>Even though the predictor \\(\\hat{y} = wa\\) is linear in \\(w\\), squaring makes the training objective \\(F(w)\\) <strong>quadratic (nonlinear)</strong> in \\(w\\).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Example 1.1 · Linear & Ridge Regression",
  "compact": true
 },
 {
  "id": "l01-reg-viz",
  "title": "How one parameter moves predictions and the loss together",
  "body": "<p>Drag <strong>w</strong> (or click a preset) to watch how the line in <strong>data space</strong> moves the active point along the quadratic loss curve in <strong>parameter space</strong>. Notice that the tangent slope \\(F'(w)\\) flattens to zero right at the bottom of the parabola.</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Example 1.1 · Interactive Exploration",
  "figure": "regression-dual"
 },
 {
  "id": "l01-reg-proof",
  "title": "Proving w* = 2 beats every real weight—and scaling to d features",
  "body": "<p>Expand the sum over the four training points \\((1,1), (2,5), (3,7), (4,7)\\):</p>\n<p>\\[\\begin{aligned}\n4F(w) &amp;= (w - 1)^2 + (2w - 5)^2 + (3w - 7)^2 + (4w - 7)^2 \\\\\n      &amp;= (1 + 4 + 9 + 16)w^2 - (2 + 20 + 42 + 56)w + (1 + 25 + 49 + 49) \\\\\n      &amp;= 30w^2 - 120w + 124 = 30(w - 2)^2 + 4.\n\\end{aligned}\\]</p>\n<p>Dividing by \\(4\\) gives the exact algebraic identity \\(F(w) = \\tfrac{15}{2}(w - 2)^2 + 1\\).</p>\n<blockquote><p>Why does this single identity simultaneously prove both the <strong>minimum value</strong> and the <strong>unique minimizer</strong>?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Since \\((w - 2)^2 \\ge 0\\) for every \\(w \\in \\mathbb{R}\\), we have \\(F(w) \\ge 1\\) everywhere, with equality <strong>if and only if</strong> \\(w = 2\\). Hence \\(\\min_{w\\in\\mathbb{R}} F(w) = 1\\) and \\(\\operatorname*{argmin}_{w\\in\\mathbb{R}} F(w) = \\{2\\}\\).</p>\n<p><strong>In general ML (\\(d\\) features):</strong> Given data matrix \\(A \\in \\mathbb{R}^{n\\times d}\\) and targets \\(y \\in \\mathbb{R}^n\\), least-squares / ridge regression solves \\(\\min_{w\\in\\mathbb{R}^d}\\; \\tfrac{1}{2n}\\|Aw - y\\|_2^2 + \\tfrac{\\lambda}{2}\\|w\\|_2^2\\). When \\(d\\) is huge, solving the normal equations \\((A^\\top A + n\\lambda I)w = A^\\top y\\) directly is too expensive—motivating the iterative solvers in Units 2–3.</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.1 · Global Optimality Certificate"
 },
 {
  "id": "l01-quiz-1",
  "title": "Distinguishing decisions, optimal values, and nonlinearity",
  "body": "<p>For the four training pairs \\((1,1),(2,5),(3,7),(4,7)\\), we proved \\(F(w) = \\tfrac{15}{2}(w-2)^2 + 1\\). Which statement is completely accurate?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check 1 of 3 · Example 1.1",
  "quiz": {
   "choices": [
    "The problem is a linear program because \\(\\hat{y} = wa\\) is linear; the minimum MSE is \\(2\\).",
    "The problem is a convex quadratic (nonlinear) program; the optimal weight is \\(w^\\star = 2\\) and the minimum MSE is \\(F(w^\\star) = 1\\).",
    "The optimizer chooses the data pairs \\((a_i, y_i)\\) so that the signed error sum equals \\(0\\)."
   ],
   "correct": 1,
   "rationale": "Squaring the residuals produces a quadratic objective in the adjustable weight \\(w\\). The unique minimizer is \\(w^\\star = 2\\) (\\(\\operatorname*{argmin}\\)), and the minimum objective value is \\(F(2) = 1\\) (\\(\\min\\)).",
   "feedback": [
    "A linear predictor still produces a quadratic (nonlinear) MSE objective, and \\(2\\) is the minimizing weight \\(w^\\star\\), not the minimum MSE.",
    "",
    "Training data \\((a_i, y_i)\\) are fixed observations; only the parameter \\(w\\) is adjustable, and zero signed error does not mean zero MSE."
   ]
  }
 },
 {
  "id": "l01-svm-form",
  "title": "Linear constraints from ISE 5405 meet a quadratic objective",
  "body": "<p>Given linearly separable binary data \\(\\{(a_i, y_i)\\}_{i=1}^n\\) with \\(a_i \\in \\mathbb{R}^d\\) and labels \\(y_i \\in \\{-1, +1\\}\\), we seek a hyperplane \\(w^\\top a + b = 0\\) separating the two classes with the <strong>widest possible margin</strong>.</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Linear Margin Constraints</h3>\n    <p>Rescaling \\((w, b)\\) fixes the margin boundaries at \\(w^\\top a + b = \\pm 1\\), yielding one linear inequality per sample:</p>\n    \\[y_i(w^\\top a_i + b) \\ge 1, \\qquad i = 1, \\dots, n.\\]\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Quadratic Margin Objective</h3>\n    <p>The perpendicular distance between \\(w^\\top a + b = +1\\) and \\(w^\\top a + b = -1\\) is \\(\\dfrac{2}{\\|w\\|_2}\\). Maximizing \\(\\dfrac{2}{\\|w\\|_2}\\) is equivalent to minimizing \\(\\tfrac{1}{2}\\|w\\|_2^2\\):</p>\n    \\[\\min_{w \\in \\mathbb{R}^d,\\; b \\in \\mathbb{R}}\\; \\tfrac{1}{2}\\|w\\|_2^2 \\quad \\text{s.t.}\\quad y_i(w^\\top a_i + b) \\ge 1.\\]\n  </div>\n</div>\n<blockquote><p><strong>Why this bridges ISE 5405 and ISE 5406:</strong> The feasible set is a <strong>polyhedron</strong> (just like an LP!), but the objective \\(\\tfrac{1}{2}\\|w\\|_2^2\\) is <strong>convex quadratic</strong>—making Hard-Margin SVM a <strong>Quadratic Program (QP)</strong>. In Unit 4 we will derive its dual and prove that only the closest points (<strong>support vectors</strong>) carry nonzero KKT multipliers.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.2 · Constrained ML (Hard-Margin SVM)",
  "compact": true
 },
 {
  "id": "l01-svm-viz",
  "title": "Why maximizing the margin shrinks ‖w‖₂",
  "body": "<p>Positive samples (\\(y=+1\\)) sit at \\((2,3), (3,2), (3,3), (3.6,3.2)\\); negative samples (\\(y=-1\\)) sit at \\((0,1), (1,0), (0,0), (0.3,0.2)\\).</p>\n<p>Rotate the normal angle \\(\\theta\\) to compare valid separating hyperplanes. At \\(\\theta^\\star = 45^\\circ\\), the optimal classifier is</p>\n<p>\\[w^\\star = (\\tfrac{1}{2}, \\tfrac{1}{2}), \\quad b^\\star = -\\tfrac{3}{2}, \\quad \\text{margin} = \\frac{2}{\\|w^\\star\\|_2} = 2\\sqrt{2} \\approx 2.83.\\]</p>\n<blockquote><p>Which four points touch the dashed margin lines \\(w^\\top a + b = \\pm 1\\) at \\(\\theta^\\star = 45^\\circ\\)?</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Example 1.2 · Interactive Geometry",
  "figure": "svm-margin"
 },
 {
  "id": "l01-nn-llm",
  "title": "Why modern AI training is nonconvex optimization at scale",
  "body": "<p>Most modern AI systems are trained by <strong>empirical risk minimization (ERM)</strong> over parameters \\(\\theta \\in \\mathbb{R}^d\\):</p>\n<p>\\[\\min_{\\theta \\in \\mathbb{R}^d}\\; F(\\theta) = \\frac{1}{n}\\sum_{i=1}^{n} \\ell\\bigl(g_\\theta(a_i),\\, y_i\\bigr).\\]</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>2-Layer Neural Network</h3>\n    <p>Compose linear layers with a nonlinear activation \\(\\sigma\\) (e.g., ReLU or \\(\\tanh\\)):</p>\n    \\[g_\\theta(a) = W_2\\,\\sigma(W_1 a + b_1) + b_2, \\quad \\theta = (W_1, b_1, W_2, b_2).\\]\n    <p>Composing parameters through \\(\\sigma\\) makes \\(F(\\theta)\\) <strong>nonconvex</strong>—creating multiple local minima and saddle points.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>LLM Pretraining (Bird’s-Eye View)</h3>\n    <p>Given token prefix \\(x_{\\le t}\\), a transformer outputs next-token probabilities \\(P_\\theta(\\cdot \\mid x_{\\le t})\\) and minimizes average cross-entropy loss:</p>\n    \\[\\min_{\\theta}\\; \\frac{1}{T}\\sum_{t=1}^{T} -\\log P_\\theta(x_{t+1} \\mid x_{\\le t}).\\]\n    <p>Billions of parameters and massive datasets require mini-batch SGD, momentum, and AdamW (Unit 3).</p>\n  </div>\n</div>\n<blockquote><p><strong>Four questions guiding ISE 5406:</strong> (1) Does a minimizer exist? (2) When is a local minimum global? (3) How fast do iterative/stochastic methods converge? (4) How do constraints and KKT multipliers certify solutions?</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.3 · Neural Networks & Large Language Models",
  "compact": true
 },
 {
  "id": "l01-quiz-2",
  "title": "Classifying ML training formulations",
  "body": "<p>Which pairing correctly describes the mathematical structure of the three models we just formulated?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check 2 of 3 · Optimization Model Structure",
  "quiz": {
   "choices": [
    "Linear regression: LP;  Hard-margin SVM: nonconvex NLP;  2-layer neural network: convex QP.",
    "Linear regression: convex quadratic NLP;  Hard-margin SVM: convex QP with linear inequalities;  2-layer neural network: nonconvex NLP.",
    "All three models are linear programs because they compute weighted sums of input features."
   ],
   "correct": 1,
   "rationale": "MSE regression has a convex quadratic objective; hard-margin SVM minimizes \\(\\tfrac{1}{2}\\|w\\|_2^2\\) over linear margin inequalities (convex QP); composing weights through nonlinear activations in a neural network destroys convexity.",
   "feedback": [
    "Check the objective of regression (\\(w^2\\) is quadratic, not linear) and the convexity of SVM (\\(\\tfrac{1}{2}\\|w\\|_2^2\\) with linear constraints is a convex QP).",
    "",
    "Weighted sums appear inside the models, but optimization classifies a problem by how the objective and constraints depend on the decision parameters."
   ]
  }
 },
 {
  "id": "l01-local-defs",
  "title": "Precise definitions: global, local, and strict local minimizers",
  "body": "<p>Let \\(f: \\mathbb{R}^d \\to \\mathbb{R}\\) and \\(S \\subseteq \\mathbb{R}^d\\). For any \\(\\varepsilon &gt; 0\\), the <strong>open \\(\\varepsilon\\)-neighborhood</strong> of \\(w^\\star\\) is \\(\\mathcal{N}_\\varepsilon(w^\\star) = \\{w \\in \\mathbb{R}^d : \\|w - w^\\star\\|_2 &lt; \\varepsilon\\}\\).</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card tone-teal\">\n    <h3>Global Minimizer</h3>\n    <p>\\(w^\\star \\in S\\) is a <strong>global minimizer</strong> if</p>\n    \\[f(w^\\star) \\le f(w) \\quad \\forall\\, w \\in S.\\]\n    <p>Beats or ties <em>every</em> feasible point. (Strict if \\(f(w^\\star) &lt; f(w)\\) for all \\(w \\in S \\setminus \\{w^\\star\\}\\).) </p>\n  </div>\n  <div class=\"ise-card\">\n    <h3>Local Minimizer</h3>\n    <p>\\(w^\\star \\in S\\) is a <strong>local minimizer</strong> if \\(\\exists\\, \\varepsilon &gt; 0\\) such that</p>\n    \\[f(w^\\star) \\le f(w) \\quad \\forall\\, w \\in S \\cap \\mathcal{N}_\\varepsilon(w^\\star).\\]\n    <p>Beats or ties all nearby feasible points within some positive radius.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Strict Local Minimizer</h3>\n    <p>\\(w^\\star \\in S\\) is a <strong>strict local minimizer</strong> if \\(\\exists\\, \\varepsilon &gt; 0\\) such that</p>\n    \\[f(w^\\star) &lt; f(w) \\quad \\forall\\, w \\in S \\cap \\mathcal{N}_\\varepsilon(w^\\star),\\; w \\ne w^\\star.\\]\n    <p>Strictly better than every distinct nearby feasible point.</p>\n  </div>\n</div>\n<blockquote><p><strong>Key implications &amp; caution:</strong> Every global minimizer is automatically local, but a local minimizer need not be global. Also distinguish <strong>infimum</strong> from <strong>minimum</strong>: \\(\\inf_{w\\in\\mathbb{R}} \\log(1 + e^{-w}) = 0\\) even though no finite \\(w\\) achieves \\(0\\) (Lecture 2!).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "General Theory · Optimality Definitions",
  "compact": true
 },
 {
  "id": "l01-nonconvex-viz",
  "title": "Testing local vs. global optimality on a smooth nonconvex loss",
  "body": "<p>Explore the smooth double-well objective \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(S = \\mathbb{R}\\). Adjust the candidate <strong>\\(w_0\\)</strong> and radius <strong>\\(\\varepsilon\\)</strong> to test whether \\(f(w_0) \\le f(w)\\) holds across \\(\\mathcal{N}_\\varepsilon(w_0)\\) versus all of \\(\\mathbb{R}\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "General Theory · Interactive Neighborhood Test",
  "figure": "local-global"
 },
 {
  "id": "l01-nonconvex-proof",
  "title": "Proving w = −1 is strictly locally optimal but not global",
  "body": "<p>Consider \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(S = \\mathbb{R}\\). Its derivative factors cleanly as \\(f'(w) = w^3 - w^2 - 2w = w(w + 1)(w - 2)\\), giving stationary points \\(w \\in \\{-1, 0, 2\\}\\).</p>\n<p><strong>1. Check \\(w^\\star = -1\\) inside \\(\\mathcal{N}_1(-1) = (-2, 0)\\).</strong> Since \\(f(-1) = \\tfrac{31}{12}\\), exact factorization gives:</p>\n<p>\\[12\\bigl(f(w) - f(-1)\\bigr) = 3w^4 - 4w^3 - 12w^2 + 5 = (w + 1)^2\\,(3w^2 - 10w + 5).\\]</p>\n<blockquote><p>Why is the right-hand side strictly positive for every \\(w \\in (-2, 0) \\setminus \\{-1\\}\\) without even using the quadratic formula?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>For any \\(w \\in (-2, 0) \\setminus \\{-1\\}\\), we have \\((w+1)^2 &gt; 0\\) and \\(-10w &gt; 0\\), so \\(3w^2 - 10w + 5 &gt; 5 &gt; 0\\) immediately! Thus \\(f(w) &gt; f(-1) = \\tfrac{31}{12}\\) on \\((-2, 0) \\setminus \\{-1\\}\\), proving <strong>\\(w = -1\\) is a strict local minimizer</strong>.</p>\n<p><strong>2. Check global optimality:</strong> At \\(w = 2\\), \\(f(2) = \\tfrac{1}{3} &lt; \\tfrac{31}{12} = f(-1)\\), and for <em>all</em> \\(w \\in \\mathbb{R}\\), \\[12\\bigl(f(w) - f(2)\\bigr) = (w - 2)^2(3w^2 + 8w + 8) = (w - 2)^2\\!\\left[3\\bigl(w + \\tfrac{4}{3}\\bigr)^2 + \\tfrac{8}{3}\\right] \\ge 0,\\] with equality iff \\(w = 2\\). Thus <strong>\\(w = 2\\) is the unique global minimizer</strong>. <em>(Note: if constraints restrict \\(S = [-2, 0]\\), then \\(w = -1\\) becomes global on \\(S\\)!)</em></p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "General Theory · Worked Proof",
  "compact": true
 },
 {
  "id": "l01-quiz-3",
  "title": "Testing what the definition of local minimizer requires",
  "body": "<p>For \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(S = \\mathbb{R}\\), suppose a student tests \\(\\varepsilon = 3.2\\) around \\(w_0 = -1\\) and finds \\(f(2) &lt; f(-1)\\) inside \\(\\mathcal{N}_{3.2}(-1)\\). What does that prove?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check 3 of 3 · Local vs. Global Optimality",
  "quiz": {
   "choices": [
    "It proves \\(w_0 = -1\\) is neither a local nor a global minimizer.",
    "It disproves global optimality of \\(w_0 = -1\\), but \\(w_0 = -1\\) is still a strict local minimizer because the definition only requires <em>some</em> radius \\(\\varepsilon &gt; 0\\) (such as \\(\\varepsilon = 1\\)).",
    "It proves \\(w_0 = -1\\) is a local maximizer."
   ],
   "correct": 1,
   "rationale": "The local-minimizer definition has an existential quantifier (\\(\\exists\\, \\varepsilon &gt; 0\\)): exhibiting one radius like \\(\\varepsilon = 1\\) suffices. Finding \\(f(2) &lt; f(-1)\\) at distance \\(3 &lt; 3.2\\) only disproves global optimality.",
   "feedback": [
    "A large radius \\(\\varepsilon = 3.2\\) failing does not violate \\(\\exists\\, \\varepsilon &gt; 0\\); you must check whether a <em>smaller</em> positive radius works.",
    "",
    "At \\(w_0 = -1\\), nearby points in \\((-2, 0)\\) have strictly <em>larger</em> values than \\(f(-1)\\), so it is a local minimum, not a maximum."
   ]
  }
 },
 {
  "id": "l01-summary",
  "title": "Key takeaways, textbook readings, and preview of Lecture 2",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Lecture 1 Takeaways</h3>\n    <ul>\n      <li><strong>Standard NLP:</strong> \\(\\min_{w\\in S} f(w)\\) separates fixed data \\((a_i, y_i)\\) from decision \\(w\\), optimal value \\(f^\\star\\), and solution set \\(\\operatorname*{argmin} f\\).</li>\n      <li><strong>ML/AI spectrum:</strong> Regression (convex quadratic), Hard-Margin SVM (convex QP with LP constraints), and neural networks / LLMs (large-scale nonconvex ERM).</li>\n      <li><strong>Optimality:</strong> Nonconvexity creates strict local minima (\\(w=-1\\)) that fail globally (\\(w=2\\)).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><strong>Bertsekas</strong> (3rd ed.), Ch. 1 (Introduction &amp; Unconstrained/Constrained Models)</li>\n      <li><strong>Nocedal &amp; Wright</strong> (2nd ed.), Ch. 1 &amp; §2.1</li>\n      <li><strong>Boyd &amp; Vandenberghe</strong>, Ch. 1 (Mathematical Optimization)</li>\n      <li><strong>Bazaraa, Sherali &amp; Shetty</strong> (3rd ed.), Ch. 1</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Self-study check (previewing Lecture 2 — Attainment):</strong> Compare \\(\\min_{w \\in [0, 2]} (w-2)^2 + 1\\) with \\(\\min_{w \\in [0, 2)} (w-2)^2 + 1\\), and consider logistic loss \\(\\min_{w \\in \\mathbb{R}} \\log(1 + e^{-w})\\). When does a bounded-below objective fail to attain its infimum?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p><strong>Worked answer:</strong> On \\([0, 2]\\), the minimum \\(1\\) is attained at \\(w^\\star = 2\\). On the half-open set \\([0, 2)\\), the infimum is still \\(1\\) (via \\(w_k = 2 - 1/k \\to 2\\)), but <strong>no feasible point attains it</strong>. Similarly, \\(\\inf_{w\\in\\mathbb{R}} \\log(1+e^{-w}) = 0\\), yet \\(\\log(1+e^{-w}) &gt; 0\\) for every finite \\(w\\). <strong>Next meeting (Lecture 2):</strong> Convex sets, compactness, and the Weierstrass theorem—exact conditions guaranteeing a minimizer exists!</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 1 · Wrap-Up & Self-Study",
  "compact": true
 }
];
