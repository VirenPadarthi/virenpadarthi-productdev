import { SKILL_GROUPS, SKILL_NOTES } from "./data";
import { Reveal, SectionHeading } from "./Reveal";
import { auraDelay, auraFor } from "./aura";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the products."
          description="Hover any pill to see how I actually use it."
        />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.07}>
              <div
                className={`h-full rounded-3xl p-8 card-elevated lift ${auraFor(i)}`}
                style={auraDelay(i)}
              >
                <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="skill-pill rounded-full border border-border bg-secondary px-4 py-2 text-sm text-secondary-foreground"
                    >
                      <span className="relative z-[1]">{item}</span>
                      {SKILL_NOTES[item] ? (
                        <span className="skill-note">{SKILL_NOTES[item]}</span>
                      ) : null}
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
