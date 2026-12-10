"use client";

import { cardVar, inkVar } from "@/lib/cardColours";

import Link from "next/link";
import { useRef } from "react";
import { projects as featuredProjects } from "@/content/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";

const HEAD_TOP = 72; // px: where the pinned "Selected work" heading sits, under the nav
const GAP = 16; // px between the heading and the first card
const STEP = 28; // px each later card sits lower, so earlier ones peek out

// Selected work: the heading pins under the nav, and each card sticks a little lower than the one before, so the
// stack builds up with every title edge visible. Covered cards shrink and dim;
// each image zooms out as its card arrives (Cards Parallax).

export default function FeaturedStack() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const headTrack = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const n = featuredProjects.length;
  // Where card i sticks: just under the pinned heading, then a step lower each.
  const topPx = (i: number) => HEAD_TOP + (head.current?.offsetHeight ?? 0) + GAP + i * STEP;

  useGSAP(
    () => {
      // Keep the cards' sticky offset in step with the heading's height, and
      // size the heading's track so it unpins exactly when the last card
      // does: the heading and the stack then leave together.
      const cards = cardsRef.current!;
      const setHead = () => {
        const hh = head.current!.offsetHeight;
        root.current!.style.setProperty("--head-h", `${hh}px`);
        const lastWrap = cards.lastElementChild as HTMLElement;
        // A sticky card stops at its container's content edge (padding
        // excluded) including its own bottom margin.
        const pb = parseFloat(getComputedStyle(cards).paddingBottom);
        const mb = parseFloat(getComputedStyle(lastWrap).marginBottom);
        const track = cards.offsetTop + cards.offsetHeight - pb - lastWrap.offsetHeight - mb - GAP - (n - 1) * STEP;
        const t = headTrack.current!;
        t.style.height = `${track}px`;
        t.style.marginBottom = `${hh - track}px`;
      };
      setHead();
      const ro = new ResizeObserver(setHead);
      ro.observe(head.current!);
      ro.observe(cards);

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const wraps = gsap.utils.toArray<HTMLElement>("[data-card-wrap]", root.current);
        const last = wraps[wraps.length - 1];
        wraps.forEach((wrap, i) => {
          gsap.fromTo(
            wrap.querySelector("[data-card-img]"),
            { scale: 1.12, yPercent: 8 },
            {
              scale: 1,
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: () => `top ${topPx(i)}`, scrub: true, invalidateOnRefresh: true },
            },
          );
          // Each card fades and rises in as it enters, instead of being there already.
          gsap.fromTo(
            wrap.querySelector("[data-card]"),
            { opacity: 0, y: 80 },
            { opacity: 1, y: 0, ease: "power1.out", scrollTrigger: { trigger: wrap, start: "top 100%", end: "top 65%", scrub: true } },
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
      return () => ro.disconnect();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" data-section="featured" data-path-gap className="relative px-4 pt-32 md:px-10">
      {/* The heading's track: tall enough to keep it pinned through the stack,
          pulled back with a negative margin so it doesn't push the cards. */}
      <div ref={headTrack} className="pointer-events-none">
        <div ref={head} className="sticky px-2 pb-4" style={{ top: HEAD_TOP }}>
          <RevealText as="h2" className="font-display text-5xl md:text-8xl">
            Selected work
          </RevealText>
        </div>
      </div>

      <div ref={cardsRef} className="pb-[12vh]">
        {featuredProjects.map((p, i) => (
          <div
            key={p.slug}
            data-card-wrap
            className="sticky mb-[6vh]"
            style={{ top: `calc(${HEAD_TOP + GAP + i * STEP}px + var(--head-h, 7rem))` }}
          >
            <article
              data-card
              style={{ backgroundColor: cardVar(p.slug, p.color), color: inkVar(p.slug, p.color) }}
              className="relative mx-auto grid h-[min(62vh,calc(100svh-22rem))] min-h-[24rem] max-h-[560px] md:h-[min(58vh,calc(100vh-24rem))] w-full max-w-6xl origin-top grid-rows-[auto_1fr] gap-6 overflow-hidden rounded-3xl p-6 will-change-transform md:grid-cols-[2fr_3fr] md:grid-rows-1 md:gap-10 md:p-10"
            >
              <div className="flex min-h-0 flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-5xl md:text-6xl">{p.name}</h3>
                  <p className="mt-4 line-clamp-3 max-w-sm text-sm leading-relaxed md:text-base">
                    {p.description}
                  </p>
                </div>
                <Link
                  href={`/work/${p.slug}`}
                  style={{ "--c": cardVar(p.slug, p.color), "--i": inkVar(p.slug, p.color) } as React.CSSProperties}
                  className="block w-fit rounded-full border border-[var(--i)] bg-[var(--i)] px-5 py-2.5 text-sm text-[var(--c)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--i)]"
                >
                  View project →
                </Link>
              </div>
              <div className="relative min-h-0 overflow-hidden rounded-2xl bg-white/10">
                <div data-card-img className="absolute inset-0 origin-top">
                  {p.cover ? (
                    <>
                      <div className="absolute inset-x-4 top-4 md:inset-x-8 md:top-8">
                        <BrowserFrame shot={p.cover} url={p.link.label} dark={p.dark} sizes="(min-width: 768px) 55vw, 100vw" />
                      </div>
                      {p.phones[0] && (
                        <div className="absolute -bottom-16 right-[8%] w-[34%] max-w-[210px] md:-bottom-10">
                          <PhoneFrame shot={p.phones[0]} sizes="210px" />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-start justify-center gap-3 px-4 pt-6 md:gap-5 md:pt-8">
                      {p.phones.slice(0, 3).map((ph, k) => (
                        <PhoneFrame
                          key={ph.src}
                          shot={ph}
                          sizes="220px"
                          className={`w-[30%] max-w-[220px] shrink-0 ${k === 1 ? "translate-y-8" : ""}`}
                        />
                      ))}
                    </div>
                  )}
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
