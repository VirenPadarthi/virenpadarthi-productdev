import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type Project } from "./data";
import { auraDelay, auraFor } from "./aura";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

function StatusPill({ status }: { status: Project["status"] }) {
  const live = status === "LIVE";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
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

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  const primary = project.demo ?? project.github;

  const Media = (
    <div
      className={`group block overflow-hidden rounded-3xl bg-secondary card-elevated ${auraFor(index + 1)}`}
      style={auraDelay(index)}
    >
      <img
        src={project.image}
        alt={project.name === "Arcade Hub" ? "Arcade Hub — illustrated Breakout game, not an application screenshot" : `${project.name} product preview`}
        loading="lazy"
        width={1440}
        height={1088}
        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
      />
    </div>
  );

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn(flipped && "lg:order-2")} y={40}>
        {primary ? (
          <a href={primary} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
            {Media}
          </a>
        ) : (
          <a href="#contact" aria-label={`Ask about ${project.name}`}>
            {Media}
          </a>
        )}
      </Reveal>

      <Reveal delay={0.08} className={cn(flipped && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={project.status} />
          <span className="text-sm text-muted-foreground">{project.category}</span>
        </div>

        <h3 className="mt-5 text-4xl font-semibold leading-tight text-foreground md:text-5xl">
          {primary ? (
            <a
              href={primary}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 transition-colors duration-300 hover:text-highlight"
            >
              {project.name}
              <ArrowUpRight className="h-7 w-7 opacity-50" />
            </a>
          ) : (
            project.name
          )}
        </h3>
        {project.role ? (
          <p className="mt-3 text-sm font-medium text-muted-foreground">
            {project.role} · {project.period}
          </p>
        ) : null}

        <div className="mt-7 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
              Problem
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
              Solution
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
        </div>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Features
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.features.map((f) => (
              <span
                key={f}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Tech Stack
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border-l-2 border-highlight bg-secondary/60 px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            WHAT I LEARNED
          </p>
          <p className="mt-2 leading-relaxed text-foreground">{project.learning}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-5 py-3 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:text-foreground"
            >
              {project.status === "Team Project" ? "Discuss This Project" : "Coming Soon — Get Notified"}
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          ) : null}
        </div>
      </Reveal>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-secondary/40 px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Ideas taken all the way to working products."
          description="Independent products and collaborative software projects — from identifying a user problem to designing, building and testing the experience."
        />

        <div className="mt-20 space-y-28 md:space-y-36">
          {PROJECTS.map((project, i) => (
            <ProjectRow key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
