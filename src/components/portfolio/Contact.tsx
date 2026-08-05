import { ArrowUpRight } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL } from "./data";
import { GithubIcon, GmailIcon, LinkedinIcon, PdfIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

const LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: GmailIcon, note: EMAIL },
  { label: "GitHub", href: GITHUB, icon: GithubIcon, note: "VirenPadarthi" },
  { label: "LinkedIn", href: LINKEDIN, icon: LinkedinIcon, note: "viren-padarthi" },
  { label: "Resume", href: RESUME_URL, icon: PdfIcon, note: "PDF download" },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border relative overflow-hidden bg-primary px-6 py-32 md:py-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          background:
            "radial-gradient(46rem 30rem at 12% 0%, color-mix(in oklab, var(--rose-gold) 22%, transparent), transparent 70%), radial-gradient(40rem 28rem at 92% 90%, color-mix(in oklab, var(--sea-green) 16%, transparent), transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highlight">
            Contact
          </p>
          <h2 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.03] text-primary-foreground sm:text-7xl md:text-8xl">
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className="mt-8 max-w-[42ch] text-lg leading-relaxed text-primary-foreground/70">
            Open to Software, Product and AI Engineering{"\u00a0"}internships
            {"\n"}
            Always up for a conversation for products worth hailing.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link, i) => (
            <Reveal key={link.label} delay={i * 0.06}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col justify-between rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-highlight/60 hover:bg-primary-foreground/10"
              >
                <link.icon className="h-7 w-7" />
                <div className="mt-10">
                  <div className="flex items-center gap-2 text-lg font-medium text-primary-foreground">
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1 truncate text-sm text-primary-foreground/60">{link.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary px-6 pb-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-primary-foreground/10 pt-8 text-sm text-primary-foreground/50">
        <a
          href="#top"
          className="transition-colors duration-300 hover:text-primary-foreground"
        >
          Designed and Built by Viren Padarthi.
        </a>
        <div className="flex items-center gap-4">
          <a
            href="/connect"
            className="transition-colors duration-300 hover:text-primary-foreground"
          >
            Connect an AI assistant
          </a>
          <span className="hidden sm:inline">·</span>
          <p>© 2026</p>
        </div>
      </div>
    </footer>
  );
}
