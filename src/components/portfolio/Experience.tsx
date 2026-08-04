import { EXPERIENCE } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border bg-secondary/40 px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Leading teams before leading products." />

        <div className="mt-16 max-w-3xl">
          {EXPERIENCE.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.08}>
              <div className="relative border-l border-border pb-12 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-highlight" />
                <p className="text-sm text-muted-foreground">{item.period}</p>
                <h3 className="mt-2 text-2xl font-semibold text-foreground md:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-base text-foreground">{item.org}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
