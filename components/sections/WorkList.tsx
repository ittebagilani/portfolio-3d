"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { projects as all } from "@/content/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";

// More projects: the smaller ones, under the Selected work cards.
// Hovering a row shows a floating preview that trails the cursor and slides
// to that project's image, with a "View" bubble (Project Gallery Mouse Hover).
// Touch screens just get the list.
const projects = all.filter((p) => !p.featured);

export default function WorkList() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-preview], [data-bubble]"), { xPercent: -50, yPercent: -50, scale: 0 });
      if (!window.matchMedia("(hover: hover)").matches) return;
      const movers = [
        { el: q("[data-preview]")[0], d: 0.8 },
        { el: q("[data-bubble]")[0], d: 0.5 },
      ].map(({ el, d }) => ({
        x: gsap.quickTo(el, "left", { duration: d, ease: "power3" }),
        y: gsap.quickTo(el, "top", { duration: d, ease: "power3" }),
      }));
      const move = (e: MouseEvent) => {
        movers.forEach((m) => {
          m.x(e.clientX);
          m.y(e.clientY);
        });
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const on = active !== null;
      gsap.to(["[data-preview]", "[data-bubble]"], {
        scale: on ? 1 : 0,
        duration: 0.45,
        ease: on ? "power3.out" : "power3.in",
        stagger: 0.04,
      });
    },
    { scope: root, dependencies: [active] },
  );

  return (
    <section ref={root} id="more-work" data-section="work-list" className="relative px-6 py-24 md:px-10">
      <div className="mb-12 flex items-end justify-between">
        <RevealText as="h2" className="font-display text-4xl md:text-6xl">
          More projects
        </RevealText>
        <span className="eyebrow">{String(projects.length).padStart(2, "0")} projects</span>
      </div>

      <ul className="border-t border-line" onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              onMouseEnter={() => setActive(i)}
              className="group grid grid-cols-[1fr_auto] items-center gap-4 py-8 transition-all duration-500 hover:px-6 hover:opacity-100 md:grid-cols-[1.2fr_1fr_auto] md:py-10 [ul:hover_&:not(:hover)]:opacity-30"
            >
              <span className="font-display text-4xl transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">
                {p.name}
              </span>
              <span className="hidden text-sm text-muted md:block">{p.summary}</span>
              <span className="eyebrow">{p.year}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview, positioned by GSAP; hidden on touch screens. */}
      <div
        aria-hidden
        data-preview
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[260px] w-[380px] overflow-hidden rounded-xl [@media(hover:hover)]:block"
      >
        <div
          className="h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ position: "absolute", top: `${(active ?? 0) * -100}%` }}
        >
          {projects.map((p) => (
            <div key={p.slug} className="relative h-full w-full" style={{ backgroundColor: p.color }}>
              <Image src={p.cover} alt="" fill sizes="380px" className="object-cover p-4" />
            </div>
          ))}
        </div>
      </div>
      <div
        aria-hidden
        data-bubble
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-20 w-20 items-center justify-center rounded-full bg-accent text-sm font-medium text-bg [@media(hover:hover)]:flex"
      >
        View
      </div>
    </section>
  );
}
