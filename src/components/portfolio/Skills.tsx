import { SKILL_GROUPS } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Tools and disciplines I use." />

        <div className="mt-14 border-t border-border">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.04}>
              <div className="grid gap-4 border-b border-border py-7 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
                <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
