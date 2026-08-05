import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Download, FileText } from "lucide-react";
import { RESUME_URL } from "./data";

type Part = {
  title: string;
  lines: string[];
  /** where the piece flies in from */
  from: { x: number; y: number; rotX: number; rotY: number; rotZ: number };
  /** scroll window in which the piece docks onto the chassis */
  start: number;
  end: number;
};

const PARTS: Part[] = [
  {
    title: "Education",
    lines: ["University of Kansas", "B.S. Computer Science", "Class of 2027 — Lawrence, KS"],
    from: { x: -420, y: -180, rotX: 34, rotY: -46, rotZ: -12 },
    start: 0.05,
    end: 0.34,
  },
  {
    title: "Products",
    lines: ["Schooler — Academic OS", "Who's Dat! — AI wildlife ID", "FlyBack · TAXXY"],
    from: { x: 440, y: -140, rotX: 30, rotY: 48, rotZ: 10 },
    start: 0.12,
    end: 0.44,
  },
  {
    title: "Stack",
    lines: ["React · TypeScript · Tailwind", "Supabase · Python · SQL", "OpenAI · Claude · Gemini"],
    from: { x: -380, y: 240, rotX: -32, rotY: -40, rotZ: 14 },
    start: 0.2,
    end: 0.54,
  },
  {
    title: "Leadership",
    lines: ["Crew Lead — KU Memorial Union", "Lab Assistant — Narayana Jr. College", "Operations · Mentoring"],
    from: { x: 400, y: 260, rotX: -28, rotY: 42, rotZ: -14 },
    start: 0.28,
    end: 0.64,
  },
];

function PartCard({
  part,
  progress,
  simple,
}: {
  part: Part;
  progress: MotionValue<number>;
  simple: boolean;
}) {
  const { start, end, from } = part;
  // Hooks must run unconditionally; only the applied style set changes.
  const opacity = useTransform(progress, [start, start + (end - start) * 0.35, end], [0, 0.9, 1]);
  const x = useTransform(progress, [start, end], [simple ? 0 : from.x, 0]);
  const y = useTransform(progress, [start, end], [simple ? 28 : from.y, 0]);
  const rotateX = useTransform(progress, [start, end], [from.rotX, 0]);
  const rotateY = useTransform(progress, [start, end], [from.rotY, 0]);
  const rotateZ = useTransform(progress, [start, end], [from.rotZ, 0]);
  const z = useTransform(progress, [start, end], [340, 0]);

  const style = simple
    ? { opacity, y }
    : {
        opacity,
        x,
        y,
        rotateX,
        rotateY,
        rotateZ,
        z,
        transformStyle: "preserve-3d" as const,
      };

  return (
    <motion.div
      style={style}
      className="rounded-2xl border border-border bg-card/90 p-5 card-elevated"
    >
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-lux">
        {part.title}
      </p>
      <ul className="mt-3 space-y-1.5">
        {part.lines.map((line) => (
          <li key={line} className="text-sm leading-snug text-muted-foreground">
            {line}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/** Loads the PDF viewer only once the sheet is close to the viewport. */
function ResumeSheetViewer() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-[34rem] w-full bg-secondary">
      {load ? (
        <iframe
          src={`${RESUME_URL}#view=FitH`}
          title="Viren Padarthi resume"
          loading="lazy"
          className="h-full w-full"
        />
      ) : null}
    </div>
  );
}

export function ResumeAssembly() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const simple = !!reduced;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Assembly happens in the first ~70% of the travel, then holds.
  const progress = useTransform(scrollYProgress, [0, 0.72, 1], [0, 1, 1]);

  const chassisOpacity = useTransform(progress, [0, 0.12], [0, 1]);
  const chassisRotX = useTransform(progress, [0, 0.7], [26, 0]);
  const chassisScale = useTransform(progress, [0, 0.7], [0.82, 1]);
  const chassisY = useTransform(progress, [0, 0.7], [simple ? 40 : 120, 0]);
  const railScale = useTransform(progress, [0.05, 0.85], [0, 1]);
  const sheetOpacity = useTransform(progress, [0.62, 0.92], [0, 1]);
  const sheetY = useTransform(progress, [0.62, 0.92], [simple ? 24 : 60, 0]);
  const glowOpacity = useTransform(progress, [0.55, 0.95], [0, 0.5]);

  const chassisStyle = simple
    ? { opacity: chassisOpacity, y: chassisY }
    : {
        opacity: chassisOpacity,
        rotateX: chassisRotX,
        scale: chassisScale,
        y: chassisY,
        transformStyle: "preserve-3d" as const,
      };

  return (
    <section
      id="resume-build"
      ref={ref}
      className="relative border-t border-border px-6 py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 rule-lux" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lux">
            Resume, assembled
          </p>
        </div>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
          Every part docks into one document.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Scroll — education, products, stack and leadership fly in and lock onto the chassis until
          the full resume exists.
        </p>

        <div className="mt-16" style={simple ? undefined : { perspective: 1400 }}>
          <motion.div
            style={chassisStyle}
            className="relative rounded-[2rem] border border-border bg-secondary/40 p-6 sm:p-10"
          >
            {!simple && (
              <motion.div
                aria-hidden
                style={{ opacity: glowOpacity }}
                className="pointer-events-none absolute -inset-x-10 -top-16 h-56 gradient-lux blur-3xl"
              />
            )}

            <div className="relative grid gap-5 sm:grid-cols-2">
              {PARTS.map((part) => (
                <PartCard key={part.title} part={part} progress={progress} simple={simple} />
              ))}
            </div>

            <motion.div
              aria-hidden
              style={{ scaleX: railScale }}
              className="relative mt-8 h-[3px] origin-left gradient-lux"
            />

            <motion.div
              style={{ opacity: sheetOpacity, y: sheetY }}
              className="relative mt-8 overflow-hidden rounded-3xl card-elevated"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-highlight" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Viren Padarthi — Resume.pdf
                    </p>
                    <p className="text-xs text-muted-foreground">Fully assembled</p>
                  </div>
                </div>
                <a
                  href={RESUME_URL}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
              <ResumeSheetViewer />
              <div className="border-t border-border px-6 py-4 text-center text-sm text-muted-foreground">
                Can&apos;t see the PDF?{" "}
                <a href={RESUME_URL} className="text-highlight underline" target="_blank" rel="noreferrer">
                  Open it in a new tab
                </a>
                .
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ResumeAssembly;
