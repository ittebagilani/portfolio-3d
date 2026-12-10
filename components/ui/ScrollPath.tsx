"use client";

import { useEffect, useRef, useState } from "react";
import { useTweaks } from "@/lib/useTweaks";
import type { PathSettings } from "@/lib/tweaks";
import { gsap } from "@/lib/gsap";

type Pt = [number, number];

/** Points for the chosen shape, in px, top to bottom of a W x H box. */
function shapePoints(s: PathSettings, W: number, H: number): Pt[] {
  const cx = (s.center / 100) * W;
  const A = (s.amplitude / 100) * W;
  const N = 900;
  const pts: Pt[] = [];
  if (s.shape === "zigzag") {
    const n = Math.max(1, Math.round(s.turns * 2));
    for (let i = 0; i <= n; i++) pts.push([i === 0 || i === n ? cx : cx + (i % 2 ? A : -A), (i / n) * H]);
    return pts;
  }
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const th = t * Math.PI * 2 * s.turns;
    let x = cx;
    let y = t * H;
    if (s.shape === "wave") x = cx + A * Math.sin(th);
    else if (s.shape === "scribble") x = cx + A * (0.68 * Math.sin(th) + 0.32 * Math.sin(th * 2.7 + 1.3));
    else if (s.shape === "loops") {
      // A stretched cycloid: the line swings side to side and curls back on
      // itself once per turn.
      const pitch = H / s.turns;
      const r = Math.min(A * 0.45, pitch * 0.32);
      x = cx + A * 0.55 * Math.sin(th) + r * Math.sin(th * 2);
      y = t * H - r * 1.4 * Math.cos(th * 2) + r * 1.4;
    }
    pts.push([x, Math.min(Math.max(y, 0), H)]);
  }
  return pts;
}

/** Smooth path through points (Catmull-Rom to cubic Bezier). */
function toPath(pts: Pt[], smooth: boolean) {
  if (!smooth) return "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L");
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/**
 * A line that draws itself down the page as you scroll, with its tip held at
 * a set point in the viewport. Works for any shape, including ones that loop
 * back up, by mapping scroll depth to the furthest point drawn so far.
 *
 * It starts with a raindrop: a drop falls onto the start point, squashes and
 * sends out ripples, then the line grows out of the splash. When the line
 * reaches its end it wilts (thinner, faded, muted) and a last drip falls off
 * the tip. Both play in reverse when you scroll back.
 *
 * An element marked data-path-gap (the projects) splits the line in two: the
 * tip waits just above it while you scroll through, then carries on below.
 */
