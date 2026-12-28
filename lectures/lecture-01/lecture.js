const course={"title": "Nonlinear models and minimizers", "number": "01", "filename": "lecture-01.ipynb"};
const lecture=[
 {
  "id": "optimal-route",
  "title": "Which route should carry the traffic?",
  "body": "<p>Ship four units from one origin to one destination. We can divide the shipment between two routes.</p>\n<p>\\[x_1+x_2=4,\\qquad x_1,x_2\\geq 0.\\]</p>\n<p>Route 1 costs 1 per unit. Route 2 costs 3. Start with zero congestion.</p>\n<blockquote>\n<p>When would you pay for the expensive route?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "hero",
  "section": "Nonlinear models and solutions",
  "figure": "routes"
 },
 {
  "id": "diagnostic",
  "title": "Which moves keep the shipment feasible?",
  "body": "<p>Start at \\((x_1,x_2)=(4,0)\\). Work alone for a minute, then compare with a neighbor.</p>\n",
  "bottom": "<blockquote>\n<p>Which feasible move, if any, reduces the original cost?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Ungraded diagnostic",
  "left": "<p><strong>Test a direction</strong></p>\n<p>Consider the proposed change</p>\n<p>\\[(4,0)+t(-1,1).\\]</p>\n<p>For which values of \\(t\\) are both flows nonnegative?</p>\n",
  "right": "<p><strong>Test a claim</strong></p>\n<p>A dispatcher proposes \\((3,0)\\) because its cost is only 3.</p>\n<p>Which condition fails? Repair the plan by changing just one flow.</p>\n"
 },
 {
  "id": "linear",
  "title": "A lower bound settles the linear case",
  "body": "<p>The move \\((4-t,t)\\) describes every feasible split exactly once when \\(0\\leq t\\leq4\\).</p>\n<p>\\[(4-t)+3t=4+2t.\\]</p>\n<blockquote>\n<p>Which feasible split attains the lower bound of 4?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Every positive transfer adds cost. Only \\(t=0\\) attains the bound.</p>\n<p>\\[(x_1^\\star,x_2^\\star)=(4,0).\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Linear programming review"
 },
 {
  "id": "congestion",
  "title": "What does congestion cost?",
  "body": "<p>Add a delay cost of \\(\\gamma x_i^2/2\\) on each route \\(i\\), with \\(\\gamma\\geq 0\\).</p>\n<p>\\[C_\\gamma=x_1+3x_2+\\tfrac{\\gamma}{2}(x_1^2+x_2^2).\\]</p>\n<p>Doubling a flow quadruples its delay cost.</p>\n<blockquote>\n<p>Set \\(\\gamma=1\\). Move one unit to route 2. What changes?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "A nonlinear objective",
  "figure": "routes"
 },
 {
  "id": "cost-ledger",
  "title": "A higher freight bill can save money",
  "body": "<p>Keep \\(\\gamma=1\\). Compare the freight charges and the cost of delay separately.</p>\n",
  "bottom": "<blockquote>\n<p>Have we proved that the second split is optimal? What remains to check?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "A nonlinear objective",
  "left": "<p><strong>All on route 1</strong></p>\n<p>The split \\((4,0)\\) costs 4 in freight.</p>\n<p>\\[\\text{Delay}=\\tfrac12(4^2+0^2)=8.\\]</p>\n<p>Total cost is <strong>12</strong>.</p>\n",
  "right": "<p><strong>Divert one unit</strong></p>\n<p>The split \\((3,1)\\) costs 6 in freight.</p>\n<p>\\[\\text{Delay}=\\tfrac12(3^2+1^2)=5.\\]</p>\n<p>Total cost is <strong>11</strong>.</p>\n"
 },
 {
  "id": "reduce",
  "title": "Search over one flow",
  "body": "<p>Let \\(s=x_1\\) be the flow on route 1. The balance equation fixes \\(x_2=4-s\\). Define the cost of the resulting split.</p>\n<p>\\[c_\\gamma(s)=s+3(4-s)+\\tfrac{\\gamma}{2}\\big[s^2+(4-s)^2\\big].\\]</p>\n<blockquote>\n<p>What interval must we search? Expand the expression for \\(\\gamma=1\\).</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Nonnegativity of both flows gives the endpoints.</p>\n<p>\\[0\\le s\\le 4,\\qquad c_1(s)=s^2-6s+20.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Eliminating an equality"
 },
 {
  "id": "sample",
  "title": "Find the cheapest sampled split",
  "body": "<p>Run the grid search. Change <strong>gamma</strong> from 1.0 to 0.8. Could a split between two samples cost less?</p>\n",
  "bottom": "",
  "layout": "lab",
  "section": "Python experiment",
  "cellId": "sample-splits",
  "code": "gamma = 1.0\nn = 40\ntrace = []\nfor i in range(n + 1):\n    x = 4 * i / n\n    y = 4 - x\n    delay = gamma * (x*x + y*y) / 2\n    cost = x + 3*y + delay\n    trace.append((x, cost))\ns, c = min(trace, key=lambda p: p[1])\nprint(f\"Flow {s:.3f}, cost {c:.4f}\")",
  "sample": [
   [
    0.0,
    20.0
   ],
   [
    0.1,
    19.409999999999997
   ],
   [
    0.2,
    18.839999999999996
   ],
   [
    0.3,
    18.290000000000003
   ],
   [
    0.4,
    17.76
   ],
   [
    0.5,
    17.25
   ],
   [
    0.6,
    16.759999999999998
   ],
   [
    0.7,
    16.29
   ],
   [
    0.8,
    15.840000000000003
   ],
   [
    0.9,
    15.410000000000002
   ],
   [
    1.0,
    15.0
   ],
   [
    1.1,
    14.61
   ],
   [
    1.2,
    14.239999999999998
   ],
   [
    1.3,
    13.890000000000002
   ],
   [
    1.4,
    13.560000000000002
   ],
   [
    1.5,
    13.25
   ],
   [
    1.6,
    12.959999999999999
   ],
   [
    1.7,
    12.69
   ],
   [
    1.8,
    12.440000000000001
   ],
   [
    1.9,
    12.21
   ],
   [
    2.0,
    12.0
   ],
   [
    2.1,
    11.809999999999999
   ],
   [
    2.2,
    11.64
   ],
   [
    2.3,
    11.49
   ],
   [
    2.4,
    11.360000000000001
   ],
   [
    2.5,
    11.25
   ],
   [
    2.6,
    11.16
   ],
   [
    2.7,
    11.09
   ],
   [
    2.8,
    11.04
   ],
   [
    2.9,
    11.010000000000002
   ],
   [
    3.0,
    11.0
   ],
   [
    3.1,
    11.010000000000002
   ],
   [
    3.2,
    11.040000000000001
   ],
   [
    3.3,
    11.09
   ],
   [
    3.4,
    11.16
   ],
   [
    3.5,
    11.25
   ],
   [
    3.6,
    11.36
   ],
   [
    3.7,
    11.49
   ],
   [
    3.8,
    11.64
   ],
   [
    3.9,
    11.809999999999999
   ],
   [
    4.0,
    12.0
   ]
  ],
  "stdout": "Flow 3.000, cost 11.0000\n"
 },
 {
  "id": "grid-certificate",
  "title": "Can a grid search certify the answer?",
  "body": "<p>Completing the square compares the best sampled split with every feasible split at once.</p>\n<p>\\[c_1(s)=11+(s-3)^2.\\]</p>\n<blockquote>\n<p>The grid includes 3. What happens when the center falls between samples?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>At \\(\\gamma=0.8\\), the grid points \\(3.2\\) and \\(3.3\\) tie at \\(9.952\\). Both miss the minimum.</p>\n<p>\\[c_{0.8}(s)=9.95+0.8(s-3.25)^2.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Global optimality"
 },
 {
  "id": "threshold",
  "title": "When does route 2 enter the plan?",
  "body": "<p>Return to \\((4,0)\\). Set \\(\\gamma=0.5\\), then try \\(0.6\\). In each case, compare \\(x_1=4\\) with \\(x_1=3.8\\).</p>\n<blockquote>\n<p>Can diverting just 0.2 units save money even when diverting a whole unit cannot?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "A change in the optimal route",
  "figure": "routes"
 },
 {
  "id": "transfer-test",
  "title": "Prove the switching threshold",
  "body": "<p>Divert \\(0&lt;t\\leq 4\\) units from route 1 to route 2. Subtract the cost before the move.</p>\n<p>\\[c_\\gamma(4-t)-c_\\gamma(4)=t\\big[(2-4\\gamma)+\\gamma t\\big].\\]</p>\n<blockquote>\n<p>When can a sufficiently small positive transfer lower the cost?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>At or below \\(1/2\\), both terms in brackets are nonnegative. Above it, choose</p>\n<p>\\[0&lt;t&lt;4-2/\\gamma.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "A change in the optimal route"
 },
 {
  "id": "model",
  "title": "What makes a program nonlinear?",
  "body": "<p>Choose a vector \\(x\\in\\mathbb{R}^n\\) to minimize an objective \\(f(x)\\) over a feasible set \\(S\\).</p>\n",
  "bottom": "<blockquote>\n<p>Write one inequality for the unit disk. Which points satisfy it with equality?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Nonlinear programming",
  "left": "<p><strong>Objective</strong></p>\n<p>\\[\\min_{x\\in S} f(x)\\]</p>\n<p>Our congestion cost is quadratic when \\(\\gamma&gt;0\\). The feasible splits still lie on a line segment.</p>\n",
  "right": "<p><strong>Constraints</strong></p>\n<p>\\[S=\\{x:g(x)\\le0,\\ h(x)=0\\}\\]</p>\n<p>Even a linear objective gives a nonlinear program if a constraint is nonlinear. A disk is one example.</p>\n"
 },
 {
  "id": "value-point",
  "title": "A point and its cost answer different questions",
  "body": "<p>An <strong>optimal value</strong> measures performance. The <strong>argmin</strong> collects every feasible decision attaining that value.</p>\n<p>\\[\\operatorname*{argmin}_{x\\in S} f(x)=\\{x\\in S:f(x)\\le f(y)\\ \\text{for all }y\\in S\\}.\\]</p>\n<blockquote>\n<p>In the congestion model with \\(\\gamma=1\\), which number belongs on the invoice?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Send the split to the dispatcher and the total to accounting.</p>\n<p>\\[\\operatorname*{argmin}_{x\\in S} C_1(x)=\\{(3,1)\\},\\qquad \\min_{x\\in S} C_1(x)=11.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Language of solutions"
 },
 {
  "id": "local-global",
  "title": "Which competitors matter?",
  "body": "<p>Fix a feasible point \\(x^\\star\\). Both definitions compare it with other feasible points.</p>\n",
  "bottom": "<blockquote>\n<p>A strict local minimum requires \\(&lt;\\) for distinct nearby points. Is every global minimum strict?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Language of solutions",
  "left": "<p><strong>Global minimizer</strong></p>\n<p>\\[f(x^\\star)\\le f(x)\\]</p>\n<p>The inequality holds for every \\(x\\in S\\). One cheaper feasible point disproves the claim.</p>\n",
  "right": "<p><strong>Local minimizer</strong></p>\n<p>\\[f(x^\\star)\\le f(x)\\]</p>\n<p>For some radius \\(r&gt;0\\), it holds for all \\(x\\in S\\) with \\(\\|x-x^\\star\\|&lt;r\\).</p>\n"
 },
 {
  "id": "two-valleys",
  "title": "Can both valleys contain a minimum?",
  "body": "<p>Consider an unconstrained decision \\(x\\in\\mathbb R\\).</p>\n<p>\\[f(x)=(x^2-1)^2+0.2x.\\]</p>\n<p>Inspect the valley near \\(x=1\\). Compare nearby points, then look across the origin.</p>\n<blockquote>\n<p>What claim would a single lower point disprove?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Local and global minima",
  "figure": "local"
 },
 {
  "id": "reflection",
  "title": "Rule out half the line in one step",
  "body": "<p>The squared term takes the same value at \\(x\\) and \\(-x\\). The linear term changes sign.</p>\n<p>\\[f(x)-f(-x)=0.4x.\\]</p>\n<blockquote>\n<p>Can any positive point be globally optimal? Does this rule out a local minimum there?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Reflection improves every positive point. Continuity gives a minimum on \\([0,2]\\). It lies inside because</p>\n<p>\\[f(1)=0.2&lt;\\min\\{f(0),f(2)\\}=1.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Local and global minima"
 },
 {
  "id": "infimum",
  "title": "A lower bound that no decision attains",
  "body": "<p>The <strong>infimum</strong> is the greatest lower bound of the feasible objective values. Consider</p>\n<p>\\[\\inf_{t\\in\\mathbb R} e^{-t}.\\]</p>\n<blockquote>\n<p>Zero is a lower bound. How can we exclude every positive lower bound?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>For any \\(\\varepsilon&gt;0\\), a finite choice beats it. The infimum is zero and the argmin is empty.</p>\n<p>\\[t&gt;\\log(1/\\varepsilon)\\quad\\Longrightarrow\\quad 0&lt; e^{-t}&lt;\\varepsilon.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Existence"
 },
 {
  "id": "missing-endpoint",
  "title": "Does the endpoint belong to the model?",
  "body": "<p>Minimize \\(x^2\\) on each interval. Follow the feasible points \\(x_k=3+1/k\\) for integers \\(k\\geq 2\\).</p>\n<p>\\[[3,4]\\qquad\\text{and}\\qquad (3,4)\\]</p>\n<blockquote>\n<p>Where does the sequence converge? In which problem can you choose its limit?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Existence",
  "figure": "interval"
 },
 {
  "id": "classifier",
  "title": "How can one weight classify two observations?",
  "body": "<p>Predict label \\(y\\in\\{-1,1\\}\\) from the sign of \\(wx\\). A zero score is a tie.</p>\n",
  "bottom": "<blockquote>\n<p>Call the signed score the functional margin. Which weights give both observations a positive margin?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "A training problem",
  "left": "<p><strong>Positive example</strong></p>\n<p>For \\((x,y)=(1,1)\\) the score is \\(w\\). The signed score is</p>\n<p>\\[y(wx)=1\\cdot w=w.\\]</p>\n",
  "right": "<p><strong>Negative example</strong></p>\n<p>For \\((x,y)=(-1,-1)\\) the score is \\(-w\\). The signed score is</p>\n<p>\\[y(wx)=(-1)(-w)=w.\\]</p>\n"
 },
 {
  "id": "logistic-model",
  "title": "Turn the margin into a training objective",
  "body": "<p>Logistic loss assigns a cost to each signed margin \\(m\\). A larger positive margin earns a smaller cost.</p>\n<p>\\[\\ell(m)=\\log(1+e^{-m}).\\]</p>\n<blockquote>\n<p>Average the two losses. How many different terms remain?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Both observations have margin \\(w\\), so training reduces to a scalar problem.</p>\n<p>\\[L(w)=\\tfrac12[\\ell(w)+\\ell(w)]=\\log(1+e^{-w}).\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "A training problem"
 },
 {
  "id": "accuracy",
  "title": "Same labels, different losses",
  "body": "<p>Compare \\(w=1\\) and \\(w=2\\). Both weights classify both examples correctly.</p>\n<p>\\[L(1)\\approx0.313,\\qquad L(2)\\approx0.127.\\]</p>\n<p>Accuracy counts correct predictions. The loss also responds to their margins.</p>\n<blockquote>\n<p>Which measure would detect a change from \\(w=2\\) to \\(w=5\\)?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Accuracy and loss",
  "figure": "logistic"
 },
 {
  "id": "flat-loss",
  "title": "Can we trust a flat-looking curve?",
  "body": "<p>At \\(w=5\\) the loss is roughly \\(0.0067\\). A display with one decimal place reports \\(0.0\\).</p>\n<p>\\[L(w)=\\log(1+e^{-w}).\\]</p>\n<blockquote>\n<p>Is zero the loss at any finite weight? How would you test a proposed positive lower bound?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Accuracy and loss",
  "figure": "logistic"
 },
 {
  "id": "one-step",
  "title": "What happens if training continues?",
  "body": "<p>The derivative is \\(L&#x27;(w)=-1/(1+e^w)\\). Gradient descent with unit step size subtracts that derivative.</p>\n<p>\\[w_{k+1}=w_k-L&#x27;(w_k).\\]</p>\n<blockquote>\n<p>Starting at zero, calculate two updates. What happens to their size?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>The weight grows with each update. The increments shrink.</p>\n<p>\\[w_1=0.5,\\qquad w_2=0.5+\\frac{1}{1+e^{0.5}}\\approx0.878.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "A first training step"
 },
 {
  "id": "change-model",
  "title": "Two ways to control the weight",
  "body": "<p>Suppose very large weights are undesirable. Consider two changes to the training problem.</p>\n",
  "bottom": "<blockquote>\n<p>Could the two changes produce the same weight? Would training follow the same path?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Constrained training",
  "left": "<p><strong>Limit the decision</strong></p>\n<p>\\[\\min_{|w|\\le 2} L(w)\\]</p>\n<p>A weight of 3 is infeasible. Compare the original loss only at allowed weights.</p>\n",
  "right": "<p><strong>Change the objective</strong></p>\n<p>\\[\\min_{w\\in\\mathbb R} L(w)+\\tfrac\\lambda2 w^2\\]</p>\n<p>With \\(\\lambda&gt;0\\), a weight of 3 remains feasible and adds a cost of \\(9\\lambda/2\\).</p>\n"
 },
 {
  "id": "roadmap",
  "title": "What evidence should an optimizer return?",
  "body": "<p>A computed point is a starting place for an argument. Decide what claim you need to defend.</p>\n",
  "bottom": "<blockquote>\n<p>Which quantity would you want to see before accepting a solver’s final answer?</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Questions for the semester",
  "left": "<p><strong>Routing</strong></p>\n<p>Check that the flows meet demand. Compare their cost with a lower bound.</p>\n<p>Later, we will use multipliers to put a value on additional route capacity.</p>\n",
  "right": "<p><strong>Training</strong></p>\n<p>Track loss, accuracy and step size separately.</p>\n<p>We will compare gradient descent, stochastic gradients and Adam using the same data budget.</p>\n"
 },
 {
  "id": "exit",
  "title": "Would you accept this solution?",
  "body": "<p>A solver reports \\(u=1.99\\) and cost \\(3.0001\\) for the following problem.</p>\n<p>\\[\\inf_{0\\le u&lt;2}\\big[3+(u-2)^2\\big].\\]</p>\n<blockquote>\n<p>Give a cheaper feasible point. Then state the infimum and decide whether a minimizer exists.</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Moving halfway to 2 quarters the excess cost. Every feasible point admits this improvement.</p>\n<p>\\[u&#x27;=1.995,\\qquad f(u&#x27;)=3.000025,\\qquad \\inf f=3,\\quad \\arg\\min f=\\varnothing.\\]</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Individual exit problem"
 }
];
