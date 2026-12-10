"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";

/** Slides its text up from behind a mask when it scrolls into view. */
export default function RevealText({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  style,
}: {
  style?: React.CSSProperties;
  children: React.ReactNode;
  className?: string;
  as?: "div" | "h2" | "h3" | "p";
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current!.querySelector("[data-inner]"), {
          yPercent: 110,
          rotate: 3,
          duration: 1.1,
          delay,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start: "top 90%" },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={`overflow-hidden ${className}`} style={style}>
      <span data-inner className="block origin-top-left pb-[0.12em]">
        {children}
      </span>
    </Tag>
  );
}
