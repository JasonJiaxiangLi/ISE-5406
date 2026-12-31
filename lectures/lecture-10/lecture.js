const course={"title": "Newton’s Method & Quasi-Newton (BFGS)", "number": "10", "filename": "lecture-10.ipynb"};
const lecture=[
 {
  "id": "l10-title",
  "title": "Lecture 10 — Newton’s Method & Quasi-Newton (BFGS)",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027 · Unit 2</div>\n<h1 class=\"title-main\">Lecture 10 — Newton’s Method<br>&amp; Quasi-Newton (BFGS)</h1>\n<div class=\"title-rule\"></div>\n<p class=\"title-sub\">Quadratic Models, Affine Invariance, Local Quadratic Convergence, Hessian Damping &amp; BFGS</p>\n<p class=\"title-author\">Dr. Jiaxiang “Jason” Li</p>\n<p class=\"title-dept\">Grado Department of Industrial &amp; Systems Engineering · Virginia Tech</p>\n<div class=\"title-readings\"><strong>Reading:</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §3.3–3.4 (8 pp) &nbsp;·&nbsp; <em>Optional:</em> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §6.1 (BFGS)</div>",
  "bottom": "",
  "layout": "title",
  "section": "ISE 5406 · Optimization II · Spring 2027"
 },
 {
  "id": "l10-outline",
  "title": "Outline & Learning Goal",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">1 · Pure Newton</span>\n    <h3>Quadratic Model &amp; Rate</h3>\n    <p>Local quadratic model, affine invariance, worked logistic example &amp; quadratic convergence.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">2 · Globalization</span>\n    <h3>Damping &amp; Curvature Fix</h3>\n    <p>Indefinite Hessians, non-descent traps, Armijo damping &amp; Levenberg–Marquardt shifts.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">3 · Quasi-Newton</span>\n    <h3>Secant &amp; BFGS Update</h3>\n    <p>Secant equation, Wolfe curvature \\(s_k^\\top y_k &gt; 0\\), rank-2 inverse update &amp; SPD preservation.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">4 · Large Scale</span>\n    <h3>L-BFGS &amp; Cost Tradeoffs</h3>\n    <p>L-BFGS two-loop recursion (\\(O(md)\\)) &amp; full cost comparison across Unit 2 solvers.</p>\n  </div>\n</div>\n<blockquote><p><strong>Learning goal:</strong> Derive Newton&#x27;s step and Hessian modification, explain why Newton is affine-invariant and locally quadratically convergent, and apply the BFGS update when forming or factoring \\(\\nabla^2 f\\) is too expensive.</p></blockquote>",
  "bottom": "",
  "layout": "proof",
  "section": "Roadmap · Lecture 10"
 },
 {
  "id": "l10-quad-model",
  "title": "From Isotropic GD to Newton’s Quadratic Model",
  "body": "<p>At iterate \\(w_k\\), Gradient Descent minimizes an <strong>isotropic</strong> quadratic model that ignores directional curvature: \\[w_{k+1}^{\\text{GD}} = \\operatorname*{argmin}_{w \\in \\mathbb{R}^d}\\left\\{ f(w_k) + \\nabla f(w_k)^\\top (w - w_k) + \\frac{L}{2}\\|w - w_k\\|_2^2 \\right\\} = w_k - \\frac{1}{L}\\nabla f(w_k).\\]</p>\n<p><strong>Newton&#x27;s method</strong> replaces \\(L I\\) with the exact local Hessian \\(H_k := \\nabla^2 f(w_k)\\): \\[q_k(d) := f(w_k) + \\nabla f(w_k)^\\top d + \\frac{1}{2} d^\\top \\nabla^2 f(w_k)\\, d.\\]</p>\n<p>When \\(\\nabla^2 f(w_k) \\succ 0\\), setting \\(\\nabla q_k(d) = 0\\) uniquely determines the <strong>pure Newton step</strong>: \\[\\nabla^2 f(w_k)\\, d_k^{\\text{N}} = -\\nabla f(w_k) \\quad\\Longrightarrow\\quad w_{k+1} = w_k - \\bigl[\\nabla^2 f(w_k)\\bigr]^{-1}\\nabla f(w_k).\\]</p>\n<ul><li><strong>Curvature rescaling:</strong> \\(d_k^{\\text{N}}\\) shrinks steps in steep directions (large eigenvalues) and amplifies steps in flat valleys (small eigenvalues).</li><li><strong>Root-finding view:</strong> Equivalently, 1 step of Newton&#x27;s root-finder on the optimality system \\(\\nabla f(w) = 0\\).</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Pure Newton's Method"
 },
 {
  "id": "l10-properties",
  "title": "1-Step Quadratic Exactness & Affine Invariance",
  "body": "<p>Pure Newton&#x27;s method satisfies two remarkable geometric properties that <strong>no first-order method</strong> shares:</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Exact in 1 Step on SPD Quadratics</h3>\n    <p>For \\(f(w) = \\frac{1}{2}w^\\top Q w - b^\\top w\\) (\\(Q \\succ 0\\)), \\(\\nabla f(w_0) = Q w_0 - b\\) and \\(\\nabla^2 f(w_0) = Q\\):</p>\n    <p>\\[w_1 = w_0 - Q^{-1}(Q w_0 - b) = Q^{-1}b = w^\\star.\\]</p>\n    <p>Reaches \\(w^\\star\\) in <strong>1 step</strong> regardless of \\(\\kappa(Q)\\)!</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Affine Invariance</h3>\n    <p>Change coordinates by any invertible \\(A \\in \\mathbb{R}^{d\\times d}\\): \\(w = A z\\), \\(\\tilde{f}(z) := f(Az)\\).</p>\n    <p>Unlike GD (whose rate degrades by \\(\\kappa(A^\\top Q A)\\)), pure Newton tracks the <strong>exact same trajectory</strong> \\(w_k = A z_k\\)!</p>\n  </div>\n</div>\n<blockquote><p>Verify affine invariance in 3 lines by computing \\(z_1 = z_0 - [\\nabla^2 \\tilde{f}(z_0)]^{-1}\\nabla \\tilde{f}(z_0)\\) and multiplying by \\(A\\).</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>By the <strong>chain rule</strong>, \\(\\nabla \\tilde{f}(z) = A^\\top \\nabla f(Az)\\) and \\(\\nabla^2 \\tilde{f}(z) = A^\\top \\nabla^2 f(Az)\\, A\\). Using \\((A^\\top H A)^{-1} = A^{-1} H^{-1} A^{-\\top}\\): \\[A z_1 = A z_0 - A\\bigl(A^\\top \\nabla^2 f(w_0)\\, A\\bigr)^{-1} A^\\top \\nabla f(w_0) = w_0 - \\cancel{A}\\, A^{-1}\\bigl[\\nabla^2 f(w_0)\\bigr]^{-1} \\cancel{A^{-\\top} A^\\top}\\nabla f(w_0) = w_1. \\quad \\square\\]</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Pure Newton's Method"
 },
 {
  "id": "l10-worked-1d",
  "title": "Worked Example: 1D Regularized Logistic Loss",
  "body": "<p>Consider \\(f(w) = \\ln(1 + e^{-w}) + \\frac{1}{4}w^2\\) (\\(w \\in \\mathbb{R}\\)), with \\(\\sigma(z) := \\frac{1}{1+e^{-z}}\\): \\[f'(w) = \\frac{1}{2}w - \\sigma(-w), \\qquad f''(w) = \\frac{1}{2} + \\sigma(w)\\sigma(-w) \\in \\bigl[\\tfrac{1}{2},\\,\\tfrac{3}{4}\\bigr].\\] Since \\(f''(w) \\ge \\frac{1}{2} &gt; 0\\) everywhere, \\(f\\) is strictly (\\(\\frac{1}{2}\\)-strongly) convex with unique optimum \\(w^\\star \\approx 0.6748316143\\).</p>\n<p>Starting at \\(w_0 = 0\\): \\(f'(0) = -0.5\\), \\(f''(0) = 0.75 \\implies w_1 = 0 - \\frac{-0.5}{0.75} = \\frac{2}{3} \\approx 0.6667\\).</p>\n<table><thead><tr><th style=\"text-align:right\">Step \\(k\\)</th><th style=\"text-align:right\">Iterate \\(w_k\\)</th><th style=\"text-align:right\">Gradient \\(f'(w_k)\\)</th><th style=\"text-align:right\">Error \\(|w_k - w^\\star|\\)</th><th style=\"text-align:right\">Accurate Digits</th></tr></thead><tbody><tr><td style=\"text-align:right\">\\(0\\)</td><td style=\"text-align:right\">\\(0.0000000000\\)</td><td style=\"text-align:right\">\\(-5.00\\times 10^{-1}\\)</td><td style=\"text-align:right\">\\(6.75\\times 10^{-1}\\)</td><td style=\"text-align:right\">\\(0\\)</td></tr><tr><td style=\"text-align:right\">\\(1\\)</td><td style=\"text-align:right\">\\(0.6666666667\\)</td><td style=\"text-align:right\">\\(-5.91\\times 10^{-3}\\)</td><td style=\"text-align:right\">\\(8.16\\times 10^{-3}\\)</td><td style=\"text-align:right\">\\(\\approx 2\\)</td></tr><tr><td style=\"text-align:right\">\\(2\\)</td><td style=\"text-align:right\">\\(0.6748282873\\)</td><td style=\"text-align:right\">\\(-2.41\\times 10^{-6}\\)</td><td style=\"text-align:right\">\\(3.33\\times 10^{-6}\\)</td><td style=\"text-align:right\">\\(\\approx 5.5\\)</td></tr><tr><td style=\"text-align:right\">\\(3\\)</td><td style=\"text-align:right\">\\(0.6748316143\\)</td><td style=\"text-align:right\">\\(-4.02\\times 10^{-13}\\)</td><td style=\"text-align:right\">\\(5.56\\times 10^{-13}\\)</td><td style=\"text-align:right\">\\(\\approx \\mathbf{12}\\)</td></tr></tbody></table>\n<p><strong>Watch the exponent:</strong> \\(-1 \\to -3 \\to -6 \\to -13\\) — accurate digits <strong>roughly double every single step</strong>!</p>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Pure Newton's Method"
 },
 {
  "id": "l10-fig-newton1d",
  "title": "Osculating Parabola & Quadratic vs. Linear Decay",
  "body": "<p>Drag \\(w_0\\) on \\(f(w) = \\ln(1+e^{-w}) + \\tfrac{1}{4}w^2\\): pure Newton jumps to the vertex of \\(q_0(w)\\) and doubles accurate digits every step!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "1 · Interactive Visualization",
  "figure": "newton-vs-gd-1d"
 },
 {
  "id": "l10-quad-rate",
  "title": "Theorem: Local Quadratic Convergence of Newton’s Method",
  "body": "<blockquote><p><strong>Theorem (Nocedal &amp; Wright Thm. 3.5):</strong> Let \\(f \\in C^2(\\mathbb{R}^d)\\) with \\(\\nabla f(w^\\star) = 0\\), \\(\\nabla^2 f(w^\\star) \\succ 0\\) (\\(\\|[\\nabla^2 f(w^\\star)]^{-1}\\|_2 \\le M\\)), and suppose \\(\\nabla^2 f\\) is \\(L_H\\)-Lipschitz in a neighborhood of \\(w^\\star\\): \\[\\|\\nabla^2 f(w) - \\nabla^2 f(v)\\|_2 \\le L_H \\|w - v\\|_2.\\] Then there exists \\(r &gt; 0\\) such that for any \\(w_0 \\in B(w^\\star, r)\\), pure Newton stays in \\(B(w^\\star, r)\\) and satisfies: \\[\\|w_{k+1} - w^\\star\\|_2 \\;\\le\\; C\\,\\|w_k - w^\\star\\|_2^2, \\qquad C = M L_H.\\]</p></blockquote>\n<p><strong>Why quadratic beats linear once close to \\(w^\\star\\):</strong></p>\n<ul><li>Define \\(e_k := C \\|w_k - w^\\star\\|_2\\). Once \\(e_0 \\le \\frac{1}{2}\\), induction gives <strong>\\(e_k \\le (e_0)^{2^k} \\le 2^{-2^k}\\)</strong>!</li><li>Reaching \\(\\varepsilon = 10^{-16}\\) takes only \\(\\approx 5\\text{--}6\\) Newton steps (independent of \\(\\kappa\\)!), vs. \\(O(\\kappa\\ln\\frac{1}{\\varepsilon})\\) for GD.</li><li><strong>Caveat:</strong> Strictly <strong>local</strong> — requires starting inside \\(B(w^\\star, r)\\) and invertible PD Hessians. <em>(Full 5-line proof available in <strong>Appendix A</strong> at the end of the slides.)</em></li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "1 · Convergence Theory"
 },
 {
  "id": "l10-quiz1",
  "title": "Quiz 1: Affine Invariance & Conditioning",
  "body": "<p>Suppose we minimize a strongly convex quadratic \\(f(w) = \\frac{1}{2}w^\\top Q w - b^\\top w\\) with \\(\\kappa(Q) = 10^4\\), and then rescale a single feature by \\(100\\times\\) so the new condition number becomes \\(10^8\\). What happens to <strong>pure Newton&#x27;s method</strong> vs. <strong>Gradient Descent</strong>?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Pure Newton's Method",
  "quiz": {
   "choices": [
    "Both GD and Newton slow down by roughly \\(10^4\\times\\).",
    "GD slows down dramatically, while pure Newton still reaches \\(w^\\star\\) in <strong>1 exact step</strong> along the same transformed path.",
    "Pure Newton slows down by \\(\\sqrt{10^4} = 100\\times\\), matching Nesterov&#x27;s lower bound."
   ],
   "correct": 1,
   "rationale": "Pure Newton&#x27;s method is <strong>affine-invariant</strong> and exact in 1 step on any SPD quadratic, regardless of feature scaling or \\(\\kappa(Q)\\).",
   "feedback": [
    "Only GD is sensitive to feature scaling (\\(O(\\kappa)\\)); Newton cancels invertible linear rescalings \\(A\\) exactly.",
    "",
    "The \\(\\Omega(\\sqrt{\\kappa})\\) lower bound applies to <strong>first-order</strong> methods; Newton uses the second-order Hessian \\(Q^{-1}\\)."
   ]
  }
 },
 {
  "id": "l10-failure",
  "title": "Three Failure Modes of Pure Newton Far From w⋆",
  "body": "<p>Outside the local quadratic basin \\(B(w^\\star, r)\\), pure Newton \\(w_{k+1} = w_k - [\\nabla^2 f(w_k)]^{-1}\\nabla f(w_k)\\) has <strong>no global convergence guarantee</strong>:</p>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>1 · Indefinite Hessian \\(\\implies\\) Ascent / Saddle</h3>\n    <p>When \\(\\nabla^2 f(w_k) \\not\\succ 0\\), \\(\\nabla f(w_k)^\\top d_k^{\\text{N}}\\) can be <strong>positive</strong> (uphill!).</p>\n    <p>Pure Newton solves \\(\\nabla f(w)=0\\) blindly, so it is equally attracted to <strong>saddles and local maxima</strong>.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>2 · Overshoot &amp; Divergence</h3>\n    <p>Even on smooth <em>convex</em> \\(f(w) = \\sqrt{1 + w^2}\\):</p>\n    <p>\\[w_{k+1} = w_k - \\frac{w_k / \\sqrt{1+w_k^2}}{(1+w_k^2)^{-3/2}} = -w_k^3.\\]</p>\n    <p>Converges if \\(|w_0| &lt; 1\\), cycles at \\(|w_0| = 1\\), <strong>explodes</strong> for \\(|w_0| &gt; 1\\)!</p>\n  </div>\n</div>\n<ol><li><strong>Singular / ill-conditioned Hessian:</strong> If \\(\\nabla^2 f(w_k)\\) has a zero eigenvalue (e.g., collinear least squares or flat neural regions), \\([\\nabla^2 f(w_k)]^{-1}\\) does not exist.</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Globalizing Newton"
 },
 {
  "id": "l10-globalize",
  "title": "Globalizing Newton: Armijo Damping & Hessian Modification",
  "body": "<p>Two standard fixes guarantee global descent while <strong>automatically recovering quadratic convergence</strong> near \\(w^\\star\\):</p>\n<ol><li><strong>Modified / Levenberg–Marquardt Hessian:</strong> Replace \\(H_k = \\nabla^2 f(w_k)\\) by a strictly PD matrix \\[B_k := \\nabla^2 f(w_k) + \\tau_k I \\succ 0, \\qquad B_k d_k = -\\nabla f(w_k),\\] choosing \\(\\tau_k = 0\\) whenever \\(\\lambda_{\\min}(H_k) \\ge \\delta &gt; 0\\), and \\(\\tau_k &gt; \\max(0, -\\lambda_{\\min}(H_k)) + \\delta\\) otherwise. - <strong>Guaranteed descent:</strong> \\(\\nabla f(w_k)^\\top d_k = -\\nabla f(w_k)^\\top B_k^{-1}\\nabla f(w_k) &lt; 0\\) whenever \\(\\nabla f(w_k) \\neq 0\\)! - <strong>Smooth interpolation:</strong> \\(\\tau_k = 0 \\implies\\) <strong>pure Newton</strong>; \\(\\tau_k \\to \\infty \\implies d_k \\approx -\\frac{1}{\\tau_k}\\nabla f(w_k)\\) (<strong>small GD step</strong>).</li></ol>\n<ol><li><strong>Damped Newton (Backtracking Armijo from \\(\\eta_0 = 1\\)):</strong> Set \\(w_{k+1} = w_k + \\eta_k d_k\\) trying <strong>unit step \\(\\eta = 1\\) first</strong>! - <strong>Fact:</strong> Near any strict minimizer with \\(\\nabla^2 f(w^\\star) \\succ 0\\), \\(\\tau_k = 0\\) and \\(\\eta_k = 1\\) always satisfy Armijo (\\(c_1 &lt; \\frac{1}{2}\\)), seamlessly restoring full quadratic convergence!</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "2 · Globalizing Newton"
 },
 {
  "id": "l10-fig-damped",
  "title": "Turning an Uphill Newton Step Into Descent via τI",
  "body": "<p>Drag \\(\\tau\\) past \\(-\\lambda_1 = 0.47\\) on \\(f(w) = \\frac{1}{4}w_1^4 - \\frac{1}{2}w_1^2 + \\frac{1}{2}w_2^2\\): watch \\(d(\\tau) = -(H+\\tau I)^{-1}g\\) flip from saddle-seeking ascent to descent!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "2 · Interactive Visualization",
  "figure": "damped-newton-indef"
 },
 {
  "id": "l10-quiz2",
  "title": "Quiz 2: Indefinite Hessians & Levenberg–Marquardt Shifts",
  "body": "<p>At iterate \\(w_k\\), \\(\\nabla f(w_k) \\neq 0\\) and the Hessian has eigenvalues \\(\\lambda_1 = -2, \\lambda_2 = 5\\). We compute \\(d_k(\\tau) = -(\\nabla^2 f(w_k) + \\tau I)^{-1}\\nabla f(w_k)\\). Which choice of \\(\\tau\\) <strong>guarantees</strong> \\(d_k(\\tau)\\) is a strict descent direction?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · Modified Newton",
  "quiz": {
   "choices": [
    "Any \\(\\tau &gt; 0\\) makes \\(d_k(\\tau)\\) a descent direction.",
    "Any \\(\\tau &gt; 2\\) ensures \\(\\nabla^2 f(w_k) + \\tau I \\succ 0\\), hence \\(\\nabla f(w_k)^\\top d_k(\\tau) &lt; 0\\).",
    "Only \\(\\tau = 0\\) guarantees descent; adding \\(\\tau I\\) breaks descent."
   ],
   "correct": 1,
   "rationale": "Shifting by \\(\\tau I\\) shifts every eigenvalue by \\(+\\tau\\) to \\(\\{-2+\\tau,\\, 5+\\tau\\}\\). Thus \\(\\nabla^2 f(w_k) + \\tau I \\succ 0 \\iff \\tau &gt; 2\\), which guarantees \\(-\\nabla f(w_k)^\\top (H_k + \\tau I)^{-1}\\nabla f(w_k) &lt; 0\\).",
   "feedback": [
    "For \\(\\tau \\in (0, 2]\\), the smallest eigenvalue \\(-2 + \\tau\\) is still \\(\\le 0\\), so \\((H_k+\\tau I)\\) remains indefinite or singular.",
    "",
    "At \\(\\tau = 0\\), the negative eigenvalue \\(-2\\) can flip the sign of \\(\\nabla f^\\top d_k\\) to positive (ascent)."
   ]
  }
 },
 {
  "id": "l10-bottleneck",
  "title": "The O(d³) Bottleneck & the Quasi-Newton Secant Equation",
  "body": "<p>Forming \\(\\nabla^2 f(w_k) \\in \\mathbb{R}^{d\\times d}\\) takes \\(O(d^2)\\) memory and solving \\(\\nabla^2 f(w_k)\\, d_k = -\\nabla f(w_k)\\) costs <strong>\\(O(d^3)\\) flops</strong> per step — prohibitive when \\(d = 10^4\\text{--}10^9\\).</p>\n<p><strong>Quasi-Newton idea:</strong> Maintain an SPD approximation \\(B_k \\approx \\nabla^2 f(w_k)\\) (or directly its inverse \\(H_k \\approx [\\nabla^2 f(w_k)]^{-1}\\)) updated <strong>using only first-order gradients</strong>!</p>\n<p>Define the step and gradient-difference vectors: \\[s_k := w_{k+1} - w_k, \\qquad y_k := \\nabla f(w_{k+1}) - \\nabla f(w_k).\\] By the fundamental theorem of calculus, \\(y_k = \\bigl(\\int_0^1 \\nabla^2 f(w_k + t s_k)\\,dt\\bigr) s_k\\), motivating the <strong>Secant Equation</strong>: \\[B_{k+1} s_k = y_k \\quad\\Longleftrightarrow\\quad H_{k+1} y_k = s_k.\\]</p>\n<ul><li><strong>Curvature condition:</strong> An SPD \\(B_{k+1} \\succ 0\\) solving \\(B_{k+1}s_k = y_k\\) exists <strong>if and only if</strong> <strong>\\(s_k^\\top y_k &gt; 0\\)</strong>!</li><li><strong>Link to Lecture 8:</strong> The <strong>Wolfe curvature condition</strong> \\(\\nabla f(w_{k+1})^\\top d_k \\ge c_2 \\nabla f(w_k)^\\top d_k\\) automatically enforces \\(s_k^\\top y_k &gt; 0\\)!</li></ul>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · Quasi-Newton & BFGS"
 },
 {
  "id": "l10-bfgs",
  "title": "The BFGS Update: Learning Inverse Curvature in O(d²)",
  "body": "<p>In \\(d &gt; 1\\), the secant equation \\(H_{k+1} y_k = s_k\\) is underdetermined (\\(\\frac{d(d+1)}{2}\\) unknowns, \\(d\\) equations). <strong>BFGS</strong> (Broyden–Fletcher–Goldfarb–Shanno, 1970) picks the symmetric \\(H_{k+1}\\) <strong>closest to \\(H_k\\)</strong> in weighted Frobenius norm:</p>\n<p>\\[B_{k+1} = B_k - \\frac{B_k s_k s_k^\\top B_k}{s_k^\\top B_k s_k} + \\frac{y_k y_k^\\top}{s_k^\\top y_k}, \\qquad H_{k+1} = (I - \\rho_k s_k y_k^\\top)\\, H_k \\,(I - \\rho_k y_k s_k^\\top) + \\rho_k s_k s_k^\\top,\\] where \\(\\rho_k := \\dfrac{1}{s_k^\\top y_k}\\) and \\(d_{k+1} = -H_{k+1}\\nabla f(w_{k+1})\\).</p>\n<ol><li><strong>Zero linear solves:</strong> Updating \\(H_{k+1}\\) and forming \\(d_{k+1} = -H_{k+1}\\nabla f(w_{k+1})\\) costs only <strong>\\(O(d^2)\\)</strong> ops (vs. \\(O(d^3)\\) for Newton!).</li><li><strong>Self-preserving SPD:</strong> If \\(H_k \\succ 0\\) and \\(s_k^\\top y_k &gt; 0\\), then <strong>\\(H_{k+1} \\succ 0\\) automatically</strong> \\(\\implies\\) guaranteed descent every step! <em>(Proof available in <strong>Appendix B</strong> at the end of the slides.)</em></li><li><strong>Superlinear convergence:</strong> \\(\\lim_{k\\to\\infty} \\dfrac{\\|w_{k+1} - w^\\star\\|_2}{\\|w_k - w^\\star\\|_2} = 0\\) — strictly faster than any linear rate \\(q^k\\), using <strong>zero Hessians</strong>!</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "3 · Quasi-Newton & BFGS"
 },
 {
  "id": "l10-fig-bfgs",
  "title": "GD vs. BFGS vs. Newton on a Rotated Ill-Conditioned Valley",
  "body": "<p>Drag \\(\\kappa \\in [2, 30]\\) on a \\(30^\\circ\\)-rotated valley: BFGS learns the off-diagonal curvature from gradients alone and plunges superlinearly!</p>",
  "bottom": "",
  "layout": "wide-visual",
  "section": "3 · Interactive Visualization",
  "figure": "bfgs-vs-gd"
 },
 {
  "id": "l10-lbfgs-table",
  "title": "L-BFGS & The Unit 2 Cost–Convergence Tradeoff",
  "body": "<p>When \\(d = 10^5\\text{--}10^7\\), even storing the dense \\(d\\times d\\) matrix \\(H_k\\) (\\(O(d^2)\\) memory) is infeasible!</p>\n<p><strong>Limited-Memory BFGS (L-BFGS, Nocedal 1980):</strong> Never form \\(H_k\\). Store only the <strong>most recent \\(m \\in [5, 20]\\) vector pairs</strong> \\(\\{(s_j, y_j)\\}_{j=k-m}^{k-1}\\) and compute \\(d_k = -H_k \\nabla f(w_k)\\) via a <strong>two-loop recursion</strong> in <strong>\\(O(m d)\\) time and memory</strong> — the default solver in <code>scipy.optimize.minimize</code> for smooth medium/large ML problems!</p>\n<table><thead><tr><th style=\"text-align:left\">Method</th><th style=\"text-align:left\">Oracle</th><th style=\"text-align:right\">Cost / Step</th><th style=\"text-align:right\">Memory</th><th style=\"text-align:left\">Local Rate (Strongly Convex)</th><th style=\"text-align:left\">Best Regime</th></tr></thead><tbody><tr><td style=\"text-align:left\"><strong>GD</strong></td><td style=\"text-align:left\">\\(\\nabla f\\)</td><td style=\"text-align:right\">\\(O(d)\\)</td><td style=\"text-align:right\">\\(O(d)\\)</td><td style=\"text-align:left\">Linear \\((1 - 1/\\kappa)^k\\)</td><td style=\"text-align:left\">Huge \\(d\\), moderate \\(\\kappa\\)</td></tr><tr><td style=\"text-align:left\"><strong>Nesterov AGD</strong></td><td style=\"text-align:left\">\\(\\nabla f\\)</td><td style=\"text-align:right\">\\(O(d)\\)</td><td style=\"text-align:right\">\\(O(d)\\)</td><td style=\"text-align:left\">Linear \\((1 - 1/\\sqrt{\\kappa})^k\\)</td><td style=\"text-align:left\">Huge \\(d\\), known \\(L, \\mu\\)</td></tr><tr><td style=\"text-align:left\"><strong>L-BFGS</strong></td><td style=\"text-align:left\">\\(\\nabla f\\)</td><td style=\"text-align:right\">\\(O(md)\\)</td><td style=\"text-align:right\">\\(O(md)\\)</td><td style=\"text-align:left\">Fast linear / superlinear</td><td style=\"text-align:left\">Smooth ML, \\(d \\sim 10^3\\text{--}10^6\\)</td></tr><tr><td style=\"text-align:left\"><strong>BFGS</strong></td><td style=\"text-align:left\">\\(\\nabla f\\)</td><td style=\"text-align:right\">\\(O(d^2)\\)</td><td style=\"text-align:right\">\\(O(d^2)\\)</td><td style=\"text-align:left\"><strong>Superlinear</strong></td><td style=\"text-align:left\">Smooth, \\(d \\lesssim 5{,}000\\)</td></tr><tr><td style=\"text-align:left\"><strong>Damped Newton</strong></td><td style=\"text-align:left\">\\(\\nabla f, \\nabla^2 f\\)</td><td style=\"text-align:right\">\\(O(d^3)\\)</td><td style=\"text-align:right\">\\(O(d^2)\\)</td><td style=\"text-align:left\"><strong>Quadratic</strong> (\\(e_k^2\\))</td><td style=\"text-align:left\">High accuracy, \\(d \\lesssim 1{,}000\\)</td></tr></tbody></table>",
  "bottom": "",
  "layout": "proof",
  "section": "4 · Scaling to Large Dimension"
 },
 {
  "id": "l10-quiz3",
  "title": "Quiz 3: Why BFGS Needs the Curvature Condition sₖᵀ yₖ > 0",
  "body": "<p>In BFGS we update \\(H_{k+1} = (I - \\rho_k s_k y_k^\\top) H_k (I - \\rho_k y_k s_k^\\top) + \\rho_k s_k s_k^\\top\\) with \\(\\rho_k = (s_k^\\top y_k)^{-1}\\). What can go wrong if we use Armijo backtracking <strong>alone</strong> (without enforcing Wolfe curvature)?</p>",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick Check · BFGS & Curvature Condition",
  "quiz": {
   "choices": [
    "Armijo alone guarantees \\(s_k^\\top y_k &gt; 0\\) on all nonconvex functions, so nothing can go wrong.",
    "On nonconvex regions, Armijo can accept a step with \\(s_k^\\top y_k \\le 0\\), causing \\(H_{k+1}\\) to lose positive definiteness (or blow up if \\(s_k^\\top y_k = 0\\)) and break descent.",
    "Armijo alone causes \\(H_{k+1}\\) to become diagonal, turning BFGS back into Gradient Descent."
   ],
   "correct": 1,
   "rationale": "BFGS requires \\(s_k^\\top y_k &gt; 0\\) to keep \\(\\rho_k &gt; 0\\) and preserve \\(H_{k+1} \\succ 0\\). Armijo only checks function decrease; Wolfe&#x27;s curvature condition guarantees \\(s_k^\\top y_k &gt; 0\\) (otherwise practical BFGS skips or damps the update).",
   "feedback": [
    "Armijo guarantees \\(f(w_{k+1}) &lt; f(w_k)\\), NOT \\(s_k^\\top y_k &gt; 0\\); in negative-curvature regions the slope can become more negative, giving \\(s_k^\\top y_k &lt; 0\\).",
    "",
    "BFGS is a dense rank-2 update; violating \\(s_k^\\top y_k &gt; 0\\) destroys positive definiteness rather than diagonalizing \\(H_{k+1}\\)."
   ]
  }
 },
 {
  "id": "l10-summary",
  "title": "Summary, Readings & Self-Study Practice",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Key Takeaways</h3>\n    <ul>\n      <li><strong>Pure Newton:</strong> minimizes local quadratic model; 1-step exact on quadratics, affine-invariant, locally <strong>quadratic</strong> (\\(e_{k+1} \\le C e_k^2\\)).</li>\n      <li><strong>Globalization:</strong> Levenberg–Marquardt \\((\\nabla^2 f + \\tau_k I)\\) + Armijo from \\(\\eta_0 = 1\\) guarantees descent and keeps local quadratic speed.</li>\n      <li><strong>BFGS / L-BFGS:</strong> secant + Wolfe (\\(s_k^\\top y_k &gt; 0\\)) learn SPD inverse curvature from gradients in \\(O(d^2)\\) / \\(O(md)\\) with <strong>superlinear</strong> speed.</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Readings &amp; Next Lecture</h3>\n    <ul>\n      <li><strong>Primary:</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §3.3–3.4 (8 pp, Newton rate &amp; Hessian modification).</li>\n      <li><strong>Optional:</strong> <a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a> §6.1 (BFGS derivation &amp; Wolfe link).</li>\n      <li><em>Next meeting (Lecture 11):</em> Conjugate Gradient — solving large SPD systems in \\(O(\\text{nnz})\\) per step with \\(\\sqrt{\\kappa}\\) optimality!</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>Self-study check:</strong> For \\(f(w) = \\frac{1}{4}w^4 - w\\) (\\(w^\\star = 1\\)), compute \\(w_1\\) and \\(w_2\\) of pure Newton starting at \\(w_0 = 2\\) and check how quickly \\(|w_k - 1|\\) drops.</p></blockquote><div class=\"solution\" data-reveal=\"1\"><p>\\(f'(w) = w^3 - 1\\), \\(f''(w) = 3w^2 \\implies w_{k+1} = w_k - \\frac{w_k^3 - 1}{3w_k^2} = \\frac{2w_k^3 + 1}{3w_k^2}\\). At \\(w_0 = 2\\): \\(w_1 = \\frac{17}{12} \\approx 1.4167\\) (\\(e_1 = 0.417\\)), \\(w_2 \\approx 1.1105\\) (\\(e_2 = 0.111\\)), \\(w_3 \\approx 1.0106\\) (\\(e_3 = 0.011\\)), \\(w_4 \\approx 1.00011\\) (\\(e_4 = 1.1\\times 10^{-4}\\))!</p></div>",
  "bottom": "",
  "layout": "proof",
  "section": "Summary & Next Steps"
 },
 {
  "id": "l10-app-quad",
  "title": "Appendix A: Proof of Local Quadratic Convergence of Newton",
  "body": "<p>Assume \\(\\nabla f(w^\\star) = 0\\), \\(\\|[\\nabla^2 f(w^\\star)]^{-1}\\|_2 \\le M\\), and \\(\\|\\nabla^2 f(u) - \\nabla^2 f(v)\\|_2 \\le L_H \\|u - v\\|_2\\) on \\(B(w^\\star, r_0)\\). Choose \\(r \\le \\min\\bigl(r_0,\\, \\frac{1}{2 M L_H}\\bigr)\\) so for all \\(w \\in B(w^\\star, r)\\), perturbation of inverses (Banach lemma) gives \\(\\|[\\nabla^2 f(w)]^{-1}\\|_2 \\le 2M\\).</p>\n<ol><li><strong>Exact error identity</strong> (subtracting \\(w^\\star\\) and inserting \\(\\nabla f(w^\\star) = 0\\)): \\[w_{k+1} - w^\\star = (w_k - w^\\star) - [\\nabla^2 f(w_k)]^{-1}\\bigl(\\nabla f(w_k) - \\nabla f(w^\\star)\\bigr).\\]</li><li><strong>Integral Taylor remainder:</strong> \\(\\nabla f(w_k) - \\nabla f(w^\\star) = \\int_0^1 \\nabla^2 f\\bigl(w^\\star + t(w_k - w^\\star)\\bigr)(w_k - w^\\star)\\,dt\\), so factoring \\([\\nabla^2 f(w_k)]^{-1}\\) yields: \\[w_{k+1} - w^\\star = [\\nabla^2 f(w_k)]^{-1}\\!\\int_0^1 \\Bigl[\\nabla^2 f(w_k) - \\nabla^2 f\\bigl(w^\\star + t(w_k - w^\\star)\\bigr)\\Bigr](w_k - w^\\star)\\,dt.\\]</li><li><strong>Norm bound:</strong> By \\(L_H\\)-Lipschitz continuity, \\(\\bigl\\|\\nabla^2 f(w_k) - \\nabla^2 f(w^\\star + t(w_k - w^\\star))\\bigr\\|_2 \\overset{L_H\\text{-Lip}}{\\le} L_H (1 - t)\\|w_k - w^\\star\\|_2\\). Integrating \\(\\int_0^1 (1-t)\\,dt = \\frac{1}{2}\\) gives: \\[\\|w_{k+1} - w^\\star\\|_2 \\;\\overset{\\text{Banach}+\\text{Lip}}{\\le}\\; (2M)\\cdot \\frac{L_H}{2}\\|w_k - w^\\star\\|_2^2 \\;=\\; M L_H \\|w_k - w^\\star\\|_2^2. \\quad \\square\\]</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · Convergence Proof (Nocedal & Wright Thm. 3.5)",
  "compact": true
 },
 {
  "id": "l10-app-bfgs-spd",
  "title": "Appendix B: Proof That BFGS Preserves Positive Definiteness",
  "body": "<p><strong>Proposition:</strong> If \\(H_k \\succ 0\\) is symmetric and \\(s_k^\\top y_k &gt; 0\\) (\\(\\rho_k = (s_k^\\top y_k)^{-1} &gt; 0\\)), then the BFGS inverse update \\[H_{k+1} = V_k^\\top H_k V_k + \\rho_k s_k s_k^\\top, \\qquad V_k := I - \\rho_k y_k s_k^\\top,\\] is <strong>symmetric positive definite</strong> (\\(H_{k+1} \\succ 0\\)) and satisfies the secant equation \\(H_{k+1} y_k = s_k\\).</p>\n<p><strong>Proof:</strong></p>\n<ol><li><strong>Symmetry &amp; secant check:</strong> Clearly \\(H_{k+1}^\\top = H_{k+1}\\). Moreover \\(V_k y_k = y_k - \\rho_k (s_k^\\top y_k) y_k = 0\\), so \\[H_{k+1} y_k = V_k^\\top H_k (0) + \\rho_k s_k (s_k^\\top y_k) = s_k.\\]</li><li><strong>Strict positivity:</strong> Take any \\(v \\in \\mathbb{R}^d \\setminus \\{0\\}\\) and write \\(z := V_k v = v - \\rho_k (s_k^\\top v)\\, y_k\\). Then: \\[v^\\top H_{k+1} v = z^\\top H_k z + \\rho_k (s_k^\\top v)^2 \\ge 0.\\] - If \\(s_k^\\top v \\neq 0\\), then \\(\\rho_k (s_k^\\top v)^2 &gt; 0\\) and \\(z^\\top H_k z \\ge 0 \\implies v^\\top H_{k+1} v &gt; 0\\). - If \\(s_k^\\top v = 0\\), then \\(z = v \\neq 0\\), so \\(z^\\top H_k z = v^\\top H_k v &gt; 0\\) since \\(H_k \\succ 0\\). Hence \\(v^\\top H_{k+1} v &gt; 0\\) for every \\(v \\neq 0\\), proving \\(H_{k+1} \\succ 0\\). \\(\\square\\)</li></ol>",
  "bottom": "",
  "layout": "proof",
  "section": "Appendix · BFGS SPD Proof (Nocedal & Wright §6.1)"
 }
];
