import portrait from "@/assets/portrait.jpg";
import { Reveal, SectionHeading } from "./Reveal";

const LOVES = [
  "AI Products",
  "User Experience",
  "Rapid Prototyping",
  "Startups",
  "Problem Solving",
  "Continuous Learning",
];

export function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Product thinking, shipped as software." />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="group overflow-hidden rounded-3xl card-elevated">
              <img
                src={portrait}
                alt="Portrait of Viren Padarthi"
                loading="lazy"
                width={1024}
                height={1280}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.06}>
              <article className="rounded-3xl p-8 card-elevated lift">
                <h3 className="text-xl font-semibold text-foreground">Who I Am</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Computer Science student at the University of Kansas passionate about building
                  AI-powered software and solving practical user problems through rapid MVP
                  development.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="rounded-3xl p-8 card-elevated lift">
                <h3 className="text-xl font-semibold text-foreground">Current Focus</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Building production-ready MVPs while pursuing Software Engineering, Product
                  Engineering and AI internships.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.18}>
              <article className="rounded-3xl p-8 card-elevated lift">
                <h3 className="text-xl font-semibold text-foreground">What I Love</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {LOVES.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.24}>
              <article className="rounded-3xl bg-primary p-8 text-primary-foreground">
                <h3 className="text-xl font-semibold">Current Mission</h3>
                <ul className="mt-4 space-y-2 text-primary-foreground/80">
                  {["Ship products.", "Learn rapidly.", "Earn an internship.", "Build meaningful software."].map(
                    (line) => (
                      <li key={line} className="flex items-center gap-3">
                        <span className="h-1 w-1 rounded-full bg-highlight" />
                        {line}
                      </li>
                    ),
                  )}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
