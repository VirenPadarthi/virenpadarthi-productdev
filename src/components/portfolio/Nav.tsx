import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./data";
import { cn } from "@/lib/utils";

const NAV_AURAS = ["aura-rose", "aura-amber", "aura-steel", "aura-seagreen", "aura-pink"] as const;

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6, 1] },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-card/95 shadow-[0_10px_40px_-32px_oklch(0.2_0_0/0.5)] backdrop-blur-xl supports-[backdrop-filter]:bg-card/80"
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

        <div className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((link, i) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                onMouseMove={(e) => {
                  const el = e.currentTarget;
                  const r = el.getBoundingClientRect();
                  const px = (e.clientX - r.left) / r.width;
                  const py = (e.clientY - r.top) / r.height;
                  el.style.setProperty("--mx", `${px * 100}%`);
                  el.style.setProperty("--my", `${py * 100}%`);
                  el.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
                  el.style.setProperty("--rx", `${(0.5 - py) * 9}deg`);
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.setProperty("--rx", "0deg");
                  el.style.setProperty("--ry", "0deg");
                  el.style.setProperty("--mx", "50%");
                  el.style.setProperty("--my", "50%");
                }}
                className={cn(
                  "relative rounded-full bg-card/70 px-4 py-2 text-sm backdrop-blur aura aura-soft tilt-card nav-underline",
                  NAV_AURAS[i % NAV_AURAS.length],
                  isActive
                    ? "text-foreground font-medium is-active"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={{ "--aura-delay": `${((i * 1.23) % 4).toFixed(2)}s` } as React.CSSProperties}
              >
                <span className="pill-sheen" aria-hidden />
                <span className="relative z-[1]">{link.label}</span>
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-20px_var(--color-ember)] md:inline-flex"
        >
          Get in touch
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-highlight md:hidden"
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
                className={cn(
                  "rounded-xl px-3 py-3.5 text-base transition-colors",
                  active === link.href.replace("#", "")
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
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
