// Themes bundle colours and fonts. The site has one light and one dark theme,
// switched from the header; the tweaks panel picks which theme fills each slot
// and can override its fonts or accent.

export type DisplayFont = { id: string; label: string; var: string; weight: number; tracking: string; leading: string; upper?: boolean };
export type BodyFont = { id: string; label: string; var: string };
export type Mode = "light" | "dark";
export type Theme = { id: string; label: string; mode: Mode; bg: string; fg: string; muted: string; accent: string; display: string; body: string };

export const displayFonts: DisplayFont[] = [
  { id: "bricolage", label: "Bricolage Grotesque", var: "--f-bricolage", weight: 700, tracking: "-0.05em", leading: "0.88" },
  { id: "syne", label: "Syne", var: "--f-syne", weight: 800, tracking: "-0.04em", leading: "0.9" },
  { id: "unbounded", label: "Unbounded", var: "--f-unbounded", weight: 600, tracking: "-0.04em", leading: "0.95" },
  { id: "anton", label: "Anton (condensed)", var: "--f-anton", weight: 400, tracking: "-0.01em", leading: "0.92", upper: true },
  { id: "space", label: "Space Grotesk", var: "--f-space", weight: 600, tracking: "-0.05em", leading: "0.9" },
  { id: "fraunces", label: "Fraunces (serif)", var: "--f-fraunces", weight: 400, tracking: "-0.04em", leading: "0.92" },
  { id: "dmserif", label: "DM Serif Display", var: "--f-dmserif", weight: 400, tracking: "-0.03em", leading: "0.92" },
  { id: "instrument", label: "Instrument Serif", var: "--f-instrument", weight: 400, tracking: "-0.02em", leading: "0.9" },
  { id: "archivo", label: "Archivo Black", var: "--f-archivo", weight: 400, tracking: "-0.04em", leading: "0.9" },
  { id: "bebas", label: "Bebas Neue (condensed)", var: "--f-bebas", weight: 400, tracking: "0em", leading: "0.88", upper: true },
  { id: "intertight", label: "Inter Tight", var: "--f-intertight", weight: 700, tracking: "-0.06em", leading: "0.88" },
  { id: "familjen", label: "Familjen Grotesk", var: "--f-familjen", weight: 600, tracking: "-0.05em", leading: "0.9" },
  { id: "darker", label: "Darker Grotesque", var: "--f-darker", weight: 800, tracking: "-0.03em", leading: "0.8" },
  { id: "outfit", label: "Outfit", var: "--f-outfit", weight: 600, tracking: "-0.05em", leading: "0.9" },
  { id: "sora", label: "Sora", var: "--f-sora", weight: 600, tracking: "-0.06em", leading: "0.92" },
  { id: "rubikmono", label: "Rubik Mono One", var: "--f-rubikmono", weight: 400, tracking: "-0.04em", leading: "0.95", upper: true },
  { id: "playfair", label: "Playfair Display (serif)", var: "--f-playfair", weight: 500, tracking: "-0.03em", leading: "0.92" },
  { id: "cormorant", label: "Cormorant Garamond (serif)", var: "--f-cormorant", weight: 500, tracking: "-0.03em", leading: "0.88" },
  { id: "gloock", label: "Gloock (serif)", var: "--f-gloock", weight: 400, tracking: "-0.03em", leading: "0.92" },
  { id: "youngserif", label: "Young Serif", var: "--f-youngserif", weight: 400, tracking: "-0.04em", leading: "0.95" },
  { id: "italiana", label: "Italiana (thin serif)", var: "--f-italiana", weight: 400, tracking: "-0.01em", leading: "0.95" },
];

export const bodyFonts: BodyFont[] = [
  { id: "dmsans", label: "DM Sans", var: "--f-dmsans" },
  { id: "inter", label: "Inter", var: "--f-inter" },
  { id: "manrope", label: "Manrope", var: "--f-manrope" },
  { id: "space", label: "Space Grotesk", var: "--f-space" },
  { id: "mono", label: "JetBrains Mono", var: "--f-mono" },
  { id: "geist", label: "Geist", var: "--f-geist" },
  { id: "outfit", label: "Outfit", var: "--f-outfit" },
  { id: "sora", label: "Sora", var: "--f-sora" },
  { id: "jakarta", label: "Plus Jakarta Sans", var: "--f-jakarta" },
  { id: "plex", label: "IBM Plex Sans", var: "--f-plex" },
  { id: "worksans", label: "Work Sans", var: "--f-worksans" },
  { id: "lexend", label: "Lexend", var: "--f-lexend" },
  { id: "chivo", label: "Chivo", var: "--f-chivo" },
  { id: "spacemono", label: "Space Mono", var: "--f-spacemono" },
];

