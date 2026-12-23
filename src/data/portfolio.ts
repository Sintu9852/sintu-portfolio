export interface CaseStudy {
  problem: string;
  whyBuilt: string;
  features: string[];
  frontendArch: string;
  backendArch: string;
  databaseDesign: string;
  engineeringDecisions: string[];
  challenges: string;
  status: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  statusBadge: "LIVE" | "IN DEVELOPMENT" | "COMPLETED" | "DEVELOPMENT PAUSED";
  annotation: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: "bahibond" | "dhanraksha" | "cnlab" | "nitlab" | "weather" | "brahmx";
  featured?: boolean;
  caseStudy: CaseStudy;
}

export interface JourneyItem {
  id: string;
  index: string;
  label: string;
  title: string;
  organization: string;
  location: string;
  details: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  items: { name: string; iconKey: string }[];
}

export interface CertificationItem {
  id: string;
  category: "INTERNSHIP CERTIFICATE" | "VIRTUAL SIMULATION" | "TRAINING CERTIFICATE";
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  name: "Sintu Kumar",
  shortName: "SINTU.",
  monogram: "S",
  roleEyebrow: "SOFTWARE DEVELOPER / INDIA",
  greeting: "Hello, I'm",
  heroName: "SINTU KUMAR.",
  headline: "I turn ideas into working software.",
  personalStatement:
    "A developer who enjoys turning everyday problems into practical software.",
  description:
    "B.Tech CSE undergraduate building web and Android applications across frontend, backend, databases, APIs, networking, and security.",
  location: "Kishanganj, Bihar, India",
  email: "sintukumar35119@gmail.com",
  phone: "+91-9852822898",
  linkedinUrl: "https://www.linkedin.com/in/sintukumar27/",
  linkedinLabel: "linkedin.com/in/sintukumar27",
  githubUrl: "https://github.com/Sintu9852",
  githubLabel: "github.com/Sintu9852",
  resumeUrl: "/Sintu_Kumar_Resume.pdf",
  resumeFilename: "Sintu_Kumar_Resume.pdf",

  stats: [
    { value: "B.TECH", label: "CSE '27" },
    { value: "6", label: "PROJECTS" },
    { value: "3", label: "INTERNSHIPS" },
  ],

  about: {
    eyebrow: "00 / about me",
    heading: "BUILDING PRACTICAL SOFTWARE.",
    paragraphs: [
      "I am Sintu Kumar, a B.Tech Computer Science and Engineering undergraduate at Government Engineering College, Kishanganj (2023–2027).",
      "I build web and Android applications using React, Next.js, React Native (Expo), Node.js, Express.js, Python (FastAPI), PostgreSQL, and MongoDB—with hands-on exposure to REST APIs, TCP/IP networking, and application security.",
      "Through internships at NIT Patna, Edulogy Institute, and XpertIntern (Cyberous), I focus on writing maintainable code that solves real-world problems cleanly.",
    ],
    facts: [
      { label: "DEGREE", value: "B.Tech CSE (2023–2027)" },
      { label: "INSTITUTE", value: "GEC Kishanganj, Bihar" },
      { label: "FOCUS", value: "Software, Web & Android Dev" },
    ],
  },