export default function ScrollPath() {
  const { path: s } = useTweaks();
  const box = useRef<HTMLDivElement>(null);
  const pathEl = useRef<SVGPathElement>(null);
  const drop = useRef<SVGGElement>(null);
  const drip = useRef<SVGCircleElement>(null);
  const seg1 = useRef<SVGPathElement>(null); // visible first piece
  const seg2 = useRef<SVGPathElement>(null); // visible second piece
  const [size, setSize] = useState({ w: 0, h: 0, g0: 0, g1: 0 });

  useEffect(() => {
    const el = box.current!;
    const gapEl = el.parentElement?.querySelector<HTMLElement>("[data-path-gap]") ?? null;
    const measure = () => {
      let g0 = 0;
      let g1 = 0;
      if (gapEl) {
        const top = el.getBoundingClientRect().top;
        const r = gapEl.getBoundingClientRect();
        g0 = Math.round(r.top - top + 40);
        g1 = Math.round(r.bottom - top);
      }
      setSize({ w: el.clientWidth, h: el.clientHeight, g0, g1 });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (gapEl) ro.observe(gapEl);
    return () => ro.disconnect();
  }, []);

  // Build the shape over the height without the gap, then push everything
  // after the gap down past it, as a second piece of the same line.
  const smooth = s.shape !== "zigzag";
  const gapH = size.g1 > size.g0 ? size.g1 - size.g0 : 0;
  const pts = size.w && size.h ? shapePoints(s, size.w, size.h - gapH) : null;
  let d = "";
  let d1 = "";
  let d2 = "";
  if (pts) {
    const cut = gapH ? pts.findIndex((p) => p[1] > size.g0) : -1;
    if (cut > 1) {
      const a = pts.slice(0, cut);
      const b = pts.slice(cut - 1).map((p): Pt => [p[0], p[1] + gapH]);
      d1 = toPath(a, smooth);
      d2 = toPath(b, smooth);
      d = d1 + d2;
    } else d = toPath(pts, smooth);
  }
  const start = pts ? pts[0] : [0, 0];

  useEffect(() => {
    const el = pathEl.current;
    const dropEl = drop.current;
    const dripEl = drip.current;
    if (!el || !d || !dropEl || !dripEl) return;
    const total = el.getTotalLength();
    // Lookup from scroll depth to drawn length. Following only the deepest y
    // reached makes a loop that curls back up draw in one burst, so the depth
    // is blended with steady progress along the line. The result always
    // increases, which spreads each loop over more scroll.
    const samples = 800;
    const SPREAD = 0.6; // 0 = follow depth only, 1 = steady progress only
    const lens: number[] = [];
    const maxY: number[] = [];
    // Where the first piece ends and the second begins, for the pause.
    const len1 = d2 && seg1.current ? seg1.current.getTotalLength() : -1;
    const endY = el.getPointAtLength(total).y;
    const drawnH = Math.max(1, endY - (len1 > 0 ? gapH : 0)); // height the line itself covers
    const depthAt = (l: number, deepest: number) =>
      (1 - SPREAD) * deepest + SPREAD * ((l / total) * drawnH + (len1 > 0 && l > len1 ? gapH : 0));
    let deepest = 0;
    for (let i = 0; i <= samples; i++) {
      const l = (i / samples) * total;
      deepest = Math.max(deepest, el.getPointAtLength(l).y);
      lens.push(l);
      maxY.push(depthAt(l, deepest));
    }
    let deep1 = 0;
    if (len1 > 0) for (let i = 0; i <= samples && lens[i] <= len1; i++) deep1 = Math.max(deep1, el.getPointAtLength(lens[i]).y);
    const holdFrom = len1 > 0 ? depthAt(len1, Math.max(deep1, el.getPointAtLength(len1).y)) : 0;
    const holdTo = len1 > 0 ? holdFrom + gapH : 0;
    // The combined path (el) is only measured. Browsers restart dashes at
    // each piece, so the line is drawn as one or two visible paths.
    const v1 = seg1.current!;
    const v2 = d2 ? seg2.current : null;
    const l1 = v1.getTotalLength();
    const l2 = v2 ? v2.getTotalLength() : 0;
    const vis = v2 ? [v1, v2] : [v1];
    v1.style.strokeDasharray = `${l1} ${l1 + 1}`;
    if (v2) v2.style.strokeDasharray = `${l2} ${l2 + 1}`;
    const paint = (len: number) => {
      // Hide a piece with nothing drawn, or its round cap shows as a dot.
      v1.style.strokeDashoffset = `${l1 - Math.min(len, l1)}`;
      v1.style.visibility = len > 0.5 ? "" : "hidden";
      if (v2) {
        v2.style.strokeDashoffset = `${l2 - Math.max(0, Math.min(len - l1, l2))}`;
        v2.style.visibility = len - l1 > 0.5 ? "" : "hidden";
      }
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      paint(total);
      gsap.set(dropEl, { autoAlpha: 0 });
      gsap.set(dripEl, { autoAlpha: 0 });
      return;
    }

    const q = gsap.utils.selector(dropEl);
    const body = q("[data-drop]")[0];
    const rings = q("[data-ring]");
    const splash = q("[data-splash]");

    // The drop: falls, squashes on impact, ripples spread, splash bits fly.
    gsap.set(dropEl, { autoAlpha: 0 });
    const plop = gsap
      .timeline({ paused: true, onComplete: () => (phase = "live") })
      .set(dropEl, { autoAlpha: 1 })
      .fromTo(
        body,
        { y: -window.innerHeight * 0.35, scaleX: 0.7, scaleY: 1.4, opacity: 1, transformOrigin: "50% 100%" },
        { y: 0, duration: 0.42, ease: "power2.in" },
      )
      .to(body, { scaleX: 1.9, scaleY: 0.3, duration: 0.08, ease: "power1.out" })
      .to(body, { scaleX: 0.4, scaleY: 0.4, opacity: 0, duration: 0.22, ease: "power2.out" })
      .fromTo(
        rings,
        { attr: { r: 2 }, opacity: 0.9, strokeWidth: (i) => s.width * (0.5 - i * 0.15) },
        { attr: { r: (i) => s.width * (4 + i * 3.2) }, opacity: 0, strokeWidth: 0.5, duration: 0.9, stagger: 0.12, ease: "expo.out" },
        "<-0.08",
      )
      .fromTo(
        splash,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        {
          keyframes: { y: [0, -s.width * 3, s.width * 0.6], easeEach: "sine.inOut" },
          x: (i) => (i - (splash.length - 1) / 2) * s.width * 2.2,
          scale: 0.2,
          opacity: 0,
          duration: 0.6,
          ease: "power1.out",
        },
        "<",
      );
    const impactAt = 0.5;

    // Wilting at the bottom: the line drains of colour and thins out, and a
    // final drip falls off the tip.
    const wilt = gsap
      .timeline({ paused: true, onReverseComplete: () => gsap.set(vis, { clearProps: "stroke,strokeOpacity,strokeWidth" }) })
      .to(vis, { stroke: "var(--muted)", strokeOpacity: s.opacity * 0.35, strokeWidth: s.width * 0.45, duration: 1.4, ease: "power2.inOut" }, 0)
      .fromTo(dripEl, { autoAlpha: 0, y: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 0.15)
      .to(dripEl, { y: () => window.innerHeight * 0.4, scaleY: 1.4, duration: 0.7, ease: "power2.in" }, 0.6)
      .to(dripEl, { autoAlpha: 0, duration: 0.2 }, 1.15);

    let phase: "idle" | "plop" | "live" = "idle";
    let shown = 0; // length drawn on screen, eased toward the scroll target
    let wilted = false;

    const goalLength = () => {
      const top = box.current?.getBoundingClientRect().top ?? 0;
      const target = window.innerHeight * s.lead - top; // y inside the box
      if (target <= 0) return 0;
      if (len1 > 0 && target >= holdFrom && target <= holdTo) return len1; // paused over the gap
      let lo = 0;
      let hi = samples;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (maxY[mid] < target) lo = mid + 1;
        else hi = mid;
      }
      if (lo > samples) return total;
      if (lo === 0) return 0;
      // Between two samples: move along by how far the target is between them.
      const y0 = maxY[lo - 1];
      const y1 = maxY[lo];
      const f = y1 - y0 > 1 && y1 - y0 < 200 ? Math.min(1, Math.max(0, (target - y0) / (y1 - y0))) : 0;
      return lens[lo - 1] + f * (lens[lo] - lens[lo - 1]);
    };

    const tick = () => {
      const goal = goalLength();
      if (phase === "idle" && goal > 0) {
        phase = "plop";
        plop.restart();
      } else if (goal <= 0 && shown < 1 && phase !== "idle") {
        phase = "idle";
        plop.pause(0);
        gsap.set(dropEl, { autoAlpha: 0 });
      }
      // Hold the line back until the drop has landed.
      const allowed = phase === "live" || (phase === "plop" && plop.time() > impactAt) ? goal : 0;
      shown += (allowed - shown) * 0.18;
      if (Math.abs(allowed - shown) < 0.5) shown = allowed;
      paint(shown);

      // Tip position for the drip.
      const atBottom = shown >= total * 0.995; // reached the end of the line
      if (atBottom && !wilted && shown > 0) {
        wilted = true;
        const p = el.getPointAtLength(shown);
        gsap.set(dripEl, { attr: { cx: p.x, cy: p.y } });
        wilt.timeScale(1).play();
      } else if (!atBottom && wilted) {
        wilted = false;
        wilt.timeScale(2.5).reverse();
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      plop.kill();
      wilt.kill();
      gsap.set(vis, { clearProps: "stroke,strokeOpacity,strokeWidth" });
    };
  }, [d, d1, d2, gapH, s.lead, s.width, s.opacity]);

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-x-clip"
      style={{ zIndex: s.layer === "front" ? 30 : -1, display: s.show ? undefined : "none" }}
    >
      <svg width={size.w} height={size.h} className="block overflow-visible">
        <path ref={pathEl} d={d} fill="none" stroke="none" />
        {[d1 || d, d2].map((dd, k) =>
          dd ? (
            <path
              key={k}
              ref={k ? seg2 : seg1}
              d={dd}
              fill="none"
              stroke={`var(--${s.color})`}
              strokeOpacity={s.opacity}
              strokeWidth={s.width}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null,
        )}
        <g ref={drop} transform={`translate(${start[0]} ${start[1] + s.width / 2})`} style={{ visibility: "hidden" }}>
          {[0, 1, 2].map((i) => (
            <circle key={i} data-ring cx={0} cy={0} r={0} fill="none" stroke={`var(--${s.color})`} opacity={0} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} data-splash cx={0} cy={0} r={s.width * 0.28} fill={`var(--${s.color})`} opacity={0} />
          ))}
          {/* Teardrop, tip up, sitting on the start point. */}
          <g transform={`translate(0 ${s.width * 0.6})`}>
          <path
            data-drop
            d={`M0 ${-s.width * 2.6} C ${s.width * 0.5} ${-s.width * 1.6} ${s.width * 1.05} ${-s.width * 1.05} ${s.width * 1.05} ${-s.width * 0.45} A ${s.width * 1.05} ${s.width * 1.05} 0 0 1 ${-s.width * 1.05} ${-s.width * 0.45} C ${-s.width * 1.05} ${-s.width * 1.05} ${-s.width * 0.5} ${-s.width * 1.6} 0 ${-s.width * 2.6}Z`}
            fill={`var(--${s.color})`}
            fillOpacity={s.opacity}
          />
          </g>
        </g>
        <circle ref={drip} r={s.width * 0.42} fill="var(--muted)" style={{ visibility: "hidden" }} />
      </svg>
    </div>
  );
}
