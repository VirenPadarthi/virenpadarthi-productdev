import { ArrowUpRight, Github, Sparkles } from "lucide-react";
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
      className={`group block overflow-hidden rounded-[1.75rem] bg-secondary card-elevated transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_color-mix(in_oklab,var(--rose-gold)_70%,transparent)] ${auraFor(index + 1)}`}
      style={auraDelay(index)}
    >
      <img
        src={project.image}
        alt={`${project.name} product preview`}
        loading="lazy"
        decoding="async"
        width={1440}
        height={1088}
        className="h-full w-full object-cover will-change-transform transition-transform duration-[1.2s] ease-out group-hover:scale-[1.045]"
      />
    </div>
  );

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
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

      <Reveal delay={0.1} className={cn(flipped && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={project.status} />
          {project.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full hairline-gold bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-lux">
              <Sparkles className="h-3 w-3 text-highlight" />
              Featured
            </span>
          ) : null}
          <span className="text-sm text-muted-foreground">{project.category}</span>
        </div>

        <h3 className="mt-6 text-4xl font-semibold leading-tight text-foreground md:text-5xl">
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

        <div className="mt-8 space-y-6 max-w-[52ch]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
              Problem
            </p>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
              Solution
            </p>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
              Impact
            </p>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{project.impact}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">Role</p>
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{project.role}</p>
          </div>
        </div>

        <div className="mt-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Features
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            {project.features.map((f) => (
              <span
                key={f}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Tech Stack
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border-l-2 border-highlight bg-secondary/60 px-5 py-4 max-w-[52ch]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            WHAT I LEARNED
          </p>
          <p className="mt-2 leading-relaxed text-foreground">{project.learning}</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_24px_50px_-20px_var(--color-ember)]"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-3.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:text-foreground"
            >
              Coming Soon — Get Notified
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full hairline-gold bg-card px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-highlight"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          ) : null}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            Case Study
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-secondary/40 px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Ideas taken all the way to working products."
          description="Four products, each starting with a real problem and ending with something people can open, use, and give feedback on."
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
