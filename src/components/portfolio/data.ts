import whosdat from "@/assets/project-whosdat.jpg";
import schooler from "@/assets/project-schooler.jpg";
import flyback from "@/assets/project-flyback.jpg";
import taxxy from "@/assets/project-taxxy.jpg";
import dalynox from "@/assets/project-dalynox.svg";
import arcadeHub from "@/assets/project-arcade-hub.svg";
import { ARCADE_HUB } from "@/lib/arcade-hub";
import { inFeaturedOrder } from "@/lib/case-studies";
import { DALYNOX } from "@/lib/dalynox";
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
  status: "LIVE" | "MVP" | "Prototype" | "Team Project";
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
  { ...DALYNOX, image: dalynox },
  {
    name: "Who's Dat!",
    status: "Prototype",
    category: "Audio Recognition",
    problem:
      "Identifying an animal by its call takes expertise most people don't have.",
    solution:
      "Prototyped an audio-upload and identification workflow for animal vocalizations using React, TypeScript, Supabase and AI APIs.",
    features: ["Audio Upload", "AI Identification", "Species Information", "Detection History"],
    tech: ["React", "TypeScript", "Supabase", "AI APIs"],
    learning:
      "Learned to design around uncertain AI results, from low-confidence matches to unusable recordings.",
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
    category: "Aviation Logistics",
    problem:
      "Airports discard thousands of legally owned passenger belongings that could instead be securely recovered.",
    solution:
      "Designed asset-recovery workflows across three user roles, covering custody tracking, passenger notifications and fulfillment. Prototyped role-based dashboards for airport and airline operations.",
    features: [
      "Airport Operations Dashboard",
      "Passenger Notifications",
      "Custody Tracking",
      "Fulfillment",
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
  {
    title: "Product & Business Analysis",
    items: [
      "Requirements analysis",
      "Workflow mapping",
      "Feature specification",
      "UI/UX prototyping",
      "Wireframing",
      "User flows",
    ],
  },
  {
    title: "AI & Systems",
    items: [
      "LLM integration",
      "Prompt engineering",
      "AI workflow automation",
      "AI output review",
      "System design",
      "Data modeling",
    ],
  },
  {
    title: "Delivery & QA",
    items: [
      "Agile",
      "SDLC",
      "Testing & QA",
      "Software documentation",
      "API integration",
      "Role-based access control",
    ],
  },
  {
    title: "Project Technologies",
    items: [
      "React",
      "TypeScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Python",
      "SQL",
      "Git/GitHub",
      "Figma",
    ],
  },
];

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  location?: string;
  highlights?: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "University of Kansas Memorial Unions",
    role: "Crew Lead",
    period: "Aug 2023 — Present",
    location: "Lawrence, KS",
    highlights: [
      "Coordinate event logistics, staff assignments and service readiness; train student employees and resolve time-sensitive operational issues.",
      "Work with management and clients to align service requirements, event schedules and safety standards while adapting to changing needs.",
    ],
  },
  {
    org: "Association for Computing Machinery (ACM), KU",
    role: "Member",
    period: "Dec 2026 — Present",
  },
  {
    org: "Engineering Student Council (ESC), KU",
    role: "Member",
    period: "Dec 2026 — Present",
  },
];

export const PROFESSIONAL_DEVELOPMENT = [
  { org: "Walmart Global Tech", program: "Advanced Software Engineering" },
  { org: "Wells Fargo", program: "Software Engineering" },
  { org: "Vista", program: "AI in Action" },
  { org: "Forage Academy", program: "Product Management" },
].map((item) => ({ ...item, provider: "Forage", date: "Aug 2026" }));
