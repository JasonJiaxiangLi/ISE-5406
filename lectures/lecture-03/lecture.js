const course={"title": "Projection & Separating Hyperplanes", "number": "03", "filename": "lecture-03.ipynb"};
const lecture=[
 {
  "id": "l03-title",
  "title": "Lecture 3 — Projection & Separating Hyperplanes",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 3 — Projection &amp;<br>Separating Hyperplanes</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Closest-Point Theorem, Variational Inequality, Separation, Supporting Hyperplanes &amp; SVM</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §2.4 (5 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §2.5, §8.1</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l03-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Projection</span>\n    <h3>Closest-Point Theorem</h3>\n    <p>Existence &amp; uniqueness of \\(\\Pi_S(z)\\) on closed convex sets via Weierstrass.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Characterization</span>\n    <h3>Obtuse-Angle Inequality</h3>\n    <p>\\((z - \\Pi_S(z))^\\top(w - \\Pi_S(z)) \\le 0\\) and closed-form ML projections.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Separation</span>\n    <h3>Separating Hyperplanes</h3>\n    <p>Strict point–set separation directly from \\(p = z - \\Pi_S(z)\\) and disjoint convex sets.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Support &amp; SVM</span>\n    <h3>Supporting Hyperplanes</h3>\n    <p>Boundary tangents, corner cones, and separating convex hulls in SVM.</p>\n  </div>\n</div>\n<blockquote><p>Goal: prove projection existence/uniqueness, derive separating and supporting hyperplanes from the obtuse-angle inequality, and link them to SVMs.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 3 · Outline"
 },
 {
  "id": "l03-proj-setup",
  "title": "The Closest-Point (Euclidean Projection) Problem",
  "body": "<p>Given a nonempty set \\(S \\subseteq \\mathbb{R}^d\\) and any point \\(z \\in \\mathbb{R}^d\\), the <strong>Euclidean projection</strong> onto \\(S\\) solves \\[\\Pi_S(z) := \\operatorname*{argmin}_{w \\in S}\\; \\|w - z\\|_2^2 \\qquad \\Longleftrightarrow \\qquad \\min_{w \\in S}\\; \\tfrac{1}{2}\\|w - z\\|_2^2.\\]</p>\n<ul><li>If \\(z \\in S\\), then \\(\\Pi_S(z) = z\\) trivially (distance \\(0\\)).</li><li>If \\(S\\) is <strong>not closed</strong>, \\(\\Pi_S(z)\\) may not exist (e.g., \\(z = 0\\) onto \\(S = (1, 2]\\)).</li><li>If \\(S\\) is <strong>not convex</strong>, \\(\\Pi_S(z)\\) need not be unique (e.g., \\(z = 0\\) onto the circle \\(\\{w : \\|w\\|_2 = 1\\}\\) has infinitely many closest points).</li></ul>\n<blockquote><p><strong>Why today matters twice:</strong> Projection directly powers Projected Gradient Descent (Unit 4), and its optimality condition proves both the Separating and Supporting Hyperplane Theorems!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Projection · Problem Setup"
 },
 {
  "id": "l03-proj-theorem",
  "title": "Theorem: Existence and Uniqueness of Projection",
  "body": "<p><strong>Theorem (Projection Theorem).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be <strong>nonempty, closed, and convex</strong>. For every \\(z \\in \\mathbb{R}^d\\), there exists a <strong>unique</strong> point \\(w^\\star = \\Pi_S(z) \\in S\\) minimizing \\(\\|w - z\\|_2\\).</p>\n<ul><li><strong>Existence:</strong> \\(f(w) = \\|w - z\\|_2^2\\) is continuous and coercive on closed \\(S \\ne \\emptyset\\) \\(\\implies\\) minimizer exists (Lecture 2!).</li><li><strong>Uniqueness:</strong> Suppose \\(w_1, w_2 \\in S\\) both achieve minimum squared distance \\(d^\\star = \\|w_1-z\\|_2^2 = \\|w_2-z\\|_2^2\\). Apply the <strong>parallelogram identity</strong> to \\(u = w_1 - z\\) and \\(v = w_2 - z\\): \\[\\left\\|\\frac{u + v}{2}\\right\\|_2^2 = \\frac{1}{2}\\|u\\|_2^2 + \\frac{1}{2}\\|v\\|_2^2 - \\frac{1}{4}\\|u - v\\|_2^2.\\]</li></ul>\n<blockquote><p>Complete the uniqueness proof in 2 lines using convexity of \\(S\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>By <strong>convexity</strong> of \\(S\\), the midpoint \\(\\bar w = \\frac{w_1 + w_2}{2} \\in S\\). Substituting \\(u = w_1 - z,\\; v = w_2 - z\\) into the parallelogram identity: \\[d^\\star \\;\\overset{\\text{opt}}{\\le}\\; \\|\\bar w - z\\|_2^2 \\;\\overset{\\text{parallelogram}}{=}\\; d^\\star - \\tfrac{1}{4}\\|w_1 - w_2\\|_2^2 \\implies \\|w_1 - w_2\\|_2^2 \\le 0 \\implies w_1 = w_2. \\qquad \\square\\]</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Projection · Existence & Uniqueness"
 },
 {
  "id": "l03-proj-viz",
  "title": "The Obtuse-Angle Variational Inequality",
  "body": "<p>Drag external point \\(z\\) and feasible test point \\(w \\in S\\): verify \\((z - \\Pi_S(z))^\\top(w - \\Pi_S(z)) \\le 0\\) (angle \\(\\ge 90^\\circ\\)) for every \\(w \\in S\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Projection · Interactive Geometry",
  "figure": "projection-angle"
 },
 {
  "id": "l03-obtuse-proof",
  "title": "Characterization of Projection: Theorem & Sufficiency",
  "body": "<p><strong>Theorem (Obtuse-Angle Variational Inequality).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty, closed, and convex, and let \\(z \\in \\mathbb{R}^d\\). Then \\[w^\\star = \\Pi_S(z) \\quad \\Longleftrightarrow \\quad w^\\star \\in S \\;\\;\\text{and}\\;\\; (z - w^\\star)^\\top(w - w^\\star) \\le 0 \\quad \\forall\\, w \\in S.\\]</p>\n<p><em>Idea for (\\(\\Longleftarrow\\)):</em> Insert \\(w^\\star\\) inside \\(\\|w - z\\|_2^2\\) and expand the square!</p>\n<p><strong>Proof of (\\(\\Longleftarrow\\)) Sufficiency:</strong> For any \\(w \\in S\\), write \\(w - z = (w - w^\\star) + (w^\\star - z)\\): \\[\\|w - z\\|_2^2 = \\|w - w^\\star\\|_2^2 + \\|w^\\star - z\\|_2^2 + 2(w^\\star - z)^\\top(w - w^\\star) \\;\\overset{\\text{VI}}{\\ge}\\; \\|w^\\star - z\\|_2^2,\\] since \\(\\|w - w^\\star\\|_2^2 \\ge 0\\) and \\((w^\\star - z)^\\top(w - w^\\star) = -(z - w^\\star)^\\top(w - w^\\star) \\ge 0\\). Hence \\(w^\\star = \\Pi_S(z)\\). \\(\\square\\)</p>",
  "bottom": "",
  "layout": "proof",
  "section": "Projection · Characterization (1/2)"
 },
 {
  "id": "l03-obtuse-nec",
  "title": "Characterization of Projection: Necessity Proof (⇒)",
  "body": "<p>Now assume \\(w^\\star = \\Pi_S(z)\\) and pick any \\(w \\in S\\).</p>\n<p><em>Idea for (\\(\\implies\\)):</em> Test feasible segment \\(w_t = (1-t)w^\\star + tw = w^\\star + t(w - w^\\star) \\overset{\\text{convex}}{\\in} S\\) for \\(t \\in (0, 1]\\)!</p>\n<p><strong>Step 1 (Optimality along segment):</strong> \\[\\|w^\\star - z\\|_2^2 \\;\\overset{\\text{opt}}{\\le}\\; \\|w_t - z\\|_2^2 = \\|(w^\\star - z) + t(w - w^\\star)\\|_2^2 = \\|w^\\star - z\\|_2^2 + 2t(w^\\star - z)^\\top(w - w^\\star) + t^2\\|w - w^\\star\\|_2^2.\\]</p><div class=\"solution\" data-reveal=\"1\"><p><strong>Step 2 (Cancel \\(\\|w^\\star - z\\|_2^2\\), divide by \\(2t &gt; 0\\), and let \\(t \\downarrow 0\\)):</strong> \\[0 \\le 2t(w^\\star - z)^\\top(w - w^\\star) + t^2\\|w - w^\\star\\|_2^2 \\implies (z - w^\\star)^\\top(w - w^\\star) \\le \\frac{t}{2}\\|w - w^\\star\\|_2^2 \\xrightarrow{t \\downarrow 0} 0.\\] Therefore \\((z - w^\\star)^\\top(w - w^\\star) \\le 0\\) for every \\(w \\in S\\). <em>(Immediate corollary: \\(\\Pi_S\\) is 1-Lipschitz / non-expansive — proved in <strong>Appendix A</strong> at the end of the slides.)</em> \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Projection · Characterization (2/2)"
 },
 {
  "id": "l03-proj-formulas",
  "title": "Closed-Form Projections Used in Optimization & ML",
  "body": "<p>Each formula below is verified directly by the obtuse-angle inequality (worked in <strong>Appendix B</strong> at the end of the slides):</p>\n<table><thead><tr><th style=\"text-align:left\">Convex set \\(S\\)</th><th style=\"text-align:left\">Exact projection \\(\\Pi_S(z)\\)</th><th style=\"text-align:left\">Typical application</th></tr></thead><tbody><tr><td style=\"text-align:left\">Nonnegative orthant \\(\\mathbb{R}_+^d\\)</td><td style=\"text-align:left\">\\(\\max(z, 0)\\) (componentwise ReLU)</td><td style=\"text-align:left\">Nonnegative matrix factorization, dual variables</td></tr><tr><td style=\"text-align:left\">Box \\([l, u] = \\prod_j [l_j, u_j]\\)</td><td style=\"text-align:left\">\\(\\min(\\max(z, l), u)\\) (clipping)</td><td style=\"text-align:left\">Bounded weights, SVM dual box \\(0 \\le \\alpha_i \\le C\\)</td></tr><tr><td style=\"text-align:left\">\\(\\ell_2\\) ball \\(\\{w : \\|w\\|_2 \\le R\\}\\)</td><td style=\"text-align:left\">\\(z\\) if \\(\\|z\\|_2 \\le R\\), else \\(R \\dfrac{z}{\\|z\\|_2}\\)</td><td style=\"text-align:left\">Gradient/weight clipping, constrained ERM</td></tr><tr><td style=\"text-align:left\">Hyperplane \\(\\{w : a^\\top w = b\\}\\)</td><td style=\"text-align:left\">\\(z - \\dfrac{a^\\top z - b}{\\|a\\|_2^2}\\,a\\)</td><td style=\"text-align:left\">Linear equality feasibility step</td></tr></tbody></table>\n<blockquote><p>Note: for the hyperplane, \\(z - \\Pi_S(z)\\) is parallel to \\(a\\), so \\((z - \\Pi_S(z))^\\top(w - \\Pi_S(z)) = 0\\) (exact \\(90^\\circ\\) orthogonality!).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Projection · Practical Formulas"
 },
 {
  "id": "l03-quiz-1",
  "title": "Quiz 1: Projection Existence, Uniqueness & Obtuse Angle",
  "body": "<p>Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty, closed, and convex, and let \\(w^\\star = \\Pi_S(z)\\). Which statement holds for <strong>every</strong> \\(w \\in S\\)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Projection Theorem",
  "quiz": {
   "choices": [
    "\\((z - w^\\star)^\\top(w - w^\\star) = 0\\) always (strict \\(90^\\circ\\) right angle).",
    "\\((z - w^\\star)^\\top(w - w^\\star) \\le 0\\) (angle between \\(z - w^\\star\\) and \\(w - w^\\star\\) is at least \\(90^\\circ\\)).",
    "\\((z - w^\\star)^\\top(w - w^\\star) \\ge 0\\) (acute angle toward \\(z\\))."
   ],
   "correct": 1,
   "rationale": "The obtuse-angle variational inequality states \\((z - w^\\star)^\\top(w - w^\\star) \\le 0\\) for all \\(w \\in S\\); strict equality \\(=0\\) holds for affine subspaces, whereas strict inequality \\(&lt;0\\) happens at corners or interior points.",
   "feedback": [
    "Equality \\(=0\\) holds on a hyperplane/subspace, but at a box corner or for interior points \\(w \\in S\\), the angle is strictly greater than \\(90^\\circ\\) (dot product \\(&lt; 0\\)).",
    "",
    "If \\((z - w^\\star)^\\top(w - w^\\star) &gt; 0\\), moving slightly from \\(w^\\star\\) toward \\(w\\) strictly decreases the distance to \\(z\\), contradicting optimality."
   ]
  }
 },
 {
  "id": "l03-hyperplanes",
  "title": "Hyperplanes, Halfspaces, and Separation",
  "body": "<p>Given a nonzero normal vector \\(p \\in \\mathbb{R}^d \\setminus \\{0\\}\\) and scalar \\(\\alpha \\in \\mathbb{R}\\):</p>\n<ul><li><strong>Hyperplane:</strong> \\(H = \\{w \\in \\mathbb{R}^d : p^\\top w = \\alpha\\}\\).</li><li><strong>Closed halfspaces:</strong> \\(H_- = \\{w : p^\\top w \\le \\alpha\\}\\) and \\(H_+ = \\{w : p^\\top w \\ge \\alpha\\}\\).</li></ul>\n<p>Let \\(S_1, S_2 \\subseteq \\mathbb{R}^d\\) be nonempty sets. A hyperplane \\(H = \\{w : p^\\top w = \\alpha\\}\\) (\\(p \\ne 0\\)):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Separates \\(S_1\\) and \\(S_2\\)</h3>\n    \\[p^\\top w_1 \\le \\alpha \\le p^\\top w_2 \\qquad \\forall\\, w_1 \\in S_1,\\; w_2 \\in S_2\\]\n    <p>(Points may lie on \\(H\\) itself.)</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Strictly Separates \\(S_1\\) and \\(S_2\\)</h3>\n    \\[p^\\top w_1 \\le \\alpha - \\delta &lt; \\alpha + \\delta \\le p^\\top w_2 \\quad (\\delta &gt; 0)\\]\n    <p>Equivalently, \\(\\sup_{w_1 \\in S_1} p^\\top w_1 &lt; \\inf_{w_2 \\in S_2} p^\\top w_2\\).</p>\n  </div>\n</div>\n<blockquote><p>In binary classification, a linear classifier \\(p^\\top x = \\alpha\\) separates positive and negative feature sets \\(X_+\\) and \\(X_-\\).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Separation · Definitions"
 },
 {
  "id": "l03-strict-sep",
  "title": "Strict Separation of a Point and a Closed Convex Set",
  "body": "<p><strong>Theorem (Strict Separation).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty, <strong>closed, and convex</strong>, and let \\(z \\notin S\\). Then there exist \\(p \\in \\mathbb{R}^d \\setminus \\{0\\}\\) and \\(\\alpha \\in \\mathbb{R}\\) strictly separating \\(S\\) and \\(\\{z\\}\\): \\[p^\\top w &lt; \\alpha &lt; p^\\top z \\qquad \\forall\\, w \\in S.\\]</p>\n<p><strong>Constructive proof directly from projection:</strong> Let \\(w^\\star = \\Pi_S(z) \\in S\\) and set \\(p := z - w^\\star\\).</p>\n<ul><li>Since \\(z \\notin S\\) and \\(w^\\star \\in S\\), we have \\(p = z - w^\\star \\ne 0\\), so \\(\\|p\\|_2^2 &gt; 0\\).</li><li>By the obtuse-angle inequality, \\(p^\\top(w - w^\\star) \\le 0\\) for all \\(w \\in S\\), i.e., \\(p^\\top w \\le p^\\top w^\\star\\).</li></ul>\n<blockquote><p>Finish the proof by evaluating \\(p^\\top z - p^\\top w^\\star\\) and choosing the midpoint threshold \\(\\alpha\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Compute \\(p^\\top z - p^\\top w^\\star = p^\\top(z - w^\\star) = \\|p\\|_2^2 &gt; 0\\). Therefore for every \\(w \\in S\\): \\[p^\\top w \\le p^\\top w^\\star &lt; \\underbrace{\\tfrac{1}{2}p^\\top(w^\\star + z)}_{=: \\alpha} &lt; p^\\top z,\\] with strict separation gap \\(\\tfrac{1}{2}\\|z - w^\\star\\|_2^2 &gt; 0\\) on both sides of \\(\\alpha\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Separation · Core Theorem"
 },
 {
  "id": "l03-sep-viz",
  "title": "Constructing the Separating Hyperplane via Projection",
  "body": "<p>Drag \\(z \\notin S\\) around the convex polygon \\(S\\): normal \\(p = z - \\Pi_S(z)\\) and midpoint hyperplane \\(p^\\top w = \\frac{1}{2}p^\\top(z + \\Pi_S(z))\\) strictly separate \\(z\\) from \\(S\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Separation · Interactive Construction",
  "figure": "separating-hyperplane"
 },
 {
  "id": "l03-two-sets",
  "title": "Separating Two Disjoint Convex Sets",
  "body": "<p>Let \\(S_1, S_2 \\subseteq \\mathbb{R}^d\\) be nonempty, disjoint (\\(S_1 \\cap S_2 = \\emptyset\\)), and convex. Form the <strong>difference set</strong> \\(D := S_1 - S_2 = \\{u - v : u \\in S_1, v \\in S_2\\}\\) (convex, with \\(0 \\notin D\\)).</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card tone-teal\">\n    <h3>Strict Separation (Compact + Closed)</h3>\n    <p>If \\(S_1\\) is <strong>compact</strong> and \\(S_2\\) is <strong>closed</strong>, then \\(D = S_1 - S_2\\) is closed and convex with \\(0 \\notin D\\).</p>\n    <p>Apply point–set separation to \\(0 \\notin D\\): \\(\\exists\\, p \\ne 0, \\delta &gt; 0\\) with \\(p^\\top(u - v) \\ge \\delta \\;\\forall u\\in S_1, v\\in S_2\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>General Separation (No Compactness)</h3>\n    <p>Disjoint convex \\(S_1, S_2\\) always admit a (non-strict) separating hyperplane \\(p^\\top u \\le \\alpha \\le p^\\top v\\).</p>\n    <p><strong>Why compactness matters for strict:</strong> \\(S_1 = \\{(u,v): uv \\ge 1, u&gt;0\\}\\) and \\(S_2 = \\{v \\le 0\\}\\) are closed, convex, disjoint—yet distance is \\(0\\) (no strict gap!).</p>\n  </div>\n</div>\n<blockquote><p>In Lecture 23 (Unit 4), this separation theorem proves <strong>Farkas&#x27; lemma</strong>, which directly yields the nonlinear <strong>KKT conditions</strong>.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Separation · Two Convex Sets"
 },
 {
  "id": "l03-quiz-2",
  "title": "Quiz 2: Hypotheses for Strict Separation",
  "body": "<p>Let \\(S_1 = \\{(w_1, w_2) \\in \\mathbb{R}^2 : w_1 &gt; 0,\\; w_1 w_2 \\ge 1\\}\\) and \\(S_2 = \\{(w_1, w_2) : w_2 \\le 0\\}\\). Both are closed, convex, and disjoint. Can a hyperplane <strong>strictly</strong> separate them?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Separating Hyperplanes",
  "quiz": {
   "choices": [
    "Yes—any two closed, disjoint convex sets can be strictly separated.",
    "No—their infimum distance is \\(0\\) as \\(w_1 \\to \\infty\\), so \\(w_2 = 0\\) separates them non-strictly, but no strict gap exists.",
    "No—because \\(S_1\\) is not convex."
   ],
   "correct": 1,
   "rationale": "Both sets are closed and convex, and \\(w_2 = 0\\) gives \\(w_2 \\ge 0\\) on \\(S_1\\) and \\(w_2 \\le 0\\) on \\(S_2\\); however \\((t, 1/t) \\in S_1\\) approaches \\((t, 0) \\in S_2\\) with distance \\(1/t \\to 0\\), preventing strict separation because neither set is compact.",
   "feedback": [
    "Closedness alone is not enough for strict separation when both sets are unbounded; at least one must be compact (so \\(S_1 - S_2\\) stays closed).",
    "",
    "\\(S_1\\) is the epigraph of the convex function \\(1/w_1\\) on \\((0, \\infty)\\), so \\(S_1\\) is convex and closed."
   ]
  }
 },
 {
  "id": "l03-supporting",
  "title": "The Supporting Hyperplane Theorem",
  "body": "<p>A hyperplane \\(H = \\{w : p^\\top w = p^\\top \\bar w\\}\\) (\\(p \\ne 0\\)) <strong>supports</strong> \\(S\\) at \\(\\bar w \\in \\partial S\\) if \\(p^\\top w \\le p^\\top \\bar w\\) for all \\(w \\in S\\).</p>\n<p><strong>Theorem (Supporting Hyperplane).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty and convex, and let \\(\\bar w \\in \\partial S\\). Then there exists \\(p \\in \\mathbb{R}^d \\setminus \\{0\\}\\) such that \\[p^\\top w \\le p^\\top \\bar w \\qquad \\forall\\, w \\in S.\\]</p>\n<p><strong>Proof (limiting projection normals):</strong> Because \\(\\bar w \\in \\partial S\\), choose a sequence \\(z_k \\notin \\operatorname{cl}(S)\\) with \\(z_k \\to \\bar w\\).</p>\n<ol><li>Apply strict separation to \\(z_k \\notin \\operatorname{cl}(S)\\) to get unit normal \\(p_k = \\dfrac{z_k - \\Pi_{\\operatorname{cl}(S)}(z_k)}{\\|z_k - \\Pi_{\\operatorname{cl}(S)}(z_k)\\|_2}\\) (\\(\\|p_k\\|_2 = 1\\)) with \\(p_k^\\top w &lt; p_k^\\top z_k\\) for all \\(w \\in S\\).</li></ol>\n<blockquote><p>Complete Step 2 using compactness of the unit sphere \\(\\{p : \\|p\\|_2 = 1\\}\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><ol><li>Because \\(\\{p_k\\}\\) lies in the compact unit sphere \\(\\|p\\|_2 = 1\\), Bolzano–Weierstrass yields a convergent subsequence \\(p_{k_j} \\to p\\) with \\(\\|p\\|_2 = 1\\) (hence \\(p \\ne 0\\)). Letting \\(j \\to \\infty\\) in \\(p_{k_j}^\\top w &lt; p_{k_j}^\\top z_{k_j}\\) gives \\(p^\\top w \\le p^\\top \\bar w\\) for every \\(w \\in S\\). \\(\\square\\)</li></ol></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Supporting Hyperplanes · Boundary Geometry"
 },
 {
  "id": "l03-support-viz",
  "title": "Supporting Hyperplanes: Smooth Boundary vs. Corners",
  "body": "<p>Switch between a <strong>smooth \\(\\ell_2\\) disk</strong> and the <strong>\\(\\ell_1\\) diamond</strong> and drag the boundary angle:</p>\n<ul><li>At every smooth boundary point, the supporting hyperplane normal \\(p\\) is <strong>unique</strong> (up to positive scaling).</li><li>At a <strong>corner</strong> of the \\(\\ell_1\\) diamond, an entire <strong>cone of normals</strong> supports \\(S\\)!</li></ul>\n<blockquote><p>This exact contrast foreshadows Lecture 6: smooth gradients \\(\\nabla f\\) (unique tangent) vs. nonsmooth <strong>subdifferentials</strong> \\(\\partial f\\) (cone of supporting slopes)!</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Supporting Hyperplanes · Smooth vs. Corner",
  "figure": "supporting-hyperplane"
 },
 {
  "id": "l03-svm-bridge",
  "title": "Geometric Meaning of Hard-Margin SVM",
  "body": "<p>Given finite positive and negative training sets \\(X_+ = \\{x_i : y_i = +1\\}\\) and \\(X_- = \\{x_i : y_i = -1\\}\\) in \\(\\mathbb{R}^d\\):</p>\n<ul><li>Their convex hulls \\(C_+ = \\operatorname{conv}(X_+)\\) and \\(C_- = \\operatorname{conv}(X_-)\\) are <strong>compact convex polytopes</strong> (by Carathéodory).</li><li><strong>Linear separability criterion:</strong> \\[X_+,\\, X_- \\text{ are strictly linearly separable} \\quad \\Longleftrightarrow \\quad C_+ \\cap C_- = \\emptyset.\\]</li><li><strong>Maximum margin = closest pair of points:</strong> Let \\((u^\\star, v^\\star) = \\operatorname*{argmin}_{u\\in C_+,\\; v\\in C_-} \\|u - v\\|_2^2\\) (exists since \\(C_+ \\times C_-\\) is compact!).</li><li>Setting \\(p = u^\\star - v^\\star\\) gives the <strong>exact maximum-margin hyperplane</strong> perpendicular to \\(u^\\star - v^\\star\\), with margin width \\(\\|u^\\star - v^\\star\\|_2 = \\dfrac{2}{\\|w^\\star\\|_2}\\)!</li><li>The vertices active in \\(u^\\star\\) and \\(v^\\star\\) are precisely the <strong>support vectors</strong> from Lecture 1!</li></ul>\n<blockquote><p><strong>Lecture 1 dataset check:</strong> \\(u^\\star = (2.5, 2.5) \\in C_+\\) (midpoint of \\((2,3),(3,2)\\)) and \\(v^\\star = (0.5, 0.5) \\in C_-\\) (midpoint of \\((0,1),(1,0)\\)) have distance \\(\\|u^\\star - v^\\star\\|_2 = \\|(2,2)\\|_2 = 2\\sqrt{2} = \\text{SVM margin}\\)!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Application · Convex Hulls & SVM"
 },
 {
  "id": "l03-quiz-3",
  "title": "Quiz 3: Supporting Hyperplanes & Linear Separability",
  "body": "<p>For two finite training sets \\(X_+, X_- \\subset \\mathbb{R}^d\\), which statement is mathematically correct?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Supporting Hyperplanes & SVM",
  "quiz": {
   "choices": [
    "\\(X_+\\) and \\(X_-\\) are strictly linearly separable iff \\(X_+ \\cap X_- = \\emptyset\\).",
    "\\(X_+\\) and \\(X_-\\) are strictly linearly separable iff \\(\\operatorname{conv}(X_+) \\cap \\operatorname{conv}(X_-) = \\emptyset\\).",
    "Every boundary point of a convex polytope has a unique unit supporting normal."
   ],
   "correct": 1,
   "rationale": "Because finite convex hulls \\(\\operatorname{conv}(X_+)\\) and \\(\\operatorname{conv}(X_-)\\) are compact and convex, strict separation holds iff they are disjoint; any point in their intersection cannot lie on opposite sides of any hyperplane.",
   "feedback": [
    "Disjoint raw point sets can still be interleaved (e.g., XOR in \\(\\mathbb{R}^2\\)), making their convex hulls intersect.",
    "",
    "Vertices (corners) of a polytope admit an entire cone of supporting hyperplanes—only smooth boundary points have a unique unit normal."
   ]
  }
 },
 {
  "id": "l03-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 4",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>Closed convex \\(S \\ne \\emptyset \\implies \\Pi_S(z)\\) exists, is unique, and satisfies \\((z - \\Pi_S(z))^\\top(w - \\Pi_S(z)) \\le 0\\;\\forall w\\in S\\).</li>\n      <li>Normal \\(p = z - \\Pi_S(z)\\) immediately proves strict point–set separation; limiting unit normals prove the Supporting Hyperplane Theorem.</li>\n      <li>Max-margin SVM = closest-point distance between compact hulls \\(\\operatorname{conv}(X_+)\\) and \\(\\operatorname{conv}(X_-)\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Readings &amp; Deadlines</h3>\n    <ul>\n      <li><strong>Primary (5 pp):</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §2.4 (projection, obtuse angle &amp; separation)</li>\n      <li><em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §2.5 &amp; §8.1</li>\n      <li><strong>HW1 released today</strong> (due Thu Feb 11).</li>\n      <li><em>Next meeting (Lecture 4):</em> Convex functions, epigraphs, minimizer sets &amp; logistic regression nonattainment.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Compute \\(\\Pi_S(z)\\) for \\(z = (3, -1, 4)\\) onto (a) \\(\\mathbb{R}_+^3\\), (b) the \\(\\ell_2\\) ball \\(\\|w\\|_2 \\le \\sqrt{26}/2\\), and (c) the hyperplane \\(w_1 + w_2 + w_3 = 0\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>(a) \\(\\max(z, 0) = (3, 0, 4)\\). (b) \\(\\|z\\|_2 = \\sqrt{9 + 1 + 16} = \\sqrt{26} &gt; \\frac{\\sqrt{26}}{2}\\), so \\(\\Pi(z) = \\frac{1}{2}z = (1.5, -0.5, 2)\\). (c) \\(a = (1,1,1)\\) has \\(a^\\top z = 6,\\; \\|a\\|_2^2 = 3\\), so \\(\\Pi(z) = z - \\frac{6}{3}(1,1,1) = (1, -3, 2)\\).</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 3 · Summary & Next Meeting"
 },
 {
  "id": "l03-app-nonexpansive",
  "title": "Appendix A: Non-Expansiveness of Projection",
  "body": "<p><strong>Theorem (Firm Non-Expansiveness).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty, closed, and convex. For all \\(z_1, z_2 \\in \\mathbb{R}^d\\): \\[\\|\\Pi_S(z_1) - \\Pi_S(z_2)\\|_2^2 \\le (z_1 - z_2)^\\top\\bigl(\\Pi_S(z_1) - \\Pi_S(z_2)\\bigr),\\] and therefore \\(\\|\\Pi_S(z_1) - \\Pi_S(z_2)\\|_2 \\le \\|z_1 - z_2\\|_2\\) (projection is \\(1\\)-Lipschitz!).</p>\n<p><strong>Proof (2 lines from obtuse-angle inequalities):</strong> Let \\(u_1 = \\Pi_S(z_1)\\) and \\(u_2 = \\Pi_S(z_2)\\).</p>\n<ol><li>Since \\(u_2 \\in S\\) and \\(u_1 \\in S\\), the variational inequality gives \\((z_1 - u_1)^\\top(u_2 - u_1) \\le 0\\) and \\((z_2 - u_2)^\\top(u_1 - u_2) \\le 0\\).</li><li>Add the two inequalities and apply Cauchy–Schwarz: \\[(u_1 - u_2)^\\top\\bigl((u_1 - u_2) - (z_1 - z_2)\\bigr) \\le 0 \\implies \\|u_1 - u_2\\|_2^2 \\le (z_1 - z_2)^\\top(u_1 - u_2) \\le \\|z_1 - z_2\\|_2\\|u_1 - u_2\\|_2. \\quad \\square\\]</li></ol>\n<blockquote><p>We will use this exact inequality in Unit 4 (Lecture 27) to prove convergence of Projected Gradient Descent!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Key Algorithmic Property"
 },
 {
  "id": "l03-app-formulas",
  "title": "Appendix B: Verifying the ℓ₂-Ball and Hyperplane Formulas",
  "body": "<p>Using the obtuse-angle test \\((z - w^\\star)^\\top(w - w^\\star) \\le 0\\;\\forall w \\in S\\):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · \\(\\ell_2\\) Ball \\(S = \\{w : \\|w\\|_2 \\le R\\}\\)</h3>\n    <p>When \\(\\|z\\|_2 &gt; R\\), set \\(w^\\star = R\\frac{z}{\\|z\\|_2} \\in S\\). Then \\(z - w^\\star = \\bigl(1 - \\frac{R}{\\|z\\|_2}\\bigr)z\\) with factor \\(&gt; 0\\).</p>\n    <p>For every \\(w \\in S\\), Cauchy–Schwarz gives \\(z^\\top w \\le \\|z\\|_2\\|w\\|_2 \\le R\\|z\\|_2 = z^\\top w^\\star\\), so \\((z - w^\\star)^\\top(w - w^\\star) \\le 0\\). \\(\\square\\)</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Hyperplane \\(S = \\{w : a^\\top w = b\\}\\) (\\(a \\ne 0\\))</h3>\n    <p>Set \\(w^\\star = z - \\frac{a^\\top z - b}{\\|a\\|_2^2}a\\). Check feasibility: \\(a^\\top w^\\star = a^\\top z - (a^\\top z - b) = b\\).</p>\n    <p>For any \\(w \\in S\\), \\(a^\\top(w - w^\\star) = b - b = 0\\), so \\((z - w^\\star)^\\top(w - w^\\star) = \\frac{a^\\top z - b}{\\|a\\|_2^2}\\,a^\\top(w - w^\\star) = 0 \\le 0\\). \\(\\square\\)</p>\n  </div>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Worked Verification"
 }
];
