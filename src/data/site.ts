import projectOne from "../assets/images/project_1.png";
import projectTwo from "../assets/images/project_2.png";
import projectThree from "../assets/images/project_3.png";
import projectFour from "../assets/images/project_4.png";
import chezFlo from "../assets/images/chez_flo.png";

export const profile = {
  name: "Florent Giovannone",
  shortName: "Flo",
  location: "London, UK",
  email: "giovannoneflorent@gmail.com",
  github: "https://github.com/florentgiovannone",
  linkedin: "https://www.linkedin.com/in/florent-giovannone/",
  role: "Software Engineer · Head of IT Deployment",
  company: "A Bet A Technology",
};

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const highlights = [
  { value: "2025 — now", label: "Head of IT Deployment" },
  { value: "EN / FR / ES", label: "Customer conversations" },
  { value: "Python · SQL", label: "Full-stack delivery" },
  { value: "London", label: "Hybrid, client-facing" },
];

export const capabilities = [
  {
    kicker: "01",
    title: "Deploy with customers",
    body: "I lead end-to-end rollouts across platforms, working with internal teams and external clients until the software is live, stable, and usable in the real operation.",
  },
  {
    kicker: "02",
    title: "Translate the problem",
    body: "Product ownership taught me to turn messy requirements into a clear scope. Years in hospitality taught me to do that in the room, with the stakeholder, not after the fact.",
  },
  {
    kicker: "03",
    title: "Build the system",
    body: "I ship full-stack products in Python, React, TypeScript, and Nuxt, with SQL and NoSQL stores behind them. The work is practical: APIs, data models, interfaces, and the path to production.",
  },
];

export const skillGroups = [
  {
    title: "Engineering",
    items: ["Python", "TypeScript", "JavaScript", "React", "Nuxt", "Flask", "Node / Express"],
  },
  {
    title: "Data & platforms",
    items: ["PostgreSQL", "SQLAlchemy", "Couchbase", "MongoDB", "REST APIs", "Git / GitHub"],
  },
  {
    title: "AI tools",
    items: ["Cursor", "GitHub Copilot", "ChatGPT", "Claude", "Prompt design", "LLM APIs"],
  },
  {
    title: "Delivery",
    items: ["Deployments", "Product ownership", "Client stakeholders", "Requirements", "QA collaboration", "Pytest / Jest"],
  },
];

export const featuredProjects = [
  {
    title: "Chez Flo",
    meta: "Solo · 1 month · Client-style product",
    summary:
      "A restaurant site with a content workflow non-technical staff can actually run. React and TypeScript on the front, Flask, SQLAlchemy, and PostgreSQL on the back, so menus, specials, and images can change without an engineer in the loop.",
    stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Tailwind"],
    image: chezFlo,
    links: [
      { label: "Frontend", href: "https://github.com/florentgiovannone/CHEZ_FLO_FE" },
      { label: "Backend", href: "https://github.com/florentgiovannone/CHEZ_FLO_BE" },
    ],
  },
  {
    title: "Codestream",
    meta: "Solo · 9 days · Full-stack product",
    summary:
      "A social product for engineers, built to prove I could own the whole stack: React interface, Flask API, SQLAlchemy models, and a PostgreSQL database. Auth, profiles, and a feed — the unglamorous pieces a real product needs.",
    stack: ["React", "Python", "Flask", "SQLAlchemy", "PostgreSQL"],
    image: projectFour,
    links: [
      { label: "Live", href: "https://codestreamsocialmedia.netlify.app/" },
      { label: "Code", href: "https://github.com/florentgiovannone/SEB-Project-4-front-end" },
    ],
  },
  {
    title: "Rouge",
    meta: "Pair · 5 days · API and accounts",
    summary:
      "A wine-cellar builder with accounts, permissions, and a custom API. I owned the cellar logic, user discovery, and the product design — the same shape of work as a customer-facing tool: data, access, and a usable interface.",
    stack: ["React", "Express", "MongoDB", "Mongoose"],
    image: projectThree,
    links: [
      { label: "Live", href: "https://rouge-wines.netlify.app/" },
      { label: "Code", href: "https://github.com/florentgiovannone/SEB-Project-3-front-end" },
    ],
  },
];

export const earlierProjects = [
  {
    title: "Game of Thrones explorer",
    meta: "Pair · React · Public API",
    image: projectTwo,
    href: "https://majestic-pegasus-01f742.netlify.app/",
  },
  {
    title: "Star Wars Invaders",
    meta: "Solo · Vanilla JavaScript",
    image: projectOne,
    href: "https://starwarsinvaqder.netlify.app/",
  },
];

export const experience = [
  {
    period: "Jan 2025 — Present",
    place: "Hybrid · London",
    title: "Software Engineer, Product Owner, Head of IT Deployment",
    org: "A Bet A Technology",
    summary:
      "I sit across engineering, product, and rollout. The job is to get software into customers’ hands: define what matters, build it, and stay with the deployment until it works.",
    points: [
      "Lead end-to-end deployment of software across platforms for internal teams and external clients.",
      "Own product decisions: requirements, prioritisation, and alignment with commercial goals.",
      "Work with development, QA, integration, and client stakeholders to ship on time and to spec.",
      "Build in Python, React, TypeScript, and Nuxt, with Couchbase on the data side.",
    ],
    stack: ["Python", "React", "TypeScript", "Nuxt", "Couchbase"],
  },
  {
    period: "Jan 2024 — Apr 2024",
    place: "Remote",
    title: "Software Engineering Immersive",
    org: "General Assembly",
    summary:
      "A 12-week full-stack programme: daily stand-ups, pair programming, and shipped projects across SQL and NoSQL stacks.",
    points: [
      "Frontend: React, TypeScript, JavaScript.",
      "Backend: Python, Flask, PostgreSQL, Node, Express, MongoDB.",
      "Version control, testing, and deployment as a default, not an afterthought.",
    ],
    stack: ["React", "Python", "PostgreSQL", "Express"],
  },
  {
    period: "Aug 2022 — Jan 2024",
    place: "On-site · London",
    title: "Restaurant Fine Dining Manager",
    org: "ISS",
    summary:
      "Ran a fine-dining operation with a 20-person team, a live P&L, and constant coordination across departments.",
    points: [
      "Owned opex and capex, and worked the P&L with the GM.",
      "Partnered with marketing and PR on growth, then delivered the experience on the floor.",
      "Coordinated engineering, kitchen, and procurement so service stayed reliable.",
    ],
    stack: ["Stakeholder management", "P&L", "Team leadership"],
  },
  {
    period: "Jun 2021 — Aug 2022",
    place: "On-site · London",
    title: "Pre-opening General Manager",
    org: "Antillean",
    summary:
      "Opened a restaurant from a blank site: compliance, hiring, training, and the operating system the team would run on.",
    points: [
      "Trained 18 people and set health, safety, and HR foundations before opening.",
      "Built the commercial plan with the F&B lead so the department could trade sustainably.",
    ],
    stack: ["Operations", "Training", "Compliance"],
  },
  {
    period: "Jan 2019 — Jun 2021",
    place: "On-site · London",
    title: "Restaurant General Manager",
    org: "Fortnum & Mason at the Royal Exchange",
    summary:
      "Led a 40-person team in a high-visibility London site, with events, reporting, and a P&L that had to hold.",
    points: [
      "Managed service, people, and commercial performance for a flagship location.",
      "Wrote event reports from sales data so the next decision was based on evidence.",
    ],
    stack: ["Leadership", "Reporting", "Client experience"],
  },
];
