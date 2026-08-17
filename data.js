/* ============================================================
   EDIT THIS FILE TO ADD, REMOVE, OR CHANGE SUBJECTS
   ============================================================
   This is the ONLY file you need to touch to manage content.
   index.html and article.html just read from this list — you
   never need to create new HTML files, including for new
   semesters.

   TO ADD A NEW SUBJECT:
   1. Copy one whole { ... } block below (from the { to the
      matching },)
   2. Paste it into the list, anywhere between the [ and ]
   3. Change the text inside it (see notes on each line below)
   4. Save the file — that's it. It will automatically show up
      under the right semester on the homepage.

   FIELD NOTES:
   - id       : short lowercase code with no spaces, e.g. "thermo".
                Used to build the page link. Must be unique.
   - semester : a number from 3 to 8. Controls which semester's
                subject list this subject appears in.
   - code     : a short label shown next to the title (course code,
                category, whatever you like).
   - title    : the subject name, shown big.
   - summary  : one sentence shown on the homepage card.
   - readTime : small text shown on the card, e.g. "5 min read".
   - article  : the actual article. You can use these HTML tags:
                  <p>...</p>            a paragraph
                  <h3>...</h3>          a subheading
                  <ul><li>...</li></ul> a bullet list
                  <strong>...</strong>  bold text
                  <a href="https://...">text</a>   a link
                Everything else you type will show up as plain text.

   TO ADD A NEW SEMESTER'S SUBJECTS (4 through 8):
   Just add subject blocks with semester: 4, semester: 5, etc.
   The homepage's semester-picker and subject filtering already
   handle any semester from 3–8 automatically — nothing else
   needs to change.
   ============================================================ */

