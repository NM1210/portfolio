// ═══════════════════════════════════════════════
// NIKUNJ MIGLANI — OPERATIVE DATA
// Replace placeholder values with your real data
// ═══════════════════════════════════════════════

export const PROFILE = {
  codename:       'NM1210',
  name:           'Nikunj Miglani',           // ← YOUR NAME
  designation:    'Software Development Engineer',   // ← YOUR TITLE
  clearanceLevel: 'LEVEL-4 CLEARANCE',
  location:       'Delhi',            // ← YOUR CITY
  email:          'nikunj.miglani1210@gmail.com',   // ← YOUR EMAIL
  status:         'ACTIVE',
  yearsActive:    '4+ YEARS',
  bio: `Embedded operative in the backend command center — Java, Spring Boot, microservices, SQL platforms, cloud-native architecture, and distributed system design. Proven ability to convert complex business requirements into scalable, resilient, and production-grade solutions with strong emphasis on performance tuning, clean architecture, and system reliability. 
Currently deployed at MagicEdTech, contributing to enterprise backend engineering, service orchestration, and mission-critical delivery across the stack with a focus on observability, maintainability, and high-velocity execution.`,
  // Path to your photo — place in public/ folder
  // photo: '/glitch.png',
  // photo: '/green.jpeg',
  // photo: '/yellow.png',
  photo: '/photo.jpg', // e.g. '/photo.jpg'
  // Social links (used in External section)
  github:   'NM1210',     // ← YOUR GITHUB
  linkedin: 'nikunj-miglani-4591091b1',   // ← YOUR LINKEDIN
  leetcode: 'user7678rG',   // ← YOUR LEETCODE
};

