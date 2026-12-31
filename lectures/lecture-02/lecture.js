const course={"title": "Convex Sets, Compactness & Attainment", "number": "02", "filename": "lecture-02.ipynb"};
const lecture=[
 {
  "id": "l02-title",
  "title": "Lecture 2 — Convex Sets, Compactness & Attainment",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"title-main\">Lecture 2 — Convex Sets,<br>Compactness &amp; Attainment</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Convex Geometry, Topological Foundations, Weierstrass’ Theorem, and Coercivity</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a> §1.5, §2.1 (7 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a> §2.1–2.3</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l02-outline",
  "title": "Outline & Learning Goals",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Convex Sets</span>\n    <h3>Segments, Hulls &amp; Cones</h3>\n    <p>Convex combinations, polyhedra, \\(\\ell_p\\) balls, probability simplex, and \\(\\mathbb{S}_+^d\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Preservation</span>\n    <h3>Operations on Convex Sets</h3>\n    <p>Intersections, affine maps, Cartesian products, and why unions fail.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Topology</span>\n    <h3>Closed &amp; Compact Sets</h3>\n    <p>Open balls, limit points, Heine–Borel, and Bolzano–Weierstrass in \\(\\mathbb{R}^d\\).</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Existence</span>\n    <h3>Weierstrass &amp; Coercivity</h3>\n    <p>Proving attainment on compact sets and on \\(\\mathbb{R}^d\\) via regularized sublevels.</p>\n  </div>\n</div>\n<blockquote><p>Goal: recognize convex and compact feasible sets, prove convexity preservation, and certify when a global minimizer exists.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 2 · Outline"
 },
 {
  "id": "l02-convex-def",
  "title": "Lines, Line Segments, and Convex Sets",
  "body": "<p>For \\(w_1, w_2 \\in \\mathbb{R}^d\\), the <strong>line segment</strong> joining them is \\(\\{(1-\\lambda)w_1 + \\lambda w_2 : \\lambda \\in [0, 1]\\}\\).</p>\n<p>A set \\(S \\subseteq \\mathbb{R}^d\\) is <strong>convex</strong> if every segment between points of \\(S\\) stays in \\(S\\): \\[(1-\\lambda)w_1 + \\lambda w_2 \\in S \\qquad \\forall\\, w_1, w_2 \\in S,\\; \\forall\\, \\lambda \\in [0, 1].\\]</p>\n<table><thead><tr><th style=\"text-align:left\">Canonical convex set</th><th style=\"text-align:left\">Definition</th><th style=\"text-align:left\">Role in ISE 5406 &amp; ML</th></tr></thead><tbody><tr><td style=\"text-align:left\">Halfspace / Polyhedron</td><td style=\"text-align:left\">\\(\\{w : a^\\top w \\le b\\}\\), \\(\\{w : Aw \\le b\\}\\)</td><td style=\"text-align:left\">LP (ISE 5405), SVM margin inequalities</td></tr><tr><td style=\"text-align:left\">Norm ball (\\(\\ell_p\\), \\(p \\ge 1\\))</td><td style=\"text-align:left\">\\(\\{w \\in \\mathbb{R}^d : \\|w\\|_p \\le R\\}\\)</td><td style=\"text-align:left\">Ridge (\\(\\ell_2\\)) &amp; LASSO (\\(\\ell_1\\)) constraints</td></tr><tr><td style=\"text-align:left\">Probability simplex \\(\\Delta_d\\)</td><td style=\"text-align:left\">\\(\\{w \\ge 0 : \\mathbf{1}^\\top w = 1\\}\\)</td><td style=\"text-align:left\">Categorical distributions, attention weights</td></tr><tr><td style=\"text-align:left\">PSD cone \\(\\mathbb{S}_+^d\\)</td><td style=\"text-align:left\">\\(\\{W = W^\\top : u^\\top W u \\ge 0\\;\\forall u\\}\\)</td><td style=\"text-align:left\">Covariance / kernel matrices, SDP</td></tr></tbody></table>\n<blockquote><p>By convention, \\(\\emptyset\\) and every singleton \\(\\{w_0\\}\\) are convex.</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Convex Geometry · Definitions"
 },
 {
  "id": "l02-convex-viz",
  "title": "Testing Convexity via Segment Interpolation",
  "body": "<p>Switch sets and drag \\(\\lambda \\in [0, 1]\\) to move \\(w(\\lambda) = (1-\\lambda)w_1 + \\lambda w_2\\) along the chord between \\(w_1, w_2 \\in S\\).</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Convex Geometry · Interactive Test",
  "figure": "convex-blend"
 },
 {
  "id": "l02-hulls-cones",
  "title": "Affine Sets, Convex Hulls, and Convex Cones",
  "body": "<p>Given points \\(w_1, \\dots, w_k \\in S\\) and scalars \\(\\lambda_1, \\dots, \\lambda_k \\in \\mathbb{R}\\), form \\(\\sum_{i=1}^k \\lambda_i w_i\\):</p>\n<div class=\"ise-grid-3\">\n  <div class=\"ise-card\">\n    <h3>Affine Set / Hull</h3>\n    <p>Requires \\(\\sum_{i=1}^k \\lambda_i = 1\\) (signs unrestricted).</p>\n    <p>Example: solution set \\(\\{w : Xw = y\\}\\) of linear equations.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Convex Hull \\(\\operatorname{conv}(S)\\)</h3>\n    <p>Requires \\(\\lambda_i \\ge 0\\) and \\(\\sum_{i=1}^k \\lambda_i = 1\\).</p>\n    <p>Smallest convex set containing \\(S\\); \\(\\operatorname{conv}(\\{e_1,\\dots,e_d\\}) = \\Delta_d\\).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Convex Cone \\(K\\)</h3>\n    <p>Requires \\(\\lambda_i \\ge 0\\) (sum unrestricted); \\(0 \\in K\\) if nonempty and closed.</p>\n    <p>Examples: \\(\\mathbb{R}_+^d\\), second-order cone \\(\\{(w,t):\\|w\\|_2 \\le t\\}\\), \\(\\mathbb{S}_+^d\\).</p>\n  </div>\n</div>\n<blockquote><p><strong>Hierarchy:</strong> Every subspace \\(\\implies\\) affine set \\(\\implies\\) convex set. Every convex cone is convex, and \\(\\operatorname{conv}(S)\\) is the intersection of all convex sets containing \\(S\\). <em>(Carathéodory’s theorem on minimal convex combinations is in <strong>Appendix A</strong> at the end of the slides.)</em></p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Geometry · Combinations & Hulls"
 },
 {
  "id": "l02-operations",
  "title": "Operations Preserving Convexity",
  "body": "<p>Let \\(\\{S_\\alpha\\}_{\\alpha \\in I}\\) be a (possibly infinite) family of convex sets in \\(\\mathbb{R}^d\\), \\(S_1 \\subseteq \\mathbb{R}^d\\), \\(S_2 \\subseteq \\mathbb{R}^m\\), and \\(A \\in \\mathbb{R}^{m\\times d},\\, b \\in \\mathbb{R}^m\\).</p>\n<ul><li><strong>Arbitrary intersection:</strong> \\(\\bigcap_{\\alpha \\in I} S_\\alpha\\) is convex (used to define polyhedra and sublevel intersections).</li><li><strong>Affine image &amp; preimage:</strong> \\(A S_1 + b = \\{Aw + b : w \\in S_1\\}\\) and \\(\\{w : Aw + b \\in S_2\\}\\) are convex.</li><li><strong>Cartesian product &amp; Minkowski sum:</strong> \\(S_1 \\times S_2\\) and \\(S_1 + S_2 = \\{u + v : u \\in S_1, v \\in S_2\\}\\) are convex.</li><li><strong>Warning:</strong> Unions \\(S_1 \\cup S_2\\) are generally <em>not</em> convex (e.g., \\(\\{-1\\} \\cup \\{1\\}\\) misses \\(0\\)).</li></ul>\n<blockquote><p>Prove in 2 lines that \\(S = \\bigcap_{\\alpha \\in I} S_\\alpha\\) is convex whenever every \\(S_\\alpha\\) is convex.</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Let \\(w_1, w_2 \\in \\bigcap_{\\alpha \\in I} S_\\alpha\\) and \\(\\lambda \\in [0,1]\\). For every \\(\\alpha \\in I\\), both \\(w_1, w_2 \\in S_\\alpha\\), so convexity of \\(S_\\alpha\\) gives \\((1-\\lambda)w_1 + \\lambda w_2 \\in S_\\alpha\\). Since this holds for every \\(\\alpha \\in I\\), we have \\((1-\\lambda)w_1 + \\lambda w_2 \\in \\bigcap_{\\alpha \\in I} S_\\alpha\\). \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex Geometry · Preservation Calculus"
 },
 {
  "id": "l02-quiz-1",
  "title": "Quiz 1: Recognizing Convex Sets & Operations",
  "body": "<p>Let \\(C_1, C_2 \\subseteq \\mathbb{R}^d\\) be convex sets and \\(X \\in \\mathbb{R}^{n\\times d}\\). Which set is <strong>guaranteed</strong> to be convex?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Convex Sets & Preservation",
  "quiz": {
   "choices": [
    "\\(C_1 \\cup C_2\\) (union of two convex sets).",
    "\\(\\{w \\in \\mathbb{R}^d : \\|w\\|_2 \\ge 1\\}\\) (exterior of the unit ball).",
    "\\(\\{w \\in \\mathbb{R}^d : Xw \\in C_1 \\cap C_2\\}\\) (affine preimage of an intersection)."
   ],
   "correct": 2,
   "rationale": "Intersections preserve convexity, so \\(C_1 \\cap C_2\\) is convex, and the affine preimage \\(\\{w : Xw \\in C\\}\\) of any convex set \\(C\\) is convex.",
   "feedback": [
    "Unions generally fail convexity: e.g., \\(\\{0\\} \\cup \\{2\\}\\) omits midpoint \\(1\\).",
    "The exterior of a ball is nonconvex: \\(w_1 = (1,0)\\) and \\(w_2 = (-1,0)\\) lie in the set, but midpoint \\((0,0)\\) has norm \\(0 &lt; 1\\).",
    ""
   ]
  }
 },
 {
  "id": "l02-topology",
  "title": "Open, Closed, Interior, and Boundary",
  "body": "<p>Recall the open \\(\\varepsilon\\)-ball \\(\\mathcal{N}_\\varepsilon(w) = \\{u \\in \\mathbb{R}^d : \\|u - w\\|_2 &lt; \\varepsilon\\}\\) (\\(\\varepsilon &gt; 0\\)). For \\(S \\subseteq \\mathbb{R}^d\\):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Pointwise Definitions</h3>\n    <ul>\n      <li><strong>Interior</strong> \\(\\operatorname{int}(S)\\): \\(w \\in S\\) with \\(\\mathcal{N}_\\varepsilon(w) \\subseteq S\\) for some \\(\\varepsilon &gt; 0\\).</li>\n      <li><strong>Closure</strong> \\(\\operatorname{cl}(S)\\): all limits of convergent sequences \\(\\{w_k\\} \\subset S\\).</li>\n      <li><strong>Boundary</strong> \\(\\partial S = \\operatorname{cl}(S) \\setminus \\operatorname{int}(S)\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Open vs. Closed Sets</h3>\n    <ul>\n      <li><strong>Open:</strong> \\(S = \\operatorname{int}(S)\\) (e.g., \\((0, 2)\\), \\(\\{w : \\|w\\|_2 &lt; 1\\}\\)).</li>\n      <li><strong>Closed:</strong> \\(S = \\operatorname{cl}(S)\\) \\(\\iff\\) \\(w_k \\in S,\\; w_k \\to \\bar w \\implies \\bar w \\in S\\).</li>\n      <li>Continuous inequalities \\(\\{w : g(w) \\le 0\\}\\) and equations \\(\\{w : h(w) = 0\\}\\) are always <strong>closed</strong>.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Why optimization cares:</strong> A minimizing sequence \\(\\{w_k\\} \\subset S\\) can converge to a limit \\(\\bar w \\in \\partial S\\). Closedness guarantees \\(\\bar w \\in S\\) stays feasible!</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Real Analysis · Topology in ℝᵈ"
 },
 {
  "id": "l02-compact",
  "title": "Boundedness, Compactness, and Bolzano–Weierstrass",
  "body": "<p>A set \\(S \\subseteq \\mathbb{R}^d\\) is <strong>bounded</strong> if \\(\\exists\\, M &lt; \\infty\\) with \\(\\|w\\|_2 \\le M\\) for all \\(w \\in S\\).</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Heine–Borel Theorem (in \\(\\mathbb{R}^d\\))</h3>\n    <p>\\(S \\subseteq \\mathbb{R}^d\\) is <strong>compact</strong> \\(\\iff\\) \\(S\\) is both <strong>closed</strong> and <strong>bounded</strong>.</p>\n    <ul>\n      <li>Compact: \\([0, 2]\\), \\(\\{w : \\|w\\|_p \\le R\\}\\), \\(\\Delta_d\\).</li>\n      <li>Not compact: \\([0, 2)\\) (not closed), \\(\\mathbb{R}_+^d\\) (unbounded).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Bolzano–Weierstrass Theorem</h3>\n    <p>Every bounded sequence \\(\\{w_k\\} \\subset \\mathbb{R}^d\\) has a <strong>convergent subsequence</strong> \\(w_{k_j} \\to w^\\star \\in \\mathbb{R}^d\\).</p>\n    <p>If \\(\\{w_k\\} \\subset S\\) and \\(S\\) is <strong>compact</strong>, then \\(w^\\star \\in S\\) automatically.</p>\n  </div>\n</div>\n<blockquote><p>Compactness prevents minimizing sequences from escaping either <strong>to infinity</strong> (ruled out by boundedness) or <strong>to a missing boundary point</strong> (ruled out by closedness).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Real Analysis · Compactness"
 },
 {
  "id": "l02-attainment-viz",
  "title": "When Is the Infimum Attained?",
  "body": "<p>Compare four 1D problems and drag \\(w\\) toward the infimum to see how missing closedness or unboundedness breaks attainment.</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "Existence · Interactive Diagnosis",
  "figure": "attainment-explorer"
 },
 {
  "id": "l02-quiz-2",
  "title": "Quiz 2: Identifying Compact Feasible Sets in ℝᵈ",
  "body": "<p>Which feasible set \\(S \\subseteq \\mathbb{R}^d\\) (\\(d \\ge 1\\)) is <strong>compact</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Topology & Compactness",
  "quiz": {
   "choices": [
    "\\(S_1 = \\{w \\in \\mathbb{R}^d : \\|w\\|_2 &lt; 1\\}\\) (open unit ball).",
    "\\(S_2 = \\{w \\in \\mathbb{R}^d : \\|w\\|_1 \\le R\\}\\) with \\(R &gt; 0\\) (\\(\\ell_1\\) LASSO constraint ball).",
    "\\(S_3 = \\{w \\in \\mathbb{R}^d : a^\\top w \\ge 1\\}\\) with \\(a \\ne 0\\) (closed halfspace)."
   ],
   "correct": 1,
   "rationale": "\\(S_2\\) is closed (sublevel set of the continuous \\(\\ell_1\\) norm) and bounded (\\(\\|w\\|_2 \\le \\|w\\|_1 \\le R\\)), hence compact by Heine–Borel.",
   "feedback": [
    "\\(S_1\\) is bounded, but strict inequality \\(&lt;\\) makes it open (missing its boundary \\(\\|w\\|_2 = 1\\)).",
    "",
    "\\(S_3\\) is closed, but unbounded: \\(w = t a \\in S_3\\) for all \\(t \\ge \\|a\\|_2^{-2} \\to \\infty\\)."
   ]
  }
 },
 {
  "id": "l02-weierstrass",
  "title": "The Weierstrass Extreme Value Theorem",
  "body": "<p><strong>Theorem (Weierstrass).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be <strong>nonempty and compact</strong>, and let \\(f : S \\to \\mathbb{R}\\) be <strong>continuous</strong> on \\(S\\). Then there exists at least one global minimizer \\(w^\\star \\in S\\): \\[\\exists\\, w^\\star \\in S \\quad \\text{such that} \\quad f(w^\\star) = \\min_{w \\in S} f(w) = \\inf_{w \\in S} f(w) &gt; -\\infty.\\]</p>\n<p>All three hypotheses are indispensable:</p>\n<table><thead><tr><th style=\"text-align:left\">Dropped hypothesis</th><th style=\"text-align:left\">Counterexample</th><th style=\"text-align:left\">What goes wrong</th></tr></thead><tbody><tr><td style=\"text-align:left\">Closedness</td><td style=\"text-align:left\">\\(\\min_{w\\in(0,1]} w\\)</td><td style=\"text-align:left\">\\(\\inf = 0\\) lies on missing boundary \\(0 \\notin S\\)</td></tr><tr><td style=\"text-align:left\">Boundedness</td><td style=\"text-align:left\">\\(\\min_{w\\in\\mathbb{R}} \\log(1+e^{-w})\\)</td><td style=\"text-align:left\">Minimizing sequence \\(w_k = k \\to +\\infty\\) escapes</td></tr><tr><td style=\"text-align:left\">Continuity</td><td style=\"text-align:left\">\\(f(w) = w\\) (\\(w&gt;0\\)), \\(f(0)=1\\) on \\([0,1]\\)</td><td style=\"text-align:left\">\\(\\inf = 0\\), but jump discontinuity at \\(0\\) raises \\(f(0)=1\\)</td></tr></tbody></table>\n<blockquote><p>Weierstrass guarantees <strong>existence</strong>, not uniqueness (e.g., constant \\(f(w) \\equiv 1\\) on \\([0,1]\\) attains its minimum everywhere).</p></blockquote>",
  "bottom": "",
  "layout": "ledger",
  "section": "Existence · Main Theorem"
 },
 {
  "id": "l02-weierstrass-proof",
  "title": "Proof of Weierstrass’ Theorem",
  "body": "<p>Let \\(f^\\star = \\inf_{w \\in S} f(w) \\in [-\\infty, +\\infty)\\). Since \\(S \\ne \\emptyset\\), \\(f^\\star &lt; +\\infty\\).</p>\n<ol><li><strong>Build a minimizing sequence:</strong> By definition of infimum, choose \\(\\{w_k\\}_{k=1}^\\infty \\subset S\\) such that \\[\\lim_{k\\to\\infty} f(w_k) = f^\\star \\qquad \\text{(e.g., } f(w_k) \\le f^\\star + \\tfrac{1}{k} \\text{ if } f^\\star &gt; -\\infty,\\text{ or } f(w_k) \\le -k \\text{ if } f^\\star = -\\infty\\text{)}.\\]</li><li><strong>Apply compactness of \\(S\\):</strong> Why can we extract a limit point inside \\(S\\), and why does it achieve \\(f^\\star\\)?</li></ol>\n<blockquote><p>Fill in Steps 2–4 using boundedness, closedness, and continuity of \\(f\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><ol><li><strong>Boundedness \\(\\implies\\) convergent subsequence:</strong> Since \\(S\\) is bounded, Bolzano–Weierstrass gives a subsequence \\(\\{w_{k_j}\\}\\) with \\(w_{k_j} \\to w^\\star \\in \\mathbb{R}^d\\).</li><li><strong>Closedness \\(\\implies\\) feasibility:</strong> \\(\\{w_{k_j}\\} \\subset S\\) and \\(S\\) closed \\(\\implies w^\\star \\in S\\).</li><li><strong>Continuity \\(\\implies\\) attainment:</strong> \\[f(w^\\star) \\;\\overset{\\text{continuous}}{=}\\; \\lim_{j\\to\\infty} f(w_{k_j}) \\;\\overset{\\text{min seq}}{=}\\; f^\\star \\implies f^\\star &gt; -\\infty \\;\\text{ and }\\; f(w^\\star) \\le f(w)\\;\\;\\forall\\, w \\in S. \\quad \\square\\]</li></ol></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Existence · Worked Proof"
 },
 {
  "id": "l02-coercivity",
  "title": "Beyond Compactness: Coercivity & Sublevel Sets",
  "body": "<p>Most ML training problems are unconstrained (\\(S = \\mathbb{R}^d\\), <strong>unbounded</strong>!). How do we still guarantee existence?</p>\n<ul><li><strong>Coercivity:</strong> \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) is <strong>coercive</strong> if \\(\\lim_{\\|w\\|_2 \\to \\infty} f(w) = +\\infty\\).</li><li><strong>Sublevel set:</strong> For \\(\\alpha \\in \\mathbb{R}\\), \\(S_\\alpha = \\{w \\in S : f(w) \\le \\alpha\\}\\).</li></ul>\n<p><strong>Corollary (Coercive Attainment).</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be nonempty and <strong>closed</strong>, and let \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) be <strong>continuous and coercive</strong>. Then \\(\\min_{w\\in S} f(w)\\) is attained.</p>\n<blockquote><p><strong>Proof idea (sublevel reduction):</strong> Pick any \\(w_0 \\in S\\) and set \\(K = \\{w \\in S : f(w) \\le f(w_0)\\}\\). Why is minimizing \\(f\\) on \\(S\\) identical to minimizing \\(f\\) on \\(K\\), and why is \\(K\\) compact?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><ul><li><strong>Same minimizers:</strong> Every \\(w \\in S \\setminus K\\) has \\(f(w) &gt; f(w_0)\\), so \\(\\operatorname*{argmin}_S f = \\operatorname*{argmin}_K f\\).</li><li><strong>Nonempty &amp; closed:</strong> \\(w_0 \\in K \\ne \\emptyset\\); \\(f\\) continuous and \\(S\\) closed \\(\\implies K\\) is <strong>closed</strong> <em>(proved in <strong>Appendix B</strong> at the end of the slides)</em>.</li><li><strong>Bounded (by coercivity):</strong> \\(\\lim_{\\|w\\|\\to\\infty} f(w) = +\\infty \\implies \\exists\\, R &gt; 0\\) such that \\(\\|w\\|_2 &gt; R \\implies f(w) &gt; f(w_0)\\), so \\(K \\subseteq \\{w : \\|w\\|_2 \\le R\\}\\).</li><li><strong>Conclude:</strong> \\(K\\) is nonempty and compact \\(\\overset{\\text{Weierstrass}}{\\implies}\\) minimizer exists on \\(K\\) (hence on \\(S\\)). \\(\\square\\)</li></ul></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Existence · Unbounded Domains"
 },
 {
  "id": "l02-coercive-viz",
  "title": "Sublevel Reduction for Regularized Logistic Loss",
  "body": "<p>Consider \\(f_\\lambda(w) = \\log(1 + e^{-w}) + \\tfrac{\\lambda}{2}w^2\\) on \\(S = \\mathbb{R}\\) with anchor \\(w_0 = 0\\) (\\(f_\\lambda(0) = \\ln 2 \\approx 0.693\\)).</p>\n<ul><li>At \\(\\lambda = 0\\), the sublevel set \\(\\{w : f_0(w) \\le \\ln 2\\} = [0, \\infty)\\) is <strong>unbounded</strong> and \\(\\inf = 0\\) is unattained.</li><li>For every \\(\\lambda &gt; 0\\), \\(\\tfrac{\\lambda}{2}w^2 \\to +\\infty\\) makes \\(f_\\lambda\\) <strong>coercive</strong>, shrinking the sublevel set to a <strong>compact</strong> interval \\([0, b(\\lambda)]\\).</li></ul>\n<blockquote><p>Drag \\(\\lambda\\) from \\(0\\) to \\(0.5\\) to watch the sublevel set close into a compact interval!</p></blockquote>",
  "bottom": "",
  "layout": "visual",
  "section": "Existence · Interactive Sublevel Sets",
  "figure": "coercive-sublevel"
 },
 {
  "id": "l02-ml-coercive",
  "title": "Coercivity of Ridge and Regularized Logistic Loss",
  "body": "<p>Consider regularized empirical risk minimization on \\(S = \\mathbb{R}^d\\) with \\(\\lambda &gt; 0\\):</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Ridge Regression</h3>\n    \\[F_\\lambda(w) = \\frac{1}{2n}\\|Xw - y\\|_2^2 + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <p>Since \\(\\frac{1}{2n}\\|Xw-y\\|_2^2 \\ge 0\\), we have \\(F_\\lambda(w) \\ge \\frac{\\lambda}{2}\\|w\\|_2^2 \\to +\\infty\\) as \\(\\|w\\|_2 \\to \\infty\\).</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>\\(\\ell_2\\)-Regularized Logistic Loss</h3>\n    \\[L_\\lambda(w) = \\frac{1}{n}\\sum_{i=1}^n \\log(1 + e^{-y_i w^\\top x_i}) + \\frac{\\lambda}{2}\\|w\\|_2^2\\]\n    <p>Since \\(\\log(1 + e^u) &gt; 0\\;\\forall u\\), we have \\(L_\\lambda(w) \\ge \\frac{\\lambda}{2}\\|w\\|_2^2 \\to +\\infty\\) as \\(\\|w\\|_2 \\to \\infty\\).</p>\n  </div>\n</div>\n<p>Both objectives are continuous and coercive on closed \\(S = \\mathbb{R}^d\\) \\(\\implies\\) <strong>a global minimizer exists for every dataset \\((X, y)\\) and every \\(\\lambda &gt; 0\\)</strong> (even when \\(X\\) is rank-deficient or linearly separable!).</p>\n<blockquote><p>Notice how \\(\\lambda = 0\\) breaks coercivity whenever \\(\\ker(X) \\ne \\{0\\}\\) (least squares) or the classes are linearly separable (logistic loss).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "ML Application · Guaranteed Existence"
 },
 {
  "id": "l02-quiz-3",
  "title": "Quiz 3: Compactness vs. Coercivity for Attainment",
  "body": "<p>Which statement about \\(\\min_{w\\in S} f(w)\\) with continuous \\(f : \\mathbb{R}^d \\to \\mathbb{R}\\) is <strong>true</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Weierstrass & Coercivity",
  "quiz": {
   "choices": [
    "If \\(S = \\mathbb{R}^d\\) is unbounded, \\(f\\) can never attain a global minimum.",
    "Compactness of \\(S\\) is sufficient (not necessary): if \\(S \\ne \\emptyset\\) is closed and \\(f\\) is coercive, a global minimizer still exists.",
    "If \\(f(w) \\ge 0\\) for all \\(w \\in \\mathbb{R}^d\\), then \\(f\\) is coercive and attains its minimum."
   ],
   "correct": 1,
   "rationale": "Coercivity lets us restrict \\(\\min_{w\\in S} f(w)\\) to the nonempty compact sublevel set \\(K = \\{w\\in S : f(w) \\le f(w_0)\\}\\), where Weierstrass guarantees attainment.",
   "feedback": [
    "\\(f(w) = w^2\\) on unbounded \\(S = \\mathbb{R}\\) attains its global minimum at \\(w^\\star = 0\\).",
    "",
    "\\(f(w) = \\log(1 + e^{-w}) &gt; 0\\) is bounded below by \\(0\\) everywhere on \\(\\mathbb{R}\\), yet it is not coercive (\\(\\lim_{w\\to+\\infty} f(w)=0\\)) and never attains its infimum."
   ]
  }
 },
 {
  "id": "l02-summary",
  "title": "Key Takeaways, Readings & Preview of Lecture 3",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Takeaways</h3>\n    <ul>\n      <li>Convex sets contain all segments \\((1-\\lambda)w_1+\\lambda w_2\\); preserved under intersections, affine maps, and products (not unions).</li>\n      <li>Compact in \\(\\mathbb{R}^d\\) \\(\\iff\\) closed and bounded (Heine–Borel).</li>\n      <li><strong>Weierstrass:</strong> continuous \\(f\\) on nonempty compact \\(S\\) attains its minimum; <strong>coercivity</strong> extends attainment to closed unbounded \\(S\\).</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Suggested Readings</h3>\n    <ul>\n      <li><strong>Primary (7 pp):</strong> <a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, §1.5 (topology &amp; Weierstrass) &amp; §2.1 (convex sets)</li>\n      <li><em>Optional:</em> <a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, §2.1–2.3 (geometric examples)</li>\n      <li><em>Next meeting (Lecture 3):</em> Projection onto closed convex sets &amp; Separating / Supporting Hyperplane Theorems.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Self-study check: Does \\(\\min_{w \\in \\mathbb{R}^2} (w_1 - w_2)^2 + e^{-w_1}\\) attain a global minimum? Does adding \\(+\\frac{1}{10}(w_1^2 + w_2^2)\\) change the answer?</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Without regularization, along \\(w = (t, t)\\) as \\(t \\to +\\infty\\), \\((w_1-w_2)^2 + e^{-w_1} = e^{-t} \\to 0\\), while \\(f(w) &gt; 0\\) everywhere—so \\(\\inf = 0\\) is <strong>unattained</strong>. Adding \\(+\\frac{1}{10}\\|w\\|_2^2\\) makes the objective continuous and coercive on closed \\(\\mathbb{R}^2\\), guaranteeing a <strong>global minimizer exists</strong>.</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 2 · Summary & Next Meeting"
 },
 {
  "id": "l02-app-caratheodory",
  "title": "Appendix A: Carathéodory’s Theorem",
  "body": "<p><strong>Theorem (Carathéodory).</strong> If \\(S \\subseteq \\mathbb{R}^d\\) and \\(w \\in \\operatorname{conv}(S)\\), then \\(w\\) can be written as a convex combination of <strong>at most \\(d + 1\\) points</strong> of \\(S\\): \\[w = \\sum_{i=1}^{k} \\lambda_i w_i, \\qquad w_i \\in S,\\; \\lambda_i \\ge 0,\\; \\sum_{i=1}^{k} \\lambda_i = 1, \\qquad k \\le d + 1.\\]</p>\n<p><strong>Proof sketch (dimension reduction):</strong> Suppose \\(w = \\sum_{i=1}^k \\lambda_i w_i\\) with \\(\\lambda_i &gt; 0\\) and \\(k \\ge d + 2\\).</p>\n<ol><li>The \\(k - 1 \\ge d + 1\\) difference vectors \\(w_2 - w_1, \\dots, w_k - w_1 \\in \\mathbb{R}^d\\) are <strong>linearly dependent</strong>, so \\(\\exists\\, \\mu \\ne 0\\) in \\(\\mathbb{R}^k\\) with \\(\\sum_{i=1}^k \\mu_i w_i = 0\\) and \\(\\sum_{i=1}^k \\mu_i = 0\\).</li><li>For \\(t &gt; 0\\), \\(w = \\sum_{i=1}^k (\\lambda_i - t\\mu_i)w_i\\) still sums weights to \\(1\\). Choosing \\(t^\\star = \\min_{\\mu_i &gt; 0} \\frac{\\lambda_i}{\\mu_i} &gt; 0\\) keeps all weights \\(\\ge 0\\) and zeros out at least one weight, reducing \\(k\\) by \\(1\\). Repeat until \\(k \\le d + 1\\). \\(\\square\\)</li></ol>\n<blockquote><p><strong>Consequence:</strong> If \\(S \\subset \\mathbb{R}^d\\) is compact, \\(\\operatorname{conv}(S)\\) is the continuous image of compact \\(\\Delta_{d+1} \\times S^{d+1}\\), hence \\(\\operatorname{conv}(S)\\) is also <strong>compact</strong> (used for SVM convex hulls in Lecture 3!).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Deeper Convex Geometry"
 },
 {
  "id": "l02-app-sublevel",
  "title": "Appendix B: Proving Sublevel Sets Are Closed",
  "body": "<p><strong>Proposition.</strong> Let \\(S \\subseteq \\mathbb{R}^d\\) be closed and let \\(f : S \\to \\mathbb{R}\\) be continuous. Then for every \\(\\alpha \\in \\mathbb{R}\\), the sublevel set \\(S_\\alpha = \\{w \\in S : f(w) \\le \\alpha\\}\\) is <strong>closed</strong>.</p>\n<p><strong>Proof (sequential characterization):</strong></p>\n<ol><li>Take any sequence \\(\\{w_k\\}_{k=1}^\\infty \\subset S_\\alpha\\) converging to a limit \\(\\bar w \\in \\mathbb{R}^d\\).</li><li>Because \\(S_\\alpha \\subseteq S\\) and \\(S\\) is closed, we immediately have \\(\\bar w \\in S\\).</li><li>Because \\(f\\) is continuous at \\(\\bar w \\in S\\) and \\(f(w_k) \\le \\alpha\\) for every \\(k\\), passing to the limit preserves weak inequalities: \\[f(\\bar w) = \\lim_{k\\to\\infty} f(w_k) \\le \\alpha.\\]</li><li>Thus \\(\\bar w \\in S\\) and \\(f(\\bar w) \\le \\alpha\\), i.e., \\(\\bar w \\in S_\\alpha\\). Hence \\(S_\\alpha\\) is closed. \\(\\square\\)</li></ol>\n<blockquote><p><strong>Self-study exercise:</strong> Show by example that strict sublevel sets \\(\\{w \\in S : f(w) &lt; \\alpha\\}\\) need <em>not</em> be closed, and explain why the coercivity proof requires \\(\\le f(w_0)\\) rather than \\(&lt; f(w_0)\\).</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Self-Study Proof"
 }
];
