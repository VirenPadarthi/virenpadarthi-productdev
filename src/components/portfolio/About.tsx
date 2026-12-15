import { Reveal, SectionHeading } from "./Reveal";

const FACTS = [
  ["Education", "B.S. Computer Science, University of Kansas"],
  ["Based in", "Lawrence, Kansas"],
  ["Focus", "Product design, front-end development and applied AI"],
  ["Approach", "Understand the workflow, prototype quickly, test the details"],
];

export function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Computer Science student and product builder." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="max-w-xl text-2xl font-medium leading-snug text-foreground">
              I enjoy turning a rough idea into a workflow someone can actually use.
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              My projects span airport operations, student collaboration, wildlife identification and document extraction. Across them, I focus on clear interfaces, practical AI features and the unglamorous states that make a product dependable.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              I also have experience contributing to a shared codebase, integrating features with teammates and testing work before it ships.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <dl className="border-t border-border">
              {FACTS.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-2 border-b border-border py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
                  <dd className="text-sm leading-relaxed text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
