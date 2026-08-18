export const CATEGORIES = {
  JAVASCRIPT: "JavaScript",
  REACT: "React",
  HTML: "HTML",
  CSS: "CSS",
  NODEJS: "Node.js",
  EXPRESS: "Express.js",
  MONGODB: "MongoDB",
  REST_API: "REST API",
  GIT: "Git",
  SYSTEM_DESIGN: "System Design",
  HR: "HR",
};

export const CATEGORIES_LIST = Object.values(CATEGORIES);

export const TOPICS = {
  [CATEGORIES.JAVASCRIPT]: [
    "Basics",
    "ES6",
    "Closures",
    "Promises",
    "Async/Await",
    "Objects",
    "Arrays",
    "Functions",
  ],
  [CATEGORIES.REACT]: [
    "Components",
    "Props",
    "State",
    "Hooks",
    "Context",
    "Lifecycle",
    "Performance",
  ],
  [CATEGORIES.HTML]: ["Semantic HTML", "Forms", "Accessibility", "SEO"],
  [CATEGORIES.CSS]: ["Layout", "Flexbox", "Grid", "Responsive", "Animations"],
  [CATEGORIES.NODEJS]: ["Event Loop", "File System", "NPM", "Modules"],
  [CATEGORIES.EXPRESS]: ["Routing", "Middleware", "Error Handling"],
  [CATEGORIES.MONGODB]: ["CRUD", "Aggregation", "Indexes", "Relationships"],
  [CATEGORIES.REST_API]: ["Design", "HTTP Methods", "Status Codes"],
  [CATEGORIES.GIT]: ["Commands", "Branching", "Merge", "Rebase"],
  [CATEGORIES.SYSTEM_DESIGN]: ["Architecture", "Scalability", "Load Balancing"],
  [CATEGORIES.HR]: ["Experience", "Teamwork", "Problem Solving"],
};

export const ALL_TOPICS = Object.values(TOPICS).flat();
