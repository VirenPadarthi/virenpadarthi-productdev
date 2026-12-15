import resumeAsset from "@/assets/resume.pdf.asset.json";
import whosdat from "@/assets/project-whosdat.jpg";
import schoolerAsset from "@/assets/schooler-landing.png.asset.json";
import flybackAsset from "@/assets/flyback-signin.png.asset.json";
import taxxy from "@/assets/project-taxxy.jpg";
import arcadeHub from "@/assets/project-arcade-hub.svg";
import { ARCADE_HUB } from "@/lib/arcade-hub";

export const RESUME_URL = resumeAsset.url;
export const EMAIL = "v216p014@ku.edu";
export const GITHUB = "https://github.com/VirenPadarthi";
export const LINKEDIN = "https://www.linkedin.com/in/viren-padarthi-342632278/";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  name: string;
  status: "LIVE" | "MVP" | "Concept / Prototype" | "Team Project";
  category: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  learning: string;
  image: string;
  demo?: string;
  github?: string;
  role?: string;
  period?: string;
};

export const PROJECTS: Project[] = [
  { ...ARCADE_HUB, image: arcadeHub },
  {
    name: "Who's Dat!",
    status: "LIVE",
    category: "On; Thunkable)",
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
    image: whosdat,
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
    image: schoolerAsset.url,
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
    learning: "Explored enterprise workflow design, logistics interfaces and B2B product thinking.",
    image: flybackAsset.url,
    demo: "https://flybackports.lovable.app",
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
    image: taxxy,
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
