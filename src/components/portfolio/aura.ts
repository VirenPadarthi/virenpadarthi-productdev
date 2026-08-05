/** Emissive edge treatments for cards — cycled in a deliberately non-uniform order. */
const AURAS = [
  "aura aura-amber",
  "aura aura-sea",
  "aura aura-rose",
  "aura aura-violet",
  "aura aura-jade",
  "aura aura-steel",
  "aura aura-amber",
  "aura aura-violet",
  "aura aura-sea",
] as const;

export function auraFor(index: number) {
  return AURAS[((index % AURAS.length) + AURAS.length) % AURAS.length];
}

/** Staggered breathing so neighbouring cards never pulse in sync. */
export function auraDelay(index: number) {
  return { "--aura-delay": `${((index * 1.37) % 4).toFixed(2)}s` } as React.CSSProperties;
}
