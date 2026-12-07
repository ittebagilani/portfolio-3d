"use client";

import { activeMode, getTweaks, setTweaks } from "@/lib/tweaks";

/** Light/dark switch for the header. Icons follow <html data-mode>. */
export default function ThemeToggle() {
  const toggle = () => {
    const t = getTweaks();
    setTweaks({ ...t, mode: activeMode(t) === "dark" ? "light" : "dark" });
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      className="group relative flex h-7 w-12 items-center rounded-full border border-current px-1"
    >
      <span className="block h-4.5 w-4.5 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [html[data-mode=dark]_&]:translate-x-[1.25rem]" />
      <span className="sr-only">Switch theme</span>
    </button>
  );
}