export const themes: Theme[] = [
  // Light
  { id: "sage", label: "Sage", mode: "light", bg: "#dfe5d6", fg: "#1c2419", muted: "#6c7865", accent: "#d94f30", display: "bricolage", body: "dmsans" },
  { id: "paper", label: "Paper", mode: "light", bg: "#efeae0", fg: "#141414", muted: "#6f6a62", accent: "#ff4d1a", display: "fraunces", body: "outfit" },
  { id: "butter", label: "Butter", mode: "light", bg: "#fbf3d0", fg: "#1d1a10", muted: "#7a7256", accent: "#3f51ff", display: "archivo", body: "worksans" },
  { id: "blush", label: "Blush", mode: "light", bg: "#f6e3e0", fg: "#2b1716", muted: "#8f6f6b", accent: "#c2185b", display: "playfair", body: "jakarta" },
  { id: "sky", label: "Sky", mode: "light", bg: "#dbe8f5", fg: "#0f1d2e", muted: "#5f7286", accent: "#ff5a36", display: "sora", body: "sora" },
  { id: "sand", label: "Sand", mode: "light", bg: "#e8dcc8", fg: "#2a2118", muted: "#7d6f5e", accent: "#b8481f", display: "youngserif", body: "manrope" },
  { id: "white", label: "Gallery white", mode: "light", bg: "#fafafa", fg: "#0a0a0a", muted: "#737373", accent: "#2b59ff", display: "intertight", body: "geist" },
  // Dark
  { id: "sage-night", label: "Sage night", mode: "dark", bg: "#141a13", fg: "#e4ead9", muted: "#8a9581", accent: "#e8734f", display: "bricolage", body: "dmsans" },
  { id: "midnight", label: "Midnight", mode: "dark", bg: "#0a0e1a", fg: "#e8ecf5", muted: "#7f8799", accent: "#7cc6ff", display: "unbounded", body: "geist" },
  { id: "ink", label: "Ink & lime", mode: "dark", bg: "#0b0b0c", fg: "#f2efe9", muted: "#8d8a84", accent: "#d9ff3f", display: "instrument", body: "inter" },
  { id: "forest", label: "Forest", mode: "dark", bg: "#0e1510", fg: "#e7ede4", muted: "#7f8c80", accent: "#f2c94c", display: "familjen", body: "chivo" },
  { id: "matcha", label: "Matcha", mode: "dark", bg: "#1d2a1a", fg: "#e9f0d8", muted: "#8a9a7a", accent: "#a6e22e", display: "fraunces", body: "outfit" },
  { id: "espresso", label: "Espresso", mode: "dark", bg: "#1e1612", fg: "#efe4d6", muted: "#9b8a7a", accent: "#e8a75a", display: "cormorant", body: "plex" },
  { id: "plum", label: "Plum", mode: "dark", bg: "#1a1420", fg: "#f1e9ff", muted: "#9c8fb0", accent: "#ff7ab6", display: "syne", body: "manrope" },
  { id: "slate", label: "Slate", mode: "dark", bg: "#1c1f24", fg: "#e6e8eb", muted: "#878d96", accent: "#ff6b4a", display: "space", body: "space" },
  { id: "oxblood", label: "Oxblood", mode: "dark", bg: "#2a0b0e", fg: "#f6e6e1", muted: "#b08a86", accent: "#ff9e7a", display: "gloock", body: "lexend" },
  { id: "cobalt", label: "Cobalt", mode: "dark", bg: "#1f3fd1", fg: "#f2f2ee", muted: "#a9b6f0", accent: "#ffd23f", display: "anton", body: "dmsans" },
  { id: "terracotta", label: "Terracotta", mode: "dark", bg: "#c4572e", fg: "#fbefe3", muted: "#f1c7ac", accent: "#1f1a17", display: "darker", body: "worksans" },
  { id: "terminal", label: "Terminal", mode: "dark", bg: "#050805", fg: "#c8ffc8", muted: "#5d8a5d", accent: "#39ff6a", display: "rubikmono", body: "spacemono" },
];

/** Per-theme overrides set from the tweaks panel. */
export type Override = { display?: string; body?: string; accent?: string };

/** The scroll-drawn line that winds down the page after the hero. */
export type PathShape = "wave" | "loops" | "scribble" | "zigzag" | "straight";
export type PathSettings = {
  show: boolean;
  shape: PathShape;
  center: number; // horizontal centre, % of page width
  amplitude: number; // how far it swings, % of page width
  turns: number; // swings or loops over the whole page
  width: number; // stroke width, px
  color: "accent" | "fg" | "muted";
  opacity: number; // 0 to 1
  lead: number; // where the tip sits in the viewport, 0 top to 1 bottom
  layer: "behind" | "front";
};

