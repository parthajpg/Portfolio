export const FALLBACK_PROJECTS = [
  {
    _id: 'orbin-school-management-001',
    title: 'Orbin — School Management System',
    description:
      'Multi-tenant school management platform simplifying academic and administrative operations across administrator, teacher, student, and parent roles. Handles student management, attendance, staff, fees, and academic progress with JWT security, Flyway-managed PostgreSQL migrations, and Docker Compose.',
    shortDescription: 'Multi-tenant school management platform with React, Spring Boot, PostgreSQL, and Docker',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL', 'Docker'],
    category: 'fullstack',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 1,
    status: 'published'
  },
  {
    _id: 'socialize-platform-002',
    title: 'Socialize — Social Media Platform',
    description:
      'Full-stack social networking platform featuring React-facing social workflows and 20+ REST endpoints for profiles, posts, feeds, likes, comments, and following. Built with Spring Boot, Spring Security, JWT authentication, media-upload handling, and indexed MySQL feed queries.',
    shortDescription: 'Full-stack social media platform with React, Spring Boot, MySQL, and JWT',
    tags: ['React.js', 'Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JWT'],
    category: 'fullstack',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 2,
    status: 'published'
  },
  {
    _id: 'pan-o-matic-quiz-003',
    title: 'Pan-O-Matic — Multiplayer Gaming Platform',
    description:
      'Real-time multiplayer Tamil music quiz and gaming platform focused on room-based multiplayer functionality, bidirectional player events, and live game-state synchronization across connected players.',
    shortDescription: 'Real-time multiplayer gaming platform with React, TypeScript, Socket.IO, and MongoDB',
    tags: ['React', 'TypeScript', 'Vite', 'Express', 'Socket.IO', 'MongoDB'],
    category: 'realtime',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 3,
    status: 'published'
  },
  {
    _id: 'bidding-service-api-004',
    title: 'Bidding Service — Auction Backend',
    description:
      'Backend service for managing auction events and concurrent bid submissions. Implements event management, bid handling, pagination, Flyway database migrations, concurrency control with pessimistic transactional locking, and JUnit 5/MockMvc integration tests.',
    shortDescription: 'Java/Spring Boot auction backend with pessimistic locking, Flyway, and JUnit 5 tests',
    tags: ['Java', 'Spring Boot', 'H2', 'Flyway', 'JUnit 5', 'MockMvc'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 4,
    status: 'published'
  },
  {
    _id: 'vazhipokkan-ride-booking-005',
    title: 'Vazhipokkan — Ride Booking Platform',
    description:
      'Ride-booking application with Java and Spring Boot backend APIs for managing ride-related operations, security implementation, and API Setu integration.',
    shortDescription: 'Ride-booking backend platform with Java, Spring Boot, security, and API Setu integration',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'Security', 'API Setu'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 5,
    status: 'published'
  },
  {
    _id: 'dreamlens-ai-006',
    title: 'DreamLens — Dream Interpretation Platform',
    description:
      'Completed AI-powered dream interpretation application offering two distinct modes: Psychology (grounded in psychological perspectives and reference literature) and Mythology (exploring traditional mythological interpretations, including Indian mythology) via Gemini and Groq.',
    shortDescription: 'Dual-mode Psychology & Mythology dream interpretation platform using Gemini and Groq',
    tags: ['Gemini API', 'Groq', 'React', 'AI Integration'],
    category: 'ai',
    githubLink: 'https://github.com/parthajpg',
    featured: true,
    order: 6,
    status: 'published'
  },
  {
    _id: 'agartha-ecommerce-007',
    title: 'Agartha — E-Commerce Platform',
    description:
      'Full-stack e-commerce web application with product browsing and filtering, shopping-cart and order flows, admin product management, MongoDB-backed Express API, JWT admin authentication, UPI QR-based checkout, and downloadable PDF order bills via PDFKit.',
    shortDescription: 'E-commerce web app with React, Express.js, MongoDB, UPI QR checkout, and PDFKit',
    tags: ['React', 'Express.js', 'MongoDB', 'JWT', 'PDFKit'],
    category: 'fullstack',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 7,
    status: 'published'
  },
  {
    _id: 'asiarank-ai-008',
    title: 'AsiaRank.ai — AI-Powered Platform',
    description:
      'AI-powered application connecting Gemini API capabilities with lightweight Java 21 backend APIs and database operations using Javalin and HikariCP connection pooling.',
    shortDescription: 'AI-powered platform built with Java 21, Javalin, HikariCP, and Gemini API',
    tags: ['Java 21', 'Javalin', 'HikariCP', 'Gemini API', 'SQL'],
    category: 'ai',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 8,
    status: 'published'
  },
  {
    _id: 'food-ordering-system-009',
    title: 'Food Ordering System',
    description:
      'Restaurant ordering backend exploring event-driven architecture and clean separation of application responsibilities using Spring Boot and Spring Events.',
    shortDescription: 'Event-driven restaurant ordering backend using Java, Spring Boot, and Spring Events',
    tags: ['Java', 'Spring Boot', 'Spring Events', 'REST APIs'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 9,
    status: 'published'
  },
  {
    _id: 'fertilizer-optimizer-010',
    title: 'Fertilizer Optimizer',
    description:
      'Backend application focused on fertilizer recommendations and optimization through domain logic and RESTful Java APIs.',
    shortDescription: 'Fertilizer recommendation and optimization backend with Java REST APIs',
    tags: ['Java', 'REST APIs'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 10,
    status: 'published'
  },
  {
    _id: 'student-management-jdbc-011',
    title: 'Student Management System (JDBC)',
    description:
      'Core Java student record management application implementing full CRUD operations and relational database connectivity using JDBC and MySQL.',
    shortDescription: 'Student CRUD management system built with Core Java, JDBC, and MySQL',
    tags: ['Core Java', 'JDBC', 'MySQL'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 11,
    status: 'published'
  },
  {
    _id: 'secure-auth-012',
    title: 'SecureAuth',
    description:
      'Authentication and application security project exploring secure token/session authentication mechanisms and backend endpoint protection in Spring Boot.',
    shortDescription: 'Authentication and backend security exploration with Java and Spring Boot',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT'],
    category: 'backend',
    githubLink: 'https://github.com/parthajpg',
    featured: false,
    order: 12,
    status: 'published'
  }
];
