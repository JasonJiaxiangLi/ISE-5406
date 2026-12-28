const course={"title": "Nonlinear models and minimizers", "number": "01", "filename": "lecture-01.ipynb"};
const lecture=[
 {
  "id": "fit-intro",
  "title": "How do we know a line fits best?",
  "body": "<p>Two trips of the same distance took different amounts of time. A single line cannot predict both times exactly.</p>\n<p><strong>Today we will</strong></p>\n<ol>\n<li>Turn a prediction problem into an optimization model.</li>\n<li>Find the line through the origin with the smallest mean squared error.</li>\n<li>Explain how a local minimum can fail to be global.</li>\n</ol>\n",
  "bottom": "",
  "layout": "hero",
  "section": "Lecture 1 · Nonlinear programming",
  "figure": "intro"
 },
 {
  "id": "course-goal",
  "title": "What should we expect from a solver?",
  "body": "<p>In ISE 5405, a linear program had a linear objective and linear constraints. We will keep the idea of a feasible decision and allow nonlinear relationships.</p>\n",
  "bottom": "<blockquote>\n<p>In homework and exams, explain the evidence behind a result. Today we can find a best decision and prove it by hand.</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "Course introduction · From ISE 5405 to ISE 5406",
  "left": "<p><strong>Finding a candidate</strong></p>\n<p>How can an algorithm improve a model using training data?</p>\n<p>We will compare gradient descent, Newton’s method and stochastic updates.</p>\n",
  "right": "<p><strong>Defending a conclusion</strong></p>\n<p>Which feasible decisions could beat a proposed solution?</p>\n<p>We will use curvature, constraints and multipliers to justify our answers.</p>\n"
 },
 {
  "id": "trip-data",
  "title": "What can the dispatcher choose?",
  "body": "<p>A dispatcher wants a quick travel-time estimate for a new trip. The dispatch log contains three trips with known distances and travel times.</p>\n<table>\n<thead>\n<tr>\n<th style=\"text-align:left\">Trip</th>\n<th style=\"text-align:right\">Distance \\(x\\) (miles)</th>\n<th style=\"text-align:right\">Observed time \\(y\\) (minutes)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\">A</td>\n<td style=\"text-align:right\">1</td>\n<td style=\"text-align:right\">2</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">B</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">3</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">C</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">5</td>\n</tr>\n</tbody>\n</table>\n<p>Use a single rate \\(w\\ge 0\\) in minutes per mile. The predicted time is \\(\\hat y=wx\\). This <strong>linear regression</strong> model assumes zero time at zero distance.</p>\n<blockquote>\n<p>Both two-mile trips get the same prediction, \\(2w\\). How should we measure the cost of getting a prediction wrong?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "ledger",
  "section": "Example 1.1 · Predicting travel time"
 },
 {
  "id": "trip-residuals",
  "title": "Why square the prediction errors?",
  "body": "<p>Try \\(w=2\\) minutes per mile. The signed error \\(e=\\hat y-y\\) is the prediction minus the observed time.</p>\n<table>\n<thead>\n<tr>\n<th style=\"text-align:left\">Trip</th>\n<th style=\"text-align:right\">Miles</th>\n<th style=\"text-align:right\">Actual (min)</th>\n<th style=\"text-align:right\">Predicted (min)</th>\n<th style=\"text-align:right\">Error (min)</th>\n<th style=\"text-align:right\">Error² (min²)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\">A</td>\n<td style=\"text-align:right\">1</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">0</td>\n<td style=\"text-align:right\">0</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">B</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">3</td>\n<td style=\"text-align:right\">4</td>\n<td style=\"text-align:right\">+1</td>\n<td style=\"text-align:right\">1</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">C</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:right\">5</td>\n<td style=\"text-align:right\">4</td>\n<td style=\"text-align:right\">−1</td>\n<td style=\"text-align:right\">1</td>\n</tr>\n</tbody>\n</table>\n<p>The signed errors add to zero. Squaring each error prevents an overestimate from canceling an underestimate.</p>\n<p>\\[\\text{Mean squared error (MSE)}=\\frac{0^2+1^2+(-1)^2}{3}=\\frac23\\ \\text{min}^2.\\]</p>\n",
  "bottom": "",
  "layout": "ledger",
  "section": "Example 1.1 · Predicting travel time"
 },
 {
  "id": "trip-fit",
  "title": "One slope changes three predictions",
  "body": "<p>The dots are recorded trips. The line gives the predicted time \\(wx\\) for each distance \\(x\\).</p>\n<p>Compare rates of <strong>1</strong> and <strong>2</strong> minutes per mile. The MSE averages the squares of the three vertical gaps.</p>\n<blockquote>\n<p>At \\(w=1\\) the errors are \\(-1,-1,-3\\). Their squares average to \\(11/3\\). Which rate fits better?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Example 1.1 · Predicting travel time",
  "figure": "fit"
 },
 {
  "id": "trip-quiz-1",
  "title": "Which quantity can training change?",
  "body": "<p>The log contains the trips \\((1,2),(2,3),(2,5)\\) in miles and minutes. We fit the model \\(\\hat y=wx\\) to these records. What does the optimizer choose?</p>\n",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick quiz 1 of 3 · Example 1.1",
  "quiz": {
   "choices": [
    "The distances of the three trips",
    "The rate w in minutes per mile",
    "The travel times recorded in the log"
   ],
   "correct": 1,
   "rationale": "The rate is the adjustable parameter. Changing it changes all three predictions.",
   "feedback": [
    "The distances are measurements taken before fitting.",
    "",
    "The observed times are the targets we compare predictions with."
   ]
  }
 },
 {
  "id": "trip-map",
  "title": "From a fitted line to an optimization problem",
  "body": "<p>Testing two rates tells us which one we prefer. To compare a candidate with <strong>every allowed choice</strong>, we need to name the choices and the rule for comparing them.</p>\n<table>\n<thead>\n<tr>\n<th style=\"text-align:left\">Role</th>\n<th style=\"text-align:left\">General notation</th>\n<th style=\"text-align:left\">Example 1.1</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\">Fixed data</td>\n<td style=\"text-align:left\">Given observations</td>\n<td style=\"text-align:left\">The three distance and time pairs</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Decision</td>\n<td style=\"text-align:left\">\\(z\\)</td>\n<td style=\"text-align:left\">Rate \\(w\\) in minutes per mile</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Feasible set</td>\n<td style=\"text-align:left\">\\(S\\)</td>\n<td style=\"text-align:left\">All nonnegative rates</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Objective</td>\n<td style=\"text-align:left\">\\(f(z)\\)</td>\n<td style=\"text-align:left\">Mean squared error \\(F(w)\\)</td>\n</tr>\n</tbody>\n</table>\n<blockquote>\n<p>In this lecture \\(x\\) denotes an observed distance. We use \\(z\\) for a generic decision so the two roles stay distinct.</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "ledger",
  "section": "General theory · Formulation"
 },
 {
  "id": "general-form",
  "title": "How do constraints define our choices?",
  "body": "<p>Let \\(z\\in\\mathbb R^n\\) collect the quantities we can change. A point is <strong>feasible</strong> if it satisfies every constraint. The set of all such points is \\(S\\).</p>\n<p>\\[\\min_{z\\in S} f(z)\n\\qquad S=\\{z:g_i(z)\\le 0\\ \\text{for all }i,\\quad h_j(z)=0\\ \\text{for all }j\\}.\\]</p>\n<p>Each \\(g_i\\) describes an inequality and each \\(h_j\\) an equality. Either group may be empty.</p>\n<blockquote>\n<p>How do we express the nonnegative rate in this notation?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Here \\(n=1\\), \\(z=w\\) and \\(g_1(w)=-w\\). There are no equalities, so \\(S=[0,\\infty)\\).</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "General theory · Formulation"
 },
 {
  "id": "linear-or-nonlinear",
  "title": "Why is linear regression a nonlinear program?",
  "body": "<p>An optimization problem is linear when its objective and constraint functions are affine in the decisions. An affine function has the form \\(a^\\top z+b\\).</p>\n",
  "bottom": "<blockquote>\n<p>The constraint \\(-w\\le0\\) is linear. The quadratic objective makes this a nonlinear program. A nonlinear constraint could also do so.</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "General theory · Formulation",
  "left": "<p><strong>Prediction rule</strong></p>\n<p>For one trip, the distance \\(x\\) is fixed.</p>\n<p>\\[\\hat y=wx\\]</p>\n<p>Doubling the rate doubles the predicted time.</p>\n",
  "right": "<p><strong>Optimization objective</strong></p>\n<p>For three trips, the average squared error is</p>\n<p>\\[F(w)=\\frac13\\sum_{i=1}^3(wx_i-y_i)^2.\\]</p>\n<p>Squaring introduces a \\(w^2\\) term.</p>\n"
 },
 {
  "id": "complete-square",
  "title": "A lower bound for every possible slope",
  "body": "<p>Substitute the three observations into the MSE. Multiply by 3 to clear the denominator.</p>\n<p>\\[\\begin{aligned}\n3F(w)&amp;=(w-2)^2+(2w-3)^2+(2w-5)^2\\\\\n&amp;=9w^2-36w+38\\\\\n&amp;=9(w-2)^2+2.\n\\end{aligned}\\]</p>\n<blockquote>\n<p>What does the square tell us about the smallest possible error?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>Dividing by 3 gives \\(F(w)=3(w-2)^2+2/3\\ge 2/3\\). The square vanishes only at \\(w=2\\). This rate is feasible, so the bound is attained.</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Return to Example 1.1 · Least squares"
 },
 {
  "id": "min-vs-argmin",
  "title": "Which number goes into the prediction rule?",
  "body": "<p>The <strong>minimum</strong> is the best objective value. The <strong>argmin</strong> is the set of all feasible decisions attaining it.</p>\n<p>\\[\\min_{w\\ge0}F(w)=\\frac23\\]\n\\[\\operatorname*{argmin}_{w\\ge0}F(w)=\\{2\\}\\]</p>\n<p>Use <strong>2 min/mile</strong> in the prediction rule. Report <strong>2/3 min²</strong> as the MSE.</p>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Return to Example 1.1 · Least squares",
  "figure": "loss"
 },
 {
  "id": "trip-code",
  "title": "Check the error on each trip",
  "body": "<p>Run at <strong>w = 2.0</strong>. Change it to <strong>1.0</strong> and predict which trip will have the largest squared error. Compare the output with the hand calculation.</p>\n",
  "bottom": "",
  "layout": "lab",
  "section": "Example 1.1 · Optional Python check",
  "cellId": "trip-python",
  "code": "trips = [(1, 2), (2, 3), (2, 5)]\nw = 2.0\n\ntrace = []\nsquares = []\nfor x, y in trips:\n    prediction = w * x\n    trace.append((prediction, y))\n    squares.append((prediction - y)**2)\n\nmse = sum(squares) / len(trips)\nprint(\"Squared errors\", squares)\nprint(f\"Mean squared error = {mse:.4f}\")",
  "sample": [
   [
    2.0,
    2
   ],
   [
    4.0,
    3
   ],
   [
    4.0,
    5
   ]
  ],
  "stdout": "Squared errors [0.0, 1.0, 1.0]\nMean squared error = 0.6667\n"
 },
 {
  "id": "trip-quiz-2",
  "title": "What is the minimum mean squared error?",
  "body": "<p>For the three trips, \\(F(w)=3(w-2)^2+2/3\\) and \\(w\\ge0\\). Which number belongs in the report as the smallest MSE, in square minutes?</p>\n",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick quiz 2 of 3 · Example 1.1",
  "quiz": {
   "choices": [
    "0",
    "2",
    "2/3"
   ],
   "correct": 2,
   "rationale": "The square vanishes at w = 2, leaving 2/3 as the smallest attainable MSE.",
   "feedback": [
    "The signed errors cancel at w = 2, but their squares add to 2.",
    "The number 2 is the best slope, measured in minutes per mile.",
    ""
   ]
  }
 },
 {
  "id": "local-definitions",
  "title": "Which competitors must we check?",
  "body": "<p>Fix a feasible decision \\(z^\\star\\). To decide whether it minimizes \\(f\\), specify which other feasible decisions it must beat or tie.</p>\n",
  "bottom": "<blockquote>\n<p>A global minimizer is automatically local. A local minimum is strict if every distinct feasible point within the chosen radius has strictly larger cost.</p>\n</blockquote>\n",
  "layout": "pair",
  "section": "General theory · Optimality",
  "left": "<p><strong>Global minimum</strong></p>\n<p>Compare with <strong>every</strong> point in \\(S\\).</p>\n<p>\\[f(z^\\star)\\le f(z)\\quad\\text{for all }z\\in S.\\]</p>\n<p>One better feasible decision anywhere disproves the claim.</p>\n",
  "right": "<p><strong>Local minimum</strong></p>\n<p>For <strong>some</strong> radius \\(r&gt;0\\), require</p>\n<p>\\[f(z^\\star)\\le f(z)\\]</p>\n<p>for all \\(z\\in S\\) with \\(\\|z-z^\\star\\|&lt;r\\). The norm measures distance.</p>\n"
 },
 {
  "id": "allowed-slopes",
  "title": "What if some rates are unavailable?",
  "body": "<p>Keep the same data and MSE. For this experiment, allow only rates in two intervals.</p>\n<p>\\[S=[0,1]\\cup[1.5,3]\\]</p>\n<p>The shaded band marks the excluded rates. Both endpoints, 1 and 1.5, are allowed.</p>\n<blockquote>\n<p>At \\(w=1\\), can we take a small step to the right and still use an allowed rate?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "visual",
  "section": "Return to Example 1.1 · Feasibility",
  "figure": "gap"
 },
 {
  "id": "nearby-slopes",
  "title": "Test every nearby feasible slope",
  "body": "<p>Take \\(w^\\star=1\\) and choose \\(r=0.4\\). The neighborhood is \\(0.6&lt;w&lt;1.4\\).</p>\n<p>\\[(0.6,1.4)\\cap\\big([0,1]\\cup[1.5,3]\\big)=(0.6,1].\\]</p>\n<p>Every other feasible neighbor has \\(w&lt;1\\), so its distance from 2 is larger than 1.</p>\n<blockquote>\n<p>How does that distance affect \\(F(w)=3(w-2)^2+2/3\\)?</p>\n</blockquote>\n<div class=\"solution\" data-reveal=\"1\"><p>For \\(0.6&lt;w&lt;1\\), we have \\((w-2)^2&gt;1\\). Thus \\(F(w)&gt;F(1)=11/3\\). This proves a strict local minimum at 1.</p>\n</div>",
  "bottom": "",
  "layout": "proof",
  "section": "Example 1.1 · Checking a neighborhood"
 },
 {
  "id": "trip-quiz-3",
  "title": "How should we classify the rate 1?",
  "body": "<p>Minimize \\(F(w)=3(w-2)^2+2/3\\) over \\([0,1]\\cup[1.5,3]\\). Every other feasible slope within distance \\(0.4\\) of 1 costs more. Which conclusion holds?</p>\n",
  "bottom": "",
  "layout": "quiz",
  "section": "Quick quiz 3 of 3 · Example 1.1",
  "quiz": {
   "choices": [
    "A local minimum only",
    "A global minimum",
    "Neither a local nor a global minimum"
   ],
   "correct": 0,
   "rationale": "The nearby comparison proves local optimality. The allowed rate 2 gives 2/3, strictly below the 11/3 at rate 1.",
   "feedback": [
    "",
    "A global claim has to survive comparison with both intervals.",
    "A local test only needs one radius, and the gap rules out nearby improvements."
   ]
  }
 },
 {
  "id": "trip-summary",
  "title": "What makes a fitted line the best one?",
  "body": "<p>For our three trips, the answer depends on the objective and on which rates the dispatcher can use.</p>\n<ol>\n<li><strong>Formulate.</strong> The prediction \\(wx\\) is linear. Averaging squared errors makes training a quadratic optimization problem.</li>\n<li><strong>Prove.</strong> The identity \\(F(w)=3(w-2)^2+2/3\\) gives a global bound and a feasible rate that attains it.</li>\n<li><strong>Check the domain.</strong> Removing \\((1,1.5)\\) from \\([0,3]\\) makes 1 locally optimal. The rate 2 still wins globally.</li>\n</ol>\n<blockquote>\n<p>Next time, compare \\([0,2]\\) with \\([0,2)\\). Can the error approach its best value without any allowed rate attaining it?</p>\n</blockquote>\n",
  "bottom": "",
  "layout": "proof",
  "section": "Lecture 1 · Summary"
 }
];
