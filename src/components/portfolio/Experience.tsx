import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { EXPERIENCE, LINKEDIN } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="border-t border-border bg-secondary/40 px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Leading teams before leading products."
          description="Operations, mentoring and ownership — the habits that carry into product work."
        />

        <div ref={ref} className="relative mt-20 max-w-3xl pl-8">
          <span
            aria-hidden
            className="absolute left-0 top-1 bottom-0 w-px bg-border"
          />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute left-0 top-1 bottom-0 w-px origin-top bg-lux"
          />

          {EXPERIENCE.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.08} y={36}>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="group relative block pb-16 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+4px)] top-2 h-2.5 w-2.5 rounded-full bg-highlight ring-4 ring-background transition-transform duration-300 group-hover:scale-125" />
                <p className="text-sm tracking-wide text-muted-foreground">{item.period}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-highlight md:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-2 text-base text-foreground">{item.org}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{item.location}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground transition-colors duration-300 group-hover:border-highlight/50"
                    >
                      {h}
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
