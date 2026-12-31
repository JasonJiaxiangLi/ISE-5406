const course={"title": "Proximal Gradient & ℓ₁ Regularization (LASSO)", "number": "12", "filename": "lecture-12.ipynb"};
const lecture=[
 {
  "id": "l12-title",
  "title": "Lecture 12 — Proximal Gradient & ℓ₁ Regularization",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027 · Unit 2</div>\n<h1 class=\"title-main\">Lecture 12 — Proximal Gradient<br>&amp; \\(\\ell_1\\) Regularization (LASSO)</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Composite Optimization, Proximal Operators, ISTA (\\(O(1/K)\\)), FISTA (\\(O(1/K^2)\\)) &amp; Projected GD</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §5.1 (3 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §6.1 (Proximal gradient)</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l12-outline",
  "title": "Outline & Learning Goal",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Composite Model</span>\n    <h3>Smooth + Nonsmooth</h3>\n    <p>Smooth loss + simple nonsmooth \\(r(w)\\); why subgradient descent is too slow &amp; non-sparse.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Proximal Map</span>\n    <h3>Grand Unification</h3>\n    <p>Definition, strong-convexity uniqueness &amp; closed forms unifying GD, ISTA &amp; PGD.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · ISTA &amp; FISTA</span>\n    <h3>O(1/K) to O(1/K²)</h3>\n    <p>Fixed-point optimality, ISTA \\(O(1/K)\\) rate &amp; Beck–Teboulle FISTA \\(O(1/K^2)\\) speedup.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · LASSO &amp; PGD</span>\n    <h3>Sparsity &amp; Unit 2 Guide</h3>\n    <p>Exact sparsity thresholds, regularization paths vs. Ridge &amp; Unit 2 solver guide.</p>\n  </div>\n</div>\n<blockquote><p><strong>Learning goal:</strong> Compute closed-form proximal operators (\\(\\ell_1\\), \\(\\ell_2^2\\), convex set indicators), apply ISTA and FISTA to LASSO, prove fixed-point optimality, and explain how composite splitting achieves \\(O(1/K)\\) and \\(O(1/K^2)\\) on nonsmooth problems.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Roadmap · Lecture 12"
 },
 {
  "id": "l12-composite",
  "title": "Composite Models: Smooth Loss + Simple Nonsmooth Penalty",
  "body": "<p>Many cornerstone ML and signal-recovery problems share the <strong>composite convex form</strong>: \\[\\min_{w \\in \\mathbb{R}^d}\\; \\phi(w) := f(w) + r(w),\\] where <strong>\\(f\\) is convex and \\(L\\)-smooth</strong> (differentiable), and <strong>\\(r : \\mathbb{R}^d \\to \\mathbb{R}\\cup\\{+\\infty\\}\\) is convex, closed, and “simple”</strong> (possibly nonsmooth!):</p>\n<table><thead><tr><th style=\"text-align:left\">Application</th><th style=\"text-align:left\">Smooth Data Fit \\(f(w)\\)</th><th style=\"text-align:left\">Simple Nonsmooth \\(r(w)\\)</th><th style=\"text-align:left\">Effect on Solution \\(w^\\star\\)</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>LASSO</strong></td><td style=\"text-align:left\">\\(\\frac{1}{2n}\\|X w - y\\|_2^2\\)</td><td style=\"text-align:left\">\\(\\lambda \\|w\\|_1\\)</td><td style=\"text-align:left\">Exact sparse feature selection (\\(w_j^\\star = 0\\))</td></tr><tr><td style=\"text-align:left\"><strong>\\(\\ell_1\\)-Logistic</strong></td><td style=\"text-align:left\">\\(\\frac{1}{n}\\sum_i \\ln(1+e^{-y_i x_i^\\top w})\\)</td><td style=\"text-align:left\">\\(\\lambda \\|w\\|_1\\)</td><td style=\"text-align:left\">Sparse linear classifier</td></tr><tr><td style=\"text-align:left\"><strong>Constrained Smooth</strong></td><td style=\"text-align:left\">Any \\(L\\)-smooth convex \\(f(w)\\)</td><td style=\"text-align:left\">\\(I_S(w) = \\begin{cases}0 &amp; w\\in S\\\\ +\\infty &amp; w\\notin S\\end{cases}\\)</td><td style=\"text-align:left\">Enforces \\(w \\in S\\) (box, simplex, \\(\\ell_2\\) ball)</td></tr><tr><td style=\"text-align:left\"><strong>Elastic Net</strong></td><td style=\"text-align:left\">\\(\\frac{1}{2n}\\|X w - y\\|_2^2\\)</td><td style=\"text-align:left\">\\(\\lambda_1\\|w\\|_1 + \\frac{\\lambda_2}{2}\\|w\\|_2^2\\)</td><td style=\"text-align:left\">Sparse + strongly convex stability</td></tr></tbody></table>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Composite Optimization"
 },
 {
  "id": "l12-why-not-subgrad",
  "title": "Why Vanilla Subgradient Descent Falls Short",
  "body": "<p>Treating \\(\\phi = f + r\\) as a generic nonsmooth convex function and running subgradient descent \\(w_{k+1} = w_k - \\eta_k g_k\\) (\\(g_k \\in \\nabla f(w_k) + \\partial r(w_k)\\)) throws away the smoothness of \\(f\\):</p>\n<ol><li><strong>Slow \\(O(1/\\sqrt{K})\\) rate:</strong> needs \\(\\approx 10^6\\) iterations for \\(\\varepsilon = 10^{-3}\\) (vs. \\(10^3\\) for smooth GD)!</li><li><strong>Never produces exact zeros:</strong> subtracting continuous gradients \\(\\nabla f(w_k)\\) plus \\(\\pm\\lambda\\) almost never hits \\(w_j = 0\\) identically — iterates chatter across the axes!</li></ol>\n<p><strong>Key splitting idea:</strong> Linearize <strong>only the smooth part \\(f\\)</strong> (using the Descent Lemma upper model from Lecture 8) and <strong>keep \\(r(w)\\) exact</strong>: \\[w_{k+1} = \\operatorname*{argmin}_{w \\in \\mathbb{R}^d}\\left\\{ f(w_k) + \\nabla f(w_k)^\\top(w - w_k) + \\frac{1}{2\\eta}\\|w - w_k\\|_2^2 + r(w) \\right\\}.\\]</p>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Composite Optimization"
 },
 {
  "id": "l12-prox-def",
  "title": "Completing the Square ⇒ The Proximal Operator",
  "body": "<p>Drop constants independent of \\(w\\) and complete the square in the linearized model: \\[\\nabla f(w_k)^\\top(w - w_k) + \\frac{1}{2\\eta}\\|w - w_k\\|_2^2 = \\frac{1}{2\\eta}\\bigl\\|w - \\bigl(w_k - \\eta\\nabla f(w_k)\\bigr)\\bigr\\|_2^2 - \\frac{\\eta}{2}\\|\\nabla f(w_k)\\|_2^2.\\] Thus the exact minimizer is a <strong>gradient step followed by a proximal step</strong>: \\[w_{k+1} = \\operatorname{prox}_{\\eta r}\\bigl(w_k - \\eta\\nabla f(w_k)\\bigr).\\]</p>\n<blockquote><p><strong>Definition (Proximal Operator):</strong> For any closed proper convex \\(r : \\mathbb{R}^d \\to \\mathbb{R}\\cup\\{+\\infty\\}\\) and \\(\\eta &gt; 0\\): \\[\\operatorname{prox}_{\\eta r}(z) := \\operatorname*{argmin}_{w \\in \\mathbb{R}^d}\\left\\{ r(w) + \\frac{1}{2\\eta}\\|w - z\\|_2^2 \\right\\}.\\]</p></blockquote>\n<ul><li><strong>Unique &amp; well-defined:</strong> \\(w \\mapsto r(w) + \\frac{1}{2\\eta}\\|w - z\\|_2^2\\) is \\(\\frac{1}{\\eta}\\)-strongly convex \\(\\implies\\) a <strong>unique</strong> minimizer always exists!</li><li><strong>Subgradient characterization (Lecture 6):</strong> \\[p = \\operatorname{prox}_{\\eta r}(z) \\;\\Longleftrightarrow\\; 0 \\in \\partial r(p) + \\frac{1}{\\eta}(p - z) \\;\\Longleftrightarrow\\; \\frac{1}{\\eta}(z - p) \\in \\partial r(p).\\]</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Proximal Operators"
 },
 {
  "id": "l12-prox-table",
  "title": "Canonical Closed-Form Prox Operators: Grand Unification",
  "body": "<p>Whenever \\(r(w)\\) is separable or geometric, \\(\\operatorname{prox}_{\\eta r}(z)\\) evaluates in <strong>\\(O(d)\\) closed form</strong>—unifying three core algorithms into <strong>one template</strong> \\(w_{k+1} = \\operatorname{prox}_{\\eta r}(w_k - \\eta\\nabla f(w_k))\\)!</p>\n<table><thead><tr><th style=\"text-align:left\">Regularizer \\(r(w)\\)</th><th style=\"text-align:left\">Closed-Form \\(\\operatorname{prox}_{\\eta r}(z)\\)</th><th style=\"text-align:left\">Resulting Algorithm</th></tr></thead><tbody><tr><td style=\"text-align:left\">\\(r(w) = 0\\) (unconstrained)</td><td style=\"text-align:left\">\\(z\\) (identity)</td><td style=\"text-align:left\"><strong>Gradient Descent (GD)</strong></td></tr><tr><td style=\"text-align:left\">\\(r(w) = I_S(w)\\) (convex set \\(S\\))</td><td style=\"text-align:left\">\\(\\Pi_S(z) = \\operatorname*{argmin}_{w\\in S}\\|w - z\\|_2\\)</td><td style=\"text-align:left\"><strong>Projected GD (PGD)</strong> <em>(L3 projection!)</em></td></tr><tr><td style=\"text-align:left\">\\(r(w) = \\lambda \\|w\\|_1\\) (LASSO)</td><td style=\"text-align:left\">\\([\\mathcal{S}_{\\eta\\lambda}(z)]_j = \\operatorname{sign}(z_j)\\max(|z_j| - \\eta\\lambda,\\, 0)\\)</td><td style=\"text-align:left\"><strong>ISTA</strong> <em>(L6 soft-thresholding!)</em></td></tr><tr><td style=\"text-align:left\">\\(r(w) = \\frac{\\lambda}{2}\\|w\\|_2^2\\) (Ridge)</td><td style=\"text-align:left\">\\(\\dfrac{1}{1 + \\eta\\lambda}\\, z\\)</td><td style=\"text-align:left\"><strong>Proximal Ridge</strong> (shrinks, never zeros!)</td></tr></tbody></table>\n<ul><li><strong>Exact derivation of \\(\\ell_1\\) prox (coordinate-wise):</strong> \\(0 \\in \\lambda\\partial|p_j| + \\frac{1}{\\eta}(p_j - z_j) \\iff z_j - p_j \\in \\eta\\lambda\\,\\partial|p_j|\\), which is our exact Lecture 6 1D soft-thresholding formula with threshold <strong>\\(\\tau = \\eta\\lambda\\)</strong>!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Proximal Operators"
 },
 {
  "id": "l12-fig-prox",
  "title": "Soft-Thresholding vs. Box Projection vs. Ridge Shrinkage",
  "body": "<p>Drag input \\(z\\) and threshold \\(\\eta\\lambda\\): only \\(\\ell_1\\) soft-thresholding has a <strong>dead zone \\([-\\eta\\lambda, +\\eta\\lambda]\\)</strong> producing exact zeros!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "2 · Interactive Visualization",
  "figure": "prox-unification"
 },
 {
  "id": "l12-quiz1",
  "title": "Quiz 1: Computing the ℓ₁ Proximal Step",
  "body": "<p>Let \\(r(w) = \\lambda\\|w\\|_1\\) with \\(\\lambda = 1.0\\), step size \\(\\eta = 0.5\\), and gradient-step vector \\(z = w_k - \\eta\\nabla f(w_k) = (1.5,\\, -0.4,\\, 0.2)^\\top\\). What is \\(w_{k+1} = \\operatorname{prox}_{\\eta r}(z)\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Proximal Operators",
  "quiz": {
   "choices": [
    "\\((0.5,\\, 0,\\, 0)^\\top\\) (subtracting \\(\\lambda = 1.0\\) from each magnitude).",
    "\\((1.0,\\, 0,\\, 0)^\\top\\) (soft-thresholding with threshold \\(\\eta\\lambda = 0.5\\)).",
    "\\((1.0,\\, -0.27,\\, 0.13)^\\top\\) (dividing every coordinate by \\(1 + \\eta\\lambda = 1.5\\))."
   ],
   "correct": 1,
   "rationale": "The soft-thresholding radius is the <strong>product \\(\\eta\\lambda = 0.5\\times 1.0 = 0.5\\)</strong>: \\(|1.5| - 0.5 = 1.0\\), while \\(|-0.4| &lt; 0.5\\) and \\(|0.2| &lt; 0.5\\) both collapse to <strong>exact \\(0\\)</strong>, giving \\((1.0,\\, 0,\\, 0)^\\top\\)!",
   "feedback": [
    "Careful: you forgot the step size \\(\\eta = 0.5\\) inside \\(\\operatorname{prox}_{\\eta r}\\) — the threshold is \\(\\eta\\lambda\\), not \\(\\lambda\\)!",
    "",
    "Dividing by \\(1 + \\eta\\lambda\\) is the <strong>Ridge</strong> (\\(\\frac{\\lambda}{2}\\|w\\|_2^2\\)) proximal operator, which never sets coordinates to \\(0\\)."
   ]
  }
 },
 {
  "id": "l12-ista",
  "title": "ISTA (Proximal Gradient) & Fixed-Point Optimality",
  "body": "<p><strong>Iterative Shrinkage–Thresholding Algorithm (ISTA / Proximal Gradient):</strong> \\[w_{k+1} = \\operatorname{prox}_{\\eta r}\\bigl(w_k - \\eta\\nabla f(w_k)\\bigr), \\qquad 0 &lt; \\eta \\le \\frac{1}{L}.\\]</p>\n<blockquote><p><strong>Theorem (Fixed-Point Optimality):</strong> For any \\(\\eta &gt; 0\\) and convex \\(f, r\\): \\[w^\\star = \\operatorname{prox}_{\\eta r}\\bigl(w^\\star - \\eta\\nabla f(w^\\star)\\bigr) \\;\\Longleftrightarrow\\; 0 \\in \\nabla f(w^\\star) + \\partial r(w^\\star) \\;\\Longleftrightarrow\\; w^\\star \\in \\operatorname*{argmin}_{w\\in\\mathbb{R}^d} \\bigl(f(w) + r(w)\\bigr).\\]</p></blockquote>\n<blockquote><p>Prove the first equivalence in 2 lines using \\(p = \\operatorname{prox}_{\\eta r}(z) \\iff \\frac{1}{\\eta}(z - p) \\in \\partial r(p)\\)!</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Set \\(p = w^\\star\\) and \\(z = w^\\star - \\eta\\nabla f(w^\\star)\\): \\[w^\\star = \\operatorname{prox}_{\\eta r}\\bigl(w^\\star - \\eta\\nabla f(w^\\star)\\bigr) \\;\\overset{\\text{prox opt}}{\\Longleftrightarrow}\\; \\frac{1}{\\eta}\\bigl((w^\\star - \\eta\\nabla f(w^\\star)) - w^\\star\\bigr) \\in \\partial r(w^\\star) \\;\\Longleftrightarrow\\; -\\nabla f(w^\\star) \\in \\partial r(w^\\star). \\quad \\square\\]</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · ISTA & Optimality"
 },
 {
  "id": "l12-ista-rate",
  "title": "Theorem: ISTA Achieves O(1/K) — Matching Smooth GD!",
  "body": "<p>Define the <strong>proximal gradient mapping</strong> \\(G_\\eta(w) := \\dfrac{1}{\\eta}\\bigl(w - \\operatorname{prox}_{\\eta r}(w - \\eta\\nabla f(w))\\bigr)\\), so ISTA reads \\(w_{k+1} = w_k - \\eta G_\\eta(w_k)\\) and \\(G_\\eta(w^\\star) = 0 \\iff w^\\star\\) is optimal!</p>\n<blockquote><p><strong>Theorem (Bubeck §5.1 / Drusvyatskiy §6.1):</strong> Let \\(f\\) be convex &amp; \\(L\\)-smooth, \\(r\\) be closed proper convex, and run ISTA with \\(\\eta = \\frac{1}{L}\\). Then for every \\(K \\ge 1\\):</p>\n<ol><li><strong>Monotone descent:</strong> \\(\\phi(w_{k+1}) \\le \\phi(w_k) - \\dfrac{1}{2L}\\|G_{1/L}(w_k)\\|_2^2\\).</li><li><strong>Convex sublinear rate:</strong> \\[\\phi(w_K) - \\phi(w^\\star) \\;\\le\\; \\frac{L\\|w_0 - w^\\star\\|_2^2}{2 K} \\;=\\; O\\!\\left(\\frac{1}{K}\\right).\\]</li><li><strong>Strongly convex \\(f\\) (\\(\\mu &gt; 0\\)):</strong> \\(\\|w_K - w^\\star\\|_2^2 \\le \\left(1 - \\dfrac{\\mu}{L}\\right)^{\\!K}\\|w_0 - w^\\star\\|_2^2\\) (linear convergence!).</li></ol></blockquote>\n<ul><li><strong>Takeaway:</strong> By handling \\(r(w)\\) implicitly through its prox, ISTA <strong>completely bypasses</strong> the \\(O(1/\\sqrt{K})\\) nonsmooth bottleneck! <em>(Full proof available in <strong>Appendix A</strong> at the end of the slides.)</em></li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · ISTA Convergence Theory"
 },
 {
  "id": "l12-fista",
  "title": "FISTA: Optimal O(1/K²) Acceleration for Composite Problems",
  "body": "<p>Just as Nesterov accelerated smooth GD from \\(O(1/K)\\) to \\(O(1/K^2)\\) in Lecture 9, <strong>Beck &amp; Teboulle (2009)</strong> introduced <strong>FISTA</strong> (<em>Fast ISTA</em>, Bubeck §5.1):</p>\n<p>Initialize \\(y_0 = w_0\\), \\(t_0 = 1\\). For \\(k = 0, 1, \\dots\\): \\[w_{k+1} = \\operatorname{prox}_{\\frac{1}{L} r}\\!\\left(y_k - \\frac{1}{L}\\nabla f(y_k)\\right), \\qquad t_{k+1} = \\frac{1 + \\sqrt{1 + 4 t_k^2}}{2}, \\qquad y_{k+1} = w_{k+1} + \\frac{t_k - 1}{t_{k+1}}(w_{k+1} - w_k).\\]</p>\n<blockquote><p><strong>Theorem (Beck–Teboulle 2009 / Bubeck Thm. 5.1):</strong> Under the same convex \\(L\\)-smooth + convex \\(r\\) assumptions as ISTA, FISTA achieves: \\[\\phi(w_K) - \\phi(w^\\star) \\;\\le\\; \\frac{2 L \\|w_0 - w^\\star\\|_2^2}{(K + 1)^2} \\;=\\; O\\!\\left(\\frac{1}{K^2}\\right).\\]</p></blockquote>\n<ul><li><strong>Free speedup:</strong> Same cost per step as ISTA (1 gradient + 1 prox), <strong>quadratic iteration reduction</strong> (\\(10^3 \\to 32\\) steps for \\(\\varepsilon = 10^{-3}\\)), and every \\(w_k\\) is still <strong>strictly sparse</strong> (output of \\(\\operatorname{prox}\\))!</li><li><strong>Note:</strong> Like smooth AGD, FISTA is <strong>non-monotone</strong> (small objective ripples)—optional adaptive restarts smooth them out in practice.</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · FISTA Acceleration"
 },
 {
  "id": "l12-fig-ista-fista",
  "title": "ISTA vs. FISTA on 2D LASSO: Sparsity & O(1/K²) Speedup",
  "body": "<p>Drag \\(\\lambda \\in [0, 1.8]\\) on a rotated 2D LASSO problem: watch iterates snap onto \\(w_2 = 0\\) and FISTA crush ISTA&#x27;s suboptimality gap!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "3 · Interactive Visualization",
  "figure": "lasso-ista-fista"
 },
 {
  "id": "l12-quiz2",
  "title": "Quiz 2: How ISTA & FISTA Beat the O(1/√K) Nonsmooth Barrier",
  "body": "<p>LASSO \\(\\phi(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\lambda\\|w\\|_1\\) is <strong>nonsmooth</strong>, yet ISTA achieves \\(O(1/K)\\) and FISTA achieves \\(O(1/K^2)\\) instead of \\(O(1/\\sqrt{K})\\). Why does this not violate black-box nonsmooth lower bounds?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · ISTA & FISTA Rates",
  "quiz": {
   "choices": [
    "Because \\(\\lambda\\|w\\|_1\\) is actually differentiable everywhere once \\(w_k\\) is close to \\(w^\\star\\).",
    "Because ISTA/FISTA exploit <strong>composite structure</strong>: they linearize only the \\(L\\)-smooth term \\(f\\) and solve the nonsmooth \\(\\lambda\\|w\\|_1\\) term <strong>exactly</strong> via \\(\\operatorname{prox}\\) instead of taking subgradients!",
    "Because ISTA uses a diminishing step size \\(\\eta_k = 1/\\sqrt{k}\\) whereas subgradient descent uses a constant step."
   ],
   "correct": 1,
   "rationale": "Black-box nonsmooth lower bounds (\\(\\Omega(1/\\sqrt{K})\\)) assume access only to arbitrary subgradients of \\(\\phi\\). Proximal gradient uses a <strong>stronger oracle</strong> (\\(\\nabla f\\) + exact \\(\\operatorname{prox}_{\\eta r}\\)), keeping \\(\\eta = 1/L\\) constant and inheriting smooth \\(O(1/K)\\) / \\(O(1/K^2)\\) rates!",
   "feedback": [
    "False — \\(\\|w\\|_1\\) is <em>nondifferentiable</em> precisely at the sparse optimum where coordinates equal \\(0\\)!",
    "",
    "Reversed: subgradient descent needs diminishing \\(\\eta_k \\propto 1/\\sqrt{k}\\), whereas ISTA/FISTA use constant step \\(\\eta = 1/L\\)!"
   ]
  }
 },
 {
  "id": "l12-lasso-worked",
  "title": "Worked 2D LASSO Path & Exact Sparsity Thresholds",
  "body": "<p>Consider orthogonal-feature LASSO: \\(\\min_{w\\in\\mathbb{R}^2}\\; \\frac{1}{2}(w_1 - 3)^2 + \\frac{1}{2}(w_2 - 0.8)^2 + \\lambda(|w_1| + |w_2|)\\).</p>\n<p>By coordinate-wise soft-thresholding, the exact optimum is \\(w^\\star(\\lambda) = \\bigl(\\mathcal{S}_\\lambda(3),\\, \\mathcal{S}_\\lambda(0.8)\\bigr)^\\top\\):</p>\n<ul><li><strong>\\(0 \\le \\lambda &lt; 0.8\\):</strong> both features active — \\(w_1^\\star = 3 - \\lambda\\), \\(w_2^\\star = 0.8 - \\lambda\\).</li><li><strong>\\(0.8 \\le \\lambda &lt; 3.0\\):</strong> <strong>exact feature selection!</strong> \\(w_2^\\star = \\mathbf{0}\\) identically while \\(w_1^\\star = 3 - \\lambda &gt; 0\\).</li><li><strong>\\(\\lambda \\ge 3.0\\):</strong> all weights vanish (\\(w^\\star = (0, 0)^\\top\\)).</li></ul>\n<p><strong>General \\(\\lambda_{\\max}\\) rule for \\(\\min_w \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\lambda\\|w\\|_1\\):</strong> \\[w^\\star = 0 \\;\\Longleftrightarrow\\; 0 \\in -\\frac{1}{n}X^\\top y + \\lambda[-1, 1]^d \\;\\Longleftrightarrow\\; \\lambda \\;\\ge\\; \\lambda_{\\max} := \\frac{1}{n}\\|X^\\top y\\|_\\infty.\\]</p>\n<p><strong>Contrast with Ridge (\\(\\frac{\\lambda}{2}\\|w\\|_2^2\\)):</strong> \\(w_j^{\\text{Ridge}}(\\lambda) = \\frac{c_j}{1+\\lambda}\\) shrinks smoothly toward \\(0\\) but <strong>never equals \\(0\\)</strong> for any finite \\(\\lambda\\)!</p>",
  "bottom": "",
  "layout": "proof",
  "section": "4 · LASSO Sparsity Geometry"
 },
 {
  "id": "l12-fig-regpath",
  "title": "3-Feature LASSO Regularization Path vs. Smooth Ridge Decay",
  "body": "<p>Drag \\(\\lambda\\) from \\(0\\) to \\(2.8\\): LASSO eliminates features to <strong>exact zero</strong> one by one until \\(\\lambda_{\\max} = 2.6\\), while dashed Ridge stays strictly nonzero!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "4 · Interactive Visualization",
  "figure": "lasso-reg-path"
 },
 {
  "id": "l12-pgd-bridge",
  "title": "Special Case r = I(S): Projected Gradient Descent (PGD)",
  "body": "<p>Setting \\(r(w) = I_S(w)\\) for a closed convex constraint set \\(S \\subseteq \\mathbb{R}^d\\) yields <strong>Projected Gradient Descent</strong>: \\[w_{k+1} = \\Pi_S\\bigl(w_k - \\eta \\nabla f(w_k)\\bigr), \\qquad \\Pi_S(z) := \\operatorname*{argmin}_{w \\in S} \\|w - z\\|_2.\\]</p>\n<ul><li><strong>Recovers Lecture 6 boundary optimality!</strong> The fixed-point theorem \\(w^\\star = \\Pi_S(w^\\star - \\eta\\nabla f(w^\\star))\\) becomes: \\[-\\nabla f(w^\\star) \\in \\partial I_S(w^\\star) = N_S(w^\\star) \\;\\Longleftrightarrow\\; \\nabla f(w^\\star)^\\top(w - w^\\star) \\ge 0 \\quad \\forall w \\in S.\\]</li><li><strong>Same free guarantees:</strong> PGD inherits ISTA&#x27;s <strong>\\(O(1/K)\\)</strong> rate (linear when \\(f\\) is \\(\\mu\\)-strongly convex) and FISTA&#x27;s <strong>\\(O(1/K^2)\\)</strong> accelerated rate!</li><li><strong>Cheap closed-form projections \\(\\Pi_S(z)\\):</strong></li><li>Nonnegative orthant \\(\\mathbb{R}_+^d\\): \\(\\max(z, 0)\\) · Box \\([l, u]\\): \\(\\operatorname{clip}(z, l, u)\\) · \\(\\ell_2\\) ball \\(\\|w\\|_2 \\le R\\): \\(\\frac{R}{\\max(R, \\|z\\|_2)}z\\) · Simplex \\(\\Delta_d\\): \\(O(d\\log d)\\).</li><li><strong>Preview of Unit 4:</strong> What if \\(S = \\{w : g_i(w) \\le 0\\}\\) is defined by general nonlinear constraints whose projection \\(\\Pi_S\\) has <em>no</em> closed form? That is why we need <strong>KKT conditions &amp; duality</strong> after the Midterm!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "4 · Constrained Bridge"
 },
 {
  "id": "l12-quiz3",
  "title": "Quiz 3: Finding the Exact Zero-Solution Threshold λₘₐₓ",
  "body": "<p>For LASSO \\(\\min_{w\\in\\mathbb{R}^2}\\; \\frac{1}{2n}\\|X w - y\\|_2^2 + \\lambda\\|w\\|_1\\), suppose \\(\\frac{1}{n}X^\\top y = (2.4,\\, -1.5)^\\top\\). What is the <strong>smallest</strong> \\(\\lambda\\) for which the exact minimizer is \\(w^\\star = (0, 0)^\\top\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · LASSO Sparsity Threshold",
  "quiz": {
   "choices": [
    "\\(\\lambda_{\\max} = 1.5\\) (the smaller correlation magnitude).",
    "\\(\\lambda_{\\max} = 2.4\\) (since \\(0 \\in -\\frac{1}{n}X^\\top y + \\lambda[-1,1]^2 \\iff \\lambda \\ge \\|\\frac{1}{n}X^\\top y\\|_\\infty = 2.4\\)).",
    "\\(\\lambda_{\\max} = \\sqrt{2.4^2 + 1.5^2} \\approx 2.83\\) (the Euclidean norm of \\(\\frac{1}{n}X^\\top y\\))."
   ],
   "correct": 1,
   "rationale": "At \\(w = 0\\), \\(\\nabla f(0) = -\\frac{1}{n}X^\\top y = (-2.4,\\, 1.5)^\\top\\) and \\(\\partial(\\lambda\\|0\\|_1) = [-\\lambda, \\lambda]^2\\). Hence \\(0 \\in \\nabla f(0) + [-\\lambda, \\lambda]^2 \\iff \\lambda \\ge \\max(|2.4|, |-1.5|) = 2.4\\)!",
   "feedback": [
    "At \\(\\lambda = 1.5\\), coordinate \\(1\\) still has \\(|-2.4| &gt; 1.5\\), so \\(w_1^\\star &gt; 0\\) remains active.",
    "",
    "The dual norm of \\(\\|\\cdot\\|_1\\) is the <strong>\\(\\ell_\\infty\\) norm</strong> \\(\\max_j |c_j|\\), not the Euclidean \\(\\ell_2\\) norm!"
   ]
  }
 },
 {
  "id": "l12-summary",
  "title": "Summary, Readings & Midterm Preview",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Key Takeaways</h3>\n    <ul>\n      <li><strong>Composite splitting:</strong> linearize smooth \\(f\\), keep nonsmooth \\(r\\) exact \\(\\implies\\) \\(w_{k+1} = \\operatorname{prox}_{\\eta r}(w_k - \\eta\\nabla f(w_k))\\).</li>\n      <li><strong>Grand unification:</strong> \\(r=0 \\to\\) GD, \\(r=I_S \\to\\) Projected GD, \\(r=\\lambda\\|w\\|_1 \\to\\) ISTA (soft-thresholding).</li>\n      <li><strong>Optimal rates:</strong> ISTA hits <strong>\\(O(1/K)\\)</strong> and FISTA hits <strong>\\(O(1/K^2)\\)</strong> while delivering exact sparsity at every step!</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Readings &amp; Upcoming Schedule</h3>\n    <ul>\n      <li><strong>Primary:</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §5.1 (3 pp, ISTA &amp; FISTA).</li>\n      <li><strong>Optional:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §6.1 (Proximal gradient analysis).</li>\n      <li><strong>Next week:</strong> <em>Meeting 13 (Tue Mar 2)</em> Midterm Review · <em>Meeting 14 (Thu Mar 4)</em> <strong>Midterm Exam</strong> (Units 1–2)! <em>(See <strong>Appendix B</strong> at the end of the slides for the Unit 2 Solver Guide &amp; Midterm Checklist.)</em></li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Self-study check:</strong> Starting at \\(w_0 = (0, 0)^\\top\\) on \\(f(w) = \\frac{1}{2}(w_1 - 3)^2 + \\frac{1}{2}(w_2 - 0.8)^2\\), \\(r(w) = \\|w\\|_1\\) (\\(L = 1, \\eta = 1\\)), compute \\(w_1\\) in 1 ISTA step!</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>\\(\\nabla f(0) = (-3, -0.8)^\\top \\implies z_0 = w_0 - \\nabla f(0) = (3, 0.8)^\\top\\). Soft-thresholding with \\(\\eta\\lambda = 1\\): <strong>\\(w_1 = (\\mathcal{S}_1(3),\\, \\mathcal{S}_1(0.8))^\\top = (2,\\, 0)^\\top = w^\\star\\)</strong> in 1 exact step!</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Summary & Unit 2 Wrap-Up"
 },
 {
  "id": "l12-app-ista-proof",
  "title": "Appendix A: Proof of ISTA’s O(1/K) Convergence Rate",
  "body": "<p>Let \\(\\eta = \\frac{1}{L}\\), \\(w^+ := \\operatorname{prox}_{\\eta r}(w - \\eta\\nabla f(w))\\), and \\(G := \\frac{1}{\\eta}(w - w^+)\\), so \\(w^+ = w - \\eta G\\).</p>\n<ol><li><strong>Proximal optimality &amp; convex underestimators:</strong> By prox optimality, \\(G - \\nabla f(w) \\in \\partial r(w^+)\\). For any \\(u \\in \\mathbb{R}^d\\): \\[f(w) \\;\\overset{\\text{convex } f}{\\le}\\; f(u) + \\nabla f(w)^\\top(w - u), \\qquad r(w^+) \\;\\overset{\\text{convex } r}{\\le}\\; r(u) + (G - \\nabla f(w))^\\top(w^+ - u).\\]</li><li><strong>Smooth Descent Lemma on \\(f\\) (at \\(\\eta = 1/L\\)):</strong> \\(f(w^+) \\overset{\\text{Descent}}{\\le} f(w) - \\eta\\nabla f(w)^\\top G + \\frac{\\eta}{2}\\|G\\|_2^2\\).</li><li><strong>Key proximal-gradient inequality:</strong> Adding all three cancels \\(\\nabla f(w)\\) identically! \\[\\phi(w^+) \\;\\le\\; \\phi(u) + G^\\top(w - u) - \\frac{\\eta}{2}\\|G\\|_2^2 \\qquad \\forall u \\in \\mathbb{R}^d.\\] - Plugging \\(u = w\\) gives monotone descent \\(\\phi(w_{k+1}) \\le \\phi(w_k) - \\frac{\\eta}{2}\\|G_k\\|_2^2\\). - Plugging \\(u = w^\\star\\) and using Lecture 9&#x27;s distance identity \\(G_k^\\top(w_k - w^\\star) - \\frac{\\eta}{2}\\|G_k\\|_2^2 = \\frac{1}{2\\eta}\\bigl(\\|w_k - w^\\star\\|_2^2 - \\|w_{k+1} - w^\\star\\|_2^2\\bigr)\\): \\[K\\bigl(\\phi(w_K) - \\phi(w^\\star)\\bigr) \\;\\overset{\\text{monotone}}{\\le}\\; \\sum_{k=0}^{K-1}\\bigl(\\phi(w_{k+1}) - \\phi(w^\\star)\\bigr) \\;\\overset{\\text{telescope}}{\\le}\\; \\frac{1}{2\\eta}\\|w_0 - w^\\star\\|_2^2 = \\frac{L}{2}\\|w_0 - w^\\star\\|_2^2. \\quad \\square\\]</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · ISTA Convergence Proof (Drusvyatskiy §6.1.1)",
  "compact": true
 },
 {
  "id": "l12-app-matrix",
  "title": "Appendix B: Unit 2 Solver Guide & Midterm Checklist",
  "body": "<table><thead><tr><th style=\"text-align:left\">Problem Structure</th><th style=\"text-align:left\">Recommended Solver</th><th style=\"text-align:left\">Complexity / Rate</th><th style=\"text-align:left\">Lecture</th></tr></thead><tbody><tr><td style=\"text-align:left\">Smooth convex / nonconvex, huge \\(d\\)</td><td style=\"text-align:left\"><strong>GD + Armijo</strong> / <strong>Nesterov AGD</strong></td><td style=\"text-align:left\">\\(O(1/K)\\) / \\(O(1/K^2)\\); \\(\\kappa \\to \\sqrt{\\kappa}\\)</td><td style=\"text-align:left\">L8–L9</td></tr><tr><td style=\"text-align:left\">Smooth, medium \\(d\\) (\\(\\lesssim 10^3\\)), high accuracy</td><td style=\"text-align:left\"><strong>Damped / LM Newton</strong></td><td style=\"text-align:left\"><strong>Quadratic</strong> (\\(e_k^2\\)), \\(O(d^3)\\)/step</td><td style=\"text-align:left\">L10</td></tr><tr><td style=\"text-align:left\">Smooth, \\(d \\sim 10^3\\text{--}10^6\\), gradients only</td><td style=\"text-align:left\"><strong>BFGS / L-BFGS</strong> + Wolfe</td><td style=\"text-align:left\"><strong>Superlinear</strong> (\\(O(d^2)\\) / \\(O(md)\\))</td><td style=\"text-align:left\">L10</td></tr><tr><td style=\"text-align:left\">Large sparse SPD linear system \\(Qw = b\\)</td><td style=\"text-align:left\"><strong>Linear CG / PCG</strong></td><td style=\"text-align:left\">\\(\\min(d, \\sqrt{\\kappa}\\ln\\frac{2}{\\varepsilon})\\), \\(O(\\text{nnz})\\)</td><td style=\"text-align:left\">L11</td></tr><tr><td style=\"text-align:left\">Composite smooth \\(f\\) + simple nonsmooth \\(r\\)</td><td style=\"text-align:left\"><strong>ISTA / FISTA / PGD</strong></td><td style=\"text-align:left\"><strong>\\(O(1/K)\\) / \\(O(1/K^2)\\)</strong>, exact sparsity</td><td style=\"text-align:left\">L12</td></tr></tbody></table>\n<p><strong>Midterm Exam Checklist (Units 1 &amp; 2 · Thu Mar 4):</strong></p>\n<ul><li><strong>Unit 1 (L1–L7):</strong> Local/global minimizers, convexity &amp; Weierstrass/coercivity, projections &amp; separating hyperplanes, Hessian PSD &amp; strong convexity (\\(\\mu\\), PL bound), subgradients of \\(\\ell_1\\)/hinge, FONC/SONC/SOSC.</li><li><strong>Unit 2 (L8–L12):</strong> \\(L\\)-smoothness &amp; Descent Lemma, Armijo/Wolfe, GD &amp; AGD rates + \\(\\Omega(\\sqrt{\\kappa})\\) lower bound, Newton damping &amp; BFGS secant/SPD, \\(Q\\)-conjugacy &amp; 2D CG hand calculation, prox operators &amp; ISTA/FISTA.</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Unit 2 Synthesis & Midterm Prep",
  "compact": true
 }
];
