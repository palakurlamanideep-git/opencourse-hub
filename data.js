// Course index. Every entry links to a real, free university course page.
const COURSES = [
  // ---- Computer Science ----
  {
    title: "Introduction to Computer Science and Programming in Python",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Intro",
    desc: "First programming course for students with little or no coding experience. Lecture videos, assignments and exams.",
    url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    tags: ["python", "programming", "beginner"]
  },
  {
    title: "Introduction to Computational Thinking and Data Science",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Intro",
    desc: "Second half of MIT's programming sequence: data analysis, simulation, plotting and a little machine learning.",
    url: "https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/",
    tags: ["python", "data science", "statistics"]
  },
  {
    title: "Introduction to Algorithms",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Design and analysis of algorithms: sorting, hashing, graphs, shortest paths and dynamic programming.",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    tags: ["algorithms", "data structures"]
  },
  {
    title: "Design and Analysis of Algorithms",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Advanced",
    desc: "The harder algorithms course: network flow, linear programming, NP-completeness and approximation.",
    url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/",
    tags: ["algorithms", "theory"]
  },
  {
    title: "Mathematics for Computer Science",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intro",
    desc: "Proofs, sets, graphs, number theory and probability, written for computer science students.",
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    tags: ["discrete math", "proofs", "probability"]
  },
  {
    title: "Artificial Intelligence",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Search, games, constraint problems, machine learning and neural nets, with classic MIT lectures.",
    url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
    tags: ["ai", "machine learning", "search"]
  },
  {
    title: "Computer System Engineering",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Advanced",
    desc: "How real systems work: operating systems, networks, naming, reliability and security.",
    url: "https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/",
    tags: ["systems", "networking", "security"]
  },
  {
    title: "Distributed Computer Systems Engineering",
    provider: "MIT OpenCourseWare",
    topic: "Computer Science",
    level: "Advanced",
    desc: "Distributed systems basics: naming, replication, caching, fault tolerance and security, with labs and a project.",
    url: "https://ocw.mit.edu/courses/6-824-distributed-computer-systems-engineering-spring-2006/",
    tags: ["systems", "networking", "fault tolerance"]
  },
  {
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard",
    topic: "Computer Science",
    level: "Intro",
    desc: "Harvard's flagship intro course. C, Python, SQL, web, with graded problem sets you can submit free.",
    url: "https://cs50.harvard.edu/x/",
    tags: ["c", "python", "web", "beginner"]
  },
  {
    title: "CS50's Introduction to Artificial Intelligence with Python",
    provider: "Harvard",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Graph search, logic, probability and reinforcement learning, all in Python projects.",
    url: "https://cs50.harvard.edu/ai/",
    tags: ["ai", "python", "machine learning"]
  },
  {
    title: "The Odin Project: Full Stack Path",
    provider: "The Odin Project",
    topic: "Computer Science",
    level: "Intro",
    desc: "Free, project-based web development curriculum: HTML, CSS, JavaScript, Node and React.",
    url: "https://www.theodinproject.com/paths",
    tags: ["web", "javascript", "beginner"]
  },
  {
    title: "freeCodeCamp Curriculum",
    provider: "freeCodeCamp",
    topic: "Computer Science",
    level: "Intro",
    desc: "Thousands of hours of interactive coding lessons and certifications, free and browser-based.",
    url: "https://www.freecodecamp.org/learn",
    tags: ["web", "python", "beginner", "certificate"]
  },

  // ---- Mathematics ----
  {
    title: "Single Variable Calculus",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intro",
    desc: "Full calculus I course with video lectures, recitations and worked exam solutions.",
    url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    tags: ["calculus", "derivatives", "integrals"]
  },
  {
    title: "Multivariable Calculus",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intermediate",
    desc: "Vectors, partial derivatives, multiple integrals and vector calculus, with video lectures.",
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    tags: ["calculus", "vectors"]
  },
  {
    title: "Differential Equations",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intermediate",
    desc: "First-order ODEs, linear systems, Fourier series and Laplace transforms, with applications.",
    url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
    tags: ["equations", "fourier", "laplace"]
  },
  {
    title: "Linear Algebra",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intro",
    desc: "Gilbert Strang's well-known course: matrices, vector spaces, eigenvalues and least squares.",
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    tags: ["linear algebra", "matrices"]
  },
  {
    title: "Introduction to Probability and Statistics",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intro",
    desc: "Probability models, random variables, Bayesian inference and confidence intervals.",
    url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
    tags: ["probability", "statistics", "data"]
  },
  {
    title: "Khan Academy: Math",
    provider: "Khan Academy",
    topic: "Mathematics",
    level: "Intro",
    desc: "Free practice-led math from arithmetic to calculus and linear algebra, with hints and progress.",
    url: "https://www.khanacademy.org/math",
    tags: ["practice", "arithmetic", "calculus"]
  },
  {
    title: "Calculus Made Easy",
    provider: "OpenStax",
    topic: "Mathematics",
    level: "Intro",
    desc: "Free open textbook for calculus I to III, with examples and exercises.",
    url: "https://openstax.org/details/books/calculus-volume-1",
    tags: ["textbook", "calculus"]
  },

  // ---- Physics ----
  {
    title: "Classical Mechanics",
    provider: "MIT OpenCourseWare",
    topic: "Physics",
    level: "Intro",
    desc: "Newtonian mechanics with video lectures and the famous MIT physics demonstrations.",
    url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
    tags: ["mechanics", "newton", "physics i"]
  },
  {
    title: "Electricity and Magnetism",
    provider: "MIT OpenCourseWare",
    topic: "Physics",
    level: "Intro",
    desc: "Fields, circuits, induction and Maxwell's equations, with video lectures and problem sets.",
    url: "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/",
    tags: ["electromagnetism", "circuits"]
  },
  {
    title: "Vibrations and Waves",
    provider: "MIT OpenCourseWare",
    topic: "Physics",
    level: "Intermediate",
    desc: "Oscillators, sound, optics and interference, with lab demonstrations on video.",
    url: "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
    tags: ["waves", "optics", "physics iii"]
  },
  {
    title: "Quantum Physics I",
    provider: "MIT OpenCourseWare",
    topic: "Physics",
    level: "Advanced",
    desc: "Wave functions, the Schrödinger equation and quantum states, with recorded lectures.",
    url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/",
    tags: ["quantum", "mechanics"]
  },
  {
    title: "Fundamentals of Physics",
    provider: "Open Yale Courses",
    topic: "Physics",
    level: "Intro",
    desc: "Yale's full introductory physics sequence: mechanics, fluids, heat and electromagnetism.",
    url: "https://oyc.yale.edu/physics/phys-201",
    tags: ["mechanics", "thermodynamics", "yale"]
  },

  // ---- Biology, Chemistry, Medicine ----
  {
    title: "Introductory Biology",
    provider: "MIT OpenCourseWare",
    topic: "Biology",
    level: "Intro",
    desc: "Biochemistry, genetics, molecular biology and cell biology, with video lectures.",
    url: "https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/",
    tags: ["genetics", "cells", "biochemistry"]
  },
  {
    title: "Principles of Chemical Science",
    provider: "MIT OpenCourseWare",
    topic: "Chemistry",
    level: "Intro",
    desc: "Atomic structure, bonding, thermodynamics and acid-base chemistry, with video lectures.",
    url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    tags: ["chemistry", "bonding", "thermodynamics"]
  },
  {
    title: "Introduction to Solid State Chemistry",
    provider: "MIT OpenCourseWare",
    topic: "Chemistry",
    level: "Intro",
    desc: "Chemistry through materials: crystals, defects, electronic structure and batteries.",
    url: "https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/",
    tags: ["chemistry", "materials"]
  },
  {
    title: "Introduction to Psychology",
    provider: "Open Yale Courses",
    topic: "Psychology",
    level: "Intro",
    desc: "Yale's popular course on the brain, perception, memory, emotion and mental health.",
    url: "https://oyc.yale.edu/introduction-psychology",
    tags: ["psychology", "brain", "behaviour"]
  },

  // ---- Economics and Finance ----
  {
    title: "Principles of Microeconomics",
    provider: "MIT OpenCourseWare",
    topic: "Economics",
    level: "Intro",
    desc: "Supply and demand, markets, consumer choice and competition, with video lectures.",
    url: "https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/",
    tags: ["economics", "markets"]
  },
  {
    title: "Principles of Macroeconomics",
    provider: "MIT OpenCourseWare",
    topic: "Economics",
    level: "Intro",
    desc: "Growth, inflation, unemployment and monetary policy, with real-world case studies.",
    url: "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/",
    tags: ["economics", "policy", "growth"]
  },
  {
    title: "Strategy and Information",
    provider: "MIT OpenCourseWare",
    topic: "Economics",
    level: "Advanced",
    desc: "Game theory for economics: Nash equilibrium, signalling, bargaining and auctions, with problem sets.",
    url: "https://ocw.mit.edu/courses/14-16-strategy-and-information-spring-2016/",
    tags: ["game theory", "economics"]
  },
  {
    title: "Finance Theory I",
    provider: "MIT OpenCourseWare",
    topic: "Economics",
    level: "Intermediate",
    desc: "Present value, risk and return, portfolio choice and option pricing, with video lectures.",
    url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/",
    tags: ["finance", "investing", "risk"]
  },
  {
    title: "Financial Markets",
    provider: "Open Yale Courses",
    topic: "Economics",
    level: "Intro",
    desc: "Robert Shiller on risk, insurance, stocks, bonds and the behaviour of markets.",
    url: "https://oyc.yale.edu/economics/econ-252",
    tags: ["finance", "markets", "shiller"]
  },

  // ---- Engineering ----
  {
    title: "Circuits and Electronics",
    provider: "MIT OpenCourseWare",
    topic: "Engineering",
    level: "Intro",
    desc: "Circuit analysis, amplifiers and digital logic, with video lectures and labs.",
    url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
    tags: ["electronics", "circuits"]
  },
  {
    title: "Engineering Dynamics",
    provider: "MIT OpenCourseWare",
    topic: "Engineering",
    level: "Intermediate",
    desc: "Kinematics, Newton's laws, work-energy and momentum for machine design.",
    url: "https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/",
    tags: ["mechanics", "dynamics", "design"]
  },
  {
    title: "Design and Manufacturing I",
    provider: "MIT OpenCourseWare",
    topic: "Engineering",
    level: "Intermediate",
    desc: "How to design and build machines: materials, structures, manufacturing and team projects.",
    url: "https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/",
    tags: ["design", "manufacturing", "projects"]
  },

  // ---- Humanities ----
  {
    title: "Problems of Philosophy",
    provider: "MIT OpenCourseWare",
    topic: "Humanities",
    level: "Intro",
    desc: "Free will, personal identity, the mind and the existence of God, with recorded seminars.",
    url: "https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/",
    tags: ["philosophy", "ethics", "mind"]
  },
  {
    title: "Reading Poetry",
    provider: "MIT OpenCourseWare",
    topic: "Humanities",
    level: "Intro",
    desc: "How poems work: form, voice, image and rhythm, from Shakespeare to modern poets.",
    url: "https://ocw.mit.edu/courses/21l-004-reading-poetry-spring-2018/",
    tags: ["literature", "poetry", "writing"]
  },
  {
    title: "How Culture Works",
    provider: "MIT OpenCourseWare",
    topic: "Humanities",
    level: "Intro",
    desc: "Anthropology of culture: ritual, identity, exchange and how societies make meaning.",
    url: "https://ocw.mit.edu/courses/21a-01-how-culture-works-fall-2019/",
    tags: ["anthropology", "society"]
  },
  {
    title: "Paradox and Infinity",
    provider: "MIT OpenCourseWare",
    topic: "Humanities",
    level: "Intermediate",
    desc: "Infinity, truth, time and identity through mathematical logic, with lectures.",
    url: "https://ocw.mit.edu/courses/24-118-paradox-and-infinity-spring-2019/",
    tags: ["logic", "philosophy", "infinity"]
  },
  {
    title: "OpenStax: World History",
    provider: "OpenStax",
    topic: "Humanities",
    level: "Intro",
    desc: "Free college world history textbook from prehistory to the modern era.",
    url: "https://openstax.org/details/books/world-history-volume-1",
    tags: ["textbook", "history"]
  },
  {
    title: "OpenStax: Introduction to Sociology",
    provider: "OpenStax",
    topic: "Humanities",
    level: "Intro",
    desc: "Free textbook on culture, inequality, institutions and social change.",
    url: "https://openstax.org/details/books/introduction-sociology-3e",
    tags: ["textbook", "society"]
  },

  // ---- Data Science and Machine Learning (Coursera, Stanford, Google, MIT, freeCodeCamp) ----
  {
    title: "Machine Learning",
    provider: "Coursera",
    topic: "Data Science",
    level: "Intermediate",
    desc: "Andrew Ng's classic course: supervised learning, neural networks and practical advice for building models.",
    url: "https://www.coursera.org/learn/machine-learning",
    tags: ["ai", "ml", "andrew ng", "python"]
  },
  {
    title: "Machine Learning with Python (IBM)",
    provider: "Coursera",
    topic: "Data Science",
    level: "Intermediate",
    desc: "Learn regression, classification and clustering with scikit-learn and Python. Free to audit.",
    url: "https://www.coursera.org/learn/machine-learning-with-python",
    tags: ["ml", "python", "ibm"]
  },
  {
    title: "Python for Data Science, AI and Development",
    provider: "Coursera",
    topic: "Data Science",
    level: "Intro",
    desc: "Start Python from zero and use it for data analysis, web data and simple machine learning.",
    url: "https://www.coursera.org/learn/python-for-applied-data-science-ai",
    tags: ["python", "data", "numpy", "pandas"]
  },
  {
    title: "Mathematics for Machine Learning: Linear Algebra",
    provider: "Coursera",
    topic: "Mathematics",
    level: "Intro",
    desc: "Vectors, matrices and eigenvalues with the machine learning uses in mind.",
    url: "https://www.coursera.org/learn/mathematics-for-machine-learning-linear-algebra",
    tags: ["linear algebra", "ml", "matrices"]
  },
  {
    title: "CS229: Machine Learning",
    provider: "Stanford Online",
    topic: "Data Science",
    level: "Advanced",
    desc: "Stanford's full machine learning course: theory, supervised and unsupervised learning, notes and problem sets.",
    url: "https://cs229.stanford.edu/",
    tags: ["ml", "ai", "statistics", "stanford"]
  },
  {
    title: "CS224N: Natural Language Processing with Deep Learning",
    provider: "Stanford Online",
    topic: "Data Science",
    level: "Advanced",
    desc: "How computers understand text: word vectors, attention, transformers and language models.",
    url: "https://web.stanford.edu/class/cs224n/",
    tags: ["nlp", "deep learning", "transformers", "ai"]
  },
  {
    title: "CS231n: Deep Learning for Computer Vision",
    provider: "Stanford Online",
    topic: "Data Science",
    level: "Advanced",
    desc: "Convolutional networks, image classification and detection, with lecture notes and assignments.",
    url: "https://cs231n.stanford.edu/",
    tags: ["deep learning", "vision", "cnn", "ai"]
  },
  {
    title: "Machine Learning Crash Course",
    provider: "Google",
    topic: "Data Science",
    level: "Intro",
    desc: "Google's free course with videos, interactive lessons and notebooks: regression, classification, neural nets.",
    url: "https://developers.google.com/machine-learning/crash-course",
    tags: ["ml", "google", "tensorflow"]
  },
  {
    title: "Introduction to Machine Learning",
    provider: "MIT OpenCourseWare",
    topic: "Data Science",
    level: "Intermediate",
    desc: "MIT 6.036: regression, classification, neural networks, reinforcement learning and deep learning basics.",
    url: "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/",
    tags: ["ml", "ai", "python"]
  },
  {
    title: "Data Analysis with Python",
    provider: "freeCodeCamp",
    topic: "Data Science",
    level: "Intermediate",
    desc: "Hands-on certification path: NumPy, Pandas, data cleaning and data visualisation.",
    url: "https://www.freecodecamp.org/learn/data-analysis-with-python/",
    tags: ["python", "pandas", "data", "certificate"]
  },
  {
    title: "Machine Learning with Python",
    provider: "freeCodeCamp",
    topic: "Data Science",
    level: "Intermediate",
    desc: "Build and evaluate models with TensorFlow: regression, neural networks and image classification.",
    url: "https://www.freecodecamp.org/learn/machine-learning-with-python/",
    tags: ["ml", "tensorflow", "python", "certificate"]
  },
  {
    title: "Data Science with Python on Kaggle Learn",
    provider: "Kaggle",
    topic: "Data Science",
    level: "Intro",
    desc: "Short, practical courses with browser notebooks: Python, Pandas, data cleaning and data visualisation.",
    url: "https://www.kaggle.com/learn",
    tags: ["data", "pandas", "notebooks", "practice"]
  },

  // ---- Computer Science (more providers) ----
  {
    title: "CS50's Introduction to Programming with Python",
    provider: "edX",
    topic: "Computer Science",
    level: "Intro",
    desc: "Harvard's Python course on edX: functions, files, libraries, testing and a final project.",
    url: "https://www.edx.org/learn/python/harvard-university-cs50-s-introduction-to-programming-with-python",
    tags: ["python", "programming", "beginner", "harvard"]
  },
  {
    title: "CS50's Web Programming with Python and JavaScript",
    provider: "Harvard",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Build web apps with Django, SQL, JavaScript and React, and ship a project of your own.",
    url: "https://cs50.harvard.edu/web/",
    tags: ["web", "django", "javascript", "react"]
  },
  {
    title: "CS50's Introduction to Databases with SQL",
    provider: "Harvard",
    topic: "Computer Science",
    level: "Intro",
    desc: "Learn to design and query relational databases with SQL, from simple SELECT to indexing.",
    url: "https://cs50.harvard.edu/sql/",
    tags: ["sql", "databases", "data"]
  },
  {
    title: "CS50's Introduction to Game Development",
    provider: "Harvard",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Make 2D and 3D games with Lua, Love2D and Unity, covering graphics, sound and input.",
    url: "https://cs50.harvard.edu/games/",
    tags: ["games", "lua", "unity", "projects"]
  },
  {
    title: "Algorithms, Part I",
    provider: "Coursera",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Princeton's algorithms course: sorting, searching, graphs and data structures, with Java coding.",
    url: "https://www.coursera.org/learn/algorithms-part1",
    tags: ["algorithms", "data structures", "java"]
  },
  {
    title: "Algorithms, Part II",
    provider: "Coursera",
    topic: "Computer Science",
    level: "Advanced",
    desc: "The second half: weighted graphs, shortest paths, hashing, tries and string sort, in Java.",
    url: "https://www.coursera.org/learn/algorithms-part2",
    tags: ["algorithms", "graphs", "java"]
  },
  {
    title: "Python for Everybody",
    provider: "Coursera",
    topic: "Computer Science",
    level: "Intro",
    desc: "Beginner Python course from Michigan: variables, loops, functions, files and web APIs.",
    url: "https://www.coursera.org/learn/python",
    tags: ["python", "beginner", "programming"]
  },
  {
    title: "HTML, CSS and JavaScript for Web Developers",
    provider: "Coursera",
    topic: "Computer Science",
    level: "Intro",
    desc: "Start building web pages: HTML structure, CSS layout, responsive design and JavaScript basics.",
    url: "https://www.coursera.org/learn/html",
    tags: ["web", "html", "css", "javascript", "beginner"]
  },
  {
    title: "Scientific Computing with Python",
    provider: "freeCodeCamp",
    topic: "Computer Science",
    level: "Intro",
    desc: "Learn Python by building small projects: algorithms, data structures and a final certification.",
    url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
    tags: ["python", "algorithms", "certificate"]
  },
  {
    title: "CS106A: Programming Methodology",
    provider: "Stanford Online",
    topic: "Computer Science",
    level: "Intro",
    desc: "Stanford's first programming course in Java and Python: loops, methods, arrays and problem solving.",
    url: "https://web.stanford.edu/class/cs106a/",
    tags: ["python", "java", "beginner", "stanford"]
  },
  {
    title: "CS106B: Programming Abstractions",
    provider: "Stanford Online",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Recursion, data structures, algorithm analysis and C++ for problem solving.",
    url: "https://web.stanford.edu/class/cs106b/",
    tags: ["c++", "data structures", "recursion"]
  },
  {
    title: "CS193P: Developing Applications with iOS",
    provider: "Stanford Online",
    topic: "Computer Science",
    level: "Intermediate",
    desc: "Build iPhone apps with SwiftUI: views, state, animations and testable code.",
    url: "https://web.stanford.edu/class/cs193p/",
    tags: ["ios", "swift", "apps", "iphone"]
  },
  {
    title: "Google's Python Class",
    provider: "Google",
    topic: "Computer Science",
    level: "Intro",
    desc: "Short free Python lessons and videos for people who already know a little programming.",
    url: "https://developers.google.com/edu/python",
    tags: ["python", "strings", "files", "beginner"]
  },
  {
    title: "GitHub Skills",
    provider: "GitHub",
    topic: "Computer Science",
    level: "Intro",
    desc: "Hands-on GitHub courses that run in a real repository: pull requests, actions and pages.",
    url: "https://skills.github.com/",
    tags: ["git", "github", "web", "projects"]
  },
  {
    title: "Computer Science",
    provider: "Khan Academy",
    topic: "Computer Science",
    level: "Intro",
    desc: "Algorithms, cryptography and information theory explained with interactive lessons.",
    url: "https://www.khanacademy.org/computing/computer-science",
    tags: ["algorithms", "cryptography", "theory"]
  },
  {
    title: "Computer Programming",
    provider: "Khan Academy",
    topic: "Computer Science",
    level: "Intro",
    desc: "Learn to code with drawing, animation and games in the browser. No setup needed.",
    url: "https://www.khanacademy.org/computing/computer-programming",
    tags: ["javascript", "web", "beginner", "games"]
  },
  {
    title: "Optimization Methods in Management Science",
    provider: "MIT OpenCourseWare",
    topic: "Mathematics",
    level: "Intermediate",
    desc: "Linear programming, network models, integer programs and decision analysis for real problems.",
    url: "https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/",
    tags: ["optimization", "linear programming", "mathematics"]
  },

  // ---- Science (Khan Academy, Open Yale, OpenStax) ----
  {
    title: "Biology",
    provider: "Khan Academy",
    topic: "Biology",
    level: "Intro",
    desc: "From cells and photosynthesis to genetics, evolution and human body systems.",
    url: "https://www.khanacademy.org/science/biology",
    tags: ["cells", "genetics", "evolution", "practice"]
  },
  {
    title: "Health and Medicine",
    provider: "Khan Academy",
    topic: "Biology",
    level: "Intro",
    desc: "Human anatomy and body systems, plus the basics of medicine and infectious disease.",
    url: "https://www.khanacademy.org/science/health-and-medicine",
    tags: ["anatomy", "medicine", "health"]
  },
  {
    title: "Chemistry",
    provider: "Khan Academy",
    topic: "Chemistry",
    level: "Intro",
    desc: "Atoms, bonding, reactions, acids and bases, with practice questions and worked examples.",
    url: "https://www.khanacademy.org/science/chemistry",
    tags: ["atoms", "bonding", "reactions", "practice"]
  },
  {
    title: "Physics",
    provider: "Khan Academy",
    topic: "Physics",
    level: "Intro",
    desc: "Motion, forces, energy, waves and circuits, explained with videos and practice.",
    url: "https://www.khanacademy.org/science/physics",
    tags: ["mechanics", "energy", "waves", "circuits"]
  },
  {
    title: "Principles of Evolution, Ecology and Behavior",
    provider: "Open Yale Courses",
    topic: "Biology",
    level: "Intro",
    desc: "Yale's introduction to how life evolves, interacts and behaves, with full video lectures.",
    url: "https://oyc.yale.edu/ecology-and-evolutionary-biology/eeb-122",
    tags: ["evolution", "ecology", "behaviour", "yale"]
  },
  {
    title: "Frontiers and Controversies in Astrophysics",
    provider: "Open Yale Courses",
    topic: "Physics",
    level: "Intro",
    desc: "Black holes, exoplanets and cosmology: how astronomers find and explain them.",
    url: "https://oyc.yale.edu/astronomy/astr-160",
    tags: ["astronomy", "black holes", "cosmology"]
  },
  {
    title: "Fundamentals of Physics II",
    provider: "Open Yale Courses",
    topic: "Physics",
    level: "Intermediate",
    desc: "Electricity, magnetism, circuits, optics and quantum physics, with full video lectures.",
    url: "https://oyc.yale.edu/physics/phys-200",
    tags: ["electromagnetism", "optics", "quantum"]
  },
  {
    title: "Freshman Organic Chemistry I",
    provider: "Open Yale Courses",
    topic: "Chemistry",
    level: "Intro",
    desc: "Bonding, structure, reactions and mechanisms in organic chemistry, with recorded lectures.",
    url: "https://oyc.yale.edu/chemistry/chem-125a",
    tags: ["organic chemistry", "molecules", "reactions"]
  },
  {
    title: "OpenStax: Biology 2e",
    provider: "OpenStax",
    topic: "Biology",
    level: "Intro",
    desc: "Free college biology textbook: cells, genetics, evolution, ecology and body systems.",
    url: "https://openstax.org/details/books/biology-2e",
    tags: ["textbook", "cells", "genetics"]
  },

  // ---- More Mathematics, Economics, Psychology, Humanities ----
  {
    title: "Statistics and Probability",
    provider: "Khan Academy",
    topic: "Mathematics",
    level: "Intro",
    desc: "Data displays, probability, sampling, confidence intervals and hypothesis tests, with practice.",
    url: "https://www.khanacademy.org/math/statistics-probability",
    tags: ["statistics", "probability", "data", "practice"]
  },
  {
    title: "Microeconomics",
    provider: "Khan Academy",
    topic: "Economics",
    level: "Intro",
    desc: "Supply and demand, elasticity, market failure and firm behaviour, with practice questions.",
    url: "https://www.khanacademy.org/economics-finance-domain/microeconomics",
    tags: ["economics", "markets", "practice"]
  },
  {
    title: "Macroeconomics",
    provider: "Khan Academy",
    topic: "Economics",
    level: "Intro",
    desc: "GDP, inflation, unemployment, money and fiscal policy, explained with current examples.",
    url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics",
    tags: ["economics", "inflation", "policy", "practice"]
  },
  {
    title: "OpenStax: Principles of Economics 3e",
    provider: "OpenStax",
    topic: "Economics",
    level: "Intro",
    desc: "Free textbook covering both microeconomics and macroeconomics with real-world cases.",
    url: "https://openstax.org/details/books/principles-economics-3e",
    tags: ["textbook", "economics", "microeconomics", "macroeconomics"]
  },
  {
    title: "Learning How to Learn",
    provider: "Coursera",
    topic: "Psychology",
    level: "Intro",
    desc: "Practical study skills from a professor and a learning expert: memory, focus and beating procrastination.",
    url: "https://www.coursera.org/learn/learning-how-to-learn",
    tags: ["study skills", "memory", "learning"]
  },
  {
    title: "The Science of Well-Being",
    provider: "Coursera",
    topic: "Psychology",
    level: "Intro",
    desc: "Yale's popular course on happiness: what the research says and how to build better habits.",
    url: "https://www.coursera.org/learn/the-science-of-well-being",
    tags: ["happiness", "wellbeing", "habits", "yale"]
  },
  {
    title: "Positive Psychology",
    provider: "Coursera",
    topic: "Psychology",
    level: "Intro",
    desc: "What makes life good: strengths, resilience, gratitude and meaning, from the field's founders.",
    url: "https://www.coursera.org/learn/positive-psychology",
    tags: ["psychology", "resilience", "wellbeing"]
  },
  {
    title: "OpenStax: Psychology 2e",
    provider: "OpenStax",
    topic: "Psychology",
    level: "Intro",
    desc: "Free college psychology textbook: the brain, learning, memory, development and disorders.",
    url: "https://openstax.org/details/books/psychology-2e",
    tags: ["textbook", "brain", "memory"]
  },
  {
    title: "World History",
    provider: "Khan Academy",
    topic: "Humanities",
    level: "Intro",
    desc: "From the first cities to the modern world, with articles, videos and practice questions.",
    url: "https://www.khanacademy.org/humanities/world-history",
    tags: ["history", "civilisations", "practice"]
  },
  {
    title: "Art History",
    provider: "Khan Academy",
    topic: "Humanities",
    level: "Intro",
    desc: "How to look at art: materials, style and meaning from ancient to modern works.",
    url: "https://www.khanacademy.org/humanities/art-history",
    tags: ["art", "history", "culture"]
  },
  {
    title: "US Government and Civics",
    provider: "Khan Academy",
    topic: "Humanities",
    level: "Intro",
    desc: "How the US government works: founding ideas, the Constitution, courts and elections.",
    url: "https://www.khanacademy.org/humanities/us-government-and-civics",
    tags: ["politics", "government", "civics"]
  },
  {
    title: "Death",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "Shelly Kagan's philosophy course on death, the soul, immortality and the meaning of life.",
    url: "https://oyc.yale.edu/philosophy/phil-176",
    tags: ["philosophy", "ethics", "life"]
  },
  {
    title: "Modern Poetry",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "Close reading of major modern poets, from Yeats and Eliot to Bishop and Larkin.",
    url: "https://oyc.yale.edu/english/engl-310",
    tags: ["poetry", "literature", "reading"]
  },
  {
    title: "France Since 1871",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "Modern French history: republics, wars, empire, culture and politics, with video lectures.",
    url: "https://oyc.yale.edu/history/hist-276",
    tags: ["history", "france", "europe"]
  },
  {
    title: "Introduction to Political Philosophy",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "Socrates, Hobbes, Locke, Rousseau and Mill on justice, freedom and the state.",
    url: "https://oyc.yale.edu/political-science/plsc-114",
    tags: ["philosophy", "politics", "justice"]
  },
  {
    title: "Foundations of Modern Social Theory",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "Hobbes, Smith, Marx, Weber and Durkheim: the thinkers who shaped sociology.",
    url: "https://oyc.yale.edu/sociology/socy-151",
    tags: ["sociology", "theory", "society"]
  },
  {
    title: "Introduction to the Old Testament (Hebrew Bible)",
    provider: "Open Yale Courses",
    topic: "Humanities",
    level: "Intro",
    desc: "A historical look at the Hebrew Bible: its books, authors and world.",
    url: "https://oyc.yale.edu/religious-studies/rlst-145",
    tags: ["religion", "bible", "history", "literature"]
  },
  {
    title: "OpenStax: Introduction to Political Science",
    provider: "OpenStax",
    topic: "Humanities",
    level: "Intro",
    desc: "Free textbook on political ideas, institutions, elections and global politics.",
    url: "https://openstax.org/details/books/introduction-political-science",
    tags: ["textbook", "politics", "government"]
  }
];
