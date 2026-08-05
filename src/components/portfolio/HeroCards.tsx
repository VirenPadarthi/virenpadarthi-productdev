import { motion } from "motion/react";
import { ArrowUpRight, Cpu, Rocket, Sparkles, Wrench } from "lucide-react";

const CARDS = [
  {
    label: "Products shipped",
    value: "4 Builds",
    note: "Schooler · Who's Dat! · FlyBack · TAXXY",
    icon: Rocket,
    aura: "aura",
    href: "#projects",
  },
  {
    label: "Live in the wild",
    value: "2 Live",
    note: "Real users, real feedback loops",
    icon: Sparkles,
    aura: "aura aura-rose",
    href: "#projects",
  },
  {
    label: "Core stack",
    value: "AI + Web",
    note: "React · TypeScript · Supabase · LLMs",
    icon: Cpu,
    aura: "aura aura-sea",
    href: "#skills",
  },
  {
    label: "How I work",
    value: "MVP Speed",
    note: "Design, build and ship in weeks",
    icon: Wrench,
    aura: "aura aura-steel",
    href: "#about",
  },
];

export function HeroCards() {
  return (
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CARDS.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.a
            key={card.label}
            href={card.href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ "--aura-delay": `${(i * 1.31).toFixed(2)}s` } as Record<string, string>}
            className={`group relative block rounded-2xl ${card.aura}`}
          >
            <motion.div
              animate={{ y: [0, -3.5, 0, 3.5, 0] }}
              transition={{
                duration: 6 + i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.45,
              }}
              className="relative z-10 h-full rounded-2xl bg-card p-5 card-elevated"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl hairline-gold bg-secondary/70">
                  <Icon className="h-4 w-4 text-highlight" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
              <p className="mt-5 text-2xl font-semibold tracking-tight text-lux">{card.value}</p>
              <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                {card.label}
              </p>
              <p className="mt-3 text-sm leading-snug text-muted-foreground">{card.note}</p>
            </motion.div>
          </motion.a>
        );
      })}
    </div>
  );
}

export default HeroCards;
