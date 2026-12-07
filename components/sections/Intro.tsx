"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";

// Words light up one by one as you scroll (Text Gradient Scroll Opacity).
export default function Intro() {
  const root = useRef<HTMLElement>(null);
  const words = site.intro.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          gsap.utils.toArray("[data-word]", root.current),
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="intro" className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen items-center px-6 md:px-10">
        <p aria-label={site.intro} className="font-display mx-auto max-w-5xl text-4xl leading-[1.05] md:text-7xl">
          {words.map((w, i) => (
            <span key={i} aria-hidden data-word className="inline-block pr-[0.25em]">
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
