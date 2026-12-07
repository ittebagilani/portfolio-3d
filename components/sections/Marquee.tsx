"use client";

import { useLenis } from "lenis/react";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

// Two rows sliding in opposite directions. Scrolling speeds them up, and the
// scroll direction flips which way they run (Infinite Text Move On Scroll).
export default function Marquee() {
  const root = useRef<HTMLElement>(null);
  const velocity = useRef(0);
  const row = site.skills.join("  ·  ") + "  ·  ";

  useLenis((l) => {
    velocity.current = l.velocity;
  });

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
      const pos = rows.map(() => 0);
      let dir = 1;
      const tick = () => {
        const v = velocity.current;
        if (Math.abs(v) > 0.5) dir = Math.sign(v);
        const speed = 0.04 + Math.min(Math.abs(v) * 0.02, 0.6);
        rows.forEach((el, i) => {
          const d = (i ? -1 : 1) * dir;
          pos[i] -= speed * d;
          if (pos[i] <= -50) pos[i] += 50;
          if (pos[i] > 0) pos[i] -= 50;
          gsap.set(el, { xPercent: pos[i] });
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="marquee" aria-label="Skills" className="overflow-hidden py-24">
      <p className="sr-only">{site.skills.join(", ")}</p>
      {[0, 1].map((r) => (
        <div
          key={r}
          aria-hidden
          data-row
          className={`font-display flex w-max whitespace-nowrap text-6xl md:text-9xl ${r ? "text-muted" : ""}`}
        >
          <span className="pr-8">{row}</span>
          <span className="pr-8">{row}</span>
        </div>
      ))}
    </section>
  );
}
