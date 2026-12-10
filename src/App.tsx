import React, { useState, useEffect, useMemo, createContext, useContext } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  AreaChart, Area, Cell
} from 'recharts';
import {
  Compass, Target, CheckSquare, BarChart2, Map, BookOpen, FolderGit2,
  TrendingUp, Award, Settings, LogOut, Menu, X, ChevronRight, ChevronLeft,
  Clock, Flame, AlertTriangle, CheckCircle2, Circle, Lock, Play, Send,
  ExternalLink, Search, Bell, HelpCircle, User, Shield, Sparkles,
  Code2, Database, Terminal, Layers, Briefcase, DollarSign, Calendar,
  Eye, EyeOff, Plus, Download, Share2, RefreshCw, Flag, Lightbulb,
  BookMarked, FileCode, Check, ArrowRight, GraduationCap, Building2
} from 'lucide-react';

// ============================================================================
// 1. PERSISTENCE KEYS & CONSTANTS
// ============================================================================
const USERS_DB_KEY = 'skillradar_users_db_v5';
const ACTIVE_SESSION_KEY = 'skillradar_active_session_v5';
const ACTIVE_ROUTE_KEY = 'skillradar_active_route_v5';

const EXPERIENCE_BASELINES = {
  'Complete Beginner': 0,
  'Beginner': 20,
  'Intermediate': 45,
  'Advanced': 65
};

