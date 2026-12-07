"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK, onIntroDone } from "@/lib/motion";

/** Sizes the name so it fills the width exactly, whatever font is chosen. */
function useFitWidth(ref: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const parent = el.parentElement!;
      const avail = parent.clientWidth;
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      if (w > 0) el.style.fontSize = `${(avail / w) * 100 * 0.995}px`;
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

// Hero: an info row up top, a turning text badge on the right,
// and the name across the full width at the bottom. On scroll the letters rise
// out of their mask one by one and everything clears before the next section.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  useFitWidth(nameRef);
  const chars = Array.from(site.name);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);

        gsap.set(q("[data-char]"), { yPercent: 110 });
        gsap.set(q("[data-hero-fade]"), { opacity: 0, y: 24 });
        gsap.set(q("[data-hero-object]"), { scale: 0.5, opacity: 0 });
        const off = onIntroDone(() => {
          const k = Number(document.documentElement.dataset.introSpeed || 1);
          gsap
            .timeline({ defaults: { ease: "power4.out" } })
            .to(q("[data-char]"), { yPercent: 0, duration: 1.8 * k, stagger: 0.05 * k })
            .to(q("[data-hero-object]"), { scale: 1, opacity: 1, duration: 2.4 * k }, 0.2 * k)
            .to(q("[data-hero-fade]"), { opacity: 1, y: 0, duration: 1.2 * k, stagger: 0.1 }, 0.8 * k);
        });

        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
          })
          .to(q("[data-hero-fade]"), { opacity: 0, y: -40, stagger: 0.03, duration: 0.3, ease: "none" }, 0)
          .to(q("[data-char]"), { yPercent: -110, stagger: { each: 0.03, from: "center" }, duration: 0.45, ease: "power2.in" }, 0.05)
          .to(q("[data-hero-object]"), { scale: 1.6, rotate: 220, yPercent: -40, duration: 0.8, ease: "none" }, 0)
          .to(q("[data-hero-object]"), { opacity: 0, duration: 0.3, ease: "none" }, 0.45)
          .to(q("[data-hero-dim]"), { opacity: 1, duration: 0.2, ease: "none" }, 0.6);

        // The disc drifts toward the cursor (desktop only).
        let offMove = () => {};
        if (window.matchMedia("(hover: hover)").matches) {
          const disc = q("[data-hero-disc]")[0];
          const x = gsap.quickTo(disc, "x", { duration: 1.2, ease: "power3" });
          const y = gsap.quickTo(disc, "y", { duration: 1.2, ease: "power3" });
          const move = (e: MouseEvent) => {
            x((e.clientX / window.innerWidth - 0.5) * 60);
            y((e.clientY / window.innerHeight - 0.5) * 60);
          };
          window.addEventListener("mousemove", move);
          offMove = () => window.removeEventListener("mousemove", move);
        }

        return () => {
          off();
          offMove();
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="hero" className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-6 pb-6 pt-24 md:px-10 md:pb-8">
        {/* Lightweight 2D badge in place of a 3D object: a ring of text that
            turns slowly, with an accent disc that leans toward the cursor. */}
        {/* <div
          aria-hidden
          data-hero-object
          className="pointer-events-none absolute right-[6%] top-[30%] h-[38vmin] w-[38vmin] md:right-[12%] md:top-[26%]"
        >
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none">
            <defs>
              <path id="hero-ring" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
            </defs>
            <text className="fill-fg text-[12px] uppercase tracking-[0.26em]" style={{ fontFamily: "var(--font-body)" }}>
              <textPath href="#hero-ring" textLength="524" lengthAdjust="spacing">Software developer · Mobile · SaaS · AI tools ·</textPath>
            </text>
          </svg>
          <div data-hero-disc className="absolute inset-[24%] flex items-center justify-center rounded-full bg-accent">
            <span className="font-display text-[9vmin] italic leading-none text-bg">ig</span>
          </div>
        </div> */}

        <div className="relative grid grid-cols-1 gap-6 pt-4 text-sm">
          
          <p data-hero-fade className="text-right text-muted">Portfolio / 2026</p>
        </div>

        <div className="relative flex items-end justify-between gap-6">
          <p data-hero-fade className="max-w-md text-base leading-relaxed md:text-xl">
            {site.tagline}
          </p>
          <span data-hero-fade className="eyebrow hidden shrink-0 md:block animate-bounce">
            Scroll ↓
          </span>
        </div>

        <div className="relative w-full overflow-hidden">
          <h1
            ref={nameRef}
            aria-label={site.name}
            className="font-display inline-block whitespace-nowrap pb-[0.08em] text-[18vw]"
          >
            {chars.map((c, i) => (
              <span key={i} aria-hidden data-char className="inline-block">
                {c === " " ? " " : c}
              </span>
            ))}
          </h1>
        </div>

        <div aria-hidden data-hero-dim className="pointer-events-none absolute inset-0 bg-bg opacity-0" />
      </div>
    </section>
  );
}
