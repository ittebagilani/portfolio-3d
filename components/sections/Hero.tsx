"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK, onIntroDone } from "@/lib/motion";
import PixelTrail from "@/components/ui/PixelTrail";

/** Sizes the name so it fills the width exactly, whatever font is chosen (and its inverted copy). */
function useFitWidth(ref: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const parent = el.parentElement!;
      const avail = parent.clientWidth;
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      if (w > 0) {
        const size = `${(avail / w) * 100 * 0.995}px`;
        el.closest("[data-section]")?.querySelectorAll<HTMLElement>("[data-name]").forEach((n) => (n.style.fontSize = size));
      }
      ScrollTrigger.refresh();
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el.parentElement!);
    // The tweaks panel swaps fonts by changing styles on <html>.
    const mo = new MutationObserver(() => requestAnimationFrame(fit));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [ref]);
}

// Hero: a pixel cursor trail across the background, the tagline,
// and the name across the full width at the bottom. On scroll the letters rise
// out of their mask one by one and everything clears before the next section.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  useFitWidth(nameRef);
  const chars = Array.from(site.name);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const layers = q("[data-layer]");

        // The intro animates inner wrappers and the scroll-out animates the
        // outer ones, so neither can capture the other's state (which broke
        // the hero when the page loaded scrolled, e.g. at /#work).
        gsap.set(q("[data-char-in]"), { y: 0, yPercent: 110 }); // y: 0 drops the CSS start offset
        gsap.set(q("[data-hero-in]"), { opacity: 0, y: 24 });
        const off = onIntroDone(() => {
          const k = Number(document.documentElement.dataset.introSpeed || 1);
          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
          // Same tweens at the same times on both layers, so the inverted
          // copy stays exactly on top of the real hero.
          layers.forEach((l) => {
            const ql = gsap.utils.selector(l);
            tl.to(ql("[data-char-in]"), { yPercent: 0, duration: 1.8 * k, stagger: 0.05 * k }, 0).to(
              ql("[data-hero-in]"),
              { opacity: 1, y: 0, duration: 1.2 * k, stagger: 0.1 },
              0.8 * k,
            );
          });
        });

        const out = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
        });
        layers.forEach((l) => {
          const ql = gsap.utils.selector(l);
          out
            .to(ql("[data-hero-fade]"), { opacity: 0, y: -40, stagger: 0.03, duration: 0.3, ease: "none" }, 0)
            .to(ql("[data-char]"), { yPercent: -110, stagger: { each: 0.03, from: "center" }, duration: 0.45, ease: "power2.in" }, 0.05);
        });
        out.to(q("[data-hero-dim]"), { opacity: 1, duration: 0.2, ease: "none" }, 0.6);

        return off;
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="hero" className="relative h-[150vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-bg">
        <HeroLayer chars={chars} nameRef={nameRef} />
        {/* Inverted copy, shown only through the lit pixel cells. */}
        <div
          ref={overlay}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 bg-fg text-bg [&_.text-muted]:text-bg"
          style={{ clipPath: "inset(50%)" }}
        >
          <HeroLayer chars={chars} />
        </div>
        <PixelTrail overlay={overlay} />

        <div aria-hidden data-hero-dim className="pointer-events-none absolute inset-0 z-30 bg-bg opacity-0" />
      </div>
    </section>
  );
}

function HeroLayer({ chars, nameRef }: { chars: string[]; nameRef?: React.RefObject<HTMLHeadingElement | null> }) {
  const Name = nameRef ? "h1" : "div";
  return (
    <div data-layer className="pointer-events-none absolute inset-0 flex flex-col px-6 pb-[14vh] pt-24 md:px-10 md:pb-8">
      <div className="relative grid grid-cols-1 gap-6 pt-4 text-sm">
        <div data-hero-in>
          <p data-hero-fade className="text-right text-muted">Portfolio / 2026</p>
        </div>
      </div>

      {/* Pushed down so the tagline sits just above the name. */}
      <div className="relative mt-auto mb-3 flex items-end justify-between gap-6 md:mb-5">
        <div data-hero-in className="max-w-md">
          <p data-hero-fade className="text-base leading-relaxed md:text-xl">
            {site.tagline}
          </p>
        </div>
        <div data-hero-in className="hidden shrink-0 md:block">
          <span data-hero-fade className="block">
            <span className="block animate-bounce text-sm text-muted">Scroll ↓</span>
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <Name
          ref={nameRef}
          data-name
          aria-label={nameRef ? site.name : undefined}
          className="font-display inline-block whitespace-nowrap text-[18vw]"
        >
          {/* Each word masks its own letters, so on phones the name can sit on
              two lines (and fill the width far bigger) without the lines'
              letters overlapping as they rise. */}
          {chars
            .join("")
            .split(" ")
            .map((word, w) => (
              <span key={w}>
                {w > 0 && <span className="inline-block max-md:hidden">{"\u00a0"}</span>}
                <span className="inline-block overflow-hidden pb-[0.08em] align-top max-md:block">
                  {Array.from(word).map((c, i) => (
                    <span key={i} aria-hidden data-char className="inline-block">
                      <span data-char-in className="inline-block">
                        {c}
                      </span>
                    </span>
                  ))}
                </span>
              </span>
            ))}
        </Name>
      </div>
    </div>
  );
}
