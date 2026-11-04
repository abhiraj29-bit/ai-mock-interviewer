// Curated fallback questions for MERN, Java Backend, and HR tracks
// Used whenever Gemini API is unavailable or an invalid API key is provided

const fallbackQuestions = {
  MERN: {
    Easy: [
      "What is the difference between let, const, and var in modern JavaScript?",
      "Explain the Virtual DOM in React and how reconciliation works.",
      "What is Express middleware and how do the req, res, and next objects work?",
      "How does MongoDB store data and what is the difference between SQL tables and MongoDB collections?",
      "Explain React useState and useEffect hooks with a basic example of state management.",
      "What are Promises in JavaScript and how does async/await simplify asynchronous code?",
      "What is CORS (Cross-Origin Resource Sharing) and why is it important in web development?",
      "How do you handle routing in a Single Page Application using React Router?",
    ],
    Medium: [
      "Explain how NodeJS handles asynchronous operations under the hood using the Event Loop, libuv, and the Call Stack.",
      "How would you implement secure JWT-based authentication with refresh tokens and HTTP-only cookies in a MERN stack?",
      "Describe React state management options: when would you choose Context API vs Zustand or Redux Toolkit?",
      "What are MongoDB indexing strategies (single-field, compound, text)? How do indexes impact query performance and write overhead?",
      "How do you prevent common web security vulnerabilities (XSS, CSRF, NoSQL injection) in a Node/Express application?",
      "Explain React component optimization techniques: React.memo, useMemo, and useCallback. What are common pitfalls?",
      "How do you design a paginated API in Express and MongoDB using cursor-based pagination vs offset/limit?",
      "What is the role of optimistic UI updates in React and how do you handle rollback on server failure?",
    ],
    Hard: [
      "How would you architect a horizontally scalable real-time chat application using Node.js clustering, Socket.io, Redis Pub/Sub, and MongoDB sharding?",
      "Explain how NodeJS garbage collection (V8 memory management, young vs old generation, scavenge vs mark-sweep) works. How would you diagnose a memory leak in production?",
      "Describe the design and implementation of a distributed rate limiter in Express using Redis (Token Bucket or Leaky Bucket algorithm).",
      "How would you implement database transaction support (ACID) across multiple collections in MongoDB using Mongoose sessions and replica sets?",
      "Compare Server-Side Rendering (SSR), Server Components (RSC), and Static Site Generation (SSG). How does hydration work under the hood?",
      "Design an event-driven architecture using Kafka or RabbitMQ with Node.js microservices: how do you guarantee idempotent consumers and handle dead-letter queues?",
    ],
  },
  "Java Backend": {
    Easy: [
      "What are the four pillars of Object-Oriented Programming (OOP) in Java? Provide a brief real-world example of each.",
      "What is the difference between '==' and '.equals()' in Java? Why should you override hashCode when overriding equals?",
      "Explain the Java Collections Framework hierarchy. When would you use an ArrayList versus a LinkedList?",
      "What is the difference between checked and unchecked exceptions in Java? Give examples of both.",
      "What is Dependency Injection in Spring Framework and what are the benefits of using it?",
      "What is the difference between String, StringBuilder, and StringBuffer in Java?",
      "What is an interface in Java and how does it differ from an abstract class?",
      "How do you define a RESTful GET and POST endpoint using Spring Boot annotations (@RestController, @GetMapping, @PostMapping)?",
    ],
    Medium: [
      "Explain the Java Memory Model: Stack vs Heap, Metaspace, and how the Garbage Collector (G1, ZGC) cleans up unreachable objects.",
      "How does Spring Boot handle transactions using @Transactional? Explain transaction propagation levels and isolation levels.",
      "Describe how HashMap works internally in Java 8+ (hashing, buckets, collision resolution via linked lists and red-black trees).",
      "What is the difference between optimistic locking and pessimistic locking in JPA/Hibernate? How do you implement @Version?",
      "Explain Java Multithreading: what is the difference between synchronized, volatile, and AtomicInteger? When should each be used?",
      "How would you secure a Spring Boot REST API using Spring Security, JWT, and role-based access control (RBAC)?",
      "What are the N+1 select problem in Hibernate/JPA and the strategies to solve it (JOIN FETCH, EntityGraph, BatchSize)?",
      "Explain the Spring Bean Lifecycle from instantiation, dependency injection, BeanPostProcessor, to destroy.",
    ],
    Hard: [
      "How would you architect a high-throughput microservices system using Spring Cloud (API Gateway, Eureka, Resilience4j circuit breakers, Kafka)?",
      "Explain the concurrency utilities in java.util.concurrent: AbstractQueuedSynchronizer (AQS), ReentrantLock, CountDownLatch, and CompletableFuture.",
      "How do you diagnose and resolve a thread dead-lock and CPU saturation in a production Java application using jstack, jcmd, and async-profiler?",
      "Design a distributed caching strategy for a high-load Java backend using Redis and Caffeine (multi-level cache) ensuring cache coherence and avoiding cache avalanche/stampede.",
      "Explain how Virtual Threads (Project Loom) in Java 21 change the concurrency model compared to traditional platform threads and reactive programming (Spring WebFlux).",
      "How would you implement the Saga Pattern (choreography vs orchestration) to handle distributed transactions across Java microservices?",
    ],
  },
  HR: {
    Easy: [
      "Tell me about yourself, your background, and what motivated you to pursue a career in software development.",
      "Why are you interested in this role and what drew you to our organization?",
      "What are your greatest professional strengths, and what is one technical area you are actively working to improve?",
      "Describe your ideal work environment. Do you prefer working independently or closely collaborating in a team?",
      "Where do you see yourself professionally in the next 3 to 5 years?",
      "How do you organize your day and prioritize tasks when you have multiple competing deadlines?",
    ],
    Medium: [
      "Tell me about a time you faced a difficult technical challenge or bug. How did you diagnose it, what steps did you take to resolve it, and what did you learn?",
      "Describe a situation where you had a disagreement or conflicting viewpoint with a colleague or team lead. How did you handle the situation and what was the outcome?",
      "Can you give an example of a time when a project requirement or deadline suddenly changed? How did you adapt your plan?",
      "Describe a project you are most proud of. What was your specific contribution, what were the major obstacles, and how did you measure its success?",
      "Tell me about a time you received constructive criticism or negative feedback. How did you react and what actionable changes did you implement?",
      "How do you stay up-to-date with emerging technologies and best practices in the rapidly changing software engineering landscape?",
    ],
    Hard: [
      "Describe a situation where a critical system or feature you were responsible for failed or caused a production outage. How did you manage the crisis, communicate with stakeholders, and prevent recurrence?",
      "Tell me about a time you had to deliver a major project with ambiguous requirements, tight deadlines, and limited resources. How did you make trade-offs between speed and technical debt?",
      "Have you ever had to mentor a struggling peer or lead a team through significant organizational or architectural change? What was your approach to alignment and morale?",
      "Describe a time you had to advocate for a technical decision (e.g., refactoring, adopting a new framework, security patches) to non-technical business stakeholders. How did you build consensus?",
      "Tell me about a time you identified an ethical, security, or cultural concern in a project or company process. What action did you take and what was the result?",
    ],
  },
};

const getFallbackQuestions = (role, difficulty) => {
  const roleQuestions = fallbackQuestions[role] || fallbackQuestions["MERN"];
  const diffQuestions = roleQuestions[difficulty] || roleQuestions["Medium"] || [];

  // In-place Fisher-Yates copy shuffle
  const copy = [...diffQuestions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, 5);
};

module.exports = {
  fallbackQuestions,
  getFallbackQuestions,
};
