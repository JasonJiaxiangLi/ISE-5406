const course={"title": "Nonlinear Optimization Models & Minimizers", "number": "01", "filename": "lecture-01.ipynb"};
const lecture=[
 {
  "id": "l01-title",
  "title": "Lecture 1 — Introduction to Nonlinear Optimization",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 1 — Introduction to<br>Nonlinear Optimization</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Models, Machine Learning Formulations, and Local vs. Global Optimality</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Readings:</strong> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> Ch. 1 &nbsp;·&nbsp; <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §1.1, §1.3 &nbsp;·&nbsp; <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> Ch. 1, §2.1 &nbsp;·&nbsp; <a href=\"https://arxiv.org/pdf/1606.04838\" target=\"_blank\" rel=\"noopener\">Bottou–Curtis–Nocedal</a> §2.1–2.2</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l01-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Setup</span>\n    <h3>LP \\(\\to\\) NLP &amp; Standard Form</h3>\n    <p>General problem \\(\\min_{w\\in S} f(w)\\), constraints, and course notation.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Example 1.1</span>\n    <h3>Linear &amp; Ridge Regression</h3>\n    <p>Convex quadratic MSE, interactive fit, global proof, and \\(d\\)-feature form.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Examples 1.2 &amp; 1.3</span>\n    <h3>SVM, Neural Nets &amp; LLMs</h3>\n    <p>Constrained QP classification (from ISE 5405) and nonconvex deep learning.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Optimality</span>\n    <h3>Local vs. Global Minimizers</h3>\n    <p>Formal \\(\\varepsilon\\)-neighborhood definitions, interactive test, and algebraic proofs.</p>\n  </div>\n</div>\n<blockquote><p>Goal: formulate nonlinear &amp; ML models precisely, separate optimal values from minimizers, and prove local vs. global optimality.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 1 · Outline"
 },
 {
  "id": "l01-bridge",
  "title": "From Linear to Nonlinear Programming",
  "body": "",
  "bottom": "",
  "layout": "pair",
  "section": "Course Introduction · ISE 5405 to ISE 5406",
  "left": "<p><strong>Linear Programming (ISE 5405)</strong></p>\n<p>\\[\\min_{x \\in \\mathbb{R}^n}\\; c^\\top x \\quad \\text{s.t.}\\quad Ax \\le b\\]</p>\n<ul><li>Affine objective &amp; constraints</li><li>Polyhedral feasible set; optima at vertices</li><li>\\(\\text{Local min} \\implies \\text{Global min}\\)</li><li>LP duality certifies optimality</li></ul>",
  "right": "<p><strong>Nonlinear Programming (ISE 5406)</strong></p>\n<p>\\[\\min_{w \\in S}\\; f(w), \\quad S = \\{w : g_i(w)\\le 0,\\; h_j(w)=0\\}\\]</p>\n<ul><li>Nonlinear objective and/or constraints</li><li>Interior or curved-boundary optima</li><li>\\(\\text{Local min} \\not\\Rightarrow \\text{Global min}\\) (nonconvex)</li><li>Iterative solvers; convexity, CQs &amp; KKT certificates</li></ul>"
 },
 {
  "id": "l01-formulation",
  "title": "Standard Form & Course Notation",
  "body": "<p>\\[\\min_{w \\in S}\\; f(w), \\qquad S = \\bigl\\{w \\in \\mathbb{R}^d : g_i(w) \\le 0 \\ (i=1,\\dots,m),\\; h_j(w) = 0 \\ (j=1,\\dots,p)\\bigr\\}.\\]</p>\n<table><thead><tr><th style=\"text-align:left\">Symbol</th><th style=\"text-align:left\">Meaning</th><th style=\"text-align:left\">Convention</th></tr></thead><tbody><tr><td style=\"text-align:left\">\\(w \\in \\mathbb{R}^d\\)</td><td style=\"text-align:left\">Decision / model parameters</td><td style=\"text-align:left\">In ML models, fixed data pairs are written \\(\\{(x_i, y_i)\\}_{i=1}^n\\)</td></tr><tr><td style=\"text-align:left\">\\(f: \\mathbb{R}^d \\to \\mathbb{R}\\)</td><td style=\"text-align:left\">Objective (or training loss)</td><td style=\"text-align:left\">\\(\\max u(w) \\iff -\\min(-u(w))\\)</td></tr><tr><td style=\"text-align:left\">\\(S \\subseteq \\mathbb{R}^d\\)</td><td style=\"text-align:left\">Feasible set</td><td style=\"text-align:left\">Unconstrained if \\(S = \\mathbb{R}^d\\) (\\(m = p = 0\\)); constrained otherwise</td></tr><tr><td style=\"text-align:left\">\\(f^\\star,\\; \\operatorname*{argmin}_{w\\in S} f(w)\\)</td><td style=\"text-align:left\">Optimal value &amp; solution set</td><td style=\"text-align:left\">\\(f^\\star = \\inf_{w\\in S} f(w) \\in \\mathbb{R}\\) (scalar); \\(\\operatorname*{argmin} \\subseteq S\\) (set)</td></tr></tbody></table>\n<blockquote><p>A problem is a <strong>nonlinear program (NLP)</strong> whenever \\(f\\), any \\(g_i\\), or any \\(h_j\\) is non-affine in \\(w\\).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "General Theory · Standard Form"
 },
 {
  "id": "l01-reg-setup",
  "title": "Fitting a Line via Mean Squared Error",
  "body": "<p>Given \\(n = 4\\) data pairs \\((x_i, y_i)\\), choose weight \\(w \\in \\mathbb{R}\\) for predictor \\(\\hat{y}(x) = wx\\).</p>\n<table><thead><tr><th style=\"text-align:center\">Sample \\(i\\)</th><th style=\"text-align:right\">Feature \\(x_i\\)</th><th style=\"text-align:right\">Target \\(y_i\\)</th><th style=\"text-align:right\">\\(\\hat{y}_i = 2x_i\\)</th><th style=\"text-align:right\">Residual \\(e_i = \\hat{y}_i - y_i\\)</th><th style=\"text-align:right\">\\(e_i^2\\)</th></tr></thead><tbody><tr><td style=\"text-align:center\">1</td><td style=\"text-align:right\">1</td><td style=\"text-align:right\">1</td><td style=\"text-align:right\">2</td><td style=\"text-align:right\">\\(+1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">2</td><td style=\"text-align:right\">2</td><td style=\"text-align:right\">5</td><td style=\"text-align:right\">4</td><td style=\"text-align:right\">\\(-1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">3</td><td style=\"text-align:right\">3</td><td style=\"text-align:right\">7</td><td style=\"text-align:right\">6</td><td style=\"text-align:right\">\\(-1\\)</td><td style=\"text-align:right\">1</td></tr><tr><td style=\"text-align:center\">4</td><td style=\"text-align:right\">4</td><td style=\"text-align:right\">7</td><td style=\"text-align:right\">8</td><td style=\"text-align:right\">\\(+1\\)</td><td style=\"text-align:right\">1</td></tr></tbody></table>\n<p>Signed residuals cancel (\\(\\sum e_i = 0\\)); squaring defines the <strong>mean squared error (MSE)</strong>:</p>\n<p>\\[F(w) = \\frac{1}{4}\\sum_{i=1}^{4}(w x_i - y_i)^2, \\qquad F(2) = \\frac{1 + 1 + 1 + 1}{4} = 1.\\]</p>\n<blockquote><p>Predictor \\(\\hat{y} = wx\\) is linear in \\(w\\), whereas \\(F(w)\\) is <strong>quadratic (nonlinear)</strong> in \\(w\\).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Example 1.1 · Linear Regression"
 },
 {
  "id": "l01-reg-viz",
  "title": "Data Space Meets Parameter Space",
  "body": "<p>Adjust \\(w\\) (or click a preset) to link \\(\\hat{y} = wx\\) with \\(F(w) = \\tfrac{15}{2}(w-2)^2 + 1\\) and observe \\(F'(w) = 0\\) at \\(w^\\star = 2\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Example 1.1 · Interactive Exploration",
  "figure": "regression-dual"
 },
 {
  "id": "l01-reg-proof",
  "title": "Proving w* = 2 Minimizes F(w) Over All ℝ",
  "body": "<p>Expand \\(4F(w)\\) for \\((1,1), (2,5), (3,7), (4,7)\\):</p>\n<p>\\[\\begin{aligned}\n4F(w) &amp;= (w - 1)^2 + (2w - 5)^2 + (3w - 7)^2 + (4w - 7)^2 \\\\\n      &amp;= (1 + 4 + 9 + 16)w^2 - (2 + 20 + 42 + 56)w + (1 + 25 + 49 + 49) \\\\\n      &amp;= 30w^2 - 120w + 124 = 30(w - 2)^2 + 4.\n\\end{aligned}\\]</p>\n<p>Dividing by \\(4\\) gives \\(F(w) = \\tfrac{15}{2}(w - 2)^2 + 1\\).</p>\n<blockquote><p>What does this identity prove about \\(\\min F\\) and \\(\\operatorname*{argmin} F\\)?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>For all \\(w \\in \\mathbb{R}\\), \\((w - 2)^2 \\ge 0\\) with equality iff \\(w = 2\\), so \\(F(w) \\ge 1\\) everywhere:</p>\n<p>\\[\\min_{w \\in \\mathbb{R}} F(w) = 1, \\qquad \\operatorname*{argmin}_{w \\in \\mathbb{R}} F(w) = \\{2\\}.\\]</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.1 · Global Optimality Certificate"
 },
 {
  "id": "l01-reg-general",
  "title": "Scaling to d Features: Least Squares & Ridge",
  "body": "<p>Stack feature rows \\(x_i^\\top \\in \\mathbb{R}^{1\\times d}\\) into \\(X \\in \\mathbb{R}^{n\\times d}\\) and targets into \\(y \\in \\mathbb{R}^n\\):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Least Squares</h3>\n    \\[\\min_{w \\in \\mathbb{R}^d}\\; \\frac{1}{2n}\\|Xw - y\\|_2^2\\]\n    <p>Convex quadratic; normal equations \\(X^\\top X w = X^\\top y\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Ridge Regression (\\(\\lambda &gt; 0\\))</h3>\n    \\[\\min_{w \\in \\mathbb{R}^d}\\; \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <p>Strictly convex; unique solution \\((X^\\top X + n\\lambda I)w^\\star = X^\\top y\\).</p>\n  </div>\n</div>\n<blockquote><p>Direct matrix inversion costs \\(O(d^3)\\)—prohibitive for large \\(d\\) \\(\\implies\\) iterative solvers such as GD, CG, and SGD (Units 2–3).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.1 · General ML Formulation"
 },
 {
  "id": "l01-quiz-1",
  "title": "Quiz 1: Decisions, Optimal Values & Nonlinearity",
  "body": "<p>For \\(F(w) = \\tfrac{15}{2}(w-2)^2 + 1\\) over \\(w \\in \\mathbb{R}\\), which statement is correct?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Example 1.1",
  "quiz": {
   "choices": [
    "Linear program (since \\(\\hat{y} = wx\\) is linear); \\(\\min F = 2\\).",
    "Convex quadratic NLP; \\(w^\\star = 2\\) (\\(\\operatorname*{argmin}\\)) and \\(F(w^\\star) = 1\\) (\\(\\min\\)).",
    "The optimizer adjusts \\((x_i, y_i)\\) until the signed error sum equals \\(0\\)."
   ],
   "correct": 1,
   "rationale": "Squaring residuals produces a quadratic objective in \\(w\\). The unique minimizer is \\(w^\\star = 2\\) and the optimal value is \\(F(2) = 1\\).",
   "feedback": [
    "A linear predictor still creates a quadratic (nonlinear) MSE objective, and \\(2\\) is the minimizer \\(w^\\star\\), not the minimum value.",
    "",
    "The data pairs \\((x_i, y_i)\\) are fixed inputs; only \\(w\\) is optimized, and \\(\\sum e_i = 0\\) does not imply zero MSE."
   ]
  }
 },
 {
  "id": "l01-svm-form",
  "title": "Linear Constraints (ISE 5405) + Quadratic Objective",
  "body": "<p>Given linearly separable data \\(\\{(x_i, y_i)\\}_{i=1}^n\\) (\\(y_i \\in \\{-1, +1\\}\\)), find a maximum-margin separator \\(w^\\top x + b = 0\\).</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Linear Margin Constraints</h3>\n    <p>Normalize \\((w, b)\\) so margin boundaries satisfy \\(w^\\top x + b = \\pm 1\\):</p>\n    \\[y_i(w^\\top x_i + b) \\ge 1, \\qquad i = 1, \\dots, n.\\]\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Quadratic Objective</h3>\n    <p>Distance between \\(w^\\top x + b = \\pm 1\\) is \\(\\dfrac{2}{\\|w\\|_2}\\). Maximizing it gives:</p>\n    \\[\\min_{w \\in \\mathbb{R}^d,\\; b \\in \\mathbb{R}}\\; \\tfrac{1}{2}\\|w\\|_2^2 \\quad \\text{s.t.}\\quad y_i(w^\\top x_i + b) \\ge 1.\\]\n  </div>\n</div>\n<blockquote><p>Polyhedral constraints (ISE 5405) + convex quadratic objective = <strong>convex QP</strong>; closest points (<strong>support vectors</strong>) carry nonzero KKT multipliers (Unit 4).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.2 · Hard-Margin SVM"
 },
 {
  "id": "l01-svm-viz",
  "title": "Maximizing the Margin Shrinks ‖w‖₂",
  "body": "<ul><li>\\(y = +1\\): \\((2,3), (3,2), (3,3), (3.6,3.2)\\)</li><li>\\(y = -1\\): \\((0,1), (1,0), (0,0), (0.3,0.2)\\)</li></ul>\n<p>At \\(\\theta^\\star = 45^\\circ\\), the unique optimum is</p>\n<p>\\[w^\\star = (\\tfrac{1}{2}, \\tfrac{1}{2}), \\quad b^\\star = -\\tfrac{3}{2},\\]</p>\n<p>\\[\\text{margin} = \\frac{2}{\\|w^\\star\\|_2} = 2\\sqrt{2} \\approx 2.83.\\]</p>\n<blockquote><p>Which 4 points satisfy \\(y_i(w^{\\star\\top} x_i + b^\\star) = 1\\)?</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Example 1.2 · Interactive Geometry",
  "figure": "svm-margin"
 },
 {
  "id": "l01-nn-llm",
  "title": "Nonconvex Empirical Risk Minimization at Scale",
  "body": "<p>\\[\\min_{\\theta \\in \\mathbb{R}^d}\\; F(\\theta) = \\frac{1}{n}\\sum_{i=1}^{n} \\ell\\bigl(g_\\theta(x_i),\\, y_i\\bigr).\\]</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>2-Layer Neural Network</h3>\n    \\[g_\\theta(x) = W_2\\,\\sigma(W_1 x + b_1) + b_2\\]\n    <ul>\n      <li>Parameters \\(\\theta = (W_1, b_1, W_2, b_2)\\)</li>\n      <li>Nonlinear \\(\\sigma\\) (ReLU, \\(\\tanh\\)) \\(\\implies\\) <strong>nonconvex</strong> \\(F(\\theta)\\)</li>\n      <li>Multiple local minima &amp; saddle points</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>LLM Pretraining (Next-Token CE)</h3>\n    \\[\\min_{\\theta}\\; \\frac{1}{T}\\sum_{t=1}^{T} -\\log P_\\theta(s_{t+1} \\mid s_{\\le t})\\]\n    <ul>\n      <li>\\(P_\\theta(\\cdot\\mid s_{\\le t})\\): predicted next-token distribution</li>\n      <li>Huge \\(d, T \\implies\\) mini-batch SGD, momentum &amp; AdamW (Unit 3)</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Core course questions: Existence? Local vs. global? Convergence speed? Constraints &amp; KKT certificates?</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.3 · Deep Learning & LLMs"
 },
 {
  "id": "l01-quiz-2",
  "title": "Quiz 2: Classifying ML Optimization Models",
  "body": "<p>Which classification is mathematically accurate for our three models?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Optimization Structure",
  "quiz": {
   "choices": [
    "Linear regression: LP;  Hard-margin SVM: nonconvex NLP;  2-layer NN: convex QP.",
    "Linear regression: convex quadratic NLP;  Hard-margin SVM: convex QP;  2-layer NN: nonconvex NLP.",
    "All three are LPs because each multiplies weights by input features."
   ],
   "correct": 1,
   "rationale": "MSE regression is a convex quadratic NLP; hard-margin SVM minimizes \\(\\tfrac{1}{2}\\|w\\|_2^2\\) over linear inequalities (convex QP); nonlinear activations make neural network loss nonconvex.",
   "feedback": [
    "MSE is quadratic (\\(w^2\\)), not linear; hard-margin SVM has a convex quadratic objective and linear constraints (a convex QP).",
    "",
    "Classification depends on how the objective and constraints depend on the decision parameters, not whether inner products appear inside the model."
   ]
  }
 },
 {
  "id": "l01-local-defs",
  "title": "Global, Local, and Strict Local Minimizers",
  "body": "<p>Open \\(\\varepsilon\\)-neighborhood (\\(\\varepsilon &gt; 0\\)): \\(\\;\\mathcal{N}_\\varepsilon(w^\\star) = \\{w \\in \\mathbb{R}^d : \\|w - w^\\star\\|_2 &lt; \\varepsilon\\}\\). Let \\(w^\\star \\in S\\).</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card tone-teal\">\n    <h3>Global Minimizer</h3>\n    \\[f(w^\\star) \\le f(w) \\quad \\forall\\, w \\in S\\]\n    <p><em>Strict:</em> \\(f(w^\\star) &lt; f(w)\\) for all \\(w \\in S \\setminus \\{w^\\star\\}\\).</p>\n  </div>\n  <div class=\"ise-card\">\n    <h3>Local Minimizer</h3>\n    \\[\\exists\\, \\varepsilon &gt; 0 : f(w^\\star) \\le f(w)\\]\n    <p>\\(\\forall\\, w \\in S \\cap \\mathcal{N}_\\varepsilon(w^\\star)\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Strict Local Minimizer</h3>\n    \\[\\exists\\, \\varepsilon &gt; 0 : f(w^\\star) &lt; f(w)\\]\n    <p>\\(\\forall\\, w \\in S \\cap \\mathcal{N}_\\varepsilon(w^\\star),\\; w \\ne w^\\star\\).</p>\n  </div>\n</div>\n<blockquote><p>\\(\\text{Global} \\implies \\text{Local}\\), but the converse fails in general. Also \\(\\inf \\ne \\min\\): \\(\\inf_{w\\in\\mathbb{R}} \\log(1 + e^{-w}) = 0\\) is never attained at any finite \\(w\\) (Lecture 2).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "General Theory · Optimality Definitions"
 },
 {
  "id": "l01-nonconvex-viz",
  "title": "Testing Local vs. Global Optimality",
  "body": "<p>Explore \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(S = \\mathbb{R}\\) by varying \\(w_0\\) and \\(\\varepsilon\\) to compare \\(\\mathcal{N}_\\varepsilon(w_0)\\) against all of \\(\\mathbb{R}\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "General Theory · Interactive Test",
  "figure": "local-global"
 },
 {
  "id": "l01-proof-local",
  "title": "Proving w = −1 Is a Strict Local Minimizer",
  "body": "<p>Let \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(S = \\mathbb{R}\\). Then \\(f'(w) = w(w+1)(w-2) = 0\\) at \\(w \\in \\{-1, 0, 2\\}\\).</p>\n<p>At \\(w^\\star = -1\\), \\(f(-1) = \\tfrac{31}{12}\\), and exact factorization gives:</p>\n<p>\\[12\\bigl(f(w) - f(-1)\\bigr) = 3w^4 - 4w^3 - 12w^2 + 5 = (w + 1)^2\\,(3w^2 - 10w + 5).\\]</p>\n<blockquote><p>Why is \\(12(f(w) - f(-1)) &gt; 0\\) for every \\(w \\in \\mathcal{N}_1(-1) \\setminus \\{-1\\} = (-2, 0) \\setminus \\{-1\\}\\)?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>For \\(w \\in (-2, 0) \\setminus \\{-1\\}\\): \\((w+1)^2 &gt; 0\\) and \\(-10w &gt; 0 \\implies 3w^2 - 10w + 5 &gt; 5 &gt; 0\\).</p>\n<p>Therefore \\(f(w) &gt; f(-1) = \\tfrac{31}{12}\\) on \\((-2, 0) \\setminus \\{-1\\}\\) \\(\\implies\\) <strong>\\(w = -1\\) is a strict local minimizer</strong> (certified by \\(\\varepsilon = 1\\)).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "General Theory · Worked Proof I"
 },
 {
  "id": "l01-proof-global",
  "title": "Proving w = 2 Is the Unique Global Minimizer",
  "body": "<p>Since \\(f(2) = \\tfrac{1}{3} &lt; \\tfrac{31}{12} = f(-1)\\), the point \\(w = -1\\) is not globally optimal on \\(\\mathbb{R}\\).</p>\n<p>Factoring around \\(w = 2\\) gives:</p>\n<p>\\[12\\bigl(f(w) - f(2)\\bigr) = 3w^4 - 4w^3 - 12w^2 + 32 = (w - 2)^2\\,(3w^2 + 8w + 8).\\]</p>\n<blockquote><p>Why is \\(3w^2 + 8w + 8 &gt; 0\\) for every \\(w \\in \\mathbb{R}\\)?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Completing the square: \\(3w^2 + 8w + 8 = 3\\bigl(w + \\tfrac{4}{3}\\bigr)^2 + \\tfrac{8}{3} &gt; 0\\;\\forall w\\in\\mathbb{R}\\).</p>\n<p>Hence \\(f(w) \\ge f(2) = \\tfrac{1}{3}\\) for all \\(w\\in\\mathbb{R}\\), with equality iff \\(w = 2\\) \\(\\implies\\) <strong>\\(w = 2\\) is the unique global minimizer</strong>. <em>(Constrained domain remark: on \\(S = [-2, 0]\\), \\(w = -1\\) becomes the unique global minimizer.)</em></p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "General Theory · Worked Proof II"
 },
 {
  "id": "l01-quiz-3",
  "title": "Quiz 3: Existential Radius in Local Optimality",
  "body": "<p>For \\(f(w) = \\tfrac{1}{4}w^4 - \\tfrac{1}{3}w^3 - w^2 + 3\\) on \\(\\mathbb{R}\\), testing \\(\\varepsilon = 3.2\\) around \\(w_0 = -1\\) reveals \\(f(2) &lt; f(-1)\\) inside \\(\\mathcal{N}_{3.2}(-1)\\). What does this prove?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Local vs. Global Definition",
  "quiz": {
   "choices": [
    "\\(w_0 = -1\\) is neither a local nor a global minimizer.",
    "\\(w_0 = -1\\) is not globally optimal, but remains a strict local minimizer (since \\(\\exists\\,\\varepsilon &gt; 0\\), e.g. \\(\\varepsilon = 1\\), works).",
    "\\(w_0 = -1\\) is a local maximizer."
   ],
   "correct": 1,
   "rationale": "Local optimality only requires <em>some</em> \\(\\varepsilon &gt; 0\\) (\\(\\varepsilon = 1\\) certifies \\(w_0 = -1\\)). Finding \\(f(2) &lt; f(-1)\\) at distance \\(3 &lt; 3.2\\) only disproves global optimality.",
   "feedback": [
    "One large radius (\\(\\varepsilon = 3.2\\)) failing does not violate \\(\\exists\\,\\varepsilon &gt; 0\\); check smaller positive radii.",
    "",
    "On \\((-2, 0)\\), all distinct neighbors have strictly <em>higher</em> objective values than \\(f(-1)\\)."
   ]
  }
 },
 {
  "id": "l01-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 2",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>Standard NLP \\(\\min_{w\\in S} f(w)\\): distinguish data \\((x_i,y_i)\\) from decision \\(w\\), and \\(\\min\\) from \\(\\operatorname*{argmin}\\).</li>\n      <li>ML models: Regression (convex quadratic), Hard-Margin SVM (convex QP), NN &amp; LLMs (nonconvex ERM).</li>\n      <li>Nonconvexity separates strict local minima (\\(w=-1\\)) from global minima (\\(w=2\\)).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, Ch. 1 (§1.1–1.4)</li>\n      <li><a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, §1.1 &amp; §1.3 (ML convex formulations)</li>\n      <li><a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a>, Ch. 1 &amp; §2.1 (local vs. global)</li>\n      <li><a href=\"https://arxiv.org/pdf/1606.04838\" target=\"_blank\" rel=\"noopener\">Bottou, Curtis &amp; Nocedal</a>, §2.1–2.2 (ML case studies)</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check (previewing Lecture 2 — Attainment): compare \\(\\min_{w\\in[0,2]}(w-2)^2+1\\), \\(\\min_{w\\in[0,2)}(w-2)^2+1\\), and \\(\\min_{w\\in\\mathbb{R}}\\log(1+e^{-w})\\). Which ones attain their infimum?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Only \\([0, 2]\\) attains its minimum (\\(1\\) at \\(w^\\star = 2\\)). On \\([0, 2)\\), the infimum \\(1\\) is unattained (\\(w_k = 2 - 1/k \\to 2 \\notin [0, 2)\\)). For \\(\\log(1+e^{-w})\\), \\(\\inf = 0\\) is unattained for all finite \\(w\\). Next meeting (Lecture 2): convex sets, compactness &amp; the Weierstrass theorem.</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 1 · Summary & Next Meeting"
 }
];
