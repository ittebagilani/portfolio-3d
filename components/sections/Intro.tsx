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
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 95%", end: "bottom 120%", scrub: true },
          },
        );
        // Clear the text away before the project cards arrive.
        gsap.to(root.current!.querySelector("p"), {
          opacity: 0,
          y: -60,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "bottom 95%", end: "bottom 45%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="intro" className="relative -mt-[45vh] h-[140vh]">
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
