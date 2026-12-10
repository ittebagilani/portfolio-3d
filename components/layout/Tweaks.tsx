"use client";

import { useEffect, useState } from "react";
import { useTweaks } from "@/lib/useTweaks";
import {
  activeMode,
  bodyFonts,
  defaultTweaks,
  displayFonts,
  resolveTheme,
  setTweaks,
  themes,
  type Mode,
  type Override,
  type PathSettings,
  type Theme,
} from "@/lib/tweaks";

const label = "mb-2 block text-[11px] uppercase tracking-[0.16em] opacity-60";
const select = "w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm outline-none focus:border-white/40";
const fontVar = (id: string, list: { id: string; var: string }[]) =>
  `var(${list.find((f) => f.id === id)?.var ?? list[0].var})`;

/**
 * Floating panel for choosing the light and dark themes (each bundles
 * colours and fonts) and fine-tuning the active one. Saved in localStorage;
 * "Copy settings" puts the choices on the clipboard to make them the default.
 */
export default function Tweaks() {
  const t = useTweaks();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only values below
  useEffect(() => setMounted(true), []);

  const mode = mounted ? activeMode(t) : "light";
  const theme = mounted ? resolveTheme(t) : themes[0];
  const baseId = mode === "dark" ? t.dark : t.light;

  const setOverride = (patch: Override) =>
    setTweaks({ ...t, overrides: { ...t.overrides, [baseId]: { ...t.overrides[baseId], ...patch } } });

  const setPath = (patch: Partial<PathSettings>) => setTweaks({ ...t, path: { ...t.path, ...patch } });
  const range = (key: keyof PathSettings, text: string, min: number, max: number, step: number, unit = "") => (
    <label className="mb-3 block">
      <span className={label}>
        {text}: {String(t.path[key])}
        {unit}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number(t.path[key])}
        onChange={(e) => setPath({ [key]: Number(e.target.value) } as Partial<PathSettings>)}
        className="w-full accent-white"
      />
    </label>
  );

  const copy = async () => {
    const pick = (id: string) => {
      const th = themes.find((x) => x.id === id)!;
      const o = t.overrides[id] ?? {};
      const d = displayFonts.find((f) => f.id === (o.display ?? th.display))?.label;
      const b = bodyFonts.find((f) => f.id === (o.body ?? th.body))?.label;
      return `${th.label} (${d} + ${b}${o.accent ? `, accent ${o.accent}` : ""})`;
    };
    await navigator.clipboard.writeText(
      `Light: ${pick(t.light)}\nDark: ${pick(t.dark)}\nIntro length: ${t.introSpeed}x\nScroll line: ${t.path.show ? `${t.path.shape}, ${t.path.turns} turns, ${t.path.width}px, ${t.path.color}` : "off"}\n\n${JSON.stringify(t)}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const themeGrid = (m: Mode) => (
    <div className="grid grid-cols-2 gap-2">
      {themes
        .filter((x) => x.mode === m)
        .map((x: Theme) => {
          const selected = (m === "dark" ? t.dark : t.light) === x.id;
          return (
            <button
              key={x.id}
              onClick={() => setTweaks({ ...t, [m]: x.id, mode: m })}
              className={`overflow-hidden rounded-lg border text-left ${selected ? "border-white" : "border-white/10 hover:border-white/40"}`}
            >
              <span className="flex items-end justify-between px-2.5 pb-2 pt-3" style={{ background: x.bg, color: x.fg }}>
                <span style={{ fontFamily: fontVar(x.display, displayFonts) }} className="text-xl leading-none">
                  Aa
                </span>
                <span className="h-3 w-3 rounded-full" style={{ background: x.accent }} />
              </span>
              <span className="block px-2.5 py-1.5 text-[11px]">{x.label}</span>
            </button>
          );
        })}
    </div>
  );

  return (
    <div className="fixed bottom-5 left-5 z-[80] font-[family-name:var(--f-dmsans)] text-[#f4f4f4]">
      {open && (
        <div
          data-lenis-prevent
          className="mb-3 max-h-[78vh] w-[320px] overflow-y-auto rounded-2xl border border-white/10 bg-[#111]/95 p-5 shadow-2xl backdrop-blur"
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium">Tweaks</p>
            <button onClick={() => setOpen(false)} className="text-xs opacity-60 hover:opacity-100" aria-label="Close tweaks">
              Close
            </button>
          </div>

          <div className="mb-6">
            <span className={label}>Mode</span>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-white/5 p-1 text-xs">
              {(["light", "dark", undefined] as const).map((m) => (
                <button
                  key={m ?? "system"}
                  onClick={() => setTweaks({ ...t, mode: m })}
                  className={`rounded-md py-1.5 capitalize ${t.mode === m ? "bg-white text-black" : "hover:bg-white/10"}`}
                >
                  {m ?? "System"}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <span className={label}>Light theme</span>
            {themeGrid("light")}
          </div>
          <div className="mb-6">
            <span className={label}>Dark theme</span>
            {themeGrid("dark")}
          </div>

          <div className="mb-6 rounded-xl border border-white/10 p-3">
            <p className="mb-3 text-xs opacity-80">Fine-tune {theme.label}</p>
            <label className="mb-3 block">
              <span className={label}>Headline font</span>
              <select className={select} value={theme.display} onChange={(e) => setOverride({ display: e.target.value })}>
                {displayFonts.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#111]">
                    {f.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="mb-3 block">
              <span className={label}>Body font</span>
              <select className={select} value={theme.body} onChange={(e) => setOverride({ body: e.target.value })}>
                {bodyFonts.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#111]">
                    {f.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center justify-between">
              <span className={label + " mb-0"}>Accent colour</span>
              <input
                type="color"
                value={theme.accent}
                onChange={(e) => setOverride({ accent: e.target.value })}
                className="h-8 w-12 cursor-pointer rounded border-0 bg-transparent"
              />
            </label>
          </div>

          <div className="mb-6 rounded-xl border border-white/10 p-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs opacity-80">Scroll line</p>
              <button
                onClick={() => setPath({ show: !t.path.show })}
                className={`rounded-full px-2.5 py-1 text-[11px] ${t.path.show ? "bg-white text-black" : "bg-white/10"}`}
              >
                {t.path.show ? "On" : "Off"}
              </button>
            </div>
            <span className={label}>Shape</span>
            <div className="mb-3 grid grid-cols-3 gap-1 text-[11px]">
              {(["loops", "wave", "scribble", "zigzag", "straight"] as const).map((sh) => (
                <button
                  key={sh}
                  onClick={() => setPath({ shape: sh })}
                  className={`rounded-md py-1.5 capitalize ${t.path.shape === sh ? "bg-white text-black" : "bg-white/5 hover:bg-white/10"}`}
                >
                  {sh}
                </button>
              ))}
            </div>
            {range("center", "Horizontal position", 0, 100, 1, "%")}
            {range("amplitude", "Swing width", 0, 50, 1, "%")}
            {range("turns", "Turns", 1, 16, 0.5)}
            {range("width", "Thickness", 1, 60, 1, "px")}
            {range("opacity", "Opacity", 0.1, 1, 0.05)}
            {range("lead", "Tip position on screen", 0.2, 1, 0.05)}
            <span className={label}>Colour</span>
            <div className="mb-3 grid grid-cols-3 gap-1 text-[11px]">
              {(["accent", "fg", "muted"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setPath({ color: c })}
                  className={`rounded-md py-1.5 ${t.path.color === c ? "bg-white text-black" : "bg-white/5 hover:bg-white/10"}`}
                >
                  {c === "fg" ? "Text" : c === "muted" ? "Muted" : "Accent"}
                </button>
              ))}
            </div>
            <span className={label}>Layer</span>
            <div className="grid grid-cols-2 gap-1 text-[11px]">
              {(["behind", "front"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setPath({ layer: l })}
                  className={`rounded-md py-1.5 ${t.path.layer === l ? "bg-white text-black" : "bg-white/5 hover:bg-white/10"}`}
                >
                  {l === "behind" ? "Behind content" : "Over content"}
                </button>
              ))}
            </div>
          </div>

          <label className="mb-5 block">
            <span className={label}>Intro length: {t.introSpeed}x</span>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.25}
              value={t.introSpeed}
              onChange={(e) => setTweaks({ ...t, introSpeed: Number(e.target.value) })}
              className="w-full accent-white"
            />
          </label>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                sessionStorage.removeItem("intro-seen");
                window.location.reload();
              }}
              className="rounded-lg border border-white/15 py-2 hover:bg-white/10"
            >
              Replay intro
            </button>
            <button onClick={() => setTweaks(defaultTweaks)} className="rounded-lg border border-white/15 py-2 hover:bg-white/10">
              Reset
            </button>
            <button onClick={copy} className="col-span-2 rounded-lg bg-white py-2 font-medium text-black hover:bg-white/85">
              {copied ? "Copied" : "Copy settings"}
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="rounded-full border border-white/10 bg-[#111] px-4 py-2.5 text-xs font-medium shadow-lg hover:bg-[#222]"
      >
        ✦ Tweaks
      </button>
    </div>
  );
}
