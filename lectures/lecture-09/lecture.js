const course={"title": "Gradient descent and conditioning", "number": "09", "filename": "lecture-09.ipynb"};
const lecture=[
 {
  "id": "l09-path",
  "title": "How fast does gradient descent converge?",
  "body": "<p>Start at \\((4,2)\\) and take steps of size \\(0.15\\) on</p>\n<p>\\[f(x,y)=\\tfrac12(x^2+10y^2).\\]</p>\n<p>Follow the first few updates. One coordinate switches signs repeatedly.</p>\n<blockquote>\n<p>Can the loss fall at every step while the path zigzags?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "hero",
  "section": "Gradient descent · Lecture 9",
  "figure": "contours"
 },
 {
  "id": "l09-targets",
  "title": "What would count as progress?",
  "body": "<p>Minimize a differentiable \\(f\\) on \\(\\mathbb R^d\\). Write \\(w_k\\) for the iterate after \\(k\\) updates.</p>\n",
  "bottom": "<blockquote>\n<p>When could a zero gradient give the wrong impression?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Gradient descent · Lecture 9",
  "left": "<p><strong>Stationarity</strong></p>\n<p>Measure the gradient at a point.</p>\n<p>\\[g_k=\\nabla f(w_k), \\quad \\|g_k\\|\\]</p>\n<p>We can evaluate this quantity even if the minimum value is unknown.</p>\n",
  "right": "<p><strong>Optimality</strong></p>\n<p>If \\(w^\\star\\) minimizes \\(f\\), write \\(f^\\star=f(w^\\star)\\) and track</p>\n<p>\\[\\Delta_k=f(w_k)-f^\\star.\\]</p>\n<p>Bounding this gap requires information about the best attainable value.</p>\n"
 },
 {
  "id": "l09-smooth",
  "title": "How much can the gradient change?",
  "body": "<p>Assume \\(f\\) is <strong>\\(L\\)-smooth</strong> with \\(L&gt;0\\). In Euclidean norm, for all \\(u,v\\),</p>\n<p>\\[\\|\\nabla f(u)-\\nabla f(v)\\|\\le L\\|u-v\\|.\\]</p>\n<blockquote>\n<p>What is the smallest valid \\(L\\) for our opening quadratic?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The gradient scales the second coordinate by ten. A purely vertical displacement attains the bound.</p>\n<p>\\[\\nabla f(x,y)=(x,10y), \\qquad L=10.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Smoothness and descent"
 },
 {
  "id": "l09-integrate",
  "title": "Recover the quadratic upper bound",
  "body": "<p>Integrate along the segment from \\(w\\) to \\(w+s\\). Write \\(g=\\nabla f(w)\\).</p>\n<p>\\[f(w+s)-f(w)-g^\\top s=\\int_0^1 [\\nabla f(w+ts)-g]^\\top s\\,dt.\\]</p>\n<blockquote>\n<p>Where does the factor of one half come from?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Cauchy–Schwarz and smoothness bound the integrand above by \\(Lt\\|s\\|^2\\). Integration gives</p>\n<p>\\[f(w+s)\\le f(w)+g^\\top s+\\tfrac L2\\|s\\|^2.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Smoothness and descent"
 },
 {
  "id": "l09-logistic",
  "title": "A quadratic model for logistic loss",
  "body": "<p>For \\(f(t)=\\log(1+e^{-t})\\), the curvature is \\(e^t/(1+e^t)^2\\le 1/4\\).</p>\n<p>With curvature bound \\(1/4\\), the upper model at zero is</p>\n<p>\\[q(t)=\\log 2-\\tfrac12t+\\tfrac18t^2.\\]</p>\n<blockquote>\n<p>Where is \\(q\\) smallest? Is \\(f\\) minimized there?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Smoothness and descent",
  "figure": "upper"
 },
 {
  "id": "l09-decrease",
  "title": "How large a step guarantees descent?",
  "body": "<p>Set \\(w_{k+1}=w_k-\\eta g_k\\) with \\(\\eta&gt;0\\). Write \\(f_k=f(w_k)\\). The upper bound gives</p>\n<p>\\[f_{k+1}\\le f_k-\\eta(1-L\\eta/2)\\|g_k\\|^2.\\]</p>\n<blockquote>\n<p>Which positive step maximizes the guaranteed decrease for \\(g_k\\ne 0\\)?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The coefficient is positive for \\(0&lt;\\eta&lt;2/L\\) and peaks at \\(\\eta=1/L\\). Thus at that step,</p>\n<p>\\[f_k-f_{k+1}\\ge \\frac{\\|g_k\\|^2}{2L}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Smoothness and descent"
 },
 {
  "id": "l09-threshold",
  "title": "What happens at the step limit?",
  "body": "<p>On our quadratic, \\(2/L=0.20\\). At this step the bound guarantees only \\(f_{k+1}\\le f_k\\).</p>\n<p>Inspect the loss at steps near the threshold.</p>\n<blockquote>\n<p>Can a decreasing sequence of losses level off above the minimum?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Smoothness and descent",
  "figure": "steps"
 },
 {
  "id": "l09-telescope",
  "title": "Sum the decreases over the run",
  "body": "<p>Assume \\(f(w)\\ge b\\) everywhere for some finite \\(b\\). Fix \\(\\eta=1/L\\) and take \\(K\\ge1\\) updates.</p>\n<p>\\[\\frac{1}{2L}\\sum_{k=0}^{K-1}\\|g_k\\|^2\\le\\sum_{k=0}^{K-1}(f_k-f_{k+1}).\\]</p>\n<blockquote>\n<p>Which two objective values survive the sum?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>All intermediate terms cancel. The right side is \\(f_0-f_K\\le f_0-b\\). Define \\(D=f_0-b\\).</p>\n<p>\\[\\sum_{k=0}^{K-1}\\|g_k\\|^2\\le 2LD.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Stationarity without convexity"
 },
 {
  "id": "l09-best",
  "title": "Which iterate has a small gradient?",
  "body": "<p>The smallest squared norm cannot exceed the average. For the first \\(K\\) gradients,</p>\n<p>\\[\\min_{0\\le k&lt;K}\\|g_k\\|^2\\le\\frac1K\\sum_{k=0}^{K-1}\\|g_k\\|^2\\le\\frac{2LD}{K}.\\]</p>\n<blockquote>\n<p>How many evaluations suffice to find a norm at most \\(\\varepsilon&gt;0\\)?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Choose a positive integer \\(K\\) satisfying the bound below. Record the smallest norm observed.</p>\n<p>\\[K\\ge \\frac{2LD}{\\varepsilon^2}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Stationarity without convexity"
 },
 {
  "id": "l09-limits",
  "title": "What does a vanishing gradient tell us?",
  "body": "<p>The partial sums of \\(\\|g_k\\|^2\\) are uniformly bounded, so \\(\\|g_k\\|\\to0\\). Consider two smooth examples.</p>\n",
  "bottom": "<blockquote>\n<p>Which example is convex? What additional assumption does it need?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Stationarity without convexity",
  "left": "<p><strong>A stationary maximum</strong></p>\n<p>Start at \\(t_0=0\\) on</p>\n<p>\\[f(t)=\\cos t.\\]</p>\n<p>Every update stays at zero. The loss remains two units above its minimum.</p>\n",
  "right": "<p><strong>An unattained infimum</strong></p>\n<p>For logistic loss, any fixed positive step gives</p>\n<p>\\[t_{k+1}=t_k+\\frac{\\eta}{1+e^{t_k}}.\\]</p>\n<p>A finite limit would imply a positive limiting increment. Hence \\(t_k\\to+\\infty\\).</p>\n"
 },
 {
  "id": "l09-convexity",
  "title": "Turn the gradient into a bound on loss",
  "body": "<p>Now assume convexity and a minimizer \\(w^\\star\\). Keep \\(L\\)-smoothness and \\(\\eta=1/L\\). The tangent at \\(w_k\\) lies below \\(f\\).</p>\n<p>\\[f^\\star\\ge f_k+g_k^\\top(w^\\star-w_k).\\]</p>\n<blockquote>\n<p>Which inner product controls the objective gap?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Move the tangent term to the other side. Write \\(d_k=w_k-w^\\star\\).</p>\n<p>\\[\\Delta_k\\le g_k^\\top d_k.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex objectives"
 },
 {
  "id": "l09-distance",
  "title": "Track distance to one minimizer",
  "body": "<p>Let \\(R_k=\\|w_k-w^\\star\\|\\). Since \\(d_{k+1}=d_k-g_k/L\\), expanding the square gives</p>\n<p>\\[R_{k+1}^2=R_k^2-\\tfrac{2}{L}g_k^\\top d_k+\\tfrac{1}{L^2}\\|g_k\\|^2.\\]</p>\n<blockquote>\n<p>Substitute the convexity bound. Which way does the inequality go?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The inner product has a negative coefficient. Rearrange to isolate the gap.</p>\n<p>\\[\\Delta_k\\le\\tfrac L2(R_k^2-R_{k+1}^2)+\\tfrac{1}{2L}\\|g_k\\|^2.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex objectives"
 },
 {
  "id": "l09-cancellation",
  "title": "Pay for the gradient term with descent",
  "body": "<p>From the one-step decrease, \\(\\|g_k\\|^2/(2L)\\le f_k-f_{k+1}\\). Substitution gives</p>\n<p>\\[\\Delta_k\\le\\tfrac L2(R_k^2-R_{k+1}^2)+\\Delta_k-\\Delta_{k+1}.\\]</p>\n<blockquote>\n<p>Which gap remains after cancellation?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The next gap is bounded by the decrease in squared distance.</p>\n<p>\\[\\Delta_{k+1}\\le\\tfrac L2(R_k^2-R_{k+1}^2).\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex objectives"
 },
 {
  "id": "l09-convex-rate",
  "title": "Why the final iterate earns the bound",
  "body": "<p>Sum over \\(k=0,\\ldots,K-1\\) and use \\(R_K^2\\ge0\\).</p>\n<p>\\[\\sum_{j=1}^K\\Delta_j\\le\\tfrac L2(R_0^2-R_K^2)\\le\\tfrac L2R_0^2.\\]</p>\n<blockquote>\n<p>Why can we replace each gap on the left by \\(\\Delta_K\\)?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Descent makes the gaps nonincreasing, so the sum is at least \\(K\\Delta_K\\).</p>\n<p>\\[f_K-f^\\star\\le\\frac{LR_0^2}{2K}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Convex objectives"
 },
 {
  "id": "l09-strong",
  "title": "What does positive curvature add?",
  "body": "<p>Assume \\(\\mu\\)-strong convexity, \\(0&lt;\\mu\\le L\\). At \\(w_k\\) we have a lower model valid for every displacement \\(s\\).</p>\n<p>\\[f(w_k+s)\\ge f_k+g_k^\\top s+\\tfrac\\mu2\\|s\\|^2.\\]</p>\n<blockquote>\n<p>Minimize both sides over \\(s\\). Where does the model attain its minimum?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The model is smallest at \\(s=-g_k/\\mu\\). Its minimum bounds \\(f^\\star\\) from below.</p>\n<p>\\[f^\\star\\ge f_k-\\frac{\\|g_k\\|^2}{2\\mu}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Strong convexity and rates"
 },
 {
  "id": "l09-contract",
  "title": "A fixed fraction of the remaining gap",
  "body": "<p>Strong convexity gives \\(\\|g_k\\|^2\\ge2\\mu\\Delta_k\\). With \\(\\eta=1/L\\), descent yields</p>\n<p>\\[\\Delta_{k+1}\\le\\Delta_k-\\frac{\\|g_k\\|^2}{2L}\\le(1-\\mu/L)\\Delta_k.\\]</p>\n<blockquote>\n<p>How does the condition number \\(\\kappa=L/\\mu\\) enter after \\(K\\) steps?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Repeated substitution gives linear convergence of the objective gap. A large \\(\\kappa\\) weakens the guarantee.</p>\n<p>\\[\\Delta_K\\le(1-1/\\kappa)^K\\Delta_0.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Strong convexity and rates"
 },
 {
  "id": "l09-rates",
  "title": "Read each rate in its own units",
  "body": "<p>Divide the <strong>best gradient norm</strong> by \\(\\sqrt{2LD}\\).</p>\n<p>Divide the <strong>final gap</strong> by \\(LR_0^2/2\\) for convexity or \\(\\Delta_0\\) for strong convexity with \\(\\kappa=10\\). Assume positive divisors.</p>\n<blockquote>\n<p>Do crossing bounds identify a faster run?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Strong convexity and rates",
  "figure": "rate"
 },
 {
  "id": "l09-budget",
  "title": "How much work buys another digit?",
  "body": "<p>Let \\(\\varepsilon&gt;0\\) be an absolute target for the objective gap. Keep \\(\\eta=1/L\\).</p>\n",
  "bottom": "<blockquote>\n<p>If a solver finishes earlier, which part of the argument allowed slack?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Strong convexity and rates",
  "left": "<p><strong>Convex</strong></p>\n<p>A sufficient iteration count satisfies</p>\n<p>\\[K\\ge\\frac{LR_0^2}{2\\varepsilon}.\\]</p>\n<p>Reducing the tolerance tenfold multiplies this bound by ten.</p>\n",
  "right": "<p><strong>Strongly convex</strong></p>\n<p>Using \\(1-u\\le e^{-u}\\), for \\(0&lt;\\varepsilon&lt;\\Delta_0\\) it suffices that</p>\n<p>\\[K\\ge\\kappa\\log(\\Delta_0/\\varepsilon).\\]</p>\n<p>Another digit adds \\(\\kappa\\log 10\\) to this bound.</p>\n"
 },
 {
  "id": "l09-eigen",
  "title": "Each eigenvector has its own multiplier",
  "body": "<p>Consider \\(f(w)=\\tfrac12w^\\top Hw\\) with \\(H\\) symmetric positive definite. Let \\(Hq_i=\\lambda_iq_i\\) for an orthonormal eigenbasis. Write \\(a_{i,k}=q_i^\\top w_k\\).</p>\n<p>\\[w_{k+1}=(I-\\eta H)w_k.\\]</p>\n<blockquote>\n<p>Multiply by \\(q_i^\\top\\). When does this coordinate change sign?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>A nonzero coordinate flips sign when \\(\\eta\\lambda_i&gt;1\\). Its magnitude contracts when \\(0&lt;\\eta\\lambda_i&lt;2\\).</p>\n<p>\\[a_{i,k+1}=(1-\\eta\\lambda_i)a_{i,k}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Conditioning on quadratics"
 },
 {
  "id": "l09-modes",
  "title": "Which direction controls the long run?",
  "body": "<p>Return to \\(f(x,y)=(x^2+10y^2)/2\\) with \\((x_0,y_0)=(4,2)\\) and \\(\\eta=0.15\\).</p>\n",
  "bottom": "<blockquote>\n<p>As \\(k\\) grows, what should \\(f_{k+1}/f_k\\) approach?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Conditioning on quadratics",
  "left": "<p><strong>Shallow direction</strong></p>\n<p>Curvature \\(1\\) gives a positive multiplier.</p>\n<p>\\[x_k=4(0.85)^k.\\]</p>\n<p>The error shrinks by only 15% each step.</p>\n",
  "right": "<p><strong>Steep direction</strong></p>\n<p>Curvature \\(10\\) gives a negative multiplier.</p>\n<p>\\[y_k=2(-0.50)^k.\\]</p>\n<p>This coordinate crosses zero on every step, halving in magnitude.</p>\n"
 },
 {
  "id": "l09-inspect",
  "title": "Match the zigzag to the loss curve",
  "body": "<p>Follow both coordinates from update zero through update six.</p>\n",
  "bottom": "<blockquote>\n<p>Which coordinate contributes more to the loss after six updates?</p>\n</blockquote>\n",
  "layout": "replay",
  "section": "Conditioning on quadratics",
  "figure": "gd"
 },
 {
  "id": "l09-minimax",
  "title": "Balance the two extreme curvatures",
  "body": "<p>Let \\(\\mu\\) and \\(L\\) be the smallest and largest eigenvalues. The worst distance multiplier over unit vectors is</p>\n<p>\\[\\rho(\\eta)=\\max\\{|1-\\eta\\mu|,\\ |1-\\eta L|\\}.\\]</p>\n<blockquote>\n<p>For \\(\\eta&gt;0\\), where do the lines \\(1-\\eta\\mu\\) and \\(\\eta L-1\\) meet?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Their maximum equals \\(\\rho\\). One decreases and one increases, so their intersection minimizes it.</p>\n<p>\\[\\eta^\\star=\\frac{2}{L+\\mu}, \\qquad \\rho(\\eta^\\star)=\\frac{\\kappa-1}{\\kappa+1}.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Conditioning on quadratics"
 },
 {
  "id": "l09-run",
  "title": "Change one number and rerun",
  "body": "<p>Try <strong>eta = 2/11</strong>. Predict the path at <strong>eta = 0.20</strong>, then run it.</p>\n",
  "bottom": "",
  "layout": "lab",
  "section": "Python experiment",
  "cellId": "l09-quadratic-code",
  "code": "eta = 0.15\nkappa = 10\nx, y = 4.0, 2.0\ntrace = [(x, y)]\nfor k in range(40):\n    x -= eta * x\n    y -= eta * kappa * y\n    trace.append((x, y))\nloss = (x*x + kappa*y*y) / 2\nprint(f\"Final loss = {loss:.5g}\")",
  "sample": [
   [
    4.0,
    2.0
   ],
   [
    3.4,
    -1.0
   ],
   [
    2.8899999999999997,
    0.5
   ],
   [
    2.4564999999999997,
    -0.25
   ],
   [
    2.0880249999999996,
    0.125
   ],
   [
    1.7748212499999996,
    -0.0625
   ],
   [
    1.5085980624999997,
    0.03125
   ],
   [
    1.2823083531249997,
    -0.015625
   ],
   [
    1.0899621001562498,
    0.0078125
   ],
   [
    0.9264677851328124,
    -0.00390625
   ],
   [
    0.7874976173628905,
    0.001953125
   ],
   [
    0.6693729747584569,
    -0.0009765625
   ],
   [
    0.5689670285446884,
    0.00048828125
   ],
   [
    0.48362197426298514,
    -0.000244140625
   ],
   [
    0.4110786781235374,
    0.0001220703125
   ],
   [
    0.3494168764050068,
    -6.103515625e-05
   ],
   [
    0.29700434494425576,
    3.0517578125e-05
   ],
   [
    0.2524536932026174,
    -1.52587890625e-05
   ],
   [
    0.2145856392222248,
    7.62939453125e-06
   ],
   [
    0.18239779333889106,
    -3.814697265625e-06
   ],
   [
    0.1550381243380574,
    1.9073486328125e-06
   ],
   [
    0.13178240568734878,
    -9.5367431640625e-07
   ],
   [
    0.11201504483424646,
    4.76837158203125e-07
   ],
   [
    0.09521278810910949,
    -2.384185791015625e-07
   ],
   [
    0.08093086989274306,
    1.1920928955078125e-07
   ],
   [
    0.0687912394088316,
    -5.960464477539063e-08
   ],
   [
    0.05847255349750686,
    2.9802322387695312e-08
   ],
   [
    0.04970167047288083,
    -1.4901161193847656e-08
   ],
   [
    0.042246419901948704,
    7.450580596923828e-09
   ],
   [
    0.035909456916656396,
    -3.725290298461914e-09
   ],
   [
    0.030523038379157937,
    1.862645149230957e-09
   ],
   [
    0.025944582622284246,
    -9.313225746154785e-10
   ],
   [
    0.022052895228941608,
    4.656612873077393e-10
   ],
   [
    0.018744960944600368,
    -2.3283064365386963e-10
   ],
   [
    0.015933216802910315,
    1.1641532182693481e-10
   ],
   [
    0.013543234282473768,
    -5.820766091346741e-11
   ],
   [
    0.011511749140102702,
    2.9103830456733704e-11
   ],
   [
    0.009784986769087296,
    -1.4551915228366852e-11
   ],
   [
    0.008317238753724202,
    7.275957614183426e-12
   ],
   [
    0.007069652940665572,
    -3.637978807091713e-12
   ],
   [
    0.006009204999565736,
    1.8189894035458565e-12
   ]
  ],
  "stdout": "Final loss = 1.8055e-05\n"
 },
 {
  "id": "l09-compare",
  "title": "Can the loss settle while the point moves?",
  "body": "<p>Run the preceding cell with <strong>eta = 0.20</strong>. Compare updates 39 and 40.</p>\n",
  "bottom": "<blockquote>\n<p>At \\(\\eta=0.20\\), what happens to \\(x_k\\), \\(y_k\\) and \\(f_k\\) as \\(k\\) grows?</p>\n</blockquote>\n",
  "layout": "replay",
  "section": "Python experiment",
  "figure": "gd"
 },
 {
  "id": "l09-rescale",
  "title": "A coordinate change rounds the contours",
  "body": "<p>Set \\(z=(x,\\sqrt{10}\\,y)\\). In these coordinates the same loss becomes</p>\n<p>\\[\\tilde f(z)=\\tfrac12\\|z\\|^2.\\]</p>\n<p>Both eigenvalues are one. The starting point becomes \\((4,2\\sqrt{10})\\).</p>\n<blockquote>\n<p>Which step now reaches the solution in one update?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Scaling and model training",
  "figure": "scale"
 },
 {
  "id": "l09-precondition",
  "title": "Translate the update back to the original units",
  "body": "<p>Write \\(z=Sw\\) with \\(S=\\operatorname{diag}(1,\\sqrt{10})\\). For \\(\\tilde f(z)=f(S^{-1}z)\\) the chain rule gives</p>\n<p>\\[\\nabla\\tilde f(z)=S^{-\\top}\\nabla f(w).\\]</p>\n<blockquote>\n<p>Take a gradient step in \\(z\\) and multiply it by \\(S^{-1}\\). What changes?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Mapping back applies a different scale to each gradient component. Here \\(S^{-1}S^{-\\top}=H^{-1}\\).</p>\n<p>\\[w_{k+1}=w_k-\\eta\\,\\operatorname{diag}(1,1/10)\\,g_k.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Scaling and model training"
 },
 {
  "id": "l09-features",
  "title": "Why scale the features before training?",
  "body": "<p>Fit a least-squares model with two nonzero columns in \\(A\\). Let \\(S\\) contain their norms on its diagonal.</p>\n",
  "bottom": "<blockquote>\n<p>To preserve the penalty \\(\\lambda\\|w\\|^2/2\\), what penalty should we use in \\(z\\)?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Scaling and model training",
  "left": "<p><strong>Predictions</strong></p>\n<p>Replace \\(A\\) by \\(AS^{-1}\\) and use coefficients \\(z=Sw\\).</p>\n<p>\\[(AS^{-1})z=Aw.\\]</p>\n<p>The set of possible predictions stays fixed. Coordinate sizes change.</p>\n",
  "right": "<p><strong>Curvature</strong></p>\n<p>For half the squared residual norm, the scaled Hessian is</p>\n<p>\\[S^{-1}A^\\top A S^{-1}.\\]</p>\n<p>It has unit diagonal. Nearly parallel columns can still give a tiny eigenvalue.</p>\n"
 },
 {
  "id": "l09-exit",
  "title": "Choose a guarantee and diagnose a run",
  "body": "<p>Work independently. Write one inequality for the first problem and one recurrence for the second.</p>\n",
  "bottom": "<blockquote>\n<p>How could a method use curvature to choose a direction automatically?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Exit problems",
  "left": "<p><strong>A training claim</strong></p>\n<p>A loss is \\(L\\)-smooth and bounded below. GD uses \\(\\eta=1/L\\).</p>\n<p>A colleague claims that doubling the run length halves the final loss gap. Which quantity can you bound?</p>\n",
  "right": "<p><strong>A change of units</strong></p>\n<p>Take \\(f(x,y)=(x^2+25y^2)/2\\). Start at \\((4,2)\\) with \\(\\eta=0.10\\).</p>\n<p>Predict what fails. Propose a different step size or a change of coordinates.</p>\n"
 }
];