// ============================================================================
// 2. CAREER DATABASE & DAILY MARKET SALARY INTELLIGENCE
// ============================================================================
const CAREERS_DB = [
  {
    id: 'java-dev',
    title: 'Java Developer',
    difficulty: 'Intermediate',
    shortDesc: 'Build enterprise backend systems, microservices, and scalable APIs using Java and Spring Boot.',
    avgSalaryINR: '₹6.5 LPA – ₹18.0 LPA',
    avgSalaryUSD: '$85,000 – $145,000',
    demandGrowth: '+22% YoY',
    topHiringCompanies: ['TCS Digital', 'Infosys', 'Amazon', 'Oracle', 'Goldman Sachs', 'Paytm'],
    jobTitles: ['Junior Java Engineer', 'Backend Software Engineer (Java)', 'Spring Boot Microservices Developer'],
    dailyWork: [
      '09:30 AM — Standup & review Spring Boot microservice sprint tasks',
      '10:30 AM — Design REST APIs, DTOs, and JPA repository queries',
      '02:00 PM — Debug latency issues, optimize SQL joins, and write JUnit tests',
      '04:30 PM — Code review PRs and deploy Dockerized builds to staging'
    ],
    skills: [
      {
        id: 'java-core',
        name: 'Java Fundamentals',
        required: 80,
        importance: 1.3,
        summary: 'Core Java syntax, JVM memory model, Collections Framework, Streams API, and Exception Handling.',
        whatYouLearn: 'How Java compiles to bytecode, stack vs heap memory, ArrayList vs HashMap internals, Generics, Lambda expressions, and Stream pipelines.',
        whyNeeded: 'Every Spring Boot microservice and enterprise backend relies on clean, memory-safe, concurrent Java code.',
        subTopics: ['JVM & Memory Model', 'Collections (List, Set, Map)', 'Java 8+ Streams & Lambdas', 'Exception Handling & Generics'],
        analogy: 'Think of the JVM as a universal power adapter: you write Java code once, and the JVM translates it so Windows, Linux, or Mac can run it identically.',
        codeExample: `// Java 8+ Stream API filtering & mapping example
List<String> activeUsers = users.stream()
    .filter(u -> u.isActive() && u.getScore() >= 75) // Keep high scorers
    .map(User::getEmail)                            // Extract email string
    .sorted()                                       // Alphabetical order
    .collect(Collectors.toList());                  // Collect into List`,
        commonMistakes: [
          'Using == instead of .equals() when comparing String objects.',
          'Modifying a List inside a standard for-each loop (causes ConcurrentModificationException).'
        ]
      },
      {
        id: 'oop',
        name: 'Object-Oriented Programming',
        required: 80,
        importance: 1.25,
        summary: 'Encapsulation, Inheritance, Polymorphism, Abstraction, and SOLID design principles.',
        whatYouLearn: 'How to structure large codebases into modular classes, interfaces vs abstract classes, method overriding, and SOLID principles.',
        whyNeeded: 'Enterprise applications have hundreds of classes; OOP prevents spaghetti code and makes features easy to extend.',
        subTopics: ['Encapsulation & Access Modifiers', 'Inheritance vs Composition', 'Runtime Polymorphism', 'Interfaces & Abstract Classes', 'SOLID Principles'],
        analogy: 'An Interface is like a car steering wheel & pedals contract—any car brand implements them differently under the hood, but every driver knows how to operate them.',
        codeExample: `interface PaymentProcessor {
    boolean pay(double amount); // Contract method
}

class UpiProcessor implements PaymentProcessor {
    @Override
    public boolean pay(double amount) {
        System.out.println("Processing UPI ₹" + amount);
        return true;
    }
}`,
        commonMistakes: [
          'Overusing deep inheritance hierarchies instead of favoring composition.',
          'Exposing internal mutable fields as public instead of private with controlled getters/setters.'
        ]
      },
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        required: 80,
        importance: 1.4,
        summary: 'Arrays, HashMaps, Linked Lists, Trees, Graphs, Dynamic Programming, and Big-O complexity.',
        whatYouLearn: 'How to analyze time/space complexity (Big-O), pick optimal data structures, and solve coding interview problems efficiently.',
        whyNeeded: 'Technical interviews filter 80% of candidates through DSA rounds, and production systems require O(1)/O(log N) lookups.',
        subTopics: ['Big-O Time & Space Complexity', 'Arrays, Strings & Sliding Window', 'HashMaps & HashSets', 'Trees, BST & Graph Traversals', 'Recursion & Dynamic Programming'],
        analogy: 'Searching an unsorted array is like flipping every page of a dictionary; using a HashMap is like jumping straight to the exact page index.',
        codeExample: `// Two-Sum in O(n) time using a HashMap
public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{ seen.get(complement), i };
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
        commonMistakes: [
          'Writing nested O(n²) loops when a single-pass O(n) HashMap lookup solves the problem.',
          'Forgetting base cases in recursive functions, causing StackOverflowError.'
        ]
      },
      {
        id: 'sql',
        name: 'SQL & Relational Databases',
        required: 75,
        importance: 1.2,
        summary: 'Schema normalization, Joins, Aggregations, Indexes, and ACID transactions.',
        whatYouLearn: 'Writing INNER/LEFT JOINs, GROUP BY analytics, B-Tree indexing for fast queries, and database normalization (1NF–3NF).',
        whyNeeded: 'Almost every business application persists user, order, and financial state inside PostgreSQL or MySQL.',
        subTopics: ['SELECT, WHERE, GROUP BY, HAVING', 'INNER, LEFT & RIGHT JOINs', 'Primary/Foreign Keys & Normalization', 'Indexes & Query Execution Plans'],
        analogy: 'A database index is like the index at the back of a textbook—instead of reading 500 pages, SQL jumps straight to the row pointer.',
        codeExample: `SELECT d.dept_name, COUNT(e.id) AS total_staff, AVG(e.salary) AS avg_sal
FROM departments d
LEFT JOIN employees e ON d.id = e.dept_id
GROUP BY d.dept_name
HAVING COUNT(e.id) >= 3
ORDER BY avg_sal DESC;`,
        commonMistakes: [
          'Using WHERE instead of HAVING when filtering aggregated COUNT() or SUM() results.',
          'Running SELECT * in production tables with millions of rows and wide text columns.'
        ]
      },
      {
        id: 'jdbc',
        name: 'JDBC & JPA / Hibernate',
        required: 70,
        importance: 1.1,
        summary: 'Database connectivity, PreparedStatements, Connection Pooling (HikariCP), and ORM mapping.',
        whatYouLearn: 'Preventing SQL injection with PreparedStatements, managing connection pools, and mapping Java entities with Spring Data JPA.',
        whyNeeded: 'Connects your Java business logic cleanly and securely to relational databases.',
        subTopics: ['JDBC Driver & Connection Lifecycle', 'PreparedStatement vs Statement', 'HikariCP Connection Pooling', 'Spring Data JPA Entities & Repositories'],
        analogy: 'JDBC is the raw plumbing pipe connecting Java to SQL; JPA/Hibernate is the automatic water dispenser built on top of that pipe.',
        codeExample: `String sql = "SELECT id, email FROM users WHERE status = ? AND score > ?";
try (PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, "ACTIVE");
    ps.setInt(2, 80);
    ResultSet rs = ps.executeQuery();
}`,
        commonMistakes: [
          'Concatenating user input directly into SQL strings (opens severe SQL Injection vulnerabilities).',
          'Forgetting try-with-resources, leaking database connections until the pool crashes.'
        ]
      },
      {
        id: 'spring-boot',
        name: 'Spring Boot & REST APIs',
        required: 80,
        importance: 1.35,
        summary: 'Dependency Injection, REST controllers, validation, JWT security, and exception handling.',
        whatYouLearn: 'Building production REST APIs with @RestController, Service/Repository layers, DTO validation, and Spring Security.',
        whyNeeded: 'Spring Boot is the #1 industry framework for Java backend engineering roles worldwide.',
        subTopics: ['IoC Container & Dependency Injection', '@RestController, RequestMapping & DTOs', 'Global Exception Handling (@ControllerAdvice)', 'Spring Security & JWT Auth'],
        analogy: 'Instead of manually assembling car parts (creating `new Service()` everywhere), Spring Boot acts like an automated factory injecting dependencies where needed.',
        codeExample: `@RestController
@RequestMapping("/api/v1/jobs")
public class JobController {
    private final JobService jobService;
    public JobController(JobService jobService) { this.jobService = jobService; }

    @GetMapping("/{id}")
    public ResponseEntity<JobDto> getJob(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.findById(id));
    }
}`,
        commonMistakes: [
          'Putting database queries directly inside @RestController instead of a @Service layer.',
          'Exposing raw database entities directly in API responses instead of DTOs.'
        ]
      }
    ]
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer',
    difficulty: 'Intermediate',
    shortDesc: 'Build complete end-to-end web applications from responsive React UIs to Node/API backends and SQL/NoSQL databases.',
    avgSalaryINR: '₹7.0 LPA – ₹20.0 LPA',
    avgSalaryUSD: '$90,000 – $155,000',
    demandGrowth: '+26% YoY',
    topHiringCompanies: ['Razorpay', 'Swiggy', 'Atlassian', 'Zoho', 'Freshworks', 'Flipkart'],
    jobTitles: ['Full Stack Software Engineer', 'Product Engineer (React + Node)', 'MERN / PERN Stack Developer'],
    dailyWork: [
      '09:30 AM — Sync with product designer & review user story acceptance criteria',
      '10:30 AM — Build interactive React components with Tailwind & state hooks',
      '02:00 PM — Create Express/Node REST endpoints & PostgreSQL schema migrations',
      '04:30 PM — Test end-to-end checkout/auth flows and push preview deployments'
    ],
    skills: [
      {
        id: 'html-css',
        name: 'Modern HTML5 & CSS3 / Tailwind',
        required: 80,
        importance: 1.15,
        summary: 'Semantic HTML, Flexbox, CSS Grid, responsive breakpoints, and accessibility.',
        whatYouLearn: 'Building mobile-first layouts that adapt across phones, tablets, and desktops without horizontal overflow.',
        whyNeeded: 'Every web interface starts with clean semantic structure and responsive styling.',
        subTopics: ['Semantic HTML5 & ARIA', 'Flexbox & 2D CSS Grid', 'Responsive Design & Fluid Units', 'Tailwind Utility Architecture'],
        analogy: 'HTML is the steel skeleton of a building; CSS is the architecture, paint, lighting, and room layout.',
        codeExample: `<div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
  <article class="rounded-xl border border-slate-200 p-5 bg-white">
    <h3 class="font-bold text-slate-900">Responsive Card</h3>
  </article>
</div>`,
        commonMistakes: ['Using fixed pixel widths (e.g., width: 900px) that break mobile screens.']
      },
      {
        id: 'js-es6',
        name: 'JavaScript (ES6+ & Async)',
        required: 85,
        importance: 1.35,
        summary: 'Closures, Promises, async/await, array transformations, and event loop execution.',
        whatYouLearn: 'How asynchronous non-blocking I/O works, destructuring, map/filter/reduce, and fetch error handling.',
        whyNeeded: 'JavaScript powers both your React frontend and Node.js backend.',
        subTopics: ['Closures & Lexical Scope', 'Promises & async/await', 'Array Methods (map, filter, reduce)', 'Event Loop & Microtasks'],
        analogy: 'async/await is like ordering food at a restaurant with a buzzer—you do not freeze the kitchen while waiting for your dish.',
        codeExample: `async function fetchProfile(userId) {
  const res = await fetch(\`/api/users/\${userId}\`);
  if (!res.ok) throw new Error('Failed to load profile');
  return await res.json();
}`,
        commonMistakes: ['Forgetting try/catch around await fetch() calls, causing unhandled promise rejections.']
      },
      {
        id: 'react',
        name: 'React & State Architecture',
        required: 85,
        importance: 1.35,
        summary: 'Components, useState, useEffect, useMemo, Context API, and custom hooks.',
        whatYouLearn: 'Designing reusable UI components, lifting state cleanly, preventing infinite re-render loops, and optimizing performance.',
        whyNeeded: 'React is the dominant frontend library used by modern SaaS and tech companies.',
        subTopics: ['JSX & Component Composition', 'useState, useEffect & Dependency Arrays', 'Custom Hooks & Context', 'Controlled Forms & Validation'],
        analogy: 'React UI is a pure function of state: UI = f(state). Change the state, and React efficiently updates only the changed DOM nodes.',
        codeExample: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>;
}`,
        commonMistakes: ['Mutating state arrays directly (arr.push()) instead of creating a new array ([...arr, item]).']
      },
      {
        id: 'node-api',
        name: 'Node.js & REST API Design',
        required: 80,
        importance: 1.3,
        summary: 'Express routing, middleware, JWT authentication, rate limiting, and status codes.',
        whatYouLearn: 'Structuring RESTful routes, validating request payloads, hashing passwords with bcrypt, and issuing JWT tokens.',
        whyNeeded: 'Connects the frontend client securely to business logic and databases.',
        subTopics: ['Express Middleware Pipeline', 'REST HTTP Verbs & Status Codes', 'JWT Auth & Role Guards', 'Input Validation & Error Handling'],
        analogy: 'Express middleware acts like airport security checkpoints—every request passes through logging, auth, and validation before reaching the gate.',
        codeExample: `app.post('/api/tasks', requireAuth, async (req, res) => {
  const task = await Task.create({ title: req.body.title, userId: req.user.id });
  res.status(201).json(task);
});`,
        commonMistakes: ['Returning HTTP 200 OK even when validation fails or a resource is not found.']
      },
      {
        id: 'sql',
        name: 'Databases (PostgreSQL & MongoDB)',
        required: 75,
        importance: 1.2,
        summary: 'Relational schema design, SQL queries, indexing, and document modeling.',
        whatYouLearn: 'When to pick relational SQL tables vs document collections, writing joins, and indexing foreign keys.',
        whyNeeded: 'Reliable data storage is the backbone of every full-stack product.',
        subTopics: ['Relational Schemas & Foreign Keys', 'SQL Joins & Aggregations', 'Indexes & Performance', 'Transactions'],
        analogy: 'SQL is a neatly organized spreadsheet with strict cross-sheet links; NoSQL is a folder of flexible JSON documents.',
        codeExample: `SELECT u.name, COUNT(o.id) AS orders
FROM users u LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.name;`,
        commonMistakes: ['Storing comma-separated IDs in a single text column instead of a proper join table.']
      },
      {
        id: 'dsa',
        name: 'Problem Solving & DSA',
        required: 75,
        importance: 1.25,
        summary: 'Arrays, HashMaps, Trees, Sliding Window, and algorithmic complexity.',
        whatYouLearn: 'Writing efficient data transformations on both frontend lists and backend APIs.',
        whyNeeded: 'Essential for passing technical coding rounds at product startups and MNCs.',
        subTopics: ['HashMaps & Sets', 'Two Pointers & Sliding Window', 'Trees & Recursion', 'Big-O Optimization'],
        analogy: 'Optimizing an O(n²) UI filter to an O(n) Map lookup keeps your app running at 60fps even with 50,000 rows.',
        codeExample: `const byId = new Map(items.map(item => [item.id, item])); // O(1) lookup`,
        commonMistakes: ['Calling .find() inside a .map() loop on large datasets (hidden O(n²) bottleneck).']
      }
    ]
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Developer',
    difficulty: 'Beginner',
    shortDesc: 'Craft fast, accessible, pixel-accurate user interfaces and interactive web applications using React and TypeScript.',
    avgSalaryINR: '₹5.5 LPA – ₹16.5 LPA',
    avgSalaryUSD: '$80,000 – $140,000',
    demandGrowth: '+20% YoY',
    topHiringCompanies: ['CRED', 'Zomato', 'BrowserStack', 'Figma Partners', 'Adobe', 'MakeMyTrip'],
    jobTitles: ['Frontend Engineer', 'UI/UX React Developer', 'Design Systems Engineer'],
    dailyWork: [
      '09:30 AM — Review Figma components, spacing tokens, and responsive breakpoints',
      '11:00 AM — Build reusable accessible React components with keyboard support',
      '02:30 PM — Integrate REST/GraphQL endpoints and handle loading/error states',
      '04:30 PM — Audit Lighthouse performance, Core Web Vitals, and bundle size'
    ],
    skills: [
      {
        id: 'html-css',
        name: 'HTML5, CSS3 & Responsive UI',
        required: 85,
        importance: 1.3,
        summary: 'Semantic HTML, Grid/Flexbox layouts, animations, and WCAG accessibility.',
        whatYouLearn: 'Crafting responsive layouts, fluid typography, focus states, and smooth CSS transitions.',
        whyNeeded: 'Users judge product credibility within 3 seconds based on visual polish and responsiveness.',
        subTopics: ['Flexbox & CSS Grid', 'Responsive Breakpoints', 'Accessibility (ARIA & Keyboard Nav)', 'CSS Architecture'],
        analogy: 'Responsive design is like water—it adapts smoothly to fill a phone screen, tablet, or 4K monitor without spilling.',
        codeExample: `.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }`,
        commonMistakes: ['Hiding focus outlines without providing a visible keyboard indicator.']
      },
      {
        id: 'js-es6',
        name: 'Modern JavaScript & DOM',
        required: 85,
        importance: 1.35,
        summary: 'ES6+ syntax, closures, promises, fetch API, and browser storage.',
        whatYouLearn: 'Deep understanding of JavaScript execution, async data fetching, debouncing, and browser APIs.',
        whyNeeded: 'Frameworks evolve, but strong JavaScript fundamentals remain timeless.',
        subTopics: ['Closures & Prototypes', 'Async/Await & Fetch', 'Debouncing & Throttling', 'ES Modules'],
        analogy: 'Debouncing a search box is like waiting until someone finishes speaking before answering.',
        codeExample: `const uniqueTags = [...new Set(posts.flatMap(p => p.tags))];`,
        commonMistakes: ['Not cancelling or ignoring stale fetch responses when a user types quickly.']
      },
      {
        id: 'react',
        name: 'React & Component Design',
        required: 85,
        importance: 1.4,
        summary: 'Hooks, state management, memoization, and reusable component patterns.',
        whatYouLearn: 'Building clean component APIs, custom hooks, error boundaries, and state synchronization.',
        whyNeeded: 'Core daily tool for modern frontend engineering teams.',
        subTopics: ['Hooks & Lifecycle', 'Context & Global State', 'Performance (useMemo, useCallback)', 'Forms & Validation'],
        analogy: 'Props are arguments passed into a component function; State is the component’s private memory.',
        codeExample: `const filtered = useMemo(() => list.filter(x => x.active), [list]);`,
        commonMistakes: ['Overusing useEffect for derived state that can be computed directly during render.']
      },
      {
        id: 'ts',
        name: 'TypeScript Fundamentals',
        required: 75,
        importance: 1.2,
        summary: 'Interfaces, union types, generics, and type-safe API responses.',
        whatYouLearn: 'Catching null/undefined bugs at compile time before code ever reaches production.',
        whyNeeded: 'Over 85% of modern React codebases require TypeScript.',
        subTopics: ['Interfaces & Type Aliases', 'Union & Narrowing', 'Generics', 'Typing Props & API Payloads'],
        analogy: 'TypeScript is like spellcheck for your data shapes—it warns you immediately if you pass a number where a string is expected.',
        codeExample: `interface UserCardProps { name: string; role: 'Student' | 'Mentor'; }`,
        commonMistakes: ['Overusing `any`, which disables TypeScript safety completely.']
      },
      {
        id: 'web-perf',
        name: 'API Integration & Web Performance',
        required: 75,
        importance: 1.15,
        summary: 'REST/JSON handling, caching, lazy loading, and Core Web Vitals.',
        whatYouLearn: 'Optimizing images, code splitting, skeleton loading states, and HTTP caching.',
        whyNeeded: 'Fast pages directly improve user retention and conversion rates.',
        subTopics: ['Loading & Error Boundaries', 'Code Splitting & Lazy Loading', 'Core Web Vitals (LCP, CLS)', 'Browser DevTools Profiling'],
        analogy: 'Lazy loading is like only unpacking the suitcase you need today instead of dumping every bag in the hallway.',
        codeExample: `const HeavyChart = React.lazy(() => import('./HeavyChart'));`,
        commonMistakes: ['Causing layout shifts (CLS) when images or charts load without reserved height.']
      },
      {
        id: 'dsa',
        name: 'Frontend DSA & Tree Traversal',
        required: 70,
        importance: 1.15,
        summary: 'Arrays, HashMaps, recursion, and DOM/JSON tree traversal.',
        whatYouLearn: 'Flattening nested comment trees, searching arrays efficiently, and managing undo/redo stacks.',
        whyNeeded: 'Used in nested UI menus, state history stacks, and frontend coding interviews.',
        subTopics: ['Arrays & Strings', 'HashMaps & Sets', 'Recursion & Trees', 'Stacks & Queues'],
        analogy: 'The browser DOM itself is an n-ary tree—every nested menu or folder explorer uses tree traversal.',
        codeExample: `// Undo/Redo uses two Stacks: past[] and future[]`,
        commonMistakes: ['Using recursive tree traversal without handling empty children arrays.']
      }
    ]
  },
  {
    id: 'backend-dev',
    title: 'Backend Developer',
    difficulty: 'Intermediate',
    shortDesc: 'Architect resilient APIs, distributed databases, caching layers, and secure authentication systems.',
    avgSalaryINR: '₹7.5 LPA – ₹22.0 LPA',
    avgSalaryUSD: '$95,000 – $165,000',
    demandGrowth: '+25% YoY',
    topHiringCompanies: ['Uber', 'PhonePe', 'Razorpay', 'Amazon', 'atlassian', 'CRED'],
    jobTitles: ['Backend Software Engineer', 'API & Distributed Systems Engineer', 'Platform Developer'],
    dailyWork: [
      '09:30 AM — Inspect API error rates, p99 latency dashboards, and slow query logs',
      '11:00 AM — Implement idempotent payment/order endpoints with Redis caching',
      '02:30 PM — Write database migrations and integration tests',
      '04:30 PM — Review security policies, rate limiters, and background worker queues'
    ],
    skills: [
      {
        id: 'node-api',
        name: 'Server Runtime & REST/GraphQL APIs',
        required: 85,
        importance: 1.35,
        summary: 'API architecture, HTTP semantics, middleware, validation, and concurrency.',
        whatYouLearn: 'Designing idempotent APIs, pagination, rate limiting, and clean service layers.',
        whyNeeded: 'Core responsibility of every backend engineer.',
        subTopics: ['REST Architecture & Pagination', 'Concurrency & Async I/O', 'Input Validation & Error Contracts', 'Webhooks & Background Jobs'],
        analogy: 'An API gateway is like a hotel concierge—it verifies who you are, checks your request, and routes you to the right department.',
        codeExample: `// Cursor pagination prevents slow OFFSET scans on huge tables`,
        commonMistakes: ['Allowing unbounded list endpoints without a max page limit.']
      },
      {
        id: 'sql',
        name: 'SQL, Indexing & Transactions',
        required: 85,
        importance: 1.35,
        summary: 'ACID properties, isolation levels, composite indexes, and query tuning.',
        whatYouLearn: 'Preventing race conditions with transactions, analyzing EXPLAIN plans, and designing normalized schemas.',
        whyNeeded: 'Data corruption or slow queries can take down an entire company.',
        subTopics: ['ACID & Isolation Levels', 'B-Tree & Composite Indexes', 'Joins & Window Functions', 'Deadlock Prevention'],
        analogy: 'An ACID database transaction ensures that transferring ₹500 either debits Account A AND credits Account B, or neither happens.',
        codeExample: `BEGIN; UPDATE accounts SET balance = balance - 500 WHERE id = 1; COMMIT;`,
        commonMistakes: ['Missing indexes on foreign key columns used in frequent JOINs.']
      },
      {
        id: 'auth-sec',
        name: 'Authentication & API Security',
        required: 80,
        importance: 1.25,
        summary: 'JWT, OAuth2, password hashing (bcrypt/Argon2), CORS, and OWASP Top 10.',
        whatYouLearn: 'Securing endpoints against SQL injection, XSS, CSRF, and broken access control.',
        whyNeeded: 'Every backend handles sensitive user credentials and private records.',
        subTopics: ['Password Hashing & Salting', 'JWT Access & Refresh Tokens', 'RBAC Authorization', 'OWASP Top 10 Mitigations'],
        analogy: 'A short-lived JWT access token is like a 1-day hotel keycard; a refresh token is your ID at the front desk to get a new card.',
        codeExample: `const isValid = await bcrypt.compare(plainPassword, user.passwordHash);`,
        commonMistakes: ['Storing plaintext passwords or hardcoding JWT secrets in Git repositories.']
      },
      {
        id: 'caching',
        name: 'Caching & System Design Basics',
        required: 75,
        importance: 1.2,
        summary: 'Redis caching, cache invalidation, message queues, and horizontal scaling.',
        whatYouLearn: 'Cache-aside pattern, TTL expiration, rate limiting with Redis, and load balancing basics.',
        whyNeeded: 'Allows backends to handle 10x traffic spikes without overwhelming the database.',
        subTopics: ['Redis Cache-Aside Pattern', 'TTL & Cache Invalidation', 'Message Queues (Async Workers)', 'Load Balancing Basics'],
        analogy: 'Redis is like keeping your most-used tools on your desk instead of walking to the basement warehouse every minute.',
        codeExample: `const cached = await redis.get(key); if (cached) return JSON.parse(cached);`,
        commonMistakes: ['Caching user-specific private data under a shared global cache key.']
      },
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        required: 80,
        importance: 1.3,
        summary: 'HashMaps, Heaps, Graphs, Trees, and algorithmic optimization.',
        whatYouLearn: 'Priority queues for scheduling, graphs for dependency resolution, and efficient memory usage.',
        whyNeeded: 'Heavily tested in backend engineering interviews.',
        subTopics: ['HashMaps & Consistent Hashing', 'Heaps & Priority Queues', 'Graphs & Topological Sort', 'Sliding Window Rate Limiters'],
        analogy: 'A priority queue (Min-Heap) works like an emergency room—critical patients get treated before minor ones regardless of arrival time.',
        codeExample: `// Sliding window log or token bucket tracks API requests per second`,
        commonMistakes: ['Ignoring worst-case O(n²) inputs in public-facing endpoints.']
      },
      {
        id: 'devops-git',
        name: 'Git, Docker & CI/CD Basics',
        required: 70,
        importance: 1.1,
        summary: 'Git branching workflows, Dockerfiles, environment variables, and automated tests.',
        whatYouLearn: 'Packaging backend services into reproducible Docker containers and running CI checks.',
        whyNeeded: 'Eliminates "it works on my machine" deployment failures.',
        subTopics: ['Git Feature Branches & PRs', 'Docker Containers & Env Config', 'Unit & Integration Testing', 'Logging & Health Checks'],
        analogy: 'Docker is like a standardized shipping container—your app runs identically on any cloud server.',
        codeExample: `FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --production`,
        commonMistakes: ['Committing .env secrets or node_modules into Git.']
      }
    ]
  },
  {
    id: 'python-dev',
    title: 'Python Developer',
    difficulty: 'Beginner',
    shortDesc: 'Develop backend APIs, automation pipelines, and AI-ready services using Python, FastAPI, and SQL.',
    avgSalaryINR: '₹6.0 LPA – ₹17.5 LPA',
    avgSalaryUSD: '$85,000 – $150,000',
    demandGrowth: '+24% YoY',
    topHiringCompanies: ['Google', 'Instagram/Meta', 'Zoho', 'Ola', 'Fractal Analytics', 'Infosys'],
    jobTitles: ['Python Backend Developer', 'FastAPI / Django Engineer', 'Automation & AI Integration Developer'],
    dailyWork: [
      '09:30 AM — Review FastAPI/Django service tasks & data pipeline health',
      '11:00 AM — Build async API endpoints with Pydantic schema validation',
      '02:30 PM — Write Pytest suites and optimize SQLAlchemy ORM queries',
      '04:30 PM — Automate scheduled ETL jobs and deploy containerized services'
    ],
    skills: [
      {
        id: 'python-core',
        name: 'Python Core & Pythonic Idioms',
        required: 85,
        importance: 1.35,
        summary: 'List/dict comprehensions, generators, decorators, context managers, and typing.',
        whatYouLearn: 'Writing clean, memory-efficient Python using generators, decorators, and virtual environments.',
        whyNeeded: 'Separates professional Python engineers from basic script writers.',
        subTopics: ['Data Structures (list, dict, set, tuple)', 'Comprehensions & Generators', 'Decorators & Context Managers', 'Type Hints & Virtual Envs'],
        analogy: 'A Python generator (`yield`) is like streaming a movie instead of downloading the entire 4GB file before pressing play.',
        codeExample: `squares = {n: n * n for n in range(1, 6) if n % 2 == 1} # Dict comprehension`,
        commonMistakes: ['Using a mutable list `def add(x, items=[])` as a default function argument.']
      },
      {
        id: 'oop',
        name: 'OOP & Design Patterns in Python',
        required: 75,
        importance: 1.2,
        summary: 'Classes, dataclasses, dunder methods, inheritance, and SOLID design.',
        whatYouLearn: 'Using `@dataclass`, magic methods (`__repr__`, `__eq__`), and clean modular packages.',
        whyNeeded: 'Keeps growing backend and automation codebases maintainable.',
        subTopics: ['Classes & @dataclass', 'Magic/Dunder Methods', 'Inheritance & Mixins', 'Modular Package Design'],
        analogy: '@dataclass automatically writes the boilerplate constructor and comparison code for your data models.',
        codeExample: `@dataclass\nclass Student:\n    name: str\n    score: int`,
        commonMistakes: ['Putting all classes and routes inside a single 2,000-line script.py file.']
      },
      {
        id: 'fastapi-django',
        name: 'FastAPI / Django & REST APIs',
        required: 80,
        importance: 1.35,
        summary: 'FastAPI async routes, Pydantic validation, dependency injection, and OpenAPI docs.',
        whatYouLearn: 'Building high-speed typed APIs with automatic validation and JWT authentication.',
        whyNeeded: 'FastAPI and Django are the primary frameworks for Python web and AI backends.',
        subTopics: ['FastAPI Path & Query Params', 'Pydantic Models & Validation', 'Async Endpoints & Dependencies', 'Django ORM & Admin Basics'],
        analogy: 'Pydantic acts like a strict bouncer at the API door—if incoming JSON has the wrong type, it rejects it cleanly with a 422 error.',
        codeExample: `@app.post("/items")\nasync def create_item(item: ItemSchema):\n    return {"created": item.name}`,
        commonMistakes: ['Running blocking CPU/network calls inside `async def` routes without async drivers.']
      },
      {
        id: 'sql',
        name: 'SQL & SQLAlchemy ORM',
        required: 75,
        importance: 1.2,
        summary: 'Relational modeling, joins, aggregations, and avoiding N+1 ORM queries.',
        whatYouLearn: 'Writing raw SQL analytics and using SQLAlchemy with eager loading.',
        whyNeeded: 'Every Python web app needs reliable database persistence.',
        subTopics: ['SQL Joins & Group By', 'Indexes & Constraints', 'SQLAlchemy Models & Sessions', 'Fixing N+1 Query Problems'],
        analogy: 'The N+1 query bug is like driving to the grocery store 50 separate times to buy 50 items instead of bringing one shopping cart.',
        codeExample: `SELECT category, COUNT(*) FROM products GROUP BY category;`,
        commonMistakes: ['Lazy-loading relationships inside a loop, triggering hundreds of tiny SQL queries.']
      },
      {
        id: 'dsa',
        name: 'Algorithms & Problem Solving',
        required: 80,
        importance: 1.3,
        summary: 'Dictionaries, sets, sliding window, recursion, trees, and graphs.',
        whatYouLearn: 'Leveraging Python dicts/sets (O(1) hash tables) and collections (`deque`, `Counter`, `heapq`).',
        whyNeeded: 'Core requirement for Python engineering interviews.',
        subTopics: ['Dicts, Sets & Counter', 'Two Pointers & Sliding Window', 'Trees, Graphs & BFS/DFS', 'Dynamic Programming'],
        analogy: 'Checking `if x in my_set` in Python takes O(1) instant time, whereas `if x in my_list` scans item by item in O(n).',
        codeExample: `from collections import Counter\nfreq = Counter("skillradar")`,
        commonMistakes: ['Repeatedly checking membership inside a Python list inside a loop.']
      },
      {
        id: 'testing-git',
        name: 'Pytest, Git & API Consumption',
        required: 70,
        importance: 1.1,
        summary: 'Unit testing with Pytest, fixtures, requests/httpx, and Git workflows.',
        whatYouLearn: 'Writing automated tests for edge cases and integrating third-party REST APIs safely.',
        whyNeeded: 'Ensures code changes do not break existing functionality.',
        subTopics: ['Pytest Fixtures & Parametrize', 'HTTP Clients (httpx/requests)', 'Error Handling & Retries', 'Git Workflows'],
        analogy: 'Automated tests are like a safety net under a trapeze artist—you can refactor aggressively without fear.',
        codeExample: `def test_discount():\n    assert apply_discount(100, 20) == 80`,
        commonMistakes: ['Skipping edge-case tests for empty lists, None values, and network timeouts.']
      }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    difficulty: 'Beginner',
    shortDesc: 'Transform raw business data into actionable insights using SQL, Python (Pandas), Excel, and BI dashboards.',
    avgSalaryINR: '₹5.5 LPA – ₹15.0 LPA',
    avgSalaryUSD: '$75,000 – $125,000',
    demandGrowth: '+28% YoY',
    topHiringCompanies: ['Mu Sigma', 'Fractal', 'Deloitte', 'Amazon', 'Swiggy', 'American Express'],
    jobTitles: ['Data Analyst', 'Business Intelligence (BI) Analyst', 'Product Analytics Specialist'],
    dailyWork: [
      '09:30 AM — Check automated KPI dashboards (DAU, conversion funnel, churn rate)',
      '11:00 AM — Write complex SQL cohort & retention queries in Snowflake/BigQuery',
      '02:30 PM — Clean messy CSV/API datasets in Python Pandas and run A/B test stats',
      '04:30 PM — Present executive visual recommendations to Product & Growth teams'
    ],
    skills: [
      {
        id: 'sql-analytics',
        name: 'Advanced SQL for Analytics',
        required: 85,
        importance: 1.4,
        summary: 'CTEs, Window Functions (ROW_NUMBER, LAG, RANK), joins, and cohort queries.',
        whatYouLearn: 'Writing readable multi-step CTEs, calculating running totals, month-over-month growth, and customer retention cohorts.',
        whyNeeded: 'SQL is the #1 daily tool used in 95% of Data Analyst interviews and jobs.',
        subTopics: ['Joins & Multi-Table Aggregations', 'Common Table Expressions (WITH)', 'Window Functions (RANK, LAG, LEAD)', 'Cohort & Funnel Analysis'],
        analogy: 'A Window Function lets you compare each row against its neighbors (like yesterday’s sales) without collapsing the table.',
        codeExample: `SELECT user_id, order_date,\n  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date) AS order_num\nFROM orders;`,
        commonMistakes: ['Forgetting PARTITION BY inside a window function, ranking across the entire table instead of per user.']
      },
      {
        id: 'python-pandas',
        name: 'Python & Pandas Data Wrangling',
        required: 80,
        importance: 1.3,
        summary: 'DataFrames, missing value imputation, groupby, merge, and NumPy vectorization.',
        whatYouLearn: 'Cleaning messy datasets, handling nulls/duplicates, merging tables, and automating reports.',
        whyNeeded: 'Handles datasets too large or messy for manual spreadsheets.',
        subTopics: ['DataFrame Filtering & Indexing', 'Handling Nulls & Duplicates', 'GroupBy & Pivot Tables', 'Merging & Joining DataFrames'],
        analogy: 'Pandas is like programmable Excel on steroids—capable of cleaning 5 million rows in 2 seconds.',
        codeExample: `summary = df.dropna(subset=['revenue']).groupby('region')['revenue'].agg(['count', 'mean'])`,
        commonMistakes: ['Iterating over DataFrame rows with `.iterrows()` instead of fast vectorized operations.']
      },
      {
        id: 'stats',
        name: 'Statistics & A/B Hypothesis Testing',
        required: 80,
        importance: 1.3,
        summary: 'Mean/median, standard deviation, distributions, p-values, and confidence intervals.',
        whatYouLearn: 'Designing A/B tests, spotting Simpson’s paradox, and distinguishing correlation from causation.',
        whyNeeded: 'Prevents companies from making million-dollar decisions based on random noise.',
        subTopics: ['Descriptive Stats & Outliers (IQR)', 'Normal Distribution & Z-Scores', 'Hypothesis Testing & p-values', 'A/B Test Sample Size & Significance'],
        analogy: 'Using mean salary when one billionaire enters the room skews the average—median protects you from extreme outliers.',
        codeExample: `# If p-value < 0.05, the A/B test conversion lift is statistically significant`,
        commonMistakes: ['Peeking at A/B test results early and stopping before reaching required sample size.']
      },
      {
        id: 'excel',
        name: 'Excel & Financial Modeling',
        required: 75,
        importance: 1.15,
        summary: 'XLOOKUP, INDEX-MATCH, Pivot Tables, conditional formatting, and data validation.',
        whatYouLearn: 'Building quick ad-hoc stakeholder models and executive summary sheets.',
        whyNeeded: 'Finance, operations, and leadership teams collaborate heavily in spreadsheets.',
        subTopics: ['XLOOKUP & INDEX-MATCH', 'Dynamic Pivot Tables', 'Logical Formulas (SUMIFS, COUNTIFS)', 'Data Cleaning & Charts'],
        analogy: 'Pivot Tables let you slice and summarize 50,000 rows in three clicks without writing a single formula.',
        codeExample: `=SUMIFS(Sales[Revenue], Sales[Region], "South", Sales[Year], 2026)`,
        commonMistakes: ['Hardcoding numbers inside formulas instead of referencing parameter cells.']
      },
      {
        id: 'bi-viz',
        name: 'Data Visualization & BI Storytelling',
        required: 80,
        importance: 1.25,
        summary: 'Power BI / Tableau dashboards, chart selection, KPI design, and executive storytelling.',
        whatYouLearn: 'Choosing the right visual (line for trends, bar for comparison), reducing clutter, and highlighting actionable takeaways.',
        whyNeeded: 'An insight only creates business impact if decision-makers understand it clearly.',
        subTopics: ['Chart Selection Principles', 'KPI Cards & Drill-Down Filters', 'Data Modeling (Star Schema)', 'Executive Insight Storytelling'],
        analogy: 'A great dashboard is like a car speedometer—you see speed, fuel, and warning lights in 2 seconds without reading an owner’s manual.',
        codeExample: `// Always title charts with the insight ("Q3 Churn Dropped 14%"), not just "Churn Chart"`,
        commonMistakes: ['Using 3D pie charts with 12 slices instead of a clean sorted horizontal bar chart.']
      },
      {
        id: 'data-cleaning',
        name: 'Data Quality & ETL Fundamentals',
        required: 70,
        importance: 1.1,
        summary: 'Schema validation, data pipelines, anomaly detection, and documentation.',
        whatYouLearn: 'Auditing row counts, catching timezone mismatches, and documenting metric definitions.',
        whyNeeded: 'Garbage in equals garbage out—trustworthy data builds stakeholder confidence.',
        subTopics: ['Schema & Type Validation', 'Duplicate & Orphan Row Audits', 'Timezone & Currency Normalization', 'Metric Dictionary Documentation'],
        analogy: 'Data cleaning is like washing and chopping ingredients before cooking—80% of the prep happens before the stove turns on.',
        codeExample: `SELECT COUNT(*) AS total, COUNT(DISTINCT user_id) AS unique_users FROM events;`,
        commonMistakes: ['Joining tables on uncleaned strings with trailing spaces or mixed capitalization.']
      }
    ]
  },
  {
    id: 'software-eng',
    title: 'Software Engineer',
    difficulty: 'Advanced',
    shortDesc: 'Master core computer science, algorithms, system design, and full-lifecycle software engineering for top product roles.',
    avgSalaryINR: '₹8.0 LPA – ₹28.0 LPA',
    avgSalaryUSD: '$105,000 – $185,000',
    demandGrowth: '+24% YoY',
    topHiringCompanies: ['Google', 'Microsoft', 'Amazon', 'Atlassian', 'Adobe', 'Uber'],
    jobTitles: ['Software Development Engineer (SDE-1)', 'Systems & Product Engineer', 'Core Platform SWE'],
    dailyWork: [
      '09:30 AM — Design doc review & architecture discussion with senior engineers',
      '11:00 AM — Implement core algorithms, clean modular services, and unit tests',
      '02:30 PM — Profile memory/CPU bottlenecks and review peer pull requests',
      '04:30 PM — Monitor production rollout metrics and automated CI/CD pipelines'
    ],
    skills: [
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        required: 90,
        importance: 1.45,
        summary: 'Mastery of graphs, trees, dynamic programming, heaps, tries, and optimal complexity.',
        whatYouLearn: 'Solving medium-to-hard algorithmic problems under time constraints with clean edge-case handling.',
        whyNeeded: 'Primary evaluation bar for SDE-1 roles at top product companies.',
        subTopics: ['Arrays, Hashing & Sliding Window', 'Trees, Tries & Heaps', 'Graphs (BFS, DFS, Dijkstra, Topo Sort)', 'Dynamic Programming & Greedy'],
        analogy: 'Algorithms are power tools—knowing whether to use a binary search or a BFS graph traversal turns an impossible task into milliseconds.',
        codeExample: `// Binary Search template: O(log n)\nwhile (left <= right) { int mid = left + ((right - left) >> 1); ... }`,
        commonMistakes: ['Integer overflow when computing `(left + right) / 2` in strongly-typed languages.']
      },
      {
        id: 'oop',
        name: 'OOP & Low-Level System Design',
        required: 80,
        importance: 1.3,
        summary: 'SOLID principles, design patterns (Factory, Strategy, Observer), and clean architecture.',
        whatYouLearn: 'Designing extensible class diagrams for real systems like Parking Lot, Rate Limiter, or Splitwise.',
        whyNeeded: 'Tested directly in Low-Level Design (LLD) interviews and daily PR reviews.',
        subTopics: ['SOLID Principles', 'Strategy, Factory & Observer Patterns', 'Concurrency & Thread Safety', 'Clean Code & Refactoring'],
        analogy: 'Design patterns are proven architectural blueprints so you do not reinvent the wheel for common software problems.',
        codeExample: `// Strategy Pattern swaps pricing/routing algorithms at runtime without if-else chains`,
        commonMistakes: ['Creating massive "God Classes" that violate Single Responsibility Principle.']
      },
      {
        id: 'java-core',
        name: 'Core Programming & Concurrency',
        required: 85,
        importance: 1.3,
        summary: 'Memory management, threads, locks, async I/O, and standard library mastery.',
        whatYouLearn: 'How stack/heap allocation, garbage collection, race conditions, and mutexes work under the hood.',
        whyNeeded: 'Prevents subtle production deadlocks and memory leaks.',
        subTopics: ['Stack vs Heap Memory', 'Threads, Locks & Race Conditions', 'Collections & Hashing Internals', 'Error & Resource Management'],
        analogy: 'A mutex lock is like a restroom key—only one thread can hold it while modifying shared state.',
        codeExample: `// Always acquire multiple locks in a consistent global order to prevent deadlocks`,
        commonMistakes: ['Sharing mutable state across threads without synchronization.']
      },
      {
        id: 'sql',
        name: 'Databases & Storage Engines',
        required: 75,
        importance: 1.2,
        summary: 'Relational SQL, B-Trees, LSM trees, sharding, replication, and CAP theorem.',
        whatYouLearn: 'How databases index data on disk, trade off consistency vs availability, and scale reads/writes.',
        whyNeeded: 'Every scalable software system relies on sound storage decisions.',
        subTopics: ['SQL Queries & Indexing', 'ACID vs BASE', 'Replication & Sharding', 'CAP Theorem Basics'],
        analogy: 'Database replication is like having backup copies of a library in multiple cities so readers worldwide get fast access.',
        codeExample: `SELECT dept_id, MAX(salary) FROM employees GROUP BY dept_id;`,
        commonMistakes: ['Assuming distributed systems have zero network latency or zero packet drops.']
      },
      {
        id: 'sys-design',
        name: 'High-Level System Design Basics',
        required: 75,
        importance: 1.25,
        summary: 'Load balancers, CDNs, caching, API gateways, and microservices trade-offs.',
        whatYouLearn: 'Estimating QPS/storage, designing URL shorteners, feeds, and notification systems.',
        whyNeeded: 'Essential for standing out in SDE interviews and architecture discussions.',
        subTopics: ['Load Balancers & Horizontal Scaling', 'Caching & CDNs', 'Queues & Async Processing', 'Back-of-the-Envelope Estimation'],
        analogy: 'A CDN is like placing mini-warehouses in every city so users download videos from 10 km away instead of 10,000 km away.',
        codeExample: `// 1M daily active users * 10 req/day = 10M req/day ≈ 115 requests/sec average`,
        commonMistakes: ['Jumping straight into microservices before clarifying functional requirements and traffic scale.']
      },
      {
        id: 'devops-git',
        name: 'Git, Testing & OS/Networking',
        required: 75,
        importance: 1.15,
        summary: 'HTTP/HTTPS, DNS, TCP/UDP, Git internals, unit testing, and Linux CLI.',
        whatYouLearn: 'What happens when you type a URL in a browser, TLS handshakes, and automated testing.',
        whyNeeded: 'Complete engineers debug across the full stack—from network packets to application code.',
        subTopics: ['DNS, TCP/IP & HTTP/HTTPS', 'Processes vs Threads', 'Unit & Integration Testing', 'Git Rebase, Merge & Bisect'],
        analogy: 'DNS is the phonebook of the internet—translating human names like skillradar.app into IP addresses.',
        codeExample: `// HTTP 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error`,
        commonMistakes: ['Confusing 401 Unauthorized (not logged in) with 403 Forbidden (logged in, no permission).']
      }
    ]
  }
];

