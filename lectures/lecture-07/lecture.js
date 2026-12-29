const course={"title": "Strong Convexity & Unconstrained Local Tests", "number": "07", "filename": "lecture-07.ipynb"};
const lecture=[
 {
  "id": "l07-title",
  "title": "Lecture 7 — Strong Convexity & Unconstrained Local Tests",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 7 — Strong Convexity &amp;<br>Unconstrained Local Tests</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Quadratic Growth, Regularized Logistic Loss, FONC / SONC / SOSC, Saddles &amp; Flat Points</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Readings:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §1.8, §3.7 &nbsp;·&nbsp; <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §2.1 &nbsp;·&nbsp; <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §3.4 &nbsp;·&nbsp; <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §9.1.2</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l07-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Strong Convexity</span>\n    <h3>Strict vs. \\(\\mu\\)-Strong</h3>\n    <p>Quadratic lower bounds, \\(\\nabla^2 f \\succeq \\mu I\\), and why \\(w^4\\) has \\(\\mu = 0\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Payoffs</span>\n    <h3>Growth &amp; PL Bound</h3>\n    <p>Guaranteed unique global min, quadratic growth, and \\(\\ell_2\\)-regularized logistic loss.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Nonconvex Tests</span>\n    <h3>FONC, SONC &amp; SOSC</h3>\n    <p>Proving first- and second-order local optimality tests for unconstrained \\(C^2\\) problems.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Classification</span>\n    <h3>Saddles &amp; Flat Points</h3>\n    <p>Classifying 2D stationary points, singular Hessians, and synthesizing all of Unit 1.</p>\n  </div>\n</div>\n<blockquote><p>Goal: distinguish strict from strong convexity, prove FONC/SONC/SOSC, and classify stationary points of smooth nonconvex landscapes.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 7 · Outline"
 },
 {
  "id": "l07-strong-def",
  "title": "Convex vs. Strictly Convex vs. μ-Strongly Convex",
  "body": "<p>A function \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) is <strong>\\(\\mu\\)-strongly convex</strong> (\\(\\mu &gt; 0\\)) if \\(w \\mapsto f(w) - \\tfrac{\\mu}{2}\\|w\\|_2^2\\) is convex.</p>\n<table><thead><tr><th style=\"text-align:left\">Class</th><th style=\"text-align:left\">Defining test (\\(C^2\\))</th><th style=\"text-align:left\">Minimizer existence on \\(\\mathbb{R}^d\\)?</th><th style=\"text-align:left\">Uniqueness?</th><th style=\"text-align:left\">Canonical example</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Convex</strong></td><td style=\"text-align:left\">\\(\\nabla^2 f(w) \\succeq 0\\)</td><td style=\"text-align:left\">Not guaranteed</td><td style=\"text-align:left\">Not guaranteed</td><td style=\"text-align:left\">\\(\\max(0, |w|-1)\\), collinear LS</td></tr><tr><td style=\"text-align:left\"><strong>Strictly convex</strong></td><td style=\"text-align:left\">\\(f(y) &gt; f(w) + \\nabla f(w)^\\top(y-w)\\)</td><td style=\"text-align:left\">Not guaranteed!</td><td style=\"text-align:left\">At most one</td><td style=\"text-align:left\">\\(w^4\\), separable \\(\\log(1+e^{-w})\\)</td></tr><tr><td style=\"text-align:left\"><strong>\\(\\mu\\)-Strongly convex</strong></td><td style=\"text-align:left\">\\(\\nabla^2 f(w) \\succeq \\mu I\\) (\\(\\mu &gt; 0\\))</td><td style=\"text-align:left\"><strong>Always exists!</strong> (coercive)</td><td style=\"text-align:left\"><strong>Always unique!</strong></td><td style=\"text-align:left\">Ridge, \\(L(w) + \\frac{\\lambda}{2}\\|w\\|_2^2\\)</td></tr></tbody></table>\n<blockquote><p><strong>Hierarchy:</strong> \\(\\mu\\)-strongly convex \\(\\implies\\) strictly convex \\(\\implies\\) convex. Neither reverse implication holds (\\(w^4\\) and \\(\\log(1+e^{-w})\\) are strictly convex with \\(\\mu = 0\\)!).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Strong Convexity · Definition & Hierarchy"
 },
 {
  "id": "l07-strong-char",
  "title": "Equivalent Characterizations of μ-Strong Convexity",
  "body": "<p>Applying Lecture 5&#x27;s first- and second-order tests directly to \\(h(w) := f(w) - \\tfrac{\\mu}{2}\\|w\\|_2^2\\) gives three equivalent characterizations (for \\(\\mu &gt; 0\\)):</p>\n<ol><li><strong>Quadratic lower bound (\\(f \\in C^1\\)):</strong> \\[f(y) \\ge f(w) + \\nabla f(w)^\\top(y - w) + \\frac{\\mu}{2}\\|y - w\\|_2^2 \\qquad \\forall\\, w, y \\in \\mathbb{R}^d.\\]</li><li><strong>Strong monotonicity (\\(f \\in C^1\\)):</strong> \\[\\bigl(\\nabla f(y) - \\nabla f(w)\\bigr)^\\top(y - w) \\ge \\mu\\|y - w\\|_2^2 \\qquad \\forall\\, w, y \\in \\mathbb{R}^d.\\]</li><li><strong>Uniformly positive-definite Hessian (\\(f \\in C^2\\)):</strong> \\[\\nabla^2 f(w) \\succeq \\mu I \\;\\Longleftrightarrow\\; \\lambda_{\\min}\\bigl(\\nabla^2 f(w)\\bigr) \\ge \\mu \\qquad \\forall\\, w \\in \\mathbb{R}^d.\\]</li></ol>\n<blockquote><p><strong>Instant ML payoff:</strong> For any convex loss \\(L(w)\\) (including unattained separable logistic loss!), adding \\(\\tfrac{\\lambda}{2}\\|w\\|_2^2\\) (\\(\\lambda &gt; 0\\)) automatically makes \\(L_\\lambda(w)\\) <strong>\\(\\lambda\\)-strongly convex</strong>!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Strong Convexity · Characterizations"
 },
 {
  "id": "l07-strong-payoffs",
  "title": "Existence, Quadratic Growth, and the PL Inequality",
  "body": "<p>If \\(f \\in C^1(\\mathbb{R}^d)\\) is <strong>\\(\\mu\\)-strongly convex</strong> (\\(\\mu &gt; 0\\)), three powerful guarantees follow immediately:</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card\">\n    <h3>1 · Coercive &amp; Unique \\(w^\\star\\)</h3>\n    <p>Setting \\(w=0\\) in the quadratic bound gives \\(f(y) \\ge f(0) - \\|\\nabla f(0)\\|\\|y\\| + \\frac{\\mu}{2}\\|y\\|^2 \\to +\\infty\\), so a <strong>unique global minimizer</strong> \\(w^\\star\\) always exists on any closed convex \\(S\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Quadratic Growth</h3>\n    \\[f(w) - f(w^\\star) \\ge \\frac{\\mu}{2}\\|w - w^\\star\\|_2^2\\]\n    <p>Small objective error automatically guarantees \\(w\\) is close to \\(w^\\star\\)!</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>3 · PL Inequality</h3>\n    \\[\\frac{1}{2}\\|\\nabla f(w)\\|_2^2 \\ge \\mu\\bigl(f(w) - f(w^\\star)\\bigr)\\]\n    <p>Small gradient norm forces near-global optimality—driving linear GD convergence (Lecture 9)!</p>\n  </div>\n</div>\n<blockquote><p>Full 4-line derivations of Quadratic Growth and the Polyak–Łojasiewicz (PL) inequality are provided in <strong>Appendix A</strong>.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Strong Convexity · Key Consequences"
 },
 {
  "id": "l07-strong-viz",
  "title": "Quadratic Lower Bound: Regularized Logistic Loss vs. w⁴",
  "body": "<p>Compare \\(L_\\lambda(w) = \\log(1 + e^{-w}) + \\tfrac{\\lambda}{2}w^2\\) against \\(w^4\\): drag anchor \\(w_0\\) and curvature \\(\\lambda\\) to see the supporting parabola \\(f(w_0) + f'(w_0)(w - w_0) + \\tfrac{\\mu}{2}(w - w_0)^2\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Strong Convexity · Interactive Geometry",
  "figure": "strong-convexity-bowl"
 },
 {
  "id": "l07-quiz-1",
  "title": "Quiz 1: Distinguishing Strict and Strong Convexity",
  "body": "<p>Which of the following functions on \\(\\mathbb{R}\\) is <strong>\\(\\mu\\)-strongly convex</strong> for some \\(\\mu &gt; 0\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Strong Convexity",
  "quiz": {
   "choices": [
    "\\(f_1(w) = w^4\\).",
    "\\(f_2(w) = \\log(1 + e^{-w})\\).",
    "\\(f_3(w) = \\log(1 + e^{-w}) + \\tfrac{1}{10}w^2\\)."
   ],
   "correct": 2,
   "rationale": "\\(f_3''(w) = \\frac{e^w}{(1+e^w)^2} + \\frac{1}{5} \\ge \\frac{1}{5} &gt; 0\\) uniformly over all \\(w \\in \\mathbb{R}\\), so \\(f_3\\) is \\(\\frac{1}{5}\\)-strongly convex.",
   "feedback": [
    "\\(f_1''(w) = 12w^2\\) vanishes at \\(w = 0\\), so \\(\\inf_{w\\in\\mathbb{R}} f_1''(w) = 0\\) (strictly convex, NOT strongly convex).",
    "\\(f_2''(w) = \\frac{e^w}{(1+e^w)^2} &gt; 0\\) approaches \\(0\\) as \\(|w| \\to \\infty\\), so \\(\\inf_{w\\in\\mathbb{R}} f_2''(w) = 0\\).",
    ""
   ]
  }
 },
 {
  "id": "l07-nonconvex-intro",
  "title": "From Global Convexity to Local Optimality Tests",
  "body": "<p>For neural networks and general nonconvex objectives \\(\\min_{w\\in\\mathbb{R}^d} f(w)\\), convexity fails—so \\(\\nabla f(w^\\star) = 0\\) no longer guarantees a global (or even local!) minimum.</p>\n<p>We need local differential tests that distinguish three types of <strong>stationary points</strong> (\\(\\nabla f(w^\\star) = 0\\)):</p>\n<ul><li><strong>Local minimizer:</strong> \\(f(w^\\star) \\le f(w)\\) on \\(\\mathcal{N}_\\varepsilon(w^\\star)\\) (strict if \\(&lt;\\) for \\(w \\ne w^\\star\\)).</li><li><strong>Local maximizer:</strong> \\(f(w^\\star) \\ge f(w)\\) on \\(\\mathcal{N}_\\varepsilon(w^\\star)\\).</li><li><strong>Saddle point:</strong> \\(\\nabla f(w^\\star) = 0\\), yet every neighborhood \\(\\mathcal{N}_\\varepsilon(w^\\star)\\) contains points with \\(f(w) &lt; f(w^\\star)\\) AND points with \\(f(w) &gt; f(w^\\star)\\).</li></ul>\n<blockquote><p><strong>Key tool:</strong> Restrict \\(f\\) along every ray \\(g(t) := f(w^\\star + td)\\) and apply second-order Taylor&#x27;s theorem!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Unconstrained Local Tests · General Nonconvex Problems"
 },
 {
  "id": "l07-fonc-sonc",
  "title": "First- and Second-Order Necessary Conditions (FONC & SONC)",
  "body": "<p><strong>Theorem (FONC &amp; SONC).</strong> Suppose \\(w^\\star \\in \\mathbb{R}^d\\) is an unconstrained <strong>local minimizer</strong> of \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\).</p>\n<ol><li><strong>FONC:</strong> If \\(f \\in C^1\\) near \\(w^\\star\\), then \\(\\nabla f(w^\\star) = 0\\).</li><li><strong>SONC:</strong> If \\(f \\in C^2\\) near \\(w^\\star\\), then \\(\\nabla^2 f(w^\\star) \\succeq 0\\).</li></ol>\n<p><strong>Proof of FONC:</strong> For any \\(d \\in \\mathbb{R}^d\\) and small \\(t &gt; 0\\), local minimality gives \\(f(w^\\star + td) - f(w^\\star) \\ge 0\\). Dividing by \\(t\\) and letting \\(t \\downarrow 0\\) yields \\(\\nabla f(w^\\star)^\\top d \\ge 0\\). Repeating with \\(-d\\) gives \\(\\nabla f(w^\\star)^\\top d \\le 0\\), so \\(\\nabla f(w^\\star)^\\top d = 0\\;\\forall d \\implies \\nabla f(w^\\star) = 0\\).</p>\n<blockquote><p><strong>Complete the proof of SONC</strong> using the second-order Taylor expansion of \\(f(w^\\star + td)\\) as \\(t \\downarrow 0\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Fix any \\(d \\in \\mathbb{R}^d\\). Since \\(\\nabla f(w^\\star) = 0\\), second-order Taylor gives \\(\\xi_t \\in [w^\\star, w^\\star + td]\\) with \\[0 \\le f(w^\\star + td) - f(w^\\star) = \\tfrac{1}{2}t^2\\, d^\\top \\nabla^2 f(\\xi_t)\\, d.\\] Divide by \\(\\tfrac{1}{2}t^2 &gt; 0\\) and let \\(t \\downarrow 0\\): by continuity of \\(\\nabla^2 f\\), \\(d^\\top \\nabla^2 f(w^\\star)\\, d \\ge 0\\). Because \\(d \\in \\mathbb{R}^d\\) was arbitrary, \\(\\nabla^2 f(w^\\star) \\succeq 0\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Unconstrained Local Tests · Necessary Conditions"
 },
 {
  "id": "l07-sosc",
  "title": "Second-Order Sufficient Condition (SOSC)",
  "body": "<p><strong>Theorem (SOSC).</strong> Suppose \\(f \\in C^2\\) near \\(w^\\star \\in \\mathbb{R}^d\\) satisfies \\[\\nabla f(w^\\star) = 0 \\qquad \\text{and} \\qquad \\nabla^2 f(w^\\star) \\succ 0 \\quad (\\text{all eigenvalues } \\lambda_i &gt; 0).\\] Then \\(w^\\star\\) is a <strong>strict local minimizer</strong> of \\(f\\)!</p>\n<p><strong>Proof (via \\(\\lambda_{\\min}\\) + continuity of \\(\\nabla^2 f\\)):</strong> Let \\(\\lambda_{\\min} := \\lambda_{\\min}(\\nabla^2 f(w^\\star)) &gt; 0\\), so \\(d^\\top \\nabla^2 f(w^\\star) d \\ge \\lambda_{\\min}\\|d\\|_2^2\\;\\forall d\\).</p>\n<blockquote><p>Use continuity of \\(\\nabla^2 f\\) at \\(w^\\star\\) to find \\(\\varepsilon &gt; 0\\) such that \\(f(w^\\star + d) &gt; f(w^\\star)\\) for all \\(0 &lt; \\|d\\|_2 &lt; \\varepsilon\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Since \\(\\nabla^2 f\\) is continuous at \\(w^\\star\\), \\(\\exists\\, \\varepsilon &gt; 0\\) such that \\(\\|\\nabla^2 f(\\xi) - \\nabla^2 f(w^\\star)\\|_2 \\le \\frac{\\lambda_{\\min}}{2}\\) whenever \\(\\|\\xi - w^\\star\\|_2 &lt; \\varepsilon\\). For any \\(d\\) with \\(0 &lt; \\|d\\|_2 &lt; \\varepsilon\\), Taylor&#x27;s theorem gives \\(\\xi \\in [w^\\star, w^\\star + d] \\subset \\mathcal{N}_\\varepsilon(w^\\star)\\) and \\[f(w^\\star + d) - f(w^\\star) = \\tfrac{1}{2}d^\\top \\nabla^2 f(w^\\star)d + \\tfrac{1}{2}d^\\top\\!\\bigl(\\nabla^2 f(\\xi) - \\nabla^2 f(w^\\star)\\bigr)d \\ge \\tfrac{\\lambda_{\\min}}{4}\\|d\\|_2^2 &gt; 0.\\] Thus \\(f(w^\\star + d) &gt; f(w^\\star)\\) on \\(\\mathcal{N}_\\varepsilon(w^\\star)\\setminus\\{w^\\star\\}\\): \\(w^\\star\\) is a strict local minimizer! \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Unconstrained Local Tests · Sufficient Condition"
 },
 {
  "id": "l07-stationary-viz",
  "title": "Classifying 2D Stationary Points via Directional Slices",
  "body": "<p>Switch among four surfaces stationary at \\((0, 0)\\) and drag slice direction \\(\\phi \\in [0^\\circ, 180^\\circ]\\) to inspect 2D contours and the 1D directional profile \\(g(t) = f(t\\cos\\phi, t\\sin\\phi)\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Unconstrained Local Tests · Interactive Classification",
  "figure": "stationary-classifier"
 },
 {
  "id": "l07-quiz-2",
  "title": "Quiz 2: Implication Logic of Second-Order Tests",
  "body": "<p>For an unconstrained \\(C^2\\) function \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) at a point \\(w^\\star\\), which implication is <strong>always valid</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · FONC, SONC & SOSC",
  "quiz": {
   "choices": [
    "\\(\\nabla f(w^\\star) = 0\\) and \\(\\nabla^2 f(w^\\star) \\succeq 0 \\implies w^\\star\\) is a local minimizer.",
    "\\(w^\\star\\) is a strict local minimizer \\(\\implies \\nabla^2 f(w^\\star) \\succ 0\\).",
    "\\(\\nabla f(w^\\star) = 0\\) and \\(\\nabla^2 f(w^\\star) \\succ 0 \\implies w^\\star\\) is a strict local minimizer (which in turn implies SONC &amp; FONC)."
   ],
   "correct": 2,
   "rationale": "The exact logical chain is SOSC (\\(\\nabla f = 0, \\nabla^2 f \\succ 0\\)) \\(\\implies\\) strict local min \\(\\implies\\) local min \\(\\implies\\) SONC (\\(\\nabla^2 f \\succeq 0\\)) \\(\\implies\\) FONC (\\(\\nabla f = 0\\)), and none of these arrows reverse in general.",
   "feedback": [
    "False: \\(f(w) = w^3\\) at \\(w=0\\) and \\(f(w_1, w_2) = w_1^2 - w_2^4\\) at \\((0,0)\\) satisfy \\(\\nabla f = 0\\) and \\(\\nabla^2 f \\succeq 0\\) yet are saddles!",
    "False: \\(f(w) = w^4\\) has a strict local (and global) minimizer at \\(w=0\\), yet \\(f''(0) = 0\\) is NOT positive definite.",
    ""
   ]
  }
 },
 {
  "id": "l07-double-well-ex",
  "title": "Classifying Every Stationary Point of a 2D Double-Well",
  "body": "<p>Classify all stationary points of \\(f(w_1, w_2) = \\tfrac{1}{4}w_1^4 - \\tfrac{1}{2}w_1^2 + \\tfrac{1}{2}w_2^2\\) on \\(\\mathbb{R}^2\\).</p>\n<ol><li><strong>FONC (\\(\\nabla f(w) = 0\\)):</strong> \\[\\nabla f(w) = \\begin{bmatrix} w_1^3 - w_1 \\\\ w_2 \\end{bmatrix} = \\begin{bmatrix} w_1(w_1 - 1)(w_1 + 1) \\\\ w_2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix} \\;\\implies\\; w \\in \\bigl\\{(0,0),\\; (-1,0),\\; (1,0)\\bigr\\}.\\]</li><li><strong>Hessian:</strong> \\[\\nabla^2 f(w) = \\begin{bmatrix} 3w_1^2 - 1 &amp; 0 \\\\ 0 &amp; 1 \\end{bmatrix}.\\]</li></ol>\n<blockquote><p>Classify \\((0, 0)\\) and \\((\\pm 1, 0)\\) via SONC/SOSC, and verify global optimality by completing the square!</p></blockquote><div class=\"solution\" data-reveal=\"1\"><ul><li><strong>At \\((0, 0)\\):</strong> \\(\\nabla^2 f(0, 0) = \\operatorname{diag}(-1, 1)\\) has a negative eigenvalue \\(\\lambda_2 = -1 &lt; 0\\) \\(\\implies\\) fails SONC \\(\\implies\\) <strong>strict saddle point</strong> (\\(f(0,0) = 0\\)).</li><li><strong>At \\((\\pm 1, 0)\\):</strong> \\(\\nabla^2 f(\\pm 1, 0) = \\operatorname{diag}(2, 1) \\succ 0\\) \\(\\implies\\) satisfies SOSC \\(\\implies\\) both are <strong>strict local minimizers</strong> (\\(f(\\pm 1, 0) = -\\tfrac{1}{4}\\)).</li><li><strong>Global certificate:</strong> \\(f(w_1, w_2) = \\tfrac{1}{4}(w_1^2 - 1)^2 + \\tfrac{1}{2}w_2^2 - \\tfrac{1}{4} \\ge -\\tfrac{1}{4}\\) everywhere \\(\\implies\\) <strong>both \\((-1, 0)\\) and \\((1, 0)\\) are global minimizers!</strong></li></ul></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Worked Example · Full Stationary Classification"
 },
 {
  "id": "l07-singular-hessian",
  "title": "When SONC Holds Yet SOSC Fails (Singular PSD Hessian)",
  "body": "<p>If \\(\\nabla f(w^\\star) = 0\\) and \\(\\nabla^2 f(w^\\star) \\succeq 0\\) with \\(\\lambda_{\\min} = 0\\), the <strong>second-order test is inconclusive</strong>—higher-order terms decide along the zero-eigenvector direction!</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card tone-teal\">\n    <h3>\\(f(w) = w^4\\) at \\(0\\)</h3>\n    <p>\\(f'(0) = 0,\\; f''(0) = 0\\).</p>\n    <p>\\(w^4 &gt; 0\\) for \\(w \\ne 0 \\implies\\) <strong>strict local (and global) min</strong>.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>\\(f(w) = w^3\\) at \\(0\\)</h3>\n    <p>\\(f'(0) = 0,\\; f''(0) = 0\\).</p>\n    <p>Changes sign across \\(0 \\implies\\) <strong>inflection / saddle</strong>.</p>\n  </div>\n  <div class=\"ise-card tone-red\">\n    <h3>\\(f(w) = w_1^2 - w_2^4\\) at \\((0,0)\\)</h3>\n    <p>\\(\\nabla^2 f(0,0) = \\operatorname{diag}(2, 0) \\succeq 0\\)!</p>\n    <p>Along \\((0, t)\\), \\(f(0, t) = -t^4 &lt; 0 \\implies\\) <strong>degenerate saddle!</strong></p>\n  </div>\n</div>\n<blockquote><p><strong>Takeaway:</strong> A zero eigenvalue in \\(\\nabla^2 f(w^\\star)\\) means curvature vanishes along that direction—always inspect higher-order terms along \\(\\ker(\\nabla^2 f(w^\\star))\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Unconstrained Local Tests · Cautionary Edge Cases"
 },
 {
  "id": "l07-double-well-viz",
  "title": "Exploring Gradients & Eigenvalues on the 2D Double-Well",
  "body": "<p>Move probe \\(w = (w_1, w_2)\\) across \\(f(w) = \\tfrac{1}{4}w_1^4 - \\tfrac{1}{2}w_1^2 + \\tfrac{1}{2}w_2^2\\) (or jump to stationary points): watch \\(-\\nabla f(w)\\) vanish at \\((0,0)\\) and \\((\\pm 1, 0)\\) while \\(\\lambda_{\\min}(\\nabla^2 f)\\) flips sign!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Worked Example · Interactive Landscape",
  "figure": "double-well-2d"
 },
 {
  "id": "l07-unit1-map",
  "title": "Unit 1 Synthesis: From Structure to Optimality Guarantees",
  "body": "<p>Everything built in Unit 1 (Lectures 1–7) locks into one diagnostic ladder:</p>\n<table><thead><tr><th style=\"text-align:left\">Problem structure</th><th style=\"text-align:left\">Existence?</th><th style=\"text-align:left\">Uniqueness?</th><th style=\"text-align:left\">Optimality certificate</th></tr></thead><tbody><tr><td style=\"text-align:left\">Continuous \\(f\\), nonempty compact \\(S\\) (L2)</td><td style=\"text-align:left\">Guaranteed (Weierstrass)</td><td style=\"text-align:left\">No</td><td style=\"text-align:left\">Global min exists (may have many)</td></tr><tr><td style=\"text-align:left\">Convex \\(f\\) (smooth/nonsmooth) on convex \\(S\\) (L4–L6)</td><td style=\"text-align:left\">If compact or coercive</td><td style=\"text-align:left\">Convex \\(\\operatorname*{argmin}\\)</td><td style=\"text-align:left\">\\(0 \\in \\partial f(w^\\star) + N_S(w^\\star)\\) is <strong>global iff</strong></td></tr><tr><td style=\"text-align:left\">\\(\\mu\\)-Strongly convex \\(f\\) on closed convex \\(S\\) (L7)</td><td style=\"text-align:left\"><strong>Always!</strong> (coercive)</td><td style=\"text-align:left\"><strong>Always unique!</strong></td><td style=\"text-align:left\">Quadratic growth + PL bound \\(\\frac{1}{2}\\|\\nabla f\\|^2 \\ge \\mu(f-f^\\star)\\)</td></tr><tr><td style=\"text-align:left\">General nonconvex \\(f \\in C^2\\) on \\(\\mathbb{R}^d\\) (L7)</td><td style=\"text-align:left\">If coercive</td><td style=\"text-align:left\">Multiple local mins</td><td style=\"text-align:left\">FONC \\(\\nabla f=0\\), SONC \\(\\nabla^2 f \\succeq 0\\), SOSC \\(\\nabla^2 f \\succ 0\\) (local)</td></tr></tbody></table>\n<blockquote><p><strong>Next in Unit 2 (Lectures 8–12):</strong> How do numerical algorithms—GD, Line Search, Newton, BFGS, CG, and Proximal Gradient—actually <em>find</em> these optima, and how fast do they converge?</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Unit 1 · Big-Picture Synthesis"
 },
 {
  "id": "l07-quiz-3",
  "title": "Quiz 3: Classifying a Singular PSD Stationary Point",
  "body": "<p>Consider \\(f(w_1, w_2) = w_1^2 - w_2^4\\) at \\(w^\\star = (0, 0)\\). Which description is completely accurate?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Singular Hessian Classification",
  "quiz": {
   "choices": [
    "Satisfies FONC and SONC, satisfies SOSC, and is a strict local minimizer.",
    "Satisfies FONC and SONC (\\(\\nabla^2 f(0,0) = \\operatorname{diag}(2,0) \\succeq 0\\)), fails SOSC, and is a <strong>saddle point</strong>.",
    "Fails SONC because \\(\\nabla^2 f(0,0)\\) has a negative eigenvalue."
   ],
   "correct": 1,
   "rationale": "\\(\\nabla f(0,0) = (0,0)\\) and \\(\\nabla^2 f(0,0) = \\operatorname{diag}(2, 0) \\succeq 0\\) (so FONC and SONC hold while SOSC fails). Along the \\(w_2\\)-axis, \\(f(0, t) = -t^4 &lt; 0 &lt; t^2 = f(t, 0)\\), proving \\((0,0)\\) is a saddle point.",
   "feedback": [
    "\\(\\operatorname{diag}(2, 0)\\) has eigenvalue \\(0\\), so it is PSD, NOT PD (fails SOSC), and \\(f(0, t) = -t^4 &lt; 0\\) rules out a local minimum.",
    "",
    "The eigenvalues of \\(\\operatorname{diag}(2, 0)\\) are \\(2\\) and \\(0\\)—neither is negative, so SONC actually holds!"
   ]
  }
 },
 {
  "id": "l07-summary",
  "title": "Key Takeaways, Readings & Preview of Unit 2",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>\\(\\mu\\)-strong convexity (\\(\\nabla^2 f \\succeq \\mu I\\)) guarantees a unique global minimizer, quadratic growth, and the PL inequality.</li>\n      <li>Unconstrained nonconvex \\(C^2\\): local min \\(\\implies \\nabla f = 0\\) &amp; \\(\\nabla^2 f \\succeq 0\\); conversely \\(\\nabla f = 0\\) &amp; \\(\\nabla^2 f \\succ 0 \\implies\\) strict local min.</li>\n      <li>When \\(\\nabla^2 f(w^\\star) \\succeq 0\\) is singular, higher-order terms along \\(\\ker(\\nabla^2 f)\\) decide min vs. saddle.</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Readings &amp; Upcoming</h3>\n    <ul>\n      <li><a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §1.8 (FONC/SONC/SOSC) &amp; §3.7 (strong convexity)</li>\n      <li><a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a>, §2.1; <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, §3.4; <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §9.1.2</li>\n      <li><strong>HW1 due Thu Feb 11</strong> (HW2 released Thu Feb 11).</li>\n      <li><em>Next meeting (Lecture 8 — Unit 2 starts!):</em> Gradient descent, \\(L\\)-smoothness &amp; Armijo line search.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Classify every stationary point of \\(f(w_1, w_2) = w_1^3 - 3w_1 + w_2^2\\) on \\(\\mathbb{R}^2\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>\\(\\nabla f(w) = (3w_1^2 - 3,\\; 2w_2) = (0, 0)\\) gives two stationary points: \\((1, 0)\\) and \\((-1, 0)\\). The Hessian is \\(\\nabla^2 f(w) = \\operatorname{diag}(6w_1, 2)\\). At \\((1, 0)\\), \\(\\nabla^2 f = \\operatorname{diag}(6, 2) \\succ 0 \\implies\\) <strong>strict local minimizer</strong> (\\(f = -2\\), NOT global since \\(f(w_1, 0) \\to -\\infty\\) as \\(w_1 \\to -\\infty\\)). At \\((-1, 0)\\), \\(\\nabla^2 f = \\operatorname{diag}(-6, 2)\\) is indefinite \\(\\implies\\) <strong>strict saddle</strong> (\\(f = +2\\)).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 7 · Unit 1 Wrap-Up & Next Meeting"
 },
 {
  "id": "l07-app-pl",
  "title": "Appendix A: Proving Quadratic Growth & the PL Inequality",
  "body": "<p>Let \\(f \\in C^1(\\mathbb{R}^d)\\) be \\(\\mu\\)-strongly convex (\\(\\mu &gt; 0\\)) with unique global minimizer \\(w^\\star\\) (\\(\\nabla f(w^\\star) = 0\\)).</p>\n<ol><li><strong>Quadratic Growth (1 line):</strong> Plug \\(w = w^\\star\\) and \\(y = w\\) into the quadratic lower bound: \\[f(w) \\ge f(w^\\star) + \\underbrace{\\nabla f(w^\\star)^\\top}_{=\\,0}(w - w^\\star) + \\frac{\\mu}{2}\\|w - w^\\star\\|_2^2 \\implies f(w) - f(w^\\star) \\ge \\frac{\\mu}{2}\\|w - w^\\star\\|_2^2.\\]</li><li><strong>Polyak–Łojasiewicz (PL) Inequality (3 lines):</strong> Fix any \\(w \\in \\mathbb{R}^d\\). By strong convexity, for every \\(y \\in \\mathbb{R}^d\\), \\[f(y) \\ge q(y) := f(w) + \\nabla f(w)^\\top(y - w) + \\frac{\\mu}{2}\\|y - w\\|_2^2.\\] Minimize the left-hand side over \\(y \\in \\mathbb{R}^d\\) (giving \\(f(w^\\star)\\)) and the quadratic right-hand side over \\(y \\in \\mathbb{R}^d\\) (minimized at \\(y = w - \\frac{1}{\\mu}\\nabla f(w)\\)): \\[f(w^\\star) \\ge f(w) - \\frac{1}{2\\mu}\\|\\nabla f(w)\\|_2^2 \\;\\Longleftrightarrow\\; \\frac{1}{2}\\|\\nabla f(w)\\|_2^2 \\ge \\mu\\bigl(f(w) - f(w^\\star)\\bigr). \\qquad \\square\\]</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Key Convergence Engine for Unit 2"
 },
 {
  "id": "l07-app-ml-mu",
  "title": "Appendix B: Strong Convexity Constants of Ridge & Logistic Loss",
  "body": "<p>How large is \\(\\mu\\) for our recurring ML objectives on \\(\\mathbb{R}^d\\)?</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Ridge Regression</h3>\n    \\[F_\\lambda(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <p>\\(\\nabla^2 F_\\lambda(w) = \\frac{1}{n}X^\\top X + \\lambda I\\) is constant, so its exact largest strong-convexity parameter is</p>\n    \\[\\mu = \\lambda + \\frac{1}{n}\\lambda_{\\min}(X^\\top X) \\ge \\lambda.\\]\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · \\(\\ell_2\\)-Regularized Logistic Loss</h3>\n    \\[L_\\lambda(w) = \\frac{1}{n}\\sum_{i=1}^n \\log(1 + e^{-y_i w^\\top x_i}) + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <p>Since \\(\\nabla^2 L(w) = \\frac{1}{n}\\sum_i p_i(1-p_i)x_i x_i^\\top \\succeq 0\\) and \\(p_i(1-p_i) \\to 0\\) as \\(\\|w\\|\\to\\infty\\), the exact global parameter is</p>\n    \\[\\mu = \\inf_{w\\in\\mathbb{R}^d} \\lambda_{\\min}\\bigl(\\nabla^2 L_\\lambda(w)\\bigr) = \\lambda &gt; 0.\\]\n  </div>\n</div>\n<blockquote><p><strong>Unit 2 preview (Lecture 8–9):</strong> Since \\(p_i(1-p_i) \\le \\tfrac{1}{4}\\) everywhere, we also get the global smoothness bound \\(L \\le \\lambda + \\frac{1}{4n}\\lambda_{\\max}(X^\\top X)\\), yielding condition number \\(\\kappa = L / \\mu\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Computing Strong Convexity Constants in ML"
 }
];
