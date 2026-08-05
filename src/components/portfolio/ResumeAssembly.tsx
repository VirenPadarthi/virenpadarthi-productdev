import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Rocket,
  Users,
} from "lucide-react";
import { RESUME_URL } from "./data";
import { PdfSkeleton } from "./ResumeSkeleton";

type Part = {
  title: string;
  icon: typeof GraduationCap;
  lines: string[];
  aura: string;
  from: { x: number; y: number; rotX: number; rotY: number; rotZ: number };
  start: number;
  end: number;
};

const PARTS: Part[] = [
  {
    title: "Education",
    icon: GraduationCap,
    lines: ["University of Kansas", "B.S. Computer Science", "Lawrence, KS"],
    aura: "aura aura-amber",
    from: { x: -420, y: -180, rotX: 34, rotY: -46, rotZ: -12 },
    start: 0.05,
    end: 0.34,
  },
  {
    title: "Products",
    icon: Rocket,
    lines: ["Schooler — Academic OS", "Who's Dat! — AI wildlife ID", "FlyBack · TAXXY"],
    aura: "aura aura-rose",
    from: { x: 440, y: -140, rotX: 30, rotY: 48, rotZ: 10 },
    start: 0.12,
    end: 0.44,
  },
  {
    title: "Stack",
    icon: Layers,
    lines: ["React · TypeScript · Tailwind", "Supabase · Python · SQL", "OpenAI · Claude · Gemini"],
    aura: "aura aura-sea",
    from: { x: -380, y: 240, rotX: -32, rotY: -40, rotZ: 14 },
    start: 0.2,
    end: 0.54,
  },
  {
    title: "Leadership",
    icon: Users,
    lines: ["Crew Lead — KU Memorial Union", "Lab Assistant — Narayana Jr. College", "Operations · Mentoring"],
    aura: "aura aura-jade",
    from: { x: 400, y: 260, rotX: -28, rotY: 42, rotZ: -14 },
    start: 0.28,
    end: 0.64,
  },
];

function PartCard({
  part,
  index,
  progress,
  simple,
}: {
  part: Part;
  index: number;
  progress: MotionValue<number>;
  simple: boolean;
}) {
  const { start, end, from } = part;
  const Icon = part.icon;
  const opacity = useTransform(progress, [start, start + (end - start) * 0.35, end], [0, 0.9, 1]);
  const x = useTransform(progress, [start, end], [simple ? 0 : from.x, 0]);
  const y = useTransform(progress, [start, end], [simple ? 28 : from.y, 0]);
  const rotateX = useTransform(progress, [start, end], [from.rotX, 0]);
  const rotateY = useTransform(progress, [start, end], [from.rotY, 0]);
  const rotateZ = useTransform(progress, [start, end], [from.rotZ, 0]);
  const z = useTransform(progress, [start, end], [340, 0]);
  const filter = useTransform(progress, [start, end], ["blur(10px)", "blur(0px)"]);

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
        filter,
        transformStyle: "preserve-3d" as const,
      };

  return (
    <motion.div style={style} className={`relative rounded-2xl ${part.aura}`}>
      <div className="relative z-10 h-full rounded-2xl bg-card p-6 card-elevated">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl hairline-gold bg-secondary/70">
          <Icon className="h-4.5 w-4.5 text-highlight" />
        </span>
        <span className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-lux">
        {part.title}
      </p>
      <ul className="mt-3 space-y-1.5">
        {part.lines.map((line) => (
          <li key={line} className="text-sm leading-snug text-muted-foreground">
            {line}
          </li>
        ))}
        </ul>
      </div>
    </motion.div>
  );
}

/** Loads the PDF only near the viewport and shows a page-shaped skeleton meanwhile. */
function ResumeSheetViewer() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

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
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[34rem] w-full bg-secondary">
      {load ? (
        <iframe
          src={`${RESUME_URL}#view=FitH`}
          title="Viren Padarthi resume"
          loading="lazy"
          onLoad={() => setReady(true)}
          className={`h-full w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
      {ready ? null : (
        <div className="absolute inset-0">
          <PdfSkeleton />
        </div>
      )}
    </div>
  );
}

export function ResumeAssembly() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const simple = !!reduced;
  const [pct, setPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const progress = useTransform(scrollYProgress, [0, 0.72, 1], [0, 1, 1]);
  useMotionValueEvent(progress, "change", (v) => setPct(Math.round(v * 100)));

  const chassisOpacity = useTransform(progress, [0, 0.12], [0, 1]);
  const chassisRotX = useTransform(progress, [0, 0.7], [26, 0]);
  const chassisScale = useTransform(progress, [0, 0.7], [0.82, 1]);
  const chassisY = useTransform(progress, [0, 0.7], [simple ? 40 : 120, 0]);
  const railScale = useTransform(progress, [0.05, 0.85], [0, 1]);
  const sheetOpacity = useTransform(progress, [0.62, 0.92], [0, 1]);
  const sheetY = useTransform(progress, [0.62, 0.92], [simple ? 24 : 60, 0]);
  const glowOpacity = useTransform(progress, [0.35, 0.95], [0, 0.55]);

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
      className="relative overflow-hidden border-t border-border px-6 py-24 md:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "var(--gradient-lux)", opacity: 0.5 }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 rule-lux" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lux">
                Resume, assembled
              </p>
            </div>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              Every part docks into <span className="text-lux">one document.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Scroll — education, products, stack and leadership fly in and lock onto the chassis
              until the full resume exists.
            </p>
          </div>

          <div className="rounded-2xl hairline-gold bg-card/70 px-5 py-4 text-right backdrop-blur">
            <p className="font-mono text-3xl font-semibold tabular-nums text-foreground">
              {String(Math.min(pct, 100)).padStart(3, "0")}%
            </p>
            <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Assembly complete
            </p>
          </div>
        </div>

        <div className="mt-16" style={simple ? undefined : { perspective: 1400 }}>
          <motion.div
            style={chassisStyle}
            className="relative overflow-hidden rounded-[2rem] hairline-gold bg-secondary/40 p-6 sm:p-10"
          >
            {!simple && (
              <motion.div
                aria-hidden
                style={{ opacity: glowOpacity }}
                className="pointer-events-none absolute -inset-x-10 -top-16 h-56 gradient-lux blur-3xl"
              />
            )}

            <div className="relative grid gap-5 sm:grid-cols-2">
              {PARTS.map((part, i) => (
                <PartCard
                  key={part.title}
                  part={part}
                  index={i}
                  progress={progress}
                  simple={simple}
                />
              ))}
            </div>

            <div className="relative mt-10 h-[3px] w-full overflow-hidden rounded-full bg-border">
              <motion.div
                aria-hidden
                style={{ scaleX: railScale }}
                className="h-full w-full origin-left gradient-lux"
              />
            </div>

            <motion.div
              style={{ opacity: sheetOpacity, y: sheetY }}
              className="relative mt-10 overflow-hidden rounded-3xl card-elevated glow-gold"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card/70 px-6 py-5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl hairline-gold bg-secondary/70">
                    <FileText className="h-4.5 w-4.5 text-highlight" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Viren Padarthi — Resume.pdf
                    </p>
                    <p className="text-xs text-muted-foreground">Fully assembled · live preview</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full hairline-gold px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open
                  </a>
                  <a
                    href={RESUME_URL}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-18px_var(--color-ember)]"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
              </div>
              <ResumeSheetViewer />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ResumeAssembly;
