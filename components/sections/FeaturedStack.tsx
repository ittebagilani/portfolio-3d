"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { featuredProjects } from "@/content/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import Magnetic from "@/components/ui/Magnetic";
import RevealText from "@/components/ui/RevealText";

const TOP_VH = 10; // where the first card sticks
const STEP = 28; // px each later card sits lower, so earlier ones peek out
const topPx = (i: number) => (window.innerHeight * TOP_VH) / 100 + i * STEP;

// Selected work: each card sticks a little lower than the one before, so the
// stack builds up with every title edge visible. Covered cards shrink and dim;
// each image zooms out as its card arrives (Cards Parallax).
export default function FeaturedStack() {
  const root = useRef<HTMLElement>(null);
  const n = featuredProjects.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const wraps = gsap.utils.toArray<HTMLElement>("[data-card-wrap]", root.current);
        const last = wraps[wraps.length - 1];
        wraps.forEach((wrap, i) => {
          gsap.fromTo(
            wrap.querySelector("[data-card-img]"),
            { scale: 1.35 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: () => `top ${topPx(i)}`, scrub: true, invalidateOnRefresh: true },
            },
          );
          if (i === n - 1) return;
          const st = {
            trigger: wrap,
            start: () => `top ${topPx(i)}`,
            endTrigger: last,
            end: () => `top ${topPx(n - 1)}`,
            scrub: true,
            invalidateOnRefresh: true,
          };
          gsap.to(wrap.querySelector("[data-card]"), { scale: 1 - (n - 1 - i) * 0.04, ease: "none", scrollTrigger: st });
          gsap.to(wrap.querySelector("[data-card-shade]"), { opacity: 0.35, ease: "none", scrollTrigger: { ...st } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" data-section="featured" className="relative px-4 pt-32 md:px-10">
      <div className="mb-16 flex items-end justify-between px-2">
        <RevealText as="h2" className="font-display text-6xl md:text-9xl">
          Selected work
        </RevealText>
        <span className="eyebrow">{String(n).padStart(2, "0")} projects</span>
      </div>

      <div className="pb-[12vh]">
        {featuredProjects.map((p, i) => (
          <div
            key={p.slug}
            data-card-wrap
            className="sticky mb-[6vh]"
            style={{ top: `calc(${TOP_VH}vh + ${i * STEP}px)` }}
          >
            <article
              data-card
              style={{ backgroundColor: p.color }}
              className="relative mx-auto grid h-[76vh] max-h-[760px] w-full max-w-6xl origin-top grid-rows-[auto_1fr] gap-6 overflow-hidden rounded-3xl p-6 text-[#111] will-change-transform md:grid-cols-[2fr_3fr] md:grid-rows-1 md:gap-10 md:p-10"
            >
              <div className="flex min-h-0 flex-col justify-between gap-6">
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.18em] opacity-60">
                    ( {String(i + 1).padStart(2, "0")} )
                  </p>
                  <h3 className="font-display text-5xl md:text-7xl">{p.name}</h3>
                  <p className="mt-5 line-clamp-4 max-w-sm text-sm leading-relaxed md:line-clamp-none md:text-base">
                    {p.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-black/25 px-3 py-1 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
                <Magnetic>
                  <Link href={`/work/${p.slug}`} className="block w-fit rounded-full bg-[#111] px-5 py-2.5 text-sm text-white">
                    View project →
                  </Link>
                </Magnetic>
              </div>
              <div className="relative min-h-0 overflow-hidden rounded-2xl bg-black/10">
                <div data-card-img className="absolute inset-0">
                  <Image
                    src={p.cover}
                    alt={`${p.name} preview (placeholder image)`}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div aria-hidden data-card-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
