"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO_DONE } from "@/lib/motion";

const WORDS = ["Hello", "Bonjour", "Hola", "Ciao", "Salaam", "Hallo", "Olá", "Itteba"];

const done = () => {
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event(INTRO_DONE));
};

/**
 * Counter 0 to 100 with cycling greetings, then a black curtain with a curved
 * bottom edge lifts off the page (SVG Curve Loading). Scroll is locked until
 * it's gone. Shorter on repeat visits, skipped for reduced motion.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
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
      const seen = sessionStorage.getItem("intro-seen") === "1";
      if (reduced) {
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
      const curve = (depth: number) =>
        `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + depth} 0 ${h} L0 0`;
      path.setAttribute("d", curve(300));

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("intro-seen", "1");
          setGone(true);
        },
      });

      if (!seen) {
        tl.to(counter, {
          v: 100,
          duration: 3.6 * k,
          ease: "power3.inOut",
          onUpdate: () => {
            num.textContent = String(Math.round(counter.v));
            word.textContent = WORDS[Math.min(WORDS.length - 1, Math.floor((counter.v / 100) * WORDS.length))];
          },
        });
        tl.to([num, word], { yPercent: -100, opacity: 0, duration: 0.7 * k, ease: "power3.in", stagger: 0.08 }, "+=0.3");
      }

      const shape = { d: 300 };
      tl.addLabel("curtain")
        .add(done, `curtain+=${0.35 * k}`)
        .to(root.current, { yPercent: -100, duration: 1.7 * k, ease: "power4.inOut" }, "curtain")
        .to(shape, {
          d: 0,
          duration: 1.7 * k,
          ease: "power4.inOut",
          onUpdate: () => path.setAttribute("d", curve(shape.d)),
        }, "curtain");
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[90] text-bg"
    >
      <svg className="absolute inset-0 h-[calc(100%+300px)] w-full overflow-visible fill-fg">
        <path />
      </svg>
      <div className="relative flex h-full flex-col items-center justify-center">
        <span className="overflow-hidden">
          <span data-word className="font-display block text-6xl italic md:text-8xl">
            Hello
          </span>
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