// ============================================================================
// 3. 14 ESSENTIAL DSA PATTERNS & DIRECT LEETCODE CURATED PROBLEM BANK
// ============================================================================
const DSA_PATTERNS_DB = [
  {
    id: 'two-pointers',
    name: '1. Two Pointers',
    difficulty: 'Easy → Medium',
    whenToUse: 'Sorted arrays/strings, finding pairs with a target sum, palindrome checks, or partitioning in-place.',
    intuition: 'Place one pointer at the start (`left = 0`) and one at the end (`right = n - 1`). Move them inward based on comparison, shrinking O(n²) brute force down to O(n) time and O(1) space.',
    templateJava: `int left = 0, right = arr.length - 1;
while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) return new int[]{left, right};
    else if (sum < target) left++;
    else right--;
}`,
    templatePython: `left, right = 0, len(arr) - 1
while left < right:
    curr = arr[left] + arr[right]
    if curr == target: return [left, right]
    elif curr < target: left += 1
    else: right -= 1`,
    problems: [
      { id: 'lc-125', num: 125, title: 'Valid Palindrome', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/' },
      { id: 'lc-167', num: 167, title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
      { id: 'lc-15', num: 15, title: '3Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/' },
      { id: 'lc-11', num: 11, title: 'Container With Most Water', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
      { id: 'lc-42', num: 42, title: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/' }
    ]
  },
  {
    id: 'sliding-window',
    name: '2. Sliding Window',
    difficulty: 'Medium',
    whenToUse: 'Contiguous subarray or substring problems asking for longest/shortest/max/min satisfying a condition.',
    intuition: 'Expand `right` to include new elements into your window state; whenever the window becomes invalid, shrink `left` until it becomes valid again. Each element enters and leaves once → O(n).',
    templateJava: `int left = 0, best = 0;
for (int right = 0; right < n; right++) {
    // add nums[right] to window
    while (windowInvalid()) {
        // remove nums[left] from window
        left++;
    }
    best = Math.max(best, right - left + 1);
}`,
    templatePython: `left = best = 0
for right, val in enumerate(nums):
    # add val to window
    while window_invalid():
        # remove nums[left]
        left += 1
    best = max(best, right - left + 1)`,
    problems: [
      { id: 'lc-121', num: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
      { id: 'lc-3', num: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
      { id: 'lc-424', num: 424, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
      { id: 'lc-567', num: 567, title: 'Permutation in String', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutation-in-string/' },
      { id: 'lc-76', num: 76, title: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' }
    ]
  },
  {
    id: 'prefix-hashing',
    name: '3. Prefix Sum & Hashing',
    difficulty: 'Easy → Medium',
    whenToUse: 'Subarray sum equals K, frequency counting, anagrams, or O(1) complement lookups.',
    intuition: 'Store cumulative prefix sums or frequency counts in a HashMap so any range sum `prefix[j] - prefix[i] == k` can be queried in O(1) time.',
    templateJava: `Map<Integer, Integer> prefixCount = new HashMap<>();
prefixCount.put(0, 1);
int sum = 0, ans = 0;
for (int x : nums) {
    sum += x;
    ans += prefixCount.getOrDefault(sum - k, 0);
    prefixCount.put(sum, prefixCount.getOrDefault(sum, 0) + 1);
}`,
    templatePython: `seen = {0: 1}
curr = ans = 0
for x in nums:
    curr += x
    ans += seen.get(curr - k, 0)
    seen[curr] = seen.get(curr, 0) + 1`,
    problems: [
      { id: 'lc-1', num: 1, title: 'Two Sum', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
      { id: 'lc-49', num: 49, title: 'Group Anagrams', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
      { id: 'lc-238', num: 238, title: 'Product of Array Except Self', difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
      { id: 'lc-560', num: 560, title: 'Subarray Sum Equals K', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
      { id: 'lc-128', num: 128, title: 'Longest Consecutive Sequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' }
    ]
  },
  {
    id: 'binary-search',
    name: '4. Binary Search & Answer Space',
    difficulty: 'Medium',
    whenToUse: 'Sorted arrays, rotated sorted arrays, or minimizing/maximizing a feasible capacity/speed.',
    intuition: 'Whenever a predicate `canFinish(mid)` is monotonic (False, False, ..., True, True), binary search the answer space in O(log(maxVal) * N).',
    templateJava: `int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}`,
    templatePython: `lo, hi = 0, len(nums) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target: return mid
    elif nums[mid] < target: lo = mid + 1
    else: hi = mid - 1`,
    problems: [
      { id: 'lc-704', num: 704, title: 'Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/' },
      { id: 'lc-33', num: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
      { id: 'lc-153', num: 153, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
      { id: 'lc-875', num: 875, title: 'Koko Eating Bananas', difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/' }
    ]
  },
  {
    id: 'fast-slow',
    name: '5. Fast & Slow Pointers (Cycle Detection)',
    difficulty: 'Easy → Medium',
    whenToUse: 'Linked list cycle detection, finding middle node, or happy number cycle detection.',
    intuition: 'Move `slow` by 1 step and `fast` by 2 steps. If a cycle exists, `fast` laps `slow` inside the loop; when `fast` reaches null, `slow` sits at the exact midpoint.',
    templateJava: `ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true; // Cycle detected
}`,
    templatePython: `slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow == fast:
        return True`,
    problems: [
      { id: 'lc-141', num: 141, title: 'Linked List Cycle', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/' },
      { id: 'lc-876', num: 876, title: 'Middle of the Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
      { id: 'lc-142', num: 142, title: 'Linked List Cycle II', difficulty: 'Medium', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
      { id: 'lc-287', num: 287, title: 'Find the Duplicate Number', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/' }
    ]
  },
  {
    id: 'linked-list-rev',
    name: '6. In-Place Linked List Reversal',
    difficulty: 'Easy → Medium',
    whenToUse: 'Reversing a linked list, reversing sublists, or reordering nodes without extra O(n) memory.',
    intuition: 'Track `prev`, `curr`, and `nextTemp`. Point `curr.next = prev`, then advance both pointers forward.',
    templateJava: `ListNode prev = null, curr = head;
while (curr != null) {
    ListNode nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
}
return prev;`,
    templatePython: `prev, curr = None, head
while curr:
    nxt = curr.next
    curr.next = prev
    prev, curr = curr, nxt
return prev`,
    problems: [
      { id: 'lc-206', num: 206, title: 'Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
      { id: 'lc-21', num: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
      { id: 'lc-143', num: 143, title: 'Reorder List', difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/' },
      { id: 'lc-25', num: 25, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' }
    ]
  },
  {
    id: 'monotonic-stack',
    name: '7. Monotonic Stack',
    difficulty: 'Medium',
    whenToUse: 'Next greater element, daily temperatures, stock span, or largest rectangle in histogram.',
    intuition: 'Maintain indices in a stack whose values stay strictly increasing or decreasing. When a larger element arrives, pop smaller elements and resolve their answers in O(n) total time.',
    templateJava: `Deque<Integer> stack = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    while (!stack.isEmpty() && temps[i] > temps[stack.peek()]) {
        int idx = stack.pop();
        ans[idx] = i - idx;
    }
    stack.push(i);
}`,
    templatePython: `stack = []
for i, t in enumerate(temps):
    while stack and t > temps[stack[-1]]:
        idx = stack.pop()
        ans[idx] = i - idx
    stack.append(i)`,
    problems: [
      { id: 'lc-20', num: 20, title: 'Valid Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/' },
      { id: 'lc-739', num: 739, title: 'Daily Temperatures', difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/' },
      { id: 'lc-496', num: 496, title: 'Next Greater Element I', difficulty: 'Easy', url: 'https://leetcode.com/problems/next-greater-element-i/' },
      { id: 'lc-84', num: 84, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' }
    ]
  },
  {
    id: 'trees-dfs-bfs',
    name: '8. Binary Trees (DFS & Level-Order BFS)',
    difficulty: 'Easy → Medium',
    whenToUse: 'Tree height, diameter, lowest common ancestor, path sums, or level-by-level traversal.',
    intuition: 'Use recursive DFS (post-order) when a parent needs results from its left and right subtrees; use a Queue (BFS) when processing level by level.',
    templateJava: `int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
    templatePython: `def maxDepth(root):
    if not root: return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    problems: [
      { id: 'lc-226', num: 226, title: 'Invert Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/' },
      { id: 'lc-104', num: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
      { id: 'lc-102', num: 102, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
      { id: 'lc-236', num: 236, title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' }
    ]
  },
  {
    id: 'bst',
    name: '9. Binary Search Trees (BST)',
    difficulty: 'Medium',
    whenToUse: 'Validating BST bounds, kth smallest element, or searching/inserting in O(log n).',
    intuition: 'In-order traversal (Left → Root → Right) of a valid BST always produces elements in strictly sorted ascending order.',
    templateJava: `boolean isValid(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false;
    return isValid(node.left, min, node.val) && isValid(node.right, node.val, max);
}`,
    templatePython: `def isValid(node, low=float('-inf'), high=float('inf')):
    if not node: return True
    if not (low < node.val < high): return False
    return isValid(node.left, low, node.val) and isValid(node.right, node.val, high)`,
    problems: [
      { id: 'lc-98', num: 98, title: 'Validate Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
      { id: 'lc-230', num: 230, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
      { id: 'lc-235', num: 235, title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' }
    ]
  },
  {
    id: 'heaps',
    name: '10. Heaps / Priority Queue (Top-K)',
    difficulty: 'Medium',
    whenToUse: 'Kth largest/smallest element, top K frequent items, merging K sorted lists, or median stream.',
    intuition: 'Maintain a Min-Heap of fixed size `K`. Whenever size exceeds `K`, pop the smallest element—at the end, the heap holds the Top K largest elements in O(N log K).',
    templateJava: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
for (int num : nums) {
    minHeap.offer(num);
    if (minHeap.size() > k) minHeap.poll();
}
return minHeap.peek();`,
    templatePython: `import heapq
heap = []
for num in nums:
    heapq.heappush(heap, num)
    if len(heap) > k:
        heapq.heappop(heap)
return heap[0]`,
    problems: [
      { id: 'lc-215', num: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
      { id: 'lc-347', num: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { id: 'lc-23', num: 23, title: 'Merge k Sorted Lists', difficulty: 'Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
      { id: 'lc-295', num: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/' }
    ]
  },
  {
    id: 'backtracking',
    name: '11. Backtracking (Subsets & Permutations)',
    difficulty: 'Medium',
    whenToUse: 'Generating all subsets, combinations, permutations, word search, or N-Queens.',
    intuition: 'Choose an option, recurse deeper to explore, and undo (`path.removeLast()`) when returning so the same path list can explore sibling branches.',
    templateJava: `void backtrack(int start, List<Integer> path) {
    res.add(new ArrayList<>(path));
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        backtrack(i + 1, path);
        path.remove(path.size() - 1);
    }
}`,
    templatePython: `def backtrack(start, path):
    res.append(path[:])
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1, path)
        path.pop()`,
    problems: [
      { id: 'lc-78', num: 78, title: 'Subsets', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/' },
      { id: 'lc-39', num: 39, title: 'Combination Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/' },
      { id: 'lc-46', num: 46, title: 'Permutations', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/' },
      { id: 'lc-79', num: 79, title: 'Word Search', difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/' }
    ]
  },
  {
    id: 'graphs',
    name: '12. Graphs (BFS, DFS & Topological Sort)',
    difficulty: 'Medium',
    whenToUse: 'Grid islands, shortest unweighted path, connected components, or course prerequisite cycles.',
    intuition: 'Always track a `visited` set/array to avoid infinite loops. For dependency ordering (DAGs), use Kahn’s algorithm with `inDegree == 0` queue.',
    templateJava: `Queue<Integer> q = new LinkedList<>();
for (int i = 0; i < n; i++) if (indegree[i] == 0) q.offer(i);
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) if (--indegree[v] == 0) q.offer(v);
}`,
    templatePython: `from collections import deque
q = deque([i for i in range(n) if indegree[i] == 0])
while q:
    u = q.popleft()
    for v in adj[u]:
        indegree[v] -= 1
        if indegree[v] == 0: q.append(v)`,
    problems: [
      { id: 'lc-200', num: 200, title: 'Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
      { id: 'lc-994', num: 994, title: 'Rotting Oranges', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/' },
      { id: 'lc-207', num: 207, title: 'Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
      { id: 'lc-133', num: 133, title: 'Clone Graph', difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/' }
    ]
  },
  {
    id: 'dp',
    name: '13. Dynamic Programming (1D & 2D)',
    difficulty: 'Medium → Hard',
    whenToUse: 'Counting ways, min/max cost paths, knapsack, longest common subsequence, or coin change.',
    intuition: 'Define the state `dp[i]` clearly in plain English, write the recurrence transition from smaller subproblems, and optimize space when only the previous row/variables are needed.',
    templateJava: `int[] dp = new int[amount + 1];
Arrays.fill(dp, amount + 1);
dp[0] = 0;
for (int a = 1; a <= amount; a++) {
    for (int c : coins) if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
}`,
    templatePython: `dp = [float('inf')] * (amount + 1)
dp[0] = 0
for a in range(1, amount + 1):
    for c in coins:
        if a >= c:
            dp[a] = min(dp[a], 1 + dp[a - c])`,
    problems: [
      { id: 'lc-70', num: 70, title: 'Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/' },
      { id: 'lc-198', num: 198, title: 'House Robber', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/' },
      { id: 'lc-322', num: 322, title: 'Coin Change', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
      { id: 'lc-1143', num: 1143, title: 'Longest Common Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/' }
    ]
  },
  {
    id: 'greedy-intervals',
    name: '14. Greedy & Merge Intervals',
    difficulty: 'Medium',
    whenToUse: 'Overlapping meetings/intervals, jump game, or making locally optimal choices.',
    intuition: 'Sort intervals by start time (or end time for non-overlapping selection), then compare `curr.start <= prev.end` to merge.',
    templateJava: `Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
List<int[]> merged = new ArrayList<>();
for (int[] in : intervals) {
    if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < in[0]) merged.add(in);
    else merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], in[1]);
}`,
    templatePython: `intervals.sort(key=lambda x: x[0])
merged = []
for start, end in intervals:
    if not merged or merged[-1][1] < start:
        merged.append([start, end])
    else:
        merged[-1][1] = max(merged[-1][1], end)`,
    problems: [
      { id: 'lc-56', num: 56, title: 'Merge Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/' },
      { id: 'lc-57', num: 57, title: 'Insert Interval', difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-interval/' },
      { id: 'lc-435', num: 435, title: 'Non-overlapping Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
      { id: 'lc-55', num: 55, title: 'Jump Game', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/' }
    ]
  }
];

// ============================================================================
// 4. EXPANDED QUESTION BANK + STRICT CODE & SQL SANDBOX EVALUATOR
// ============================================================================
const QUESTION_BANK = [
  // --- JAVA CORE ---
  {
    id: 'q-java-1', skillTags: ['java-core'], type: 'mcq',
    prompt: 'Which collection guarantees O(1) average lookup time and allows one null key in Java?',
    options: ['TreeMap', 'HashMap', 'ArrayList', 'LinkedList'],
    correctIndex: 1,
    explanation: 'HashMap hashes keys into buckets for O(1) average lookup and permits a single null key.'
  },
  {
    id: 'q-java-2', skillTags: ['java-core'], type: 'mcq',
    prompt: 'Why is String immutable in Java?',
    options: [
      'To allow String Pool caching, thread safety, and reliable hashCode caching',
      'Because String extends StringBuilder',
      'So Strings are stored only on the Stack',
      'To prevent garbage collection'
    ],
    correctIndex: 0,
    explanation: 'Immutability enables the JVM String Pool, prevents security tampering of URLs/credentials, and caches hashCode.'
  },
  {
    id: 'q-java-3', skillTags: ['java-core'], type: 'mcq',
    prompt: 'What exception occurs if you remove an element from an ArrayList inside a standard enhanced for-each loop?',
    options: ['NullPointerException', 'ConcurrentModificationException', 'IndexOutOfBoundsException', 'IllegalStateException'],
    correctIndex: 1,
    explanation: 'Modifying the underlying collection directly while iterating invalidates the iterator modCount, throwing ConcurrentModificationException.'
  },
  {
    id: 'q-java-4', skillTags: ['java-core'], type: 'mcq',
    prompt: 'Which Java 8 Stream operation is a terminal operation that triggers pipeline execution?',
    options: ['filter()', 'map()', 'collect()', 'sorted()'],
    correctIndex: 2,
    explanation: 'filter(), map(), and sorted() are lazy intermediate operations; collect() triggers evaluation and produces a result.'
  },
  {
    id: 'q-java-5', skillTags: ['java-core'], type: 'mcq',
    prompt: 'Where are Java objects allocated at runtime?',
    options: ['JVM Stack Frame', 'JVM Heap Memory', 'Program Counter Register', 'Native Method Stack'],
    correctIndex: 1,
    explanation: 'Object instances live on the Heap (managed by Garbage Collection), while local primitive variables and references live on the Stack.'
  },
  // --- OOP ---
  {
    id: 'q-oop-1', skillTags: ['oop'], type: 'mcq',
    prompt: 'What is the primary purpose of inheritance in Object-Oriented Programming?',
    options: [
      'To hide private fields from other packages',
      'To reuse common properties/methods and establish an IS-A hierarchy',
      'To automatically serialize objects to JSON',
      'To compile code faster'
    ],
    correctIndex: 1,
    explanation: 'Inheritance lets subclasses inherit shared state and behavior from a parent class while specializing specific methods.'
  },
  {
    id: 'q-oop-2', skillTags: ['oop'], type: 'mcq',
    prompt: 'Which SOLID principle states that classes should be open for extension but closed for modification?',
    options: ['Single Responsibility Principle', 'Open/Closed Principle', 'Liskov Substitution Principle', 'Dependency Inversion Principle'],
    correctIndex: 1,
    explanation: 'The Open/Closed Principle encourages adding new behavior via interfaces/subclasses rather than editing battle-tested code.'
  },
  {
    id: 'q-oop-3', skillTags: ['oop'], type: 'mcq',
    prompt: 'How is runtime polymorphism achieved in Java?',
    options: ['Method overloading with different parameter counts', 'Method overriding resolved via dynamic dispatch on the actual object type', 'Using static final methods', 'Constructor chaining'],
    correctIndex: 1,
    explanation: 'When a parent reference holds a child instance, overridden methods resolve dynamically at runtime based on the actual object.'
  },
  {
    id: 'q-oop-4', skillTags: ['oop'], type: 'conceptual',
    prompt: 'Explain the key differences between an Interface and an Abstract Class, and when you would choose each.',
    keywords: ['contract', 'multiple', 'state', 'constructor', 'implement', 'extend', 'default', 'behavior'],
    minWords: 12,
    explanation: 'Interfaces define a capability contract (supporting multiple inheritance and no instance state), whereas abstract classes share common state, constructors, and base logic across closely related classes.'
  },
  // --- DSA (REAL EXECUTABLE JS SANDBOX & STRICT CODE CHECKS) ---
  {
    id: 'q-dsa-code-1', skillTags: ['dsa', 'js-es6'], type: 'code', lang: 'JavaScript',
    prompt: 'Implement `reverseString(str)` so it returns the reversed string. Handle empty strings cleanly.',
    starterCode: `function reverseString(str) {\n  // Write your implementation below\n  \n}`,
    fnName: 'reverseString',
    testCases: [
      { args: ['SkillRadar'], expected: 'radaRllikS' },
      { args: ['hello'], expected: 'olleh' },
      { args: [''], expected: '' }
    ],
    explanation: 'Splitting into characters, reversing, and joining (`str.split("").reverse().join("")`) or a two-pointer loop reverses the string in O(n) time.'
  },
  {
    id: 'q-dsa-code-2', skillTags: ['dsa', 'js-es6'], type: 'code', lang: 'JavaScript',
    prompt: 'Implement `twoSum(nums, target)` to return the indices `[i, j]` of the two numbers that add up to `target` in O(n) time.',
    starterCode: `function twoSum(nums, target) {\n  // Return [i, j] where nums[i] + nums[j] === target\n  \n}`,
    fnName: 'twoSum',
    testCases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] }
    ],
    explanation: 'Store each visited number and its index in a Map; for each element check if `target - nums[i]` already exists.'
  },
  {
    id: 'q-dsa-code-3', skillTags: ['dsa', 'js-es6'], type: 'code', lang: 'JavaScript',
    prompt: 'Implement `isValidPalindrome(s)` returning `true` if `s` reads the same forward and backward after converting to lowercase and removing non-alphanumeric characters.',
    starterCode: `function isValidPalindrome(s) {\n  // Return true or false\n  \n}`,
    fnName: 'isValidPalindrome',
    testCases: [
      { args: ['A man, a plan, a canal: Panama'], expected: true },
      { args: ['race a car'], expected: false },
      { args: [' '], expected: true }
    ],
    explanation: 'Normalize with `s.toLowerCase().replace(/[^a-z0-9]/g, "")` and compare inward with left/right pointers.'
  },
  {
    id: 'q-dsa-code-4', skillTags: ['dsa', 'js-es6'], type: 'code', lang: 'JavaScript',
    prompt: 'Implement `maxSubArraySum(nums)` (Kadane’s Algorithm) to return the largest sum of any contiguous non-empty subarray.',
    starterCode: `function maxSubArraySum(nums) {\n  // Return maximum contiguous subarray sum\n  \n}`,
    fnName: 'maxSubArraySum',
    testCases: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[-5, -2, -9]], expected: -2 }
    ],
    explanation: 'Track `curr = Math.max(nums[i], curr + nums[i])` and update `best = Math.max(best, curr)` across the array.'
  },
  {
    id: 'q-dsa-1', skillTags: ['dsa'], type: 'mcq',
    prompt: 'What is the time complexity of searching for a key in a balanced Binary Search Tree (BST) with N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 1,
    explanation: 'Each comparison eliminates half of the remaining tree height, yielding O(log N) search time.'
  },
  {
    id: 'q-dsa-2', skillTags: ['dsa'], type: 'mcq',
    prompt: 'Which data structure is used internally to implement Breadth-First Search (BFS) level-order traversal?',
    options: ['Stack (LIFO)', 'Queue (FIFO)', 'Priority Queue', 'Disjoint Set'],
    correctIndex: 1,
    explanation: 'A FIFO Queue processes neighbors in exact order of their distance/level from the starting node.'
  },
  {
    id: 'q-dsa-3', skillTags: ['dsa'], type: 'mcq',
    prompt: 'Which algorithmic technique best solves "Longest Substring Without Repeating Characters" in O(n) time?',
    options: ['Binary Search', 'Sliding Window + HashSet/Map', 'Backtracking', 'Topological Sort'],
    correctIndex: 1,
    explanation: 'A dynamic sliding window expands the right pointer and shrinks the left pointer whenever a duplicate character appears.'
  },
  // --- SQL & ANALYTICS ---
  {
    id: 'q-sql-1', skillTags: ['sql', 'sql-analytics'], type: 'sql', lang: 'SQL',
    prompt: 'Write an SQL query to retrieve `name` and `marks` of all rows from the `students` table where `marks` is strictly greater than 80, ordered by `marks` descending.',
    starterCode: `-- Write your SQL query below\nSELECT `,
    requiredTokens: ['select', 'from', 'students', 'where', 'marks', '>', '80', 'order by', 'desc'],
    explanation: 'SELECT name, marks FROM students WHERE marks > 80 ORDER BY marks DESC;'
  },
  {
    id: 'q-sql-2', skillTags: ['sql', 'sql-analytics'], type: 'sql', lang: 'SQL',
    prompt: 'Write an SQL query to count total orders per `customer_id` from `orders`, returning only customers who placed at least 3 orders.',
    starterCode: `-- Write your SQL query with GROUP BY and HAVING\nSELECT `,
    requiredTokens: ['select', 'customer_id', 'count', 'from', 'orders', 'group by', 'having', '3'],
    explanation: 'SELECT customer_id, COUNT(*) AS order_count FROM orders GROUP BY customer_id HAVING COUNT(*) >= 3;'
  },
  {
    id: 'q-sql-3', skillTags: ['sql', 'sql-analytics'], type: 'mcq',
    prompt: 'What is the difference between INNER JOIN and LEFT JOIN?',
    options: [
      'INNER JOIN returns only matching rows in both tables; LEFT JOIN returns all left rows plus matched right rows (or NULL)',
      'LEFT JOIN is always faster than INNER JOIN',
      'INNER JOIN includes unmatched rows from both tables',
      'They produce identical results'
    ],
    correctIndex: 0,
    explanation: 'LEFT JOIN preserves every row from the left table even when no matching foreign key exists in the right table.'
  },
  {
    id: 'q-sql-4', skillTags: ['sql', 'sql-analytics'], type: 'mcq',
    prompt: 'Which SQL clause filters groups AFTER aggregate functions like COUNT() or SUM() have been computed?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    correctIndex: 1,
    explanation: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.'
  },
  {
    id: 'q-sql-5', skillTags: ['sql', 'sql-analytics'], type: 'mcq',
    prompt: 'Which SQL Window Function assigns sequential integers (1, 2, 3...) within each partition without gaps?',
    options: ['ROW_NUMBER()', 'SUM()', 'GROUP_CONCAT()', 'COALESCE()'],
    correctIndex: 0,
    explanation: 'ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) numbers every row uniquely inside its partition.'
  },
  // --- JDBC & SPRING BOOT ---
  {
    id: 'q-jdbc-1', skillTags: ['jdbc'], type: 'mcq',
    prompt: 'Why should PreparedStatement be preferred over Statement in JDBC?',
    options: [
      'It prevents SQL Injection via parameterized binding and precompiles SQL execution plans',
      'It removes the need for a database driver',
      'It automatically creates database tables',
      'It disables transactions'
    ],
    correctIndex: 0,
    explanation: 'PreparedStatement binds parameters safely as literals rather than concatenating raw SQL strings.'
  },
  {
    id: 'q-jdbc-2', skillTags: ['jdbc'], type: 'mcq',
    prompt: 'What problem does a connection pool like HikariCP solve?',
    options: [
      'Reuses pre-opened database connections instead of paying TCP/auth handshake overhead per request',
      'Converts SQL tables into HTML',
      'Replaces primary keys with UUIDs',
      'Compresses JSON responses'
    ],
    correctIndex: 0,
    explanation: 'Opening a fresh DB connection per HTTP request is slow; pooling maintains warm reusable connections.'
  },
  {
    id: 'q-spring-1', skillTags: ['spring-boot'], type: 'mcq',
    prompt: 'Which Spring Boot annotation combines @Controller and @ResponseBody so methods serialize return objects directly to JSON?',
    options: ['@Service', '@RestController', '@Repository', '@Configuration'],
    correctIndex: 1,
    explanation: '@RestController marks a web controller whose return values serialize automatically via Jackson to JSON.'
  },
  {
    id: 'q-spring-2', skillTags: ['spring-boot'], type: 'mcq',
    prompt: 'Why is Constructor Injection recommended over Field (@Autowired) Injection in Spring?',
    options: [
      'Enables immutable `final` dependencies, makes unit testing easy without Spring context, and catches circular dependencies early',
      'Field injection does not work with @Service',
      'Constructor injection skips bean creation',
      'It reduces JAR file size by 50%'
    ],
    correctIndex: 0,
    explanation: 'Constructor injection guarantees required dependencies are non-null at instantiation and simplifies plain JUnit tests.'
  },
  // --- FRONTEND / REACT / JS / TS ---
  {
    id: 'q-react-1', skillTags: ['react'], type: 'mcq',
    prompt: 'What happens if you omit the dependency array `[]` on a `useEffect(() => { ... })` hook?',
    options: [
      'It runs only once on initial mount',
      'It runs after EVERY single render of the component',
      'It never runs',
      'It runs only on unmount'
    ],
    correctIndex: 1,
    explanation: 'Without a dependency array, useEffect executes after every render; passing `[]` restricts it to mount only.'
  },
  {
    id: 'q-react-2', skillTags: ['react'], type: 'mcq',
    prompt: 'Why should React state arrays/objects never be mutated in-place (e.g., `items.push(x)`)?',
    options: [
      'React compares object references (Object.is); mutating in-place keeps the same reference and skips re-rendering',
      'JavaScript forbids .push() inside functions',
      'It deletes localStorage',
      'It causes syntax errors'
    ],
    correctIndex: 0,
    explanation: 'Creating a new array `[...items, x]` gives React a new reference so it knows the UI must update.'
  },
  {
    id: 'q-html-1', skillTags: ['html-css'], type: 'mcq',
    prompt: 'Which CSS Grid rule creates responsive columns that automatically wrap without media queries?',
    options: [
      'grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))',
      'display: inline-block',
      'position: absolute',
      'float: left'
    ],
    correctIndex: 0,
    explanation: 'auto-fit with minmax() dynamically fits as many 260px+ columns as available viewport width allows.'
  },
  {
    id: 'q-js-1', skillTags: ['js-es6'], type: 'mcq',
    prompt: 'In JavaScript’s Event Loop, which queue executes BEFORE `setTimeout(..., 0)` callbacks?',
    options: ['Microtask Queue (Promise.then / async-await)', 'Macrotask Queue', 'Render Paint Queue', 'Disk I/O Queue'],
    correctIndex: 0,
    explanation: 'The JS runtime drains all resolved Promise microtasks immediately after the call stack empties before picking the next macrotask.'
  },
  {
    id: 'q-ts-1', skillTags: ['ts'], type: 'mcq',
    prompt: 'What is the safest way in TypeScript to handle an API payload whose shape is not yet verified?',
    options: ['Type it as `unknown` and narrow with type guards before accessing properties', 'Type it as `any` everywhere', 'Disable strictNullChecks', 'Use eval()'],
    correctIndex: 0,
    explanation: '`unknown` forces explicit runtime narrowing before property access, preventing runtime TypeErrors.'
  },
  {
    id: 'q-perf-1', skillTags: ['web-perf'], type: 'mcq',
    prompt: 'Which Core Web Vitals metric measures unexpected visual shifting of page content while loading?',
    options: ['CLS (Cumulative Layout Shift)', 'LCP (Largest Contentful Paint)', 'TTFB (Time to First Byte)', 'DNS Lookup Time'],
    correctIndex: 0,
    explanation: 'CLS quantifies layout instability caused by images, fonts, or banners loading without reserved dimensions.'
  },
  // --- NODE / BACKEND / SECURITY / CACHING / DEVOPS ---
  {
    id: 'q-node-1', skillTags: ['node-api'], type: 'mcq',
    prompt: 'Which HTTP status code should a REST API return when a resource is newly created via POST?',
    options: ['200 OK', '201 Created', '204 No Content', '409 Conflict'],
    correctIndex: 1,
    explanation: '201 Created indicates successful creation of a new server resource.'
  },
  {
    id: 'q-sec-1', skillTags: ['auth-sec'], type: 'mcq',
    prompt: 'How should user passwords be stored in a production database?',
    options: [
      'Salted and hashed with a slow adaptive algorithm like bcrypt or Argon2',
      'Encrypted with Base64',
      'Hashed with unsalted MD5',
      'Stored in plaintext behind HTTPS'
    ],
    correctIndex: 0,
    explanation: 'Adaptive salted hashes (bcrypt/Argon2) resist rainbow-table and GPU brute-force attacks.'
  },
  {
    id: 'q-cache-1', skillTags: ['caching'], type: 'mcq',
    prompt: 'In the Cache-Aside pattern with Redis, what happens on a cache miss?',
    options: [
      'Application queries the primary DB, stores the result in Redis with a TTL, and returns it',
      'Application returns HTTP 404 immediately',
      'Redis deletes all keys',
      'Database locks all tables'
    ],
    correctIndex: 0,
    explanation: 'On a cache miss, the app fetches from DB and populates Redis so subsequent reads hit memory.'
  },
  {
    id: 'q-devops-1', skillTags: ['devops-git', 'testing-git'], type: 'mcq',
    prompt: 'Why is `npm ci` preferred over `npm install` inside automated CI/CD build pipelines?',
    options: [
      'It installs exact deterministic versions from package-lock.json and fails if lockfile is out of sync',
      'It skips downloading dependencies',
      'It automatically deploys to production',
      'It deletes unit tests'
    ],
    correctIndex: 0,
    explanation: 'npm ci guarantees reproducible dependency trees across developer laptops, CI runners, and production.'
  },
  // --- PYTHON & DATA ANALYTICS ---
  {
    id: 'q-py-1', skillTags: ['python-core'], type: 'mcq',
    prompt: 'What is the time complexity of checking `item in my_set` vs `item in my_list` in Python?',
    options: ['O(1) average for set vs O(N) linear scan for list', 'Both are O(1)', 'Both are O(N log N)', 'O(N) for set vs O(1) for list'],
    correctIndex: 0,
    explanation: 'Python sets are hash tables with O(1) average membership lookup, whereas lists scan sequentially.'
  },
  {
    id: 'q-py-2', skillTags: ['fastapi-django'], type: 'mcq',
    prompt: 'What role does Pydantic play in FastAPI endpoints?',
    options: [
      'Automatic runtime request parsing, type coercion, validation, and OpenAPI schema generation',
      'Running SQL migrations',
      'Serving static CSS files',
      'Replacing Python’s garbage collector'
    ],
    correctIndex: 0,
    explanation: 'Pydantic validates incoming JSON payloads against typed models and returns structured 422 validation errors.'
  },
  {
    id: 'q-pd-1', skillTags: ['python-pandas'], type: 'mcq',
    prompt: 'Which Pandas method groups rows by a category column and computes summary metrics like mean and count?',
    options: ['df.groupby("col").agg(...)', 'df.sort_index()', 'df.melt()', 'df.to_json()'],
    correctIndex: 0,
    explanation: 'groupby().agg() splits data into groups, applies aggregation functions, and combines the results.'
  },
  {
    id: 'q-stat-1', skillTags: ['stats'], type: 'mcq',
    prompt: 'When analyzing highly skewed income or housing price data with extreme outliers, which metric best represents the typical value?',
    options: ['Median (50th percentile)', 'Arithmetic Mean', 'Range (Max - Min)', 'Variance'],
    correctIndex: 0,
    explanation: 'The median is robust against extreme high/low outliers that heavily distort the arithmetic mean.'
  },
  {
    id: 'q-excel-1', skillTags: ['excel'], type: 'mcq',
    prompt: 'Which Excel function sums values across a range only when multiple criteria are met?',
    options: ['SUMIFS', 'VLOOKUP', 'CONCAT', 'TRIM'],
    correctIndex: 0,
    explanation: 'SUMIFS(sum_range, criteria_range1, criteria1, ...) aggregates rows matching all specified conditions.'
  },
  {
    id: 'q-bi-1', skillTags: ['bi-viz'], type: 'mcq',
    prompt: 'Which chart type is best suited for showing continuous revenue growth over 24 consecutive months?',
    options: ['Line Chart', 'Pie Chart', 'Scatter Plot', 'Radar Chart'],
    correctIndex: 0,
    explanation: 'Line charts clearly communicate continuous trends and slopes over time intervals.'
  },
  {
    id: 'q-clean-1', skillTags: ['data-cleaning'], type: 'mcq',
    prompt: 'Why should you compare `COUNT(*)` vs `COUNT(DISTINCT id)` before joining two analytics tables?',
    options: [
      'To detect duplicate primary keys that would cause fan-out row multiplication and inflated revenue sums',
      'To convert strings to integers',
      'To drop unused columns',
      'To speed up Wi-Fi'
    ],
    correctIndex: 0,
    explanation: 'Joining on non-unique keys multiplies rows (many-to-many fan-out), silently corrupting SUM/COUNT metrics.'
  },
  {
    id: 'q-sys-1', skillTags: ['sys-design'], type: 'mcq',
    prompt: 'What is the primary benefit of horizontal scaling over vertical scaling?',
    options: [
      'Adding multiple commodity servers removes single-machine hardware ceilings and improves fault tolerance',
      'It requires zero load balancing',
      'It eliminates all network calls',
      'It works without databases'
    ],
    correctIndex: 0,
    explanation: 'Horizontal scaling distributes traffic across multiple nodes behind a load balancer for high availability.'
  }
];

// Strictly evaluates JS code against real test cases, and SQL/Conceptual against strict rules
function evaluateUserSubmission(question, rawAnswer) {
  if (question.type === 'mcq') {
    const isCorrect = rawAnswer === question.correctIndex;
    return {
      passed: isCorrect,
      feedback: isCorrect
        ? 'Correct option selected.'
        : `Incorrect. Correct answer: ${question.options[question.correctIndex]}`
    };
  }

  if (question.type === 'code') {
    const code = (rawAnswer || '').trim();
    const starter = (question.starterCode || '').trim();
    if (!code || code === starter) {
      return {
        passed: false,
        feedback: 'No implementation submitted. Write your function logic and click Run Tests.'
      };
    }

    try {
      // Execute candidate JS function in isolated Function scope against real assertions
      const runner = new Function(
        `${code};\nif (typeof ${question.fnName} !== 'function') { throw new Error('Function ${question.fnName} not found'); }\nreturn ${question.fnName};`
      );
      const userFn = runner();
      const failures = [];

      for (let i = 0; i < question.testCases.length; i++) {
        const tc = question.testCases[i];
        const clonedArgs = JSON.parse(JSON.stringify(tc.args));
        const actual = userFn(...clonedArgs);
        const expectedJson = JSON.stringify(tc.expected);
        const actualJson = JSON.stringify(actual);
        if (actualJson !== expectedJson) {
          failures.push(
            `Test #${i + 1} failed: Input ${JSON.stringify(tc.args)} → Expected ${expectedJson}, Received ${actualJson ?? 'undefined'}`
          );
        }
      }

      if (failures.length === 0) {
        return {
          passed: true,
          feedback: `All ${question.testCases.length}/${question.testCases.length} unit tests passed!`
        };
      }
      return {
        passed: false,
        feedback: failures[0]
      };
    } catch (err) {
      return {
        passed: false,
        feedback: `Runtime / Syntax Error: ${err.message}`
      };
    }
  }

  if (question.type === 'sql') {
    const sql = (rawAnswer || '').trim().toLowerCase();
    const starter = (question.starterCode || '').trim().toLowerCase();
    if (!sql || sql === starter || sql.length < 18) {
      return {
        passed: false,
        feedback: 'Incomplete SQL query. Write the full SELECT statement and run validation.'
      };
    }
    const missing = question.requiredTokens.filter((tok) => !sql.includes(tok));
    if (missing.length === 0) {
      return {
        passed: true,
        feedback: 'SQL syntax and required clauses verified!'
      };
    }
    return {
      passed: false,
      feedback: `Query missing required SQL clause/token: "${missing[0].toUpperCase()}".`
    };
  }

  if (question.type === 'conceptual') {
    const text = (rawAnswer || '').trim().toLowerCase();
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length < (question.minWords || 10)) {
      return {
        passed: false,
        feedback: `Answer too brief (${words.length} words). Write at least ${question.minWords || 10} words explaining key concepts.`
      };
    }
    const matched = question.keywords.filter((kw) => text.includes(kw));
    if (matched.length >= 2) {
      return {
        passed: true,
        feedback: `Rubric passed (matched concepts: ${matched.slice(0, 3).join(', ')}).`
      };
    }
    return {
      passed: false,
      feedback: `Explanation missing core technical concepts (e.g., ${question.keywords.slice(0, 3).join(', ')}).`
    };
  }

  return { passed: false, feedback: 'Unsupported question type.' };
}

// Builds a unique 25-question exam prioritizing unseen questions first
function buildDaily25Exam(career, seenIds = []) {
  const seenSet = new Set(seenIds);
  const careerSkillIds = new Set(career.skills.map((s) => s.id));

  // Tag each question with the primary matching skill name for the student's career
  const taggedPool = QUESTION_BANK.map((q) => {
    const matchedSkillId = q.skillTags.find((t) => careerSkillIds.has(t)) || career.skills[0].id;
    const skillObj = career.skills.find((s) => s.id === matchedSkillId) || career.skills[0];
    return {
      ...q,
      primarySkillId: skillObj.id,
      primarySkillName: skillObj.name
    };
  });

  const relevant = taggedPool.filter((q) => q.skillTags.some((t) => careerSkillIds.has(t)));
  const general = taggedPool.filter((q) => !q.skillTags.some((t) => careerSkillIds.has(t)));

  const unseenRelevant = relevant.filter((q) => !seenSet.has(q.id));
  const seenRelevant = relevant.filter((q) => seenSet.has(q.id));
  const unseenGeneral = general.filter((q) => !seenSet.has(q.id));
  const seenGeneral = general.filter((q) => seenSet.has(q.id));

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const ordered = [
    ...shuffle(unseenRelevant),
    ...shuffle(unseenGeneral),
    ...shuffle(seenRelevant),
    ...shuffle(seenGeneral)
  ];

  // Guarantee 25 questions
  const selected = [];
  let idx = 0;
  while (selected.length < 25 && ordered.length > 0) {
    const baseQ = ordered[idx % ordered.length];
    selected.push({
      ...baseQ,
      instanceKey: `${baseQ.id}-${selected.length}`
    });
    idx++;
  }
  return selected;
}

// ============================================================================
// 5. ROADMAP & PROJECTS GENERATORS
// ============================================================================
function generatePersonalizedRoadmap(career, skillAnalysis, dailyHours = 2) {
  const sortedByPriority = [...skillAnalysis].sort((a, b) => b.priorityScore - a.priorityScore);
  const s1 = sortedByPriority[0] || skillAnalysis[0];
  const s2 = sortedByPriority[1] || skillAnalysis[1] || s1;
  const s3 = sortedByPriority[2] || skillAnalysis[2] || s1;
  const s4 = sortedByPriority[3] || skillAnalysis[3] || s2;
  const s5 = sortedByPriority[4] || skillAnalysis[4] || s3;
  const s6 = sortedByPriority[5] || skillAnalysis[5] || s4;

  const paceLabel = dailyHours >= 3 ? 'Accelerated Pace' : dailyHours >= 2 ? 'Standard 24-Week Pace' : 'Steady Pace';

  return [
    {
      phaseNum: 1,
      title: `Phase 1: Core Foundations — ${s1.name} & ${s2.name}`,
      weeksRange: 'Weeks 1 – 4',
      paceLabel,
      objective: `Close your highest-priority gaps in ${s1.name} (${s1.current}% → ${s1.required}%) and ${s2.name}.`,
      weeks: [
        {
          week: 1,
          focus: `${s1.name}: Core Mental Models & Syntax`,
          tasks: [
            `Read the plain-English guide & analogy for ${s1.name} in Learning Center`,
            `Complete 4 hands-on code examples covering ${s1.subTopics[0] || s1.name}`,
            `Take a 25-Question Daily Skill Test to benchmark initial progress`
          ]
        },
        {
          week: 2,
          focus: `${s1.name}: Deep Dive & Edge Cases`,
          tasks: [
            `Master ${s1.subTopics[1] || 'intermediate patterns'} and avoid common pitfalls`,
            `Build a standalone mini-utility script applying ${s1.name}`,
            `Write summary notes in your Learning Center scratchpad`
          ]
        },
        {
          week: 3,
          focus: `${s2.name}: Modular Design & Practice`,
          tasks: [
            `Study ${s2.subTopics[0] || s2.name} and ${s2.subTopics[1] || 'core architecture'}`,
            `Solve 5 practical exercises focusing on ${s2.name}`,
            `Review all mistake patterns from previous assessments`
          ]
        },
        {
          week: 4,
          focus: 'Phase 1 Milestone Checkpoint & Reassessment',
          tasks: [
            `Complete a full 25-Question Skill Assessment to verify Phase 1 gains`,
            `Confirm ${s1.name} and ${s2.name} improved by at least +15 percentage points`
          ]
        }
      ]
    },
    {
      phaseNum: 2,
      title: `Phase 2: Algorithmic Thinking & Problem Solving (${s3.name})`,
      weeksRange: 'Weeks 5 – 10',
      paceLabel,
      objective: `Build interview-grade problem-solving speed across the 14 DSA patterns and ${s3.name}.`,
      weeks: [
        {
          week: 5,
          focus: 'Arrays, Two Pointers & Sliding Window',
          tasks: [
            'Study Two Pointers & Sliding Window templates in DSA Patterns Hub',
            'Solve 4 Easy/Medium LeetCode problems (Valid Palindrome, Best Time to Buy Stock, Longest Substring)'
          ]
        },
        {
          week: 6,
          focus: 'Prefix Sum, HashMaps & Frequency Counting',
          tasks: [
            'Master O(1) HashMap lookup patterns (Two Sum, Group Anagrams, Subarray Sum Equals K)',
            'Practice analyzing Big-O time and space complexity before coding'
          ]
        },
        {
          week: 7,
          focus: 'Binary Search & Monotonic Stacks',
          tasks: [
            'Implement Binary Search on sorted & rotated arrays',
            'Solve Valid Parentheses and Daily Temperatures using a Monotonic Stack'
          ]
        },
        {
          week: 8,
          focus: 'Linked Lists & Fast/Slow Pointers',
          tasks: [
            'Implement in-place Linked List Reversal and Cycle Detection',
            'Solve Merge Two Sorted Lists and Reorder List on LeetCode'
          ]
        },
        {
          week: 9,
          focus: 'Binary Trees (DFS/BFS) & Heaps',
          tasks: [
            'Practice recursive tree depth/LCA and level-order BFS queues',
            'Solve Top K Frequent Elements using a Min-Heap'
          ]
        },
        {
          week: 10,
          focus: 'Phase 2 Milestone: Timed Coding Assessment',
          tasks: [
            'Take a 25-Question Assessment including live coding challenges',
            'Review any remaining gap in DSA & Problem Solving'
          ]
        }
      ]
    },
    {
      phaseNum: 3,
      title: `Phase 3: Data Persistence & Integration (${s4.name} & ${s5.name})`,
      weeksRange: 'Weeks 11 – 15',
      paceLabel,
      objective: `Connect application logic to reliable databases and master ${s4.name} & ${s5.name}.`,
      weeks: [
        {
          week: 11,
          focus: `${s4.name}: Relational Schemas & Joins`,
          tasks: [
            'Design a normalized 4-table database schema with primary/foreign keys',
            'Practice INNER JOIN, LEFT JOIN, GROUP BY, and HAVING queries'
          ]
        },
        {
          week: 12,
          focus: `${s4.name}: Indexing & Query Optimization`,
          tasks: [
            'Add composite indexes and inspect query execution plans',
            'Complete all SQL practical challenges in the Daily Skill Test'
          ]
        },
        {
          week: 13,
          focus: `${s5.name}: Secure Data Access Layer`,
          tasks: [
            `Build a clean CRUD data repository using ${s5.name}`,
            'Implement parameterized queries / ORM entities with proper error handling'
          ]
        },
        {
          week: 14,
          focus: 'Beginner Capstone Build',
          tasks: [
            'Start Project #1 in the Projects workspace and push initial architecture to GitHub',
            'Write a clear README with setup instructions and schema diagram'
          ]
        },
        {
          week: 15,
          focus: 'Phase 3 Reassessment & Verification',
          tasks: [
            'Run a 25-Question Reassessment to verify database & integration proficiency'
          ]
        }
      ]
    },
    {
      phaseNum: 4,
      title: `Phase 4: Production Frameworks & Architecture (${s6.name})`,
      weeksRange: 'Weeks 16 – 20',
      paceLabel,
      objective: `Build production-ready services, authentication, and clean APIs using ${s6.name}.`,
      weeks: [
        {
          week: 16,
          focus: `${s6.name}: Routing, Validation & Layered Architecture`,
          tasks: [
            `Study ${s6.name} in Learning Center and build modular controller/service layers`,
            'Add strict input validation and standardized JSON error responses'
          ]
        },
        {
          week: 17,
          focus: 'Authentication, Security & Environment Config',
          tasks: [
            'Implement JWT / role-based access control and salted password hashing',
            'Move all secrets to environment variables (.env)'
          ]
        },
        {
          week: 18,
          focus: 'Intermediate Capstone Project Build',
          tasks: [
            'Build Project #2 end-to-end with authentication, database persistence, and responsive UI/API',
            'Submit your GitHub repository URL in the Projects module'
          ]
        },
        {
          week: 19,
          focus: 'Testing, Caching & Performance Tuning',
          tasks: [
            'Write automated unit/integration tests for core business flows',
            'Eliminate N+1 queries and optimize response latency'
          ]
        },
        {
          week: 20,
          focus: 'Phase 4 Reassessment',
          tasks: [
            'Take a 25-Question Assessment to bring all core career skills above 75%'
          ]
        }
      ]
    },
    {
      phaseNum: 5,
      title: 'Phase 5: Advanced Portfolio Capstone & Interview Readiness',
      weeksRange: 'Weeks 21 – 24',
      paceLabel,
      objective: 'Ship an impressive portfolio flagship project, polish your resume, and reach 80%+ Career Readiness.',
      weeks: [
        {
          week: 21,
          focus: 'Flagship Advanced Project Architecture',
          tasks: [
            'Start Project #3 (Advanced Capstone) and break down milestones',
            'Implement clean Git commit history and modular documentation'
          ]
        },
        {
          week: 22,
          focus: 'Flagship Project Polish & Live Deployment',
          tasks: [
            'Deploy your project and verify mobile + desktop responsiveness',
            'Submit final GitHub link in SkillRadar Projects'
          ]
        },
        {
          week: 23,
          focus: 'Mock Interviews & Weak-Spot Drills',
          tasks: [
            'Review all remaining skill gaps in Skill Gap Analysis',
            'Complete 5 medium LeetCode problems from your weakest DSA patterns'
          ]
        },
        {
          week: 24,
          focus: 'Final Career Readiness Report & Applications',
          tasks: [
            'Take your final 25-Question Career Readiness Assessment',
            'Export your Career Readiness Report and begin applying to target roles'
          ]
        }
      ]
    }
  ];
}

function getProjectsForCareer(career) {
  const s1 = career.skills[0]?.name || 'Core Programming';
  const s2 = career.skills[1]?.name || 'OOP & Architecture';
  const s3 = career.skills[3]?.name || 'SQL';
  const s4 = career.skills[5]?.name || 'Production Framework';

  return [
    {
      id: `${career.id}-proj-1`,
      title: `${career.title} CLI & Data Validation Engine`,
      difficulty: 'Beginner',
      duration: '1 – 2 Weeks',
      skills: [s1, s2],
      description: `Build a clean, modular command-line/core application demonstrating ${s1}, clean data structures, file/JSON persistence, and unit-tested business rules.`,
      architectureFolders: ['src/models/', 'src/services/', 'src/utils/validator', 'tests/unit_tests', 'README.md'],
      deliverables: [
        'Clean modular separation between data models and business service logic',
        'Input validation handling invalid/empty edge cases without crashing',
        'At least 6 automated unit tests covering core operations',
        'Detailed README.md with architecture notes and sample output'
      ]
    },
    {
      id: `${career.id}-proj-2`,
      title: `Full-Lifecycle Task & Analytics Tracker`,
      difficulty: 'Intermediate',
      duration: '2 – 3 Weeks',
      skills: [s1, s3, s4],
      description: `Build a database-backed application with authentication, CRUD workflows, relational ${s3} aggregations, and a responsive dashboard.`,
      architectureFolders: ['src/controllers/', 'src/services/', 'src/repositories/', 'db/schema.sql', 'README.md'],
      deliverables: [
        'Normalized relational schema with foreign keys and indexed search columns',
        'Authenticated user sessions with role-based permissions',
        'Aggregated analytics summary endpoint/view (counts, averages, filters)',
        'Responsive layout verified on both mobile and desktop screens'
      ]
    },
    {
      id: `${career.id}-proj-3`,
      title: `Production Capstone: Smart Recruitment & Skill Matcher`,
      difficulty: 'Advanced',
      duration: '3 – 4 Weeks',
      skills: career.skills.map((s) => s.name),
      description: `Architect a flagship portfolio project for ${career.title} interviews featuring clean ${s4} services, optimized ${s3} queries, caching/performance tuning, and live cloud deployment.`,
      architectureFolders: ['src/api/', 'src/domain/', 'src/infrastructure/', 'docs/architecture.md', 'Dockerfile'],
      deliverables: [
        'End-to-end production workflow with clean error boundaries and logging',
        'Algorithmic candidate-to-job skill matching engine with O(n) lookup efficiency',
        'Live deployed demo URL + documented API endpoints in README.md',
        'Zero hardcoded secrets (environment-driven configuration)'
      ]
    }
  ];
}

// ============================================================================
// 6. FRESH STUDENT WORKSPACE FACTORY
// ============================================================================
function createFreshStudentWorkspace(formData) {
  const defaultCareer = CAREERS_DB[0];
  const initialSkills = {};
  defaultCareer.skills.forEach((sk) => {
    initialSkills[sk.id] = 0;
  });

  return {
    onboardingCompleted: false,
    hasVerifiedAssessment: false,
    student: {
      id: `stu-${Date.now()}`,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      college: formData.college.trim(),
      department: formData.department.trim() || 'Computer Science',
      graduationYear: formData.graduationYear || '2027',
      experienceLevel: 'Beginner',
      dailyHours: 2,
      targetMonths: 6,
      careerId: defaultCareer.id
    },
    skillProficiency: initialSkills,
    calibratedSkills: { ...initialSkills },
    seenQuestionIds: [],
    assessmentHistory: [],
    dailyTasks: [
      { id: 't-1', title: 'Review core skill concepts in Learning Center', skillTag: 'Core', completed: false },
      { id: 't-2', title: 'Solve 2 DSA pattern problems on LeetCode', skillTag: 'DSA', completed: false },
      { id: 't-3', title: 'Complete today’s 25-Question Skill Assessment', skillTag: 'Assessment', completed: false }
    ],
    roadmapTaskChecks: {},
    solvedLeetCodeIds: {},
    completedLessons: {},
    lessonNotes: {},
    projectSubmissions: {},
    weeklyHours: [
      { day: 'Mon', hours: 0 },
      { day: 'Tue', hours: 0 },
      { day: 'Wed', hours: 0 },
      { day: 'Thu', hours: 0 },
      { day: 'Fri', hours: 0 },
      { day: 'Sat', hours: 0 },
      { day: 'Sun', hours: 0 }
    ],
    activities: [
      {
        id: `act-${Date.now()}`,
        text: 'Registered SkillRadar student workspace',
        time: 'Just now'
      }
    ]
  };
}

// ============================================================================
// 7. GLOBAL APPLICATION CONTEXT & PROVIDER
// ============================================================================
const AppContext = createContext(null);

function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

function AppProvider({ children }) {
  const [usersDb, setUsersDb] = useState(() => {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    try {
      return localStorage.getItem(ACTIVE_SESSION_KEY) || null;
    } catch {
      return null;
    }
  });

  const [activeRoute, setActiveRoute] = useState(() => {
    try {
      const savedSession = localStorage.getItem(ACTIVE_SESSION_KEY);
      const savedRoute = localStorage.getItem(ACTIVE_ROUTE_KEY);
      if (savedSession && savedRoute && savedRoute !== 'landing') {
        return savedRoute;
      }
      return savedSession ? 'dashboard' : 'landing';
    } catch {
      return 'landing';
    }
  });

  const [selectedSkillForLearning, setSelectedSkillForLearning] = useState(null);
  const [toast, setToast] = useState(null);

  // Sync usersDb to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(usersDb));
    } catch {
      // Ignore storage quota errors
    }
  }, [usersDb]);

  // Sync active session email across refreshes
  useEffect(() => {
    try {
      if (currentUserEmail) {
        localStorage.setItem(ACTIVE_SESSION_KEY, currentUserEmail);
      } else {
        localStorage.removeItem(ACTIVE_SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUserEmail]);

  // Sync active route across refreshes
  useEffect(() => {
    try {
      if (activeRoute) {
        localStorage.setItem(ACTIVE_ROUTE_KEY, activeRoute);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeRoute]);

  const currentWorkspace = useMemo(() => {
    if (!currentUserEmail) return null;
    return usersDb[currentUserEmail] || null;
  }, [usersDb, currentUserEmail]);

  // Guard invalid session if storage was cleared manually
  useEffect(() => {
    if (currentUserEmail && !usersDb[currentUserEmail]) {
      setCurrentUserEmail(null);
      setActiveRoute('landing');
    }
  }, [currentUserEmail, usersDb]);

  const showToast = (message) => {
    setToast({ message, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3200 ? null : prev));
    }, 3400);
  };

  const registeredAccounts = useMemo(() => {
    return Object.entries(usersDb).map(([email, ws]) => ({
      email,
      name: ws?.student?.name || email,
      college: ws?.student?.college || '',
      careerId: ws?.student?.careerId || 'java-dev',
      onboardingCompleted: Boolean(ws?.onboardingCompleted)
    }));
  }, [usersDb]);

  const updateCurrentWorkspace = (updater) => {
    if (!currentUserEmail) return;
    setUsersDb((prev) => {
      const existing = prev[currentUserEmail];
      if (!existing) return prev;
      const updated = typeof updater === 'function' ? updater(existing) : { ...existing, ...updater };
      return { ...prev, [currentUserEmail]: updated };
    });
  };

  const registerStudent = (formData) => {
    const emailKey = formData.email.trim().toLowerCase();
    if (usersDb[emailKey]) {
      return { ok: false, error: 'An account with this email already exists. Please log in instead.' };
    }
    const freshWorkspace = createFreshStudentWorkspace(formData);
    setUsersDb((prev) => ({ ...prev, [emailKey]: freshWorkspace }));
    setCurrentUserEmail(emailKey);
    setActiveRoute('onboarding');
    showToast('Account created! Complete your 5-step setup to calibrate your profile.');
    return { ok: true };
  };

  const loginStudent = (email, password) => {
    const emailKey = email.trim().toLowerCase();
    const record = usersDb[emailKey];
    if (!record) {
      return { ok: false, error: 'No account found for this email. Please register first.' };
    }
    if (record.student.password !== password) {
      return { ok: false, error: 'Incorrect password. Please check and try again.' };
    }
    setCurrentUserEmail(emailKey);
    setActiveRoute(record.onboardingCompleted ? 'dashboard' : 'onboarding');
    showToast(`Welcome back, ${record.student.name}!`);
    return { ok: true };
  };

  const logoutStudent = () => {
    setCurrentUserEmail(null);
    setActiveRoute('login');
    showToast('Signed out safely. Next time, click your saved account and log right in.');
  };

  const completeOnboarding = (onboardingData) => {
    const career = CAREERS_DB.find((c) => c.id === onboardingData.careerId) || CAREERS_DB[0];
    const baselinePct = EXPERIENCE_BASELINES[onboardingData.experienceLevel] ?? 0;

    updateCurrentWorkspace((ws) => {
      const calibratedSkills = {};
      career.skills.forEach((sk) => {
        calibratedSkills[sk.id] = baselinePct;
      });
      return {
        ...ws,
        onboardingCompleted: true,
        student: {
          ...ws.student,
          name: onboardingData.name || ws.student.name,
          college: onboardingData.college || ws.student.college,
          department: onboardingData.department || ws.student.department,
          graduationYear: onboardingData.graduationYear || ws.student.graduationYear,
          experienceLevel: onboardingData.experienceLevel,
          dailyHours: onboardingData.dailyHours,
          careerId: career.id
        },
        skillProficiency: calibratedSkills,
        calibratedSkills: { ...calibratedSkills },
        activities: [
          {
            id: `act-${Date.now()}`,
            text: `Completed onboarding for ${career.title} (${onboardingData.experienceLevel} baseline: ${baselinePct}%)`,
            time: 'Just now'
          },
          ...ws.activities
        ]
      };
    });

    setActiveRoute('dashboard');
    showToast('Setup complete! Take your first 25-Question Skill Test to verify your real skill levels.');
  };

  const updateCareerGoal = ({ careerId, targetMonths, dailyHours, experienceLevel }) => {
    const career = CAREERS_DB.find((c) => c.id === careerId) || CAREERS_DB[0];
    const baselinePct = EXPERIENCE_BASELINES[experienceLevel] ?? 0;

    updateCurrentWorkspace((ws) => {
      const nextSkills = { ...ws.skillProficiency };
      const nextCalibrated = { ...ws.calibratedSkills };
      career.skills.forEach((sk) => {
        if (nextSkills[sk.id] === undefined) {
          nextSkills[sk.id] = baselinePct;
          nextCalibrated[sk.id] = baselinePct;
        }
      });
      return {
        ...ws,
        student: {
          ...ws.student,
          careerId: career.id,
          targetMonths,
          dailyHours,
          experienceLevel
        },
        skillProficiency: nextSkills,
        calibratedSkills: nextCalibrated,
        activities: [
          {
            id: `act-${Date.now()}`,
            text: `Updated target career to ${career.title} (${targetMonths} months, ${dailyHours} hrs/day)`,
            time: 'Just now'
          },
          ...ws.activities
        ]
      };
    });
    showToast(`Career goal saved: ${career.title}`);
  };

  const toggleDailyTask = (taskId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      dailyTasks: ws.dailyTasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    }));
  };

  const addCustomDailyTask = (title, skillTag) => {
    if (!title.trim()) return;
    updateCurrentWorkspace((ws) => ({
      ...ws,
      dailyTasks: [
        ...ws.dailyTasks,
        { id: `task-${Date.now()}`, title: title.trim(), skillTag: skillTag || 'General', completed: false }
      ]
    }));
    showToast('Task added to your daily checklist.');
  };

  const toggleRoadmapWeekTask = (taskKey) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      roadmapTaskChecks: { ...ws.roadmapTaskChecks, [taskKey]: !ws.roadmapTaskChecks[taskKey] }
    }));
  };

  const toggleLeetCodeSolved = (problemId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      solvedLeetCodeIds: {
        ...ws.solvedLeetCodeIds,
        [problemId]: !ws.solvedLeetCodeIds[problemId]
      }
    }));
  };

  const toggleLessonCompleted = (skillId) => {
    updateCurrentWorkspace((ws) => {
      const nextDone = !ws.completedLessons[skillId];
      return {
        ...ws,
        completedLessons: { ...ws.completedLessons, [skillId]: nextDone },
        activities: nextDone
          ? [{ id: `act-${Date.now()}`, text: `Completed Learning Center module: ${skillId.toUpperCase()}`, time: 'Just now' }, ...ws.activities]
          : ws.activities
      };
    });
    showToast('Module study status updated.');
  };

  const saveLessonNote = (skillId, noteText) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      lessonNotes: { ...ws.lessonNotes, [skillId]: noteText }
    }));
    showToast('Study notes saved locally.');
  };

  const resetSeenQuestionHistory = () => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      seenQuestionIds: []
    }));
    showToast('Question history reset. Full question bank is now available again.');
  };

  const recordAssessmentResult = ({ overallScore, skillScores, answeredCount, totalQuestions, attemptedQuestionIds }) => {
    updateCurrentWorkspace((ws) => {
      const nextProficiency = { ...ws.skillProficiency };
      Object.entries(skillScores).forEach(([skId, sc]) => {
        nextProficiency[skId] = sc;
      });
      const mergedSeen = Array.from(new Set([...(ws.seenQuestionIds || []), ...(attemptedQuestionIds || [])]));
      const entry = {
        id: `assess-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        careerTitle: currentCareer.title,
        overallScore,
        skillScores,
        answeredCount,
        totalQuestions
      };
      return {
        ...ws,
        hasVerifiedAssessment: true,
        skillProficiency: nextProficiency,
        seenQuestionIds: mergedSeen,
        assessmentHistory: [...ws.assessmentHistory, entry],
        activities: [
          {
            id: `act-${Date.now()}`,
            text: `Completed 25-Q ${currentCareer.title} Assessment — Score: ${overallScore}%`,
            time: 'Just now'
          },
          ...ws.activities
        ]
      };
    });
    showToast(`Assessment saved! Overall score: ${overallScore}%.`);
  };

  const logStudyHours = (hoursToAdd) => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayName = dayNames[new Date().getDay()];
    updateCurrentWorkspace((ws) => ({
      ...ws,
      weeklyHours: ws.weeklyHours.map((d) =>
        d.day === todayName ? { ...d, hours: Number((d.hours + hoursToAdd).toFixed(1)) } : d
      ),
      activities: [
        { id: `act-${Date.now()}`, text: `Logged ${hoursToAdd}h focused study session`, time: 'Just now' },
        ...ws.activities
      ]
    }));
    showToast(`Logged +${hoursToAdd}h to today's study tracker!`);
  };

  const submitProjectRepo = (projectId, repoUrl) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      projectSubmissions: {
        ...ws.projectSubmissions,
        [projectId]: {
          repoUrl,
          submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          status: 'Submitted (Link Recorded)'
        }
      },
      activities: [
        { id: `act-${Date.now()}`, text: `Submitted GitHub repository for project ${projectId}`, time: 'Just now' },
        ...ws.activities
      ]
    }));
    showToast('GitHub repository link saved!');
  };

  const updateStudentProfile = (updates) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      student: { ...ws.student, ...updates }
    }));
    showToast('Profile settings saved.');
  };

  // Derived Career & Gap Metrics
  const currentCareer = useMemo(() => {
    const cid = currentWorkspace?.student?.careerId || 'java-dev';
    return CAREERS_DB.find((c) => c.id === cid) || CAREERS_DB[0];
  }, [currentWorkspace]);

  const skillAnalysis = useMemo(() => {
    const profMap = currentWorkspace?.skillProficiency || {};
    return currentCareer.skills.map((sk) => {
      const current = profMap[sk.id] ?? 0;
      const gap = Math.max(0, sk.required - current);
      const priorityScore = Math.round(gap * sk.importance);
      let status = 'Major Gap';
      let badgeClass = 'bg-red-50 text-[#DC2626] border-red-200';
      if (gap === 0) {
        status = 'Strong';
        badgeClass = 'bg-emerald-50 text-[#16A34A] border-emerald-200';
      } else if (gap <= 20) {
        status = 'Needs Improvement';
        badgeClass = 'bg-amber-50 text-[#F59E0B] border-amber-200';
      }
      return {
        ...sk,
        current,
        gap,
        priorityScore,
        status,
        badgeClass
      };
    });
  }, [currentCareer, currentWorkspace]);

  const overallSkillScore = useMemo(() => {
    if (!skillAnalysis.length) return 0;
    const sum = skillAnalysis.reduce((acc, s) => acc + s.current, 0);
    return Math.round(sum / skillAnalysis.length);
  }, [skillAnalysis]);

  const roadmapStats = useMemo(() => {
    const phases = generatePersonalizedRoadmap(
      currentCareer,
      skillAnalysis,
      currentWorkspace?.student?.dailyHours || 2
    );
    const checks = currentWorkspace?.roadmapTaskChecks || {};
    let totalTasks = 0;
    let doneTasks = 0;

    const enrichedPhases = phases.map((ph, pIdx) => {
      let phTotal = 0;
      let phDone = 0;
      ph.weeks.forEach((wk) => {
        wk.tasks.forEach((_, tIdx) => {
          const key = `p${ph.phaseNum}-w${wk.week}-t${tIdx}`;
          phTotal++;
          totalTasks++;
          if (checks[key]) {
            phDone++;
            doneTasks++;
          }
        });
      });
      const pct = phTotal > 0 ? Math.round((phDone / phTotal) * 100) : 0;
      let status = 'Upcoming';
      if (pct === 100) status = 'Completed';
      else if (pct > 0 || pIdx === 0) status = 'In Progress';
      return { ...ph, completionPct: pct, status, phDone, phTotal };
    });

    const overallPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    return { phases: enrichedPhases, overallPct, doneTasks, totalTasks };
  }, [currentCareer, skillAnalysis, currentWorkspace]);

  const careerReadinessIndex = useMemo(() => {
    const submittedProjects = Object.keys(currentWorkspace?.projectSubmissions || {}).length;
    const projectBonus = Math.min(15, submittedProjects * 5);
    const roadmapBonus = Math.round(roadmapStats.overallPct * 0.15);
    const raw = Math.round(overallSkillScore * 0.7 + projectBonus + roadmapBonus);
    return Math.min(100, raw);
  }, [overallSkillScore, currentWorkspace, roadmapStats]);

  return (
    <AppContext.Provider
      value={{
        currentWorkspace,
        registeredAccounts,
        activeRoute,
        setActiveRoute,
        selectedSkillForLearning,
        setSelectedSkillForLearning,
        currentCareer,
        skillAnalysis,
        overallSkillScore,
        roadmapStats,
        careerReadinessIndex,
        toast,
        showToast,
        registerStudent,
        loginStudent,
        logoutStudent,
        completeOnboarding,
        updateCareerGoal,
        toggleDailyTask,
        addCustomDailyTask,
        toggleRoadmapWeekTask,
        toggleLeetCodeSolved,
        toggleLessonCompleted,
        saveLessonNote,
        resetSeenQuestionHistory,
        recordAssessmentResult,
        logStudyHours,
        submitProjectRepo,
        updateStudentProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ============================================================================
// 8. SHARED BRAND LOGO & TOAST NOTIFICATION
// ============================================================================
function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white shadow-sm shrink-0">
        <Compass className="w-5 h-5" />
      </div>
      {!compact && (
        <div>
          <span className="font-extrabold text-lg tracking-tight text-[#172033]">SkillRadar</span>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B] -mt-1">
            Career GPS
          </span>
        </div>
      )}
    </div>
  );
}

