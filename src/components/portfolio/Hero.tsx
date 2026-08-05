import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { RESUME_URL, EMAIL } from "./data";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-drift absolute inset-0" />
        <motion.div
          className="absolute -left-32 top-[-10%] h-[42rem] w-[42rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--metal-pink) 24%, transparent), transparent 70%)",
            x: pointer.x * -16,
            y: pointer.y * -12,
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-40 bottom-[-20%] h-[38rem] w-[38rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--royal-blue) 18%, transparent), transparent 70%)",
            x: pointer.x * 18,
            y: pointer.y * 14,
          }}
          animate={{ scale: [1.04, 1, 1.04] }}
          transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-success" />
          FOR; INTERNSHIPS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-[19ch] text-[3.3rem] font-semibold leading-[1.0] text-foreground sm:text-7xl md:text-[5.25rem] lg:text-[6.3rem]"
        >
          Building AI Products <span className="text-lux">That Solve Real Problems.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 max-w-xl text-base font-medium leading-relaxed text-foreground sm:text-lg"
        >
          Computer Science Student at the University of Kansas
          <br />
          <span className="text-muted-foreground">
            AI Product Builder <span className="text-highlight">•</span> Rapid MVP Creator
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-[46ch] text-lg leading-relaxed text-muted-foreground"
        >
          I turn ambitious product ideas into working applications through rapid prototyping,
          thoughtful design and modern AI workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_26px_56px_-18px_var(--color-ember)]"
          >
            View Projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center gap-2 rounded-full hairline-gold bg-card px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-highlight"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground md:block"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
