import mongoose from "mongoose";
import dotenv from "dotenv";
import Question from "../models/Question.js";
import { CATEGORIES } from "../constants/questionCategories.js";
import { DIFFICULTY } from "../constants/difficultyLevels.js";

dotenv.config();

const seedQuestions = [
  // JavaScript Questions
  {
    question:
      "What is a closure in JavaScript? Explain with a practical example.",
    category: CATEGORIES.JAVASCRIPT,
    topic: "Closures",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "Closure definition",
      "Lexical scoping",
      "Function returns function",
      "Private variables",
      "Practical use cases",
    ],
    tags: ["closure", "scope", "functions"],
    sampleAnswer:
      "A closure is a function that has access to variables from its outer (enclosing) lexical scope even after the outer function has returned. For example, when a function returns another function, the returned function retains access to the outer function's variables.",
  },
  {
    question:
      "Explain the event loop in JavaScript. How does it handle asynchronous operations?",
    category: CATEGORIES.JAVASCRIPT,
    topic: "Event Loop",
    difficulty: DIFFICULTY.HARD,
    expectedConcepts: [
      "Event loop mechanism",
      "Call stack",
      "Callback queue",
      "Microtasks vs macrotasks",
      "Async/await",
    ],
    tags: ["event-loop", "async", "callbacks"],
    sampleAnswer:
      "The event loop is a mechanism that allows JavaScript to handle asynchronous operations despite being single-threaded. It continuously monitors the call stack and callback queue...",
  },
  {
    question: "What is the difference between == and === in JavaScript?",
    category: CATEGORIES.JAVASCRIPT,
    topic: "Basics",
    difficulty: DIFFICULTY.EASY,
    expectedConcepts: [
      "Type coercion",
      "Strict equality",
      "Loose equality",
      "Comparison rules",
    ],
    tags: ["equality", "operators", "types"],
    sampleAnswer:
      "The === operator performs strict equality comparison, checking both value and type. The == operator performs type coercion before comparison.",
  },
  {
    question: "Explain promises in JavaScript. How do they work?",
    category: CATEGORIES.JAVASCRIPT,
    topic: "Promises",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "Promise states",
      "Chaining",
      "Error handling",
      "Async/await",
    ],
    tags: ["promises", "async", "javascript"],
    sampleAnswer:
      "A Promise is an object that represents the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled, and rejected.",
  },

  // React Questions
  {
    question: "What are React hooks? Explain the most commonly used hooks.",
    category: CATEGORIES.REACT,
    topic: "Hooks",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "useState",
      "useEffect",
      "useContext",
      "Custom hooks",
      "Rules of hooks",
    ],
    tags: ["react", "hooks", "state"],
    sampleAnswer:
      "React Hooks are functions that allow you to use state and lifecycle features in functional components. The most commonly used hooks include useState, useEffect, useContext...",
  },
  {
    question:
      "Explain the virtual DOM in React and how it improves performance.",
    category: CATEGORIES.REACT,
    topic: "Performance",
    difficulty: DIFFICULTY.HARD,
    expectedConcepts: [
      "Virtual DOM concept",
      "Reconciliation",
      "Diffing algorithm",
      "Performance optimization",
    ],
    tags: ["react", "virtual-dom", "performance"],
    sampleAnswer:
      "The virtual DOM is a lightweight representation of the actual DOM in memory. React uses it to optimize updates by minimizing direct DOM manipulations...",
  },
  {
    question: "What is the difference between props and state in React?",
    category: CATEGORIES.REACT,
    topic: "State and Props",
    difficulty: DIFFICULTY.EASY,
    expectedConcepts: [
      "Props definition",
      "State definition",
      "Mutability",
      "Component communication",
    ],
    tags: ["react", "props", "state"],
    sampleAnswer:
      "Props are read-only data passed from parent to child components. State is mutable data managed within a component that can change over time.",
  },
  {
    question: "Explain the useEffect hook and its dependency array.",
    category: CATEGORIES.REACT,
    topic: "Hooks",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "useEffect usage",
      "Dependency array",
      "Cleanup function",
      "Side effects",
    ],
    tags: ["react", "useEffect", "hooks"],
    sampleAnswer:
      "useEffect is a React hook that allows you to handle side effects in functional components. The dependency array determines when the effect runs.",
  },

  // HTML Questions
  {
    question: "What are semantic HTML elements? Why are they important?",
    category: CATEGORIES.HTML,
    topic: "Semantic HTML",
    difficulty: DIFFICULTY.EASY,
    expectedConcepts: [
      "Semantic elements",
      "Accessibility",
      "SEO",
      "Document structure",
    ],
    tags: ["html", "semantic", "accessibility"],
    sampleAnswer:
      "Semantic HTML elements clearly describe their meaning to both the browser and developer. Examples include header, nav, main, article, and section.",
  },

  // CSS Questions
  {
    question: "Explain the CSS box model and its components.",
    category: CATEGORIES.CSS,
    topic: "Layout",
    difficulty: DIFFICULTY.EASY,
    expectedConcepts: ["Content", "Padding", "Border", "Margin", "Box-sizing"],
    tags: ["css", "box-model", "layout"],
    sampleAnswer:
      "The CSS box model consists of content, padding, border, and margin. Every element generates a rectangular box that follows this model.",
  },

  // Node.js Questions
  {
    question:
      "What is the event loop in Node.js? How is it different from the browser?",
    category: CATEGORIES.NODEJS,
    topic: "Event Loop",
    difficulty: DIFFICULTY.HARD,
    expectedConcepts: [
      "Node.js event loop",
      "libuv",
      "Phases",
      "Microtasks",
      "Differences",
    ],
    tags: ["nodejs", "event-loop", "async"],
    sampleAnswer:
      "Node.js uses an event loop similar to browsers but optimized for server-side operations. It uses libuv to handle asynchronous I/O operations.",
  },
  {
    question: "Explain the concept of middleware in Express.js.",
    category: CATEGORIES.EXPRESS,
    topic: "Middleware",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "Middleware definition",
      "Order of execution",
      "Error handling",
      "Custom middleware",
    ],
    tags: ["express", "middleware", "nodejs"],
    sampleAnswer:
      "Middleware functions in Express are functions that have access to the request and response objects. They can execute any code, modify the request/response, and end the request-response cycle.",
  },

  // MongoDB Questions
  {
    question: "What is the difference between MongoDB and SQL databases?",
    category: CATEGORIES.MONGODB,
    topic: "Basics",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "Document vs table",
      "Schema flexibility",
      "Relationships",
      "Query language",
    ],
    tags: ["mongodb", "nosql", "database"],
    sampleAnswer:
      "MongoDB is a NoSQL document database that stores data in flexible JSON-like documents, while SQL databases store data in structured tables with fixed schemas.",
  },

  // System Design Questions
  {
    question: "How would you design a URL shortener service?",
    category: CATEGORIES.SYSTEM_DESIGN,
    topic: "Architecture",
    difficulty: DIFFICULTY.HARD,
    expectedConcepts: [
      "URL shortening algorithm",
      "Database design",
      "Scalability",
      "Caching",
    ],
    tags: ["system-design", "url-shortener", "scalability"],
    sampleAnswer:
      "A URL shortener service would need to generate unique short codes for URLs, store mappings in a database, handle high traffic, and provide fast redirects.",
  },

  // HR Questions
  {
    question:
      "Tell me about a challenging project you worked on. How did you handle it?",
    category: CATEGORIES.HR,
    topic: "Experience",
    difficulty: DIFFICULTY.MEDIUM,
    expectedConcepts: [
      "Problem-solving",
      "Teamwork",
      "Technical decisions",
      "Learning outcomes",
    ],
    tags: ["hr", "experience", "behavioral"],
    sampleAnswer:
      "In my previous project, we had to integrate a third-party API that frequently changed. I coordinated with the team to build a robust integration with proper error handling.",
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear existing questions
    await Question.deleteMany({});
    console.log("Cleared existing questions");

    // Insert seed questions
    await Question.insertMany(seedQuestions);
    console.log(`Inserted ${seedQuestions.length} questions`);

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
