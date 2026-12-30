const course={"title": "Syllabus & Logistics", "number": "00", "filename": ""};
const lecture=[
 {
  "id": "l00-cover",
  "title": "Lecture 0 — Syllabus & Logistics",
  "layout": "cover",
  "section": "ISE 5406 · Optimization II · Spring 2027",
  "body": "<div class=\"cover-overline\">ISE 5406 · Optimization II · Spring 2027</div>\n<h1 class=\"cover-title\">Syllabus &amp;<br>Course Logistics</h1>\n<p class=\"cover-sub\">Theory, optimality conditions, and numerical algorithms for nonlinear programming and modern AI training.</p>\n<div class=\"cover-meta\">\n  <span>Tue &amp; Thu · 8:00–9:15 a.m.</span>\n  <span>Durham Hall 261</span>\n  <span>Dr. Jiaxiang “Jason” Li</span>\n</div>\n<div class=\"cover-keys\" aria-label=\"Presentation keyboard shortcuts\">\n  <span><kbd>→</kbd>/<kbd>Space</kbd> advance</span>\n  <span><kbd>←</kbd> back</span>\n  <span><kbd>M</kbd> menu</span>\n  <span><kbd>P</kbd> pen</span>\n  <span><kbd>W</kbd> whiteboard</span>\n  <span><kbd>H</kbd> handout</span>\n  <span><kbd>F</kbd> fullscreen</span>\n</div>\n<p class=\"cover-note\"><strong>Self-study &amp; PDF export:</strong> press <kbd>H</kbd> (Handout) and print to PDF to save every reveal and any personal ink notes. Full syllabus PDF is available on the course homepage.</p>",
  "bottom": "",
  "figure": "cover"
 },
 {
  "id": "l00-logistics",
  "title": "Course Logistics & Prerequisites",
  "layout": "proof",
  "section": "Lecture 0 · Course Overview",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Meetings &amp; Websites</h3>\n    <ul>\n      <li><strong>Course:</strong> ISE 5406 — Optimization II (3 units)</li>\n      <li><strong>Term:</strong> Spring 2027 (Jan 19 – May 5)</li>\n      <li><strong>Schedule:</strong> Tue &amp; Thu, 8:00–9:15 a.m.</li>\n      <li><strong>Room:</strong> Durham Hall 261</li>\n      <li><strong>Course website:</strong> Slides, interactive visuals &amp; Jupyter notebooks</li>\n      <li><strong>Canvas:</strong> Announcements, homework submissions, solutions &amp; grades</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Prerequisites &amp; Preparation</h3>\n    <ul>\n      <li><strong>Prerequisite:</strong> ISE 5405 (Optimization I)</li>\n      <li><strong>Math background:</strong> Linear algebra (eigenvalues, PSD matrices), multivariable calculus (gradients, Hessians), LP duality, and mathematical proofs</li>\n      <li><strong>Coding:</strong> Basic Python &amp; Jupyter familiarity</li>\n      <li><strong>Machine learning:</strong> <em>No prior ML coursework required</em>—every ML model is introduced from first principles</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p><strong>First-week warm-up:</strong> Refresh eigenvalues, quadratic forms \\(w^\\top H w\\), multivariable Taylor expansions, and linear programming duality from ISE 5405.</p></blockquote>",
  "bottom": ""
 },
 {
  "id": "l00-team",
  "title": "Instructor & Communication",
  "layout": "proof",
  "section": "Lecture 0 · Instructional Team",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Instructor</h3>\n    <p><strong>Dr. Jiaxiang “Jason” Li</strong></p>\n    <ul>\n      <li><strong>Office:</strong> Durham Hall 213</li>\n      <li><strong>E-mail:</strong> <code>jasonljx@vt.edu</code></li>\n      <li><strong>Homepage:</strong> <a href=\"https://jasonjiaxiangli.github.io/\">jasonjiaxiangli.github.io</a></li>\n      <li><strong>Office hours:</strong> To be announced on Canvas</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <h3>Teaching Assistant &amp; Channels</h3>\n    <ul>\n      <li><strong>Teaching Assistant:</strong> If assigned, name, office hours, and contact details will be posted on Canvas.</li>\n      <li><strong>Official announcements:</strong> Posted on Canvas (mirrored to VT email)—please check regularly.</li>\n      <li><strong>Public materials:</strong> Clean slides, notebooks, and syllabus PDF live on the course website.</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Please ask questions early and often—during class, in office hours, or via Canvas. Reviewing lecture notes before the next meeting pays off quickly in this course.</p></blockquote>",
  "bottom": ""
 },
 {
  "id": "l00-scope",
  "title": "From ISE 5405 to Nonlinear Optimization & AI",
  "layout": "proof",
  "section": "Lecture 0 · Big Picture",
  "body": "<div class=\"ise-math-banner\">\n\\[\\min_{w \\in S}\\; f(w), \\qquad S = \\bigl\\{w \\in \\mathbb{R}^d : g_i(w) \\le 0 \\ (i=1,\\dots,m),\\; h_j(w) = 0 \\ (j=1,\\dots,p)\\bigr\\}\\]\n</div>\n<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <h3>1 · Convex Analysis</h3>\n    <p>Convex sets, projection, separating hyperplanes, subgradients, and when local minima are automatically global.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>2 · Deterministic Solvers</h3>\n    <p>Gradient descent, line search, conditioning, Nesterov acceleration, Newton &amp; BFGS, conjugate gradient, and proximal gradient (LASSO).</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>3 · Modern AI Training</h3>\n    <p>Automatic differentiation, mini-batch SGD, variance &amp; step schedules, momentum, Adam, AdamW, and weight decay.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <h3>4 · Constrained Theory &amp; Duality</h3>\n    <p>Tangent cones, LICQ/MFCQ, Farkas’ lemma to nonlinear KKT, Lagrange duality, soft-margin SVMs, and ALM.</p>\n  </div>\n</div>",
  "bottom": ""
 },
 {
  "id": "l00-materials",
  "title": "Course Materials & Computing Setup",
  "layout": "proof",
  "section": "Lecture 0 · Resources",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>References (No Purchase Required)</h3>\n    <p>Slides and <code>.ipynb</code> notebooks are primary; Slide 1 of each lecture assigns <strong>one short reading (~3–7 pp)</strong> + one optional pick from these texts (download from the authors’ pages or VT Libraries):</p>\n    <ul>\n      <li><a href=\"https://web.stanford.edu/~boyd/cvxbook/\" target=\"_blank\" rel=\"noopener\">Boyd &amp; Vandenberghe</a>, <em>Convex Optimization</em> (free PDF)</li>\n      <li><a href=\"https://sites.math.washington.edu/~ddrusv/crs/Math_516_2021/bookwithindex.pdf\" target=\"_blank\" rel=\"noopener\">Drusvyatskiy</a>, <em>Convex Analysis &amp; Nonsmooth Opt.</em> (free PDF)</li>\n      <li><a href=\"https://arxiv.org/pdf/1405.4980\" target=\"_blank\" rel=\"noopener\">Bubeck</a>, <em>Convex Optimization: Algorithms &amp; Complexity</em> (arXiv)</li>\n      <li><a href=\"https://arxiv.org/pdf/1606.04838\" target=\"_blank\" rel=\"noopener\">Bottou, Curtis &amp; Nocedal</a>, <em>Large-Scale ML Opt.</em> (arXiv)</li>\n      <li><a href=\"https://link.springer.com/book/10.1007/978-0-387-40065-5\" target=\"_blank\" rel=\"noopener\">Nocedal &amp; Wright</a>, <em>Numerical Optimization</em> (free via VT Libraries)</li>\n      <li><strong>Optional classic reference:</strong> Bertsekas, <em>Nonlinear Programming</em> (3rd ed.)</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Python &amp; Jupyter Environment</h3>\n    <ul>\n      <li><strong>Stack:</strong> Python 3 with <code>numpy</code>, <code>matplotlib</code>, <code>scipy</code>, and CPU <code>torch</code> (PyTorch)</li>\n      <li><strong>Hardware:</strong> Every computational exercise and homework runs comfortably on a standard laptop CPU—no GPU required</li>\n      <li><strong>Self-study notebooks:</strong> Each technical lecture ships with a standalone <code>.ipynb</code> containing full derivations, quizzes, and runnable plotting code</li>\n    </ul>\n  </div>\n</div>\n<blockquote><p>Set up Python + Jupyter during Week 1 and bookmark the free reference PDFs above for weekly reading pointers on Slide 1.</p></blockquote>",
  "bottom": "",
  "compact": true
 },
 {
  "id": "l00-grading",
  "title": "Assessment, Grading & Late Policy",
  "layout": "proof",
  "section": "Lecture 0 · Grading",
  "body": "<div class=\"ise-grade-row\">\n  <div class=\"ise-grade-pill\"><span class=\"pct\">50%</span><span class=\"lbl\">Homework (5 sets · 10% each)</span></div>\n  <div class=\"ise-grade-pill\"><span class=\"pct\">25%</span><span class=\"lbl\">Midterm Exam (In class)</span></div>\n  <div class=\"ise-grade-pill\"><span class=\"pct\">25%</span><span class=\"lbl\">Comprehensive Final Exam</span></div>\n</div>\n<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Homework &amp; Exams</h3>\n    <ul>\n      <li><strong>5 individual homeworks</strong> (written PDF + runnable <code>.ipynb</code> when applicable), submitted on Canvas</li>\n      <li>Unlimited attempts through cutoff; ordinarily the <strong>most recent complete attempt</strong> is graded and determines any late penalty</li>\n      <li><strong>Midterm &amp; Final:</strong> closed book, closed notes; no make-ups except documented emergencies or approved accommodations</li>\n      <li><strong>In-class practice &amp; quizzes:</strong> ungraded, purely for learning and immediate feedback</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <h3>Late Penalty &amp; Grade Scale</h3>\n    <table>\n      <thead><tr><th>Days late</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>\n      <tbody><tr><td>Penalty</td><td>15%</td><td>30%</td><td>45%</td><td>60%</td></tr></tbody>\n    </table>\n    <p>Hard cutoff at 4 calendar days (96 h); any fraction of 24 h counts as a full day.</p>\n    <p><strong>Scale:</strong> A 93+ · A− 90 · B+ 87 · B 83 · B− 80 · C+ 77 · C 73 · C− 70 · D 60–69 · F &lt;60. Any curve only helps.</p>\n  </div>\n</div>",
  "bottom": "",
  "compact": true
 },
 {
  "id": "l00-dates",
  "title": "Key Dates — Spring 2027",
  "layout": "proof",
  "section": "Lecture 0 · Calendar",
  "body": "<ol class=\"ise-date-grid\">\n  <li><strong>Jan 19 (Tue)</strong><span>First class meeting (Lecture 0 &amp; Lecture 1)</span></li>\n  <li><strong>Feb 11 (Thu)</strong><span>Homework 1 due</span></li>\n  <li><strong>Feb 25 (Thu)</strong><span>Homework 2 due</span></li>\n  <li class=\"major\"><strong>Mar 4 (Thu)</strong><span>Midterm Exam · in class (closed book/notes)</span></li>\n  <li class=\"break\"><strong>Mar 9 &amp; 11</strong><span>Spring Break — no classes or deadlines</span></li>\n  <li><strong>Apr 1 (Thu)</strong><span>Homework 3 due</span></li>\n  <li><strong>Apr 15 (Thu)</strong><span>Homework 4 due</span></li>\n  <li><strong>Apr 29 (Thu)</strong><span>Homework 5 due</span></li>\n  <li><strong>May 4 (Tue)</strong><span>Last class meeting — Final Exam Review</span></li>\n  <li class=\"major\"><strong>May 7 (Fri)</strong><span>Final Exam · 7:45–9:45 a.m. (tentative; confirm via VT)</span></li>\n</ol>\n<blockquote><p>All five homework deadlines fall on <strong>Thursdays</strong>, and no homework spans Spring Break. Canvas is authoritative for any schedule adjustments.</p></blockquote>",
  "bottom": ""
 },
 {
  "id": "l00-policies",
  "title": "Course Policies & Generative AI",
  "layout": "proof",
  "section": "Lecture 0 · Policies",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <h3>Graduate Honor Code</h3>\n    <p>Attempt problems independently first. Classmate discussions are limited to general ideas—never exchange written solutions or code. Cite all external sources.</p>\n  </div>\n  <div class=\"ise-card tone-green\">\n    <h3>Generative AI — Permitted</h3>\n    <p>Brainstorming, clarifying concepts from lecture/textbooks, and debugging your own code—<strong>with a brief disclosure note</strong> naming the tool and how it was used.</p>\n  </div>\n  <div class=\"ise-card tone-red\">\n    <h3>Generative AI — Not Permitted</h3>\n    <p>Any AI use during exams, or generating complete proofs, written explanations, or code submitted as your own. Undisclosed or unauthorized use violates the Honor Code.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <h3>SSD &amp; Regrade Requests</h3>\n    <p><strong>Accommodations:</strong> Share SSD letters early (5+ business days; 10+ for finals). <strong>Regrades:</strong> Submit directly to the instructor within 7 calendar days referencing the posted key.</p>\n  </div>\n</div>",
  "bottom": "",
  "compact": true
 },
 {
  "id": "l00-roadmap",
  "title": "Course Roadmap — Four Connected Units",
  "layout": "proof",
  "section": "Lecture 0 · Semester Plan",
  "body": "<div class=\"ise-grid-4\">\n  <div class=\"ise-card\">\n    <span class=\"ise-unit-badge\">Unit 1 · Jan 19 – Feb 9</span>\n    <h3>Foundations &amp; Convex Analysis</h3>\n    <p>Nonlinear models in engineering &amp; AI, local vs. global minimizers, convex sets, attainment, projection &amp; separation, convex functions, subgradients, strong convexity, and local optimality tests.</p>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <span class=\"ise-unit-badge\">Unit 2 · Feb 11 – Mar 4</span>\n    <h3>Deterministic &amp; Composite Solvers</h3>\n    <p>Gradient descent, line search, convergence rates, lower bounds &amp; Nesterov acceleration, Newton &amp; BFGS, conjugate gradient, proximal gradient (LASSO / ISTA &amp; FISTA), Midterm Review &amp; Exam.</p>\n  </div>\n  <div class=\"ise-card tone-orange\">\n    <span class=\"ise-unit-badge\">Unit 3 · Mar 16 – Mar 25</span>\n    <h3>AutoDiff &amp; Stochastic AI Training</h3>\n    <p>Reverse-mode automatic differentiation, mini-batch SGD unbiasedness &amp; variance, learning-rate schedules, momentum, Adam, AdamW, weight decay, and modern LLM training variants.</p>\n  </div>\n  <div class=\"ise-card tone-blue\">\n    <span class=\"ise-unit-badge\">Unit 4 · Mar 30 – May 4</span>\n    <h3>Constrained Optimization &amp; Duality</h3>\n    <p>Equality 1st/2nd-order conditions, tangent cones, LICQ/MFCQ, Fritz John, Farkas’ lemma to nonlinear KKT, duality, soft-margin SVM, projected GD, penalties/ALM, and Final Review.</p>\n  </div>\n</div>",
  "bottom": "",
  "compact": true
 },
 {
  "id": "l00-todos",
  "title": "First-Week Checklist & Welcome",
  "layout": "proof",
  "section": "Lecture 0 · Getting Started",
  "body": "<div class=\"ise-grid-2\">\n  <div class=\"ise-card\">\n    <h3>Before Next Class (Thu Jan 21)</h3>\n    <ul>\n      <li>Read the full <strong>Syllabus PDF</strong> on the course website and note key dates in your calendar</li>\n      <li>Review eigenvalues, positive semidefinite matrices, and gradients/Hessians</li>\n      <li>Confirm Python 3 + Jupyter + <code>numpy</code>/<code>matplotlib</code> work (<a href=\"../../setup.html\">Python &amp; Env Setup Guide</a>)</li>\n      <li>Browse <strong>Lecture 1’s Notes &amp; Code</strong> (<a href=\"../lecture-01/notes.html\">web reader, Colab &amp; <code>.ipynb</code></a>)</li>\n    </ul>\n  </div>\n  <div class=\"ise-card tone-teal\">\n    <h3>Welcome to ISE 5406!</h3>\n    <p>This course bridges rigorous mathematical optimization with the algorithms powering modern machine learning and AI.</p>\n    <p><strong>Questions on syllabus or logistics?</strong> Ask now—then we will jump straight into <strong>Lecture 1: Nonlinear Optimization Models &amp; Minimizers</strong>.</p>\n  </div>\n</div>",
  "bottom": ""
 }
];
