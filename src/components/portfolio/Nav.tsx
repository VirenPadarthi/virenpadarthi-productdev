import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./data";
import { cn } from "@/lib/utils";

const NAV_AURAS = ["aura-rose", "aura-amber", "aura-steel", "aura-seagreen", "aura-pink"] as const;


export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-card/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.04em] text-foreground transition-colors hover:text-highlight"
        >
          VP
        </a>

        <div className="hidden items-center gap-3 md:flex">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                el.style.setProperty("--mx", `${px * 100}%`);
                el.style.setProperty("--my", `${py * 100}%`);
                el.style.setProperty("--ry", `${(px - 0.5) * 16}deg`);
                el.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.setProperty("--rx", "0deg");
                el.style.setProperty("--ry", "0deg");
                el.style.setProperty("--mx", "50%");
                el.style.setProperty("--my", "50%");
              }}
              className={cn(
                "relative rounded-full bg-card/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur hover:text-foreground aura aura-soft tilt-card",
                NAV_AURAS[i % NAV_AURAS.length],
              )}
              style={{ "--aura-delay": `${((i * 1.23) % 4).toFixed(2)}s` } as React.CSSProperties}
            >
              <span className="pill-sheen" aria-hidden />
              <span className="relative z-[1]">{link.label}</span>
            </a>
          ))}
        </div>



        <a
          href="#contact"
          className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
        >
          Get in touch
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-border bg-card px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
