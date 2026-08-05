import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 rule-lux" />
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lux">{eyebrow}</p>
      </div>
      <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
        {title === "The one-page version." ? "Project Glances'\u00a0" : title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {description === "Education, skills, current projects and leadership experience — all in a single PDF." 
            ? "Education, skills, current projects and leadership experiences\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 ___" 
            : description}
        </p>
      ) : null}
    </Reveal>
  );
}
