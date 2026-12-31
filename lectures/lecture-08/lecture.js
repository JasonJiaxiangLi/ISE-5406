const course={"title": "Gradient Descent & Line Search", "number": "08", "filename": "lecture-08.ipynb"};
const lecture=[
 {
  "id": "l08-title",
  "title": "Lecture 8 — Gradient Descent & Line Search",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027 · Unit 2</div>\n<h1 class=\"title-main\">Lecture 8 — Gradient Descent<br>&amp; Line Search</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Descent Directions, L-Smoothness, Exact Quadratic Steps, Armijo Backtracking &amp; Wolfe Conditions</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §3.1 (7 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §9.2–9.3</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l08-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Descent</span>\n    <h3>Steepest Descent</h3>\n    <p>Iterative update \\(w_{k+1} = w_k + \\alpha_k d_k\\) and why \\(-\\nabla f(w_k)\\) gives steepest local decrease.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Smoothness</span>\n    <h3>\\(L\\)-Smoothness &amp; \\(\\eta = 1/L\\)</h3>\n    <p>Descent lemma, quadratic upper model, stability threshold \\(\\eta &lt; 2/L\\), and ML \\(L\\) bounds.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Line Search</span>\n    <h3>Exact &amp; Armijo Backtracking</h3>\n    <p>Orthogonal exact quadratic zigzag vs. practical sufficient-decrease backtracking.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Guarantees</span>\n    <h3>Wolfe &amp; Convergence</h3>\n    <p>Curvature condition, finite termination, and Zoutendijk convergence to \\(\\nabla f \\to 0\\).</p>\n  </div>\n</div>\n<blockquote><p>Goal: derive the Descent Lemma, choose stable step sizes via \\(1/L\\) or Armijo backtracking, and explain why Wolfe curvature matters.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 8 · Outline"
 },
 {
  "id": "l08-descent",
  "title": "Iterative Descent and the Steepest-Descent Direction",
  "body": "<p>To solve \\(\\min_{w \\in \\mathbb{R}^d} f(w)\\) (\\(f \\in C^1\\)), line-search methods iterate \\[w_{k+1} = w_k + \\alpha_k d_k, \\qquad \\alpha_k &gt; 0.\\]</p>\n<ul><li><strong>Descent direction:</strong> \\(d_k \\in \\mathbb{R}^d\\) is a <strong>descent direction</strong> at \\(w_k\\) if \\(\\nabla f(w_k)^\\top d_k &lt; 0\\). By first-order Taylor, \\(f(w_k + \\alpha d_k) = f(w_k) + \\alpha \\nabla f(w_k)^\\top d_k + o(\\alpha) &lt; f(w_k)\\) for all sufficiently small \\(\\alpha &gt; 0\\).</li><li><strong>Why negative gradient?</strong> Over unit directions \\(\\|d\\|_2 = 1\\), Cauchy–Schwarz gives \\[\\nabla f(w_k)^\\top d \\ge -\\|\\nabla f(w_k)\\|_2 \\|d\\|_2 = -\\|\\nabla f(w_k)\\|_2,\\] with equality uniquely at \\(d = -\\dfrac{\\nabla f(w_k)}{\\|\\nabla f(w_k)\\|_2}\\)!</li><li><strong>Gradient Descent (GD):</strong> chooses \\(d_k = -\\nabla f(w_k)\\), i.e., \\(w_{k+1} = w_k - \\alpha_k \\nabla f(w_k)\\).</li></ul>\n<blockquote><p>Warning: \\(-\\nabla f(w_k)\\) guarantees local decrease for <em>small</em> \\(\\alpha_k\\), NOT for arbitrary large \\(\\alpha_k\\)—choosing \\(\\alpha_k\\) too large can overshoot and diverge!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Iterative Methods · Descent Directions"
 },
 {
  "id": "l08-smooth",
  "title": "L-Smoothness and the Descent Lemma",
  "body": "<p>A function \\(f \\in C^1(\\mathbb{R}^d)\\) is <strong>\\(L\\)-smooth</strong> (\\(L &gt; 0\\)) if its gradient is \\(L\\)-Lipschitz: \\[\\|\\nabla f(y) - \\nabla f(w)\\|_2 \\le L\\|y - w\\|_2 \\qquad \\forall\\, w, y \\in \\mathbb{R}^d.\\] For \\(f \\in C^2(\\mathbb{R}^d)\\), this is equivalent to \\(\\|\\nabla^2 f(w)\\|_2 \\le L\\) (for convex \\(f\\): \\(0 \\preceq \\nabla^2 f(w) \\preceq L I\\)).</p>\n<p><strong>Lemma (Descent Lemma — proof available in Appendix A at the end of the slides).</strong> If \\(f\\) is \\(L\\)-smooth, then for all \\(w, y \\in \\mathbb{R}^d\\): \\[f(y) \\le f(w) + \\nabla f(w)^\\top(y - w) + \\frac{L}{2}\\|y - w\\|_2^2.\\]</p>\n<table><thead><tr><th style=\"text-align:left\">Recurring ML Objective</th><th style=\"text-align:left\">Exact / Sharp Smoothness Constant \\(L\\)</th></tr></thead><tbody><tr><td style=\"text-align:left\">Least Squares \\(\\frac{1}{2n}\\|Xw - y\\|_2^2\\)</td><td style=\"text-align:left\">\\(L = \\frac{1}{n}\\lambda_{\\max}(X^\\top X)\\)</td></tr><tr><td style=\"text-align:left\">Ridge Regression \\(+\\frac{\\lambda}{2}\\|w\\|_2^2\\)</td><td style=\"text-align:left\">\\(L = \\frac{1}{n}\\lambda_{\\max}(X^\\top X) + \\lambda\\)</td></tr><tr><td style=\"text-align:left\">Binary Logistic Loss \\(\\frac{1}{n}\\sum_i \\log(1+e^{-y_i w^\\top x_i})\\)</td><td style=\"text-align:left\">\\(L \\le \\frac{1}{4n}\\lambda_{\\max}(X^\\top X)\\) (since \\(p_i(1-p_i) \\le \\frac{1}{4}\\))</td></tr></tbody></table>",
  "bottom": "",
  "layout": "ledger",
  "section": "Smoothness · Quadratic Upper Bound"
 },
 {
  "id": "l08-step-proof",
  "title": "Optimal Fixed Step Size η = 1/L and Stability Limit 2/L",
  "body": "<p><em>Idea:</em> Substitute \\(w_{k+1} = w_k - \\eta\\nabla f(w_k)\\) into the Descent Lemma and maximize the guaranteed drop over \\(\\eta &gt; 0\\)!</p>\n<p>\\[f(w_{k+1}) \\;\\overset{\\text{Descent}}{\\le}\\; f(w_k) - \\eta\\|\\nabla f(w_k)\\|_2^2 + \\frac{L\\eta^2}{2}\\|\\nabla f(w_k)\\|_2^2 = f(w_k) - \\eta\\!\\left(1 - \\frac{L\\eta}{2}\\right)\\!\\|\\nabla f(w_k)\\|_2^2.\\]</p>\n<blockquote><p>Find the stability range of \\(\\eta\\) giving strict decrease (\\(1 - \\frac{L\\eta}{2} &gt; 0\\)) and the step size maximizing \\(\\eta(1 - \\frac{L\\eta}{2})\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>The coefficient \\(\\eta\\bigl(1 - \\frac{L\\eta}{2}\\bigr)\\) is strictly positive for all <strong>\\(0 &lt; \\eta &lt; \\dfrac{2}{L}\\)</strong>, and is maximized at <strong>\\(\\eta = \\dfrac{1}{L}\\)</strong>, yielding the fundamental one-step decrease guarantee: \\[f\\!\\left(w_k - \\tfrac{1}{L}\\nabla f(w_k)\\right) \\le f(w_k) - \\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2.\\] Notice that on the scalar quadratic \\(f(w) = \\frac{L}{2}w^2\\), \\(w_{k+1} = (1 - \\eta L)w_k\\): it converges iff \\(|1 - \\eta L| &lt; 1 \\iff 0 &lt; \\eta &lt; \\frac{2}{L}\\), hits \\(0\\) in 1 step at \\(\\eta = \\frac{1}{L}\\), and diverges for \\(\\eta &gt; \\frac{2}{L}\\)! \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Smoothness · Guaranteed Decrease"
 },
 {
  "id": "l08-step-viz",
  "title": "Step-Size Regimes on f(w) = w² (L = 2)",
  "body": "<p>Drag learning rate \\(\\eta \\in [0.05, 1.15]\\) for \\(f(w) = w^2\\) (\\(L = 2\\), so \\(1/L = 0.5\\) and stability limit \\(2/L = 1.0\\)) to observe monotone decay, exact 1-step convergence, oscillation, and divergence!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Smoothness · Interactive Stability",
  "figure": "step-size-1d"
 },
 {
  "id": "l08-quiz-1",
  "title": "Quiz 1: Stability Limit and One-Step Decrease",
  "body": "<p>Suppose \\(f(w) = \\tfrac{1}{2}w^\\top Q w\\) with symmetric \\(Q \\succ 0\\) having eigenvalues \\(\\lambda_{\\min}(Q) = 1\\) and \\(\\lambda_{\\max}(Q) = 10\\). For which fixed learning rate \\(\\eta\\) is GD <strong>guaranteed</strong> to decrease \\(f\\) from every nonzero \\(w_0\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · L-Smoothness & Step Size",
  "quiz": {
   "choices": [
    "Any \\(\\eta &lt; 2\\) (controlled by \\(\\lambda_{\\min} = 1\\)).",
    "Any \\(0 &lt; \\eta &lt; 0.2\\) (since \\(L = \\lambda_{\\max}(Q) = 10 \\implies 2/L = 0.2\\)), with safest fixed step \\(\\eta = 1/L = 0.1\\).",
    "Only \\(\\eta = 1/10\\); any step larger than \\(0.1\\) diverges immediately."
   ],
   "correct": 1,
   "rationale": "Smoothness is governed by the <em>largest</em> curvature \\(L = \\lambda_{\\max}(Q) = 10\\). Along the top eigenvector, \\(w_{k+1} = (1 - 10\\eta)w_k\\), which converges iff \\(0 &lt; \\eta &lt; 2/10 = 0.2\\).",
   "feedback": [
    "Using \\(\\eta = 0.5 &lt; 2\\) gives multiplier \\(1 - 10(0.5) = -4\\) along the top eigenvector, exploding as \\((-4)^k\\)!",
    "",
    "Steps in \\((0.1, 0.2)\\) oscillate along the top eigenvector (multiplier in \\((-1, 0)\\)) yet still converge to \\(0\\); divergence starts at \\(\\eta \\ge 2/L = 0.2\\)."
   ]
  }
 },
 {
  "id": "l08-exact-ls",
  "title": "Exact Line Search on Quadratics & Orthogonal Steps",
  "body": "<p><strong>Exact line search</strong> picks \\(\\alpha_k = \\operatorname*{argmin}_{\\alpha \\ge 0} \\phi(\\alpha)\\) where \\(\\phi(\\alpha) := f(w_k + \\alpha d_k)\\).</p>\n<ul><li><strong>First-order optimality of \\(\\phi(\\alpha_k)\\):</strong> \\(\\phi'(\\alpha_k) = \\nabla f(w_k + \\alpha_k d_k)^\\top d_k = 0\\), so <strong>every new gradient is orthogonal to the previous step</strong>: \\[\\nabla f(w_{k+1})^\\top d_k = 0.\\] For steepest descent (\\(d_k = -\\nabla f(w_k)\\)), consecutive gradients satisfy <strong>\\(\\nabla f(w_{k+1})^\\top \\nabla f(w_k) = 0\\)</strong> (exact \\(90^\\circ\\) zigzag!).</li><li><strong>Closed form for SPD quadratic</strong> \\(f(w) = \\tfrac{1}{2}w^\\top Q w - b^\\top w\\) (\\(Q \\succ 0\\)): setting \\(\\frac{d}{d\\alpha} f(w_k + \\alpha d_k) = 0\\) gives \\[\\alpha_k = \\frac{-\\nabla f(w_k)^\\top d_k}{d_k^\\top Q d_k} = \\frac{\\|g_k\\|_2^2}{g_k^\\top Q g_k} \\qquad \\text{(for } d_k = -g_k = -\\nabla f(w_k)\\text{)}.\\]</li></ul>\n<blockquote><p><strong>Remark:</strong> Even <em>exact</em> line search zigzags painfully on elongated ellipses (\\(\\kappa \\gg 1\\))—a geometric limit of steepest descent we will quantify in Lecture 9 and overcome with AGD/CG!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Line Search · Exact Minimization"
 },
 {
  "id": "l08-zigzag-viz",
  "title": "Exact Line Search Zigzag on f(w) = ½(w₁² + κw₂²)",
  "body": "<p>Drag condition number \\(\\kappa \\in [1, 16]\\) and step count \\(K\\): compare exact line search (exact \\(90^\\circ\\) tangent hits!) against fixed-step GD (\\(\\eta = 1/\\kappa\\)).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Line Search · Interactive Geometry",
  "figure": "exact-ls-zigzag"
 },
 {
  "id": "l08-armijo",
  "title": "Armijo Sufficient Decrease & Backtracking Line Search",
  "body": "<p>For general nonlinear/ML losses, exact 1D minimization is too expensive, and \\(L\\) is often unknown. Instead, require <strong>sufficient decrease</strong> (<strong>Armijo condition</strong>) with parameter \\(c_1 \\in (0, 1)\\) (typically \\(c_1 = 10^{-4}\\)): \\[f(w_k + \\alpha d_k) \\le f(w_k) + c_1 \\alpha\\,\\nabla f(w_k)^\\top d_k.\\]</p>\n<p><strong>Backtracking Line Search</strong> (given \\(\\alpha_0 &gt; 0\\), shrinkage \\(\\rho \\in (0, 1)\\) e.g. \\(\\rho = \\tfrac{1}{2}\\), and \\(c_1 \\in (0, 1)\\)):</p>\n<ol><li>Set \\(\\alpha \\leftarrow \\alpha_0\\) (often \\(\\alpha_0 = 1\\)).</li><li><strong>While</strong> \\(f(w_k + \\alpha d_k) &gt; f(w_k) + c_1 \\alpha \\nabla f(w_k)^\\top d_k\\): set \\(\\alpha \\leftarrow \\rho \\alpha\\).</li><li>Return \\(\\alpha_k = \\alpha\\).</li></ol>\n<ul><li><strong>Why it works without knowing \\(L\\):</strong> Because \\(c_1 &lt; 1\\), the Armijo line \\(f(w_k) + c_1 \\alpha \\nabla f(w_k)^\\top d_k\\) sits strictly <em>above</em> the tangent near \\(\\alpha = 0\\), so backtracking always terminates in finitely many halvings <em>(proved in <strong>Appendix B</strong> at the end of the slides)</em>!</li><li><strong>Why backtracking avoids tiny steps:</strong> Starting large (\\(\\alpha_0\\)) and stopping at the <em>first</em> acceptable \\(\\rho^m \\alpha_0\\) keeps \\(\\alpha_k \\ge \\min\\bigl(\\alpha_0, \\frac{2\\rho(1-c_1)}{L}\\bigr)\\)!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Inexact Line Search · Armijo Backtracking"
 },
 {
  "id": "l08-armijo-viz",
  "title": "Visualizing Armijo Backtracking Along φ(α) = f(wₖ + αdₖ)",
  "body": "<p>Adjust Armijo slope \\(c_1\\) and shrinkage \\(\\rho\\) on \\(\\phi(\\alpha) = 5.5 - 101\\alpha + 500.5\\alpha^2\\): watch rejected trials \\(\\alpha_0, \\rho\\alpha_0, \\dots\\) shrink until landing inside the shaded Armijo zone!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Inexact Line Search · Interactive Explorer",
  "figure": "armijo-backtracking"
 },
 {
  "id": "l08-quiz-2",
  "title": "Quiz 2: Why Sufficient Decrease Alone Isn’t Enough",
  "body": "<p>Which flaw can occur if an algorithm picks <strong>any</strong> step \\(\\alpha_k &gt; 0\\) satisfying the Armijo condition \\(f(w_k + \\alpha_k d_k) \\le f(w_k) + c_1 \\alpha_k \\nabla f(w_k)^\\top d_k\\) (without backtracking or a curvature condition)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Armijo Backtracking",
  "quiz": {
   "choices": [
    "Armijo allows steps that <em>increase</em> the objective \\(f\\).",
    "Armijo accepts arbitrarily tiny steps (\\(\\alpha_k = 10^{-20}\\)), so iterates can stall far away from any stationary point!",
    "Armijo requires knowing the exact global smoothness constant \\(L\\) in advance."
   ],
   "correct": 1,
   "rationale": "Because \\(c_1 \\in (0, 1)\\), every tiny \\(\\alpha \\in (0, \\bar\\alpha]\\) satisfies Armijo; backtracking from \\(\\alpha_0\\) (or adding the Wolfe curvature condition) prevents tiny-step stalling.",
   "feedback": [
    "Since \\(\\nabla f(w_k)^\\top d_k &lt; 0\\) and \\(c_1, \\alpha_k &gt; 0\\), Armijo strictly forces \\(f(w_{k+1}) &lt; f(w_k)\\).",
    "",
    "A major advantage of Armijo backtracking is that it does <em>not</em> require knowing \\(L\\)—it adapts automatically via function evaluations!"
   ]
  }
 },
 {
  "id": "l08-wolfe",
  "title": "The Wolfe and Strong Wolfe Conditions",
  "body": "<p>To rule out excessively small steps explicitly (essential for <strong>BFGS</strong> and <strong>nonlinear CG</strong>), pair Armijo with a <strong>curvature condition</strong> (\\(0 &lt; c_1 &lt; c_2 &lt; 1\\)):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Weak Wolfe Conditions</h3>\n    <ol>\n      <li><strong>Armijo:</strong> \\(f(w_k + \\alpha d_k) \\le f(w_k) + c_1 \\alpha \\nabla f(w_k)^\\top d_k\\)</li>\n      <li><strong>Curvature:</strong> \\(\\nabla f(w_k + \\alpha d_k)^\\top d_k \\ge c_2 \\nabla f(w_k)^\\top d_k\\)</li>\n    </ol>\n    <p>Slope at \\(w_{k+1}\\) must be <em>less negative</em> than \\(c_2\\) times the initial slope.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Strong Wolfe Conditions</h3>\n    <ol>\n      <li><strong>Armijo:</strong> same sufficient decrease.</li>\n      <li><strong>Strong curvature:</strong> \\(|\\nabla f(w_k + \\alpha d_k)^\\top d_k| \\le c_2 |\\nabla f(w_k)^\\top d_k|\\)</li>\n    </ol>\n    <p>Also prevents landing far up the steep opposite wall (closer to exact LS where slope \\(= 0\\)).</p>\n  </div>\n</div>\n<blockquote><p><strong>Crucial BFGS payoff (Lecture 10):</strong> Letting \\(s_k = w_{k+1} - w_k = \\alpha_k d_k\\) and \\(y_k = \\nabla f(w_{k+1}) - \\nabla f(w_k)\\), Wolfe curvature directly implies \\[s_k^\\top y_k = \\alpha_k\\bigl(\\nabla f(w_{k+1})^\\top d_k - \\nabla f(w_k)^\\top d_k\\bigr) \\ge \\alpha_k(c_2 - 1)\\nabla f(w_k)^\\top d_k &gt; 0!\\]</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Inexact Line Search · Wolfe Conditions"
 },
 {
  "id": "l08-worked-bt",
  "title": "Working One Armijo Backtracking Step by Hand",
  "body": "<p>Apply GD with Armijo backtracking (\\(\\alpha_0 = 1\\), \\(\\rho = \\tfrac{1}{2}\\), \\(c_1 = 0.1\\)) to \\(f(w_1, w_2) = \\tfrac{1}{2}(w_1^2 + 10w_2^2)\\) from \\(w_0 = (1, 1)\\).</p>\n<ul><li>Current state: \\(f(w_0) = 5.5\\), \\(\\nabla f(w_0) = (1, 10)^\\top\\), \\(d_0 = -\\nabla f(w_0) = (-1, -10)^\\top\\), \\(\\nabla f(w_0)^\\top d_0 = -101\\).</li><li>Along the ray: \\(\\phi(\\alpha) = f(1 - \\alpha, 1 - 10\\alpha) = 5.5 - 101\\alpha + 500.5\\alpha^2\\).</li><li>Armijo test: \\(\\phi(\\alpha) \\le 5.5 + 0.1(-101)\\alpha = 5.5 - 10.1\\alpha\\).</li></ul>\n<blockquote><p>Test \\(\\alpha = 1,\\; 0.5,\\; 0.25,\\; 0.125\\): which step is the first accepted, and what is \\(w_1\\)?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><table><thead><tr><th style=\"text-align:right\">Trial \\(\\alpha\\)</th><th style=\"text-align:right\">\\(\\phi(\\alpha)\\)</th><th style=\"text-align:right\">Armijo threshold \\(5.5 - 10.1\\alpha\\)</th><th style=\"text-align:left\">Verdict</th></tr></thead><tbody><tr><td style=\"text-align:right\">\\(1.000\\)</td><td style=\"text-align:right\">\\(405.00\\)</td><td style=\"text-align:right\">\\(-4.60\\)</td><td style=\"text-align:left\">Reject (huge overshoot!)</td></tr><tr><td style=\"text-align:right\">\\(0.500\\)</td><td style=\"text-align:right\">\\(80.13\\)</td><td style=\"text-align:right\">\\(0.45\\)</td><td style=\"text-align:left\">Reject</td></tr><tr><td style=\"text-align:right\">\\(0.250\\)</td><td style=\"text-align:right\">\\(11.53\\)</td><td style=\"text-align:right\">\\(2.98\\)</td><td style=\"text-align:left\">Reject</td></tr><tr><td style=\"text-align:right\"><strong>\\(0.125\\)</strong></td><td style=\"text-align:right\"><strong>\\(0.695\\)</strong></td><td style=\"text-align:right\"><strong>\\(4.24\\)</strong></td><td style=\"text-align:left\"><strong>Accept!</strong></td></tr></tbody></table>\n<p>Accepted step: \\(\\alpha_0 = \\frac{1}{8} = 0.125\\), giving \\(w_1 = (0.875, -0.25)\\) and dropping \\(f\\) from \\(5.5\\) to \\(0.695\\) (compare exact LS: \\(\\alpha^\\star = \\frac{101}{1001} \\approx 0.1009\\), \\(f = 0.405\\)).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Worked Example · Hand Calculation"
 },
 {
  "id": "l08-zoutendijk",
  "title": "Global Convergence of Line-Search Methods (Zoutendijk)",
  "body": "<p><strong>Theorem (Zoutendijk).</strong> Suppose \\(f \\in C^1(\\mathbb{R}^d)\\) is <strong>bounded below</strong> (\\(f(w) \\ge f_{\\inf} &gt; -\\infty\\)) and <strong>\\(L\\)-smooth</strong> on \\(\\mathbb{R}^d\\). Let \\(w_{k+1} = w_k + \\alpha_k d_k\\) use descent directions \\(d_k\\) with <strong>Wolfe</strong> (or Armijo backtracking) step lengths, and let \\(\\theta_k\\) be the angle between \\(d_k\\) and \\(-\\nabla f(w_k)\\) (\\(\\cos\\theta_k = \\frac{-\\nabla f(w_k)^\\top d_k}{\\|\\nabla f(w_k)\\|_2 \\|d_k\\|_2} &gt; 0\\)). Then \\[\\sum_{k=0}^{\\infty} \\cos^2(\\theta_k)\\,\\|\\nabla f(w_k)\\|_2^2 &lt; \\infty.\\]</p>\n<p><strong>Immediate consequences:</strong></p>\n<ol><li>For <strong>Gradient Descent</strong> (\\(d_k = -\\nabla f(w_k) \\implies \\cos\\theta_k \\equiv 1\\)): \\(\\sum_{k=0}^\\infty \\|\\nabla f(w_k)\\|_2^2 &lt; \\infty \\implies \\lim_{k\\to\\infty}\\|\\nabla f(w_k)\\|_2 = 0\\)!</li><li>For <strong>Newton / BFGS</strong> with bounded condition number (\\(\\cos\\theta_k \\ge \\delta &gt; 0\\)): likewise \\(\\|\\nabla f(w_k)\\|_2 \\to 0\\) globally!</li></ol>\n<blockquote><p>Notice what Zoutendijk gives on <strong>nonconvex</strong> problems: convergence to a <strong>stationary point</strong> (\\(\\nabla f \\to 0\\)), NOT necessarily a global minimum!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Global Convergence · Zoutendijk's Condition"
 },
 {
  "id": "l08-checklist",
  "title": "Choosing a Step-Size Rule in Practice",
  "body": "<table><thead><tr><th style=\"text-align:left\">Method</th><th style=\"text-align:left\">When to use</th><th style=\"text-align:left\">Key pros &amp; cons</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Fixed \\(\\eta = 1/L\\)</strong></td><td style=\"text-align:left\">Smooth convex problems with known \\(L\\) (Ridge, logistic)</td><td style=\"text-align:left\">Zero line-search overhead; conservative if \\(L\\) is only a global worst-case bound</td></tr><tr><td style=\"text-align:left\"><strong>Armijo Backtracking</strong></td><td style=\"text-align:left\">Deterministic GD, damped Newton, proximal gradient</td><td style=\"text-align:left\">Adapts automatically to local curvature; cheap (only \\(f\\) evaluations, no extra \\(\\nabla f\\))</td></tr><tr><td style=\"text-align:left\"><strong>Wolfe / Strong Wolfe</strong></td><td style=\"text-align:left\">Quasi-Newton (<strong>BFGS</strong>) and nonlinear <strong>CG</strong></td><td style=\"text-align:left\">Guarantees curvature \\(s_k^\\top y_k &gt; 0\\) so BFGS Hessian approximations remain PD</td></tr><tr><td style=\"text-align:left\"><strong>Decaying / Cosine Schedule</strong></td><td style=\"text-align:left\"><strong>Mini-batch SGD / AdamW</strong> (Unit 3)</td><td style=\"text-align:left\">Noisy mini-batch loss breaks deterministic Armijo comparisons</td></tr></tbody></table>\n<blockquote><p>In Lecture 9 we quantify <em>how fast</em> these methods converge—and prove what the <strong>fastest possible</strong> first-order rate is!</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Practice · Choosing Step Sizes"
 },
 {
  "id": "l08-quiz-3",
  "title": "Quiz 3: Wolfe Curvature and Orthogonal Exact Steps",
  "body": "<p>Which statement accurately compares exact line search and Wolfe line search for a smooth objective \\(f\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Exact LS & Wolfe Conditions",
  "quiz": {
   "choices": [
    "Exact line search satisfies \\(\\nabla f(w_{k+1})^\\top d_k = 0\\), while Wolfe curvature enforces \\(\\nabla f(w_{k+1})^\\top d_k \\ge c_2 \\nabla f(w_k)^\\top d_k\\) (guaranteeing \\(s_k^\\top y_k &gt; 0\\)).",
    "Exact line search always converges in \\(1\\) iteration on every convex quadratic.",
    "Wolfe conditions guarantee convergence to the <em>global</em> minimum even for nonconvex functions."
   ],
   "correct": 0,
   "rationale": "Exact line search sets the directional derivative \\(\\phi'(\\alpha_k) = \\nabla f(w_{k+1})^\\top d_k = 0\\); Wolfe relaxes this to \\(\\ge c_2 \\nabla f(w_k)^\\top d_k\\), which rules out tiny steps and ensures positive curvature \\(s_k^\\top y_k &gt; 0\\).",
   "feedback": [
    "",
    "Only for isotropic quadratics (\\(Q = cI\\), \\(\\kappa = 1\\)); on elongated ellipses (\\(\\kappa &gt; 1\\)), exact LS zigzags at \\(90^\\circ\\) angles.",
    "Zoutendijk&#x27;s theorem guarantees \\(\\|\\nabla f(w_k)\\|_2 \\to 0\\) (stationarity), which can be a local min or saddle on nonconvex functions."
   ]
  }
 },
 {
  "id": "l08-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 9",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>\\(L\\)-smoothness gives the Descent Lemma and guaranteed decrease \\(\\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2\\) at \\(\\eta = 1/L\\) (stable for \\(\\eta &lt; 2/L\\)).</li>\n      <li>Exact LS gives orthogonal steps \\(\\nabla f(w_{k+1})^\\top d_k = 0\\); Armijo backtracking adapts to local curvature without knowing \\(L\\).</li>\n      <li>Wolfe curvature prevents tiny steps, guarantees \\(s_k^\\top y_k &gt; 0\\) for BFGS, and ensures \\(\\|\\nabla f(w_k)\\|_2 \\to 0\\) via Zoutendijk.</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings &amp; Deadlines</h3>\n    <ul>\n      <li><strong>Primary (7 pp):</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a>, §3.1 (Armijo &amp; Wolfe)</li>\n      <li><em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §9.2–9.3 (descent methods)</li>\n      <li><strong>HW1 due today · HW2 released today</strong> (due Thu Feb 25).</li>\n      <li><em>Next meeting (Lecture 9):</em> First-order oracle complexity, GD convergence proofs, conditioning, lower bounds &amp; Nesterov acceleration.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: For \\(f(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2\\) with \\(X = \\begin{bmatrix}1 &amp; 0 \\\\ 0 &amp; 4\\end{bmatrix}\\), compute the exact smoothness constant \\(L\\) and the maximum stable fixed GD step size \\(2/L\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Here \\(n = 2\\) and \\(\\nabla^2 f(w) = \\frac{1}{2}X^\\top X = \\operatorname{diag}(\\frac{1}{2}, 8)\\). Therefore \\(L = \\lambda_{\\max}(\\nabla^2 f) = 8\\), the optimal worst-case fixed step is \\(\\eta = \\frac{1}{8} = 0.125\\), and GD converges for all \\(0 &lt; \\eta &lt; \\frac{2}{L} = \\frac{1}{4} = 0.25\\).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 8 · Summary & Next Meeting"
 },
 {
  "id": "l08-app-descent",
  "title": "Appendix A: Proof of the Descent Lemma",
  "body": "<p><strong>Theorem (Descent Lemma).</strong> If \\(f \\in C^1(\\mathbb{R}^d)\\) satisfies \\(\\|\\nabla f(u) - \\nabla f(v)\\|_2 \\le L\\|u - v\\|_2\\) for all \\(u, v \\in \\mathbb{R}^d\\), then \\[f(y) \\le f(w) + \\nabla f(w)^\\top(y - w) + \\frac{L}{2}\\|y - w\\|_2^2 \\qquad \\forall\\, w, y \\in \\mathbb{R}^d.\\]</p>\n<p><strong>Proof (4 lines via Fundamental Theorem of Calculus):</strong> Let \\(g(t) = f(w + t(y - w))\\) on \\([0, 1]\\). Then \\(g'(t) = \\nabla f(w + t(y - w))^\\top(y - w)\\) and \\[\\begin{aligned}\nf(y) - f(w) - \\nabla f(w)^\\top(y - w) &amp;= \\int_0^1 \\bigl(\\nabla f(w + t(y - w)) - \\nabla f(w)\\bigr)^\\top(y - w)\\,dt \\\\\n&amp;\\le \\int_0^1 \\|\\nabla f(w + t(y - w)) - \\nabla f(w)\\|_2\\,\\|y - w\\|_2\\,dt \\quad (\\text{Cauchy–Schwarz}) \\\\\n&amp;\\le \\int_0^1 L\\bigl(t\\|y - w\\|_2\\bigr)\\|y - w\\|_2\\,dt = \\frac{L}{2}\\|y - w\\|_2^2. \\qquad \\square\n\\end{aligned}\\]</p>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Fundamental Smoothness Proof"
 },
 {
  "id": "l08-app-bt-term",
  "title": "Appendix B: Step-Length Lower Bound for Armijo Backtracking",
  "body": "<p><strong>Proposition.</strong> Let \\(f\\) be \\(L\\)-smooth and \\(d_k = -\\nabla f(w_k) \\ne 0\\). Armijo backtracking (parameters \\(\\alpha_0 &gt; 0,\\; \\rho \\in (0, 1),\\; c_1 \\in (0, 1)\\)) terminates in finitely many trials with accepted step size \\[\\alpha_k \\ge \\min\\!\\left(\\alpha_0,\\; \\frac{2\\rho(1 - c_1)}{L}\\right).\\]</p>\n<p><strong>Proof:</strong> By the Descent Lemma, for any \\(\\alpha &gt; 0\\), \\[f(w_k - \\alpha g_k) \\le f(w_k) - \\alpha\\bigl(1 - \\tfrac{L\\alpha}{2}\\bigr)\\|g_k\\|_2^2.\\] Comparing against the Armijo threshold \\(f(w_k) - c_1\\alpha\\|g_k\\|_2^2\\), Armijo is <strong>automatically satisfied</strong> whenever \\(1 - \\frac{L\\alpha}{2} \\ge c_1 \\iff \\alpha \\le \\frac{2(1 - c_1)}{L}\\).</p>\n<ul><li>If \\(\\alpha_0\\) is accepted immediately, \\(\\alpha_k = \\alpha_0\\).</li><li>Otherwise, the last rejected trial \\(\\alpha_k / \\rho\\) must exceed \\(\\frac{2(1 - c_1)}{L}\\), giving \\(\\alpha_k &gt; \\frac{2\\rho(1 - c_1)}{L}\\)! \\(\\square\\)</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Backtracking Complexity Bound"
 }
];
