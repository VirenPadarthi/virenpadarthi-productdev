import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight, Github, Inbox } from "lucide-react";
import type { CaseStudy, ScreenRow, ScreenState } from "@/lib/case-studies";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { auraDelay, auraFor } from "./aura";
import { PROJECTS } from "./data";
import { StatusPill } from "./Projects";
import { Reveal } from "./Reveal";

function Eyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 rule-lux" />
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lux">{children}</p>
    </div>
  );
}

const TONE: Record<NonNullable<ScreenRow["tone"]>, string> = {
  ok: "border-success/30 bg-success/10 text-success",
  warn: "border-highlight/40 bg-highlight/10 text-foreground",
  bad: "border-destructive/30 bg-destructive/10 text-destructive",
};

function Wireframe({ screen }: { screen: ScreenState }) {
  const [primary, ...secondary] = screen.actions ?? [];
  const rows = screen.rows ?? [];

  return (
    <div
      role="img"
      aria-label={`Wireframe of ${screen.title}: ${screen.headline}`}
      className="overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-secondary/70 px-4 py-2.5">
        <p className="truncate text-xs font-medium text-muted-foreground">{screen.title}</p>
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Wireframe
        </span>
      </div>

      <div className="flex min-h-64 flex-col justify-center gap-4 p-5" aria-hidden="true">
        {screen.kind === "empty" ? (
          <div className="flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-border text-muted-foreground">
              <Inbox className="h-5 w-5" />
            </span>
            <p className="mt-4 text-base font-semibold text-foreground">{screen.headline}</p>
            {screen.body ? <p className="mt-1 max-w-xs text-sm text-muted-foreground">{screen.body}</p> : null}
          </div>
        ) : screen.kind === "error" ? (
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{screen.headline}</p>
              {screen.body ? <p className="mt-0.5 text-sm text-muted-foreground">{screen.body}</p> : null}
            </div>
          </div>
        ) : (
          <p className="text-base font-semibold text-foreground">{screen.headline}</p>
        )}

        {rows.length > 0 ? (
          <ul className="divide-y divide-border rounded-xl border border-border">
            {rows.map((row) => (
              <li
                key={row.label}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3.5 py-2.5"
              >
                <span className="truncate text-sm text-foreground">{row.label}</span>
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                    row.tone ? TONE[row.tone] : "border-border bg-secondary text-muted-foreground",
                  )}
                >
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {primary ? (
          <div className={cn("flex flex-wrap gap-2", screen.kind === "empty" && "justify-center")}>
            <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
              {primary}
            </span>
            {secondary.map((action) => (
              <span
                key={action}
                className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground"
              >
                {action}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const project = PROJECTS.find((p) => p.name === study.project);
  const index = CASE_STUDIES.findIndex((s) => s.slug === study.slug);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const matrix = study.matrix;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4">
          <Link
            to="/"
            hash="projects"
            className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">All projects</span>
          </Link>
          <Link to="/" hash="contact" className="shrink-0 text-sm font-medium text-foreground hover:text-highlight">
            Contact
          </Link>
        </div>
      </header>

      <main className="px-6">
        {/* Intro */}
        <section className="mx-auto max-w-6xl py-16 md:py-24">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              {project ? <StatusPill status={project.status} /> : null}
              <span className="text-sm text-muted-foreground">
                Case study{project?.role ? ` · ${project.role}` : ""}
              </span>
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl md:text-7xl">
              <span className="text-lux">{study.project}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">{study.summary}</p>

            {project ? (
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">Problem</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{project.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight">Solution</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{project.solution}</p>
                </div>
              </div>
            ) : null}

            {project?.demo || project?.github ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Live Demo <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </section>

        {/* Flow */}
        <section className="mx-auto max-w-6xl border-t border-border py-16 md:py-24">
          <Reveal>
            <Eyebrow>User flow</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {study.flowTitle}
            </h2>
          </Reveal>

          <ol
            className={cn(
              "mt-12 grid gap-4 md:grid-cols-2",
              study.flow.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5",
            )}
          >
            {study.flow.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="relative h-full rounded-2xl border border-border bg-card p-5 card-elevated">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="min-w-0 truncate text-xs font-semibold uppercase tracking-[0.14em] text-highlight">
                      {step.actor}
                    </span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-foreground">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                  {i < study.flow.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-3.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-background text-muted-foreground lg:block"
                    />
                  ) : null}
                </li>
              </Reveal>
            ))}
          </ol>

          {matrix ? (
            <Reveal className="mt-14">
              <h3 className="text-2xl font-semibold text-foreground">{matrix.title}</h3>
              <p className="mt-2 text-muted-foreground">{matrix.caption}</p>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/70">
                      <td className="px-5 py-3.5" />
                      {matrix.columns.map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.rows.map((row) => (
                      <tr key={row.label} className="border-b border-border last:border-b-0">
                        <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                          {row.label}
                        </th>
                        {row.cells.map((cell, i) => (
                          <td
                            key={`${row.label}-${i}`}
                            className={cn(
                              "px-5 py-3.5",
                              cell === "—" ? "text-muted-foreground/50" : "text-muted-foreground",
                            )}
                          >
                            {cell === "—" ? <span aria-label="No access">—</span> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          ) : null}
        </section>

        {/* Screen states */}
        <section className="mx-auto max-w-6xl border-t border-border py-16 md:py-24">
          <Reveal>
            <Eyebrow>Screen states</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              The screens that aren't the happy path.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Simplified wireframes of each state, with the reasoning behind them.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {study.screens.map((screen, i) => (
              <Reveal key={screen.title} delay={(i % 2) * 0.08}>
                <article className="h-full">
                  <div className={`rounded-3xl bg-secondary p-3 ${auraFor(i + 2)}`} style={auraDelay(i)}>
                    <Wireframe screen={screen} />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
                    {screen.state}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">{screen.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {screen.notes.map((note, n) => (
                      <li key={note} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-semibold text-foreground">
                          {n + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-muted-foreground">{note}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Decision */}
        <section className="mx-auto max-w-6xl border-t border-border py-16 md:py-24">
          <Reveal>
            <div className="rounded-3xl bg-primary p-8 text-primary-foreground md:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lux">{study.decision.kind}</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
                {study.decision.title}
              </h2>
              <dl className="mt-10 grid gap-8 md:grid-cols-2">
                {[
                  ["What I chose", study.decision.chosen],
                  ["What I turned down", study.decision.rejected],
                  ["Why", study.decision.why],
                  ["What it costs", study.decision.cost],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
                      {label}
                    </dt>
                    <dd className="mt-2 leading-relaxed text-primary-foreground/90">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        {/* Next */}
        <section className="mx-auto max-w-6xl border-t border-border py-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>
            {next && next.slug !== study.slug ? (
              <Link
                to="/projects/$slug"
                params={{ slug: next.slug }}
                className="group inline-flex items-center gap-3 text-2xl font-semibold text-foreground transition-colors hover:text-highlight md:text-3xl"
              >
                <span className="text-sm font-medium text-muted-foreground">Next case study</span>
                {next.project}
                <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
