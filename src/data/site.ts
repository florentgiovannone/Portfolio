import chezFlo800 from "../assets/images/opt/chez-flo-800.webp";
import chezFlo1400 from "../assets/images/opt/chez-flo-1400.webp";
import chezFloJpg from "../assets/images/opt/chez-flo-800.jpg";
import codestream800 from "../assets/images/opt/codestream-800.webp";
import codestream1400 from "../assets/images/opt/codestream-1400.webp";
import codestreamJpg from "../assets/images/opt/codestream-800.jpg";
import rouge800 from "../assets/images/opt/rouge-800.webp";
import rouge1400 from "../assets/images/opt/rouge-1400.webp";
import rougeJpg from "../assets/images/opt/rouge-800.jpg";
import got800 from "../assets/images/opt/got-800.webp";
import got1400 from "../assets/images/opt/got-1400.webp";
import gotJpg from "../assets/images/opt/got-800.jpg";
import starWars800 from "../assets/images/opt/star-wars-800.webp";
import starWars1400 from "../assets/images/opt/star-wars-1400.webp";
import starWarsJpg from "../assets/images/opt/star-wars-800.jpg";

export type ProjectImage = {
  webp800: string;
  webp1400: string;
  fallback: string;
  width: number;
  height: number;
  alt: string;
};

export const profile = {
  name: "Florent Giovannone",
  title: "Software Engineer, Backend & Deployment",
  currentRole: "Head of Deployment",
  company: "A Bet A Technology",
  location: "London",
  workPattern: "Hybrid",
  languages: "English, French (native), Spanish",
  languageCodes: "EN/FR/ES",
  github: "https://github.com/florentgiovannone",
  linkedin: "https://www.linkedin.com/in/florent-giovannone/",
  liveUrl: "https://florentgiovannone.com/",
  cvPath: "/cv.pdf",
};

export const navItems = [
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const ssbtCaseStudy = {
  title: "Self-service terminal platform",
  meta: "Production · Android kiosk · Live venues",
  problem:
    "Venues needed a self-service terminal that could be built, released, and kept running in live operations.",
  built:
    "I work on SSO/OAuth authentication, a demo mode that simulates hardware, the rollout pipeline, and training and support for operators and internal teams.",
  outcome: "The application is deployed into live venues.",
  stack: ["Android", "Python", "AWS", "Cloudflare", "Docker", "GitHub Actions"],
};

export const ssbtBlocks = [
  {
    id: "auth",
    title: "Authentication",
    line: "SSO/OAuth for the people who sign in on the terminal.",
  },
  {
    id: "demo",
    title: "Demo mode",
    line: "A hardware-independent mode that simulates kiosk peripherals.",
  },
  {
    id: "rollout",
    title: "Rollout",
    line: "Internal builds and releases, then deployment into live venues.",
  },
  {
    id: "support",
    title: "Training & support",
    line: "Training and support for operators and internal teams.",
  },
];

export const approachSteps = [
  {
    id: "listen",
    label: "Listen",
    line: "Start with how venues and operators actually run the floor.",
  },
  {
    id: "build",
    label: "Build",
    line: "Ship the backend, APIs, and interface the release needs.",
  },
  {
    id: "deploy",
    label: "Deploy",
    line: "Take the build through to a live venue and stay with the rollout.",
  },
  {
    id: "support",
    label: "Support",
    line: "Train internal teams and keep the software working after it is live.",
  },
];

export const figures = [
  { value: "15", label: "years operations" },
  { value: "3", label: "languages" },
  { value: "40", label: "largest team led" },
  { value: "1", label: "production platform" },
];

export const beforeSoftware = [
  "Fifteen years in hospitality operations.",
  "Head Sommelier, with WSET Level 3.",
  "P&L ownership and team leadership.",
  "Stakeholder management under pressure, with venues, operators, and internal teams.",
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["Python", "Flask", "Django", "Node", "Express", "REST APIs", "OAuth/SSO"],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Nuxt"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MongoDB", "Couchbase"],
  },
  {
    title: "Delivery",
    items: ["Docker", "AWS", "Cloudflare", "GitHub Actions", "Pytest", "Jest"],
  },
];

