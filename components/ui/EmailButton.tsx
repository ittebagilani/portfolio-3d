"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Slim "Email me" pill. On hover an accent fill grows from where the cursor
 * came in, the label rolls to "Say hello", and the arrow flies out the top
 * right and back in from the bottom left.
 */
export default function EmailButton({ href }: { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
      const q = gsap.utils.selector(el);
      const blob = q("[data-blob]")[0];
      const lines = q("[data-line]");
      const arrow = q("[data-arrow]");
      gsap.set(blob, { xPercent: -50, yPercent: -50, scale: 0 });

      const at = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        return { left: e.clientX - r.left, top: e.clientY - r.top };
      };
      const enter = (e: MouseEvent) => {
        gsap.killTweensOf([blob, lines, arrow]);
        gsap.set(blob, at(e));
        gsap.to(blob, { scale: 1, duration: 0.5, ease: "power3.out" });
        gsap.to(lines, { yPercent: -100, duration: 0.4, ease: "power3.inOut" });
        gsap
          .timeline()
          .to(arrow, { x: 14, y: -14, opacity: 0, duration: 0.18, ease: "power2.in" })
          .set(arrow, { x: -14, y: 14 })
          .to(arrow, { x: 0, y: 0, opacity: 1, duration: 0.32, ease: "back.out(2)" });
      };
      const leave = (e: MouseEvent) => {
        gsap.killTweensOf([blob, lines]);
        gsap.to(blob, { ...at(e), scale: 0, duration: 0.4, ease: "power3.inOut" });
        gsap.to(lines, { yPercent: 0, duration: 0.4, ease: "power3.inOut" });
      };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <a
      ref={ref}
      href={href}
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-bg py-2 pl-6 pr-2 text-base text-fg md:text-lg"
    >
      <span aria-hidden data-blob className="absolute left-0 top-0 h-64 w-64 rounded-full bg-accent" style={{ transform: "scale(0)" }} />
      {/* Two stacked labels in a one-line window; each moves up one line. */}
      <span className="relative block h-[1.4em] overflow-hidden leading-[1.4em]">
        <span data-line className="block">Email me</span>
        <span data-line aria-hidden className="block text-bg">
          Say hello
        </span>
      </span>
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-fg text-sm text-bg md:h-10 md:w-10">
        <span data-arrow className="block">↗</span>
      </span>
    </a>
  );
}
