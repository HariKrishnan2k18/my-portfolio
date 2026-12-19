// ---------------------------------------------------------------------------
// Portfolio content for Harikrishnan T. Edit this file to update any section.
// ---------------------------------------------------------------------------

export const accentColors = [
  { name: "brown", hex: "#d1701f" },
  { name: "blue", hex: "#4169e1" },
  { name: "green", hex: "#66B95C" },
  { name: "pink", hex: "#ff5e94" },
  { name: "orange", hex: "#fa5b0f" },
  { name: "black", hex: "#333333" },
  { name: "purple", hex: "#9200ee" },
  { name: "sky", hex: "#00D4BD" },
  { name: "cadetBlue", hex: "#5e9e9f" },
  { name: "crimson", hex: "#e65f78" },
  { name: "olive", hex: "#666d41" },
  { name: "red", hex: "#fe0000" },
] as const;

export const site = {
  name: "Harikrishnan T",
  initials: "HT",
  role: "Web Developer",
  email: "harikrishnan.t.dev@gmail.com",
  phone: "+91 9384987128",
  heroIntro:
    "Hi, I'm Harikrishnan T. A Web Developer with 5 years of experience building fast, scalable, user-friendly web applications using React.js, Next.js, and TypeScript.",
  // Profile portraits (stored in /public/assets/img)
  avatar: "/assets/img/hero-profile.jpg",
  aboutAvatar: "/assets/img/about-profile.jpg?v=6",
  resumeUrl: "/assets/pdf/Harikrishnan_T_React_JS_Developer.pdf",
  yearsOfExperience: 5,
  accent: "#d1701f",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "service", label: "Skills" },
  { id: "portfolio", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type SkillIcon = "js" | "ts" | "react" | "next" | "node" | "tailwind";

export const heroSkills: SkillIcon[] = ["react", "next", "ts", "js", "tailwind", "node"];

export const about = {
  title: "Web Developer (React.js • Next.js • TypeScript)",
  paragraphs: [
    "Web Developer with around 5 years of experience building fast, scalable, user-friendly web applications using React.js, Next.js, and TypeScript for enterprise clients including Verizon, Elevance Health, and DBS Bank.",
    "Strong in Micro Frontend (MFE) architecture, reusable component libraries, REST API integration, state management (Redux Toolkit, RTK Query), automated testing (Vitest, Jest, Playwright), CI/CD pipelines, and AI-assisted development with GitHub Copilot and Figma MCP.",
  ],
  bullets: [
    "3x Performance Award winner across Wipro (DBS Bank) and Infinite Computer Solutions.",
    "Reduced code duplication by 30% across 5+ Micro Frontend teams using React & Storybook VDS.",
    "Improved page load speed by 20–30% and raised automated test coverage from 60% to 80%+.",
  ],
};

export type ExperienceItem = {
  company: string;
  designation: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experiences: ExperienceItem[] = [
  {
    company: "Infinite Computer Solutions",
    designation: "Software Engineer",
    period: "Jan 2025 – Present",
    location: "Enterprise Projects: Elevance Health & Verizon",
    highlights: [
      "Built healthcare analytics dashboards (Prediction Summary, Provider Health, Market Suppression) with React.js, RTK Query, Okta SSO, Highcharts, MUI Data Grid, and an AI chatbot / TextQL interface.",
      "Engineered reusable UI components in a Micro Frontend (MFE) setup for Verizon Maslow, cutting code duplication by 30% across 5+ teams and standardising UI with Storybook VDS.",
      "Used GitHub Copilot & Figma MCP Server to cut design-to-code time by 30%, reduced page load time by 20%, and raised Vitest/Jest coverage to 80–85%+.",
    ],
  },
  {
    company: "Wipro Private Ltd",
    designation: "Project Engineer",
    period: "Apr 2022 – Jan 2025",
    location: "Chennai • DBS Bank Project",
    highlights: [
      "Built responsive banking web pages using React.js, TypeScript, and Styled Components across 6+ screen sizes and 4 browsers, connecting 15+ REST APIs via Axios & Fetch.",
      "Managed application data flow with Redux, Redux-Saga, and Context API, reducing data-related bugs by 35% and resolving 25+ UI defects.",
      "Used Adobe Analytics to fix 3 UX issues (+20% engagement), reduced page load time by 30%, raised Jest/RTL test coverage to 80%+, and delivered 8+ Agile sprint releases on time.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Engineering – Electrical & Electronics (EEE)",
  institution: "Muthayammal College of Engineering, Rasipuram",
  period: "2018 – 2022",
  languages: "Tamil, English",
};

export const certifications = [
  { title: "AI with GitHub Copilot for JavaScript and React Developers", issuer: "Udemy", year: "2025" },
  { title: "Next.js 15 & React – The Complete Guide", issuer: "Udemy", year: "2024" },
  { title: "Node.js – L1 Developer", issuer: "Wipro Internal Course", year: "2024" },
  { title: "React – The Complete Guide", issuer: "Udemy", year: "2022" },
  { title: "JavaScript for Beginners", issuer: "Wipro Internal Course", year: "2022" },
] as const;

export const services = {
  title: "Core Technical Expertise & Engineering Capabilities",
  paragraphs: [
    "Over 5 years of hands-on experience shipping enterprise React.js, Next.js, and TypeScript applications with a strong focus on Micro Frontends, performance optimisation, and clean architecture.",
    "Experienced across the full delivery lifecycle—from Figma MCP design-to-code and Storybook design systems to Vitest/Playwright testing and Jenkins/SonarQube CI/CD pipelines.",
  ],
  skills: [
    { label: "React.js & Next.js (App Router, SSR, SSG)", value: 95 },
    { label: "TypeScript & JavaScript (ES6+)", value: 92 },
    { label: "Redux Toolkit, RTK Query & Redux-Saga", value: 90 },
    { label: "Micro Frontends (MFE) & Storybook", value: 88 },
    { label: "Tailwind CSS, MUI, shadcn/ui & Styled Components", value: 92 },
    { label: "Testing (Vitest, Jest, RTL, Playwright, Cypress)", value: 88 },
    { label: "Node.js, Express.js & MongoDB", value: 80 },
  ],
  cards: [
    { icon: "check", title: "Micro Frontends" },
    { icon: "design", title: "Design Systems" },
    { icon: "code", title: "React & Next.js" },
    { icon: "award", title: "Automated Testing" },
    { icon: "tools", title: "Perf & CI/CD" },
  ] as const,
};

export type ProjectSlide = {
  caption: string;
  gradient: [string, string];
  image?: string;
};

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  gradient: [string, string];
  // Optional screenshots placed in /public (e.g. "/projects/elevance/1.png").
  images?: string[];
  slides: ProjectSlide[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Elevance Healthcare – PDM",
    subtitle: "Infinite Computer Solutions • May 2026 – Present",
    description:
      "Healthcare analytics & provider data management web app featuring Prediction Summary, Provider Health, Market Suppression, and data reconciliation dashboards, Okta SSO with RBAC, Highcharts & MUI Data Grid visualisations, an AI chatbot with natural language querying (TextQL), and 80%+ Vitest coverage.",
    tech: ["React.js", "RTK Query", "Okta SSO", "Highcharts", "MUI Data Grid", "TextQL AI", "Vitest"],
    gradient: ["#4facfe", "#00f2fe"],
    images: ["/projects/elevance-healthcare.jpg"],
    slides: [
      { caption: "Prediction Summary & Provider Health Dashboards", gradient: ["#4facfe", "#00f2fe"] },
      { caption: "Data Reconciliation & MUI Data Grid Analytics", gradient: ["#30cfd0", "#330867"] },
      { caption: "AI Chatbot & Natural Language Query (TextQL)", gradient: ["#667eea", "#764ba2"] },
    ],
  },
  {
    title: "Verizon – Maslow Project",
    subtitle: "Infinite Computer Solutions • May 2025 – Mar 2026",
    description:
      "Micro Frontend (MFE) architecture across 5+ teams (ACT 165, ACT 327). Built reusable React UI components (-30% duplication), 15+ custom hooks (-25% dev time), RTK Query REST integration (-25% API calls), Storybook VDS standardisation (-40% design mismatches), lazy loading (-20% load time), and SonarQube in Jenkins CI/CD.",
    tech: ["React.js", "Micro Frontends", "RTK Query", "Storybook VDS", "Jenkins", "SonarQube", "Figma MCP"],
    gradient: ["#f6d365", "#fda085"],
    images: ["/projects/verizon-maslow.jpg"],
    slides: [
      { caption: "Micro Frontend Shared Component Library", gradient: ["#f6d365", "#fda085"] },
      { caption: "Storybook VDS & 15+ Custom React Hooks", gradient: ["#f093fb", "#f5576c"] },
      { caption: "Token Auth, Lazy Loading & Jenkins SonarQube CI", gradient: ["#fa709a", "#fee140"] },
    ],
  },
  {
    title: "Verizon – Immortal",
    subtitle: "Infinite Computer Solutions • Jan 2025 – Apr 2025",
    description:
      "Java microservices telecom project covering postpaid workflows (mobile activation, refunds, plan upgrades, device exchanges) integrated with Tracfone Agent System and Vida Pay. Handled Postman API testing, React DevTools profiling (-50% bug fix time), and Jest unit tests maintaining 85%+ coverage.",
    tech: ["Java Microservices", "Postman", "React DevTools", "Jest", "API Orchestration"],
    gradient: ["#a18cd1", "#fbc2eb"],
    images: ["/projects/verizon-immortal.jpg"],
    slides: [
      { caption: "Postpaid Activation & Plan Upgrade Flows", gradient: ["#a18cd1", "#fbc2eb"] },
      { caption: "Tracfone & Vida Pay API Orchestration", gradient: ["#667eea", "#764ba2"] },
      { caption: "Profiling & 85%+ Jest Test Coverage", gradient: ["#c471f5", "#fa71cd"] },
    ],
  },
  {
    title: "DBS Bank Web Platform",
    subtitle: "Wipro Private Ltd, Chennai • Jul 2022 – Dec 2024",
    description:
      "Mobile-friendly banking web application built with React.js, TypeScript, and Styled Components across 6+ screen sizes and 4 browsers. Connected 15+ APIs (Axios/Fetch), managed state with Redux, Redux-Saga & Context API (-35% data bugs), resolved 25+ UI defects, cut load time by 30%, and boosted engagement 20% via Adobe Analytics.",
    tech: ["React.js", "TypeScript", "Styled Components", "Redux-Saga", "Axios", "Adobe Analytics", "Jest / RTL"],
    gradient: ["#43e97b", "#38f9d7"],
    images: ["/projects/dbs-bank.jpg"],
    slides: [
      { caption: "Responsive Multi-Browser Banking UI", gradient: ["#43e97b", "#38f9d7"] },
      { caption: "Redux-Saga State Flow & 15+ Live APIs", gradient: ["#0ba360", "#3cba92"] },
      { caption: "Adobe Analytics UX Wins & 80%+ Test Coverage", gradient: ["#84fab0", "#8fd3f4"] },
    ],
  },
  {
    title: "Web Development Courses",
    subtitle: "Personal Full-Stack Project • MERN Stack",
    description:
      "Full-stack Udemy-style e-learning platform with a React.js frontend (Netlify) and Node.js + Express.js + MongoDB REST API backend (Vercel). Features course listings, category & keyword search filters, course detail views, and JWT-based user authentication.",
    tech: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT", "Netlify", "Vercel"],
    gradient: ["#f7971e", "#ffd200"],
    images: ["/projects/web-dev-courses.jpg"],
    slides: [
      { caption: "Course Catalog & Category Search Filters", gradient: ["#f7971e", "#ffd200"] },
      { caption: "Express.js REST API & MongoDB Persistence", gradient: ["#f83600", "#f9d423"] },
      { caption: "JWT Authentication & Responsive Enrollment UI", gradient: ["#fc4a1a", "#f7b733"] },
    ],
    link: "https://webdevelopmentcourses.netlify.app/",
  },
];

export const achievements = [
  {
    text: "Recognised by the Client Manager for delivering high-quality work and consistent on-time releases on the DBS Bank project at Wipro.",
    author: "Star Performance Award",
    job: "DBS Bank (Wipro) • 2023",
  },
  {
    text: "Awarded by Wipro HR for sustained high performance, code quality, and dependable Agile sprint delivery on the DBS Bank engagement.",
    author: "Outstanding Performer, Q2 FY'24",
    job: "Wipro Private Ltd • 2024",
  },
  {
    text: "Recognised for finishing high-quality web deliverables ahead of schedule, driving reusable UI architecture, and helping the team succeed.",
    author: "Performance of the Month",
    job: "Infinite Computer Solutions • Sep 2025",
  },
];

export const contact = {
  title: "Feel free to contact me for web development roles, collaborations, or freelance opportunities",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hari-krishnan-t", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/HariKrishnan2k18", icon: "github" },
] as const;
