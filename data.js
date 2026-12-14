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
  }
];
