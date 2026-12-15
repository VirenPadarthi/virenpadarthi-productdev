import { Link } from "@tanstack/react-router";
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
    <section id="contact" className="border-t border-border bg-primary px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-highlight">Contact</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary-foreground sm:text-6xl">
            Get in touch.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            I’m open to software, product and AI engineering internships. If you’re working on an interesting product, I’d like to hear about it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link, i) => (
            <Reveal key={link.label} delay={i * 0.04}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group block h-full rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 transition-colors hover:border-primary-foreground/35 hover:bg-primary-foreground/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <link.icon className="h-7 w-7" />
                  <ArrowUpRight className="h-4 w-4 text-primary-foreground/50 transition-colors group-hover:text-primary-foreground" />
                </div>
                <p className="mt-6 font-medium text-primary-foreground">{link.label}</p>
                <p className="mt-1 truncate text-sm text-primary-foreground/60">{link.note}</p>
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
    <footer className="border-t border-border bg-background px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <a href="#top" className="transition-colors hover:text-foreground">
          Viren Padarthi
        </a>
        <div className="flex items-center gap-4">
          <Link to="/connect" className="transition-colors hover:text-foreground">
            Connect an AI assistant
          </Link>
          <span aria-hidden="true">·</span>
          <p>© 2026</p>
        </div>
      </div>
    </footer>
  );
}
