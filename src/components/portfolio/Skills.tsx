import { SKILL_GROUPS } from "./data";
import { Reveal, SectionHeading } from "./Reveal";
import { auraDelay, auraFor } from "./aura";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the products."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06}>
              <a
                href="#projects"
                className={`block h-full rounded-3xl p-8 card-elevated lift ${auraFor(i)}`}
                style={auraDelay(i)}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                  <span className="text-xs font-medium text-muted-foreground"></span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground transition-colors duration-300 hover:border-highlight hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
