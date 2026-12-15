import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const BUILT = ["Schooler", "FlyBack", "TAXXY", "Who's Dat!", "Arcade Hub"];
const LIVE = ["Schooler", "Who's Dat!"];

function useCount(target: number, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const total = 40;
    const id = setInterval(() => {
      frame += 1;
      const p = 1 - Math.pow(1 - frame / total, 3);
      setN(Math.round(target * p));
      if (frame >= total) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [active, target]);
  return n;
}

function Row({
  index,
  label,
  items,
  active,
  tone,
}: {
  index: string;
  label: string;
  items: string[];
  active: boolean;
  tone: "gold" | "ember";
}) {
  const count = useCount(items.length, active);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setCursor((c) => (c + 1) % items.length), 2200);
    return () => clearInterval(id);
  }, [active, items.length]);

  const accent = tone === "gold" ? "text-highlight" : "text-primary";

  return (
    <div className="relative grid gap-6 px-7 py-9 sm:px-10 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
      <div className="flex items-end gap-4">
        <span className="text-[clamp(3.5rem,9vw,6.5rem)] font-semibold leading-[0.85] tracking-tight text-background">
          {count}
        </span>
        <span className="pb-2">
          <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-background/40">
            {"\n"}
          </span>
          <span className="block text-sm font-medium uppercase tracking-[0.18em] text-background/70">
            {label}
          </span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {items.map((name, i) => {
          const on = i === cursor;
          return (
            <motion.a
              key={name}
              href="#projects"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={
                active
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 14, filter: "blur(6px)" }
              }
              transition={{ duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="relative block overflow-hidden rounded-full"
            >
              <motion.span
                animate={{
                  scale: on ? 1.04 : 1,
                  borderColor: on ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.14)",
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`relative block rounded-full border px-4 py-2 text-sm font-medium ${
                  on ? accent : "text-background/60"
                }`}
              >
                <span className="relative z-10">{name}</span>
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ x: on ? ["-110%", "160%"] : "-110%" }}
                  transition={{ duration: on ? 1.1 : 0, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/2 skew-x-[-18deg] bg-background/20 blur-sm"
                />
              </motion.span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}

export function ProductStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[2rem] bg-foreground shadow-[0_40px_90px_-50px_rgba(0,0,0,0.7)]"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 1.4 }}
        className="pointer-events-none absolute -inset-x-24 -top-40 h-80 rotate-[-6deg] gradient-lux opacity-[0.18] blur-3xl"
      />
      <div className="relative divide-y divide-background/10">
        <Row index="01" label="Products built" items={BUILT} active={inView} tone="gold" />
        <Row index="02" label="Live products" items={LIVE} active={inView} tone="ember" />
      </div>
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-[3px] origin-left gradient-lux"
      />
    </div>
  );
}
