"use client";

import { useEffect } from "react";

/**
 * Pixel cursor trail (after Olivier Larose's Pixel Cursor Trailing): the area
 * is split into 20 columns of square cells; a cell lights up when the pointer
 * enters it and clears a moment later.
 *
 * The lit cells are drawn as a clip-path on `overlay`, an inverted copy of the
 * content (fg background, bg text) stacked on top. So each lit cell shows the
 * content in inverted colours. This avoids mix-blend-mode, which Safari renders
 * unreliably inside sticky, clipped containers.
 */
export default function PixelTrail({
  overlay,
  columns = 20,
  hold = 260,
  fade = 220,
}: {
  overlay: React.RefObject<HTMLElement | null>;
  columns?: number;
  hold?: number;
  fade?: number;
}) {
  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    const host = el.parentElement!;
    const lit = new Map<number, number>(); // cell index -> time lit
    let cell = 0;
    let cols = columns;
    let rows = 0;
    let raf = 0;
    const HIDE = "inset(50%)";
    el.style.setProperty("clip-path", HIDE);
    // Touch screens and phones skip the trail: there is no cursor to follow.
    if (window.matchMedia("(hover: none), (max-width: 767px)").matches) return;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      cols = width < 640 ? Math.round(columns * 0.6) : columns;
      cell = width / cols;
      rows = Math.ceil(height / cell);
    };

    const draw = () => {
      raf = 0;
      const now = performance.now();
      let d = "";
      for (const [i, t] of lit) {
        const age = now - t;
        if (age > hold + fade) {
          lit.delete(i);
          continue;
        }
        // Full cell while held, then it shrinks to its centre as it fades.
        const s = age < hold ? 1 : 1 - (age - hold) / fade;
        const size = cell * s + (s === 1 ? 0.5 : 0); // +0.5px hides hairline gaps
        const x = (i % cols) * cell + (cell - size) / 2;
        const y = Math.floor(i / cols) * cell + (cell - size) / 2;
        d += `M${x.toFixed(1)} ${y.toFixed(1)}h${size.toFixed(1)}v${size.toFixed(1)}h${(-size).toFixed(1)}Z`;
      }
      el.style.setProperty("clip-path", d ? `path("${d}")` : HIDE);
      if (lit.size) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const cx = Math.floor((e.clientX - r.left) / cell);
      const cy = Math.floor((e.clientY - r.top) / cell);
      if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return;
      lit.set(cy * cols + cx, performance.now());
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    return () => {
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [overlay, columns, hold, fade]);

  return null;
}
