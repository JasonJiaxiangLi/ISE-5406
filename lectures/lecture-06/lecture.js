const course={"title": "Subgradients & Convex Optimality", "number": "06", "filename": "lecture-06.ipynb"};
const lecture=[
 {
  "id": "l06-title",
  "title": "Lecture 6 — Subgradients & Convex Optimality",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 6 — Subgradients &amp;<br>Convex Optimality</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Supporting Hyperplanes to Epigraphs, Hinge &amp; ℓ₁ Subdifferentials, Soft-Thresholding &amp; Constrained Convex Optimality</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Readings:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §3.5, §2.6 &nbsp;·&nbsp; <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §1.2 &nbsp;·&nbsp; <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §4.2.3</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l06-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Motivation</span>\n    <h3>Nonsmooth ML Losses</h3>\n    <p>Why \\(\\ell_1\\) (LASSO) and SVM hinge loss land directly on nondifferentiable kinks.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Subgradients</span>\n    <h3>\\(\\partial f(w)\\) &amp; Calculus</h3>\n    <p>Global linear underestimators, supporting epigraphs, \\(|w|\\), \\(\\|w\\|_1\\), and hinge loss.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Nonsmooth Min</span>\n    <h3>\\(0 \\in \\partial f(w^\\star)\\) &amp; LASSO</h3>\n    <p>Deriving exact soft-thresholding and sparsity thresholds from Fermat’s rule.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Constrained</span>\n    <h3>Convex-Set Optimality</h3>\n    <p>\\(\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\), boundary optima, and normal-cone geometry.</p>\n  </div>\n</div>\n<blockquote><p>Goal: compute subdifferentials of hinge and \\(\\ell_1\\) losses, certify nonsmooth optima via \\(0 \\in \\partial f(w^\\star)\\), and verify boundary optima on convex sets.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 6 · Outline"
 },
 {
  "id": "l06-nonsmooth-ml",
  "title": "Why Nondifferentiable Convex Losses Matter in ML",
  "body": "<p>Many flagship ML models are <strong>convex</strong> yet <strong>nondifferentiable</strong> precisely at the solution we want:</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>LASSO (\\(\\ell_1\\)-Regularized Regression)</h3>\n    \\[\\min_{w \\in \\mathbb{R}^d}\\; \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\lambda\\|w\\|_1\\]\n    <ul>\n      <li>\\(\\|w\\|_1 = \\sum_{j=1}^d |w_j|\\) has kinks whenever \\(w_j = 0\\).</li>\n      <li>Sparsity happens <em>because</em> optimal weights land at the kink \\(w_j^\\star = 0\\)!</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Soft-Margin SVM (Hinge Loss)</h3>\n    \\[\\min_{w, b}\\; \\frac{1}{n}\\sum_{i=1}^n \\max\\!\\bigl(0,\\; 1 - y_i(w^\\top x_i + b)\\bigr) + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <ul>\n      <li>Hinge loss \\(\\max(0, 1 - m)\\) has a kink at margin \\(m = 1\\).</li>\n      <li>Support vectors sit directly on the kink \\(y_i(w^\\top x_i + b) = 1\\)!</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>We cannot set \\(\\nabla f(w^\\star) = 0\\) where \\(\\nabla f(w^\\star)\\) does not exist—so we generalize the first-order underestimator!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Motivation · Kinks at the Optimum"
 },
 {
  "id": "l06-subgrad-def",
  "title": "Subgradients and the Subdifferential ∂f(w)",
  "body": "<p>Let \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) be convex. A vector \\(g \\in \\mathbb{R}^d\\) is a <strong>subgradient</strong> of \\(f\\) at \\(w_0\\) if the affine function \\(f(w_0) + g^\\top(w - w_0)\\) globally underestimates \\(f\\): \\[f(w) \\ge f(w_0) + g^\\top(w - w_0) \\qquad \\forall\\, w \\in \\mathbb{R}^d.\\]</p>\n<ul><li>The set of all subgradients at \\(w_0\\) is the <strong>subdifferential</strong> \\(\\partial f(w_0) \\subseteq \\mathbb{R}^d\\).</li><li><strong>Geometric meaning (Lecture 3 + 4):</strong> Rewriting \\(g^\\top(w - w_0) - (t - f(w_0)) \\le 0\\) for all \\((w, t) \\in \\operatorname{epi}(f)\\) shows that \\((g, -1) \\in \\mathbb{R}^{d+1}\\) is the normal of a <strong>non-vertical supporting hyperplane</strong> to \\(\\operatorname{epi}(f)\\) at \\((w_0, f(w_0))\\)!</li></ul>\n<blockquote><p>Every smooth convex function has a unique tangent hyperplane; at a kink, an entire <strong>fan of supporting hyperplanes</strong> touches \\((w_0, f(w_0))\\) from below.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Subgradients · Definition & Geometry"
 },
 {
  "id": "l06-subgrad-props",
  "title": "Fundamental Properties of the Subdifferential",
  "body": "<p>Let \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) be convex (finite everywhere on \\(\\mathbb{R}^d\\)). For every \\(w_0 \\in \\mathbb{R}^d\\):</p>\n<ol><li><strong>Nonemptiness (Existence):</strong> \\(\\partial f(w_0) \\ne \\emptyset\\) at every point (proved in Appendix A by applying Lecture 3&#x27;s Supporting Hyperplane Theorem to \\(\\operatorname{epi}(f)\\)!).</li><li><strong>Closed &amp; convex:</strong> \\(\\partial f(w_0) = \\bigcap_{w \\in \\mathbb{R}^d} \\{g : g^\\top(w - w_0) \\le f(w) - f(w_0)\\}\\) is an intersection of closed halfspaces \\(\\implies\\) <strong>closed and convex</strong> (in fact compact!).</li><li><strong>Smooth specialization:</strong> If \\(f\\) is differentiable at \\(w_0\\), then \\(\\partial f(w_0) = \\{\\nabla f(w_0)\\}\\) is a <strong>singleton</strong>.</li><li><strong>Sum &amp; scaling rules:</strong> For convex \\(f_1, f_2\\) on \\(\\mathbb{R}^d\\) and \\(\\alpha \\ge 0\\), \\[\\partial(\\alpha f_1)(w_0) = \\alpha\\,\\partial f_1(w_0), \\qquad \\partial(f_1 + f_2)(w_0) = \\partial f_1(w_0) + \\partial f_2(w_0).\\]</li></ol>\n<blockquote><p>Because \\(\\partial(f_1 + f_2)\\) adds subdifferentials, smooth + nonsmooth composite objectives like \\(\\frac{1}{2n}\\|Xw-y\\|_2^2 + \\lambda\\|w\\|_1\\) differentiate cleanly piece by piece!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Subgradients · Core Properties"
 },
 {
  "id": "l06-subgrad-viz",
  "title": "Supporting Lines and the Subdifferential Fan at Kinks",
  "body": "<p>Choose \\(|w|\\), Hinge Loss \\(\\max(0, 1 - w)\\), or 1D LASSO, then drag anchor \\(w_0\\) and slope \\(g\\): test whether \\(f(w_0) + g(w - w_0) \\le f(w)\\) holds globally!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Subgradients · Interactive Geometry",
  "figure": "subgradient-fan"
 },
 {
  "id": "l06-subgrad-table",
  "title": "Computing Key ML Subdifferentials",
  "body": "<p>Three workhorse subdifferentials appear throughout the rest of ISE 5406:</p>\n<table><thead><tr><th style=\"text-align:left\">Function</th><th style=\"text-align:left\">Subdifferential formula</th><th style=\"text-align:left\">Behavior at kink</th></tr></thead><tbody><tr><td style=\"text-align:left\">Absolute value \\(\\|w\\|\\) (\\(w\\in\\mathbb{R}\\))</td><td style=\"text-align:left\">\\(\\{-1\\}\\) (\\(w&lt;0\\)), \\([-1,1]\\) (\\(w=0\\)), \\(\\{+1\\}\\) (\\(w&gt;0\\))</td><td style=\"text-align:left\">Closed interval \\([-1, 1]\\)</td></tr><tr><td style=\"text-align:left\">\\(\\ell_1\\) norm \\(\\|w\\|_1 = \\sum_j |w_j|\\)</td><td style=\"text-align:left\">Coordinatewise: \\(g_j = \\operatorname{sign}(w_j)\\) if \\(w_j \\ne 0\\), else \\(g_j \\in [-1, 1]\\)</td><td style=\"text-align:left\">Hypercube face \\([-1,1]^{|\\{j:w_j=0\\}|}\\)</td></tr><tr><td style=\"text-align:left\">Pointwise max \\(\\max_{1\\le k\\le m} f_k(w)\\)</td><td style=\"text-align:left\">\\(\\operatorname{conv}\\bigl\\{\\nabla f_k(w) : f_k(w) = f(w)\\bigr\\}\\) (for \\(C^1\\) convex \\(f_k\\))</td><td style=\"text-align:left\">Convex hull of active gradients</td></tr><tr><td style=\"text-align:left\">Hinge \\(\\max(0, 1 - y_i w^\\top x_i)\\)</td><td style=\"text-align:left\">\\(\\{-y_i x_i\\}\\) (\\(m_i &lt; 1\\)), \\([0,1]\\cdot(-y_i x_i)\\) (\\(m_i = 1\\)), \\(\\{0\\}\\) (\\(m_i &gt; 1\\))</td><td style=\"text-align:left\">Line segment from \\(0\\) to \\(-y_i x_i\\)</td></tr></tbody></table>\n<blockquote><p><strong>Chain rule (affine map):</strong> If \\(h(w) = \\phi(a^\\top w + b)\\) with convex \\(\\phi : \\mathbb{R} \\to \\mathbb{R}\\), then \\(\\partial h(w) = \\{s\\,a : s \\in \\partial\\phi(a^\\top w + b)\\}\\).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Subgradients · Essential Formulas"
 },
 {
  "id": "l06-quiz-1",
  "title": "Quiz 1: Subdifferential of the SVM Hinge Loss",
  "body": "<p>For the 1D hinge loss \\(h(u) = \\max(0, 1 - u)\\), what is the subdifferential \\(\\partial h(u)\\) at \\(u = 0\\), \\(u = 1\\), and \\(u = 2\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Subdifferential Calculation",
  "quiz": {
   "choices": [
    "\\(\\partial h(0) = \\{-1\\}\\), \\(\\partial h(1) = \\emptyset\\) (not differentiable), \\(\\partial h(2) = \\{0\\}\\).",
    "\\(\\partial h(0) = \\{-1\\}\\), \\(\\partial h(1) = [-1, 0]\\), \\(\\partial h(2) = \\{0\\}\\).",
    "\\(\\partial h(0) = \\{-1\\}\\), \\(\\partial h(1) = [-1, 1]\\), \\(\\partial h(2) = \\{1\\}\\)."
   ],
   "correct": 1,
   "rationale": "Left of \\(u=1\\) the slope is \\(-1\\); right of \\(u=1\\) the slope is \\(0\\); at the kink \\(u=1\\), both active branches \\(1-u\\) and \\(0\\) meet, giving \\(\\operatorname{conv}\\{-1, 0\\} = [-1, 0]\\).",
   "feedback": [
    "Even though \\(h\\) is not differentiable at \\(u=1\\), a finite convex function ALWAYS has a nonempty subdifferential—here \\([-1, 0]\\).",
    "",
    "For \\(u &gt; 1\\), \\(h(u) = 0\\) is flat (slope \\(0\\), not \\(1\\)), so the interval at \\(u=1\\) is \\([-1, 0]\\), not \\([-1, 1]\\)."
   ]
  }
 },
 {
  "id": "l06-fermat",
  "title": "Unconstrained Nonsmooth Optimality: 0 ∈ ∂f(w*)",
  "body": "<p><strong>Theorem (Subgradient Optimality).</strong> Let \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) be convex. Then \\[w^\\star \\in \\operatorname*{argmin}_{w \\in \\mathbb{R}^d} f(w) \\quad \\Longleftrightarrow \\quad 0 \\in \\partial f(w^\\star).\\]</p>\n<p><strong>Proof (1 line!):</strong> By the definition of subgradient with \\(g = 0\\), \\[0 \\in \\partial f(w^\\star) \\;\\Longleftrightarrow\\; f(w) \\ge f(w^\\star) + 0^\\top(w - w^\\star) = f(w^\\star) \\quad \\forall\\, w \\in \\mathbb{R}^d. \\qquad \\square\\]</p>\n<ul><li>When \\(f\\) is differentiable, \\(\\partial f(w^\\star) = \\{\\nabla f(w^\\star)\\}\\), recovering \\(\\nabla f(w^\\star) = 0\\)!</li><li>When \\(f\\) has a kink at \\(w^\\star\\), a <strong>horizontal</strong> supporting hyperplane (\\(g = 0\\)) simply needs to sit inside the fan \\(\\partial f(w^\\star)\\)!</li></ul>\n<blockquote><p><strong>Caution:</strong> Unlike gradients, \\(-g\\) for an arbitrary \\(g \\in \\partial f(w)\\) is NOT guaranteed to be a descent direction (we will handle nonsmooth \\(\\ell_1\\) cleanly with Proximal Gradient in Lecture 12!).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Nonsmooth Optimality · Fermat's Subgradient Rule"
 },
 {
  "id": "l06-lasso-1d",
  "title": "Solving 1D LASSO via 0 ∈ ∂f(w*)",
  "body": "<p>Consider the scalar LASSO / proximal-\\(\\ell_1\\) problem with observation \\(z \\in \\mathbb{R}\\) and penalty \\(\\lambda &gt; 0\\): \\[\\min_{w \\in \\mathbb{R}}\\; f(w) = \\tfrac{1}{2}(w - z)^2 + \\lambda |w|.\\]</p>\n<p>By the sum rule, \\(0 \\in \\partial f(w^\\star) = (w^\\star - z) + \\lambda\\,\\partial|w^\\star|\\):</p>\n<ul><li>If \\(w^\\star &gt; 0\\): \\(w^\\star - z + \\lambda = 0 \\implies w^\\star = z - \\lambda\\) (valid iff \\(z &gt; \\lambda\\)).</li><li>If \\(w^\\star &lt; 0\\): \\(w^\\star - z - \\lambda = 0 \\implies w^\\star = z + \\lambda\\) (valid iff \\(z &lt; -\\lambda\\)).</li></ul>\n<blockquote><p>Complete the third case (\\(w^\\star = 0\\)): for which values of \\(z\\) does \\(0 \\in \\partial f(0)\\) hold?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>At \\(w^\\star = 0\\), \\(\\partial|0| = [-1, 1]\\), so \\(0 \\in -z + [-\\lambda, \\lambda] \\iff z \\in [-\\lambda, \\lambda] \\iff |z| \\le \\lambda\\). Combining all three mutually exclusive cases gives the <strong>soft-thresholding operator</strong>: \\[w^\\star = S_\\lambda(z) := \\operatorname{sign}(z)\\,\\max(|z| - \\lambda,\\; 0) = \\begin{cases} z - \\lambda, &amp; z &gt; \\lambda, \\\\ 0, &amp; |z| \\le \\lambda, \\\\ z + \\lambda, &amp; z &lt; -\\lambda. \\end{cases}\\] Every signal with \\(|z| \\le \\lambda\\) is snapped <strong>exactly to zero</strong> (sparse feature selection!). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Application · Exact Soft-Thresholding"
 },
 {
  "id": "l06-lasso-viz",
  "title": "1D LASSO Objective and Soft-Thresholding Map",
  "body": "<p>Drag signal \\(z\\) and penalty \\(\\lambda\\): observe how any \\(|z| \\le \\lambda\\) traps \\(0 \\in \\partial f(0)\\) inside the kink so \\(w^\\star = 0\\) exactly!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "ML Application · Interactive Sparsity",
  "figure": "soft-threshold"
 },
 {
  "id": "l06-quiz-2",
  "title": "Quiz 2: Exact Sparsity Threshold from 0 ∈ ∂f(0)",
  "body": "<p>For \\(f(w) = \\tfrac{1}{2}(w - 3)^2 + \\lambda|w|\\) over \\(w \\in \\mathbb{R}\\), what is the <strong>smallest</strong> value of \\(\\lambda \\ge 0\\) that produces the sparse solution \\(w^\\star = 0\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · LASSO Sparsity",
  "quiz": {
   "choices": [
    "\\(\\lambda = 1.5\\).",
    "\\(\\lambda = 3\\), because \\(0 \\in \\partial f(0) = -3 + [-\\lambda, \\lambda] \\iff \\lambda \\ge 3\\).",
    "No finite \\(\\lambda\\) makes \\(w^\\star = 0\\); \\(w^\\star\\) only approaches \\(0\\) as \\(\\lambda \\to \\infty\\)."
   ],
   "correct": 1,
   "rationale": "Optimality at \\(w^\\star = 0\\) requires \\(0 \\in (0 - 3) + [-\\lambda, \\lambda]\\), i.e., \\(3 \\in [-\\lambda, \\lambda]\\), which holds iff \\(\\lambda \\ge 3\\).",
   "feedback": [
    "At \\(\\lambda = 1.5\\), soft-thresholding gives \\(w^\\star = 3 - 1.5 = 1.5 \\ne 0\\).",
    "",
    "That is true for smooth Ridge (\\(\\frac{\\lambda}{2}w^2\\) gives \\(w^\\star = \\frac{3}{1+\\lambda} &gt; 0\\)), whereas \\(\\ell_1\\) produces <em>exact</em> zeros for finite \\(\\lambda \\ge |z|\\)!"
   ]
  }
 },
 {
  "id": "l06-constrained-opt",
  "title": "First-Order Optimality on a Convex Set S",
  "body": "<p>Now consider minimizing a <strong>\\(C^1\\) convex</strong> function \\(f\\) over a <strong>convex constraint set</strong> \\(S \\subseteq \\mathbb{R}^d\\): \\(\\min_{w\\in S} f(w)\\).</p>\n<p><strong>Theorem (Variational Inequality for Convex Sets).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be convex and \\(f \\in C^1\\) be convex on an open set containing \\(S\\). Then \\(w^\\star \\in S\\) is a <strong>global minimizer</strong> of \\(f\\) on \\(S\\) if and only if \\[\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0 \\qquad \\forall\\, w \\in S.\\]</p>\n<ul><li><strong>Geometric reading:</strong> Every feasible move \\(d = w - w^\\star\\) makes a nonnegative inner product with \\(\\nabla f(w^\\star)\\)—equivalently, <strong>no feasible descent direction</strong> (\\(\\nabla f(w^\\star)^\\top d &lt; 0\\)) exists!</li><li><strong>Interior special case:</strong> If \\(w^\\star \\in \\operatorname{int}(S)\\), both \\(\\pm d\\) are feasible for small steps \\(\\implies \\nabla f(w^\\star) = 0\\).</li><li><strong>Boundary case:</strong> At \\(w^\\star \\in \\partial S\\), we can have <strong>\\(\\nabla f(w^\\star) \\ne 0\\)</strong> while \\(-\\nabla f(w^\\star)\\) points straight out of \\(S\\)!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Constrained Convex Optimization · First-Order Condition"
 },
 {
  "id": "l06-constrained-proof",
  "title": "Proof & Normal-Cone Interpretation",
  "body": "<p><strong>(\\(\\Longleftarrow\\)) Sufficiency (1 line from Lecture 5!):</strong> If \\(\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\) for all \\(w \\in S\\), then first-order convexity of \\(f\\) directly gives \\[f(w) \\ge f(w^\\star) + \\underbrace{\\nabla f(w^\\star)^\\top(w - w^\\star)}_{\\ge\\, 0} \\ge f(w^\\star) \\qquad \\forall\\, w \\in S.\\]</p>\n<p><strong>(\\(\\implies\\)) Necessity:</strong> Suppose \\(w^\\star \\in S\\) minimizes \\(f\\) over \\(S\\). For any \\(w \\in S\\) and \\(t \\in (0, 1]\\), convexity of \\(S\\) puts \\(w^\\star + t(w - w^\\star) \\in S\\).</p>\n<blockquote><p>Complete the necessity proof and rewrite \\(\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\) using the <strong>normal cone</strong> \\(N_S(w^\\star) = \\{v : v^\\top(w - w^\\star) \\le 0\\;\\forall w \\in S\\}\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Optimality gives \\(f(w^\\star + t(w - w^\\star)) - f(w^\\star) \\ge 0\\) for all \\(t \\in (0, 1]\\). Dividing by \\(t &gt; 0\\) and letting \\(t \\downarrow 0\\) yields \\(\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\). Equivalently, \\((-\\nabla f(w^\\star))^\\top(w - w^\\star) \\le 0\\;\\forall w\\in S\\), i.e., \\[-\\nabla f(w^\\star) \\in N_S(w^\\star).\\] Look back at Lecture 3: for \\(f(w) = \\frac{1}{2}\\|w - z\\|_2^2\\), \\(-\\nabla f(w^\\star) = z - w^\\star \\in N_S(w^\\star)\\) is literally the obtuse-angle projection theorem! \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Constrained Convex Optimization · Worked Proof"
 },
 {
  "id": "l06-boundary-viz",
  "title": "Boundary Optimum with Nonzero Gradient",
  "body": "<p>Minimize \\(f(w) = \\tfrac{1}{2}\\|w - c\\|_2^2\\) on the convex box \\(S = [0, 1.8] \\times [0, 1.1]\\): move target \\(c\\) inside vs. outside \\(S\\) to compare interior (\\(\\nabla f = 0\\)) and boundary (\\(-\\nabla f \\in N_S(w^\\star)\\)) optima!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Constrained Convex Optimization · Interactive Geometry",
  "figure": "boundary-optimum"
 },
 {
  "id": "l06-orthant",
  "title": "Nonnegative Orthant Optimality (Previewing KKT)",
  "body": "<p>Specialize \\(\\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\;\\forall w \\in S\\) to the <strong>nonnegative orthant</strong> \\(S = \\mathbb{R}_+^d = \\{w \\in \\mathbb{R}^d : w_j \\ge 0\\;\\forall j\\}\\):</p>\n<p>For each coordinate \\(j = 1, \\dots, d\\):</p>\n<ul><li>Test \\(w = w^\\star + e_j \\in \\mathbb{R}_+^d\\) \\(\\implies \\dfrac{\\partial f}{\\partial w_j}(w^\\star) \\ge 0\\).</li><li>If \\(w_j^\\star &gt; 0\\), also test \\(w = w^\\star - \\delta e_j \\in \\mathbb{R}_+^d\\) (\\(\\delta \\in (0, w_j^\\star)\\)) \\(\\implies \\dfrac{\\partial f}{\\partial w_j}(w^\\star) \\le 0\\), so \\(\\dfrac{\\partial f}{\\partial w_j}(w^\\star) = 0\\)!</li></ul>\n<p>Combining all coordinates yields the exact <strong>complementarity conditions</strong>: \\[w_j^\\star \\ge 0, \\qquad \\frac{\\partial f}{\\partial w_j}(w^\\star) \\ge 0, \\qquad w_j^\\star\\,\\frac{\\partial f}{\\partial w_j}(w^\\star) = 0 \\qquad (j = 1, \\dots, d).\\]</p>\n<blockquote><p>Remember this pattern! In Unit 4 (Lecture 23), general inequality constraints \\(g_i(w) \\le 0\\) generalize this exact structure into the <strong>KKT complementary slackness</strong> conditions!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Constrained Convex Optimization · Preview of KKT"
 },
 {
  "id": "l06-quiz-3",
  "title": "Quiz 3: Nonzero Gradient at a Boundary Optimum",
  "body": "<p>Consider minimizing \\(f(w) = (w - 3)^2\\) over the convex interval \\(S = [0, 2]\\). At \\(w^\\star = 2\\), we have \\(f'(2) = -2 \\ne 0\\). Is \\(w^\\star = 2\\) a global minimizer on \\(S\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Convex-Set Optimality",
  "quiz": {
   "choices": [
    "No—because \\(f'(2) = -2 \\ne 0\\), it fails first-order optimality.",
    "Yes—for every \\(w \\in [0, 2]\\), \\(w - 2 \\le 0\\), so \\(f'(2)(w - 2) = (-2)(w - 2) \\ge 0\\), certifying global optimality on \\(S\\).",
    "Only a local minimizer—we must check \\(f''(2)\\) to confirm global optimality."
   ],
   "correct": 1,
   "rationale": "On a convex constraint set \\(S\\), optimality requires \\(f'(w^\\star)(w - w^\\star) \\ge 0\\;\\forall w\\in S\\), NOT \\(f'(w^\\star) = 0\\). Here \\(-f'(2) = +2\\) points outward to the right of \\([0, 2]\\).",
   "feedback": [
    "\\(f'(w^\\star) = 0\\) is only necessary at <em>interior</em> points; at a boundary optimum, the negative gradient points outward into the normal cone.",
    "",
    "Because \\(f\\) is convex and \\(S\\) is convex, the first-order variational inequality is already both necessary and <strong>globally</strong> sufficient."
   ]
  }
 },
 {
  "id": "l06-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 7",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>Subgradient \\(g \\in \\partial f(w_0)\\) \\(\\iff f(w) \\ge f(w_0) + g^\\top(w-w_0)\\;\\forall w\\) (non-vertical supporting hyperplane to \\(\\operatorname{epi}(f)\\)).</li>\n      <li>Unconstrained convex optimum \\(\\iff 0 \\in \\partial f(w^\\star)\\), giving soft-thresholding \\(S_\\lambda(z)\\) for 1D LASSO.</li>\n      <li>Smooth convex \\(f\\) on convex \\(S\\): global min \\(\\iff \\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0\\;\\forall w \\in S \\iff -\\nabla f(w^\\star) \\in N_S(w^\\star)\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §3.5 (subdifferentials) &amp; §2.6 (normal cones)</li>\n      <li><a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, §1.2 (subgradients &amp; existence)</li>\n      <li><a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §4.2.3 (optimality on convex sets)</li>\n      <li><em>Next meeting (Lecture 7):</em> Strong convexity, quadratic growth &amp; unconstrained local tests (FONC, SONC, SOSC).</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Find the minimizer of \\(f(w) = 2|w - 1| + |w + 2|\\) on \\(\\mathbb{R}\\) using \\(0 \\in \\partial f(w^\\star)\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>At \\(w^\\star = 1\\), \\(w^\\star + 2 = 3 &gt; 0\\), so \\(\\partial|w+2|_{w=1} = \\{+1\\}\\) while \\(\\partial(2|w-1|)_{w=1} = [-2, 2]\\). Therefore \\(\\partial f(1) = [-2, 2] + 1 = [-1, 3]\\), which contains \\(0\\)! Hence \\(w^\\star = 1\\) is a global minimizer (unique, since \\(f'(w) = +3 &gt; 0\\) for \\(w &gt; 1\\) and \\(f'(w) = -1 &lt; 0\\) on \\((-2, 1)\\)) with \\(\\min f = 3\\).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 6 · Summary & Next Meeting"
 },
 {
  "id": "l06-app-existence",
  "title": "Appendix A: Proving ∂f(w₀) ≠ ∅ via Supporting Hyperplanes",
  "body": "<p><strong>Theorem.</strong> If \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) is convex (finite everywhere), then \\(\\partial f(w_0) \\ne \\emptyset\\) at every \\(w_0 \\in \\mathbb{R}^d\\).</p>\n<p><strong>Proof (from Lecture 3 + Lecture 4):</strong></p>\n<ol><li>Since \\(f\\) is convex, \\(\\operatorname{epi}(f) \\subseteq \\mathbb{R}^{d+1}\\) is convex and \\((w_0, f(w_0)) \\in \\partial\\operatorname{epi}(f)\\).</li><li>By the <strong>Supporting Hyperplane Theorem</strong> (Lecture 3), \\(\\exists\\, (p, \\gamma) \\ne (0, 0)\\) in \\(\\mathbb{R}^d \\times \\mathbb{R}\\) such that \\[p^\\top w + \\gamma t \\le p^\\top w_0 + \\gamma f(w_0) \\qquad \\forall\\, (w, t) \\in \\operatorname{epi}(f).\\]</li><li><strong>Sign of \\(\\gamma\\):</strong> Taking \\(w = w_0\\) and \\(t \\to +\\infty\\) forces \\(\\gamma \\le 0\\). Could \\(\\gamma = 0\\) (vertical hyperplane)? If \\(\\gamma = 0\\), then \\(p^\\top(w - w_0) \\le 0\\) for <em>every</em> \\(w \\in \\mathbb{R}^d\\) (taking \\(t = f(w)\\)), forcing \\(p = 0\\)—contradicting \\((p, \\gamma) \\ne (0, 0)\\)!</li><li>Hence \\(\\gamma &lt; 0\\). Setting \\(g := -p / \\gamma \\in \\mathbb{R}^d\\) and \\(t = f(w)\\) divides out \\(-\\gamma &gt; 0\\) to yield \\(f(w) \\ge f(w_0) + g^\\top(w - w_0)\\;\\forall w \\in \\mathbb{R}^d\\), so \\(g \\in \\partial f(w_0)\\). \\(\\square\\)</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Rigorous Existence Proof"
 },
 {
  "id": "l06-app-nonsmooth-constrained",
  "title": "Appendix B: Nonsmooth Optimality Over a Convex Set S",
  "body": "<p>What if <strong>both</strong> the objective \\(f\\) is nonsmooth convex AND we minimize over a convex constraint set \\(S \\subseteq \\mathbb{R}^d\\)?</p>\n<p><strong>Theorem (Pshenichnyi–Rockafellar).</strong> Let \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) be convex (finite everywhere) and \\(S \\subseteq \\mathbb{R}^d\\) be nonempty and convex. Then \\[w^\\star \\in \\operatorname*{argmin}_{w \\in S} f(w) \\quad \\Longleftrightarrow \\quad \\exists\\, g \\in \\partial f(w^\\star) \\;\\text{ such that }\\; g^\\top(w - w^\\star) \\ge 0 \\;\\;\\forall\\, w \\in S,\\] equivalently <strong>\\(0 \\in \\partial f(w^\\star) + N_S(w^\\star)\\)</strong>.</p>\n<ul><li><strong>Sufficiency (1 line):</strong> If \\(g \\in \\partial f(w^\\star)\\) satisfies \\(g^\\top(w - w^\\star) \\ge 0\\;\\forall w \\in S\\), then \\(f(w) \\ge f(w^\\star) + g^\\top(w - w^\\star) \\ge f(w^\\star)\\) for all \\(w \\in S\\).</li><li><strong>Unification:</strong> Setting \\(S = \\mathbb{R}^d\\) gives \\(N_S = \\{0\\} \\implies 0 \\in \\partial f(w^\\star)\\); taking smooth \\(f\\) gives \\(\\partial f = \\{\\nabla f\\} \\implies -\\nabla f(w^\\star) \\in N_S(w^\\star)\\).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · General Nonsmooth Extension"
 }
];
