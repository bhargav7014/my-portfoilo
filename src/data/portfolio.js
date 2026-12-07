import { CONTACT_INFO } from "./services"

const GITHUB = CONTACT_INFO.github

export const ABOUT_HIGHLIGHTS = [
  {
    label: "Web & Full-Stack",
    title: "React, Next.js & Node.js",
    text: "Scalable web applications, responsive interfaces, REST APIs, and server-side rendering.",
  },
  {
    label: "Cross-Platform Mobile",
    title: "React Native & Expo",
    text: "Production Android & iOS experiences with smooth navigation and offline-first state.",
  },
  {
    label: "Connected IoT & BLE",
    title: "Bluetooth Low Energy",
    text: "Device discovery, pairing, telemetry streams, and local persistence with Realm & Zustand.",
  },
  {
    label: "Data & Performance",
    title: "Databases, Caching & AI",
    text: "PostgreSQL, MongoDB, Redis caching, CI/CD pipelines, and LLM API integrations.",
  },
]

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend",
    accent: "blue",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Material UI", "HTML", "CSS"],
  },
  {
    id: "mobile",
    title: "Mobile",
    accent: "cyan",
    items: ["React Native", "Expo", "Bluetooth Low Energy (BLE)"],
  },
  {
    id: "backend",
    title: "Backend",
    accent: "blue",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "cyan",
    items: ["MongoDB", "PostgreSQL", "Supabase", "Redis", "Realm"],
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    accent: "blue",
    items: ["Git", "GitHub", "Docker", "GitHub Actions", "CI/CD"],
  },
  {
    id: "ai",
    title: "AI Integration",
    accent: "cyan",
    items: ["Google AI", "Groq", "Perplexity APIs"],
  },
]

export const EXPERIENCE = {
  company: "Skoegle IoT Innovations",
  roles: [
    {
      title: "Full Stack Developer",
      period: "October 2024 — Present",
      current: true,
    },
    {
      title: "Web Developer Intern",
      period: "July 2024 — September 2024",
      current: false,
    },
  ],
  contributions: [
    "BLE device communication and integration",
    "Mobile application feature development",
    "API integration and backend connectivity",
    "Database management and local data persistence",
    "Caching and performance improvements",
    "Responsive web development",
    "CI/CD workflows",
  ],
}

export const PROFESSIONAL_PROJECTS = [
  {
    id: "ble-power",
    number: "01",
    category: "MOBILE · BLE · IoT",
    title: "BLE Power",
    description:
      "Bluetooth Low Energy device communication, pairing, and device-management flows with reliable local persistence and Redis caching.",
    tags: ["Realm", "Zustand", "Redis", "GitHub Actions"],
    href: GITHUB,
    mockupType: "ble",
  },
  {
    id: "liv-app",
    number: "02",
    category: "MOBILE · CONNECTED HEALTH",
    title: "LIV App",
    description:
      "Connected-device mobile application featuring device link/unlink workflows, Sleep and Activity tracking modules, and REST API integration.",
    tags: ["React Native", "BLE", "Realm", "Zustand", "REST APIs"],
    href: GITHUB,
    mockupType: "liv",
  },
  {
    id: "company-website",
    number: "03",
    category: "WEB · FULL-STACK",
    title: "Company Website",
    description:
      "Responsive company web platform with interactive UI components, mobile-first navigation, and integrated contact form workflows.",
    tags: ["Next.js", "React", "Material UI"],
    href: GITHUB,
    mockupType: "web",
  },
]

export const FEATURED_PROJECT = {
  badge: "FEATURED PROJECT",
  title: "Indian AI Recipes",
  subtitle: "AI-Powered Android App & Express REST Backend",
  description:
    "An AI-powered Indian recipe companion built with React Native and Expo, backed by an Express 5 REST API and Supabase PostgreSQL. Features recipe discovery, AI Kitchen recipe generation, favourites, chat history, and offline connectivity handling.",
  tags: [
    "React Native",
    "Expo",
    "Google AI",
    "Perplexity API",
    "Groq",
    "Express.js",
    "Supabase PostgreSQL",
  ],
  apkUrl:
    "https://expo.dev/artifacts/eas/0EgktOD1Ks5D5iwbDZxwHug-X52msopF5zd2Rgk7HoE.apk",
  appGithub: `${GITHUB}/Bharat-ai-recipe-app`,
  backendGithub: `${GITHUB}/indian-recipe-app-backend`,
}

export const PERSONAL_PROJECTS = [
  {
    id: "recipes-app",
    category: "AI · ANDROID",
    title: "Indian AI Recipes — Android App",
    description:
      "AI-powered Indian recipe application with recipe discovery, AI Kitchen, favourites, chat history, and offline handling.",
    tags: ["React Native", "Expo", "Google AI", "Perplexity", "Groq"],
    href: `${GITHUB}/Bharat-ai-recipe-app`,
    downloadUrl: FEATURED_PROJECT.apkUrl,
    mockupType: "recipes-app",
  },
  {
    id: "recipes-backend",
    category: "BACKEND · AI · POSTGRES",
    title: "Indian AI Recipes — Backend",
    description:
      "Express.js REST API with Supabase PostgreSQL for recipe management, search, favourites, and AI-powered recipe generation.",
    tags: ["Express.js", "Supabase PostgreSQL", "Groq", "Perplexity"],
    href: `${GITHUB}/indian-recipe-app-backend`,
    mockupType: "recipes-api",
  },
  {
    id: "resume-analyzer",
    category: "AI · WEB",
    title: "AI Resume Analyzer",
    description:
      "React application with an Express backend for AI-assisted resume analysis, ATS-focused feedback, and PDF/DOCX document processing.",
    tags: ["React", "Express", "Google AI", "PDF/DOCX"],
    href: `${GITHUB}/ai-resume`,
    mockupType: "resume",
  },
  {
    id: "ancient-dragon",
    category: "3D · WEB",
    title: "Ancient Dragon",
    description:
      "Immersive web experience featuring interactive 3D and canvas effects, constellation lore, scroll-driven visuals, and responsive layouts.",
    tags: ["3D Visuals", "Canvas", "Scroll Animation"],
    href: "https://ancient-dragon.vercel.app/",
    mockupType: "dragon",
  },
  {
    id: "weather-app",
    category: "WEB · REACT",
    title: "Weather App",
    description:
      "Modern React weather application built with Vite, delivering clean forecast cards and responsive real-time weather lookup.",
    tags: ["React", "Vite", "Weather API"],
    href: `${GITHUB}/WeatherApp`,
    mockupType: "weather",
  },
  {
    id: "iot-platform",
    category: "IoT · REAL-TIME",
    title: "IoT Device Monitoring Platform",
    inDevelopment: true,
    description:
      "Full-stack IoT platform currently under active development for device registration, live telemetry ingestion, historical data, and threshold alerts.",
    tags: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Redis", "Socket.IO", "Docker"],
    privateProject: true,
    mockupType: "iot",
  },
]