export const showcaseProjects = [
  {
    title: "Chez Flo",
    meta: "Solo · Restaurant content platform",
    outcome: "Staff can update the public site without waiting on an engineer.",
    stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Tailwind"],
    image: {
      webp800: chezFlo800,
      webp1400: chezFlo1400,
      fallback: chezFloJpg,
      width: 800,
      height: 404,
      alt: "Chez Flo restaurant website screenshot",
    },
    links: [
      { label: "Frontend", href: "https://github.com/florentgiovannone/CHEZ_FLO_FE" },
      { label: "Backend", href: "https://github.com/florentgiovannone/CHEZ_FLO_BE" },
    ],
  },
];

export const bootcampProjects = [
  {
    title: "Codestream",
    meta: "General Assembly · Solo · Full-stack product",
    problem: "A social app needs accounts, profiles, and a feed in one product.",
    built: "I built a React frontend and a Flask API on PostgreSQL.",
    stack: ["React", "Python", "Flask", "SQLAlchemy", "PostgreSQL"],
    image: {
      webp800: codestream800,
      webp1400: codestream1400,
      fallback: codestreamJpg,
      width: 800,
      height: 458,
      alt: "Codestream application screenshot",
    },
    links: [
      { label: "Live", href: "https://codestreamsocialmedia.netlify.app/" },
      { label: "Frontend", href: "https://github.com/florentgiovannone/SEB-Project-4-front-end" },
      { label: "Backend", href: "https://github.com/florentgiovannone/SEB-Project-4-back-end" },
    ],
  },
  {
    title: "Rouge",
    meta: "General Assembly · Pair · API and accounts",
    problem: "A wine cellar needs accounts, permissions, and a custom API.",
    built: "I built the cellar logic, user discovery, and product design.",
    stack: ["React", "Express", "MongoDB", "Mongoose"],
    image: {
      webp800: rouge800,
      webp1400: rouge1400,
      fallback: rougeJpg,
      width: 800,
      height: 453,
      alt: "Rouge wine cellar application screenshot",
    },
    links: [
      { label: "Live", href: "https://rouge-wines.netlify.app/" },
      { label: "Frontend", href: "https://github.com/florentgiovannone/SEB-Project-3-front-end" },
      { label: "Backend", href: "https://github.com/florentgiovannone/SEB-Project-3-back-end" },
    ],
  },
];

export const earlierProjects = [
  {
    title: "Game of Thrones explorer",
    meta: "General Assembly · Pair · React · Public API",
    href: "https://majestic-pegasus-01f742.netlify.app/",
    image: {
      webp800: got800,
      webp1400: got1400,
      fallback: gotJpg,
      width: 800,
      height: 452,
      alt: "Game of Thrones explorer screenshot",
    },
  },
  {
    title: "Star Wars Invaders",
    meta: "General Assembly · Solo · Vanilla JavaScript",
    href: "https://starwarsinvaqder.netlify.app/",
    image: {
      webp800: starWars800,
      webp1400: starWars1400,
      fallback: starWarsJpg,
      width: 800,
      height: 456,
      alt: "Star Wars Invaders game screenshot",
    },
  },
];

export const experience = [
  {
    period: "Feb 2025 — Present",
    place: "Hybrid · London",
    title: "Head of Deployment",
    org: "A Bet A Technology",
    summary:
      "I deploy production software into live venues and keep the release path working for internal teams and operators.",
    points: [
      "Run rollouts into live venues and stay with the release until it is operating.",
      "Own internal builds and releases, including the path from build to deployment.",
      "Turn requirements into a release plan and keep the work aligned with operations.",
      "Train and support the people who use the software after it is live.",
      "Build the website frontend and a backend database used by the product.",
    ],
    stack: ["Python", "TypeScript", "PostgreSQL", "AWS", "Docker"],
  },
  {
    period: "Jan 2024 — Apr 2024",
    place: "Remote",
    title: "Software Engineering Immersive",
    org: "General Assembly",
    summary: "A 12-week full-stack programme covering React, Python, PostgreSQL, and deployment.",
    points: [],
    stack: ["React", "Python", "PostgreSQL"],
  },
];