export const SKILLS = [
  {
    category: 'OPERATIONS — BACKEND',
    skills: [
      { name: 'JAVA',      level: 85 },
      { name: 'Springboot',      level: 80 },
      { name: 'SQL',   level: 82 },
      { name: 'REST',      level: 81 },
    ],
  },
  {
    category: 'TRADECRAFT',
    skills: [
      { name: 'System Design',      level: 70 },
      { name: 'REST / GraphQL',     level: 82 },
      { name: 'Data Structures',    level: 75 },
      { name: 'Problem Solving',    level: 80 },
    ],
  },
    {
    category: 'INFRASTRUCTURE',
    skills: [
      { name: 'Docker',       level: 65 },
      { name: 'AWS',          level: 60 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'Linux / CLI',  level: 78 },
    ],
  },
  {
    category: 'COMBAT — FRONTEND',
    skills: [
      { name: 'React.js',     level: 30 },
      { name: 'HTML',   level: 75 },
      { name: 'CSS', level: 50 },
      { name: 'JavaScript',      level: 40 },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'proj-001',
    codename: 'OPERATION SANITIZE',
    name:     'Sorting Battleground',
    tech:     ['React', 'HTML', 'CSS', 'JavaScript'],
    status:   'COMPLETE',
    classification: 'PUBLIC',
    description: `This is a dual sorting algorithm visualizer built with React and a modular, scalable codebase.
It supports two independently configurable sorting lanes with algorithm selection, direction toggles, size control, and speed control.
The sorting process is animated in real time with visual feedback for comparisons, swaps, overwrites, and completion.
A centralized control panel handles start, pause, resume, and randomize actions smoothly.
The structure is designed for easy expansion, maintainability, and polished interactive UI behavior.`,
    previewType: 'live', // the deployed site itself (see LivePreview)
    preview:  '/sort.png', // path to preview image
    liveUrl:  'https://sorting.nikunjmiglani.dev/',
    repoUrl:  'https://github.com/NM1210/sorting-battleground',
    icon:     '🗂️',
  },
  {
    id: 'proj-002',
    codename: 'OPERATION HEX',
    name:     'Honeycomb Maze',
    tech:     ['React', 'HTML', 'CSS', 'JavaScript'],
    status:   'COMPLETE',
    classification: 'PUBLIC',
    description: `Interactive hex-grid pathfinding visualizer with real-time board editing and responsive rendering.
Multiple traversal modes including BFS, DFS, Dijkstra, A*, and advanced swarm-based searches for direct algorithm comparison.
Draggable start and end nodes, live wall painting, and portal mechanics for richer routing scenarios.
Dynamic path recomputation with immediate visual feedback to make every traversal decision easy to follow.
A polished, performance-driven experience that blends algorithms, data structures, and intuitive interaction.`,
    previewType: 'live', // the deployed site itself (see LivePreview)
    preview:  '/hex.png',
    liveUrl:  'https://maze.nikunjmiglani.dev/',
    repoUrl:  'https://github.com/NM1210/honeycomb-maze',
    icon:     '📡',
  },
  {
    id: 'proj-003',
    codename: 'OPERATION SECURE',
    name:     'SpotOn',
    tech:     ['Java', 'Spring-Boot', 'PostgreSQL', 'Next.js', 'AWS', 'Razorpay'],
    status:   'ACTIVE',
    classification: 'PUBLIC',
    description: `A peer-to-peer parking marketplace: owners list a spot, drivers find one on a map, book a time window and pay through Razorpay (test mode).
Double bookings are impossible by construction: a PostgreSQL exclusion constraint rejects any overlapping booking, even under concurrent requests.
Built end to end: passwordless sign-in, QR and location check-in, overstay charges, web-push reminders, two-way ratings and an admin console for verifying spots.
Spring Boot 4 on Java 25 with a Next.js PWA, deployed on AWS (Elastic Beanstalk, RDS, S3) behind Cloudflare.
One command takes it live or down, so hosting costs nothing between demos.`,
    previewType: 'image',
    preview:  '/spoton.jpg',
    liveUrl:  'https://spoton.nikunjmiglani.dev/',
    repoUrl:  'https://github.com/NM1210/spot-on',
    icon:     '⚙️',
  },
  // Add more projects here
];

export const EXPERIENCE = [
  {
    id: 'exp-001',
    type:     'JOB',
    org:      'MAGIC EDTECH',       // ← YOUR CURRENT COMPANY
    role:     'Sr. Software Engineer',
    period:   '2022 — PRESENT',
    year:     '2022',
    isCurrent: true,
    location: 'Noida',
    description: 'Full-stack development of customer-facing products and internal tools.',
    projects: [
      {
        name:   'EzSuite',
        tech:   ['React', 'Java', 'Spring-Boot', 'AWS'],
        desc:   'EzSuite is a unified assessment authoring and proctoring platform with role-based access, QTI and LTI-based LMS integration, adaptive test delivery, AI-powered course creation, and intelligent analysis to predict users’ strong and weak areas, with rich media and coding/simulation support.',
      },
      {
        name:   'Lockdown Experts',
        tech:   ['React', 'Java', 'Spring-Boot', 'AWS', 'MQTT'],
        desc:   'Lockdown Experts is a distributed safety and incident-response platform featuring an on-premise building control app and a centralized monitoring dashboard, enabling real-time MQTT-driven coordination with IoT devices, camera-feed processing, authority alerts, and AI-powered threat detection.',
      },
      {
        name:   'CFA Institute — Skills Simulations',
        tech:   ['Java', 'Spring-Boot', 'Microservices', 'LTI', 'GenAI'],
        desc:   'Interactive skills assessments for CFA Institute, launched from LMSs like Canvas over LTI. I own the Java backend: the central Platform service, which configures each simulation (versions, model answers, rubrics), and the engine services that track every learner interaction. Alongside run an AI grading service that scores attempts against that configuration and an AI chatbot service for in-simulation conversations. The simulations include Python notebooks embedded via Vocareum, financial modeling in embedded Excel workbooks, a PwC case where the learner advises an AI client persona on their investment plan, and two GenAI experiences (Gen-AI and RAIR) where learners prompt an LLM grounded in company documents.',
      },
    ],
  },
  {
    id: 'exp-002',
    type:     'INTERNSHIP',
    org:      'NEWGEN',          // ← YOUR INTERNSHIP
    role:     'Software Engineer Trainee',
    period:   'Feb 2022 — July 2022',
    year:     '2022',
    isCurrent: false,
    location: 'Remote/Noida',
    description: 'Full-stack development for SaaS product.',
    projects: [
      {
        name:   'Identity Management Application',
        tech:   ['Angular', 'Java', 'Springboot', 'Spring-Security', 'JWT', 'Redis'],
        desc:   'An identity management application with streamlined user onboarding, role-based access control, Java Spring Security with JWT authentication, Redis-backed caching, an Angular frontend, and a PostgreSQL database.',
      },
    ],
  },
  {
    id: 'exp-003',
    type:     'EDUCATION',
    org:      'B.TECH — GGSIPU',  // ← YOUR COLLEGE
    role:     'Information Technology Engineering',
    period:   '2018 — 2022',
    year:     '2018',
    isCurrent: false,
    location: 'Delhi',
    description: 'B.Tech in Information Technology. CGPA: 9.1/10.',
    projects: [
      {
        name:   'Park-King - Major Project',
        tech:   ['React', 'Java', 'Spring-Boot'],
        desc:   'A smart parking management platform that streamlines slot discovery, reservations, and access control through a scalable backend and an intuitive user experience. Since rebuilt from scratch as SpotOn (see Mission Dossiers).',
      },
      {
        name:   'SortNSeek - Minor Project',
        tech:   ['React', 'HTML', 'CSS', 'JavaScript'],
        desc:   'An interactive learning tool that brings sorting and pathfinding algorithms to life through real-time animations, making complex data structures and algorithmic concepts easier to understand. Since rebuilt as two separate apps, Sorting Battleground and Honeycomb Maze (see Mission Dossiers).',
      },
    ],
  },
  {
    id: 'exp-004',
    type:     'EDUCATION',
    org:      'XII — RAMJAS SCHOOL',    // ← YOUR SCHOOL
    role:     'Science (PCM + CS)',
    period:   '2017 — 2018',
    year:     '2017',
    isCurrent: false,
    location: 'India',
    description: 'Class XII — 90%. First exposure to programming in C++.',
    projects: [{
        name:   'Clap Switch',
        tech:   ['555 Timer IC', 'Diodes', 'PCB', 'Circuit', 'Sensors'],
        desc:   'A switch that turns of and LED by listening to the sound of a clap.',
      },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id:           'cert-001',
    name:         'System Design',
    issuer:       'Interview Ready',
    date:         'SEP 2025',
    credentialId: null,
    pdf:          '/certs/system_design.pdf',   // place PDF in public/certs/
    icon:         '☁️',
    description:  'A practical course covering scalable architecture, distributed systems, and real-world design patterns for building reliable high-performance applications.',
    verifyUrl:    null,
  },
  {
    id:           'cert-002',
    name:         'Delta (Full Stack Web Development)',
    issuer:       'Apna College',
    date:         'FEB 2026',
    credentialId: null,
    pdf:          '/certs/bootcamp.pdf',  // place PDF in public/certs/
    icon:         '⚛️',
    description:  'Comprehensive full-stack web development curriculum covering HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB with hands-on project work.',
    verifyUrl:    null,
  },
];

export const EXTERNAL_LINKS = [
  {
    id:       'ext-github',
    name:     'GITHUB',
    subtitle: 'CODE REPOSITORY',
    icon:     '🐙',
    type:     'github',
    url:      `https://github.com/${PROFILE.github}`,
  },
  {
    id:       'ext-linkedin',
    name:     'LINKEDIN',
    subtitle: 'PROFESSIONAL NETWORK',
    icon:     '🔗',
    type:     'linkedin',
    url:      `https://linkedin.com/in/${PROFILE.linkedin}`,
  },
  {
    id:       'ext-leetcode',
    name:     'LEETCODE',
    subtitle: 'ALGORITHM TRAINING',
    icon:     '💡',
    type:     'leetcode',
    url:      `https://leetcode.com/${PROFILE.leetcode}`,
  },
];
