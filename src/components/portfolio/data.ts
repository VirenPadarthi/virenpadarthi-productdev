import resumeAsset from "@/assets/resume.pdf.asset.json";
import whosdat from "@/assets/project-whosdat.jpg";
import schoolerAsset from "@/assets/schooler-landing.png.asset.json";
import flybackAsset from "@/assets/flyback-signin.png.asset.json";
import taxxy from "@/assets/project-taxxy.jpg";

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
  status: "LIVE" | "MVP" | "Concept / Prototype";
  category: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  learning: string;
  impact: string;
  role: string;
  featured?: boolean;
  image: string;
  demo?: string;
  github?: string;
};

export const PROJECTS: Project[] = [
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
    impact:
      "Published a working mobile app used to identify wildlife by sound, with a full record → identify → learn loop.",
    role: "Product design, UI/UX, build",
    image: whosdat,
    github: "https://github.com/VirenPadarthi/Who-sDat-",
  },
  {
    name: "Schooler",
    status: "LIVE",
    featured: true,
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
    impact:
      "One workspace replacing five tools students juggle daily — live and open for student feedback.",
    role: "Product lead, full-stack build",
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
    impact:
      "A working operator dashboard that turns discarded belongings into a recoverable, auditable workflow.",
    role: "Product design, full-stack build",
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
    impact:
      "A validated prototype for turning messy financial documents into structured, usable data.",
    role: "Concept, AI workflow design",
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

export const SKILL_NOTES: Record<string, string> = {
  Python: "Scripting, data work and AI experiments.",
  C: "Systems fundamentals and memory-level thinking.",
  SQL: "Schema design and querying relational data.",
  JavaScript: "Interactive product front-ends.",
  HTML: "Semantic, accessible markup.",
  CSS: "Layout, motion and design systems.",
  React: "Component architecture for real products.",
  Tailwind: "Fast, consistent design-token styling.",
  Supabase: "Auth, Postgres and storage for MVPs.",
  OpenAI: "LLM features and structured extraction.",
  Claude: "Long-context reasoning and product copy.",
  Gemini: "Multimodal experiments and comparisons.",
  "Prompt Engineering": "Reliable, testable model behaviour.",
  GitHub: "Version control and collaboration.",
  Figma: "Wireframes, flows and UI exploration.",
  Lovable: "Ship full-stack MVPs in days, not months.",
  Vite: "Fast builds and modern tooling.",
  "VS Code": "Daily driver for everything I build.",
  "Rapid Prototyping": "Idea to clickable product, quickly.",
  "UI/UX": "Interfaces people understand immediately.",
  Wireframing: "Structure before pixels.",
  "MVP Development": "Smallest thing that proves the idea.",
  "User Research": "Talking to users before building.",
};
