"use client";

import { useRef } from "react";
import { career } from "@/content/career";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";

// The section pins and scrolling moves the roles sideways. A line
// fills from dot to dot as you go, and each dot lights up the moment the line
// reaches it, together with its card. Same on phones, with narrower cards.
// Reduced motion: a native sideways scroller.
export default function Career() {
  const root = useRef<HTMLElement>(null);
  const n = career.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const track = q("[data-career-track]")[0] as HTMLElement;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const dots = q("[data-career-dot]");
        const cards = q("[data-career-card]");

        gsap.set(q("[data-career-fill]"), { scaleX: 0 });
        gsap.set(dots.slice(1), { scale: 0.6, backgroundColor: "var(--bg)" });
        gsap.set(cards.slice(1), { opacity: 0.35 });
        const bars = q("[data-career-bar]");
        const bullets = cards.map((c) => c.querySelectorAll("[data-career-bullet]"));
        const nums = q("[data-career-num]");
        gsap.set(bars.slice(1), { scaleX: 0 });
        gsap.set(nums.slice(1), { yPercent: 40, opacity: 0 });
        bullets.slice(1).forEach((b) => gsap.set(b, { opacity: 0, x: 24 }));

        // First card lights up as the section arrives.
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 60%" } })
          .from(bars[0], { scaleX: 0, duration: 0.9, ease: "expo.out" })
          .from(nums[0], { yPercent: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, 0)
          .from(bullets[0], { opacity: 0, x: 24, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 0.15);

        // Time 0 to 1 on this timeline = the whole pinned scroll.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q("[data-career-pin]")[0],
            start: "top top",
            end: () => `+=${Math.max(distance(), window.innerHeight) * 1.2}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), duration: 1 }, 0).to(q("[data-career-fill]"), { scaleX: 1, duration: 1 }, 0);
        for (let i = 1; i < n; i++) {
          const at = i / (n - 1);
          tl.to(dots[i], { scale: 1, backgroundColor: "var(--accent)", duration: 0.04, ease: "back.out(3)" }, at - 0.04);
          tl.to(cards[i], { opacity: 1, duration: 0.08 }, at - 0.08);
          tl.to(bars[i], { scaleX: 1, duration: 0.1, ease: "power2.out" }, at - 0.06);
          tl.to(nums[i], { yPercent: 0, opacity: 1, duration: 0.08, ease: "power2.out" }, at - 0.06);
          tl.to(bullets[i], { opacity: 1, x: 0, duration: 0.05, stagger: 0.02, ease: "power2.out" }, at - 0.05);
        }
      });

      // Cards tilt toward the cursor, with a soft accent spotlight under it.
      mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-career-card]", root.current);
        const offs = cards.map((card) => {
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
          const move = (e: MouseEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            card.style.setProperty("--mx", `${px * 100}%`);
            card.style.setProperty("--my", `${py * 100}%`);
            ry((px - 0.5) * 10);
            rx((0.5 - py) * 8);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          card.addEventListener("mousemove", move);
          card.addEventListener("mouseleave", leave);
          return () => {
            card.removeEventListener("mousemove", move);
            card.removeEventListener("mouseleave", leave);
          };
        });
        return () => offs.forEach((f) => f());
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="career" data-section="career">
      <div data-career-pin className="flex h-screen flex-col justify-center overflow-hidden">
        <div className="mb-10 px-6 md:mb-14 md:px-10">
          <p className="eyebrow mb-6">Career</p>
          <RevealText as="h2" className="font-display text-5xl md:text-8xl">
            Where I&apos;ve worked
          </RevealText>
        </div>

        <div className="motion-reduce:overflow-x-auto">
          <ol data-career-track className="relative flex w-max flex-row gap-[var(--gap)] px-6 pr-[20vw] [--card-w:82vw] [--gap:1.5rem] md:px-10 md:[--card-w:34rem] md:[--gap:4rem]">
            {/* Line from the first dot to the last: grey base, accent fill. */}
            <li
              aria-hidden
              className="absolute left-[calc(1.5rem+7px)] h-0.5 bg-line md:left-[calc(2.5rem+7px)]"
              style={{ top: "calc(2.5rem + 6px)", width: `calc(${n - 1} * (var(--card-w) + var(--gap)))` }}
            >
              <div data-career-fill className="h-full w-full origin-left bg-accent" />
            </li>

            {career.map((r, i) => (
              <li key={r.role + r.dates} className="relative w-[var(--card-w)] shrink-0 [perspective:1000px]">
                <p className="eyebrow mb-6">{r.dates}</p>
                <span
                  aria-hidden
                  data-career-dot
                  className="relative z-10 mb-6 block h-3.5 w-3.5 rounded-full border-2 border-accent bg-accent"
                />
                <div
                  data-career-card
                  className="group relative overflow-hidden rounded-2xl border border-line bg-bg p-6 transition-[border-color,box-shadow] duration-500 [transform-style:preserve-3d] hover:border-accent hover:shadow-[0_30px_60px_-30px_var(--accent)] md:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(22rem circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)" }}
                  />
                  <span aria-hidden data-career-bar className="absolute inset-x-0 top-0 h-1 origin-left bg-accent" />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-5 top-4 overflow-hidden font-display text-[4.5rem] leading-none text-transparent md:right-7 md:text-[6.5rem]"
                    style={{ WebkitTextStroke: "1px var(--line)" }}
                  >
                    <span data-career-num className="block transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke-color:var(--accent)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="relative font-display text-3xl transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{r.company}</h3>
                  <p className="relative mt-2 text-sm text-muted">
                    {r.role} · {r.location}
                  </p>
                  <ul className="relative mt-6 space-y-3 text-sm leading-relaxed">
                    {r.highlights.map((h) => (
                      <li key={h} data-career-bullet className="flex gap-3">
                        <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {site.extras.length > 0 && <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-3 px-6 text-sm text-muted md:mt-12 md:px-10">
          {site.extras.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
