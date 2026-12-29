const course={"title": "Differentiability, Curvature & Hessian Tests", "number": "05", "filename": "lecture-05.ipynb"};
const lecture=[
 {
  "id": "l05-title",
  "title": "Lecture 5 — Differentiability, Curvature & Hessian Tests",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 5 — Differentiability,<br>Curvature &amp; Hessian Tests</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Taylor Expansions, First-Order Convexity, PSD Hessians &amp; Correlated Least Squares</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Readings:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §1.6–1.7, §3.1 &nbsp;·&nbsp; <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §3.1.3–3.1.4 &nbsp;·&nbsp; <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> App. A.1–A.2</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l05-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Calculus</span>\n    <h3>Gradients &amp; Taylor</h3>\n    <p>Directional derivatives, first- and second-order Taylor expansions in \\(\\mathbb{R}^d\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · First Order</span>\n    <h3>Tangent &amp; Monotonicity</h3>\n    <p>Global tangent underestimator \\(f(y) \\ge f(w) + \\nabla f(w)^\\top(y-w)\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Second Order</span>\n    <h3>PSD Matrices &amp; Hessians</h3>\n    <p>Eigenvalue tests, \\(\\nabla^2 f \\succeq 0\\), and the \\(w^4\\) strict-convexity pitfall.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · ML Curvature</span>\n    <h3>Least Squares &amp; Logistic</h3>\n    <p>Correlated features (\\(\\ker(X)\\ne\\{0\\}\\)), Ridge eigenvalue shift, and logistic Hessians.</p>\n  </div>\n</div>\n<blockquote><p>Goal: certify convexity via first- and second-order tests, and interpret Hessian eigenvalues on least-squares and logistic-regression losses.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 5 · Outline"
 },
 {
  "id": "l05-taylor",
  "title": "Directional Derivatives and Taylor Expansions",
  "body": "<p>Let \\(f : S \\to \\mathbb{R}\\) on open \\(S \\subseteq \\mathbb{R}^d\\), \\(w \\in S\\), and direction \\(d \\in \\mathbb{R}^d\\):</p>\n<ul><li><strong>Directional derivative:</strong> \\(f'(w; d) := \\lim_{t \\downarrow 0} \\dfrac{f(w + td) - f(w)}{t}\\). If \\(f \\in C^1\\), then \\(f'(w; d) = \\nabla f(w)^\\top d\\).</li><li><strong>First-order Taylor (\\(f \\in C^1\\)):</strong> For \\(w + d \\in S\\), \\(\\exists\\, \\xi\\) on the segment \\([w, w+d]\\) with \\[f(w + d) = f(w) + \\nabla f(\\xi)^\\top d = f(w) + \\nabla f(w)^\\top d + o(\\|d\\|_2).\\]</li><li><strong>Second-order Taylor (\\(f \\in C^2\\), symmetric Hessian \\(\\nabla^2 f(w) = [\\partial^2 f / \\partial w_i \\partial w_j]\\)):</strong> \\[f(w + d) = f(w) + \\nabla f(w)^\\top d + \\tfrac{1}{2} d^\\top \\nabla^2 f(\\xi)\\, d \\qquad (\\xi \\in [w, w+d]).\\]</li></ul>\n<blockquote><p>Along any line \\(g(t) = f(w + td)\\), the chain rule reduces multivariable curvature to 1D calculus: \\(g'(t) = \\nabla f(w+td)^\\top d\\) and \\(g''(t) = d^\\top \\nabla^2 f(w+td)\\, d\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Multivariable Calculus · Foundations"
 },
 {
  "id": "l05-first-order",
  "title": "First-Order Characterizations of Convexity",
  "body": "<p><strong>Theorem (First-Order Convexity).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be open and convex, and let \\(f \\in C^1(S)\\). The following three statements are equivalent:</p>\n<ol><li>\\(f\\) is <strong>convex</strong> on \\(S\\).</li><li><strong>Global tangent underestimator:</strong> \\[f(y) \\ge f(w) + \\nabla f(w)^\\top(y - w) \\qquad \\forall\\, w, y \\in S.\\]</li><li><strong>Gradient monotonicity:</strong> \\[\\bigl(\\nabla f(y) - \\nabla f(w)\\bigr)^\\top(y - w) \\ge 0 \\qquad \\forall\\, w, y \\in S.\\]</li></ol>\n<ul><li><strong>Strict convexity:</strong> Replace \\(\\ge\\) with strict \\(&gt;\\) for all \\(y \\ne w\\) in (2) or (3).</li><li><strong>Immediate optimality payoff:</strong> If \\(f\\) is convex and \\(\\nabla f(w^\\star) = 0\\), then (2) immediately gives \\(f(y) \\ge f(w^\\star)\\;\\forall y \\in S\\) (\\(w^\\star\\) is globally optimal in one line!).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Differentiable Convexity · First Order"
 },
 {
  "id": "l05-first-order-proof",
  "title": "Proof of the Global Tangent Underestimator",
  "body": "<ul><li><strong>\\((1) \\implies (2)\\):</strong> Assume \\(f\\) is convex. For any \\(w, y \\in S\\) and \\(\\lambda \\in (0, 1)\\), \\[f\\bigl(w + \\lambda(y - w)\\bigr) \\le (1-\\lambda)f(w) + \\lambda f(y) \\;\\implies\\; \\frac{f(w + \\lambda(y-w)) - f(w)}{\\lambda} \\le f(y) - f(w).\\] Letting \\(\\lambda \\downarrow 0\\) yields \\(\\nabla f(w)^\\top(y - w) \\le f(y) - f(w)\\).</li></ul>\n<blockquote><p><strong>\\((2) \\implies (1)\\):</strong> Let \\(w_1, w_2 \\in S\\), \\(\\lambda \\in [0,1]\\), and set \\(w_\\lambda = (1-\\lambda)w_1 + \\lambda w_2\\). Apply inequality (2) twice—anchored at \\(w = w_\\lambda\\)—to prove \\(f(w_\\lambda) \\le (1-\\lambda)f(w_1) + \\lambda f(w_2)\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Apply (2) at base point \\(w_\\lambda\\) to \\(y = w_1\\) and \\(y = w_2\\): \\[f(w_1) \\ge f(w_\\lambda) + \\nabla f(w_\\lambda)^\\top(w_1 - w_\\lambda), \\qquad f(w_2) \\ge f(w_\\lambda) + \\nabla f(w_\\lambda)^\\top(w_2 - w_\\lambda).\\] Multiply the first by \\((1-\\lambda) \\ge 0\\), the second by \\(\\lambda \\ge 0\\), and add: since \\((1-\\lambda)(w_1 - w_\\lambda) + \\lambda(w_2 - w_\\lambda) = 0\\), the gradient terms cancel, leaving \\((1-\\lambda)f(w_1) + \\lambda f(w_2) \\ge f(w_\\lambda)\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Differentiable Convexity · Worked Proof"
 },
 {
  "id": "l05-tangent-viz",
  "title": "Testing the Global Tangent Underestimator",
  "body": "<p>Switch between convex and nonconvex functions and drag anchor \\(w_0\\) and probe \\(y\\): check whether \\(f(y) \\ge T_{w_0}(y) = f(w_0) + f'(w_0)(y - w_0)\\) everywhere.</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Differentiable Convexity · Interactive Test",
  "figure": "tangent-underestimator"
 },
 {
  "id": "l05-quiz-1",
  "title": "Quiz 1: Tangent Inequality & Gradient Monotonicity",
  "body": "<p>Let \\(f \\in C^1(\\mathbb{R}^d)\\) be convex. If \\(\\nabla f(w^\\star) = 0\\), what does the first-order convexity inequality immediately imply?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · First-Order Convexity",
  "quiz": {
   "choices": [
    "\\(w^\\star\\) is a local minimizer, but we still need the Hessian to check global optimality.",
    "\\(f(y) \\ge f(w^\\star)\\) for every \\(y \\in \\mathbb{R}^d\\), so \\(w^\\star\\) is immediately a <strong>global minimizer</strong>.",
    "\\(w^\\star\\) is necessarily the <strong>unique</strong> global minimizer of \\(f\\)."
   ],
   "correct": 1,
   "rationale": "Plugging \\(\\nabla f(w^\\star) = 0\\) into \\(f(y) \\ge f(w^\\star) + \\nabla f(w^\\star)^\\top(y - w^\\star)\\) directly gives \\(f(y) \\ge f(w^\\star)\\) for all \\(y \\in \\mathbb{R}^d\\).",
   "feedback": [
    "No Hessian is needed for global optimality of a convex function—first-order stationarity is already globally sufficient!",
    "",
    "Uniqueness requires <em>strict</em> convexity; e.g., \\(f(w_1, w_2) = w_1^2\\) has \\(\\nabla f = 0\\) along the entire \\(w_2\\)-axis."
   ]
  }
 },
 {
  "id": "l05-psd",
  "title": "Positive Semidefinite (PSD) and Positive Definite (PD) Matrices",
  "body": "<p>Let \\(H = H^\\top \\in \\mathbb{R}^{d\\times d}\\) be a symmetric matrix (all eigenvalues \\(\\lambda_1, \\dots, \\lambda_d\\) are real).</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>PSD (\\(H \\succeq 0\\))</h3>\n    <ul>\n      <li>\\(d^\\top H d \\ge 0\\) for all \\(d \\in \\mathbb{R}^d\\).</li>\n      <li>\\(\\iff \\lambda_{\\min}(H) \\ge 0\\) (all eigenvalues \\(\\ge 0\\)).</li>\n      <li>\\(2\\times 2\\) test: \\(a \\ge 0,\\; c \\ge 0,\\; ac - b^2 \\ge 0\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>PD (\\(H \\succ 0\\))</h3>\n    <ul>\n      <li>\\(d^\\top H d &gt; 0\\) for all \\(d \\ne 0\\).</li>\n      <li>\\(\\iff \\lambda_{\\min}(H) &gt; 0\\) (all eigenvalues \\(&gt; 0\\)).</li>\n      <li>\\(2\\times 2\\) test: \\(a &gt; 0\\) and \\(ac - b^2 &gt; 0\\).</li>\n    </ul>\n  </div>\n</div>\n<ul><li><strong>Gram matrices are ALWAYS PSD:</strong> For any matrix \\(X \\in \\mathbb{R}^{n\\times d}\\), \\[d^\\top (X^\\top X) d = \\|Xd\\|_2^2 \\ge 0 \\quad \\forall\\, d \\in \\mathbb{R}^d,\\] with \\(X^\\top X \\succ 0 \\iff \\ker(X) = \\{0\\}\\) (columns of \\(X\\) are linearly independent!).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Linear Algebra · Curvature Matrices"
 },
 {
  "id": "l05-second-order",
  "title": "Second-Order (Hessian) Characterization of Convexity",
  "body": "<p><strong>Theorem (Second-Order Convexity).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be open and convex, and let \\(f \\in C^2(S)\\).</p>\n<ol><li><strong>Convexity (iff):</strong> \\[f \\text{ is convex on } S \\quad \\Longleftrightarrow \\quad \\nabla^2 f(w) \\succeq 0 \\quad \\forall\\, w \\in S.\\]</li><li><strong>Strict convexity (sufficient only!):</strong> \\[\\nabla^2 f(w) \\succ 0 \\quad \\forall\\, w \\in S \\quad \\Longrightarrow \\quad f \\text{ is strictly convex on } S.\\]</li></ol>\n<p><strong>Classic converse failure:</strong> Consider \\(f(w) = w^4\\) on \\(\\mathbb{R}\\).</p>\n<ul><li>\\(f\\) is <strong>strictly convex</strong> on \\(\\mathbb{R}\\) (\\(f''(w) = 12w^2 &gt; 0\\) for \\(w \\ne 0\\), so \\(f'\\) is strictly increasing!).</li><li>Yet at \\(w = 0\\), \\(f''(0) = 0\\) (NOT strictly positive definite!).</li></ul>\n<blockquote><p>Summary: \\(\\nabla^2 f \\succ 0 \\implies \\text{strictly convex} \\implies \\text{convex} \\iff \\nabla^2 f \\succeq 0\\).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Differentiable Convexity · Second Order"
 },
 {
  "id": "l05-second-order-proof",
  "title": "Proof of the Second-Order Hessian Characterization",
  "body": "<ul><li><strong>(\\(\\Longleftarrow\\)) \\(\\nabla^2 f \\succeq 0 \\implies f\\) convex:</strong> For any \\(w, y \\in S\\), second-order Taylor gives \\(\\xi \\in [w, y]\\) such that \\[f(y) = f(w) + \\nabla f(w)^\\top(y - w) + \\underbrace{\\tfrac{1}{2}(y - w)^\\top \\nabla^2 f(\\xi)(y - w)}_{\\ge\\, 0 \\text{ since } \\nabla^2 f(\\xi) \\succeq 0} \\ge f(w) + \\nabla f(w)^\\top(y - w).\\] By the First-Order Theorem, \\(f\\) is convex! (And if \\(\\nabla^2 f \\succ 0\\), the remainder is strictly \\(&gt; 0\\) for \\(y \\ne w \\implies\\) strictly convex.)</li></ul>\n<blockquote><p><strong>(\\(\\implies\\)) \\(f\\) convex \\(\\implies \\nabla^2 f(w) \\succeq 0\\):</strong> Fix \\(w \\in S\\) and any direction \\(d \\in \\mathbb{R}^d\\). Use \\(f(w + td) \\ge f(w) + t\\nabla f(w)^\\top d\\) and Taylor&#x27;s expansion as \\(t \\downarrow 0\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>For small \\(t &gt; 0\\) with \\(w + td \\in S\\), first-order convexity gives \\(f(w + td) - f(w) - t\\nabla f(w)^\\top d \\ge 0\\). Dividing the second-order Taylor expansion by \\(\\frac{t^2}{2} &gt; 0\\): \\[0 \\le \\frac{f(w + td) - f(w) - t\\nabla f(w)^\\top d}{t^2 / 2} = d^\\top \\nabla^2 f(\\xi_t)\\, d \\xrightarrow{t \\downarrow 0} d^\\top \\nabla^2 f(w)\\, d\\] by continuity of \\(\\nabla^2 f\\). Since \\(d \\in \\mathbb{R}^d\\) was arbitrary, \\(\\nabla^2 f(w) \\succeq 0\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Differentiable Convexity · Worked Proof"
 },
 {
  "id": "l05-quad-viz",
  "title": "Hessian Eigenvalues and 2D Quadratic Geometry",
  "body": "<p>Adjust the symmetric Hessian \\(H = \\begin{bmatrix}a &amp; b \\\\ b &amp; c\\end{bmatrix}\\) for \\(f(w) = \\tfrac{1}{2}w^\\top H w\\) to connect eigenvalues \\((\\lambda_1, \\lambda_2)\\) with bowl, valley, and saddle contours.</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Curvature · Interactive 2D Quadratics",
  "figure": "quadratic-curvature"
 },
 {
  "id": "l05-quiz-2",
  "title": "Quiz 2: Hessian Positivity and the w⁴ Counterexample",
  "body": "<p>Let \\(H(w) = \\nabla^2 f(w)\\) for \\(f \\in C^2(\\mathbb{R}^d)\\). Which statement is <strong>true</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Second-Order Hessian Test",
  "quiz": {
   "choices": [
    "\\(f\\) is strictly convex on \\(\\mathbb{R}^d\\) if and only if \\(\\nabla^2 f(w) \\succ 0\\) for every \\(w \\in \\mathbb{R}^d\\).",
    "\\(f(w) = w_1^2 + 4w_1 w_2 + w_2^2\\) is convex on \\(\\mathbb{R}^2\\) because its diagonal entries are positive.",
    "\\(\\nabla^2 f(w) \\succeq 0\\;\\forall w\\) is both necessary and sufficient for convexity, while \\(\\nabla^2 f(w) \\succ 0\\;\\forall w\\) is sufficient (not necessary) for strict convexity."
   ],
   "correct": 2,
   "rationale": "For \\(C^2\\) functions on \\(\\mathbb{R}^d\\), convexity is equivalent to \\(\\nabla^2 f \\succeq 0\\) everywhere; \\(\\nabla^2 f \\succ 0\\) guarantees strict convexity, but \\(f(w) = w^4\\) shows the converse fails at \\(w = 0\\).",
   "feedback": [
    "Counterexample: \\(f(w) = w^4\\) is strictly convex on \\(\\mathbb{R}\\), yet \\(f''(0) = 0\\).",
    "Its Hessian \\(\\begin{bmatrix}2 &amp; 4 \\\\ 4 &amp; 2\\end{bmatrix}\\) has determinant \\(4 - 16 = -12 &lt; 0\\) (eigenvalues \\(6, -2\\)), so it is an indefinite saddle!",
    ""
   ]
  }
 },
 {
  "id": "l05-collinear",
  "title": "Correlated Features & Nonunique Least-Squares Weights",
  "body": "<p>Consider least squares \\(F_0(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2\\) with <strong>collinear features</strong> \\(x_{i,2} = 2x_{i,1}\\): \\[X = \\begin{bmatrix} 1 &amp; 2 \\\\ -1 &amp; -2 \\end{bmatrix}, \\quad y = \\begin{bmatrix} 3 \\\\ -3 \\end{bmatrix} \\;\\implies\\; F_0(w) = \\tfrac{1}{2}(w_1 + 2w_2 - 3)^2.\\]</p>\n<ul><li><strong>Gradient &amp; Hessian:</strong> \\(\\nabla F_0(w) = \\frac{1}{n}X^\\top(Xw - y)\\) and \\[\\nabla^2 F_0(w) = \\frac{1}{n}X^\\top X = \\begin{bmatrix} 1 &amp; 2 \\\\ 2 &amp; 4 \\end{bmatrix} \\succeq 0 \\quad (\\text{eigenvalues } \\lambda_1 = 5,\\; \\lambda_2 = 0).\\]</li><li><strong>Flat valley:</strong> Every point on the line \\(w_1 + 2w_2 = 3\\) achieves \\(F_0(w) = 0\\) (infinitely many optimal weights along \\(\\ker(X) = \\operatorname{span}\\{(-2, 1)\\}\\)!).</li><li><strong>Ridge fix (\\(F_\\lambda(w) = F_0(w) + \\frac{\\lambda}{2}\\|w\\|_2^2\\), \\(\\lambda &gt; 0\\)):</strong> \\[\\nabla^2 F_\\lambda(w) = \\frac{1}{n}X^\\top X + \\lambda I \\;\\implies\\; \\text{eigenvalues } 5 + \\lambda,\\; \\lambda &gt; 0, \\qquad w^\\star(\\lambda) = \\frac{3}{5 + \\lambda}(1, 2).\\]</li></ul>\n<blockquote><p>Ridge shifts the <strong>entire Hessian spectrum</strong> upward by \\(+\\lambda\\), collapsing the flat valley into a strictly convex bowl with a unique minimizer!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Application · Rank-Deficient Least Squares"
 },
 {
  "id": "l05-collinear-viz",
  "title": "From Rank-Deficient Valley to Ridge Bowl",
  "body": "<p>Drag \\(\\lambda \\in [0, 2]\\) on \\(F_\\lambda(w) = \\tfrac{1}{2}(w_1 + 2w_2 - 3)^2 + \\tfrac{\\lambda}{2}(w_1^2 + w_2^2)\\): watch parallel valley contours close into strictly convex ellipses around \\(w^\\star(\\lambda) = \\frac{3}{5+\\lambda}(1, 2)\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "ML Application · Interactive Conditioning",
  "figure": "collinear-ridge"
 },
 {
  "id": "l05-logreg-hessian",
  "title": "Computing the Hessian of Binary Logistic Regression",
  "body": "<p>For \\(L(w) = \\frac{1}{n}\\sum_{i=1}^n \\log(1 + e^{-y_i w^\\top x_i})\\), let \\(p_i(w) = \\sigma(y_i w^\\top x_i) = \\frac{1}{1 + e^{-y_i w^\\top x_i}} \\in (0, 1)\\).</p>\n<ul><li><strong>Gradient:</strong> \\[\\nabla L(w) = -\\frac{1}{n}\\sum_{i=1}^n \\bigl(1 - p_i(w)\\bigr) y_i x_i.\\]</li><li><strong>Hessian:</strong> Using \\(\\frac{d}{du}\\sigma(u) = \\sigma(u)(1-\\sigma(u))\\) and \\(y_i^2 = 1\\), \\[\\nabla^2 L(w) = \\frac{1}{n}\\sum_{i=1}^{n} \\underbrace{p_i(w)\\bigl(1 - p_i(w)\\bigr)}_{&gt;\\, 0}\\; x_i x_i^\\top = \\frac{1}{n} X^\\top D(w) X,\\] where \\(D(w) = \\operatorname{diag}\\bigl(p_i(1 - p_i)\\bigr) \\succ 0\\).</li></ul>\n<blockquote><p><strong>Immediate conclusions:</strong> For every \\(d \\in \\mathbb{R}^d\\), \\(d^\\top \\nabla^2 L(w) d = \\frac{1}{n}\\sum_i p_i(1-p_i)(x_i^\\top d)^2 \\ge 0\\) (always convex!), and \\(L\\) is <strong>strictly convex</strong> whenever \\(\\operatorname{rank}(X) = d\\)—yet notice \\(p_i(1-p_i) \\to 0\\) as \\(|w^\\top x_i| \\to \\infty\\), so \\(\\lambda_{\\min}(\\nabla^2 L(w)) \\to 0\\) (NOT strongly convex without \\(\\ell_2\\) penalty; Lecture 7!).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Application · Logistic Curvature"
 },
 {
  "id": "l05-recipe",
  "title": "Practical 4-Step Recipe for Checking Convexity",
  "body": "<p>When handed a new objective \\(f(w)\\) in homework, exams, or research, check in order of lowest effort:</p>\n<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">Step 1</span>\n    <h3>Preservation Rules</h3>\n    <p>Nonnegative sums, affine maps \\(f(Xw+b)\\), pointwise \\(\\max\\), and monotone compositions (works even for nonsmooth \\(f\\)!).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">Step 2</span>\n    <h3>1D Restriction</h3>\n    <p>Check \\(g(t) = f(w + td)\\) along every line: \\(f\\) is convex \\(\\iff g''(t) \\ge 0\\) for all \\(w, d, t\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">Step 3</span>\n    <h3>Hessian PSD Test (\\(C^2\\))</h3>\n    <p>Verify \\(d^\\top \\nabla^2 f(w) d \\ge 0\\;\\forall d\\) (factor as \\(X^\\top D X\\), check eigenvalues, or \\(2\\times 2\\) trace/det).</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">Step 4</span>\n    <h3>Disprove Fast</h3>\n    <p>To show <em>nonconvexity</em>, exhibit ONE pair \\((w_1, w_2)\\) violating the chord inequality OR ONE point/direction with \\(d^\\top \\nabla^2 f(w) d &lt; 0\\).</p>\n  </div>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Synthesis · Verification Toolkit"
 },
 {
  "id": "l05-quiz-3",
  "title": "Quiz 3: Collinear Features & Logistic Hessian Eigenvalues",
  "body": "<p>Suppose a feature matrix \\(X \\in \\mathbb{R}^{n\\times d}\\) has two identical columns (\\(x_{i,2} = x_{i,1}\\) for all \\(i\\)). What holds for \\(F_0(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2\\) and Ridge \\(F_\\lambda(w) = F_0(w) + \\frac{\\lambda}{2}\\|w\\|_2^2\\) (\\(\\lambda &gt; 0\\))?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · ML Curvature",
  "quiz": {
   "choices": [
    "\\(F_0\\) is nonconvex because \\(X^\\top X\\) is singular.",
    "\\(F_0\\) is convex with \\(\\lambda_{\\min}(\\nabla^2 F_0) = 0\\) (nonunique minimizers along \\(w_1 + w_2 = \\text{const}\\)), whereas \\(\\lambda_{\\min}(\\nabla^2 F_\\lambda) = \\lambda &gt; 0\\) guarantees a unique minimizer.",
    "Both \\(F_0\\) and \\(F_\\lambda\\) have \\(\\lambda_{\\min} = 0\\) because \\(\\lambda I\\) does not change zero eigenvalues."
   ],
   "correct": 1,
   "rationale": "\\(\\frac{1}{n}X^\\top X\\) is always PSD even when singular, with zero eigenvalue along \\((1, -1, 0, \\dots)^\\top \\in \\ker(X)\\); adding \\(\\lambda I\\) shifts every eigenvalue by \\(+\\lambda\\), making \\(\\lambda_{\\min}(\\nabla^2 F_\\lambda) = \\lambda &gt; 0\\).",
   "feedback": [
    "A singular Gram matrix \\(X^\\top X\\) is still positive semidefinite (\\(\\lambda_{\\min} = 0 \\ge 0\\)), so \\(F_0\\) remains convex—just not strictly convex.",
    "",
    "If \\(H v = 0\\), then \\((H + \\lambda I)v = \\lambda v\\), so every zero eigenvalue shifts to \\(+\\lambda &gt; 0\\)."
   ]
  }
 },
 {
  "id": "l05-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 6",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>\\(f\\in C^1\\) convex \\(\\iff f(y) \\ge f(w) + \\nabla f(w)^\\top(y-w) \\iff (\\nabla f(y)-\\nabla f(w))^\\top(y-w) \\ge 0\\).</li>\n      <li>\\(f\\in C^2\\) convex \\(\\iff \\nabla^2 f(w) \\succeq 0\\;\\forall w\\); \\(\\nabla^2 f \\succ 0 \\implies\\) strictly convex (converse fails: \\(w^4\\)).</li>\n      <li>Correlated features cause \\(\\lambda_{\\min}(X^\\top X) = 0\\); Ridge shifts all eigenvalues by \\(+\\lambda &gt; 0\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §1.6–1.7 (derivatives &amp; Taylor) &amp; §3.1</li>\n      <li><a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §3.1.3–3.1.4 (1st &amp; 2nd-order tests)</li>\n      <li><a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a>, App. A.1–A.2 (PSD matrices &amp; derivatives)</li>\n      <li><em>Next meeting (Lecture 6):</em> Nonsmooth losses (hinge &amp; \\(\\ell_1\\)), subgradients &amp; convex-set optimality.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Determine all values of \\(\\alpha \\in \\mathbb{R}\\) for which \\(f(w_1, w_2) = 2w_1^2 + 2\\alpha w_1 w_2 + 8w_2^2\\) is convex (and strictly convex) on \\(\\mathbb{R}^2\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>The Hessian is \\(\\nabla^2 f(w) = \\begin{bmatrix}4 &amp; 2\\alpha \\\\ 2\\alpha &amp; 16\\end{bmatrix}\\). Diagonal entries are positive, and \\(\\det(\\nabla^2 f) = 64 - 4\\alpha^2 = 4(16 - \\alpha^2)\\). Hence \\(f\\) is <strong>convex</strong> iff \\(|\\alpha| \\le 4\\) and <strong>strictly convex</strong> iff \\(|\\alpha| &lt; 4\\).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 5 · Summary & Next Meeting"
 },
 {
  "id": "l05-app-monotone",
  "title": "Appendix A: Proving Gradient Monotonicity ⇔ Convexity",
  "body": "<p>Let \\(f \\in C^1(S)\\) on open convex \\(S \\subseteq \\mathbb{R}^d\\).</p>\n<ul><li><strong>Tangent inequality \\(\\implies\\) Monotonicity:</strong> Add \\(f(y) \\ge f(w) + \\nabla f(w)^\\top(y-w)\\) and \\(f(w) \\ge f(y) + \\nabla f(y)^\\top(w-y)\\). Cancelling \\(f(w)+f(y)\\) yields \\((\\nabla f(y) - \\nabla f(w))^\\top(y - w) \\ge 0\\).</li><li><strong>Monotonicity \\(\\implies\\) Tangent inequality:</strong> Fix \\(w, y \\in S\\) and let \\(g(t) = f(w + t(y-w))\\) on \\([0, 1]\\). By the Fundamental Theorem of Calculus, \\[f(y) - f(w) = \\int_0^1 g'(t)\\,dt = \\int_0^1 \\nabla f\\bigl(w + t(y-w)\\bigr)^\\top(y - w)\\,dt.\\] Since monotonicity at \\(w_t = w + t(y-w)\\) gives \\(\\bigl(\\nabla f(w_t) - \\nabla f(w)\\bigr)^\\top(t(y-w)) \\ge 0\\) for every \\(t \\in (0, 1]\\), dividing by \\(t &gt; 0\\) shows \\(\\nabla f(w_t)^\\top(y-w) \\ge \\nabla f(w)^\\top(y-w)\\). Integrating over \\(t \\in [0, 1]\\) yields \\[f(y) - f(w) \\ge \\int_0^1 \\nabla f(w)^\\top(y-w)\\,dt = \\nabla f(w)^\\top(y-w). \\qquad \\square\\]</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Complete Equivalence Proof"
 },
 {
  "id": "l05-app-lse",
  "title": "Appendix B: Convexity of Log-Sum-Exp via Its Hessian",
  "body": "<p>Softmax cross-entropy (used in multi-class classification and LLM pretraining!) is built from <strong>log-sum-exp</strong>: \\[f(w) = \\log\\!\\left(\\sum_{j=1}^d e^{w_j}\\right), \\qquad w \\in \\mathbb{R}^d.\\]</p>\n<ol><li><strong>Gradient = softmax probabilities:</strong> Letting \\(p_j = \\dfrac{e^{w_j}}{\\sum_k e^{w_k}} &gt; 0\\) (\\(\\sum_j p_j = 1\\)), we have \\(\\nabla f(w) = p\\).</li><li><strong>Hessian:</strong> Differentiating \\(p_i = e^{w_i}/(\\sum_k e^{w_k})\\) gives \\(\\nabla^2 f(w) = \\operatorname{diag}(p) - p p^\\top\\).</li><li><strong>PSD check via variance / Cauchy–Schwarz:</strong> For any \\(d \\in \\mathbb{R}^d\\), \\[d^\\top \\nabla^2 f(w) d = \\sum_{j=1}^d p_j d_j^2 - \\left(\\sum_{j=1}^d p_j d_j\\right)^2 = \\operatorname{Var}_{J \\sim p}(d_J) \\ge 0! \\qquad \\square\\]</li></ol>\n<blockquote><p>Thus log-sum-exp—and hence multi-class cross-entropy for linear models—is <strong>always convex</strong> (with nullspace \\(\\operatorname{span}\\{\\mathbf{1}\\}\\), corresponding to shift invariance \\(f(w + c\\mathbf{1}) = f(w) + c\\))!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Key ML Loss Proof"
 }
];
