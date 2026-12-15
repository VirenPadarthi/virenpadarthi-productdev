import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { RESUME_URL } from "./data";
import { PdfSkeleton } from "./ResumeSkeleton";
import { Reveal, SectionHeading } from "./Reveal";

function ResumeSheetViewer() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[70vh] min-h-[32rem] max-h-[54rem] w-full bg-secondary">
      {load ? (
        <iframe
          src={`${RESUME_URL}#view=FitH`}
          title="Viren Padarthi resume"
          loading="lazy"
          onLoad={() => setReady(true)}
          className={`h-full w-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
      {!ready ? (
        <div className="absolute inset-0">
          <PdfSkeleton />
        </div>
      ) : null}
    </div>
  );
}

export function Resume() {
  return (
    <section id="resume" className="border-t border-border px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Resume"
            title="Experience, projects and education."
            description="The same details, collected in a downloadable PDF."
          />
          <Reveal delay={0.05}>
            <div className="flex flex-wrap gap-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-highlight hover:bg-secondary"
              >
                <ExternalLink className="h-4 w-4" />
                Open PDF
              </a>
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground/90"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <FileText className="h-4 w-4 text-highlight" />
              <p className="text-sm font-medium text-foreground">Viren Padarthi — Resume</p>
            </div>
            <ResumeSheetViewer />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