  skillCategories: [
    {
      id: "languages",
      index: "01",
      title: "LANGUAGES",
      items: [
        { name: "C / C++", iconKey: "code" },
        { name: "Java", iconKey: "braces" },
        { name: "JavaScript", iconKey: "braces" },
        { name: "TypeScript", iconKey: "filecode" },
        { name: "Python", iconKey: "terminal" },
        { name: "HTML / CSS", iconKey: "palette" },
      ],
    },
    {
      id: "frontend-mobile",
      index: "02",
      title: "FRONTEND & MOBILE",
      items: [
        { name: "React.js", iconKey: "atom" },
        { name: "Next.js", iconKey: "globe" },
        { name: "Tailwind CSS", iconKey: "palette" },
        { name: "React Native", iconKey: "smartphone" },
        { name: "Expo", iconKey: "layers" },
        { name: "Zod / RHF", iconKey: "shield" },
      ],
    },
    {
      id: "backend-db",
      index: "03",
      title: "BACKEND & DATABASES",
      items: [
        { name: "Node.js", iconKey: "server" },
        { name: "Express.js", iconKey: "workflow" },
        { name: "FastAPI", iconKey: "zap" },
        { name: "REST APIs", iconKey: "globe" },
        { name: "PostgreSQL", iconKey: "database" },
        { name: "Prisma ORM / MongoDB", iconKey: "database" },
      ],
    },
    {
      id: "security-tools",
      index: "04",
      title: "SECURITY, NETWORK & TOOLS",
      items: [
        { name: "JWT / bcrypt / Helmet", iconKey: "shield" },
        { name: "TCP/IP & Sockets", iconKey: "network" },
        { name: "Wireshark / PCAP", iconKey: "network" },
        { name: "Git, GitHub & Actions", iconKey: "code" },
        { name: "Docker", iconKey: "layers" },
        { name: "Linux", iconKey: "terminal" },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "bahibond",
      index: "01",
      title: "BahiBond",
      category: "SMART KHATA & DIGITAL LEDGER APP",
      year: "2026",
      statusBadge: "IN DEVELOPMENT",
      annotation: "Ledger + API architecture",
      summary:
        "A digital khata platform built for shopkeeper-customer credit management, billing, payments, and receipt generation.",
      highlights: [
        "Transaction-safe ledger & reversal handling",
        "Idempotent billing & payment APIs",
        "Customer management & receipt generation",
      ],
      tech: [
        "React Native",
        "Expo",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Docker",
      ],
      previewType: "bahibond",
      featured: true,
      caseStudy: {
        problem:
          "Local shopkeepers rely on paper notebooks (bahi-khata) to track customer credit (udhaar), leading to calculation errors, disputed balances, and missing receipts.",
        whyBuilt:
          "Built to digitize shopkeeper-customer credit, billing, and payment workflows with reliable accounting rules rather than mutable notes.",
        features: [
          "Customer receivable ledger supporting CREDIT, DEBIT, PAYMENT, and REVERSAL transaction entries.",
          "Customer management, identity resolution, and role-based business access (OWNER, ADMIN, MANAGER, STAFF).",
          "Idempotent billing workflows, payment tracking (CASH, UPI, BANK_TRANSFER), and digital receipt generation.",
        ],
        frontendArch:
          "React Native (Expo) Android/mobile application written in TypeScript with file-based routing and structured API contracts.",
        backendArch:
          "Modular Node.js + Express + TypeScript REST API organized by domain modules (auth, businesses, customers, ledger, transactions, billing, payments, receipts) with JWT auth, bcryptjs, Helmet, rate limiting, and Zod validation.",
        databaseDesign:
          "PostgreSQL managed via Prisma ORM with explicit enums for BusinessRole, TransactionType, TransactionStatus (CONFIRMED/REVERSED), and PaymentMethod.",
        engineeringDecisions: [
          "Implemented immutable REVERSAL counter-entries instead of hard-deleting ledger records to preserve auditability.",
          "Added idempotency checks (idempotentReplay) in billing operations to prevent duplicate charge creation on retries.",
        ],
        challenges:
          "Maintaining consistent customer balances across credit adjustments, partial payments, and reversals while keeping mobile interactions responsive.",
        status: "In Development (Mobile App & Backend API)",
      },
    },
    {
      id: "dhanraksha",
      index: "02",
      title: "DhanRaksha",
      category: "SECURE CITIZEN & SERVICE PORTAL",
      year: "2026",
      statusBadge: "LIVE",
      annotation: "Financial assistance workflows",
      summary:
        "A financial assistance web platform built to help users access financial guidance, service workflows, and case-status tracking.",
      highlights: [
        "Authentication & password recovery routes",
        "User & admin service dashboards",
        "Case-status tracking & Zod validation",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "React Hook Form",
        "Zod",
      ],
      githubUrl: "https://github.com/Sintu9852/Dhanraksha-Frontend",
      liveUrl: "https://www.dhanrakshaadvisors.com/",
      previewType: "dhanraksha",
      featured: true,
      caseStudy: {
        problem:
          "Individuals seeking financial assistance often encounter fragmented information and lack a clear interface to track service requests.",
        whyBuilt:
          "Built to organize financial guidance, service discovery, and case-status monitoring inside a single accessible web portal.",
        features: [
          "Implemented routes for login, registration, forgot-password recovery, services, user dashboard, admin view, and case-status tracking.",
          "Schema-validated forms built with React Hook Form and Zod.",
          "Responsive UI styled with Tailwind CSS and Framer Motion.",
        ],
        frontendArch:
          "Next.js App Router (TypeScript) with React, Tailwind CSS, Framer Motion, React Hook Form, and Zod validation.",
        backendArch:
          "Frontend application structured for REST API integration across authentication, services, and case-status endpoints.",
        databaseDesign:
          "Not implemented in the frontend repository (frontend-focused codebase).",
        engineeringDecisions: [
          "Centralized form validation with Zod schemas to catch invalid input before API submission.",
          "Separated public informational routes from user dashboard and admin routes.",
        ],
        challenges:
          "Designing multi-step financial service and case-status interfaces that remain clear across desktop and mobile viewports.",
        status: "Live (https://www.dhanrakshaadvisors.com/)",
      },
    },
    {
      id: "cnlab",
      index: "03",
      title: "Computer Network Lab",
      category: "SOCKET & PACKET ANALYSIS",
      year: "2026",
      statusBadge: "COMPLETED",
      annotation: "TCP/IP + PCAP inspection",
      summary:
        "Client-server TCP/IP socket programming in C paired with Wireshark packet capture analysis.",
      highlights: [
        "C client-server socket communication",
        "Wireshark PCAP traffic inspection",
        "Protocol header & state analysis",
      ],
      tech: ["C", "TCP/IP Sockets", "Wireshark", "PCAP"],
      githubUrl: "https://github.com/Sintu9852/computer_network_lab",
      previewType: "cnlab",
      featured: true,
      caseStudy: {
        problem:
          "Understanding low-level network communication requires observing how socket APIs map to actual packets on the wire.",
        whyBuilt:
          "Built as practical Computer Networks coursework to implement socket communication and inspect real packet traces.",
        features: [
          "Implemented client.c and server.c for TCP/IP socket communication.",
          "Captured and analyzed network traffic in cn_lab_2.pcap.",
        ],
        frontendArch: "CLI-based C client and server programs (no GUI).",
        backendArch: "POSIX/C socket programming for client-server data exchange.",
        databaseDesign: "Not applicable (stateless socket communication labs).",
        engineeringDecisions: [
          "Paired C socket code directly with PCAP captures to verify handshake and payload behavior.",
        ],
        challenges: "Debugging connection states and buffer handling in C.",
        status: "Completed",
      },
    },
    {
      id: "nitlab",
      index: "04",
      title: "NIT Patna ICO Lab Website",
      category: "ACADEMIC RESEARCH PORTAL",
      year: "2025",
      statusBadge: "COMPLETED",
      annotation: "NIT Patna internship deliverable",
      summary:
        "Responsive official frontend website built for the Intelligent Charging Optimization (ICO) Lab at NIT Patna.",
      highlights: [
        "Structured academic navigation",
        "Dynamic announcements module",
        "Cross-device responsive layout",
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Sintu9852/NIT_LAB_WEB",
      previewType: "nitlab",
      featured: false,
      caseStudy: {
        problem:
          "The ICO Lab at NIT Patna needed an organized, responsive web presence for lab information, publications, and announcements.",
        whyBuilt:
          "Developed during my Summer Web Development Internship at NIT Patna (Jun–Jul 2025).",
        features: [
          "Organized navigation for Home, About, Publications, Gallery, and Contact.",
          "Dynamic announcements section for academic updates.",
        ],
        frontendArch: "Semantic HTML5, modular CSS3, and vanilla JavaScript.",
        backendArch: "Static frontend web application.",
        databaseDesign: "Not applicable.",
        engineeringDecisions: [
          "Kept dependencies zero-overhead for fast loading and easy institutional hosting.",
        ],
        challenges: "Ensuring clean layout consistency across desktop and mobile screens.",
        status: "Completed (NIT Patna Internship)",
      },
    },
    {
      id: "weather",
      index: "05",
      title: "Weather Web App",
      category: "REAL-TIME API DASHBOARD",
      year: "2025",
      statusBadge: "COMPLETED",
      annotation: "REST API + React hooks",
      summary:
        "Real-time weather application fetching temperature, humidity, wind speed, and 5-day forecasts via OpenWeatherAPI.",
      highlights: [
        "OpenWeatherAPI integration via Axios",
        "5-day forecast & live metrics",
        "Dynamic weather-based UI themes",
      ],
      tech: ["React.js", "Vite", "JavaScript", "Axios", "OpenWeatherAPI"],
      githubUrl: "https://github.com/Sintu9852/weather-web-app",
      previewType: "weather",
      featured: false,
      caseStudy: {
        problem:
          "Presenting multi-day forecast data cleanly without cluttered interfaces.",
        whyBuilt:
          "Built to practice React state/effect hooks and asynchronous REST API consumption.",
        features: [
          "Live temperature, humidity, wind speed, and 5-day forecast display.",
          "Dynamic background themes adapting to weather conditions.",
        ],
        frontendArch: "React.js + Vite using useState, useEffect, and Axios.",
        backendArch: "Consumes OpenWeatherAPI REST endpoints directly.",
        databaseDesign: "Not applicable.",
        engineeringDecisions: [
          "Separated API fetching logic and handled loading/error states cleanly.",
        ],
        challenges: "Mapping API condition codes to responsive visual states.",
        status: "Completed",
      },
    },
    {
      id: "brahmx",
      index: "06",
      title: "BRAHM X",
      category: "AI-POWERED COLLEGE ASSISTANT",
      year: "2026",
      statusBadge: "DEVELOPMENT PAUSED",
      annotation: "Local-first R&D prototype",
      summary:
        "An AI-powered college assistant exploring intelligent assistance, intent routing, and local-first capabilities.",
      highlights: [
        "Central AI orchestrator & intent router",
        "Next.js + TypeScript web interface",
        "Python & FastAPI backend core",
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
      previewType: "brahmx",
      featured: false,
      caseStudy: {
        problem:
          "Students and developers on standard 16 GB RAM laptops need a modular, privacy-conscious assistant workflow without heavy cloud dependency.",
        whyBuilt:
          "Explored combining a Next.js web interface with a Python FastAPI orchestrator and intent router for local-first AI assistance.",
        features: [
          "Central orchestrator and intent-routing prototype implemented in Python (FastAPI + Pydantic).",
          "Next.js, TypeScript, and Tailwind CSS web interface inside frontend/web.",
          "Designed for local Ollama model routing with optional cloud fallback.",
        ],
        frontendArch: "Next.js + TypeScript + Tailwind CSS web UI inside frontend/web.",
        backendArch:
          "Python FastAPI service with Pydantic request/response schemas and core agent registry.",
        databaseDesign:
          "Vector persistence (PostgreSQL + pgvector) was planned for later phases and is not yet implemented.",
        engineeringDecisions: [
          "Separated backend into modular api, agents, core, and schemas packages to isolate routing logic from the UI.",
        ],
        challenges: "Balancing local LLM latency and memory usage on 16 GB RAM hardware.",
        status: "Development Paused (Core Architecture & Phase 2 Prototype)",
      },
    },
  ] satisfies ProjectItem[],

  journey: [
    {
      id: "gec-kishanganj",
      index: "01",
      label: "EDUCATION · SEP 2023 – SEP 2027",
      title: "B.Tech, Computer Science & Engineering",
      organization: "Government Engineering College, Kishanganj",
      location: "Kishanganj, Bihar (Expected Graduation: 2027)",
      details: [
        "Pursuing Bachelor of Technology in Computer Science and Engineering (Reg. No. 23105142038).",
        "Relevant coursework: Data Structures & Algorithms, Computer Networks, DBMS, Operating Systems, and Object-Oriented Programming.",
      ],
      tags: ["DSA", "Computer Networks", "DBMS", "Operating Systems", "OOP"],
    },
    {
      id: "edulogy-fullstack",
      index: "02",
      label: "INTERNSHIP · 22 OCT – 18 NOV 2026 (4 WEEKS OFFLINE)",
      title: "Summer Internship-III — Full Stack Software Development",
      organization: "Edulogy Institute (Edulogy Private Limited)",
      location: "Lakhisarai, Bihar · Cert No: 2K26-INTR-86505 · Grade A++",
      details: [
        "Completed 4-week offline Summer Internship-III Program in Full Stack Software Development from 22-10-2026 to 18-11-2026.",
        "Awarded Grade A++ on completion (Date of Completion: 18-11-2026).",
      ],
      tags: ["Offline Training", "Full Stack Development", "Grade A++"],
    },
    {
      id: "xpertintern-cyber",
      index: "03",
      label: "INTERNSHIP · 19 OCT – 14 NOV 2026 (4 WEEKS OFFLINE)",
      title: "Cyber Security Intern",
      organization: "XpertIntern (Xpert Ventures) & Cyberous Pvt. Ltd.",
      location: "Cert No: XP/2026/INT/11941 · 88% Marks (90% Attendance)",
      details: [
        "Completed 4-week offline internship in Cyber Security from 19 October 2026 to 14 November 2026.",
        "Completed practical assignments and project work, achieving 90% attendance and 88% marks in overall assessment.",
      ],
      tags: ["Offline Internship", "Cyber Security", "88% Assessment"],
    },
    {
      id: "nit-patna",
      index: "04",
      label: "INTERNSHIP · JUN – JUL 2025",
      title: "Web Development Intern",
      organization: "National Institute of Technology, Patna (NIT Patna)",
      location: "Patna, Bihar · Cert ID: T&P/V.T./0008/2025",
      details: [
        "Developed a responsive frontend web platform for the Intelligent Charging Optimization (ICO) Lab at NIT Patna using HTML, CSS, and JavaScript.",
        "Engineered structured navigation (Home, About, Publications, Gallery, Contact) and a dynamic announcements module under CSE faculty mentorship.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "ICO Lab Website"],
    },
    {
      id: "deloitte-sim",
      index: "05",
      label: "VIRTUAL JOB SIMULATION · APR 2026",
      title: "Cyber Job Simulation (Virtual Experience Program)",
      organization: "Deloitte Australia (Forage)",
      location: "Remote · Credential ID: NcKzegwmZ77gNzbda",
      details: [
        "Virtual Job Simulation (not formal employment): analyzed simulated web activity logs to detect anomalous behavior and suspicious user activity.",
        "Recommended access-control mitigations to support simulated incident triage.",
      ],
      tags: ["Virtual Simulation", "Log Analysis", "Incident Triage"],
    },
  ] satisfies JourneyItem[],

  certifications: [
    {
      id: "cert-edulogy",
      category: "INTERNSHIP CERTIFICATE",
      title: "Summer Internship-III: Full Stack Software Development",
      issuer: "Edulogy Institute (Offline)",
      date: "18 Nov 2026",
      credentialId: "2K26-INTR-86505 · Grade A++",
      description: "4-week offline program (22-10-2026 to 18-11-2026).",
    },
    {
      id: "cert-xpertintern",
      category: "INTERNSHIP CERTIFICATE",
      title: "4-Week Offline Internship in Cyber Security",
      issuer: "XpertIntern & Cyberous Pvt. Ltd.",
      date: "16 Nov 2026",
      credentialId: "XP/2026/INT/11941 · 88% Marks",
      verifyUrl: "https://www.xpertintern.com/verify",
      description: "19 Oct 2026 to 14 Nov 2026 with 90% attendance.",
    },
    {
      id: "cert-nitp",
      category: "INTERNSHIP CERTIFICATE",
      title: "Web Development Training & Internship",
      issuer: "Training & Placement Cell, NIT Patna",
      date: "Jul 2025",
      credentialId: "T&P/V.T./0008/2025",
      description: "Built the official ICO Lab frontend website at NIT Patna.",
    },
    {
      id: "cert-cisco",
      category: "TRAINING CERTIFICATE",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      date: "2025",
      description:
        "Network security fundamentals, threat detection, and digital safety via GEC Kishanganj.",
    },
    {
      id: "cert-deloitte",
      category: "VIRTUAL SIMULATION",
      title: "Cyber & Data Analytics Job Simulations",
      issuer: "Deloitte Australia (Forage)",
      date: "Apr 2026",
      credentialId: "NcKzegwmZ77gNzbda / sTEFz6DycYqpdh7wP",
      verifyUrl:
        "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_69d0b7d09ac693e04047323b_1775318185568_completion_certificate.pdf",
      description:
        "Virtual simulations covering web activity log investigation and data analytics.",
    },
    {
      id: "cert-ey",
      category: "TRAINING CERTIFICATE",
      title: "AI Skills Passport & Intersection of AI",
      issuer: "EY & Microsoft",
      date: "Oct 2026",
      verifyUrl:
        "https://gsp.ey.com/shared-certificate/fec41be009a14ae091a7fcc38a72d155",
      description:
        "Applied AI fundamentals and environmental sustainability concepts.",
    },
    {
      id: "cert-iitb",
      category: "TRAINING CERTIFICATE",
      title: "Linux, C, C Language & HTML (4 Certificates)",
      issuer: "Spoken Tutorial, IIT Bombay",
      date: "Dec 2023 – Apr 2025",
      description:
        "Completed 4 technical assessments in Linux, C programming, and HTML.",
    },
  ] satisfies CertificationItem[],

  achievements: [
    "Completed 3 offline/institutional internships (NIT Patna, Edulogy Institute Grade A++, and XpertIntern/Cyberous 88% marks).",
    "Completed Forage virtual simulations from Deloitte Australia (Cyber & Data Analytics), Vista Equity Partners (AI in Action), and Lloyds Banking Group (UX Design).",
    "Participated in AINCAT 2026 – India's Biggest Career Aptitude Test conducted by Naukri Campus.",
    "Earned 4 Spoken Tutorial certifications from IIT Bombay alongside Cisco Networking Academy and EY & Microsoft credentials.",
  ],
};