const subjects = [
  /* ============================================================
     SEMESTER 3
     Source: Sem-3-1.pdf — B.Tech (Mechanical Engineering) Third
     Semester syllabus document. All course codes, unit content,
     hours, course outcomes, and book lists below are taken
     directly from that document.
     ============================================================ */
  {
    id: "applied-math-stats",
    semester: 3,
    code: "MA21001 · MATHEMATICS",
    title: "Applied Mathematical Analysis and Statistics",
    summary: "Vector calculus, complex analysis, probability & statistics, and stochastic processes — the mathematical toolkit behind most engineering analysis.",
    readTime: "9 min read",
    article: `
      <p>Applied Mathematical Analysis and Statistics (MA21001) is a Professional Core course for B.Tech students in Civil Engineering, Computer Science Engineering, and Mechanical Engineering, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Ordinary &amp; partial differentiation, elementary integration, and vector operations.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 3-0-0-3 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 38</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1 — Vector Integral Calculus</strong> (10 hrs): Line integral, double integral, surface integral, triple integral, Green's theorem, Stokes' theorem, and Gauss Divergence theorem, and their applications.</li>
        <li><strong>Unit 2 — Complex Analysis</strong> (10 hrs): Limit, continuity, differentiability and analyticity of functions; Cauchy-Riemann equations; line integrals in the complex plane; Cauchy's integral theorem and integral formula; derivatives of analytic functions; Taylor's series; Laurent's series; zeros and singularities; residue theorem; and evaluation of real integrals.</li>
        <li><strong>Unit 3 — Probability &amp; Statistics</strong> (12 hrs): Introduction to probability; additive and multiplicative laws of probability; conditional probability; independent events; Bayes' theorem; random variable; probability mass function; probability density function; cumulative distribution function; Binomial, Poisson &amp; Normal distributions. Curve fitting: fitting of straight lines &amp; parabolas by the method of least squares. Correlation &amp; regression analysis: coefficient of correlation, coefficient of regression, lines of regression.</li>
        <li><strong>Unit 4 — Stochastic Process</strong> (6 hrs): Definition of stochastic process, classification and properties of stochastic processes, simple Markovian stochastic processes, Gaussian processes, stationary processes.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Apply concepts of vector calculus to solve multivariable integration and field problems.</li>
        <li>Analyze complex functions using methods of complex analysis.</li>
        <li>Use techniques of probability and statistics for data analysis and uncertainty modelling.</li>
        <li>Model random systems using stochastic processes and related probabilistic methods.</li>
      </ul>

      <h3>Text books</h3>
      <ul>
        <li>E. Kreyszig, <strong>Advanced Engineering Mathematics</strong>, 10th Edition, Wiley India Pvt. Ltd., 2015.</li>
        <li>B.S. Grewal, <strong>Higher Engineering Mathematics</strong>, 44th Edition, Khanna Publisher, 2017.</li>
        <li>J. Ravichandran, <strong>Probability and Statistics for Engineers</strong>, Wiley India Pvt. Ltd., New Delhi, 2010.</li>
        <li>A. Papoulis and S.U. Pillai, <strong>Probability, Random Variables and Stochastic Processes</strong>, CBS Publishers and Distributors Pvt. Ltd., 2025.</li>
      </ul>

      <h3>Reference books</h3>
      <ul>
        <li>M.D. Raisinghania, <strong>Vector Analysis</strong>, S. Chand &amp; Company Ltd., 2020.</li>
        <li>S. Lipschutz and J.J. Schiller, <strong>Complex Variables</strong>, Schaum's Outline Series, 2009.</li>
        <li>S. Lipschutz and J.J. Schiller, <strong>Introduction to Probability and Statistics</strong>, Schaum's Outline Series, 2011.</li>
        <li>Sheldon M. Ross, <strong>Stochastic Processes</strong>, Wiley, 2008.</li>
      </ul>
    `
  },
  {
    id: "engineering-economics",
    semester: 3,
    code: "HS21001/21002 · ECONOMICS",
    title: "Engineering Economics",
    summary: "How economic principles — demand, cost, pricing, national income, and project evaluation — shape engineering decisions.",
    readTime: "8 min read",
    article: `
      <p>Engineering Economics (HS21001/21002) is a Professional Core course, offered in either the third or fourth semester.</p>

      <h3>Prerequisites</h3>
      <p>None.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 3-0-0-3 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 32</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1 — Introduction</strong> (4 hrs): Definition and scope of economics; engineering economics and the role of engineers in economic decision-making; theory of consumer behaviour, including cardinal and ordinal utility analysis.</li>
        <li><strong>Unit 2 — Demand Analysis</strong> (4 hrs): Demand — meaning, law, determinants; supply — meaning, law, determinants; market equilibrium and price determination; elasticity of demand; demand forecasting techniques.</li>
        <li><strong>Unit 3 — Theory of Cost and Production</strong> (3 hrs): Meaning and classification of costs; short-run cost concepts; fixed cost; variable cost; total, average, and marginal cost; long-run cost curves; law of variable proportion and returns to scale.</li>
        <li><strong>Unit 4 — Theory of Product Pricing</strong> (6 hrs): Market structure — perfect competition characteristics and price determination; monopoly — characteristics, price and output determination.</li>
        <li><strong>Unit 5 — National Income Determination</strong> (3 hrs): Concepts and measurement of national income; components of national income; methods of national income calculation; problems in measuring national income.</li>
        <li><strong>Unit 6 — Macroeconomic Issues and International Market</strong> (6 hrs): Unemployment — definition, types, and causes; inflation — types, causes, and social costs; business cycle; Schumpeter's theory of innovation.</li>
        <li><strong>Unit 7 — Project Evaluation and Management</strong> (6 hrs): Meaning of the project cycle; project selection and planning; project appraisal; means of financing and financial appraisal tools; qualitative methods for project evaluation; social cost-benefit analysis; externalities and environmental concerns.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Understand economic principles relevant to engineering decision-making.</li>
        <li>Analyse consumer behaviour, cost functions, and producer behaviour for engineering decisions.</li>
        <li>Understand national income and macroeconomic issues.</li>
        <li>Apply project evaluation techniques and social and environmental cost-benefit analysis.</li>
      </ul>

      <h3>Text books &amp; reference books</h3>
      <p>The syllabus lists a single combined book list for this course.</p>
      <ul>
        <li>H.G. Thuesen, W.J. Fabrycky, and G.J. Thuesen, <strong>Engineering Economy</strong>, Prentice Hall International, 1993.</li>
        <li>F.C. Jelen, <strong>Cost and Optimisation Engineering</strong>, McGraw-Hill Book Co., New York, 1970.</li>
        <li>Hal R. Varian, <strong>Intermediate Microeconomics</strong>, 8th Edition, W.W. Norton and Company.</li>
        <li>N. Gregory Mankiw, <strong>Principles of Microeconomics</strong>, Cengage Learning.</li>
        <li>N. Gregory Mankiw, Ronald D. Kneebone, and Kenneth J. McKenzie, <strong>Principles of Macroeconomics</strong>, 9th Edition, Cengage Canada, 2023.</li>
        <li>D. Salvatore, <strong>International Economics</strong>, 11th Edition, John Wiley &amp; Sons.</li>
      </ul>
    `
  },
  {
    id: "engineering-materials",
    semester: 3,
    code: "ME21001 · MATERIALS",
    title: "Engineering Materials",
    summary: "Atomic structure, crystal defects, phase diagrams, and mechanical testing — what decides how a material actually behaves.",
    readTime: "8 min read",
    article: `
      <p>Engineering Materials (ME21001) is a Professional Core course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>PH-11001, ME-11003.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 3-0-0-3 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 36</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1 — Introduction</strong> (6 hrs): Classification of materials, atomic structure, atomic bonding in solids, crystal structure, crystal systems, crystallographic directions, Miller-Bravais scheme, polycrystalline materials.</li>
        <li><strong>Unit 2 — Imperfections in Solids</strong> (6 hrs): Crystal defects, critical nucleus size and critical free energy, nucleation and growth, strengthening mechanisms, recovery-recrystallization and grain growth.</li>
        <li><strong>Unit 3 — Phase Diagrams</strong> (8 hrs): Gibbs phase rule, binary phase diagram, iron-carbon phase diagram, phase transformations in metals, kinetics of phase transformations, isothermal transformation (TTT) diagrams, CCT diagram, heat treatments, surface hardening, hardenability.</li>
        <li><strong>Unit 4 — Testing and Failures of Materials</strong> (8 hrs): Concepts of stress-strain, interpretation of tensile stress-strain curves, tensile properties, hardness, fracture, fracture mechanics, ductile-to-brittle transition, fatigue, creep, stress and temperature effects.</li>
        <li><strong>Unit 5 — Polymers and Composite</strong> (8 hrs): Polymer types and polymer synthesis &amp; processing, crystallization, mechanical behavior of polymers, mechanisms of deformation and strengthening of polymers, characteristics and typical applications, particle-reinforced composites, fiber-reinforced composites, structural composites, economic, environmental and social issues of material usage.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Explain the atomic structure and crystal arrangement in metals and alloys.</li>
        <li>Interpret phase diagrams and analyse the effects of heat treatment processes on material properties.</li>
        <li>Evaluate mechanical properties and identify common failure modes of engineering materials.</li>
        <li>Perform standard material testing methods and analyse experimental results.</li>
        <li>Examine structure–property relationships and processing effects in polymers and composite materials.</li>
      </ul>

      <h3>Text books &amp; reference books</h3>
      <ul>
        <li>Sidney H. Avner, <strong>Introduction to Physical Metallurgy</strong>, 2nd Edition, McGraw Hill Education, ISBN 978-0074630068, 2017.</li>
        <li>George E. Dieter, <strong>Mechanical Metallurgy</strong>, 3rd Edition, McGraw Hill Education, ISBN 978-1259064791, 2017.</li>
        <li>Callister, <strong>Material Science and Engineering</strong>, John Wiley &amp; Sons, Inc.</li>
        <li>Askeland &amp; Fulay, <strong>The Science and Engineering of Materials</strong>, Nelson Engineering.</li>
        <li>A.V.K. Suriyanarayana, <strong>Testing of Metallic Materials</strong>, BS Publications, ISBN 978-8178001340, 2007.</li>
      </ul>
    `
  },
  {
    id: "mechanics-of-solids",
    semester: 3,
    code: "ME21003 · MECHANICS OF SOLIDS",
    title: "Mechanics of Solids",
    summary: "Stress, strain, bending, torsion, and deflection — the core toolkit for analysing load-bearing components.",
    readTime: "8 min read",
    article: `
      <p>Mechanics of Solids (ME21003) is a Professional Core course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Nil.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 3-0-0-3 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 37</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1</strong> (7 hrs): Principal stresses, strain, plane; Mohr's Circle; transformation of stress and strain in a plane. Strain energy, concept of stress and strain tensor, generalized Hooke's law; different types of failure theories for ductile and brittle material.</li>
        <li><strong>Unit 2</strong> (10 hrs): Theory of bending, theory of torsion, application of theory of bending and torsion in different sections; relationship between rate of loading, shear force and bending moment; SF and BM diagrams for different types of beam.</li>
        <li><strong>Unit 3</strong> (7 hrs): Relationship among curvature, slope and deflections; slope and deflection for different types of beam with application of different theories.</li>
        <li><strong>Unit 4</strong> (7 hrs): Derivation and solution of differential equations of equilibrium, stresses produced by shrink fit, compound cylinders.</li>
        <li><strong>Unit 5</strong> (6 hrs): Definition, basic structures, Euler's equation and Rankine's formula. Winkler Bach theory. Application of different theories in beams.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Understand, comprehend and analyze stresses, strains and their transformation, and stress-strain relations for linearly elastic members using theories of failure.</li>
        <li>Analyze mechanical structures using shear force and bending moment.</li>
        <li>Determine and analyze the deflection of beams, combined stresses, and torsion for engineering problems.</li>
        <li>Understand and analyse thick cylinders, columns and struts, and the basics of fracture mechanics.</li>
      </ul>

      <h3>Text books &amp; reference books</h3>
      <ul>
        <li>Timoshenko and Gere, <strong>Mechanics of Materials</strong>, 4th Edition, CBS Publishers.</li>
        <li>E.P. Popov, <strong>Engineering Mechanics of Solids</strong>, 2nd Edition, Pearson.</li>
        <li>S.B. Junarkar, <strong>Mechanics of Structures, Vol. 2</strong>, Charotar Publishers.</li>
        <li>S.S. Rattan, <strong>Strength of Material</strong>, 3rd Edition, McGraw-Hill.</li>
        <li>Pytel &amp; Singer, <strong>Strength of Materials</strong>, 4th Edition, Harper &amp; Row Publishers.</li>
        <li>L.S. Srinath, <strong>Advanced Mechanics of Solids</strong>, 3rd Edition, McGraw-Hill Education.</li>
        <li>Beer and Johnston, <strong>Mechanics of Materials</strong>, 7th Edition, McGraw-Hill India Pvt. Ltd.</li>
      </ul>

      <h3>Online resources</h3>
      <ul>
        <li>NPTEL course on "Strength of Materials" by Prof. Ramesh K and Prof. Hariprasad: <a href="https://nptel.ac.in/courses/112106319">nptel.ac.in/courses/112106319</a></li>
        <li>NPTEL course on "Strength of Materials" by Prof. M.S. Sivakumar: <a href="https://nptel.ac.in/courses/112106141">nptel.ac.in/courses/112106141</a></li>
        <li>NPTEL course on "Mechanics of Solids" by Prof. Priyanka Ghosh: <a href="https://nptel.ac.in/courses/105104160">nptel.ac.in/courses/105104160</a></li>
      </ul>
    `
  },
{
    id: "fluid-mechanics",
    semester: 3,
    code: "ME21005 · FLUID MECHANICS",
    title: "Fluid Mechanics",
    summary: "Fluid statics, kinematics, dynamics, and dimensional analysis — from Bernoulli's equation to pipe networks.",
    readTime: "8 min read",
    article: `
      <p>Fluid Mechanics (ME21005) is a Professional Core course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>
      <h3>Prerequisites</h3>
      <p>Nil.</p>
      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 3-0-0-3 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 36</p>
      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1 — Introduction</strong> (4 hrs): Fluids and continuum, properties of fluids, pressure and stress tensor, classification of fluids.</li>
        <li><strong>Unit 2 — Fluid Statics</strong> (6 hrs): Hydrostatic pressure, pressure variation in a static fluid, pressure measurement, forces on submerged surfaces, buoyancy and stability, fluids under rigid body motion.</li>
        <li><strong>Unit 3 — Fluid Kinematics</strong> (6 hrs): Lagrangian and Eulerian description, types of fluid flow, streamline, streakline and pathline, velocity field, acceleration in fluid flow, deformation of fluid elements, rotation and vorticity, continuity equation, stream function and velocity potential.</li>
        <li><strong>Unit 4 — Fluid Dynamics</strong> (16 hrs): Euler equation, Bernoulli's equation and its applications; Reynolds transport theorem — conservation of mass, linear and angular momentum; Stokes law of viscosity and Navier-Stokes equations — some exact solutions. Internal flows — pipe flow, friction factor, Moody's diagram, minor and major losses, pipe networks.</li>
        <li><strong>Unit 5 — Dimensional Analysis</strong> (4 hrs): Fundamental concepts, Buckingham π-theorem, model analysis and similarity.</li>
      </ul>
      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Identify fundamental fluid properties and statics principles.</li>
        <li>Understand fluid kinematics, dynamics, and flow regimes.</li>
        <li>Apply fluid flow principles in flow measurement devices and pipe systems.</li>
        <li>Analyze forces, losses, and applications of momentum and energy equations.</li>
        <li>Evaluate relevant fluid flow problems.</li>
      </ul>
      <h3>Text books &amp; reference books</h3>
      <ul>
        <li>S.K. Som, G. Biswas and S. Chakraborty, <strong>Introduction to Fluid Mechanics and Fluid Machines</strong>, Tata McGraw Hill.</li>
        <li>Cengel and Cimbala, <strong>Fluid Mechanics</strong>, Tata McGraw Hill.</li>
        <li>R.W. Fox, P.J. Pritchard and A.T. McDonald, <strong>Introduction to Fluid Mechanics</strong>, Wiley.</li>
        <li>Frank M. White, <strong>Fluid Mechanics</strong>, McGraw Hill.</li>
        <li>James E.A. John and William L. Haberman, <strong>Introduction to Fluid Mechanics</strong>, Prentice Hall.</li>
      </ul>
      <h3>Fluid Mechanics resources</h3>
      <h4>Major books followed in class</h4>
      <ul>
        <li><strong>Som and Biswas</strong> — for questions.</li>
        <li><strong>Cengel and Cimbala</strong> — for theory.</li>
        <li><strong>Kundu and Cohen</strong> — use only as a reference, not as your primary source of information.</li>
      </ul>
      <h4>Lecture playlists</h4>
      <p>The resources suggested here are ones you should start following right from the start of the semester — please don't attempt to study all of this the night before the exam. The entire syllabus is covered across these playlists, though you may have to dig around a little bit sometimes.</p>
      <ul>
        <li><strong><a href="https://www.youtube.com/playlist?list=PL3zvA_WajfGCmUQch2UbOTu3ofmuEcnba" target="_blank" rel="noopener noreferrer">Lectures on Fluid Mechanics by Dr. Suman Chakraborty</a></strong> — these lectures are amazing. Watch them and try to make your own notes. If your handwriting is really bad, <a href="https://drive.google.com/file/d/1MTk9tM-xiKZbutktEToZObGpDvK-0r-F/view?usp=drive_link" target="_blank" rel="noopener noreferrer">typed notes are available here</a>. Get them printed if you can, so you can annotate them.</li>
        <li><strong><a href="https://www.youtube.com/playlist?list=PLbMVogVj5nJTZJHsH6uLCO00I-ffGyBEm" target="_blank" rel="noopener noreferrer">Lectures by Dr. S.K. Som</a></strong> — good lectures too, but the video quality is poor. If you can tolerate that, go for it. <a href="https://drive.google.com/file/d/1Ypi2t5ev7VJ3xCcjN-eTFEoLRs00ofMA/view?usp=drive_link" target="_blank" rel="noopener noreferrer">Notes here</a> (incomplete).</li>
        <li><strong>Fluid Mechanics, by CPPMechEngTutorials</strong> — <a href="https://www.youtube.com/watch?v=clVwKynHpB0&list=PLZOZfX_TaWAGocs2k5QmTL44OKOl7rn34" target="_blank" rel="noopener noreferrer">Part I</a> and <a href="https://www.youtube.com/watch?v=kxhTMc8tyEo&list=PLZOZfX_TaWAE7uM59dIBr-rH73WTJCcp_" target="_blank" rel="noopener noreferrer">Part II</a>. If you like watching foreign lectures, these are great.</li>
        <li><strong><a href="https://nptel.ac.in/courses/112104118" target="_blank" rel="noopener noreferrer">NPTEL webcourse</a></strong> — if you prefer reading over watching lectures, you might like this one. A <a href="https://drive.google.com/file/d/1fCuU2cw-D4zWRJfmWJDoxexrd5Rrfqk9/view?usp=drive_link" target="_blank" rel="noopener noreferrer">PDF version of the same course</a> is also available.</li>
        <li><strong><a href="https://questions.examside.com/past-years/year-wise/gate/gate-me" target="_blank" rel="noopener noreferrer">GATE PYQs</a></strong></li>
      </ul>
      <h4>For those who just want to somehow pass the exam</h4>
      <ul>
        <li><strong><a href="https://www.youtube.com/playlist?list=PL9RcWoqXmzaLnlGN39w2-1jyFyI_ALVa3" target="_blank" rel="noopener noreferrer">GATE Academy by Umesh Dhande</a></strong> — he keeps things short and concise. Try to study fluid dynamics from Suman Chakraborty if you can — those lectures offer a much richer and deeper understanding than these videos.</li>
      </ul>
      <ul>
        <li><a href="https://drive.google.com/drive/folders/1MUK29ILgLREdN3JWorTL4ms_CDkPxvrh?usp=sharing" target="_blank" rel="noopener noreferrer">Tutorial sheets</a></li>
        <li><a href="https://drive.google.com/drive/folders/1klzi6pnFlOdWxrPEfXspyx69eselL0nr?usp=drive_link" target="_blank" rel="noopener noreferrer">Lecture slides</a></li>
      </ul>
      <h4>Fun stuff</h4>
      <p>Feel free to completely ignore this section. The content here is not for your exams; it's only so that you can feel the beauty of the subject that is fluid mechanics.</p>
      <ul>
        <li><strong>The classic National Committee for Fluid Mechanics Films (NCFMF)</strong> — they may feel a little old, but trust, they are beautifully made. <a href="https://www.youtube.com/watch?v=plkDAEx80bQ&list=PLfF--3o8i4r82vJ0kjCVYgqKgyVM5QwN0" target="_blank" rel="noopener noreferrer">YouTube playlist</a>, and the <a href="https://web.mit.edu/hml/ncfmf.html" target="_blank" rel="noopener noreferrer">official website</a> with all the relevant PDFs corresponding to the videos. Recommended starting films: Flow Visualization, Vorticity, Boundary Layer Control, Surface Tension, and Low Reynolds Number Flow.</li>
        <li><strong><a href="https://www.flowvis.org/" target="_blank" rel="noopener noreferrer">Flow Visualisation: A course on the physics and art of fluid flow</a></strong> — a nice resource for those who are in love with flow visualisation.</li>
        <li><strong><a href="https://learncheme.com/simulations/fluid-mechanics/" target="_blank" rel="noopener noreferrer">LearnChemE simulations</a></strong> — a nice place for FAFO. Feel free to mess around and get a feel of things. A major amount of topics from our syllabus have their simulations here. It's basic, but gets the job done.</li>
        <li><strong><a href="https://drive.google.com/file/d/1XCdcUnxieXj4lIVTSDCNLYk40bVw_n-w/view?usp=drive_link" target="_blank" rel="noopener noreferrer">Album of Fluid Motion</a></strong> — amazing pictures.</li>
      </ul>
    `
  },  {
    id: "applied-thermal-engineering",
    semester: 3,
    code: "ME21007 · THERMAL ENGINEERING",
    title: "Applied Thermal Engineering",
    summary: "Air-standard cycles, combustion, vapour power cycles, turbines, compressors, and refrigeration systems.",
    readTime: "10 min read",
    article: `
      <p>Applied Thermal Engineering (ME21007) is a Professional Core course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Engineering Thermodynamics.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 4-0-0-4 &nbsp;·&nbsp; <strong>Total instructional hours:</strong> 48</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1 — Air Standard Cycles</strong> (14 hrs): Ideal cycle, hot gas engine cycles, Otto, Diesel and dual cycles, Brayton cycle and its performance improvement techniques, aircraft engines.</li>
        <li><strong>Unit 2 — Fuels &amp; Combustion</strong> (4 hrs): Different types of IC engine fuels and their characteristics, combustion in SI and CI engines, air-fuel ratio, fuel thermochemistry, engine emission.</li>
        <li><strong>Unit 3 — Vapour Power Cycle</strong> (8 hrs): Ideal and actual vapour power cycles, reheat, regenerative and intercooling cycle, and cogeneration and combined cycle.</li>
        <li><strong>Unit 4 — Nozzles and Steam Turbines</strong> (8 hrs): Types and shapes of nozzles, isentropic and non-isentropic flow through nozzles, choking of nozzles, impulse and reaction steam turbines, velocity diagrams and performance.</li>
        <li><strong>Unit 5 — Reciprocating Compressors</strong> (5 hrs): Single stage and multistage air compressors, performance characteristics and improvement measures, different efficiency metrics, surging and stalling, slip.</li>
        <li><strong>Unit 6 — Refrigeration &amp; Air-Conditioning Systems</strong> (9 hrs): Vapour and gas refrigeration and heat pump cycles; properties of moist air, psychrometric chart, basic air conditioning processes.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>The source syllabus document does not list numbered course outcomes for this course separately — the entries under that heading in the original document are book references, which are included below under text books.</p>

      <h3>Text books &amp; reference books</h3>
      <ul>
        <li>Cengel and Boles, <strong>Thermodynamics: An Engineering Approach</strong>, 7th Edition, Tata McGraw Hill.</li>
        <li>Moran, Shapiro, Boettner and Bailey, <strong>Principles of Engineering Thermodynamics</strong>, 8th Edition, Wiley.</li>
        <li>P.K. Nag, <strong>Engineering Thermodynamics</strong>, 5th Edition, McGraw Hill.</li>
        <li>Boegnakke and Sonntag, <strong>Fundamentals of Thermodynamics</strong>, 7th Edition, Wiley.</li>
        <li>Rogers and Mayhew, <strong>Engineering Thermodynamics</strong>, 4th Edition, Pearson Education.</li>
      </ul>
    `
  },
  {
    id: "thermo-fluid-lab-1",
    semester: 3,
    code: "ME22001 · LAB · THERMO-FLUID",
    title: "Thermo-Fluid Lab-I",
    summary: "Nine hands-on experiments covering flow measurement, losses, viscosity, and IC engine performance.",
    readTime: "5 min read",
    article: `
      <p>Thermo-Fluid Lab-I (ME22001) is a Professional Core laboratory course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 0-0-3-1.5 &nbsp;·&nbsp; <strong>Total hours:</strong> 24 &nbsp;(the syllabus notes the number of experiments may vary)</p>

      <h3>Laboratory experiments</h3>
      <ul>
        <li><strong>Exp 1</strong> (3 hrs): Verification of Bernoulli's theorem.</li>
        <li><strong>Exp 2</strong> (3 hrs): Calibration of different flow meters.</li>
        <li><strong>Exp 3</strong> (3 hrs): Determination of the coefficient of discharge for rectangular and V-notches.</li>
        <li><strong>Exp 4</strong> (3 hrs): Determination of metacentric height of a floating body.</li>
        <li><strong>Exp 5</strong> (3 hrs): Determination of various losses in pipe flow.</li>
        <li><strong>Exp 6</strong> (3 hrs): Calibration of thermocouple.</li>
        <li><strong>Exp 7</strong> (2 hrs): Estimation of air-fuel ratio in a 4-stroke diesel/petrol engine.</li>
        <li><strong>Exp 8</strong> (2 hrs): Determination of volumetric efficiency of a two-stage reciprocating air compressor.</li>
        <li><strong>Exp 9</strong> (2 hrs): Determination of viscosity of liquids.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Correlate Bernoulli's theorem with its practical implications and validation.</li>
        <li>Understand and calibrate flow and temperature measurement devices, and analyse their performance characteristics.</li>
        <li>Correlate theoretical knowledge on pipe losses, equilibrium of floating bodies, viscosity, and estimation of metacentric height.</li>
        <li>Understand and analyse the working principles and performance parameters of IC engines and reciprocating air compressors.</li>
      </ul>
    `
  },
  {
    id: "machine-drawing-lab",
    semester: 3,
    code: "ME22003 · LAB · MACHINE DRAWING",
    title: "Machine Drawing Lab",
    summary: "Twelve experiments moving from manual orthographic drawing to full 3D CAD modelling and assembly.",
    readTime: "6 min read",
    article: `
      <p>Machine Drawing Lab (ME22003) is a Professional Core laboratory course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Engineering Drawing / Engineering Graphics.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 0-0-3-1.5 &nbsp;·&nbsp; <strong>Total hours:</strong> 24</p>

      <h3>Laboratory experiments</h3>
      <ul>
        <li><strong>Exp 1</strong> (2 hrs): Orthographic projection of machine components (first-angle projection) on drawing sheet with proper dimensioning.</li>
        <li><strong>Exp 2</strong> (2 hrs): Sectional views (full, half and offset sections) of simple machine parts on drawing sheet.</li>
        <li><strong>Exp 3</strong> (2 hrs): Detailed drawing of standard machine elements (bolt, nut, key, shaft coupling) on drawing sheet.</li>
        <li><strong>Exp 4</strong> (2 hrs): Assembly drawing from given part details with bill of materials (BOM) on drawing sheet.</li>
        <li><strong>Exp 5</strong> (2 hrs): Introduction to AutoCAD/CATIA/SolidWorks: 2D drafting commands, layers, dimensioning and plotting.</li>
        <li><strong>Exp 6</strong> (2 hrs): Creation of detailed 2D part drawings with tolerances and surface finish symbols using CAD software.</li>
        <li><strong>Exp 7</strong> (2 hrs): 3D solid modeling of simple machine components (shaft, flange, bracket) using solid modeling software.</li>
        <li><strong>Exp 8</strong> (2 hrs): Assembly modeling of multiple components and generation of exploded view.</li>
        <li><strong>Exp 9</strong> (2 hrs): Generation of orthographic views and sectional views from 3D models.</li>
        <li><strong>Exp 10</strong> (2 hrs): Preparation of assembly drawing with automatic bill of materials (BOM) using CAD software.</li>
        <li><strong>Exp 11</strong> (2 hrs): Modeling and drafting of a machine element assembly (e.g., coupling or bearing housing) using CAD software.</li>
        <li><strong>Exp 12</strong> (2 hrs): Complete modeling, assembly and production drawing generation of a small mechanical system using CAD software.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to:</p>
      <ul>
        <li>Apply engineering drawing standards and conventions in preparing working drawings.</li>
        <li>Prepare orthographic and sectional drawings of machine components.</li>
        <li>Develop assembly drawings with bill of materials (BOM).</li>
        <li>Create 2D drafting and 3D solid models using CAD software (AutoCAD/CATIA/SolidWorks).</li>
        <li>Generate production-ready drawings from 3D models with tolerances and surface finish symbols.</li>
      </ul>

      <h3>Text books &amp; reference books</h3>
      <ul>
        <li>N.D. Bhatt and V.M. Panchal, <strong>Machine Drawing</strong>, 48th Edition, Charotar Publishing House Pvt. Ltd., 2019.</li>
        <li>K.L. Narayana, P. Kannaiah, and K. Venkata Reddy, <strong>Machine Drawing</strong>, 3rd Edition, New Age International (P) Ltd., 2017.</li>
        <li>P.S. Gill, <strong>Machine Drawing</strong>, Revised Edition, S.K. Kataria &amp; Sons, 2012.</li>
        <li>Bureau of Indian Standards, IS 696: Engineering Drawing Practice and relevant IS/ISO standards on dimensioning and tolerancing, BIS.</li>
        <li>International Organization for Standardization, ISO 128: Technical Drawings — General Principles of Presentation and related ISO standards.</li>
      </ul>

      <h3>Online resources</h3>
      <ul>
        <li>NPTEL, "Engineering Drawing and Computer Graphics," IIT Kharagpur — <a href="https://onlinecourses.nptel.ac.in/noc21_me125/preview">onlinecourses.nptel.ac.in/noc21_me125/preview</a></li>
        <li>NPTEL, "Engineering Graphics and Design," IIT Delhi — <a href="https://onlinecourses.nptel.ac.in/noc21_me128/preview">onlinecourses.nptel.ac.in/noc21_me128/preview</a></li>
        <li>NPTEL, "Engineering Drawing," IIT Guwahati — <a href="https://nptel.ac.in/courses/112103019">nptel.ac.in/courses/112103019</a></li>
        <li>NPTEL/SWAYAM, "Computer Aided Design and Manufacturing (CAD/CAM)" — <a href="https://onlinecourses.swayam2.ac.in/nou25_me10/preview">onlinecourses.swayam2.ac.in/nou25_me10/preview</a></li>
        <li>Autodesk, "AutoCAD Learning Resources" — <a href="https://www.autodesk.com/learning">autodesk.com/learning</a></li>
        <li>Dassault Systèmes, "SOLIDWORKS Training" — <a href="https://www.solidworks.com/sw/learning.htm">solidworks.com/sw/learning.htm</a></li>
        <li>Dassault Systèmes, "CATIA Resources" — <a href="https://www.3ds.com/products-services/catia/resources/">3ds.com/products-services/catia/resources</a></li>
      </ul>
    `
  },
  {
    id: "soft-skill-development",
    semester: 3,
    code: "ME22005 · LAB · SOFT SKILLS",
    title: "Soft Skill Development",
    summary: "Ten units of applied communication, teamwork, and employability skills for professional readiness.",
    readTime: "5 min read",
    article: `
      <p>Soft Skill Development (ME22005) is a Professional Lab course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Not applicable.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 0-0-3-1 &nbsp;·&nbsp; <strong>Total hours:</strong> 32</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1</strong> (3 hrs): Communication Skills.</li>
        <li><strong>Unit 2</strong> (3 hrs): Spoken English and Accent Neutralization Skills.</li>
        <li><strong>Unit 3</strong> (3 hrs): Public Speaking and Presentation Skills.</li>
        <li><strong>Unit 4</strong> (3 hrs): Interpersonal Skills.</li>
        <li><strong>Unit 5</strong> (3 hrs): Group Discussion and Teamwork Skills.</li>
        <li><strong>Unit 6</strong> (3 hrs): Leadership Development Skills.</li>
        <li><strong>Unit 7</strong> (3 hrs): Interview and Employability Skills.</li>
        <li><strong>Unit 8</strong> (3 hrs): Business Etiquette Skills.</li>
        <li><strong>Unit 9</strong> (4 hrs): Career Readiness.</li>
        <li><strong>Unit 10</strong> (4 hrs): Comprehensive Laboratory Assessment.</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to possess the requisite soft skills to become a successful professional.</p>

      <h3>Text books &amp; reference books</h3>
      <p>Not applicable — none listed in the syllabus for this course.</p>
    `
  },
  {
    id: "diy-lab",
    semester: 3,
    code: "ME22007 · LAB · DIY",
    title: "Do-It-Yourself Lab",
    summary: "Hands-on fabrication, robotics, Arduino, and IoT projects culminating in a final DIY project.",
    readTime: "5 min read",
    article: `
      <p>Do-It-Yourself Lab (ME22007) is a Professional Lab course for B.Tech (Mechanical Engineering) students, taken in the third semester.</p>

      <h3>Prerequisites</h3>
      <p>Not applicable.</p>

      <h3>Course structure</h3>
      <p><strong>L-T-P-C:</strong> 0-0-3-1.5 &nbsp;·&nbsp; <strong>Total hours:</strong> 33</p>

      <h3>Unit-wise syllabus</h3>
      <ul>
        <li><strong>Unit 1</strong> (3 hrs): Introduction &amp; Safety Orientation.</li>
        <li><strong>Unit 2</strong> (3 hrs): Mechanical Do-it-Yourself (DIY) Fabrication.</li>
        <li><strong>Unit 3</strong> (3 hrs): Robotics &amp; Automation Projects.</li>
        <li><strong>Unit 4</strong> (3 hrs): Arduino-Based Projects.</li>
        <li><strong>Unit 5</strong> (3 hrs): IoT and Smart Systems (Advanced DIY).</li>
        <li><strong>Unit 6</strong> (6 hrs): Engineering Problem-Solving Projects.</li>
        <li><strong>Unit 7</strong> (6 hrs): Documentation &amp; Presentation.</li>
        <li><strong>Unit 8</strong> (6 hrs): Final DIY Project (Pinnacle).</li>
      </ul>

      <h3>Course outcomes</h3>
      <p>After completion of the course, students will be able to possess the requisite skills to practice and implement engineering know-hows in solving real-life problems.</p>

      <h3>Text books &amp; reference books</h3>
      <p>Not applicable — none listed in the syllabus for this course.</p>
    `
  }

  /* ============================================================
     SEMESTERS 4–8
     No subjects yet. Add subject blocks the same way as above —
     just set "semester" to 4, 5, 6, 7, or 8 — and they'll appear
     under the matching semester automatically. No changes to
     index.html or article.html are needed.
     ============================================================ */
];
