import { EXPERIENCE } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Work and leadership." />

        <div className="mt-14 border-t border-border">
          {EXPERIENCE.map((item) => (
            <Reveal key={item.role}>
              <article className="grid gap-6 border-b border-border py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.period}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground">{item.role}</h3>
                  <p className="mt-1 text-muted-foreground">{item.org}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
