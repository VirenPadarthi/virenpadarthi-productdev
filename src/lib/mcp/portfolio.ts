// Plain, image-free mirror of the portfolio content shown on the site.
// Kept separate from src/components/portfolio/data.ts so the MCP entry never
// pulls image assets into the server bundle.
import { ARCADE_HUB } from "../arcade-hub";

export const PROFILE = {
  name: "Viren Padarthi",
  headline: "Computer Science student & AI product builder",
  school: "University of Kansas",
  location: "Lawrence, KS",
  focus:
    "Building production-ready MVPs while mastering UI/UX, Product Science and AI.",
  openTo: "Software, Product and AI Engineering internships",
  email: "v216p014@ku.edu",
  github: "https://github.com/VirenPadarthi",
  linkedin: "https://www.linkedin.com/in/viren-padarthi-342632278/",
  website: "https://virenpadarthi-productdev.lovable.app",
} as const;

export type PortfolioProject = {
  name: string;
  status: "LIVE" | "MVP" | "Concept / Prototype" | "Team Project";
  category: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  learning: string;
  demo?: string;
  github?: string;
  role?: string;
  period?: string;
};

export const PROJECTS: PortfolioProject[] = [
  ARCADE_HUB,
  {
    name: "Who's Dat!",
    status: "LIVE",
    category: "AI Mobile Application (Thunkable)",
    problem:
      "Identifying wildlife by sound requires expertise, and existing solutions often provide poor mobile experiences.",
    solution:
      "Designed and built an AI-powered mobile application capable of recording wildlife sounds and presenting informative identification results through a clean, accessible interface.",
    features: [
      "Audio Recording",
      "Species Information",
      "History",
      "Interactive Maps",
      "Modern Mobile UI",
    ],
    tech: ["Thunkable", "Supabase", "AI APIs", "Product Design", "UI/UX"],
    learning:
      "Built and published a complete mobile MVP while learning product iteration and backend integration.",
    github: "https://github.com/VirenPadarthi/Who-sDat-",
  },
  {
    name: "Schooler",
    status: "LIVE",
    category: "Education Technology",
    problem:
      "University students constantly switch between Canvas, email, messaging apps, calendars and shared drives.",
    solution:
      "Created a unified academic operating system combining communication, coursework, collaboration and AI-powered learning tools into one platform.",
    features: [
      "Academic Dashboard",
      "Course Workspaces",
      "Messaging",
      "AI Study Assistant",
      "Study Groups",
      "Assignments",
      "Responsive Design",
    ],
    tech: ["Lovable", "React", "TypeScript", "Supabase", "Tailwind"],
    learning:
      "Designed a scalable product experience focused on solving communication fragmentation in higher education.",
    demo: "https://schoolerhubs.lovable.app",
    github: "https://github.com/VirenPadarthi",
  },
  {
    name: "FlyBack",
    status: "MVP",
    category: "B2B SaaS",
    problem:
      "Airports discard thousands of legally owned passenger belongings that could instead be securely recovered.",
    solution:
      "Designed a workflow platform allowing airports and airlines to catalog, secure and return eligible passenger items through an enterprise dashboard.",
    features: [
      "Airport Operations Dashboard",
      "Passenger Recovery",
      "Chain of Custody",
      "Employee Portal",
      "Analytics",
    ],
    tech: ["Lovable", "React", "TypeScript", "Supabase"],
    learning:
      "Explored enterprise workflow design, logistics interfaces and B2B product thinking.",
    github: "https://github.com/VirenPadarthi",
  },
  {
    name: "TAXXY",
    status: "Concept / Prototype",
    category: "AI Productivity",
    problem:
      "Financial documents contain large amounts of unstructured data that are difficult to extract manually.",
    solution:
      "Designed an AI-assisted workflow capable of extracting structured information from complex financial files.",
    features: [
      "LLM Processing",
      "Structured Extraction",
      "Dashboard Concepts",
      "Prompt Optimization",
    ],
    tech: ["OpenAI", "Claude", "Figma", "Prompt Engineering"],
    learning: "Explored AI workflow orchestration and practical document intelligence.",
  },
];

export const SKILL_GROUPS = [
  { title: "Languages", items: ["Python", "C", "SQL", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks", items: ["React", "Tailwind", "Supabase"] },
  { title: "AI", items: ["OpenAI", "Claude", "Gemini", "Prompt Engineering"] },
  { title: "Tools", items: ["GitHub", "Figma", "Lovable", "Vite", "VS Code"] },
  {
    title: "Product",
    items: [
      "Rapid Prototyping",
      "UI/UX",
      "Wireframing",
      "MVP Development",
      "User Research",
    ],
  },
];

export const EXPERIENCE = [
  {
    org: "University of Kansas — Memorial Union",
    role: "Crew Lead",
    period: "Aug 2023 — Present",
    location: "Lawrence, KS",
    highlights: ["Leadership", "Operations", "Communication", "Fast-paced teamwork"],
  },
  {
    org: "Narayana Junior College",
    role: "Science Laboratory Assistant",
    period: "Aug 2020 — May 2022",
    location: "Tirupati, India",
    highlights: [
      "Lab preparation",
      "Equipment calibration",
      "Peer mentoring",
      "Technical procedures",
    ],
  },
];
