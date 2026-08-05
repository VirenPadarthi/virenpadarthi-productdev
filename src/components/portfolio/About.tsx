import { motion } from "motion/react";
import { auraDelay, auraFor } from "./aura";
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
    <section id="about" className="border-t border-border px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Product thinking, shipped as software."
          description="A short read on who I am and what I'm building right now."
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-primary-foreground glow-gold">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-40 blur-3xl bg-lux"
                />
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">
                  Viren Padarthi
                </p>
                <p className="mt-8 font-display text-5xl font-semibold leading-[0.95] tracking-tight">
                  <span className="text-lux">Design.</span>
                  <br />
                  <span className="text-lux">Build.</span>
                  <br />
                  <span className="text-lux">Ship.</span>
                </p>
                <div className="mt-12 grid grid-cols-2 gap-6 border-t border-primary-foreground/15 pt-8">
                  {[
                    ["04", "Products shipped", "#projects"],
                    ["2027", "Graduating class", "#resume"],
                    ["AI", "Core specialty", "#skills"],
                    ["KU", "University of Kansas", "https://ku.edu"],
                  ].map(([k, v, href]) => (
                    <a
                      key={v}
                      href={href}
                      {...(href!.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="group block transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <p className="font-display text-2xl font-semibold text-gold">{k}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-primary-foreground/60 transition-colors duration-300 group-hover:text-primary-foreground">
                        {v}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 lg:absolute lg:-right-8 lg:top-10 lg:mt-0 lg:w-56">
                {[
                  { label: "Currently Building", value: "Schooler", href: "#projects" },
                  { label: "Open To", value: "Internships", href: "#contact" },
                  { label: "Focus", value: "AI Product Development", href: "#skills" },
                ].map((card, i) => (
                  <motion.a
                    key={card.label}
                    href={card.href}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl hairline-gold bg-card/90 px-4 py-3 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-highlight"
                  >
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">{card.value}</p>
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>


          <div className="flex flex-col gap-6">
            <Reveal delay={0.06}>
              <a
                href="#experience"
                className={`block rounded-3xl p-8 card-elevated lift ${auraFor(4)}`}
                style={auraDelay(4)}
              >
                <h3 className="text-xl font-semibold text-foreground">Who I Am</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Computer Science student at the University of Kansas passionate about building
                  AI-powered software and solving practical user problems through rapid MVP
                  development.
                </p>
              </a>
            </Reveal>

            <Reveal delay={0.12}>
              <a
                href="#projects"
                className={`block rounded-3xl p-8 card-elevated lift ${auraFor(5)}`}
                style={auraDelay(5)}
              >
                <h3 className="text-xl font-semibold text-foreground">Current Focus</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Building production-ready MVPs while mastering the fields of UI/UX, Product Science
                  and AI .
                </p>
              </a>
            </Reveal>

            <Reveal delay={0.18}>
              <a
                href="#skills"
                className={`block rounded-3xl p-8 card-elevated lift ${auraFor(6)}`}
                style={auraDelay(6)}
              >
                <h3 className="text-xl font-semibold text-foreground">What I Love</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {LOVES.map((item) => (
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

            <Reveal delay={0.24}>
              <a
                href="#contact"
                className="block rounded-3xl bg-primary p-8 text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold">Current Mission</h3>
                <ul className="mt-4 space-y-2 text-primary-foreground/80">
                  {[
                    "Learning On-Demand Skillsets\u00a0",
                    "Designing Workflows",
                    "Providing\u00a0 Solutions",
                  ].map((line) => (
                    <li key={line} className="flex items-center gap-3">
                      <span className="h-1 w-1 rounded-full bg-highlight" />
                      {line}
                    </li>
                  ))}
                </ul>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
