const course={"title": "Conjugate Gradient Method", "number": "11", "filename": "lecture-11.ipynb"};
const lecture=[
 {
  "id": "l11-title",
  "title": "Lecture 11 — Conjugate Gradient Method",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027 · Unit 2</div>\n<h1 class=\"title-main\">Lecture 11 — Conjugate Gradient<br>Method</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">\\(Q\\)-Conjugate Directions, Finite Termination, Linear CG, Krylov Optimality &amp; the \\(\\sqrt{\\kappa}\\) Chebyshev Rate</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §2.4 (4 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §5.1 (Linear CG)</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l11-outline",
  "title": "Outline & Learning Goal",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Q-Conjugacy</span>\n    <h3>Decoupling &amp; Finite Steps</h3>\n    <p>Curvature-orthogonal directions, 1D decoupling &amp; finite \\(d\\)-step termination theorem.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Linear CG</span>\n    <h3>O(d) Recurrence &amp; Example</h3>\n    <p>Generating conjugate directions on the fly (\\(O(d)\\) memory) &amp; exact 2D hand example.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Krylov Theory</span>\n    <h3>Polynomials &amp; √κ Rate</h3>\n    <p>Polynomial optimality, eigenvalue clustering &amp; Chebyshev \\(\\sqrt{\\kappa}\\) convergence bound.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Large Scale</span>\n    <h3>PCG, Newton–CG &amp; Flops</h3>\n    <p>Preconditioning, Newton–CG Hessian-vector products, nonlinear CG &amp; flop scaling.</p>\n  </div>\n</div>\n<blockquote><p><strong>Learning goal:</strong> Derive the Linear CG update from \\(Q\\)-conjugacy, execute CG by hand on a 2D SPD quadratic, explain its Krylov/Chebyshev \\(\\sqrt{\\kappa}\\) optimality, and recognize when CG beats Cholesky, BFGS, and GD.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Roadmap · Lecture 11"
 },
 {
  "id": "l11-motivation",
  "title": "Solving Large SPD Systems Without Factoring Q",
  "body": "<p>Many core ML and scientific problems reduce to minimizing a large <strong>SPD quadratic</strong> (\\(Q \\in \\mathbb{R}^{d\\times d}\\), \\(Q = Q^\\top \\succ 0\\)): \\[\\min_{w \\in \\mathbb{R}^d}\\; f(w) := \\frac{1}{2}w^\\top Q w - b^\\top w \\quad\\Longleftrightarrow\\quad Q w^\\star = b.\\]</p>\n<ul><li><strong>Ridge regression:</strong> \\(Q = \\frac{1}{n}X^\\top X + \\lambda I\\), \\(b = \\frac{1}{n}X^\\top y\\) (computing \\(Q p = \\frac{1}{n}X^\\top(X p) + \\lambda p\\) never even forms \\(X^\\top X\\)!).</li><li><strong>Newton linear system:</strong> \\(\\nabla^2 f(w_k)\\, d = -\\nabla f(w_k)\\) in large-scale logistic / neural optimization.</li><li><strong>Graph Laplacians &amp; PDE discretizations:</strong> sparse \\(Q\\) with \\(d \\sim 10^5\\text{--}10^7\\) and \\(\\text{nnz}(Q) = O(d)\\).</li></ul>\n<table><thead><tr><th style=\"text-align:left\">Approach</th><th style=\"text-align:right\">Memory</th><th style=\"text-align:right\">Work / Step</th><th style=\"text-align:right\">Steps to \\(\\varepsilon\\)</th><th style=\"text-align:left\">Bottleneck</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Cholesky</strong> (Direct)</td><td style=\"text-align:right\">\\(O(d^2)\\)</td><td style=\"text-align:right\">—</td><td style=\"text-align:right\">\\(1\\) (\\(O(d^3)\\) total)</td><td style=\"text-align:left\">Explodes for \\(d \\gtrsim 10^4\\)</td></tr><tr><td style=\"text-align:left\"><strong>Gradient Descent</strong></td><td style=\"text-align:right\">\\(O(d)\\)</td><td style=\"text-align:right\">\\(O(\\text{nnz})\\)</td><td style=\"text-align:right\">\\(O(\\kappa \\ln(1/\\varepsilon))\\)</td><td style=\"text-align:left\">Zigzags when \\(\\kappa \\gg 1\\)</td></tr><tr><td style=\"text-align:left\"><strong>Conjugate Gradient</strong></td><td style=\"text-align:right\"><strong>\\(O(d)\\)</strong></td><td style=\"text-align:right\"><strong>\\(O(\\text{nnz})\\)</strong></td><td style=\"text-align:right\"><strong>\\(\\min\\bigl(d,\\; O(\\sqrt{\\kappa}\\ln\\tfrac{1}{\\varepsilon})\\bigr)\\)</strong></td><td style=\"text-align:left\">None — <strong>parameter-free!</strong></td></tr></tbody></table>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Matrix-Free SPD Solvers"
 },
 {
  "id": "l11-conjugacy",
  "title": "Q-Conjugate Directions: Orthogonality in Curvature Geometry",
  "body": "<blockquote><p><strong>Definition:</strong> Nonzero vectors \\(p_0, p_1, \\dots, p_{d-1} \\in \\mathbb{R}^d\\) are <strong>\\(Q\\)-conjugate</strong> (or \\(Q\\)-orthogonal) if \\[p_i^\\top Q p_j = 0 \\qquad \\forall\\, i \\neq j.\\]</p></blockquote>\n<ul><li><strong>Geometric intuition:</strong> Change coordinates to \\(z = Q^{1/2} w\\), turning the ellipsoid \\(f(w)\\) into a <strong>perfect sphere</strong> \\(\\frac{1}{2}\\|z - z^\\star\\|_2^2 + c\\). Then \\(p_i^\\top Q p_j = (Q^{1/2}p_i)^\\top(Q^{1/2}p_j) = 0\\) is ordinary <strong>Euclidean orthogonality</strong>!</li><li><strong>Linear independence:</strong> If \\(\\sum_{j=0}^{d-1} c_j p_j = 0\\), multiplying on the left by \\(p_i^\\top Q\\) gives \\(c_i (p_i^\\top Q p_i) = 0 \\implies c_i = 0\\) (since \\(Q \\succ 0\\)). Hence \\(\\{p_0, \\dots, p_{d-1}\\}\\) is a <strong>basis of \\(\\mathbb{R}^d\\)</strong>!</li><li><strong>Exact coordinate decoupling:</strong> Write \\(w = w_0 + \\sum_{i=0}^{d-1}\\alpha_i p_i\\) and residual \\(r_0 := \\nabla f(w_0) = Q w_0 - b\\): \\[f\\!\\left(w_0 + \\sum_{i=0}^{d-1}\\alpha_i p_i\\right) = f(w_0) + \\sum_{i=0}^{d-1}\\!\\left(\\alpha_i\\, r_0^\\top p_i + \\frac{1}{2}\\alpha_i^2\\, p_i^\\top Q p_i\\right).\\] <strong>All cross terms \\(\\alpha_i \\alpha_j\\, p_i^\\top Q p_j\\) vanish!</strong> Minimizing \\(f\\) splits into \\(d\\) <strong>independent 1D parabolas</strong>!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Q-Conjugate Directions"
 },
 {
  "id": "l11-finite-term",
  "title": "Theorem: Exact d-Step Termination & Subspace Optimality",
  "body": "<blockquote><p><strong>Theorem (Conjugate Directions):</strong> Let \\(p_0, \\dots, p_{d-1}\\) be \\(Q\\)-conjugate. Starting at any \\(w_0 \\in \\mathbb{R}^d\\), define \\(r_k := Q w_k - b\\) and take exact 1D line searches: \\[\\alpha_k = -\\frac{r_k^\\top p_k}{p_k^\\top Q p_k}, \\qquad w_{k+1} = w_k + \\alpha_k p_k \\quad (k = 0, \\dots, d-1).\\] Then for every \\(k = 1, \\dots, d\\):</p>\n<ol><li><strong>Residual orthogonality:</strong> \\(r_k^\\top p_i = 0\\) for all \\(i &lt; k\\) (moving along \\(p_k\\) never ruins earlier axes!).</li><li><strong>Expanding subspace optimality:</strong> \\(w_k = \\operatorname*{argmin}_{w \\in w_0 + \\operatorname{span}\\{p_0,\\dots,p_{k-1}\\}} f(w)\\).</li><li><strong>Exact finite termination:</strong> \\(w_d = w^\\star\\) (in at most <strong>\\(d\\) steps</strong>!).</li></ol></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Q-Conjugate Directions (1/2)"
 },
 {
  "id": "l11-finite-term-proof",
  "title": "Proof: Why Q-Conjugacy Guarantees Exact d-Step Termination",
  "body": "<p><em>Idea:</em> Expand residual \\(r_k = Q w_k - b\\) in the \\(p_j\\) basis and watch \\(Q\\)-conjugacy kill every cross term \\(j \\ne i\\)!</p>\n<p><strong>Step 1 (Residual expansion):</strong> Since \\(w_k = w_0 + \\sum_{j=0}^{k-1}\\alpha_j p_j\\), \\[r_k = Q w_k - b = (Q w_0 - b) + \\sum_{j=0}^{k-1}\\alpha_j Q p_j = r_0 + \\sum_{j=0}^{k-1}\\alpha_j Q p_j.\\]</p><div class=\"solution\" data-reveal=\"1\"><p><strong>Step 2 (Inner product with \\(p_i\\) for any \\(i &lt; k\\)):</strong> \\[r_k^\\top p_i = r_0^\\top p_i + \\sum_{j=0}^{k-1}\\alpha_j (p_j^\\top Q p_i) \\;\\overset{Q\\text{-conj}}{=}\\; r_0^\\top p_i + \\alpha_i(p_i^\\top Q p_i) \\;\\overset{r_i^\\top p_i = r_0^\\top p_i}{=}\\; r_i^\\top p_i + \\alpha_i(p_i^\\top Q p_i) \\;\\overset{\\text{exact LS}}{=}\\; 0.\\]</p>\n<p><strong>Step 3 (Basis termination at \\(k = d\\)):</strong> \\(r_d \\perp \\{p_0, \\dots, p_{d-1}\\}\\) (a basis of \\(\\mathbb{R}^d\\)) \\(\\implies r_d = 0 \\implies Q w_d = b \\implies w_d = w^\\star\\)! <em>(Subspace optimality &amp; Krylov conjugacy proved in <strong>Appendix A</strong> at the end of the slides.)</em> \\(\\square\\)</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Q-Conjugate Directions (2/2)"
 },
 {
  "id": "l11-fig-conj2d",
  "title": "Exact-LS GD Zigzag vs. Exact 2-Step Conjugate Gradient",
  "body": "<p>Drag \\(\\kappa \\in [1.5, 25]\\) on \\(f(w) = \\frac{1}{2}(w_1^2 + \\kappa w_2^2)\\): exact-LS GD zigzags orthogonally while CG lands on \\(w^\\star = 0\\) in <strong>2 steps</strong> (\\(p_0^\\top Q p_1 = 0\\))!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "1 · Interactive Visualization",
  "figure": "conjugate-2d"
 },
 {
  "id": "l11-quiz1",
  "title": "Quiz 1: Why Exact-LS GD Zigzags While CG Finishes in d Steps",
  "body": "<p>On a 2D SPD quadratic \\(f(w) = \\frac{1}{2}w^\\top Q w - b^\\top w\\), exact line-search GD takes steps with \\(d_{k+1}^\\top d_k = 0\\) (Euclidean orthogonal), whereas CG chooses \\(p_1^\\top Q p_0 = 0\\) (\\(Q\\)-conjugate). Why does CG finish at Step 2 while GD zigzags?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Q-Conjugacy",
  "quiz": {
   "choices": [
    "CG takes a larger step size \\(\\alpha_0\\) at Step 0 than exact line-search GD.",
    "Because \\(p_1^\\top Q p_0 = 0\\), moving along \\(p_1\\) leaves the directional derivative along \\(p_0\\) equal to <strong>zero</strong> (\\(r_2^\\top p_0 = 0\\)), so Step 2 never undoes Step 1&#x27;s minimization!",
    "Euclidean orthogonality \\(d_1^\\top d_0 = 0\\) is impossible on ellipses when \\(\\kappa &gt; 1\\)."
   ],
   "correct": 1,
   "rationale": "Exact-LS GD and CG take the <strong>exact same first step</strong> \\(p_0 = -r_0\\). Afterward, moving along a \\(Q\\)-conjugate \\(p_1\\) satisfies \\(r_2^\\top p_0 = r_1^\\top p_0 + \\alpha_1 (p_1^\\top Q p_0) = 0 + 0 = 0\\), preserving optimality along \\(p_0\\) while also achieving \\(r_2^\\top p_1 = 0\\).",
   "feedback": [
    "Step 0 is identical for both methods (\\(p_0 = -r_0\\) with exact line search \\(\\alpha_0 = \\frac{r_0^\\top r_0}{p_0^\\top Q p_0}\\)).",
    "",
    "Exact-LS GD always satisfies \\(r_{k+1}^\\top d_k = 0\\) (so \\(d_{k+1}^\\top d_k = 0\\) in Euclidean inner product)—that is precisely why it makes \\(90^\\circ\\) zigzags!"
   ]
  }
 },
 {
  "id": "l11-cg-alg",
  "title": "Linear CG: Generating Conjugate Directions in O(d) Memory",
  "body": "<p>Computing a full \\(Q\\)-conjugate basis upfront (via Gram–Schmidt) would cost \\(O(d^3)\\). <strong>Hestenes &amp; Stiefel (1952)</strong> showed you only need a <strong>1-term recurrence</strong>!</p>\n<p>Start with \\(r_0 = Q w_0 - b\\) and \\(p_0 = -r_0\\). At step \\(k = 0, 1, \\dots\\) (while \\(\\|r_k\\|_2 &gt; \\varepsilon\\)):</p>\n<p>\\[\\alpha_k = \\frac{r_k^\\top r_k}{p_k^\\top Q p_k}, \\qquad w_{k+1} = w_k + \\alpha_k p_k, \\qquad r_{k+1} = r_k + \\alpha_k Q p_k,\\] \\[\\beta_k = \\frac{r_{k+1}^\\top r_{k+1}}{r_k^\\top r_k}, \\qquad p_{k+1} = -r_{k+1} + \\beta_k p_k.\\]</p>\n<p><strong>Why is this miraculous?</strong></p>\n<ol><li><strong>Local conjugacy \\(\\implies\\) global conjugacy:</strong> Choosing \\(\\beta_k\\) so \\(p_{k+1}^\\top Q p_k = 0\\) automatically makes \\(p_{k+1}\\) <strong>\\(Q\\)-conjugate to ALL previous directions</strong> \\(p_0, \\dots, p_{k-1}\\) AND makes residuals mutually orthogonal (\\(r_i^\\top r_j = 0\\), \\(i \\neq j\\))! <em>(Proof available in <strong>Appendix A</strong> at the end of the slides.)</em></li><li><strong>Tiny cost:</strong> Only <strong>1 matrix-vector product</strong> \\(q_k = Q p_k\\) per step and <strong>4 vectors</strong> (\\(w_k, r_k, p_k, q_k\\)) in memory!</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Linear CG Algorithm"
 },
 {
  "id": "l11-worked-2d",
  "title": "Worked Hand Calculation of Linear CG in ℝ² — Step k = 0",
  "body": "<p>Solve \\(Q w = b\\) from \\(w_0 = (0, 0)^\\top\\) with \\(Q = \\begin{pmatrix}4 &amp; 1\\\\ 1 &amp; 3\\end{pmatrix} \\succ 0\\), \\(b = \\begin{pmatrix}1\\\\ 2\\end{pmatrix}\\) (exact \\(w^\\star = \\bigl(\\frac{1}{11},\\, \\frac{7}{11}\\bigr)^\\top\\)):</p>\n<ul><li><strong>Init:</strong> \\(r_0 = Q w_0 - b = \\begin{pmatrix}-1\\\\ -2\\end{pmatrix}\\), \\(\\quad p_0 = -r_0 = \\begin{pmatrix}1\\\\ 2\\end{pmatrix}\\), \\(\\quad r_0^\\top r_0 = 5\\).</li></ul>\n<ul><li><strong>Step \\(k = 0\\) (steepest descent step):</strong> \\[Q p_0 = \\begin{pmatrix}6\\\\ 7\\end{pmatrix}, \\qquad p_0^\\top Q p_0 = 20 \\quad\\Longrightarrow\\quad \\alpha_0 = \\frac{r_0^\\top r_0}{p_0^\\top Q p_0} = \\frac{5}{20} = \\frac{1}{4}.\\] \\[w_1 = w_0 + \\frac{1}{4}p_0 = \\begin{pmatrix}1/4\\\\ 1/2\\end{pmatrix}, \\qquad r_1 = r_0 + \\frac{1}{4}Q p_0 = \\begin{pmatrix}1/2\\\\ -1/4\\end{pmatrix}.\\]</li></ul>\n<ul><li><strong>Sanity check:</strong> \\(r_1^\\top r_0 = \\frac{1}{2}(-1) + (-\\frac{1}{4})(-2) = \\mathbf{0}\\) (residuals are orthogonal!).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Worked Example (1/2)"
 },
 {
  "id": "l11-worked-2d-2",
  "title": "Worked Hand Calculation of Linear CG in ℝ² — Step k = 1",
  "body": "<ul><li><strong>Build \\(Q\\)-conjugate direction \\(p_1\\):</strong> \\[r_1^\\top r_1 = \\frac{5}{16} \\;\\implies\\; \\beta_0 = \\frac{r_1^\\top r_1}{r_0^\\top r_0} = \\frac{5/16}{5} = \\frac{1}{16}, \\qquad p_1 = -r_1 + \\frac{1}{16}p_0 = \\frac{1}{16}\\begin{pmatrix}-7\\\\ 6\\end{pmatrix}.\\] <strong>Sanity check (\\(Q\\)-conjugacy):</strong> \\(Q p_1 = \\dfrac{11}{16}\\begin{pmatrix}-2\\\\ 1\\end{pmatrix} \\implies p_0^\\top Q p_1 = \\dfrac{11}{16}(1\\cdot(-2) + 2\\cdot 1) = \\mathbf{0}\\)!</li></ul>\n<ul><li><strong>Step \\(k = 1\\) (hits \\(w^\\star\\) identically!):</strong> \\[p_1^\\top Q p_1 = \\frac{55}{64} \\;\\implies\\; \\alpha_1 = \\frac{r_1^\\top r_1}{p_1^\\top Q p_1} = \\frac{5/16}{55/64} = \\frac{4}{11}.\\] \\[w_2 = \\begin{pmatrix}1/4\\\\ 1/2\\end{pmatrix} + \\frac{4}{11}\\cdot\\frac{1}{16}\\begin{pmatrix}-7\\\\ 6\\end{pmatrix} = \\begin{pmatrix}\\mathbf{1/11}\\\\ \\mathbf{7/11}\\end{pmatrix} = w^\\star, \\qquad r_2 = \\begin{pmatrix}0\\\\ 0\\end{pmatrix}!\\]</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Worked Example (2/2)"
 },
 {
  "id": "l11-krylov",
  "title": "Krylov Subspaces & Best-Polynomial Optimality",
  "body": "<p>By induction on the CG recurrence, the \\(k\\)-th search subspace equals the <strong>\\(k\\)-th Krylov subspace</strong>: \\[\\operatorname{span}\\{p_0, \\dots, p_{k-1}\\} = \\mathcal{K}_k(Q, r_0) := \\operatorname{span}\\{r_0,\\, Q r_0,\\, \\dots,\\, Q^{k-1} r_0\\}.\\]</p>\n<p>Every vector \\(w \\in w_0 + \\mathcal{K}_k(Q, r_0)\\) has error \\(w - w^\\star = P_k(Q)(w_0 - w^\\star)\\) for some degree-\\(k\\) polynomial \\(P_k \\in \\mathcal{P}_k\\) with <strong>\\(P_k(0) = 1\\)</strong>! Since minimizing \\(f(w) = \\frac{1}{2}\\|w - w^\\star\\|_Q^2 + f^\\star\\) over \\(w_0 + \\mathcal{K}_k\\) is exact:</p>\n<p>\\[\\|w_k - w^\\star\\|_Q \\;=\\; \\min_{\\substack{P_k \\in \\mathcal{P}_k \\\\ P_k(0) = 1}} \\|P_k(Q)(w_0 - w^\\star)\\|_Q \\;\\le\\; \\left(\\min_{\\substack{P_k \\in \\mathcal{P}_k \\\\ P_k(0) = 1}} \\max_{\\lambda \\in \\Lambda(Q)} |P_k(\\lambda)|\\right)\\|w_0 - w^\\star\\|_Q.\\]</p>\n<p><strong>Two extraordinary consequences of polynomial optimality:</strong></p>\n<ol><li><strong>Clustered eigenvalues:</strong> If \\(Q\\) has only <strong>\\(m \\ll d\\) distinct eigenvalues</strong> \\(\\lambda_1, \\dots, \\lambda_m\\), then \\(P_m(\\lambda) = \\prod_{j=1}^m (1 - \\lambda/\\lambda_j)\\) vanishes on all of \\(\\Lambda(Q)\\) \\(\\implies\\) CG terminates in <strong>at most \\(m\\) steps</strong>!</li><li><strong>Automatically optimal:</strong> CG secretly chooses the best degree-\\(k\\) polynomial adapted to \\(\\Lambda(Q)\\) — <strong>no step size \\(\\eta\\) or momentum \\(\\beta\\) to tune</strong>!</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · Krylov Theory"
 },
 {
  "id": "l11-chebyshev",
  "title": "Theorem: Chebyshev √κ Convergence Rate of Linear CG",
  "body": "<p>Even when \\(d\\) is huge (\\(10^6\\)) and eigenvalues spread across \\([\\mu, L]\\) (\\(\\kappa = L/\\mu\\)), substituting the shifted, scaled <strong>Chebyshev polynomial</strong> \\(T_k\\) into the polynomial bound proves:</p>\n<blockquote><p><strong>Theorem (Bubeck §2.4 / Nocedal &amp; Wright Thm. 5.5):</strong> For any \\(Q \\succ 0\\) with eigenvalues in \\([\\mu, L]\\) and \\(\\kappa = L/\\mu\\), Linear CG satisfies for every \\(k \\ge 0\\): \\[\\|w_k - w^\\star\\|_Q \\;\\le\\; 2\\left(\\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}\\right)^{\\!k} \\|w_0 - w^\\star\\|_Q \\;\\le\\; 2\\exp\\!\\left(-\\frac{2k}{\\sqrt{\\kappa}}\\right)\\|w_0 - w^\\star\\|_Q.\\]</p></blockquote>\n<ul><li><strong>Matches Lecture 9&#x27;s lower bound:</strong> Reaching \\(\\|w_k - w^\\star\\|_Q \\le \\varepsilon \\|w_0 - w^\\star\\|_Q\\) requires at most \\[K \\;\\le\\; \\left\\lceil \\frac{\\sqrt{\\kappa}}{2}\\ln\\!\\left(\\frac{2}{\\varepsilon}\\right) \\right\\rceil \\quad\\text{matvecs (vs. } O(\\kappa\\ln\\tfrac{1}{\\varepsilon}) \\text{ for GD!)}.\\]</li><li><strong>Strictly better than AGD on quadratics:</strong> AGD requires knowing \\(\\mu\\) and \\(L\\) to set \\(\\beta = \\frac{\\sqrt{\\kappa}-1}{\\sqrt{\\kappa}+1}\\); <strong>CG attains the exact same \\(\\sqrt{\\kappa}\\) worst-case rate with zero hyperparameters</strong> AND exploits clustered spectra automatically!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · Convergence Theory"
 },
 {
  "id": "l11-fig-subspace",
  "title": "GD vs. Nesterov AGD vs. CG: Spread vs. Clustered Spectra",
  "body": "<p>Compare GD, AGD, and CG on a 12D quadratic: click <strong>3 Clusters</strong> to watch CG drop to \\(10^{-11}\\) in ~5 steps — crushing the Chebyshev bound!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "3 · Interactive Visualization",
  "figure": "cg-subspace-opt"
 },
 {
  "id": "l11-quiz2",
  "title": "Quiz 2: Eigenvalue Clustering & Exact CG Termination",
  "body": "<p>Suppose \\(Q \\in \\mathbb{R}^{1000\\times 1000}\\) is SPD with condition number \\(\\kappa(Q) = 10^4\\), but \\(Q = I + U U^\\top\\) where \\(U \\in \\mathbb{R}^{1000\\times 4}\\) (rank 4), so \\(Q\\) has at most <strong>\\(5\\) distinct eigenvalues</strong>. In exact arithmetic, at most how many Linear CG steps are needed to solve \\(Q w = b\\) <strong>exactly</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Krylov Subspaces & Spectrum",
  "quiz": {
   "choices": [
    "At most \\(1000\\) steps, and never fewer because \\(d = 1000\\).",
    "At most <strong>\\(5\\) steps</strong>, because a degree-\\(5\\) polynomial with \\(P_5(0) = 1\\) vanishes at all \\(5\\) distinct eigenvalues of \\(Q\\).",
    "About \\(\\sqrt{10^4} = 100\\) steps, because CG cannot beat the Chebyshev \\(\\sqrt{\\kappa}\\) bound."
   ],
   "correct": 1,
   "rationale": "By Krylov optimality, \\(\\|w_k - w^\\star\\|_Q \\le \\min_{P_k(0)=1}\\max_{\\lambda\\in\\Lambda(Q)}|P_k(\\lambda)|\\|w_0-w^\\star\\|_Q\\). With \\(m = 5\\) distinct eigenvalues, \\(P_5(\\lambda) = \\prod_{j=1}^5 (1 - \\lambda/\\lambda_j)\\) is identically \\(0\\) on \\(\\Lambda(Q)\\), so \\(w_5 = w^\\star\\)!",
   "feedback": [
    "\\(d = 1000\\) is only the worst-case bound when all eigenvalues are distinct.",
    "",
    "Chebyshev is a worst-case <em>upper bound</em> over the entire interval \\([\\mu, L]\\); CG beats it dramatically when eigenvalues cluster or repeat!"
   ]
  }
 },
 {
  "id": "l11-precond",
  "title": "Preconditioning (PCG) & Hessian-Free Newton–CG",
  "body": "<p>In floating-point arithmetic, rounding slowly erodes exact conjugacy—so in practice CG is an <strong>iterative solver</strong> whose speed depends on \\(\\kappa(Q)\\) and eigenvalue clustering.</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Preconditioned CG (PCG)</h3>\n    <p>Choose an easy-to-invert SPD matrix \\(M \\approx Q\\) (e.g., diagonal Jacobi \\(M = \\operatorname{diag}(Q)\\) or incomplete Cholesky) and implicitly solve:</p>\n    <p>\\[(M^{-1/2} Q M^{-1/2})\\, z = M^{-1/2} b.\\]</p>\n    <p>Convergence depends on \\(\\kappa(M^{-1}Q) \\ll \\kappa(Q)\\) and clustering of \\(\\Lambda(M^{-1}Q)\\)! <em>(Full PCG algorithm available in <strong>Appendix B</strong> at the end of the slides.)</em></p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Truncated Newton–CG (Hessian-Free)</h3>\n    <p>On huge nonconvex/ML objectives (\\(d \\sim 10^6\\)), solve the Newton system \\(\\nabla^2 f(w_k)\\, d = -\\nabla f(w_k)\\) <strong>inexactly</strong> via CG!</p>\n    <ul>\n      <li>Never form \\(\\nabla^2 f(w_k)\\)! Reverse-mode autodiff computes Hessian-vector products \\(\\nabla^2 f(w_k)\\, p\\) in <strong>\\(O(1)\\times\\) gradient cost</strong>.</li>\n      <li>Stop CG early if \\(p_k^\\top \\nabla^2 f(w_k) p_k \\le 0\\) (negative curvature!) — automatically escapes saddles!</li>\n    </ul>\n  </div>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "4 · Practice & Large-Scale ML"
 },
 {
  "id": "l11-nonlin-cg",
  "title": "Nonlinear Conjugate Gradient (General Smooth f)",
  "body": "<p>To apply CG directly to a general smooth objective \\(f(w)\\) (without quadratics or Hessians):</p>\n<ol><li>Replace residual \\(r_k = Q w_k - b\\) by the gradient <strong>\\(g_k := \\nabla f(w_k)\\)</strong>.</li><li>Choose \\(\\alpha_k\\) via a <strong>strong Wolfe line search</strong> (guaranteeing descent \\(g_k^\\top p_k &lt; 0\\)).</li><li>Update \\(p_{k+1} = -g_{k+1} + \\beta_k p_k\\) with one of two classic formulas (both identical to Linear CG on SPD quadratics!):</li></ol>\n<table><thead><tr><th style=\"text-align:left\">Variant</th><th style=\"text-align:left\">Formula for \\(\\beta_k\\)</th><th style=\"text-align:left\">Practical Behavior</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>Fletcher–Reeves (FR)</strong></td><td style=\"text-align:left\">\\(\\beta_k^{\\text{FR}} = \\dfrac{\\|g_{k+1}\\|_2^2}{\\|g_k\\|_2^2}\\)</td><td style=\"text-align:left\">Strong global convergence proof; can stall on bad steps.</td></tr><tr><td style=\"text-align:left\"><strong>Polak–Ribière+ (PR+)</strong></td><td style=\"text-align:left\">\\(\\beta_k^{\\text{PR}+} = \\max\\!\\left(0,\\;\\dfrac{g_{k+1}^\\top (g_{k+1} - g_k)}{\\|g_k\\|_2^2}\\right)\\)</td><td style=\"text-align:left\"><strong>Auto-restarts</strong> (\\(\\beta_k = 0 \\to -g_{k+1}\\)) when progress stalls; faster in practice!</td></tr></tbody></table>\n<ul><li><strong>Tradeoff vs. L-BFGS:</strong> Nonlinear CG uses only <strong>\\(O(d)\\) memory</strong> (even less than L-BFGS&#x27;s \\(O(md)\\)), while L-BFGS usually converges in fewer gradient evaluations when \\(m \\approx 10\\) vectors fit in RAM.</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "4 · Beyond Quadratics"
 },
 {
  "id": "l11-fig-cost",
  "title": "Total Work to Reach ε = 10⁻⁶: Cholesky vs. BFGS vs. GD vs. CG",
  "body": "<p>Drag \\(\\kappa \\in [10, 500]\\) for a sparse SPD system (\\(\\text{nnz} = 10d\\)): matrix-free CG beats Cholesky by orders of magnitude once \\(d \\gtrsim 10^3\\)!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "4 · Interactive Visualization",
  "figure": "cg-cost-scaling"
 },
 {
  "id": "l11-quiz3",
  "title": "Quiz 3: Solving Large Sparse Ridge Regression",
  "body": "<p>You need to solve a Ridge regression problem \\((X^\\top X + n\\lambda I) w = X^\\top y\\) with \\(d = 50{,}000\\) features, \\(\\text{nnz}(X) = 5\\times 10^5\\), and condition number \\(\\kappa = 400\\). Why is <strong>Linear CG</strong> dramatically better than Cholesky and dense BFGS?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Solver Selection",
  "quiz": {
   "choices": [
    "CG requires only \\(O(d^3)\\) flops while Cholesky requires \\(O(d^4)\\).",
    "CG never forms \\(X^\\top X\\) or a \\(d\\times d\\) matrix: each step uses only two sparse matvecs \\(X p\\) and \\(X^\\top(X p)\\) in \\(O(\\text{nnz}(X))\\) flops and \\(O(d)\\) memory, converging in \\(\\sim \\sqrt{400}\\ln(1/\\varepsilon) \\approx 20\\ln(1/\\varepsilon)\\) steps!",
    "CG converges in 1 iteration on any quadratic whereas Cholesky takes \\(d\\) iterations."
   ],
   "correct": 1,
   "rationale": "Forming/factoring a \\(50{,}000\\times 50{,}000\\) matrix needs ~20 GB RAM and \\(\\sim 4\\times 10^{13}\\) flops (and dense BFGS also needs \\(O(d^2)\\) storage). Matrix-free CG uses \\(O(d)\\) memory and \\(\\sim 100\\text{--}200\\) sparse matvecs — finishing in milliseconds!",
   "feedback": [
    "Cholesky is \\(O(d^3)\\) (not \\(O(d^4)\\)), while sparse CG is only \\(O(\\text{nnz}(X)\\sqrt{\\kappa}\\log(1/\\varepsilon)) \\ll O(d^3)\\).",
    "",
    "Cholesky is a direct 1-shot factorization; CG is iterative and takes at most \\(\\min(d, O(\\sqrt{\\kappa}\\log(1/\\varepsilon)))\\) steps."
   ]
  }
 },
 {
  "id": "l11-summary",
  "title": "Summary, Readings & Self-Study Practice",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Key Takeaways</h3>\n    <ul>\n      <li><strong>\\(Q\\)-conjugacy (\\(p_i^\\top Q p_j = 0\\)):</strong> turns an ellipsoid into decoupled 1D lines \\(\\implies\\) exact termination in \\(\\le d\\) steps.</li>\n      <li><strong>Linear CG:</strong> generates conjugate directions on the fly in <strong>1 matvec &amp; \\(O(d)\\) memory</strong>; zero tuning parameters!</li>\n      <li><strong>Krylov &amp; Chebyshev:</strong> achieves optimal <strong>\\(\\sqrt{\\kappa}\\ln(2/\\varepsilon)\\)</strong> worst-case rate and converges in \\(m\\) steps when \\(\\Lambda(Q)\\) has \\(m\\) clusters.</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Readings &amp; Next Lecture</h3>\n    <ul>\n      <li><strong>Primary:</strong> <a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a> §2.4 (4 pp, Linear CG &amp; Chebyshev rate).</li>\n      <li><strong>Optional:</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §5.1 (Preconditioned CG &amp; examples).</li>\n      <li><em>Next meeting (Lecture 12):</em> Proximal Gradient &amp; \\(\\ell_1\\) Regularization (LASSO, ISTA &amp; FISTA) — completing Unit 2!</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Self-study check:</strong> Let \\(Q = \\begin{pmatrix}2 &amp; 1\\\\ 1 &amp; 3\\end{pmatrix}\\) and \\(p_0 = \\begin{pmatrix}1\\\\ 0\\end{pmatrix}\\). Find a nonzero vector \\(p_1 = (a, 2)^\\top\\) that is <strong>\\(Q\\)-conjugate</strong> to \\(p_0\\), and verify \\(p_0^\\top Q p_1 = 0\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>Compute \\(p_0^\\top Q = (2, 1)\\). Requiring \\(0 = p_0^\\top Q p_1 = 2a + 1\\cdot 2 \\implies a = -1\\), so <strong>\\(p_1 = (-1, 2)^\\top\\)</strong>. Check: \\(Q p_1 = (0, 5)^\\top \\implies p_0^\\top Q p_1 = 1\\cdot 0 + 0\\cdot 5 = 0\\)!</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Summary & Next Steps"
 },
 {
  "id": "l11-app-subspace",
  "title": "Appendix A: Why 1-Term CG Preserves Global Conjugacy",
  "body": "<p>Assume \\(r_0, \\dots, r_k \\neq 0\\). We prove by induction on \\(k\\) that for all \\(i &lt; j \\le k\\): \\[\\text{(i) } r_j^\\top r_i = 0, \\qquad \\text{(ii) } \\operatorname{span}\\{r_0,\\dots,r_k\\} = \\operatorname{span}\\{p_0,\\dots,p_k\\} = \\mathcal{K}_{k+1}(Q, r_0), \\qquad \\text{(iii) } p_j^\\top Q p_i = 0.\\]</p>\n<ol><li><strong>Krylov containment (ii):</strong> \\(r_{k+1} = r_k + \\alpha_k Q p_k \\in \\mathcal{K}_{k+2}\\) and \\(p_{k+1} = -r_{k+1} + \\beta_k p_k \\in \\mathcal{K}_{k+2}\\).</li><li><strong>Residual orthogonality (i):</strong> Using \\(p_i = -r_i + \\beta_{i-1}p_{i-1}\\) and \\(r_{k+1} = r_k + \\alpha_k Q p_k\\): - For \\(i = k\\): \\(r_{k+1}^\\top r_k = r_k^\\top r_k + \\alpha_k r_k^\\top Q p_k = r_k^\\top r_k - \\frac{r_k^\\top r_k}{p_k^\\top Q p_k}(p_k^\\top Q p_k) = 0\\) (since \\(p_k^\\top Q p_k = -r_k^\\top Q p_k\\) by (iii)!). - For \\(i &lt; k\\): \\(r_{k+1}^\\top r_i = \\underbrace{r_k^\\top r_i}_{0} + \\alpha_k p_k^\\top Q r_i = 0\\) because \\(Q r_i \\in \\mathcal{K}_{i+2} \\subseteq \\operatorname{span}\\{p_0,\\dots,p_{k-1}\\}\\) (for \\(i \\le k-2\\)) or via \\(r_{i+1} = r_i + \\alpha_i Q p_i\\) (\\(Q r_i \\in \\operatorname{span}\\{p_0,\\dots,p_i\\}\\))!</li><li><strong>Global conjugacy (iii):</strong> For \\(i \\le k\\), \\(p_{k+1}^\\top Q p_i = (-r_{k+1} + \\beta_k p_k)^\\top Q p_i\\). - For \\(i &lt; k\\): \\(Q p_i = \\frac{1}{\\alpha_i}(r_{i+1} - r_i) \\in \\operatorname{span}\\{r_0,\\dots,r_k\\} \\implies r_{k+1}^\\top Q p_i = 0\\) and \\(p_k^\\top Q p_i = 0\\)! - For \\(i = k\\): \\(\\beta_k = \\frac{r_{k+1}^\\top r_{k+1}}{r_k^\\top r_k} = \\frac{r_{k+1}^\\top Q p_k}{p_k^\\top Q p_k}\\) makes \\(p_{k+1}^\\top Q p_k = 0\\) identically! \\(\\square\\)</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · CG Inductive Proof (Nocedal & Wright Thm. 5.3)",
  "compact": true
 },
 {
  "id": "l11-app-pcg",
  "title": "Appendix B: Preconditioned CG (PCG) Algorithm",
  "body": "<p>Given SPD \\(Q \\succ 0\\), right-hand side \\(b\\), and SPD preconditioner \\(M \\approx Q\\) (so \\(M z = r\\) is cheap to solve):</p>\n<ol><li><strong>Initialize:</strong> \\(r_0 = Q w_0 - b\\), solve \\(M z_0 = r_0\\), set \\(p_0 = -z_0\\).</li><li><strong>For \\(k = 0, 1, \\dots\\) until \\(\\|r_k\\|_2 \\le \\varepsilon \\|b\\|_2\\):</strong> \\[\\alpha_k = \\frac{r_k^\\top z_k}{p_k^\\top Q p_k}, \\qquad w_{k+1} = w_k + \\alpha_k p_k, \\qquad r_{k+1} = r_k + \\alpha_k Q p_k,\\] \\[\\text{solve } M z_{k+1} = r_{k+1}, \\qquad \\beta_k = \\frac{r_{k+1}^\\top z_{k+1}}{r_k^\\top z_k}, \\qquad p_{k+1} = -z_{k+1} + \\beta_k p_k.\\]</li></ol>\n<ul><li><strong>Never needs \\(M^{1/2}\\)!</strong> PCG automatically runs standard CG in the \\(M^{-1}\\)-preconditioned coordinates while applying only \\(M^{-1} r_{k+1}\\) once per step.</li><li><strong>Common choices for \\(M\\):</strong></li><li><em>Jacobi (diagonal):</em> \\(M = \\operatorname{diag}(Q)\\) — \\(O(d)\\) cost, fixes feature-scaling imbalance immediately!</li><li><em>Incomplete Cholesky (\\(\\text{IC}(0)\\)):</em> preserves sparsity pattern of \\(Q\\), often reduces CG iterations by \\(5\\text{--}20\\times\\).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Preconditioned CG (Nocedal & Wright Alg. 5.3)"
 }
];
