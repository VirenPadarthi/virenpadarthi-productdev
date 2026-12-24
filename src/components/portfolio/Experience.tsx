import { EXPERIENCE, PROFESSIONAL_DEVELOPMENT } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Work, leadership and learning." />

        <div className="mt-14 border-t border-border">
          {EXPERIENCE.map((item) => (
            <Reveal key={item.org}>
              <article className="grid gap-6 border-b border-border py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.period}</p>
                  {item.location ? (
                    <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
                  ) : null}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground">{item.role}</h3>
                  <p className="mt-1 text-muted-foreground">{item.org}</p>
                  {item.highlights ? (
                    <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-highlight">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold text-foreground">Professional development</h3>
          <ul className="mt-6 grid gap-x-8 border-t border-border sm:grid-cols-2">
            {PROFESSIONAL_DEVELOPMENT.map((item) => (
              <li key={item.org} className="border-b border-border py-5">
                <p className="font-medium text-foreground">{item.program}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.org} · {item.provider}, {item.date}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
