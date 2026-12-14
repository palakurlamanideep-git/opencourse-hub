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
  }
];
