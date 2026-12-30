const course={"title": "Convergence Rates, Conditioning & Acceleration", "number": "09", "filename": "lecture-09.ipynb"};
const lecture=[
 {
  "id": "l09-title",
  "title": "Lecture 9 — Convergence Rates, Conditioning & Acceleration",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027 · Unit 2</div>\n<h1 class=\"title-main\">Lecture 9 — Convergence Rates,<br>Conditioning &amp; Acceleration</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">GD Complexity Bounds, Condition Number &amp; Scaling, First-Order Lower Bounds &amp; Nesterov’s Optimal Method</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §3.2, §3.4 (8 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §3.5, §3.7 (lower bounds &amp; AGD)</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l09-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · GD Rates</span>\n    <h3>Nonconvex &amp; Convex</h3>\n    <p>Proving \\(O(1/\\sqrt{K})\\) stationarity and \\(O(1/K)\\) convex objective convergence.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Conditioning</span>\n    <h3>Linear Rate &amp; Scaling</h3>\n    <p>Strongly convex rate \\((1 - 1/\\kappa)^K\\) via PL bound and ML feature standardization.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Lower Bounds</span>\n    <h3>First-Order Limits</h3>\n    <p>Black-box span model and why any gradient method needs \\(\\Omega(1/K^2)\\) / \\(\\Omega(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\).</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Optimal Method</span>\n    <h3>Nesterov’s AGD</h3>\n    <p>Look-ahead extrapolation achieving optimal \\(O(1/K^2)\\) and \\(\\sqrt{\\kappa}\\) speedup + non-monotonicity.</p>\n  </div>\n</div>\n<blockquote><p>Goal: prove the three canonical GD rates, explain how \\(\\kappa = L/\\mu\\) governs speed, and contrast GD with first-order lower bounds and Nesterov acceleration.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 9 · Outline"
 },
 {
  "id": "l09-rate-def",
  "title": "Convergence Rate Taxonomy & Iteration Complexity",
  "body": "<p>Measure error \\(e_k\\) (either \\(f(w_k) - f^\\star\\) or \\(\\|\\nabla f(w_k)\\|_2\\)) vs. iteration \\(k\\):</p>\n<table><thead><tr><th style=\"text-align:left\">Rate class</th><th style=\"text-align:left\">Error decay \\(e_k\\)</th><th style=\"text-align:left\">Iterations for \\(e_K \\le \\varepsilon\\)</th><th style=\"text-align:left\">Steps for \\(\\varepsilon = 10^{-6}\\)</th><th style=\"text-align:left\">Representative algorithm</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Sublinear</strong> \\(O(1/\\sqrt{K})\\)</td><td style=\"text-align:left\">\\(C / \\sqrt{K}\\)</td><td style=\"text-align:left\">\\(O(1/\\varepsilon^2)\\)</td><td style=\"text-align:left\">\\(\\sim 10^{12}\\)</td><td style=\"text-align:left\">Nonconvex GD (\\(\\|\\nabla f\\|\\)), subgradient</td></tr><tr><td style=\"text-align:left\"><strong>Sublinear</strong> \\(O(1/K)\\)</td><td style=\"text-align:left\">\\(C / K\\)</td><td style=\"text-align:left\">\\(O(1/\\varepsilon)\\)</td><td style=\"text-align:left\">\\(\\sim 10^6\\)</td><td style=\"text-align:left\">Smooth convex GD / ISTA</td></tr><tr><td style=\"text-align:left\"><strong>Sublinear</strong> \\(O(1/K^2)\\)</td><td style=\"text-align:left\">\\(C / K^2\\)</td><td style=\"text-align:left\">\\(O(1/\\sqrt{\\varepsilon})\\)</td><td style=\"text-align:left\">\\(\\sim 10^3\\)</td><td style=\"text-align:left\"><strong>Nesterov AGD / FISTA</strong></td></tr><tr><td style=\"text-align:left\"><strong>Linear (geometric)</strong></td><td style=\"text-align:left\">\\(r^K e_0\\) (\\(r &lt; 1\\))</td><td style=\"text-align:left\">\\(O\\bigl(\\frac{1}{1-r}\\log\\frac{1}{\\varepsilon}\\bigr)\\)</td><td style=\"text-align:left\">\\(\\sim 14/(1-r)\\)</td><td style=\"text-align:left\">Strongly convex GD &amp; AGD</td></tr><tr><td style=\"text-align:left\"><strong>Quadratic</strong></td><td style=\"text-align:left\">\\(e_{k+1} \\le C e_k^2\\)</td><td style=\"text-align:left\">\\(O(\\log\\log\\frac{1}{\\varepsilon})\\)</td><td style=\"text-align:left\">\\(\\sim 5\\)–\\(6\\)</td><td style=\"text-align:left\"><strong>Newton’s method</strong> (Lecture 10)</td></tr></tbody></table>\n<blockquote><p>Notice why <strong>strong convexity</strong> and <strong>acceleration</strong> matter so much: turning \\(O(1/K)\\) into \\(O(1/K^2)\\) or linear \\(r^K\\) cuts iterations by orders of magnitude!</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Convergence Analysis · Complexity Scale"
 },
 {
  "id": "l09-nonconvex-rate",
  "title": "Rate I: Smooth Nonconvex GD — O(1/√K) Stationarity",
  "body": "<p><strong>Theorem (Nonconvex GD).</strong> Let \\(f \\in C^1(\\mathbb{R}^d)\\) be \\(L\\)-smooth and bounded below by \\(f^\\star = \\inf f &gt; -\\infty\\). Running GD with \\(\\eta = 1/L\\) gives \\[\\min_{0 \\le k &lt; K} \\|\\nabla f(w_k)\\|_2^2 \\le \\frac{2L\\bigl(f(w_0) - f^\\star\\bigr)}{K} \\;\\implies\\; \\min_{0 \\le k &lt; K}\\|\\nabla f(w_k)\\|_2 \\le \\sqrt{\\frac{2L(f(w_0) - f^\\star)}{K}}.\\]</p>\n<blockquote><p>Prove this in 3 lines by summing Lecture 8&#x27;s one-step Descent Lemma \\(f(w_{k+1}) \\le f(w_k) - \\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2\\) from \\(k = 0\\) to \\(K - 1\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Rearrange the one-step decrease as \\(\\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2 \\le f(w_k) - f(w_{k+1})\\) and telescope from \\(k = 0\\) to \\(K - 1\\): \\[\\frac{K}{2L}\\min_{0\\le k &lt; K}\\|\\nabla f(w_k)\\|_2^2 \\le \\frac{1}{2L}\\sum_{k=0}^{K-1}\\|\\nabla f(w_k)\\|_2^2 \\le f(w_0) - f(w_K) \\le f(w_0) - f^\\star.\\] Multiply both sides by \\(\\frac{2L}{K}\\)! Thus finding \\(\\|\\nabla f(w_k)\\|_2 \\le \\varepsilon\\) takes at most \\(K = \\lceil 2L(f(w_0)-f^\\star)/\\varepsilon^2 \\rceil\\) steps. \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "GD Convergence · Smooth Nonconvex"
 },
 {
  "id": "l09-convex-rate",
  "title": "Rate II: Smooth Convex GD — O(1/K) Objective Gap",
  "body": "<p><strong>Theorem (Convex GD).</strong> Let \\(f\\) be <strong>convex</strong> and \\(L\\)-smooth on \\(\\mathbb{R}^d\\) with a minimizer \\(w^\\star\\). Running GD with \\(\\eta = 1/L\\) satisfies \\[f(w_K) - f(w^\\star) \\le \\frac{L\\|w_0 - w^\\star\\|_2^2}{2K} \\qquad \\forall\\, K \\ge 1.\\]</p>\n<p><strong>Proof (telescoping squared distance):</strong> For any \\(k \\ge 0\\), convexity gives \\(f(w_k) - f(w^\\star) \\le \\nabla f(w_k)^\\top(w_k - w^\\star)\\), and the Descent Lemma gives \\(f(w_{k+1}) - f(w_k) \\le -\\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2\\). Add them: \\[f(w_{k+1}) - f(w^\\star) \\le \\nabla f(w_k)^\\top(w_k - w^\\star) - \\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2.\\]</p>\n<blockquote><p>Complete the proof by rewriting the right-hand side as \\(\\frac{L}{2}\\bigl(\\|w_k - w^\\star\\|_2^2 - \\|w_{k+1} - w^\\star\\|_2^2\\bigr)\\) and telescoping!</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Since \\(w_{k+1} = w_k - \\frac{1}{L}\\nabla f(w_k)\\), expanding \\(\\|w_{k+1} - w^\\star\\|_2^2 = \\|w_k - w^\\star\\|_2^2 - \\frac{2}{L}\\nabla f(w_k)^\\top(w_k - w^\\star) + \\frac{1}{L^2}\\|\\nabla f(w_k)\\|_2^2\\) gives exact equality: \\[f(w_{k+1}) - f(w^\\star) \\le \\frac{L}{2}\\bigl(\\|w_k - w^\\star\\|_2^2 - \\|w_{k+1} - w^\\star\\|_2^2\\bigr).\\] Since \\(f(w_k)\\) is monotonically nonincreasing, summing \\(k = 0, \\dots, K-1\\) yields \\(K(f(w_K) - f(w^\\star)) \\le \\sum_{k=0}^{K-1}(f(w_{k+1}) - f(w^\\star)) \\le \\frac{L}{2}\\|w_0 - w^\\star\\|_2^2\\). Divide by \\(K\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "GD Convergence · Smooth Convex",
  "compact": true
 },
 {
  "id": "l09-sc-rate",
  "title": "Rate III: Strongly Convex GD — Linear Rate (1 − 1/κ)ᴷ",
  "body": "<p><strong>Theorem (Strongly Convex GD).</strong> Let \\(f\\) be \\(L\\)-smooth and <strong>\\(\\mu\\)-strongly convex</strong> (\\(\\mu &gt; 0\\)), with <strong>condition number</strong> \\(\\kappa := L / \\mu \\ge 1\\). Running GD with \\(\\eta = 1/L\\) satisfies \\[f(w_K) - f(w^\\star) \\le \\left(1 - \\frac{1}{\\kappa}\\right)^{\\!K}\\bigl(f(w_0) - f(w^\\star)\\bigr) \\le e^{-K/\\kappa}\\bigl(f(w_0) - f(w^\\star)\\bigr),\\] and \\(\\|w_K - w^\\star\\|_2^2 \\le (1 - 1/\\kappa)^K \\|w_0 - w^\\star\\|_2^2\\).</p>\n<p><strong>3-line proof from Lecture 7&#x27;s PL inequality!</strong> Recall \\(\\frac{1}{2}\\|\\nabla f(w_k)\\|_2^2 \\ge \\mu(f(w_k) - f^\\star)\\) (Lecture 7, Appendix A). Plug directly into the Descent Lemma: \\[f(w_{k+1}) - f^\\star \\le \\bigl(f(w_k) - f^\\star\\bigr) - \\frac{1}{2L}\\|\\nabla f(w_k)\\|_2^2 \\le \\left(1 - \\frac{\\mu}{L}\\right)\\!\\bigl(f(w_k) - f^\\star\\bigr).\\] Unrolling \\(K\\) times gives \\((1 - 1/\\kappa)^K\\)! Thus reaching \\(f(w_K) - f^\\star \\le \\varepsilon\\) needs only <strong>\\(K = O\\!\\left(\\kappa \\log\\frac{1}{\\varepsilon}\\right)\\)</strong> steps! \\(\\square\\)</p>\n<blockquote><p>With optimal fixed step \\(\\eta = \\frac{2}{\\mu + L}\\), the contraction improves modestly to \\(\\left(\\frac{\\kappa - 1}{\\kappa + 1}\\right)^{2K} \\approx e^{-4K/\\kappa}\\) (still linear in \\(\\kappa\\)!).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "GD Convergence · Strongly Convex"
 },
 {
  "id": "l09-quiz-1",
  "title": "Quiz 1: Matching Function Classes to GD Rates",
  "body": "<p>Running GD with \\(\\eta = 1/L\\) on an \\(L\\)-smooth function \\(f\\), which convergence guarantee matches each assumption?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · GD Convergence Rates",
  "quiz": {
   "choices": [
    "Nonconvex: \\(O(1/K)\\) objective gap; Convex: \\(O(1/K^2)\\); Strongly convex: quadratic.",
    "Nonconvex: \\(O(1/\\sqrt{K})\\) gradient norm; Convex: \\(O(1/K)\\) objective gap; \\(\\mu\\)-Strongly convex: linear \\((1 - 1/\\kappa)^K\\) gap.",
    "Nonconvex: diverges; Convex: linear \\((1-1/\\kappa)^K\\); Strongly convex: 1 step."
   ],
   "correct": 1,
   "rationale": "Telescoping the Descent Lemma gives \\(O(1/\\sqrt{K})\\) for \\(\\min\\|\\nabla f\\|_2\\) on nonconvex functions, \\(O(1/K)\\) objective gap on convex functions, and geometric \\((1 - 1/\\kappa)^K\\) decay under \\(\\mu\\)-strong convexity (or PL).",
   "feedback": [
    "Nonconvex GD cannot guarantee global objective-gap convergence (only stationarity \\(\\|\\nabla f\\|_2 = O(1/\\sqrt{K})\\)), and vanilla GD achieves \\(O(1/K)\\), not \\(O(1/K^2)\\).",
    "",
    "Nonconvex GD still descends monotonically at \\(\\eta = 1/L\\); linear convergence requires \\(\\mu &gt; 0\\) (or PL), and 1-step convergence only occurs when \\(\\kappa = 1\\) on a quadratic."
   ]
  }
 },
 {
  "id": "l09-conditioning",
  "title": "Condition Number κ = L/μ and Feature Scaling in ML",
  "body": "<p>For Ridge regression \\(F_\\lambda(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\frac{\\lambda}{2}\\|w\\|_2^2\\), the Hessian is \\(H = \\frac{1}{n}X^\\top X + \\lambda I\\), so \\[\\kappa = \\frac{L}{\\mu} = \\frac{\\frac{1}{n}\\lambda_{\\max}(X^\\top X) + \\lambda}{\\frac{1}{n}\\lambda_{\\min}(X^\\top X) + \\lambda}.\\]</p>\n<ul><li><strong>Why unscaled features crush GD:</strong> Suppose feature \\(x_1\\) is house area in \\(\\text{ft}^2\\) (\\(\\sim 10^3\\)) and \\(x_2\\) is bedrooms (\\(\\sim 1\\)). Then \\(X^\\top X\\) has diagonal entries differing by \\(10^6\\times \\implies \\kappa \\approx 10^6 \\implies\\) GD requires millions of tiny steps!</li><li><strong>The free fix — feature standardization:</strong> Rescaling each column \\(\\tilde x_{ij} = \\frac{x_{ij} - \\bar x_j}{s_j}\\) equalizes column norms, slashes \\(\\kappa\\), and turns elongated contour valleys into round bowls—accelerating GD by orders of magnitude at zero algorithmic cost!</li><li><strong>Regularization also improves conditioning:</strong> Increasing \\(\\lambda\\) lifts \\(\\mu\\) faster than \\(L\\), shrinking \\(\\kappa\\) toward \\(1\\).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Conditioning · Practical ML Impact"
 },
 {
  "id": "l09-cond-viz",
  "title": "How Condition Number κ Governs GD Convergence",
  "body": "<p>Drag \\(\\kappa \\in [1, 30]\\) on \\(f(w) = \\tfrac{1}{2}(w_1^2 + \\kappa w_2^2)\\) (with \\(\\eta = \\frac{2}{1+\\kappa}\\) vs. \\(\\frac{1}{\\kappa}\\)): see contours flatten and \\(\\log_{10}(f(w_k))\\) slow down dramatically as \\(\\kappa\\) grows!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Conditioning · Interactive Geometry",
  "figure": "conditioning-scaling"
 },
 {
  "id": "l09-quiz-2",
  "title": "Quiz 2: How Condition Number Scales GD Runtime",
  "body": "<p>To halve the suboptimality gap \\(f(w_k) - f^\\star\\) on a \\(\\mu\\)-strongly convex, \\(L\\)-smooth problem using GD (\\(\\eta = 1/L\\)), roughly how does the required number of iterations change if poor feature scaling increases \\(\\kappa = L/\\mu\\) from \\(10\\) to \\(100\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Conditioning",
  "quiz": {
   "choices": [
    "It stays the same because GD always converges linearly.",
    "It increases by about <strong>\\(10\\times\\)</strong> (iterations scale linearly with \\(\\kappa\\): \\(K \\approx \\kappa\\ln(1/\\varepsilon)\\)).",
    "It increases by about \\(100\\times\\) (quadratic in \\(\\kappa\\))."
   ],
   "correct": 1,
   "rationale": "Since \\((1 - 1/\\kappa)^K \\le e^{-K/\\kappa} \\le \\varepsilon \\iff K \\ge \\kappa\\ln(1/\\varepsilon)\\), multiplying \\(\\kappa\\) by \\(10\\) multiplies GD&#x27;s worst-case iteration count by \\(10\\times\\).",
   "feedback": [
    "Linear convergence means logarithmic dependence on \\(\\varepsilon\\), NOT independence from \\(\\kappa\\)—the slope of the log-error line is \\(-1/\\kappa\\).",
    "",
    "GD scales linearly with \\(\\kappa\\) (\\(O(\\kappa\\log(1/\\varepsilon))\\)), and Nesterov&#x27;s optimal method improves this all the way to \\(O(\\sqrt{\\kappa}\\log(1/\\varepsilon))\\)!"
   ]
  }
 },
 {
  "id": "l09-oracle",
  "title": "Are GD’s Rates Optimal? The First-Order Oracle Model",
  "body": "<p>We just proved GD needs <strong>\\(O(1/\\varepsilon)\\)</strong> steps (smooth convex) and <strong>\\(O(\\kappa \\log\\frac{1}{\\varepsilon})\\)</strong> steps (strongly convex). <strong>Can ANY gradient-based algorithm do better?</strong></p>\n<p>To make this precise, consider <strong>first-order black-box methods</strong> (Nemirovski–Yudin 1983, Nesterov 2004, Bubeck §3.5):</p>\n<ul><li>The algorithm starts at \\(w_0 = 0\\) and queries gradients \\(\\nabla f(w_0), \\dots, \\nabla f(w_k)\\).</li><li><strong>Linear-span model:</strong> Every new iterate lies in the span of past gradients: \\[w_{k+1} \\in \\operatorname{span}\\bigl\\{\\nabla f(w_0),\\, \\nabla f(w_1),\\, \\dots,\\, \\nabla f(w_k)\\bigr\\}.\\] <em>(Covers GD, line search, Polyak momentum, Nesterov AGD, and Conjugate Gradient!)</em></li></ul>\n<blockquote><p><strong>Core trick (Appendix A):</strong> Construct a smooth tridiagonal quadratic where the \\(k\\)-th gradient only unlocks coordinate \\(k\\), forcing \\(w_k\\) to stay \\(0\\) in coordinates \\(k+1, \\dots, d\\) for all \\(k \\le d/2\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lower Bounds · Black-Box Model"
 },
 {
  "id": "l09-lower-bounds",
  "title": "First-Order Lower Bounds vs. Gradient Descent",
  "body": "<p><strong>Theorem (Nesterov First-Order Lower Bounds; Bubeck §3.5).</strong> For dimension \\(d\\) large enough (\\(K \\le d/2\\)), there exist \\(L\\)-smooth objectives such that <strong>every</strong> linear-span first-order method satisfies:</p>\n<ul><li><strong>Smooth convex:</strong> \\(f(w_K) - f^\\star \\ge \\dfrac{3L\\|w_0 - w^\\star\\|_2^2}{32(K + 1)^2} = \\Omega\\!\\left(\\dfrac{1}{K^2}\\right)\\).</li><li><strong>Smooth \\(\\mu\\)-strongly convex:</strong> \\(f(w_K) - f^\\star \\ge \\dfrac{\\mu}{2}\\!\\left(\\dfrac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}\\right)^{\\!2K}\\!\\|w_0 - w^\\star\\|_2^2 \\;\\implies\\; \\Omega\\!\\left(\\sqrt{\\kappa}\\log\\dfrac{1}{\\varepsilon}\\right)\\) steps!</li></ul>\n<table><thead><tr><th style=\"text-align:left\">Smooth function class</th><th style=\"text-align:left\">Standard GD</th><th style=\"text-align:left\">First-Order Lower Bound</th><th style=\"text-align:left\"><strong>Nesterov AGD (Optimal!)</strong></th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Convex</strong></td><td style=\"text-align:left\">\\(O(1/K)\\)</td><td style=\"text-align:left\">\\(\\Omega(1/K^2)\\)</td><td style=\"text-align:left\"><strong>\\(O(1/K^2)\\)</strong></td></tr><tr><td style=\"text-align:left\"><strong>\\(\\mu\\)-Strongly convex</strong></td><td style=\"text-align:left\">\\(O(\\kappa \\log\\frac{1}{\\varepsilon})\\)</td><td style=\"text-align:left\">\\(\\Omega(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\)</td><td style=\"text-align:left\"><strong>\\(O(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\)</strong></td></tr></tbody></table>\n<blockquote><p><strong>Gap discovered!</strong> Vanilla GD is <strong>strictly suboptimal</strong>—closing \\(\\kappa \\to \\sqrt{\\kappa}\\) gives a <strong>\\(10\\times\\) speedup</strong> at \\(\\kappa = 100\\) and a <strong>\\(100\\times\\) speedup</strong> at \\(\\kappa = 10{,}000\\)!</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Lower Bounds · Fundamental Limits"
 },
 {
  "id": "l09-nesterov",
  "title": "Nesterov’s Accelerated Gradient Descent (AGD)",
  "body": "<p>Nesterov (1983) closed the lower-bound gap completely using a simple <strong>two-sequence look-ahead extrapolation</strong> (\\(y_0 = w_0\\)):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card tone-teal\">\n    <h3>Strongly Convex (\\(\\kappa = L/\\mu\\))</h3>\n    \\[y_{k+1} = w_k - \\tfrac{1}{L}\\nabla f(w_k)\\]\n    \\[w_{k+1} = y_{k+1} + \\frac{\\sqrt{\\kappa}-1}{\\sqrt{\\kappa}+1}(y_{k+1} - y_k)\\]\n    <p>Rate (Bubeck Thm. 3.18): \\(f(y_K) - f^\\star \\le \\frac{\\mu+L}{2}\\|w_0-w^\\star\\|_2^2\\, e^{-K/\\sqrt{\\kappa}}\\).</p>\n  </div>\n  <div class=\"ise-card\">\n    <h3>Smooth Convex (\\(\\mu = 0\\))</h3>\n    \\[y_{k+1} = w_k - \\tfrac{1}{L}\\nabla f(w_k)\\]\n    \\[w_{k+1} = y_{k+1} + \\beta_k(y_{k+1} - y_k), \\quad \\beta_k \\approx \\frac{k - 1}{k + 2}\\]\n    <p>Rate (Bubeck Thm. 3.19): \\(f(y_K) - f^\\star \\le \\dfrac{2L\\|w_0 - w^\\star\\|_2^2}{(K + 1)^2}\\).</p>\n  </div>\n</div>\n<blockquote><p><strong>Why look-ahead matters:</strong> Evaluating \\(\\nabla f\\) at the <em>extrapolated</em> point \\(w_k\\) (rather than \\(y_k\\) as in Polyak Heavy-Ball) applies automatic braking before overshooting—guaranteeing the optimal rate for <strong>every</strong> smooth convex function!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Optimal First-Order Method · Nesterov AGD"
 },
 {
  "id": "l09-agd-viz",
  "title": "GD vs. Nesterov AGD on an Ill-Conditioned Quadratic",
  "body": "<p>Drag \\(\\kappa \\in [2, 50]\\) and iteration \\(K\\): compare real GD (\\(\\eta = 1/L\\)) against Nesterov AGD—notice both the dramatic \\(\\sqrt{\\kappa}\\) speedup and AGD&#x27;s classic non-monotone ripple!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Optimal First-Order Method · Interactive Comparison",
  "figure": "gd-vs-nesterov"
 },
 {
  "id": "l09-gap-viz",
  "title": "The κ vs. √κ Complexity Gap Across Condition Numbers",
  "body": "<p>Compare worst-case iterations to reach \\(f(w_K) - f^\\star \\le \\varepsilon (f(w_0) - f^\\star)\\):</p>\n<ul><li><strong>GD:</strong> \\(K_{\\text{GD}} \\approx \\kappa \\ln(1/\\varepsilon)\\) (grows linearly with \\(\\kappa\\)).</li><li><strong>Nesterov AGD:</strong> \\(K_{\\text{AGD}} \\approx \\sqrt{\\kappa} \\ln(1/\\varepsilon)\\) (hits the Nemirovski–Yudin lower bound!).</li></ul>\n<blockquote><p>Drag target accuracy \\(\\log_{10}(1/\\varepsilon)\\) and condition number \\(\\kappa\\) to measure the exact speedup factor \\(\\sqrt{\\kappa}\\)!</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Optimal First-Order Method · Complexity Scaling",
  "figure": "rate-gap-explorer"
 },
 {
  "id": "l09-agd-practice",
  "title": "Practical Behavior of AGD: Ripples, Restarts & Noise",
  "body": "<p>Three practical facts every optimizer should know before deploying Nesterov acceleration:</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card\">\n    <h3>1 · Not a Descent Method</h3>\n    <p>Because of momentum extrapolation, \\(f(y_{k+1})\\) can <em>temporarily increase</em> (ripples)—so do not terminate just because \\(f\\) ticks up once!</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Adaptive Restart</h3>\n    <p>Whenever \\(\\nabla f(w_k)^\\top(y_{k+1} - y_k) &gt; 0\\) (momentum fights the gradient), reset momentum to \\(0\\)—eliminates ripples dramatically in practice.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>3 · Noise Sensitivity</h3>\n    <p>Momentum amplifies stochastic gradient noise! Under mini-batch SGD (Unit 3, Lecture 17), step schedules &amp; tuned \\(\\beta \\approx 0.9\\) balance speed vs. variance.</p>\n  </div>\n</div>\n<blockquote><p><strong>Bonus preview (Lectures 10–11):</strong> What if \\(\\kappa = 10^6\\) is STILL too slow even for \\(\\sqrt{\\kappa} = 10^3\\)? Enter <strong>second-order curvature</strong> (Newton / BFGS) and <strong>Conjugate Gradient</strong>!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Practice · Acceleration Caveats"
 },
 {
  "id": "l09-quiz-3",
  "title": "Quiz 3: First-Order Lower Bounds and Nesterov’s AGD",
  "body": "<p>Which statement about first-order lower bounds and Nesterov’s accelerated gradient descent (AGD) is <strong>correct</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Lower Bounds & Acceleration",
  "quiz": {
   "choices": [
    "AGD achieves the optimal \\(O(1/K^2)\\) convex and \\(O(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\) strongly convex rates, matching the first-order oracle lower bounds, and its objective values can briefly increase (non-monotone).",
    "AGD is strictly monotone (\\(f(y_{k+1}) \\le f(y_k)\\) at every step) and achieves quadratic convergence like Newton’s method.",
    "First-order lower bounds prove that \\(O(1/K)\\) is unimprovable for smooth convex optimization."
   ],
   "correct": 0,
   "rationale": "Nesterov&#x27;s AGD matches the \\(\\Omega(1/K^2)\\) and \\(\\Omega(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\) black-box lower bounds via look-ahead extrapolation, at the cost of slight non-monotone ripples.",
   "feedback": [
    "",
    "AGD is <em>not</em> strictly monotone (momentum causes ripples), and its strongly convex rate is faster linear (\\(e^{-K/\\sqrt{\\kappa}}\\)), not quadratic.",
    "\\(O(1/K)\\) is GD&#x27;s upper bound—the true lower bound for smooth convex optimization is \\(\\Omega(1/K^2)\\), achieved by Nesterov&#x27;s AGD!"
   ]
  }
 },
 {
  "id": "l09-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 10",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>GD rates (\\(\\eta = 1/L\\)): \\(O(1/\\sqrt{K})\\) nonconvex stationarity, \\(O(1/K)\\) convex, and \\((1-1/\\kappa)^K\\) strongly convex.</li>\n      <li>Conditioning \\(\\kappa = L/\\mu\\) governs GD speed—standardize ML features before running first-order solvers!</li>\n      <li>Black-box lower bounds are \\(\\Omega(1/K^2)\\) / \\(\\Omega(\\sqrt{\\kappa}\\log\\frac{1}{\\varepsilon})\\), achieved optimally by <strong>Nesterov’s AGD</strong> (see Bubeck §3.5 &amp; §3.7 for full proofs).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><strong>Primary (8 pp):</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, §3.2 &amp; §3.4 (GD rates)</li>\n      <li><em>Optional:</em> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, §3.5 &amp; §3.7 (full lower-bound &amp; AGD proofs)</li>\n      <li><em>Next meeting (Lecture 10):</em> Newton’s method, Hessian damping &amp; quasi-Newton (BFGS).</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: On an \\(L\\)-smooth, \\(\\mu\\)-strongly convex problem with \\(\\kappa = 400\\), roughly how many times faster is Nesterov AGD&#x27;s iteration bound \\(\\sqrt{\\kappa}\\ln(1/\\varepsilon)\\) than GD&#x27;s \\(\\kappa\\ln(1/\\varepsilon)\\)?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>The ratio is \\(\\dfrac{\\kappa}{\\sqrt{\\kappa}} = \\sqrt{\\kappa} = \\sqrt{400} = \\mathbf{20\\times}\\) fewer gradient evaluations to reach the same accuracy \\(\\varepsilon\\)!</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 9 · Summary & Next Meeting"
 },
 {
  "id": "l09-app-lower",
  "title": "Appendix A: Nesterov’s “Worst Function in the World”",
  "body": "<p>To prove the \\(\\Omega(1/K^2)\\) smooth convex lower bound (for \\(K \\le d/2\\)), Nesterov (2004) builds the \\(L\\)-smooth quadratic: \\[f(w) = \\frac{L}{8}\\!\\left(w_1^2 + \\sum_{i=1}^{d-1}(w_i - w_{i+1})^2 + w_d^2 - 2w_1\\right) = \\frac{L}{8}\\bigl(w^\\top T w - 2 e_1^\\top w\\bigr),\\] where \\(T\\) is the symmetric tridiagonal matrix with \\(2\\) on the diagonal and \\(-1\\) on the first off-diagonals (\\(0 \\prec T \\preceq 4I \\implies \\nabla^2 f = \\frac{L}{4}T \\preceq L I\\)).</p>\n<ol><li><strong>One coordinate unlocked per gradient call:</strong> Starting at \\(w_0 = 0\\), \\(\\nabla f(0) = -\\frac{L}{4}e_1\\), so \\(w_1 \\in \\operatorname{span}\\{e_1\\}\\). Because \\(T\\) is tridiagonal, multiplying any vector supported on \\(\\{1,\\dots,k\\}\\) by \\(T\\) can only activate coordinate \\(k+1\\)! By induction, <strong>\\(w_k \\in \\operatorname{span}\\{e_1, \\dots, e_k\\}\\)</strong> (coordinates \\(k+1, \\dots, d\\) stay <strong>strictly zero</strong>!).</li><li><strong>Exact solution vs. best \\(k\\)-sparse point:</strong> Solving \\(T w^\\star = e_1\\) yields \\(w_i^\\star = 1 - \\frac{i}{d+1}\\) (\\(f^\\star = -\\frac{L}{8}\\frac{d}{d+1}\\)), while minimizing \\(f\\) over \\(\\operatorname{span}\\{e_1,\\dots,e_k\\}\\) achieves only \\(-\\frac{L}{8}\\frac{k}{k+1}\\). Subtracting gives \\[f(w_k) - f^\\star \\ge \\frac{L}{8}\\!\\left(\\frac{1}{k+1} - \\frac{1}{d+1}\\right) \\;\\Longrightarrow\\; \\frac{3L\\|w_0 - w^\\star\\|_2^2}{32(k+1)^2} \\quad (\\text{for } d \\ge 2k+1). \\quad \\square\\]</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Lower-Bound Construction (Bubeck §3.5)"
 },
 {
  "id": "l09-app-agd-proof",
  "title": "Appendix B: Estimate-Sequence Proof Sketch for Nesterov AGD",
  "body": "<p>How does <strong>Bubeck §3.7.1 (Thm. 3.18)</strong> prove \\(f(y_K) - f^\\star \\le \\frac{\\mu + L}{2}\\|w_0 - w^\\star\\|_2^2\\,(1 - \\frac{1}{\\sqrt{\\kappa}})^K\\)?</p>\n<p>Define a sequence of \\(\\mu\\)-strongly convex quadratic lower models \\(\\Phi_k(w)\\) recursively from \\(\\Phi_0(w) = f(w_0) + \\frac{\\mu}{2}\\|w - w_0\\|_2^2\\): \\[\\Phi_{k+1}(w) = \\left(1 - \\frac{1}{\\sqrt{\\kappa}}\\right)\\Phi_k(w) + \\frac{1}{\\sqrt{\\kappa}}\\!\\left(f(w_k) + \\nabla f(w_k)^\\top(w - w_k) + \\frac{\\mu}{2}\\|w - w_k\\|_2^2\\right).\\]</p>\n<ol><li><strong>Upper control by induction:</strong> Since the bracketed term is \\(\\le f(w)\\) by \\(\\mu\\)-strong convexity, induction immediately yields \\[\\Phi_K(w^\\star) - f(w^\\star) \\le \\left(1 - \\frac{1}{\\sqrt{\\kappa}}\\right)^{\\!K}\\bigl(\\Phi_0(w^\\star) - f(w^\\star)\\bigr).\\]</li><li><strong>Core invariant:</strong> Choosing \\(w_k\\) via Nesterov&#x27;s extrapolation preserves <strong>\\(f(y_k) \\le \\min_{w\\in\\mathbb{R}^d} \\Phi_k(w) \\le \\Phi_k(w^\\star)\\)</strong> at every step \\(k\\)!</li><li>Combining (1) and (2) gives \\(f(y_K) - f^\\star \\le \\Phi_K(w^\\star) - f^\\star \\le \\bigl(1 - \\frac{1}{\\sqrt{\\kappa}}\\bigr)^K \\frac{\\mu+L}{2}\\|w_0 - w^\\star\\|_2^2\\). <em>(See Bubeck §3.7, pp. 289–295 for full algebra!)</em> \\(\\square\\)</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · AGD Analysis Outline (Bubeck §3.7)"
 }
];
