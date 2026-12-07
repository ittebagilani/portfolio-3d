"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos, type Photo } from "@/content/photos";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import RevealText from "@/components/ui/RevealText";

// Four columns of photos that slide at different speeds as you scroll
// (Smooth Parallax Scroll). Hovering a photo zooms it and shows its caption.
const columns = [
  { top: "-45%", travel: 2 },
  { top: "-95%", travel: 3.3 },
  { top: "-45%", travel: 1.25 },
  { top: "-75%", travel: 3 },
];
const aspect: Record<Photo["ratio"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export default function Photography() {
  const root = useRef<HTMLElement>(null);
  const perCol = Math.ceil(photos.length / columns.length);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const gallery = root.current!.querySelector("[data-gallery]");
        gsap.utils.toArray<HTMLElement>("[data-col]", root.current).forEach((col, i) => {
          gsap.to(col, {
            y: () => window.innerHeight * columns[i].travel * 0.5,
            ease: "none",
            scrollTrigger: { trigger: gallery, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="photography" data-section="photography" className="relative py-32">
      <div className="mb-16 flex flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="eyebrow mb-6">Off screen</p>
          <RevealText as="h2" className="font-display text-[14vw] md:text-[9vw]">
            Photography
          </RevealText>
        </div>
        <p className="max-w-sm text-muted">
          When I&apos;m not shipping, I&apos;m usually walking around with a camera. A few favourites.
        </p>
      </div>

      <div data-gallery className="relative flex h-[175vh] gap-3 overflow-hidden px-3 md:gap-6 md:px-6">
        {columns.map((c, ci) => (
          <div
            key={ci}
            data-col
            className={`relative flex w-1/2 flex-col gap-3 md:w-1/4 md:gap-6 ${ci > 1 ? "hidden md:flex" : ""}`}
            style={{ top: c.top }}
          >
            {[...photos.slice(ci * perCol, ci * perCol + perCol), ...photos.slice(ci * perCol, ci * perCol + perCol)].map((p, i) => (
              <figure key={p.src + i} className={`group relative w-full shrink-0 overflow-hidden rounded-lg ${aspect[p.ratio]}`}>
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent p-4 text-xs uppercase tracking-[0.14em] text-white transition-transform duration-500 group-hover:translate-y-0">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