export const defaultPath: PathSettings = {
  show: true,
  shape: "loops",
  center: 50,
  amplitude: 36,
  turns: 2.5,
  width: 14,
  color: "accent",
  opacity: 1,
  lead: 0.45,
  layer: "behind",
};

export type Tweaks = {
  mode?: Mode; // unset = follow the OS setting
  light: string;
  dark: string;
  overrides: Record<string, Override>;
  introSpeed: number;
  path: PathSettings;
};

export const defaultTweaks: Tweaks = { light: "paper", dark: "matcha", overrides: {}, introSpeed: 1, path: defaultPath };

export const STORAGE_KEY = "portfolio-tweaks-v2";

const systemMode = (): Mode =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const activeMode = (t: Tweaks): Mode => t.mode ?? systemMode();

/** The theme in use right now, with any overrides merged in. */
export function resolveTheme(t: Tweaks): Theme {
  const id = activeMode(t) === "dark" ? t.dark : t.light;
  const base = themes.find((x) => x.id === id) ?? themes[0];
  const o = t.overrides[base.id] ?? {};
  return { ...base, ...Object.fromEntries(Object.entries(o).filter(([, v]) => v)) };
}

/** Writes the active theme onto <html> as CSS variables. */
export function applyTweaks(t: Tweaks) {
  const th = resolveTheme(t);
  const d = displayFonts.find((f) => f.id === th.display) ?? displayFonts[0];
  const b = bodyFonts.find((f) => f.id === th.body) ?? bodyFonts[0];
  const root = document.documentElement;
  const s = root.style;
  s.setProperty("--font-display", `var(${d.var})`);
  s.setProperty("--display-weight", String(d.weight));
  s.setProperty("--display-tracking", d.tracking);
  s.setProperty("--display-leading", d.leading);
  s.setProperty("--display-case", d.upper ? "uppercase" : "none");
  s.setProperty("--font-body", `var(${b.var})`);
  s.setProperty("--bg", th.bg);
  s.setProperty("--fg", th.fg);
  s.setProperty("--muted", th.muted);
  s.setProperty("--accent", th.accent);
  s.colorScheme = th.mode;
  root.dataset.mode = th.mode;
  root.dataset.introSpeed = String(t.introSpeed);
}

// A tiny store so the header toggle and the panel stay in sync.
const listeners = new Set<() => void>();
let current: Tweaks | null = null;

export function getTweaks(): Tweaks {
  if (current) return current;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    // The Tweaks panel is gone: only the light/dark choice is remembered.
    current = saved?.mode ? { ...defaultTweaks, mode: saved.mode } : defaultTweaks;
  } catch {
    current = defaultTweaks;
  }
  return current!;
}

export const getServerTweaks = () => defaultTweaks;

export function setTweaks(next: Tweaks) {
  current = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  applyTweaks(next);
  listeners.forEach((l) => l());
}

export function subscribeTweaks(cb: () => void) {
  listeners.add(cb);
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const onOs = () => {
    if (!getTweaks().mode) {
      applyTweaks(getTweaks());
      cb();
    }
  };
  mql.addEventListener("change", onOs);
  return () => {
    listeners.delete(cb);
    mql.removeEventListener("change", onOs);
  };
}

/** Inline script for <head>: applies the saved theme before first paint. */
export const tweaksBootScript = `(function(){try{var T=${JSON.stringify(themes)},D=${JSON.stringify(displayFonts)},B=${JSON.stringify(bodyFonts)},def=${JSON.stringify(defaultTweaks)};var sv=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}");var t=Object.assign({},def,sv&&sv.mode?{mode:sv.mode}:{});var m=t.mode||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var id=m==="dark"?t.dark:t.light;var th=T.find(function(x){return x.id===id})||T[0];var o=(t.overrides||{})[th.id]||{};var dId=o.display||th.display,bId=o.body||th.body;var d=D.find(function(f){return f.id===dId})||D[0],b=B.find(function(f){return f.id===bId})||B[0],r=document.documentElement,s=r.style;s.setProperty("--font-display","var("+d.var+")");s.setProperty("--display-weight",d.weight);s.setProperty("--display-tracking",d.tracking);s.setProperty("--display-leading",d.leading);s.setProperty("--display-case",d.upper?"uppercase":"none");s.setProperty("--font-body","var("+b.var+")");s.setProperty("--bg",th.bg);s.setProperty("--fg",th.fg);s.setProperty("--muted",th.muted);s.setProperty("--accent",o.accent||th.accent);s.colorScheme=th.mode;r.dataset.mode=th.mode;r.dataset.introSpeed=t.introSpeed||1}catch(e){}})();`;
