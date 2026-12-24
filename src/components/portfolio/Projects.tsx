import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { caseStudyForProject } from "@/lib/case-studies";
import { PROJECTS, type Project } from "./data";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

export function StatusPill({ status }: { status: Project["status"] }) {
  const live = status === "LIVE";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium",
        live
          ? "border-success/30 bg-success/10 text-success"
          : "border-border bg-secondary text-muted-foreground",
      )}
    >
      {live ? <span className="h-1.5 w-1.5 rounded-full bg-success" /> : null}
      {status}
    </span>
  );
}

/** Projects whose card image is an illustration, not a screenshot. */
const ILLUSTRATED = new Set(["Arcade Hub", "Dalynox"]);

function ProjectCard({ project }: { project: Project }) {
  const slug = caseStudyForProject(project.name)?.slug ?? "";

  return (
    <article className="flex h-full flex-col">
      <Link
        to="/projects/$slug"
        params={{ slug }}
        aria-label={`Read the ${project.name} case study`}
        className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-highlight/60 hover:shadow-md"
      >
        <div className="aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
          <img
            src={project.image}
            alt={ILLUSTRATED.has(project.name) ? `${project.name} project illustration` : `${project.name} product preview`}
            loading="lazy"
            width={1440}
            height={1088}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status={project.status} />
            <span className="text-sm text-muted-foreground">{project.category}</span>
          </div>

          <h3 className="mt-5 text-3xl font-semibold text-foreground">{project.name}</h3>
          {project.role ? (
            <p className="mt-2 text-sm text-muted-foreground">
              {project.role} · {project.period}
            </p>
          ) : null}

          <p className="mt-5 leading-relaxed text-muted-foreground">{project.solution}</p>

          <p className="mt-6 text-sm leading-relaxed text-foreground">
            {project.tech.slice(0, 4).join(" · ")}
          </p>

          <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-foreground">
            Read case study
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>

      {project.demo || project.github ? (
        <div className="flex flex-wrap items-center gap-5 px-1 pt-4">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Live demo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-secondary/45 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects built around real workflows."
          description="Each case study covers the problem, key flows, screen states and one product decision."
        />

        <div className="mt-14 grid items-start gap-x-8 gap-y-12 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.05} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
