"use client";

import { useRef } from "react";
import { career } from "@/content/career";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";

// Desktop: the section pins and vertical scroll drives the roles sideways while
// a line draws itself across (Horizontal Scroll + SVG Path On Scroll).
// Mobile and reduced motion: a plain list.
export default function Career() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>("[data-career-track]")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current!.querySelector("[data-career-pin]"),
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
          "[data-career-line]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0,
        );
        gsap.utils.toArray<HTMLElement>("[data-career-dot]", root.current).forEach((dot) => {
          gsap.from(dot, {
            scale: 0,
            ease: "back.out(3)",
            scrollTrigger: {
              trigger: dot,
              containerAnimation: tl,
              start: "left 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="career" data-section="career" className="py-32 md:py-0">
      <div data-career-pin className="md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
        <div className="mb-16 px-6 md:mb-12 md:px-10">
          <p className="eyebrow mb-6">Career</p>
          <RevealText as="h2" className="font-display text-5xl md:text-8xl">
            Where I&apos;ve worked
          </RevealText>
        </div>

        <div className="relative motion-reduce:md:overflow-x-auto">
          <div
            aria-hidden
            data-career-line
            className="absolute left-0 right-0 top-[3.25rem] hidden h-px origin-left bg-accent md:block"
          />
          <ol data-career-track className="flex flex-col gap-6 px-6 md:w-max md:flex-row md:px-10 md:pr-[30vw]">
            {career.map((r) => (
              <li key={r.role + r.dates} className="relative shrink-0 md:w-[30rem]">
                <p className="eyebrow mb-6">{r.dates}</p>
                <span aria-hidden data-career-dot className="mb-6 hidden h-3 w-3 rounded-full bg-accent md:block" />
                <div className="rounded-2xl border border-line p-8 transition-colors hover:border-accent">
                  <h3 className="font-display text-4xl">{r.company}</h3>
                  <p className="mt-2 text-sm text-muted">
                    {r.role} · {r.location}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm leading-relaxed">
                    {r.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-3 px-6 text-sm text-muted md:mt-12 md:px-10">
          {site.extras.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
