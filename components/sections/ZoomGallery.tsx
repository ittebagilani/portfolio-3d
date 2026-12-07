"use client";

import Image from "next/image";
import { useRef } from "react";
import { projects } from "@/content/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";

// Seven images in a sticky frame, each zooming past the camera at its own
// rate across 300vh (Zoom Parallax).
const slots = [
  "left-[37.5%] top-[37.5%] h-1/4 w-1/4",
  "left-[40%] top-[7%] h-[28%] w-[33%]",
  "left-[17.5%] top-[30%] h-[42%] w-[19%]",
  "left-[63%] top-[38%] h-1/4 w-[22%]",
  "left-[41%] top-[64%] h-[25%] w-[19%]",
  "left-[16%] top-[74%] h-[22%] w-[25%]",
  "left-[61%] top-[65%] h-[18%] w-[15%]",
];
const scales = [4, 5, 6, 5, 6, 8, 9];

export default function ZoomGallery() {
  const root = useRef<HTMLElement>(null);
  const images = projects.flatMap((p) => [p.cover, ...p.gallery]).slice(0, slots.length);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-zoom]", root.current).forEach((el, i) => {
          tl.to(el, { scale: scales[i], ease: "none" }, 0);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="zoom-gallery" className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {images.map((src, i) => (
          <div key={src} data-zoom className="absolute inset-0 will-change-transform">
            <div className={`absolute overflow-hidden ${slots[i]}`}>
              <Image src={src} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
