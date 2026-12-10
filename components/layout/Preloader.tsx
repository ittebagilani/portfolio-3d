"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { INTRO_DONE } from "@/lib/motion";

// Each greeting in its own typeface; the last one uses the theme's headline font.
const WORDS: { text: string; font: string; italic?: boolean }[] = [
  { text: "Hello", font: "var(--f-fraunces)", italic: true },
  { text: "Bonjour", font: "var(--f-playfair)", italic: true },
  { text: "Hola", font: "var(--f-anton)" },
  { text: "Ciao", font: "var(--f-syne)" },
  { text: "Salaam", font: "var(--f-cormorant)", italic: true },
  { text: "Hallo", font: "var(--f-unbounded)" },
  { text: "Olá", font: "var(--f-instrument)", italic: true },
  { text: "Namaste", font: "var(--f-bebas)" },
  { text: "Merhaba", font: "var(--f-dmserif)", italic: true },
  { text: "Hej", font: "var(--f-rubikmono)" },
  { text: "Konnichiwa", font: "var(--f-italiana)" },
  { text: "Annyeong", font: "var(--f-gloock)" },
  { text: "Ni hao", font: "var(--f-bricolage)" },
  { text: "Jambo", font: "var(--f-youngserif)" },
  { text: "Aloha", font: "var(--f-mono)" },
  { text: "Shalom", font: "var(--f-archivo)" },
  { text: "Itteba Gilani", font: "var(--font-display)" },
];

const done = () => {
  try {
    localStorage.setItem("intro-seen", "1");
  } catch {}
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event(INTRO_DONE));
};

/**
 * Counter 0 to 100 with cycling greetings, then the camera zooms through: a
 * window opens in the panel while the panel and the page scale at different
 * speeds (zoom parallax). Scroll is locked until
 * it's gone. Plays on every load; skipped for reduced motion.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  // Only the home page plays the intro; project pages open straight away.
  const home = usePathname() === "/";
  const [gone, setGone] = useState(!home);
  const lenis = useLenis();

  // Lock scroll while the preloader is on screen.
  useEffect(() => {
    if (!lenis) return;
    if (gone) lenis.start();
    else lenis.stop();
  }, [lenis, gone]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Only a visitor's first visit plays the intro.
      const seen = !!document.documentElement.dataset.introSeen;
      if (reduced || !home || seen) {
        setGone(true);
        done();
        return;
      }
      window.scrollTo(0, 0);

      // 1 = default length; the tweaks panel can stretch or shorten it.
      const k = Number(document.documentElement.dataset.introSpeed || 1);
      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const word = root.current!.querySelector<HTMLElement>("[data-word]")!;
      const path = root.current!.querySelector<SVGPathElement>("path")!;
      const h = window.innerHeight;
      const w = window.innerWidth;
      // The panel with a rounded window cut out of its centre (even-odd fill).
      // Growing the window while the panel and the page scale at different
      // rates gives the zoom-through parallax.
      const hole = (t: number) => {
        const hw = (w / 2) * t * 1.15;
        const hh = (h / 2) * t * 1.15;
        const r = Math.min(hw, hh, 48 * t + 8);
        const x0 = w / 2 - hw, x1 = w / 2 + hw, y0 = h / 2 - hh, y1 = h / 2 + hh;
        if (t <= 0) return `M0 0H${w}V${h}H0Z`;
        return (
          `M0 0H${w}V${h}H0Z ` +
          `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}` +
          `H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
        );
      };
      path.setAttribute("d", hole(0));
      root.current!.style.backgroundColor = "transparent";
      const page = document.getElementById("main");

      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true);
        },
      });

      let last = -1;
      const show = (i: number) => {
        if (i === last) return;
        last = i;
        const w = WORDS[i];
        word.textContent = w.text;
        word.style.fontFamily = w.font;
        word.style.fontStyle = w.italic ? "italic" : "normal";
      };
      show(0);
      {
        tl.to(counter, {
          v: 100,
          duration: 3 * k,
          ease: "power1.inOut",
          onUpdate: () => {
            num.textContent = String(Math.round(counter.v));
            // Greetings flick by over the first 85%, then the name holds.
            const n = WORDS.length - 1;
            show(counter.v < 85 ? Math.floor((counter.v / 85) * n) : n);
          },
        });
        tl.to(num, { opacity: 0, duration: 0.4 * k, ease: "power2.in" }, "+=0.25");
      }

      const shape = { t: 0 };
      const D = 1.4 * k;
      tl.addLabel("zoom", "<")
        .add(() => {
          if (page) gsap.set(page, { scale: 1.35, transformOrigin: `50% ${window.scrollY + h / 2}px` });
        }, "zoom")
        .add(done, `zoom+=${0.1 * k}`)
        // The name rushes toward the viewer and fades out of the way.
        .to(word, { scale: 2.6, opacity: 0, duration: D * 0.7, ease: "power3.in" }, "zoom")
        // The panel zooms past while its window opens up...
        .to(root.current, { scale: 1.6, duration: D, ease: "power3.inOut", transformOrigin: "50% 50%" }, "zoom")
        .to(shape, { t: 1, duration: D, ease: "power3.inOut", onUpdate: () => path.setAttribute("d", hole(shape.t)) }, "zoom")
        // ...and the page behind settles from a deeper zoom, slower.
        .to(page, { scale: 1, duration: D * 1.1, ease: "power3.out", clearProps: "transform,transformOrigin", onComplete: () => ScrollTrigger.refresh() }, "zoom+=0.1");
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      data-preloader
      // Solid from the first paint; the SVG takes over once it has a shape.
      className="fixed inset-0 z-[90] bg-fg text-bg"
    >
      <svg className="absolute inset-0 h-full w-full fill-fg" style={{ fillRule: "evenodd" }}>
        <path />
      </svg>
      {/* Invisible samples so every greeting's font starts loading at once. */}
      <div className="pointer-events-none absolute opacity-0" aria-hidden>
        {WORDS.map((w) => (
          <span key={w.text} style={{ fontFamily: w.font, fontStyle: w.italic ? "italic" : "normal" }}>
            {w.text}
          </span>
        ))}
      </div>
      <div className="relative flex h-full flex-col items-center justify-center">
        <span className="overflow-hidden">
          <span data-word className="block whitespace-nowrap text-[clamp(2.5rem,11vw,6rem)] leading-[1.15]" />
        </span>
      </div>
      <span className="absolute bottom-6 right-6 overflow-hidden md:bottom-10 md:right-10">
        <span data-count className="font-display block text-7xl tabular-nums md:text-9xl">
          0
        </span>
      </span>
    </div>
  );
}