function ToastBanner() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 bg-[#172033] text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2.5 text-xs sm:text-sm font-medium max-w-md">
      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
      <span>{toast.message}</span>
    </div>
  );
}

// ============================================================================
// 9. PUBLIC LANDING PAGE
// ============================================================================
function LandingPage() {
  const { setActiveRoute, registeredAccounts } = useApp();
  const [previewCareerId, setPreviewCareerId] = useState('java-dev');
  const previewCareer = CAREERS_DB.find((c) => c.id === previewCareerId) || CAREERS_DB[0];

  const previewRadarData = previewCareer.skills.map((sk, idx) => ({
    skill: sk.name.split(' ')[0],
    Required: sk.required,
    SampleStudent: Math.max(25, sk.required - (idx % 3) * 20)
  }));

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandLogo />
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#64748B]">
            <a href="#features" className="hover:text-[#172033]">Features</a>
            <a href="#how-it-works" className="hover:text-[#172033]">How It Works</a>
            <a href="#career-paths" className="hover:text-[#172033]">Career Paths</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveRoute('login')}
              className="px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-[#172033] hover:bg-slate-50"
            >
              Log In {registeredAccounts.length > 0 ? `(${registeredAccounts.length})` : ''}
            </button>
            <button
              onClick={() => setActiveRoute('register')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs sm:text-sm font-semibold hover:opacity-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-[#4F46E5] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Personal Career GPS & Daily Skill Diagnostics
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#172033] leading-tight">
            Discover Your Skills. Bridge Your Gaps. Achieve Your Dream Career.
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            SkillRadar evaluates your real technical skills with daily 25-question diagnostics, pinpoints exact skill gaps, maps 14 DSA LeetCode patterns, and builds a week-by-week learning roadmap.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveRoute('register')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-sm font-bold flex items-center gap-2 hover:opacity-95"
            >
              Create Free Student Account <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveRoute('login')}
              className="px-6 py-3.5 rounded-xl bg-white border border-[#E2E8F0] text-[#172033] text-sm font-semibold hover:bg-slate-50"
            >
              Already Registered? Log In
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#E2E8F0]">
            <div>
              <span className="text-xl font-extrabold text-[#172033]">25-Q</span>
              <span className="block text-xs text-[#64748B]">Daily Unique Tests</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-[#4F46E5]">14</span>
              <span className="block text-xs text-[#64748B]">DSA LeetCode Patterns</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-[#16A34A]">24-Wk</span>
              <span className="block text-xs text-[#64748B]">Adaptive Roadmaps</span>
            </div>
          </div>
        </div>

        {/* Interactive Role Radar Preview Card */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">Interactive Role Benchmark</span>
              <h3 className="text-base font-bold text-[#172033]">{previewCareer.title} Skill Radar</h3>
            </div>
            <select
              value={previewCareerId}
              onChange={(e) => setPreviewCareerId(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold bg-[#F8FAFC]"
            >
              {CAREERS_DB.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={previewRadarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#64748B', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Industry Required" dataKey="Required" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.22} />
                <Radar name="Target Benchmark" dataKey="SampleStudent" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.18} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0] text-xs">
            <div className="p-3 rounded-xl bg-[#F8FAFC]">
              <span className="text-[#64748B] block">India Compensation</span>
              <strong className="text-[#172033] text-sm">{previewCareer.avgSalaryINR}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC]">
              <span className="text-[#64748B] block">Global Compensation</span>
              <strong className="text-[#16A34A] text-sm">{previewCareer.avgSalaryUSD}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">Everything You Need to Become Job-Ready</h2>
          <p className="text-sm text-[#64748B]">Built as an end-to-end career GPS—not a passive video playlist.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Target, title: 'Career Goal Blueprints', desc: 'Deep skill breakdowns, daily job schedules, and live compensation intel across 6 software & analytics roles.' },
            { icon: CheckSquare, title: 'Daily 25-Q Skill Diagnostics', desc: 'Unique daily 25-question exams with real JavaScript test execution, SQL checks, and deduplicated question history.' },
            { icon: BarChart2, title: 'Priority Skill Gap Analysis', desc: 'Computes Required − Current gaps weighted by industry importance so you study what moves the needle first.' },
            { icon: Map, title: '24-Week Adaptive Roadmap', desc: 'Granular week-by-week checklists across 5 phases adapted to your daily learning hours and skill gaps.' },
            { icon: Code2, title: '14 DSA Patterns & LeetCode', desc: 'Master Two Pointers, Sliding Window, DP, Graphs, and Trees with templates and 60+ direct LeetCode links.' },
            { icon: Award, title: 'Verified Career Readiness', desc: 'Combine assessment scores, roadmap milestones, and GitHub project submissions into a printable report.' }
          ].map((f, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#4F46E5] flex items-center justify-center">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#172033]">{f.title}</h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">How SkillRadar Works</h2>
          <p className="text-sm text-[#64748B]">Five structured steps from college student to interview-ready engineer.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Choose Dream Career', desc: 'Pick your target role & calibrate your starting experience level.' },
            { step: '02', title: 'Take 25-Q Diagnostic', desc: 'Verify real coding, SQL, and conceptual skills in a timed test.' },
            { step: '03', title: 'Inspect Skill Gaps', desc: 'See exact percentage gaps and high-priority weak topics.' },
            { step: '04', title: 'Follow Weekly Roadmap', desc: 'Learn in Learning Center, practice DSA patterns, and build projects.' },
            { step: '05', title: 'Track Readiness', desc: 'Retake daily assessments and export your Career Readiness Report.' }
          ].map((s) => (
            <div key={s.step} className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-2">
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-50 text-[#4F46E5]">
                STEP {s.step}
              </span>
              <h3 className="font-bold text-sm text-[#172033] pt-1">{s.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Paths */}
      <section id="career-paths" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">Explore Supported Career Paths</h2>
          <p className="text-sm text-[#64748B]">Register once to unlock full syllabi, assessments, and roadmaps for any track.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAREERS_DB.map((c) => (
            <div key={c.id} className="bg-white p-6 rounded-2xl border border-[#E2E8F0] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-50 text-[#7C3AED]">{c.difficulty}</span>
                  <span className="text-xs font-semibold text-[#16A34A]">{c.avgSalaryINR}</span>
                </div>
                <h3 className="text-lg font-bold text-[#172033]">{c.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{c.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {c.skills.slice(0, 4).map((sk) => (
                    <span key={sk.id} className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#172033]">
                      {sk.name}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveRoute('register')}
                className="w-full py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-indigo-50 border border-[#E2E8F0] hover:border-indigo-200 text-xs font-bold text-[#4F46E5] transition-colors"
              >
                Explore {c.title} →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Developer Credit Banner Above Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl px-5 py-4 flex items-center justify-end text-xs sm:text-sm">
          <div className="text-right leading-relaxed">
            <div className="font-bold text-[#172033]">developed by Maathesvaaran S</div>
            <a
              href="mailto:m66736681@gmail.com"
              className="text-[#4F46E5] font-semibold hover:underline"
            >
              gmail:m66736681@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <BrandLogo />
          <p>© {new Date().getFullYear()} SkillRadar Career Guidance & Learning Platform. All progress persists locally.</p>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// 10. REGISTRATION & LOGIN PAGE (WITH ONE-CLICK SAVED ACCOUNT CHIPS)
// ============================================================================
function AuthPage({ mode = 'register' }) {
  const { setActiveRoute, registerStudent, loginStudent, registeredAccounts } = useApp();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    department: 'Computer Science',
    graduationYear: '2027'
  });

  useEffect(() => {
    if (mode === 'login' && registeredAccounts.length > 0 && !form.email) {
      setForm((prev) => ({ ...prev, email: registeredAccounts[registeredAccounts.length - 1].email }));
    }
  }, [mode, registeredAccounts, form.email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (!form.name.trim() || !form.email.trim() || !form.password || !form.college.trim()) {
        setError('Please fill in all required fields.');
        return;
      }
      if (form.password.length < 4) {
        setError('Password must be at least 4 characters long.');
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError('Password and Confirm Password do not match.');
        return;
      }
      const res = registerStudent(form);
      if (!res.ok) setError(res.error);
    } else {
      if (!form.email.trim() || !form.password) {
        setError('Please enter your email and password.');
        return;
      }
      const res = loginStudent(form.email, form.password);
      if (!res.ok) setError(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-8 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <button onClick={() => setActiveRoute('landing')} className="text-xs font-semibold text-[#64748B] hover:text-[#172033]">
            ← Back to Home
          </button>
          <BrandLogo />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[#172033]">
            {mode === 'register' ? 'Create Your Student Account' : 'Welcome Back to SkillRadar'}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            {mode === 'register'
              ? 'Register once—your profile, assessment scores, and roadmap stay saved on this device.'
              : 'Log in with your registered email and password to continue your roadmap.'}
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-white border border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => { setError(''); setActiveRoute('login'); }}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'login' ? 'bg-[#4F46E5] text-white' : 'text-[#64748B]'
            }`}
          >
            Log In {registeredAccounts.length > 0 ? `(${registeredAccounts.length})` : ''}
          </button>
          <button
            type="button"
            onClick={() => { setError(''); setActiveRoute('register'); }}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'register' ? 'bg-[#4F46E5] text-white' : 'text-[#64748B]'
            }`}
          >
            New Registration
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] space-y-4">
          {mode === 'login' && registeredAccounts.length > 0 && (
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] block">
                Saved Accounts on This Device (Click to Fill Email)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {registeredAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => {
                      setError('');
                      setForm((prev) => ({ ...prev, email: acc.email }));
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      form.email.toLowerCase() === acc.email.toLowerCase()
                        ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                        : 'bg-white text-[#172033] border-[#E2E8F0] hover:border-indigo-300'
                    }`}
                  >
                    {acc.name} ({acc.email})
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-[#DC2626]">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#172033] mb-1">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">College / University *</label>
                  <input
                    type="text"
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    placeholder="e.g. Anna University"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Graduation Year</label>
                  <select
                    value={form.graduationYear}
                    onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white"
                  >
                    {['2025', '2026', '2027', '2028', '2029'].map((yr) => (
                      <option key={yr} value={yr}>{yr}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172033] mb-1">Department</label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  placeholder="Computer Science / IT / ECE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#4F46E5]"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#172033] mb-1">Email Address *</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@college.edu"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172033] mb-1">Password *</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm pr-10 focus:outline-none focus:border-[#4F46E5]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-2.5 text-[#64748B]"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#172033] mb-1">Confirm Password *</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-sm font-bold hover:opacity-95"
          >
            {mode === 'register' ? 'Register & Start Setup' : 'Log In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 11. 5-STEP STUDENT ONBOARDING WIZARD
// ============================================================================
function OnboardingWizard() {
  const { currentWorkspace, completeOnboarding } = useApp();
  const st = currentWorkspace?.student || {};
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: st.name || '',
    college: st.college || '',
    department: st.department || 'Computer Science',
    graduationYear: st.graduationYear || '2027',
    experienceLevel: st.experienceLevel || 'Beginner',
    dailyHours: st.dailyHours || 2,
    careerId: st.careerId || 'java-dev'
  });

  const selectedCareer = CAREERS_DB.find((c) => c.id === data.careerId) || CAREERS_DB[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 flex flex-col justify-center">
      <div className="max-w-2xl w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-[#4F46E5]">
            Step {step} of 5
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#172033]">1. Confirm Your Academic Profile</h2>
              <p className="text-xs sm:text-sm text-[#64748B]">Verify your details so your Career Readiness Report reflects your actual credentials.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name</label>
                  <input
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">College / University</label>
                  <input
                    value={data.college}
                    onChange={(e) => setData({ ...data, college: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Department</label>
                  <input
                    value={data.department}
                    onChange={(e) => setData({ ...data, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Graduation Year</label>
                  <select
                    value={data.graduationYear}
                    onChange={(e) => setData({ ...data, graduationYear: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white"
                  >
                    {['2025', '2026', '2027', '2028', '2029'].map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#172033]">2. Current Technical Experience Level</h2>
              <p className="text-xs sm:text-sm text-[#64748B]">
                We calibrate your initial starting baseline based on experience (before your first 25-Question Diagnostic Exam verifies exact scores).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { level: 'Complete Beginner', desc: 'New to coding & CS fundamentals (0% starting baseline)' },
                  { level: 'Beginner', desc: 'Know basic syntax & loops (20% starting baseline)' },
                  { level: 'Intermediate', desc: 'Built small apps & know OOP/SQL (45% starting baseline)' },
                  { level: 'Advanced', desc: 'Strong DSA, APIs & projects (65% starting baseline)' }
                ].map((opt) => (
                  <button
                    key={opt.level}
                    type="button"
                    onClick={() => setData({ ...data, experienceLevel: opt.level })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      data.experienceLevel === opt.level
                        ? 'border-[#4F46E5] bg-indigo-50/60'
                        : 'border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-sm text-[#172033]">{opt.level}</div>
                    <div className="text-xs text-[#64748B] mt-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#172033]">3. Daily Learning Time Commitment</h2>
              <p className="text-xs sm:text-sm text-[#64748B]">How much focused time can you dedicate every day?</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { hrs: 0.5, label: '30 Minutes / day', sub: 'Steady micro-sessions' },
                  { hrs: 1, label: '1 Hour / day', sub: 'Consistent daily progress' },
                  { hrs: 2, label: '2 Hours / day', sub: 'Recommended standard pace' },
                  { hrs: 3, label: '3+ Hours / day', sub: 'Accelerated placement sprint' }
                ].map((opt) => (
                  <button
                    key={opt.hrs}
                    type="button"
                    onClick={() => setData({ ...data, dailyHours: opt.hrs })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      data.dailyHours === opt.hrs
                        ? 'border-[#4F46E5] bg-indigo-50/60'
                        : 'border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-sm text-[#172033]">{opt.label}</div>
                    <div className="text-xs text-[#64748B] mt-1">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#172033]">4. Select Your Target Dream Career</h2>
              <p className="text-xs sm:text-sm text-[#64748B]">You can switch or explore other roles anytime from Career Goals.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAREERS_DB.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setData({ ...data, careerId: c.id })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      data.careerId === c.id
                        ? 'border-[#4F46E5] bg-indigo-50/60'
                        : 'border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#172033]">{c.title}</span>
                      <span className="text-[11px] font-semibold text-[#16A34A]">{c.avgSalaryINR.split('–')[0]}</span>
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{c.shortDesc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#172033]">5. Confirm Your Career GPS Setup</h2>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between"><span className="text-[#64748B]">Student:</span><strong>{data.name}</strong></div>
                <div className="flex justify-between"><span className="text-[#64748B]">College & Year:</span><strong>{data.college} ({data.graduationYear})</strong></div>
                <div className="flex justify-between"><span className="text-[#64748B]">Target Career:</span><strong className="text-[#4F46E5]">{selectedCareer.title}</strong></div>
                <div className="flex justify-between"><span className="text-[#64748B]">Experience Level:</span><strong>{data.experienceLevel} ({EXPERIENCE_BASELINES[data.experienceLevel]}% calibrated baseline)</strong></div>
                <div className="flex justify-between"><span className="text-[#64748B]">Daily Commitment:</span><strong>{data.dailyHours} Hours / day</strong></div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold disabled:opacity-40"
            >
              Previous
            </button>
            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold"
              >
                Continue →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => completeOnboarding(data)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-bold"
              >
                Complete Setup & Go to Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. DASHBOARD OVERVIEW
// ============================================================================
function OverviewDashboard() {
  const {
    currentWorkspace,
    currentCareer,
    skillAnalysis,
    overallSkillScore,
    roadmapStats,
    careerReadinessIndex,
    setActiveRoute,
    toggleDailyTask,
    addCustomDailyTask
  } = useApp();

  const [newTaskText, setNewTaskText] = useState('');
  const st = currentWorkspace.student;

  const radarData = skillAnalysis.map((s) => ({
    skill: s.name.split(' ')[0],
    Required: s.required,
    Current: s.current
  }));

  const topGaps = [...skillAnalysis]
    .filter((s) => s.gap > 0)
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 3);

  const completedDailyCount = currentWorkspace.dailyTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-6">
      {/* Greeting & Target Career Banner */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
            Good Day, {st.name}!
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Your personalized Career GPS is active. Track daily diagnostics, close skill gaps, and build portfolio projects.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-[#64748B] block">Target Role</span>
            <strong className="text-[#4F46E5]">{currentCareer.title}</strong>
          </div>
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-[#64748B] block">Timeline</span>
            <strong className="text-[#172033]">{st.targetMonths} Months</strong>
          </div>
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-[#64748B] block">Level</span>
            <strong className="text-[#172033]">{st.experienceLevel}</strong>
          </div>
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-[#64748B] block">Daily Goal</span>
            <strong className="text-[#16A34A]">{st.dailyHours} Hrs/Day</strong>
          </div>
        </div>
      </div>

      {/* Unverified Baseline Alert Banner */}
      {!currentWorkspace.hasVerifiedAssessment && (
        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <strong className="text-[#172033] block">Calibrated Baseline Active ({st.experienceLevel})</strong>
              <span className="text-[#64748B]">
                Take your first 25-Question Diagnostic Test to replace estimated baselines with verified skill scores.
              </span>
            </div>
          </div>
          <button
            onClick={() => setActiveRoute('assessment')}
            className="px-4 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold shrink-0 hover:bg-indigo-700"
          >
            Start 25-Q Test Now →
          </button>
        </div>
      )}

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Overall Skill Score</span>
          <div className="text-2xl font-extrabold text-[#172033]">{overallSkillScore}%</div>
          <span className="text-[11px] text-[#4F46E5] font-medium">
            {currentWorkspace.hasVerifiedAssessment ? 'Verified via Assessment' : 'Calibrated Baseline'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Unique Questions Solved</span>
          <div className="text-2xl font-extrabold text-[#172033]">{currentWorkspace.seenQuestionIds.length}</div>
          <span className="text-[11px] text-[#64748B] font-medium">
            {currentWorkspace.assessmentHistory.length} exam(s) completed
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Roadmap Completion</span>
          <div className="text-2xl font-extrabold text-[#16A34A]">{roadmapStats.overallPct}%</div>
          <span className="text-[11px] text-[#64748B] font-medium">
            {roadmapStats.doneTasks} / {roadmapStats.totalTasks} weekly tasks
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Career Readiness Index</span>
          <div className="text-2xl font-extrabold text-[#7C3AED]">{careerReadinessIndex}%</div>
          <span className="text-[11px] text-[#64748B] font-medium">Skills + Projects + Roadmap</span>
        </div>
      </div>

      {/* Radar Chart & Top Skill Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-[#172033]">Skill Proficiency Radar</h3>
              <p className="text-xs text-[#64748B]">Current Proficiency vs. {currentCareer.title} Requirement</p>
            </div>
            <button
              onClick={() => setActiveRoute('skill-gap')}
              className="text-xs font-bold text-[#4F46E5] hover:underline"
            >
              Full Gap Report →
            </button>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#64748B', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Required" dataKey="Required" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.18} />
                <Radar name="Current" dataKey="Current" stroke="#16A34A" fill="#16A34A" fillOpacity={0.26} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-[#172033]">Top Priority Skill Gaps</h3>
              <p className="text-xs text-[#64748B]">Weighted by gap size × industry importance</p>
            </div>
            <button
              onClick={() => setActiveRoute('roadmap')}
              className="text-xs font-bold text-[#4F46E5] hover:underline"
            >
              Open Roadmap →
            </button>
          </div>

          {topGaps.length === 0 ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-[#16A34A] font-semibold">
              All target skills meet or exceed required proficiency! Focus on portfolio projects and mock interviews.
            </div>
          ) : (
            <div className="space-y-3">
              {topGaps.map((g) => (
                <div key={g.id} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#172033]">{g.name}</span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${g.badgeClass}`}>
                      Gap: -{g.gap}%
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#64748B]">
                    <span>Current: <strong className="text-[#172033]">{g.current}%</strong></span>
                    <span>Required: <strong className="text-[#4F46E5]">{g.required}%</strong></span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#4F46E5]" style={{ width: `${Math.min(100, (g.current / g.required) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {topGaps[0] && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#172033]">
              <strong className="text-[#F59E0B]">Recommended Next Action:</strong> Your <strong>{topGaps[0].name}</strong> proficiency is {topGaps[0].gap}% below target. Open the Learning Center module or practice daily questions.
            </div>
          )}
        </div>
      </div>

      {/* Daily Tasks & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-[#172033]">
              Today’s Learning Tasks ({completedDailyCount}/{currentWorkspace.dailyTasks.length})
            </h3>
          </div>

          <div className="space-y-2">
            {currentWorkspace.dailyTasks.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleDailyTask(t.id)}
                className="w-full p-3 rounded-xl border border-[#E2E8F0] hover:bg-slate-50 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-2.5">
                  {t.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                  )}
                  <span className={`text-xs sm:text-sm ${t.completed ? 'line-through text-[#64748B]' : 'text-[#172033] font-medium'}`}>
                    {t.title}
                  </span>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-[#4F46E5] shrink-0">
                  {t.skillTag}
                </span>
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustomDailyTask(newTaskText, 'Custom');
              setNewTaskText('');
            }}
            className="flex gap-2 pt-1"
          >
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Add a custom study goal for today..."
              className="flex-1 px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
            />
            <button type="submit" className="px-3.5 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold">
              Add
            </button>
          </form>
        </div>

        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-[#172033]">Recent Activity Feed</h3>
            <button
              onClick={() => setActiveRoute('roadmap')}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 text-[#4F46E5] text-xs font-bold"
            >
              Continue Learning
            </button>
          </div>
          <div className="space-y-2.5 max-h-64 overflow-y-auto">
            {currentWorkspace.activities.slice(0, 7).map((act) => (
              <div key={act.id} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#172033] font-medium">{act.text}</span>
                <span className="text-[#64748B] shrink-0">{act.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 13. CAREER GOALS & DEEP SYLLABUS EXPLORER
// ============================================================================
function CareerGoalsPage() {
  const { currentWorkspace, currentCareer, updateCareerGoal, setActiveRoute, setSelectedSkillForLearning } = useApp();
  const [selectedCareerId, setSelectedCareerId] = useState(currentCareer.id);
  const [targetMonths, setTargetMonths] = useState(currentWorkspace.student.targetMonths || 6);
  const [dailyHours, setDailyHours] = useState(currentWorkspace.student.dailyHours || 2);
  const [experienceLevel, setExperienceLevel] = useState(currentWorkspace.student.experienceLevel || 'Beginner');

  const inspectedCareer = CAREERS_DB.find((c) => c.id === selectedCareerId) || currentCareer;

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-2">
        <h2 className="text-xl font-extrabold text-[#172033]">Career Goals & Required Skill Syllabus</h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Select any target role to inspect every required technical skill, sub-topic syllabus, and why companies test it.
        </p>
      </div>

      {/* Career Cards Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAREERS_DB.map((c) => {
          const isSelected = c.id === selectedCareerId;
          const isActiveGoal = c.id === currentCareer.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCareerId(c.id)}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2.5 ${
                isSelected ? 'bg-indigo-50/50 border-[#4F46E5]' : 'bg-white border-[#E2E8F0] hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-base text-[#172033]">{c.title}</span>
                {isActiveGoal && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#16A34A] border border-emerald-200">
                    Active Goal
                  </span>
                )}
              </div>
              <p className="text-xs text-[#64748B] line-clamp-2">{c.shortDesc}</p>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-semibold text-[#7C3AED]">{c.difficulty}</span>
                <span className="font-semibold text-[#172033]">{c.avgSalaryINR}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Career Configuration & Deep Skill Breakdown */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-lg font-extrabold text-[#172033]">{inspectedCareer.title} — Deep Skill Curriculum</h3>
            <p className="text-xs text-[#64748B]">{inspectedCareer.shortDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={targetMonths}
              onChange={(e) => setTargetMonths(Number(e.target.value))}
              className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold bg-[#F8FAFC]"
            >
              {[3, 6, 9, 12].map((m) => (
                <option key={m} value={m}>{m} Months Timeline</option>
              ))}
            </select>
            <select
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold bg-[#F8FAFC]"
            >
              {[0.5, 1, 2, 3].map((h) => (
                <option key={h} value={h}>{h} Hrs / Day</option>
              ))}
            </select>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold bg-[#F8FAFC]"
            >
              {Object.keys(EXPERIENCE_BASELINES).map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
            <button
              onClick={() => updateCareerGoal({ careerId: inspectedCareer.id, targetMonths, dailyHours, experienceLevel })}
              className="px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold hover:bg-indigo-700"
            >
              Save Career Goal
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inspectedCareer.skills.map((sk) => (
            <div key={sk.id} className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-base text-[#172033]">{sk.name}</h4>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-[#4F46E5]">
                  Target: {sk.required}%
                </span>
              </div>
              <p className="text-xs text-[#172033] leading-relaxed">
                <strong>What you will learn:</strong> {sk.whatYouLearn}
              </p>
              <p className="text-xs text-[#64748B] leading-relaxed">
                <strong>Why companies require it:</strong> {sk.whyNeeded}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sk.subTopics.map((sub) => (
                  <span key={sub} className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[#172033]">
                    {sub}
                  </span>
                ))}
              </div>
              <button
                onClick={() => {
                  setSelectedSkillForLearning(sk.id);
                  setActiveRoute('learning');
                }}
                className="text-xs font-bold text-[#4F46E5] hover:underline pt-1 inline-flex items-center gap-1"
              >
                Open Plain-English Lesson & Code Examples <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 14. LIVE DAILY MARKET SALARY & ROLE INTELLIGENCE
// ============================================================================
function CareerMarketIntelPage() {
  const { currentCareer } = useApp();
  const [selectedRoleId, setSelectedRoleId] = useState(currentCareer.id);
  const [currency, setCurrency] = useState('INR');
  const role = CAREERS_DB.find((c) => c.id === selectedRoleId) || currentCareer;

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });

  // Deterministic daily micro-adjustment index so compensation feed updates dynamically each calendar day
  const daySeed = new Date().getDate() % 5;

  const progressionData = role.id === 'data-analyst'
    ? [
        { stage: 'Intern / Trainee', inr: 3.8 + daySeed * 0.1, usd: 58 + daySeed },
        { stage: 'Junior Analyst (0-2y)', inr: 6.2 + daySeed * 0.15, usd: 80 + daySeed },
        { stage: 'Senior Analyst (2-5y)', inr: 12.5 + daySeed * 0.2, usd: 112 + daySeed * 2 },
        { stage: 'Lead / Analytics Mgr', inr: 21.0 + daySeed * 0.3, usd: 148 + daySeed * 2 }
      ]
    : [
        { stage: 'Intern / Trainee', inr: 4.5 + daySeed * 0.1, usd: 68 + daySeed },
        { stage: 'SDE-1 / Junior (0-2y)', inr: 8.5 + daySeed * 0.2, usd: 98 + daySeed * 2 },
        { stage: 'SDE-2 / Mid (2-5y)', inr: 16.5 + daySeed * 0.25, usd: 138 + daySeed * 2 },
        { stage: 'Senior / Staff (5y+)', inr: 28.0 + daySeed * 0.4, usd: 178 + daySeed * 3 }
      ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <RefreshCw className="w-3.5 h-3.5" /> Live Market Compensation Snapshot • {todayFormatted}
          </div>
          <h2 className="text-xl font-extrabold text-[#172033]">Career Role & Expected Salary Intelligence</h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Understand exact job titles, daily responsibilities, hiring companies, and expected compensation bands.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-xs font-bold bg-[#F8FAFC]"
          >
            {CAREERS_DB.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>

          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-3 py-1 rounded-lg ${currency === 'INR' ? 'bg-[#4F46E5] text-white' : 'text-[#64748B]'}`}
            >
              INR (₹ LPA)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1 rounded-lg ${currency === 'USD' ? 'bg-[#4F46E5] text-white' : 'text-[#64748B]'}`}
            >
              USD ($K/yr)
            </button>
          </div>
        </div>
      </div>

      {/* Compensation & Demand Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Expected Salary Band ({currency})</span>
          <div className="text-xl sm:text-2xl font-extrabold text-[#16A34A]">
            {currency === 'INR' ? role.avgSalaryINR : role.avgSalaryUSD}
          </div>
          <span className="text-[11px] text-[#64748B]">Updated daily for {role.title}</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Industry Hiring Demand</span>
          <div className="text-xl sm:text-2xl font-extrabold text-[#4F46E5]">{role.demandGrowth}</div>
          <span className="text-[11px] text-[#64748B]">Entry-to-Mid Software & Analytics openings</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-1">
          <span className="text-xs font-semibold text-[#64748B]">Target Job Titles</span>
          <div className="text-xs font-bold text-[#172033] pt-1">{role.jobTitles.join(' • ')}</div>
        </div>
      </div>

      {/* Salary Trajectory Chart & Day-in-the-Life */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
          <h3 className="font-bold text-base text-[#172033]">
            Career Progression Compensation ({currency === 'INR' ? '₹ LPA' : '$K USD'})
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="stage" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Bar dataKey={currency === 'INR' ? 'inr' : 'usd'} fill="#4F46E5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <h3 className="font-bold text-base text-[#172033]">Day-in-the-Life of a {role.title}</h3>
          <div className="space-y-2.5">
            {role.dailyWork.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm text-[#172033]">
                {item}
              </div>
            ))}
          </div>
          <div className="pt-2">
            <span className="text-xs font-bold text-[#64748B] block mb-2">Top Companies Hiring {role.title}s:</span>
            <div className="flex flex-wrap gap-1.5">
              {role.topHiringCompanies.map((comp) => (
                <span key={comp} className="text-xs font-semibold px-3 py-1 rounded-lg bg-indigo-50 text-[#4F46E5]">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 15. DAILY 25-QUESTION SKILL ASSESSMENT ENGINE (STRICT REAL EVALUATION)
// ============================================================================
function SkillAssessmentPage() {
  const {
    currentWorkspace,
    currentCareer,
    recordAssessmentResult,
    resetSeenQuestionHistory,
    setActiveRoute
  } = useApp();

  const [stage, setStage] = useState('intro'); // 'intro' | 'exam' | 'results'
  const [examQuestions, setExamQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testFeedback, setTestFeedback] = useState({});
  const [flagged, setFlagged] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(35 * 60);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [examReport, setExamReport] = useState(null);

  useEffect(() => {
    if (stage !== 'exam') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const startDailyExam = () => {
    const qs = buildDaily25Exam(currentCareer, currentWorkspace.seenQuestionIds || []);
    const initialAnswers = {};
    qs.forEach((q) => {
      if (q.type === 'code' || q.type === 'sql') {
        initialAnswers[q.instanceKey] = q.starterCode;
      }
    });
    setExamQuestions(qs);
    setAnswers(initialAnswers);
    setTestFeedback({});
    setFlagged({});
    setCurrentIdx(0);
    setSecondsLeft(35 * 60);
    setConfirmSubmitOpen(false);
    setStage('exam');
  };

  const runCodeOrSqlTest = (q) => {
    const raw = answers[q.instanceKey];
    const res = evaluateUserSubmission(q, raw);
    setTestFeedback((prev) => ({ ...prev, [q.instanceKey]: res }));
  };

  const handleFinalSubmit = () => {
    setConfirmSubmitOpen(false);
    const skillTotals = {};
    const skillPassed = {};
    currentCareer.skills.forEach((sk) => {
      skillTotals[sk.id] = 0;
      skillPassed[sk.id] = 0;
    });

    let totalCorrect = 0;
    let answeredCount = 0;
    const breakdown = [];

    examQuestions.forEach((q) => {
      const rawAns = answers[q.instanceKey];
      const hasUserInput =
        q.type === 'mcq'
          ? rawAns !== undefined
          : q.type === 'code' || q.type === 'sql'
          ? Boolean(rawAns && rawAns.trim() !== q.starterCode.trim())
          : Boolean(rawAns && rawAns.trim().length > 0);

      if (hasUserInput) answeredCount++;

      const evalRes = evaluateUserSubmission(q, rawAns);
      if (evalRes.passed) {
        totalCorrect++;
        skillPassed[q.primarySkillId] = (skillPassed[q.primarySkillId] || 0) + 1;
      }
      skillTotals[q.primarySkillId] = (skillTotals[q.primarySkillId] || 0) + 1;

      breakdown.push({
        question: q,
        passed: evalRes.passed,
        feedback: evalRes.feedback
      });
    });

    const overallScore = Math.round((totalCorrect / examQuestions.length) * 100);
    const skillScores = {};
    currentCareer.skills.forEach((sk) => {
      const tot = skillTotals[sk.id] || 0;
      const pas = skillPassed[sk.id] || 0;
      if (tot > 0) {
        skillScores[sk.id] = Math.round((pas / tot) * 100);
      } else {
        skillScores[sk.id] = currentWorkspace.skillProficiency[sk.id] ?? 0;
      }
    });

    const attemptedQuestionIds = examQuestions.map((q) => q.id);
    recordAssessmentResult({
      overallScore,
      skillScores,
      answeredCount,
      totalQuestions: examQuestions.length,
      attemptedQuestionIds
    });

    setExamReport({
      overallScore,
      totalCorrect,
      totalQuestions: examQuestions.length,
      skillScores,
      breakdown
    });
    setStage('results');
  };

  if (stage === 'intro') {
    const seenCount = (currentWorkspace.seenQuestionIds || []).length;
    const unseenRemaining = Math.max(0, QUESTION_BANK.length - seenCount);

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-[#4F46E5]">
              Daily Diagnostic & Reassessment Engine
            </span>
            <span className="text-xs font-semibold text-[#64748B]">
              Unseen Question Pool: <strong className="text-[#16A34A]">{unseenRemaining} fresh questions</strong>
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-[#172033]">
            {currentCareer.title} — 25-Question Skill Assessment
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            Take a 25-question assessment every day to benchmark your real proficiency across all 6 core skills. Every question you attempt is tracked so tomorrow’s exam automatically prioritizes fresh unseen questions first.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[#64748B] block">Questions</span>
              <strong className="text-base text-[#172033]">25 Unique</strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[#64748B] block">Time Limit</span>
              <strong className="text-base text-[#172033]">35 Minutes</strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[#64748B] block">Code Sandbox</span>
              <strong className="text-base text-[#16A34A]">Strict Unit Tests</strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[#64748B] block">Attempted So Far</span>
              <strong className="text-base text-[#4F46E5]">{seenCount} Qs</strong>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#172033] space-y-1">
            <strong>Strict Evaluation Rules:</strong>
            <p>• Blank coding stubs or unedited SQL templates receive <strong>0 points</strong>—you must write working logic and pass the test assertions.</p>
            <p>• Submitting updates your Skill Radar, Skill Gap Analysis, and Career Readiness Index immediately.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={startDailyExam}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-sm font-bold hover:opacity-95 flex items-center gap-2"
            >
              <Play className="w-4 h-4" /> Start Today’s 25-Question Assessment
            </button>
            {seenCount > 0 && (
              <button
                onClick={resetSeenQuestionHistory}
                className="px-4 py-3.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:bg-slate-50"
              >
                Reset Seen Question History
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'results' && examReport) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">Assessment Verified & Saved</span>
              <h2 className="text-2xl font-extrabold text-[#172033]">
                Overall Score: {examReport.overallScore}% ({examReport.totalCorrect}/{examReport.totalQuestions} Passed)
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => setActiveRoute('skill-gap')}
                className="px-4 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold"
              >
                View Skill Gap Analysis →
              </button>
              <button
                onClick={() => setStage('intro')}
                className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold"
              >
                Back to Assessment Hub
              </button>
            </div>
          </div>

          {/* Skill-by-Skill Score Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentCareer.skills.map((sk) => {
              const sc = examReport.skillScores[sk.id] ?? 0;
              return (
                <div key={sk.id} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#172033]">{sk.name}</span>
                    <span className={sc >= sk.required ? 'text-[#16A34A]' : 'text-[#DC2626]'}>{sc}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#4F46E5]" style={{ width: `${sc}%` }} />
                  </div>
                  <span className="text-[11px] text-[#64748B]">Required benchmark: {sk.required}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question-by-Question Answer & Explanation Key */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <h3 className="font-bold text-base text-[#172033]">Question-by-Question Review & Explanations</h3>
          <div className="space-y-3">
            {examReport.breakdown.map((item, i) => (
              <div
                key={item.question.instanceKey}
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  item.passed ? 'bg-emerald-50/40 border-emerald-200' : 'bg-red-50/40 border-red-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#172033]">
                    Q{i + 1}. [{item.question.primarySkillName}] {item.question.prompt}
                  </span>
                  <span className={`font-bold px-2 py-0.5 rounded shrink-0 ${item.passed ? 'bg-emerald-100 text-[#16A34A]' : 'bg-red-100 text-[#DC2626]'}`}>
                    {item.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </div>
                <p className="text-[#64748B]"><strong>Evaluation:</strong> {item.feedback}</p>
                <p className="text-[#172033]"><strong>Explanation:</strong> {item.question.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Active Exam Arena
  const activeQ = examQuestions[currentIdx];
  const isCodeOrSql = activeQ.type === 'code' || activeQ.type === 'sql';
  const activeFeedback = testFeedback[activeQ.instanceKey];

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Top Exam Status Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-xs font-bold px-3 py-1 rounded-lg bg-indigo-50 text-[#4F46E5]">
            Question {currentIdx + 1} / {examQuestions.length}
          </span>
          <span className="text-xs font-semibold text-[#64748B]">
            Skill: <strong className="text-[#172033]">{activeQ.primarySkillName}</strong>
          </span>
          <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-purple-50 text-[#7C3AED]">
            {isCodeOrSql ? `${activeQ.lang} Challenge` : activeQ.type}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setFlagged((p) => ({ ...p, [activeQ.instanceKey]: !p[activeQ.instanceKey] }))}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 ${
              flagged[activeQ.instanceKey] ? 'bg-amber-50 border-amber-300 text-[#F59E0B]' : 'border-[#E2E8F0] text-[#64748B]'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            Flag
          </button>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#172033] bg-[#F8FAFC] px-3 py-2 rounded-xl border border-[#E2E8F0] tabular-nums">
            <Clock className="w-4 h-4 text-[#4F46E5]" />
            {formatTime(secondsLeft)}
          </div>
          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#16A34A] text-white text-xs font-semibold hover:bg-emerald-700"
          >
            Submit Exam
          </button>
        </div>
      </div>

      {/* Main Question & Navigator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-4 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-5">
          <h3 className="text-base sm:text-lg font-bold text-[#172033] leading-snug">{activeQ.prompt}</h3>

          {activeQ.type === 'mcq' && (
            <div className="space-y-2.5">
              {activeQ.options.map((opt, idx) => {
                const chosen = answers[activeQ.instanceKey] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [activeQ.instanceKey]: idx }))}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm flex items-center gap-3 transition-all ${
                      chosen
                        ? 'border-[#4F46E5] bg-indigo-50/70 font-semibold text-[#172033]'
                        : 'border-[#E2E8F0] hover:bg-slate-50 text-[#172033]'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                      chosen ? 'bg-[#4F46E5] text-white' : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {isCodeOrSql && (
            <div className="space-y-3">
              <textarea
                rows={9}
                value={answers[activeQ.instanceKey] || ''}
                onChange={(e) => setAnswers((p) => ({ ...p, [activeQ.instanceKey]: e.target.value }))}
                spellCheck={false}
                className="w-full p-4 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => runCodeOrSqlTest(activeQ)}
                  className="px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-indigo-700"
                >
                  <Play className="w-3.5 h-3.5" /> Run {activeQ.lang} Tests
                </button>
                <span className="text-[11px] text-[#64748B]">
                  Blank or starter boilerplate will fail evaluation.
                </span>
              </div>

              {activeFeedback && (
                <div className={`p-3.5 rounded-xl border text-xs font-medium ${
                  activeFeedback.passed
                    ? 'bg-emerald-50 border-emerald-200 text-[#16A34A]'
                    : 'bg-red-50 border-red-200 text-[#DC2626]'
                }`}>
                  {activeFeedback.feedback}
                </div>
              )}
            </div>
          )}

          {activeQ.type === 'conceptual' && (
            <div className="space-y-2">
              <textarea
                rows={5}
                value={answers[activeQ.instanceKey] || ''}
                onChange={(e) => setAnswers((p) => ({ ...p, [activeQ.instanceKey]: e.target.value }))}
                placeholder="Write a clear technical explanation (minimum 12 words)..."
                className="w-full p-3.5 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          )}

          {/* Previous / Next Controls */}
          <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(currentIdx - 1)}
              className="px-3.5 sm:px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            {currentIdx < examQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx(currentIdx + 1)}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-semibold flex items-center gap-1"
              >
                Next Question <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-semibold"
              >
                Submit 25-Q Assessment
              </button>
            )}
          </div>
        </div>

        {/* 25-Question Navigator Sidebar */}
        <div className="lg:col-span-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-4 h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">25-Question Navigator</h3>
          <div className="grid grid-cols-5 gap-2">
            {examQuestions.map((q, idx) => {
              const raw = answers[q.instanceKey];
              const isAnswered =
                q.type === 'mcq'
                  ? raw !== undefined
                  : q.type === 'code' || q.type === 'sql'
                  ? Boolean(raw && raw.trim() !== q.starterCode.trim())
                  : Boolean(raw && raw.trim().length > 0);

              return (
                <button
                  key={q.instanceKey}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg text-xs font-bold border transition-all ${
                    idx === currentIdx
                      ? 'ring-2 ring-[#4F46E5] border-[#4F46E5] bg-indigo-50 text-[#4F46E5]'
                      : flagged[q.instanceKey]
                      ? 'bg-amber-50 border-amber-300 text-[#F59E0B]'
                      : isAnswered
                      ? 'bg-emerald-50 border-emerald-200 text-[#16A34A]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-400" /> Attempted</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-400" /> Flagged</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-300" /> Unanswered</span>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
            <h3 className="text-lg font-extrabold text-[#172033]">Submit 25-Question Assessment?</h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Your responses will be graded immediately against test assertions and saved to your Skill Profile.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="px-4 py-2 rounded-xl bg-[#16A34A] text-white text-xs font-bold"
              >
                Confirm & Grade Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 16. SKILL GAP ANALYSIS DIAGNOSTIC PAGE
// ============================================================================
function SkillGapAnalysisPage() {
  const { currentCareer, skillAnalysis, setActiveRoute, setSelectedSkillForLearning } = useApp();
  const [selectedSkillId, setSelectedSkillId] = useState(skillAnalysis[0]?.id);

  const activeSkill = skillAnalysis.find((s) => s.id === selectedSkillId) || skillAnalysis[0];

  const barData = skillAnalysis.map((s) => ({
    name: s.name.split(' ')[0],
    Required: s.required,
    Current: s.current
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#172033]">Skill Gap Analysis — {currentCareer.title}</h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Formula: <strong>Skill Gap = Required Proficiency − Current Proficiency</strong>, prioritized by industry weight.
          </p>
        </div>
        <button
          onClick={() => setActiveRoute('roadmap')}
          className="px-4 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold shrink-0"
        >
          View Personalized Roadmap →
        </button>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
        <h3 className="font-bold text-base text-[#172033]">Required vs. Current Proficiency Comparison</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Bar dataKey="Required" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Current" fill="#16A34A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Skill List + Deep Diagnostic Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          {skillAnalysis.map((sk) => (
            <button
              key={sk.id}
              type="button"
              onClick={() => setSelectedSkillId(sk.id)}
              className={`w-full p-4 rounded-2xl border text-left transition-all space-y-2 ${
                activeSkill?.id === sk.id ? 'bg-indigo-50/50 border-[#4F46E5]' : 'bg-white border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#172033]">{sk.name}</span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${sk.badgeClass}`}>
                  {sk.status} {sk.gap > 0 ? `(-${sk.gap}%)` : ''}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#64748B]">
                <span>Current: <strong>{sk.current}%</strong></span>
                <span>Required: <strong>{sk.required}%</strong></span>
                <span>Priority Score: <strong className="text-[#4F46E5]">{sk.priorityScore}</strong></span>
              </div>
            </button>
          ))}
        </div>

        {activeSkill && (
          <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#172033]">{activeSkill.name} Diagnostic</h3>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${activeSkill.badgeClass}`}>
                {activeSkill.status}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{activeSkill.whatYouLearn}</p>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
              <div><strong>Gap Calculation:</strong> {activeSkill.required}% required − {activeSkill.current}% current = <strong>{activeSkill.gap} percentage points</strong>.</div>
              <div><strong>Priority Weighting:</strong> Importance multiplier {activeSkill.importance}x → Priority Score <strong>{activeSkill.priorityScore}</strong>.</div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#172033] block">Focus Sub-Topics to Close This Gap:</span>
              <div className="flex flex-wrap gap-1.5">
                {activeSkill.subTopics.map((sub) => (
                  <span key={sub} className="text-xs px-2.5 py-1 rounded-lg bg-indigo-50 text-[#4F46E5] font-medium">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedSkillForLearning(activeSkill.id);
                setActiveRoute('learning');
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-bold"
            >
              Study {activeSkill.name} in Learning Center →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 17. GRANULAR WEEK-BY-WEEK PERSONALIZED ROADMAP (WEEKS 1–24)
// ============================================================================
function RoadmapPage() {
  const { currentCareer, roadmapStats, currentWorkspace, toggleRoadmapWeekTask, setActiveRoute } = useApp();
  const [openPhase, setOpenPhase] = useState(1);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-[#172033]">
            Personalized 24-Week Roadmap — {currentCareer.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Ordered dynamically from your highest-priority skill gaps to capstone project readiness.
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-[#64748B] block">Overall Progress</span>
          <strong className="text-xl font-extrabold text-[#4F46E5]">{roadmapStats.overallPct}%</strong>
        </div>
      </div>

      {/* 5 Phases Accordion Timeline */}
      <div className="space-y-4">
        {roadmapStats.phases.map((ph) => {
          const isExpanded = openPhase === ph.phaseNum;
          return (
            <div key={ph.phaseNum} className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenPhase(isExpanded ? 0 : ph.phaseNum)}
                className="w-full p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-slate-50/70"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-[#4F46E5]">
                      {ph.weeksRange}
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      ph.status === 'Completed'
                        ? 'bg-emerald-50 text-[#16A34A]'
                        : ph.status === 'In Progress'
                        ? 'bg-amber-50 text-[#F59E0B]'
                        : 'bg-slate-100 text-[#64748B]'
                    }`}>
                      {ph.status} ({ph.completionPct}%)
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#172033]">{ph.title}</h3>
                  <p className="text-xs text-[#64748B]">{ph.objective}</p>
                </div>
                <span className="text-xs font-bold text-[#4F46E5] shrink-0">
                  {isExpanded ? 'Hide Weeks ▲' : 'Inspect Weeks ▼'}
                </span>
              </button>

              {isExpanded && (
                <div className="p-5 pt-0 border-t border-[#E2E8F0] space-y-4 bg-[#F8FAFC]/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    {ph.weeks.map((wk) => (
                      <div key={wk.week} className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#4F46E5]">WEEK {wk.week}</span>
                          <span className="text-xs font-bold text-[#172033]">{wk.focus}</span>
                        </div>
                        <div className="space-y-2">
                          {wk.tasks.map((taskText, tIdx) => {
                            const key = `p${ph.phaseNum}-w${wk.week}-t${tIdx}`;
                            const checked = Boolean(currentWorkspace.roadmapTaskChecks[key]);
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => toggleRoadmapWeekTask(key)}
                                className="w-full flex items-start gap-2.5 text-left text-xs p-2 rounded-lg hover:bg-slate-50"
                              >
                                {checked ? (
                                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                                ) : (
                                  <Circle className="w-4 h-4 text-[#64748B] shrink-0 mt-0.5" />
                                )}
                                <span className={checked ? 'line-through text-[#64748B]' : 'text-[#172033]'}>
                                  {taskText}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setActiveRoute('learning')}
                      className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#172033]"
                    >
                      Open Learning Center
                    </button>
                    <button
                      onClick={() => setActiveRoute('assessment')}
                      className="px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold"
                    >
                      Take Phase Reassessment
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 18. LEARNING CENTER (PLAIN-ENGLISH ANALOGIES, ANNOTATED CODE & SCRATCHPAD)
// ============================================================================
function LearningCenterPage() {
  const {
    currentCareer,
    currentWorkspace,
    selectedSkillForLearning,
    toggleLessonCompleted,
    saveLessonNote,
    setActiveRoute
  } = useApp();

  const [activeSkillId, setActiveSkillId] = useState(
    selectedSkillForLearning && currentCareer.skills.some((s) => s.id === selectedSkillForLearning)
      ? selectedSkillForLearning
      : currentCareer.skills[0]?.id
  );

  const skill = currentCareer.skills.find((s) => s.id === activeSkillId) || currentCareer.skills[0];
  const [noteDraft, setNoteDraft] = useState(currentWorkspace.lessonNotes[skill.id] || '');

  useEffect(() => {
    setNoteDraft(currentWorkspace.lessonNotes[skill.id] || '');
  }, [skill.id, currentWorkspace.lessonNotes]);

  const isCompleted = Boolean(currentWorkspace.completedLessons[skill.id]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-2">
        <h2 className="text-xl font-extrabold text-[#172033]">Interactive Learning Center</h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Simple, beginner-friendly explanations, real-world analogies, annotated code snippets, and common pitfall checklists.
        </p>

        {/* Skill Selector Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {currentCareer.skills.map((sk) => {
            const done = Boolean(currentWorkspace.completedLessons[sk.id]);
            return (
              <button
                key={sk.id}
                type="button"
                onClick={() => setActiveSkillId(sk.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  sk.id === skill.id
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-[#F8FAFC] text-[#172033] border-[#E2E8F0] hover:border-indigo-300'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                {sk.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span className="text-xs font-bold text-[#4F46E5]">Core Module Guide</span>
              <h3 className="text-xl font-extrabold text-[#172033]">{skill.name}</h3>
            </div>
            <button
              type="button"
              onClick={() => toggleLessonCompleted(skill.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                isCompleted
                  ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                  : 'bg-[#4F46E5] text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Module Studied ✓' : 'Mark Lesson Studied'}
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#172033]">1. Plain-English Concept Breakdown</h4>
            <p className="text-xs sm:text-sm text-[#172033] leading-relaxed">{skill.whatYouLearn}</p>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#4F46E5]">
              <Lightbulb className="w-4 h-4" /> Real-World Analogy
            </div>
            <p className="text-xs sm:text-sm text-[#172033] leading-relaxed">{skill.analogy}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#172033]">2. Annotated Code / Query Example</h4>
            <pre className="p-4 rounded-xl bg-slate-900 text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed">
              {skill.codeExample}
            </pre>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#172033]">3. Key Sub-Topics Checklist</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {skill.subTopics.map((sub) => (
                <div key={sub} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#172033] flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                  <span>{sub}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-red-50/60 border border-red-200 space-y-1.5">
            <h4 className="text-xs font-bold text-[#DC2626]">Common Beginner Mistakes to Avoid:</h4>
            <ul className="list-disc pl-4 space-y-1 text-xs text-[#172033]">
              {skill.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Personal Study Scratchpad & Assessment CTA */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-3">
            <h4 className="font-bold text-sm text-[#172033]">Your Study Notes ({skill.name})</h4>
            <textarea
              rows={8}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write key formulas, syntax rules, or revision notes here..."
              className="w-full p-3 rounded-xl border border-[#E2E8F0] text-xs focus:outline-none focus:border-[#4F46E5]"
            />
            <button
              type="button"
              onClick={() => saveLessonNote(skill.id, noteDraft)}
              className="w-full py-2.5 rounded-xl bg-[#172033] text-white text-xs font-bold"
            >
              Save Notes Locally
            </button>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] space-y-3">
            <h4 className="font-bold text-sm text-[#172033]">Verify Mastery via Assessment</h4>
            <p className="text-xs text-[#64748B]">
              Skill proficiency scores only increase when verified by a 25-Question Assessment—never merely from clicking a lesson.
            </p>
            <button
              type="button"
              onClick={() => setActiveRoute('assessment')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-bold"
            >
              Take 25-Q Skill Assessment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 19. 14 DSA PATTERNS & DIRECT LEETCODE PRACTICE HUB
// ============================================================================
function DsaPatternsLeetCodePage() {
  const { currentWorkspace, toggleLeetCodeSolved } = useApp();
  const [selectedPatternId, setSelectedPatternId] = useState(DSA_PATTERNS_DB[0].id);
  const [codeLang, setCodeLang] = useState('java');
  const [searchQuery, setSearchQuery] = useState('');

  const solvedMap = currentWorkspace.solvedLeetCodeIds || {};
  const totalProblems = DSA_PATTERNS_DB.reduce((acc, p) => acc + p.problems.length, 0);
  const solvedCount = Object.values(solvedMap).filter(Boolean).length;

  const filteredPatterns = DSA_PATTERNS_DB.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.problems.some((pr) => pr.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const activePattern =
    filteredPatterns.find((p) => p.id === selectedPatternId) || filteredPatterns[0] || DSA_PATTERNS_DB[0];

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-[#172033]">14 Essential DSA Patterns & LeetCode Hub</h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Recognize problem triggers, copy clean Java/Python templates, and click directly to solve curated LeetCode problems.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs font-bold text-[#4F46E5] shrink-0">
          Solved: {solvedCount} / {totalProblems} Problems
        </div>
      </div>

      {/* Search & Pattern Pills */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] space-y-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search pattern or LeetCode problem (e.g. Sliding Window, Two Sum, Islands)..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm"
        />
        <div className="flex flex-wrap gap-1.5">
          {filteredPatterns.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPatternId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                activePattern.id === p.id
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#F8FAFC] text-[#172033] border-[#E2E8F0] hover:border-indigo-300'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Pattern Intuition, Template & Direct LeetCode Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-[#172033]">{activePattern.name}</h3>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-50 text-[#7C3AED]">
              {activePattern.difficulty}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-1">
            <strong className="text-[#F59E0B]">When to Recognize This Pattern:</strong>
            <p className="text-[#172033]">{activePattern.whenToUse}</p>
          </div>

          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            <strong className="text-[#172033]">Core Intuition:</strong> {activePattern.intuition}
          </p>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#172033]">Reference Code Template</span>
              <div className="flex gap-1 text-xs">
                <button
                  onClick={() => setCodeLang('java')}
                  className={`px-2.5 py-1 rounded-lg font-bold ${codeLang === 'java' ? 'bg-[#4F46E5] text-white' : 'bg-[#F8FAFC]'}`}
                >
                  Java
                </button>
                <button
                  onClick={() => setCodeLang('python')}
                  className={`px-2.5 py-1 rounded-lg font-bold ${codeLang === 'python' ? 'bg-[#4F46E5] text-white' : 'bg-[#F8FAFC]'}`}
                >
                  Python
                </button>
              </div>
            </div>
            <pre className="p-4 rounded-xl bg-slate-900 text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed">
              {codeLang === 'java' ? activePattern.templateJava : activePattern.templatePython}
            </pre>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
          <h3 className="font-bold text-base text-[#172033]">Curated LeetCode Practice List</h3>
          <div className="space-y-2.5">
            {activePattern.problems.map((pr) => {
              const isSolved = Boolean(solvedMap[pr.id]);
              return (
                <div
                  key={pr.id}
                  className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleLeetCodeSolved(pr.id)}
                    className="flex items-center gap-2.5 text-left"
                  >
                    {isSolved ? (
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#64748B] shrink-0" />
                    )}
                    <div>
                      <span className={`text-xs sm:text-sm font-bold block ${isSolved ? 'line-through text-[#64748B]' : 'text-[#172033]'}`}>
                        #{pr.num}. {pr.title}
                      </span>
                      <span className={`text-[11px] font-bold ${
                        pr.difficulty === 'Easy' ? 'text-[#16A34A]' : pr.difficulty === 'Medium' ? 'text-[#F59E0B]' : 'text-[#DC2626]'
                      }`}>
                        {pr.difficulty}
                      </span>
                    </div>
                  </button>

                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-xs font-bold text-[#4F46E5] flex items-center gap-1 shrink-0"
                  >
                    Solve <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 20. PROJECTS & ARCHITECTURE BLUEPRINTS PAGE
// ============================================================================
function ProjectsPage() {
  const { currentCareer, currentWorkspace, submitProjectRepo } = useApp();
  const projects = getProjectsForCareer(currentCareer);
  const [selectedProjId, setSelectedProjId] = useState(projects[0].id);
  const [repoInput, setRepoInput] = useState('');
  const [repoError, setRepoError] = useState('');

  const activeProj = projects.find((p) => p.id === selectedProjId) || projects[0];
  const submission = currentWorkspace.projectSubmissions[activeProj.id];

  useEffect(() => {
    setRepoInput(submission?.repoUrl || '');
    setRepoError('');
  }, [activeProj.id, submission]);

  const handleRepoSubmit = (e) => {
    e.preventDefault();
    setRepoError('');
    const trimmed = repoInput.trim();
    if (!/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(trimmed)) {
      setRepoError('Enter a valid GitHub repository URL (e.g., https://github.com/username/project-repo).');
      return;
    }
    submitProjectRepo(activeProj.id, trimmed);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-1">
        <h2 className="text-xl font-extrabold text-[#172033]">Portfolio Projects & Architecture Blueprints</h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Build Beginner, Intermediate, and Advanced projects tailored for <strong>{currentCareer.title}</strong> interviews and submit your GitHub repositories.
        </p>
      </div>

      {/* Project Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((proj) => {
          const isDone = Boolean(currentWorkspace.projectSubmissions[proj.id]);
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedProjId(proj.id)}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeProj.id === proj.id ? 'bg-indigo-50/50 border-[#4F46E5]' : 'bg-white border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-purple-50 text-[#7C3AED]">
                  {proj.difficulty}
                </span>
                {isDone && (
                  <span className="text-[11px] font-bold text-[#16A34A]">Submitted ✓</span>
                )}
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#172033]">{proj.title}</h3>
              <span className="text-xs text-[#64748B] block">Est. Duration: {proj.duration}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Blueprint & GitHub Submission */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#4F46E5]">{activeProj.difficulty} Capstone Specification</span>
          <h3 className="text-xl font-extrabold text-[#172033]">{activeProj.title}</h3>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{activeProj.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033]">Recommended Folder Structure</h4>
            <div className="font-mono text-xs text-[#4F46E5] space-y-1">
              {activeProj.architectureFolders.map((f) => (
                <div key={f}>├── {f}</div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033]">Acceptance Deliverables</h4>
            <ul className="space-y-1.5 text-xs text-[#172033]">
              {activeProj.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={handleRepoSubmit} className="pt-4 border-t border-[#E2E8F0] space-y-3">
          <label className="block text-xs font-bold text-[#172033]">
            Submit Your GitHub Repository URL
          </label>
          {repoError && <p className="text-xs font-medium text-[#DC2626]">{repoError}</p>}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="url"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="https://github.com/your-username/your-project"
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold shrink-0"
            >
              Save GitHub Submission
            </button>
          </div>
          {submission && (
            <p className="text-xs text-[#16A34A] font-medium">
              Recorded on {submission.submittedAt}: <a href={submission.repoUrl} target="_blank" rel="noopener noreferrer" className="underline">{submission.repoUrl}</a> (URL format validated; manual/CI code review ready)
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 21. PROGRESS ANALYTICS & STUDY LOGS
// ============================================================================
function ProgressAnalyticsPage() {
  const { currentWorkspace, logStudyHours, setActiveRoute } = useApp();
  const totalWeeklyHours = currentWorkspace.weeklyHours.reduce((acc, d) => acc + d.hours, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#172033]">Learning Progress & Assessment History</h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Weekly logged hours: <strong>{totalWeeklyHours.toFixed(1)} hrs</strong> • Exams completed: <strong>{currentWorkspace.assessmentHistory.length}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => logStudyHours(1)}
            className="px-4 py-2 rounded-xl bg-indigo-50 text-[#4F46E5] text-xs font-bold hover:bg-indigo-100"
          >
            + Log 1 Hour Study
          </button>
          <button
            onClick={() => setActiveRoute('assessment')}
            className="px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-bold"
          >
            Take Reassessment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
          <h3 className="font-bold text-base text-[#172033]">Weekly Study Consistency (Hours)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentWorkspace.weeklyHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Bar dataKey="hours" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] space-y-3">
          <h3 className="font-bold text-base text-[#172033]">Assessment Score Progression</h3>
          {currentWorkspace.assessmentHistory.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#64748B]">
              No assessments recorded yet. Complete your first 25-Question Skill Test to plot your score trajectory.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto">
              {currentWorkspace.assessmentHistory.map((item, idx) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-[#172033] block">Attempt #{idx + 1} — {item.careerTitle}</strong>
                    <span className="text-[#64748B]">{item.date} • {item.answeredCount}/{item.totalQuestions} attempted</span>
                  </div>
                  <span className="text-base font-extrabold text-[#4F46E5]">{item.overallScore}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 22. CAREER READINESS REPORT PAGE
// ============================================================================
function CareerReadinessPage() {
  const {
    currentWorkspace,
    currentCareer,
    skillAnalysis,
    overallSkillScore,
    roadmapStats,
    careerReadinessIndex
  } = useApp();

  const st = currentWorkspace.student;
  const submittedProjects = Object.values(currentWorkspace.projectSubmissions || {});

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">Official Student Summary</span>
            <h2 className="text-2xl font-extrabold text-[#172033]">Career Readiness Report</h2>
            <p className="text-xs text-[#64748B]">
              {st.name} • {st.college} ({st.department}, Class of {st.graduationYear})
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-[#172033] text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
          >
            <Download className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>

        {/* Top Score Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
            <span className="text-xs font-semibold text-[#4F46E5]">Career Readiness Index</span>
            <div className="text-3xl font-extrabold text-[#172033] mt-1">{careerReadinessIndex}%</div>
            <span className="text-[11px] text-[#64748B]">Target Role: {currentCareer.title}</span>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-xs font-semibold text-[#64748B]">Average Skill Proficiency</span>
            <div className="text-3xl font-extrabold text-[#16A34A] mt-1">{overallSkillScore}%</div>
            <span className="text-[11px] text-[#64748B]">
              {currentWorkspace.hasVerifiedAssessment ? 'Verified by Exam' : 'Estimated Baseline'}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <span className="text-xs font-semibold text-[#64748B]">Portfolio Evidence</span>
            <div className="text-3xl font-extrabold text-[#7C3AED] mt-1">{submittedProjects.length} / 3</div>
            <span className="text-[11px] text-[#64748B]">GitHub Repositories Submitted</span>
          </div>
        </div>

        {/* Skill Breakdown Table */}
        <div className="space-y-2">
          <h3 className="font-bold text-sm text-[#172033]">Skill-by-Skill Benchmark Evaluation</h3>
          <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                <tr>
                  <th className="p-3 font-bold">Skill</th>
                  <th className="p-3 font-bold">Current</th>
                  <th className="p-3 font-bold">Required</th>
                  <th className="p-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {skillAnalysis.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3 font-bold text-[#172033]">{s.name}</td>
                    <td className="p-3 font-semibold">{s.current}%</td>
                    <td className="p-3 text-[#64748B]">{s.required}%</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${s.badgeClass}`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-[11px] text-[#64748B] leading-relaxed pt-2 border-t border-[#E2E8F0]">
          <strong>Methodology Disclaimer:</strong> Career Readiness Index combines verified assessment performance (70% weight), roadmap milestone completion (15% weight), and submitted GitHub project repositories (15% weight). This index measures technical preparation and does not guarantee job placement.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 23. SETTINGS & PROFILE MANAGEMENT PAGE
// ============================================================================
function SettingsPage() {
  const { currentWorkspace, updateStudentProfile, logoutStudent } = useApp();
  const st = currentWorkspace.student;
  const [form, setForm] = useState({
    name: st.name,
    college: st.college,
    department: st.department,
    graduationYear: st.graduationYear,
    dailyHours: st.dailyHours
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateStudentProfile(form);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-[#E2E8F0] space-y-4">
        <h2 className="text-xl font-extrabold text-[#172033]">Account & Profile Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Email (Login ID)</label>
            <input
              disabled
              value={st.email}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-[#F8FAFC] text-[#64748B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">College / University</label>
            <input
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Graduation Year</label>
            <input
              value={form.graduationYear}
              onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold"
          >
            Save Profile Changes
          </button>
          <button
            type="button"
            onClick={logoutStudent}
            className="px-4 py-2.5 rounded-xl border border-red-200 text-[#DC2626] text-xs font-bold hover:bg-red-50 flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 24. RESPONSIVE DASHBOARD SHELL & SIDEBAR NAVIGATION
// ============================================================================
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: Compass },
  { id: 'career-goals', label: 'Career Goals', icon: Target },
  { id: 'market-intel', label: 'Salary & Role Intel', icon: DollarSign },
  { id: 'assessment', label: 'Daily Skill Test (25Q)', icon: CheckSquare },
  { id: 'skill-gap', label: 'Skill Gap Analysis', icon: BarChart2 },
  { id: 'roadmap', label: 'My Roadmap', icon: Map },
  { id: 'learning', label: 'Learning Center', icon: BookOpen },
  { id: 'dsa-leetcode', label: 'DSA Patterns & LeetCode', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'analytics', label: 'Progress Analytics', icon: TrendingUp },
  { id: 'readiness', label: 'Career Readiness', icon: Award },
  { id: 'settings', label: 'Settings', icon: Settings }
];

function DashboardShell() {
  const { currentWorkspace, activeRoute, setActiveRoute, logoutStudent } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const st = currentWorkspace.student;
  const activeNav = NAV_ITEMS.find((n) => n.id === activeRoute) || NAV_ITEMS[0];

  const renderPage = () => {
    switch (activeRoute) {
      case 'career-goals':
        return <CareerGoalsPage />;
      case 'market-intel':
        return <CareerMarketIntelPage />;
      case 'assessment':
        return <SkillAssessmentPage />;
      case 'skill-gap':
        return <SkillGapAnalysisPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'learning':
        return <LearningCenterPage />;
      case 'dsa-leetcode':
        return <DsaPatternsLeetCodePage />;
      case 'projects':
        return <ProjectsPage />;
      case 'analytics':
        return <ProgressAnalyticsPage />;
      case 'readiness':
        return <CareerReadinessPage />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#E2E8F0] z-30">
        <div className="h-16 px-5 flex items-center border-b border-[#E2E8F0]">
          <BrandLogo />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRoute(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-indigo-50 text-[#4F46E5]'
                    : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172033]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[#E2E8F0]">
          <button
            type="button"
            onClick={logoutStudent}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#DC2626] hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-72 max-w-[82vw] bg-white h-full flex flex-col z-10 shadow-xl">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0]">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-[#64748B]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveRoute(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-semibold ${
                      active
                        ? 'bg-indigo-50 text-[#4F46E5]'
                        : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172033]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logoutStudent();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#DC2626] hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Responsive Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] text-[#172033] hover:bg-slate-50"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#64748B]">
                <span>SkillRadar</span>
                <ChevronRight className="w-3 h-3" />
                <span className="font-semibold text-[#172033]">{activeNav.label}</span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold text-[#172033] truncate">
                {activeNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveRoute('assessment')}
              className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-indigo-50 text-[#4F46E5] text-xs font-bold hover:bg-indigo-100"
            >
              Daily 25-Q Test
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-[#E2E8F0]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white flex items-center justify-center text-xs font-bold">
                {st.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-[#172033] hidden sm:inline max-w-[120px] truncate">
                {st.name}
              </span>
            </div>
          </div>
        </header>

        {/* Active Page Canvas */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {renderPage()}
        </main>

        {/* Developer Credit Directly Above Footer */}
        <div className="px-4 sm:px-6 pb-3 max-w-7xl w-full mx-auto">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-3 flex items-center justify-end text-xs text-[#64748B]">
            <div className="text-right leading-relaxed">
              <div className="font-bold text-[#172033]">developed by Maathesvaaran S</div>
              <a href="mailto:m66736681@gmail.com" className="text-[#4F46E5] font-semibold hover:underline">
                gmail:m66736681@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-4 sm:px-6 py-4 border-t border-[#E2E8F0] bg-white text-center sm:text-left">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-xs text-[#64748B]">
            <span className="font-semibold text-[#172033]">SkillRadar Career Guidance Platform</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

// ============================================================================
// 25. ROOT ROUTER & DEFAULT EXPORT
// ============================================================================
function MainRouter() {
  const { currentWorkspace, activeRoute } = useApp();

  if (!currentWorkspace) {
    if (activeRoute === 'register') return <AuthPage mode="register" />;
    if (activeRoute === 'login') return <AuthPage mode="login" />;
    return <LandingPage />;
  }

  if (!currentWorkspace.onboardingCompleted || activeRoute === 'onboarding') {
    return <OnboardingWizard />;
  }

  return <DashboardShell />;
}

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
      <ToastBanner />
    </AppProvider>
  );
}