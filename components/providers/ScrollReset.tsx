"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * After every route change: go to the top, or to the #section in the URL
 * (like /#work from a project page), and recalculate triggers.
 */
export default function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const to = (target: number | HTMLElement) => {
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo(0, typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY);
    };
    to(0);
    ScrollTrigger.refresh();
    const id = window.location.hash.slice(1);
    if (!id) return;
    // Wait a frame so the new page has laid out and pinned sections have their spacing.
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) to(el);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, lenis]);

  return null;
}
