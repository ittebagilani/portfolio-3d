// Card colours for the project cards and case-study pages. Each card reads
// var(--card-<slug>) with its colour from content/projects.ts as the fallback,
// so the small colour panel can override them without touching the content.
// Text on a card (--ink-<slug>) flips between cream and near-black by contrast.

export const CARD_KEY = "portfolio-card-colours";
export const INK_LIGHT = "#f7f2e8";
export const INK_DARK = "#111111";

export type CardColours = Record<string, string>;

export const cardVar = (slug: string, fallback: string) => `var(--card-${slug}, ${fallback})`;
export const inkVar = (slug: string, colour: string) => `var(--ink-${slug}, ${inkFor(colour)})`;

export function inkFor(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return INK_LIGHT;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.35 ? INK_DARK : INK_LIGHT;
}

export function applyCardColours(c: CardColours) {
  const s = document.documentElement.style;
  for (const [slug, hex] of Object.entries(c)) {
    s.setProperty(`--card-${slug}`, hex);
    s.setProperty(`--ink-${slug}`, inkFor(hex));
  }
}

export function clearCardColours(slugs: string[]) {
  const s = document.documentElement.style;
  for (const slug of slugs) {
    s.removeProperty(`--card-${slug}`);
    s.removeProperty(`--ink-${slug}`);
  }
}

export function loadCardColours(): CardColours {
  try {
    return JSON.parse(localStorage.getItem(CARD_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

// Runs in <head> before paint: whether the intro was already seen (the preloader plays on a visitor's first visit only).
export const bootScript = `(function(){try{var r=document.documentElement;if(localStorage.getItem("intro-seen"))r.dataset.introSeen="1";}catch(e){}})();`;
