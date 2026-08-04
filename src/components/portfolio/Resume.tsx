import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Download, FileText } from "lucide-react";
import { RESUME_URL } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

const STATS = [
  { value: 4, suffix: "", label: "Products designed & built" },
  { value: 2, suffix: "", label: "Live Products " },
  { value: 20, suffix: "+", label: "Tools & technologies used" },
  { value: 2027, suffix: "", label: "", raw: true },
];

function Counter({ value, suffix, raw, label }: { value: number; suffix?: string; raw?: boolean | undefined; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (raw) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const total = 48;
    const id = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / total, 3);
      setDisplay(Math.round(value * progress));
      if (frame >= total) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [inView, value, raw]);

  return (
    <span ref={ref}>
      {label ? display : ""}
      {label ? suffix : ""}
    </span>
  );
}

export function Resume() {
  return (
    <section id="resume" className="border-t border-border px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Resume"
          title="The one-page version."
          description="Education, skills, current projects and leadership experience — all in a single PDF."
        />

        <Reveal className="mt-14">
          <ProductStats />
        </Reveal>

        <Reveal delay={0.08} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {SIDE_STATS.map((s) => (
              <div key={s.label} className="rounded-3xl p-7 card-elevated">
                <p className="text-4xl font-semibold tracking-tight text-foreground">
                  <Counter value={s.value} suffix={s.suffix} label={s.label} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>


        <Reveal delay={0.1} className="mt-8">
          <div className="overflow-hidden rounded-3xl card-elevated">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-highlight" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Viren Padarthi — Resume.pdf
                  </p>
                  <p className="text-xs text-muted-foreground">Updated 2026</p>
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
            <object
              data={RESUME_URL}
              type="application/pdf"
              className="h-[36rem] w-full bg-secondary"
              aria-label="Resume preview"
            >
              <div className="flex h-full items-center justify-center p-10 text-center text-sm text-muted-foreground">
                Your browser can&apos;t display the PDF inline —{" "}
                <a href={RESUME_URL} className="ml-1 text-highlight underline">
                  download it instead
                </a>
                .
              </div>
            </object>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
