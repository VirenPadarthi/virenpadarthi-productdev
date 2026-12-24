import whosdat from "@/assets/project-whosdat.jpg";
import schooler from "@/assets/project-schooler.jpg";
import flyback from "@/assets/project-flyback.jpg";
import taxxy from "@/assets/project-taxxy.jpg";
import arcadeHub from "@/assets/project-arcade-hub.svg";
import { ARCADE_HUB } from "@/lib/arcade-hub";
import { inFeaturedOrder } from "@/lib/case-studies";
import { RESUME_URL } from "@/lib/site";
import { TAXXY } from "@/lib/taxxy";

export { RESUME_URL };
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

export const PROJECTS: Project[] = inFeaturedOrder<Project>([
  { ...ARCADE_HUB, image: arcadeHub },
  {
    name: "Who's Dat!",
    status: "LIVE",
    category: "AI Mobile App · Thunkable",
    problem:
      "Identifying wildlife by sound requires expertise, and existing solutions often provide poor mobile experiences.",
    solution:
      "Built a mobile app that records wildlife sounds and returns species identifications, with saved history and maps.",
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
      "Built one place for coursework, course messaging, study groups and an AI study assistant, instead of spreading them across separate tools.",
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
    image: schooler,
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
    image: flyback,
    demo: "https://flybackports.lovable.app",
    github: "https://github.com/VirenPadarthi",
  },
  { ...TAXXY, image: taxxy },
]);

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
];
