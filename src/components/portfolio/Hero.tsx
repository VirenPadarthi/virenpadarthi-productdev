import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { RESUME_URL } from "./data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88svh] items-center px-6 pb-20 pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">
          <p className="text-sm font-medium text-muted-foreground">
            Viren Padarthi <span className="mx-2 text-highlight">·</span> Computer and Information Sciences at the University of Kansas
          </p>

          <h1 className="mt-8 text-[2.75rem] font-semibold leading-[1.02] text-foreground sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            I design and build useful digital products.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I focus on business systems, product design, AI-enabled workflows and software testing, taking ideas from an early sketch to a working prototype.
          </p>

          <p className="mt-5 flex items-start gap-2 text-sm font-medium text-foreground">
            <span className="mt-[0.45rem] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
            Seeking a Summer 2027 internship in product, business systems or technical project management
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground/90"
            >
              View projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-highlight hover:bg-secondary"
            >
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground md:block"
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  );
}
