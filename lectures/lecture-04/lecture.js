const course={"title": "Convex Functions, Minimizer Sets & Nonattainment", "number": "04", "filename": "lecture-04.ipynb"};
const lecture=[
 {
  "id": "l04-title",
  "title": "Lecture 4 — Convex Functions, Minimizer Sets & Nonattainment",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 4 — Convex Functions,<br>Minimizer Sets &amp; Nonattainment</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Epigraphs, Preservation Rules, Local = Global Optimality &amp; Binary Logistic Regression</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §3.1 (6 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §3.1–3.2</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l04-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Definitions</span>\n    <h3>Convex &amp; Strictly Convex</h3>\n    <p>Chord inequality, concave functions, and geometric secant interpretation.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Epigraphs</span>\n    <h3>Epigraphs &amp; Calculus</h3>\n    <p>Link to convex sets, sublevel pitfall, and operations preserving convexity.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Optimality</span>\n    <h3>Minimizer Sets</h3>\n    <p>Proving local \\(\\implies\\) global, convex \\(\\operatorname*{argmin}\\), and strict-convex uniqueness.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · ML Case Study</span>\n    <h3>Logistic Nonattainment</h3>\n    <p>Non-separable vs. separable binary classification and \\(\\ell_2\\) regularization.</p>\n  </div>\n</div>\n<blockquote><p>Goal: recognize convex functions without derivatives, prove local = global optimality, and explain why separable logistic regression diverges without regularization.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 4 · Outline"
 },
 {
  "id": "l04-func-def",
  "title": "Convex, Strictly Convex, and Concave Functions",
  "body": "<p>Let \\(S \\subseteq \\mathbb{R}^d\\) be a <strong>convex</strong> set and \\(f : S \\to \\mathbb{R}\\).</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card\">\n    <h3>Convex</h3>\n    \\[f\\bigl((1-\\lambda)w_1 + \\lambda w_2\\bigr) \\le (1-\\lambda)f(w_1) + \\lambda f(w_2)\\]\n    <p>\\(\\forall\\, w_1, w_2 \\in S,\\; \\lambda \\in [0, 1]\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Strictly Convex</h3>\n    \\[f\\bigl((1-\\lambda)w_1 + \\lambda w_2\\bigr) &lt; (1-\\lambda)f(w_1) + \\lambda f(w_2)\\]\n    <p>\\(\\forall\\, w_1 \\ne w_2 \\in S,\\; \\lambda \\in (0, 1)\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Concave</h3>\n    <p>\\(-f\\) is convex (chord lies <em>below</em> the graph).</p>\n    <p>Affine \\(c^\\top w + \\beta\\) is both convex and concave (not strictly).</p>\n  </div>\n</div>\n<ul><li><strong>Classic examples on \\(\\mathbb{R}^d\\):</strong> Norms \\(\\|w\\|_p\\) (\\(p\\ge 1\\)) are convex (triangle inequality); \\(\\|w\\|_2^2\\) and \\(e^{a^\\top w}\\) (\\(a\\ne 0\\) in 1D) are strictly convex; \\(-\\log w\\) is strictly convex on \\((0,\\infty)\\).</li><li><strong>Jensen&#x27;s inequality (by induction):</strong> \\(f\\bigl(\\sum_{i=1}^k \\lambda_i w_i\\bigr) \\le \\sum_{i=1}^k \\lambda_i f(w_i)\\) for \\(\\lambda_i \\ge 0,\\; \\sum \\lambda_i = 1\\). <em>(Automatic continuity of convex functions on open sets is proved in <strong>Appendix A</strong> at the end of the slides.)</em></li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Functions · Definitions"
 },
 {
  "id": "l04-chord-viz",
  "title": "Chord Inequality and Epigraph Geometry",
  "body": "<p>Switch functions and drag blend \\(\\lambda \\in [0, 1]\\): a function is convex iff every secant chord lies inside its shaded <strong>epigraph</strong> \\(\\operatorname{epi}(f)\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Convex Functions · Interactive Geometry",
  "figure": "chord-epigraph"
 },
 {
  "id": "l04-epigraph",
  "title": "Epigraphs: Linking Convex Sets and Convex Functions",
  "body": "<p>The <strong>epigraph</strong> of \\(f : S \\to \\mathbb{R}\\) is the region on or above its graph in \\(\\mathbb{R}^{d+1}\\): \\[\\operatorname{epi}(f) := \\bigl\\{(w, t) \\in S \\times \\mathbb{R} : t \\ge f(w)\\bigr\\}.\\]</p>\n<p><strong>Theorem (Epigraph Equivalence).</strong> \\(f : S \\to \\mathbb{R}\\) is a convex function \\(\\iff\\) \\(\\operatorname{epi}(f)\\) is a convex set in \\(\\mathbb{R}^{d+1}\\).</p>\n<ul><li><strong>(\\(\\implies\\)):</strong> Take \\((w_1, t_1), (w_2, t_2) \\in \\operatorname{epi}(f)\\) and \\(\\lambda \\in [0, 1]\\). Then \\(t_1 \\ge f(w_1),\\; t_2 \\ge f(w_2)\\), so convexity of \\(f\\) yields \\[f\\bigl((1-\\lambda)w_1 + \\lambda w_2\\bigr) \\le (1-\\lambda)f(w_1) + \\lambda f(w_2) \\le (1-\\lambda)t_1 + \\lambda t_2,\\] hence \\(((1-\\lambda)w_1+\\lambda w_2,\\, (1-\\lambda)t_1+\\lambda t_2) \\in \\operatorname{epi}(f)\\).</li></ul>\n<blockquote><p>Prove the converse (\\(\\Longleftarrow\\)) in 2 lines by picking specific heights \\(t_1, t_2\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>For any \\(w_1, w_2 \\in S\\) and \\(\\lambda \\in [0,1]\\), both \\((w_1, f(w_1))\\) and \\((w_2, f(w_2))\\) lie in \\(\\operatorname{epi}(f)\\). Convexity of \\(\\operatorname{epi}(f)\\) implies \\(\\bigl((1-\\lambda)w_1+\\lambda w_2,\\, (1-\\lambda)f(w_1)+\\lambda f(w_2)\\bigr) \\in \\operatorname{epi}(f)\\), which means \\(f((1-\\lambda)w_1+\\lambda w_2) \\le (1-\\lambda)f(w_1)+\\lambda f(w_2)\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Functions · Epigraph Equivalence"
 },
 {
  "id": "l04-sublevel",
  "title": "Sublevel Sets: Necessary, Not Sufficient",
  "body": "<p><strong>Proposition.</strong> If \\(f : S \\to \\mathbb{R}\\) is convex, then every sublevel set \\(S_\\alpha = \\{w \\in S : f(w) \\le \\alpha\\}\\) is <strong>convex</strong>.</p>\n<ul><li><em>Proof:</em> If \\(f(w_1) \\le \\alpha\\) and \\(f(w_2) \\le \\alpha\\), then \\(f((1-\\lambda)w_1 + \\lambda w_2) \\le (1-\\lambda)\\alpha + \\lambda\\alpha = \\alpha\\). \\(\\square\\)</li></ul>\n<p><strong>Important warning — the converse is FALSE!</strong></p>\n<ul><li>Consider \\(f(w) = \\sqrt{|w|}\\) (or \\(f(w) = -e^{-w^2}\\)) on \\(\\mathbb{R}\\).</li><li>Every sublevel set \\(\\{w : \\sqrt{|w|} \\le \\alpha\\} = [-\\alpha^2, \\alpha^2]\\) (\\(\\alpha \\ge 0\\)) is a <strong>convex</strong> interval!</li><li>Yet \\(f(w) = \\sqrt{|w|}\\) is <strong>not convex</strong>: at \\(w_1 = 0, w_2 = 4, \\lambda = \\tfrac{1}{2}\\), \\[f(2) = \\sqrt{2} \\approx 1.414 \\;&gt;\\; \\tfrac{1}{2}f(0) + \\tfrac{1}{2}f(4) = \\tfrac{1}{2}(0 + 2) = 1.\\]</li></ul>\n<blockquote><p>Convexity of \\(S_\\alpha\\) is the <strong>reason</strong> convex constraints \\(g_i(w) \\le 0\\) produce convex feasible sets! (Functions with convex sublevels are called <em>quasiconvex</em>.)</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Functions · Sublevel Sets"
 },
 {
  "id": "l04-calculus",
  "title": "Operations Preserving Convexity of Functions",
  "body": "<p>Verify complex ML losses effortlessly without taking a single derivative:</p>\n<table><thead><tr><th style=\"text-align:left\">Operation</th><th style=\"text-align:left\">Result</th><th style=\"text-align:left\">Immediate ML Example</th></tr></thead><tbody><tr><td style=\"text-align:left\">Nonnegative sum \\(\\sum_{i=1}^n \\alpha_i f_i(w)\\) (\\(\\alpha_i \\ge 0\\))</td><td style=\"text-align:left\">Convex (strict if any term is strict)</td><td style=\"text-align:left\">Empirical risk \\(\\frac{1}{n}\\sum_i \\ell_i(w) + \\frac{\\lambda}{2}\\|w\\|_2^2\\)</td></tr><tr><td style=\"text-align:left\">Affine composition \\(f(Xw + b)\\)</td><td style=\"text-align:left\">Convex</td><td style=\"text-align:left\">Linear/logistic loss \\(\\phi(y_i(w^\\top x_i + b))\\)</td></tr><tr><td style=\"text-align:left\">Pointwise supremum \\(h(w) = \\sup_{\\alpha \\in I} f_\\alpha(w)\\)</td><td style=\"text-align:left\">Convex (\\(\\operatorname{epi}(h) = \\bigcap_\\alpha \\operatorname{epi}(f_\\alpha)\\)!)</td><td style=\"text-align:left\">Hinge loss \\(\\max(0, 1 - y_i w^\\top x_i)\\), dual functions</td></tr><tr><td style=\"text-align:left\">Monotone composition \\(h(g(w))\\)</td><td style=\"text-align:left\">Convex if \\(g\\) convex &amp; \\(h\\) convex nondecreasing</td><td style=\"text-align:left\">\\(\\exp(g(w))\\), \\(\\max(0, g(w))^2\\)</td></tr></tbody></table>\n<blockquote><p>Look how clean pointwise supremum is: \\(\\operatorname{epi}(\\sup_\\alpha f_\\alpha) = \\bigcap_\\alpha \\operatorname{epi}(f_\\alpha)\\), an intersection of convex sets (Lecture 2) \\(\\implies\\) convex in one line!</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Convex Functions · Preservation Calculus"
 },
 {
  "id": "l04-quiz-1",
  "title": "Quiz 1: Preserving Convexity & the Sublevel Pitfall",
  "body": "<p>Which function on \\(\\mathbb{R}^d\\) is <strong>guaranteed</strong> to be convex?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Convexity Calculus",
  "quiz": {
   "choices": [
    "\\(f(w) = \\min\\{f_1(w), f_2(w)\\}\\) where \\(f_1, f_2\\) are convex.",
    "\\(f(w) = \\max_{1 \\le i \\le n} (a_i^\\top w + b_i) + \\lambda \\|w\\|_1\\) with \\(\\lambda \\ge 0\\).",
    "Any function \\(f : \\mathbb{R} \\to \\mathbb{R}\\) whose sublevel sets \\(\\{w : f(w) \\le \\alpha\\}\\) are intervals."
   ],
   "correct": 1,
   "rationale": "Each \\(a_i^\\top w + b_i\\) is convex, pointwise maximum preserves convexity, \\(\\|w\\|_1\\) is convex, and nonnegative weighted sums preserve convexity.",
   "feedback": [
    "Pointwise <em>minimum</em> generally breaks convexity: e.g., \\(\\min(w, -w) = -|w|\\) is concave, not convex.",
    "",
    "Convex sublevel sets are necessary but not sufficient for convexity (counterexample: \\(f(w) = \\sqrt{|w|}\\))."
   ]
  }
 },
 {
  "id": "l04-optimality",
  "title": "Global Optimality & Minimizer Sets for Convex Problems",
  "body": "<p>Consider the <strong>convex optimization problem</strong> \\(\\min_{w \\in S} f(w)\\) where \\(S \\subseteq \\mathbb{R}^d\\) is convex and \\(f : S \\to \\mathbb{R}\\) is convex.</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card\">\n    <h3>1 · Local \\(\\implies\\) Global</h3>\n    <p>Every local minimizer \\(w^\\star \\in S\\) is automatically a <strong>global minimizer</strong> on \\(S\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Convex \\(\\operatorname*{argmin}\\)</h3>\n    <p>The solution set \\(S^\\star = \\operatorname*{argmin}_{w\\in S} f(w)\\) is a <strong>convex set</strong> (could be empty, one point, or infinitely many).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>3 · Strict Uniqueness</h3>\n    <p>If \\(f\\) is <strong>strictly convex</strong>, then \\(S^\\star\\) contains <strong>at most one</strong> point (\\(|S^\\star| \\le 1\\)).</p>\n  </div>\n</div>\n<blockquote><p><strong>Key distinction:</strong> Strict convexity guarantees <strong>uniqueness if a minimizer exists</strong>, NOT existence! (We will see this dramatically on separable logistic regression in 3 slides.)</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Optimization · Landmark Theorems"
 },
 {
  "id": "l04-opt-proof",
  "title": "Proof: Every Local Minimizer Is Globally Optimal",
  "body": "<p>Suppose \\(w^\\star \\in S\\) is a <strong>local minimizer</strong> (on \\(\\mathcal{N}_\\varepsilon(w^\\star) \\cap S\\)). Assume for contradiction that \\(\\exists\\, \\bar w \\in S\\) with \\(f(\\bar w) &lt; f(w^\\star)\\).</p>\n<p><em>Idea:</em> Walk along the feasible segment \\(w_\\lambda = (1-\\lambda)w^\\star + \\lambda \\bar w \\overset{\\text{convex } S}{\\in} S\\) until \\(w_\\lambda\\) enters \\(\\mathcal{N}_\\varepsilon(w^\\star)\\)!</p>\n<ul><li>Distance to \\(w^\\star\\): \\(\\|w_\\lambda - w^\\star\\|_2 = \\lambda\\|\\bar w - w^\\star\\|_2\\).</li><li>Pick \\(\\lambda \\in (0, 1)\\) small enough that \\(\\lambda\\|\\bar w - w^\\star\\|_2 &lt; \\varepsilon \\implies w_\\lambda \\in S \\cap \\mathcal{N}_\\varepsilon(w^\\star)\\).</li></ul><div class=\"solution\" data-reveal=\"1\"><p>Applying convexity of \\(f\\) to \\(w_\\lambda\\) gives a strict drop inside \\(\\mathcal{N}_\\varepsilon(w^\\star)\\): \\[f(w_\\lambda) \\;\\overset{\\text{convex } f}{\\le}\\; (1-\\lambda)f(w^\\star) + \\lambda f(\\bar w) \\;\\overset{f(\\bar w) &lt; f(w^\\star)}{&lt;}\\; (1-\\lambda)f(w^\\star) + \\lambda f(w^\\star) = f(w^\\star),\\] contradicting local optimality! Therefore \\(f(w^\\star) \\le f(w)\\) for all \\(w \\in S\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Optimization · Worked Proof (1/2)"
 },
 {
  "id": "l04-opt-proof-2",
  "title": "Proof: Convex Minimizer Set & Strict-Convex Uniqueness",
  "body": "<p>Let \\(S^\\star = \\operatorname*{argmin}_{w \\in S} f(w)\\) with optimal value \\(f^\\star\\), and pick any \\(w_1, w_2 \\in S^\\star\\) and \\(\\lambda \\in (0, 1)\\).</p>\n<p><em>Idea:</em> Test the convex combination \\(w_\\lambda = (1-\\lambda)w_1 + \\lambda w_2 \\overset{\\text{convex } S}{\\in} S\\)!</p>\n<ol><li><strong>Convexity of \\(S^\\star\\):</strong> \\[f^\\star \\;\\overset{\\text{opt}}{\\le}\\; f(w_\\lambda) \\;\\overset{\\text{convex } f}{\\le}\\; (1-\\lambda)f(w_1) + \\lambda f(w_2) = f^\\star \\implies f(w_\\lambda) = f^\\star \\implies w_\\lambda \\in S^\\star.\\]</li></ol><div class=\"solution\" data-reveal=\"1\"><ol><li><strong>Strict convexity \\(\\implies |S^\\star| \\le 1\\):</strong> Suppose \\(w_1 \\ne w_2 \\in S^\\star\\). Then at \\(\\lambda = \\frac{1}{2}\\) (\\(\\bar w = \\frac{w_1+w_2}{2} \\in S\\)): \\[f(\\bar w) \\;\\overset{\\text{strict convex}}{&lt;}\\; \\tfrac{1}{2}f(w_1) + \\tfrac{1}{2}f(w_2) = f^\\star,\\] contradicting minimality of \\(f^\\star\\)! Hence \\(w_1 = w_2\\). \\(\\square\\)</li></ol></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Optimization · Worked Proof (2/2)"
 },
 {
  "id": "l04-quiz-2",
  "title": "Quiz 2: Existence vs. Uniqueness Under Strict Convexity",
  "body": "<p>Suppose \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) is <strong>strictly convex</strong>. What can we conclude about \\(\\operatorname*{argmin}_{w \\in \\mathbb{R}^d} f(w)\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Convex Optimality",
  "quiz": {
   "choices": [
    "It contains <strong>exactly one</strong> point.",
    "It contains <strong>at most one</strong> point—it may be empty if \\(f\\) is not coercive.",
    "It can be an entire line segment of infinitely many global minimizers."
   ],
   "correct": 1,
   "rationale": "Strict convexity forbids two distinct minimizers (\\(|S^\\star| \\le 1\\)), but on unbounded \\(\\mathbb{R}^d\\) the infimum may still be unattained (e.g., \\(e^{-w}\\) or separable logistic loss).",
   "feedback": [
    "\\(f(w) = e^{-w}\\) is strictly convex on \\(\\mathbb{R}\\) (\\(f''(w) = e^{-w} &gt; 0\\)), yet \\(\\inf e^{-w} = 0\\) is never attained.",
    "",
    "A line segment of minimizers is possible for non-strictly convex functions (like \\(\\max(0, |w|-1)\\)), never for strictly convex ones."
   ]
  }
 },
 {
  "id": "l04-logreg-setup",
  "title": "Binary Logistic Regression Model & Loss",
  "body": "<p>Given labeled training pairs \\(\\{(x_i, y_i)\\}_{i=1}^n\\) with features \\(x_i \\in \\mathbb{R}^d\\) and labels \\(y_i \\in \\{-1, +1\\}\\), logistic regression models conditional class probability via the <strong>sigmoid</strong> \\(\\sigma(u) = \\frac{1}{1+e^{-u}}\\): \\[P(y_i \\mid x_i; w) = \\sigma(y_i w^\\top x_i) = \\frac{1}{1 + e^{-y_i w^\\top x_i}}.\\]</p>\n<p>Minimizing the average negative log-likelihood gives the <strong>empirical logistic loss</strong>: \\[\\min_{w \\in \\mathbb{R}^d}\\; L(w) = \\frac{1}{n}\\sum_{i=1}^{n} \\log\\!\\bigl(1 + e^{-y_i w^\\top x_i}\\bigr).\\]</p>\n<ul><li>Let \\(\\phi(u) = \\log(1 + e^{-u})\\). Direct differentiation gives \\(\\phi'(u) = -\\frac{1}{1+e^u} &lt; 0\\) and \\(\\phi''(u) = \\frac{e^u}{(1+e^u)^2} &gt; 0\\) everywhere!</li><li>Hence \\(\\phi\\) is <strong>strictly convex</strong> on \\(\\mathbb{R}\\), and \\(L(w) = \\frac{1}{n}\\sum_i \\phi(y_i w^\\top x_i)\\) is <strong>convex</strong> on \\(\\mathbb{R}^d\\) (strictly convex whenever \\(\\operatorname{rank}(X) = d\\)).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Case Study · Binary Logistic Regression"
 },
 {
  "id": "l04-logreg-contrast",
  "title": "1D Logistic Regression: Non-Separable vs. Separable Data",
  "body": "<p>Compare two 2-point datasets in 1D (\\(w \\in \\mathbb{R}\\), adapted from <em>LLM-OPT</em> Ch. 2):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card tone-teal\">\n    <h3>Case A · Non-Separable</h3>\n    <p>Points \\((x_1, y_1) = (1, +1)\\) and \\((x_2, y_2) = (2, -1)\\).</p>\n    \\[L_A(w) = \\tfrac{1}{2}\\log(1 + e^{-w}) + \\tfrac{1}{2}\\log(1 + e^{2w})\\]\n    <ul>\n      <li>\\(L_A(w) \\to +\\infty\\) as \\(w \\to \\pm\\infty\\) (<strong>coercive!</strong>).</li>\n      <li>Strictly convex \\(\\implies\\) <strong>unique finite minimizer</strong> \\(w^\\star \\approx -0.420\\) (\\(L_A(w^\\star) \\approx 0.642\\)).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Case B · Linearly Separable</h3>\n    <p>Points \\((x_1, y_1) = (1, +1)\\) and \\((x_2, y_2) = (-1, -1)\\).</p>\n    \\[L_B(w) = \\log(1 + e^{-w})\\]\n    <ul>\n      <li><strong>Strictly convex</strong> everywhere (\\(L_B''(w) &gt; 0\\)).</li>\n      <li>Yet \\(L_B(w) &gt; 0\\) for all finite \\(w\\) and \\(\\lim_{w\\to+\\infty} L_B(w) = 0 \\implies\\) <strong>no finite minimizer!</strong></li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Practical consequence:</strong> Running gradient descent on unregularized separable logistic data drives \\(\\|w_k\\|_2 \\to \\infty\\) forever! <em>(The exact closed-form derivation of Case A’s minimizer \\(w^\\star \\approx -0.420\\) is in <strong>Appendix B</strong> at the end of the slides.)</em></p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Case Study · Separability vs. Attainment"
 },
 {
  "id": "l04-logreg-viz",
  "title": "Separable Nonattainment vs. ℓ₂ Regularization",
  "body": "<p>Switch between <strong>Non-Separable (Case A)</strong> and <strong>Separable (Case B)</strong> and adjust \\(\\lambda \\in [0, 0.5]\\) to see how \\(\\frac{\\lambda}{2}w^2\\) restores a unique finite minimizer.</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "ML Case Study · Interactive Explorer",
  "figure": "logistic-attainment"
 },
 {
  "id": "l04-sep-prop",
  "title": "Proposition: Linear Separability Implies Nonattainment",
  "body": "<p><strong>Proposition.</strong> Suppose the dataset \\(\\{(x_i, y_i)\\}_{i=1}^n\\) is linearly separable: \\(\\exists\\, \\bar w \\in \\mathbb{R}^d\\) with \\(y_i \\bar w^\\top x_i &gt; 0\\) for all \\(i = 1,\\dots,n\\). Then \\[\\inf_{w \\in \\mathbb{R}^d} L(w) = 0, \\qquad \\text{but } \\operatorname*{argmin}_{w \\in \\mathbb{R}^d} L(w) = \\emptyset.\\]</p>\n<p><strong>Proof (3 lines):</strong></p>\n<ol><li>Since \\(e^{-u} &gt; 0\\), every term \\(\\log(1 + e^{-y_i w^\\top x_i}) &gt; 0\\), so \\(L(w) &gt; 0\\) for <strong>every</strong> finite \\(w \\in \\mathbb{R}^d\\).</li><li>Along the ray \\(w(t) = t\\bar w\\) (\\(t &gt; 0\\)), \\(y_i w(t)^\\top x_i = t(y_i \\bar w^\\top x_i) \\to +\\infty\\) for all \\(i\\), so \\(L(t\\bar w) \\to \\frac{1}{n}\\sum \\log(1 + 0) = 0\\).</li><li>Thus \\(\\inf L = 0\\), which is strictly below \\(L(w)\\) for every finite \\(w\\). \\(\\square\\)</li></ol>\n<blockquote><p><strong>The cure (\\(\\ell_2\\) regularization):</strong> Adding \\(+\\frac{\\lambda}{2}\\|w\\|_2^2\\) (\\(\\lambda &gt; 0\\)) makes \\(L_\\lambda(w)\\) <strong>coercive</strong> (Lecture 2) AND <strong>strictly convex</strong> (sum of convex + strictly convex) \\(\\implies\\) a <strong>unique finite global minimizer</strong> always exists!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Case Study · General d-Dimensional Proof"
 },
 {
  "id": "l04-argmin-viz",
  "title": "Three Outcomes for Convex Minimizer Sets",
  "body": "<p>Every convex minimization problem on \\(\\mathbb{R}\\) lands in one of three regimes:</p>\n<ul><li><strong>Flat convex</strong> \\(f_1(w) = \\max(0, |w| - 1)\\): \\(\\operatorname*{argmin} = [-1, 1]\\) (convex interval of solutions).</li><li><strong>Coercive strictly convex</strong> \\(f_2(w) = \\frac{1}{2}w^2\\): \\(\\operatorname*{argmin} = \\{0\\}\\) (unique solution).</li><li><strong>Non-coercive strictly convex</strong> \\(f_3(w) = e^{-w}\\): \\(\\operatorname*{argmin} = \\emptyset\\) (unattained infimum \\(0\\)).</li></ul>\n<blockquote><p>Switch regimes and slide the level cut \\(c\\) down toward \\(\\inf f\\) to watch the sublevel set \\(\\{w : f(w) \\le c\\}\\) shrink!</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Convex Optimization · Solution-Set Taxonomy",
  "figure": "argmin-geometry"
 },
 {
  "id": "l04-quiz-3",
  "title": "Quiz 3: Why Separable Logistic Loss Needs Regularization",
  "body": "<p>When a binary classification dataset is linearly separable, what happens to the <strong>unregularized</strong> logistic loss \\(L(w) = \\frac{1}{n}\\sum_i \\log(1 + e^{-y_i w^\\top x_i})\\) vs. \\(L_\\lambda(w) = L(w) + \\frac{\\lambda}{2}\\|w\\|_2^2\\) (\\(\\lambda &gt; 0\\))?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Logistic Regression & Regularization",
  "quiz": {
   "choices": [
    "\\(L(w)\\) is nonconvex so gradient descent gets trapped in a bad local minimum; \\(\\lambda\\) makes it convex.",
    "\\(L(w)\\) is convex with \\(\\inf L = 0\\) unattained (\\(\\|w\\| \\to \\infty\\)); adding \\(\\frac{\\lambda}{2}\\|w\\|_2^2\\) makes \\(L_\\lambda\\) coercive and strictly convex, guaranteeing a unique finite minimizer.",
    "\\(L(w)\\) has a unique minimizer at \\(w = 0\\); adding \\(\\lambda &gt; 0\\) only changes the scale of the loss."
   ],
   "correct": 1,
   "rationale": "Logistic loss is always convex, but separability drives \\(L(t\\bar w)\\to 0\\) with no finite minimizer; adding \\(\\frac{\\lambda}{2}\\|w\\|_2^2\\) (\\(\\lambda&gt;0\\)) restores coercivity and strict convexity, giving a unique finite global optimum.",
   "feedback": [
    "\\(L(w)\\) is already convex for every dataset—the failure under separability is nonattainment (\\(\\inf = 0\\) at infinity), not local minima.",
    "",
    "At \\(w = 0\\), \\(L(0) = \\ln 2 &gt; 0\\), which is strictly worse than \\(L(t\\bar w) \\to 0\\) for any separating vector \\(\\bar w\\)."
   ]
  }
 },
 {
  "id": "l04-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 5",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>\\(f\\) convex \\(\\iff \\operatorname{epi}(f)\\) convex; preserved by nonnegative sums, affine composition, and pointwise supremum.</li>\n      <li>Convex problem \\(\\implies\\) every local min is global, \\(\\operatorname*{argmin}\\) is convex, and strict convexity gives \\(|\\operatorname*{argmin}| \\le 1\\).</li>\n      <li>Separable logistic loss has \\(\\inf L = 0\\) unattained; \\(\\ell_2\\) regularization makes it coercive &amp; strictly convex \\(\\implies\\) unique finite \\(w^\\star\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><strong>Primary (6 pp):</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §3.1 (convex functions, epigraphs &amp; examples)</li>\n      <li><em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §3.1–3.2 (preservation calculus)</li>\n      <li><em>Next meeting (Lecture 5):</em> Differentiability, gradient monotonicity, Hessian PSD tests &amp; correlated least squares.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Is \\(f(w) = \\max\\{w^2 - 1,\\; 2w + 3\\}\\) convex on \\(\\mathbb{R}\\)? Find \\(\\min_{w\\in\\mathbb{R}} f(w)\\) and \\(\\operatorname*{argmin}_{w\\in\\mathbb{R}} f(w)\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Yes: it is the pointwise maximum of two convex functions (\\(w^2 - 1\\) and \\(2w + 3\\)). The curves cross where \\(w^2 - 1 = 2w + 3 \\iff w^2 - 2w - 4 = 0\\), i.e., \\(w = 1 \\pm \\sqrt{5}\\). At the lower crossing \\(w^\\star = 1 - \\sqrt{5} \\approx -1.236\\), the left branch \\(w^2 - 1\\) decreases while the right branch \\(2w + 3\\) increases, so \\(\\operatorname*{argmin} f = \\{1 - \\sqrt{5}\\}\\) and \\(\\min f = 5 - 2\\sqrt{5} \\approx 0.528\\).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 4 · Summary & Next Meeting"
 },
 {
  "id": "l04-app-continuity",
  "title": "Appendix A: Continuity of Convex Functions on Open Sets",
  "body": "<p><strong>Theorem.</strong> If \\(S \\subseteq \\mathbb{R}^d\\) is <strong>open and convex</strong> and \\(f : S \\to \\mathbb{R}\\) is convex (finite everywhere on \\(S\\)), then \\(f\\) is automatically <strong>continuous</strong> on \\(S\\) (in fact locally Lipschitz!).</p>\n<ul><li><strong>1D proof idea at \\(w_0 \\in (a, b)\\):</strong> Pick \\(\\delta &gt; 0\\) with \\([w_0 - \\delta, w_0 + \\delta] \\subset (a, b)\\). For any \\(|h| \\le \\delta\\), writing \\(w_0 + h\\) as a convex combination of \\(w_0\\) and \\(w_0 \\pm \\delta\\) bounds the difference quotient on both sides: \\[\\frac{f(w_0) - f(w_0 - \\delta)}{\\delta} \\;\\le\\; \\frac{f(w_0 + h) - f(w_0)}{h} \\;\\le\\; \\frac{f(w_0 + \\delta) - f(w_0)}{\\delta} \\qquad (0 &lt; h \\le \\delta).\\] Multiplying by \\(|h|\\) shows \\(|f(w_0 + h) - f(w_0)| \\le M|h| \\to 0\\) as \\(h \\to 0\\)! \\(\\square\\)</li></ul>\n<blockquote><p><strong>Boundary caveat:</strong> Continuity can still fail at a <strong>boundary point</strong> of a closed domain—for example, \\(f(w) = 0\\) on \\([0, 1)\\) and \\(f(1) = 1\\) is convex on \\([0, 1]\\) yet discontinuous at \\(w = 1\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Analysis Remark"
 },
 {
  "id": "l04-app-logreg",
  "title": "Appendix B: Exact Minimizer of Case A Logistic Loss",
  "body": "<p>Recall Case A: \\(L_A(w) = \\tfrac{1}{2}\\log(1 + e^{-w}) + \\tfrac{1}{2}\\log(1 + e^{2w})\\) for data \\((1,+1)\\) and \\((2,-1)\\).</p>\n<ol><li><strong>First derivative:</strong> \\[L_A'(w) = -\\frac{1}{2}\\frac{e^{-w}}{1 + e^{-w}} + \\frac{e^{2w}}{1 + e^{2w}} = -\\frac{1}{2(1 + e^w)} + \\frac{1}{1 + e^{-2w}}.\\]</li><li><strong>Stationary equation \\(L_A'(w^\\star) = 0\\):</strong> \\[2(1 + e^{w^\\star}) = 1 + e^{-2w^\\star} \\;\\Longleftrightarrow\\; 2u^3 + u^2 - 1 = 0 \\quad (u := e^{w^\\star} &gt; 0).\\]</li><li><strong>Unique positive root:</strong> \\(g(u) = 2u^3 + u^2 - 1\\) is strictly increasing on \\((0,\\infty)\\) with \\(g(0) = -1 &lt; 0 &lt; g(1) = 2\\), yielding the unique root \\(u^\\star \\approx 0.657298\\) and \\[w^\\star = \\ln(u^\\star) \\approx -0.419617, \\qquad L_A(w^\\star) \\approx 0.641955.\\]</li></ol>\n<blockquote><p>Because \\(L_A\\) is convex (in fact strictly convex), this stationary point is automatically the <strong>unique global minimizer</strong> on \\(\\mathbb{R}\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Worked Algebraic Calculation"
 }
];
