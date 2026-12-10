"use client";

import { cardVar, inkVar } from "@/lib/cardColours";

import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/content/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/motion";
import Magnetic from "@/components/ui/Magnetic";
import RevealText from "@/components/ui/RevealText";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A full product page: big title, the product in a frame that settles as you
 * scroll, overview that lights up word by word, numbered feature rows, more
 * screens with parallax, how it's built, a link to the live product and the
 * next project.
 */
export default function CaseStudy({ p, next }: { p: Project; next: Project }) {
  const root = useRef<HTMLElement>(null);
  const words = p.description.split(" ");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Title letters rise in, then the rest of the header fades up.
        gsap
          .timeline({ delay: 0.15 })
          .from(q("[data-char]"), { yPercent: 110, rotate: 6, duration: 1.1, stagger: 0.035, ease: "power4.out" })
          .from(q("[data-head-fade]"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.7");

        // Hero visual settles into place.
        gsap.fromTo(
          q("[data-hero-visual]"),
          { scale: 0.86, yPercent: 10, rotateX: 12 },
          {
            scale: 1,
            yPercent: 0,
            rotateX: 0,
            ease: "none",
            scrollTrigger: { trigger: q("[data-hero]")[0], start: "top bottom", end: "center center", scrub: true },
          },
        );
        q("[data-hero-phone]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: 18 + i * 10 },
            { yPercent: i % 2 ? 6 : -4, ease: "none", scrollTrigger: { trigger: q("[data-hero]")[0], start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Overview words light up as you read down.
        gsap.fromTo(
          q("[data-word]"),
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: q("[data-overview]")[0], start: "top 75%", end: "bottom 45%", scrub: true },
          },
        );

        // Feature rows: line draws across, then the text slides in.
        q("[data-feature]").forEach((row) => {
          const r = gsap.utils.selector(row);
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 85%" } })
            .from(r("[data-rule]"), { scaleX: 0, duration: 0.9, ease: "expo.out" })
            .from(r("[data-num]"), { yPercent: 100, duration: 0.6, ease: "power3.out" }, 0.1)
            .from(r("[data-ftext]"), { y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.15);
        });

        // Gallery parallax: each frame drifts at its own speed.
        q("[data-drift]").forEach((el) => {
          const amt = Number(el.dataset.drift);
          gsap.fromTo(el, { yPercent: amt }, { yPercent: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Stack chips pop in.
        gsap.from(q("[data-chip]"), {
          scale: 0.4,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "back.out(2.5)",
          scrollTrigger: { trigger: q("[data-build]")[0], start: "top 75%" },
        });
        gsap.from(q("[data-build-item]"), {
          x: -30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: q("[data-build]")[0], start: "top 70%" },
        });
      });
    },
    { scope: root, dependencies: [p.slug] },
  );

  const visualShots = p.cover ? p.phones.slice(0, 1) : p.phones;

  return (
    <article ref={root} className="overflow-x-clip">
      {/* Header */}
      <header className="px-6 pb-14 pt-32 md:px-10 md:pt-40">
        <div data-head-fade className="flex items-center justify-end">
          {/* <Link href="/#work" className="text-sm text-muted hover:text-fg">
            ← All work
          </Link> */}
          <p className="text-sm text-muted">
            {/* {p.year}  */}
          </p>
        </div>
        <h1 aria-label={p.name} className="font-display mt-8 overflow-hidden text-[19vw] md:text-[13vw]" style={{ lineHeight: 1.12 }}>
          {p.name.split("").map((c, i) => (
            <span key={i} aria-hidden data-char className="inline-block whitespace-pre pb-[0.08em]">
              {c}
            </span>
          ))}
        </h1>
        <div className="mt-8 grid gap-10 md:grid-cols-[3fr_2fr] md:items-end">
          <p data-head-fade className="font-display max-w-2xl text-3xl leading-tight md:text-5xl">
            {p.tagline}
          </p>
          <div data-head-fade className="flex md:justify-end">
            <Magnetic>
              <a
                href={p.link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2"
                style={{ backgroundColor: cardVar(p.slug, p.color), color: inkVar(p.slug, p.color) }}
              >
                Visit {p.link.label}
                <span
                  style={{ backgroundColor: inkVar(p.slug, p.color), color: cardVar(p.slug, p.color) }}
                  className="grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>
        </div>
        <dl data-head-fade className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-8 text-sm md:grid-cols-4">
          <div>
            <dt className="mb-1 text-muted">Timeline</dt>
            <dd>{p.dates}</dd>
          </div>
          <div>
            <dt className="mb-1 text-muted">Platform</dt>
            <dd>{p.platform}</dd>
          </div>
          <div className="col-span-2">
            <dt className="mb-1 text-muted">Built with</dt>
            <dd>{p.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      {/* Hero visual */}
      <section data-hero className="px-3 md:px-10 [perspective:1600px]">
        <div className="relative overflow-hidden rounded-3xl px-4 pt-10 md:px-16 md:pt-20" style={{ backgroundColor: cardVar(p.slug, p.color) }}>
          {p.cover ? (
            <div className="relative mx-auto max-w-6xl">
              <div data-hero-visual className="origin-bottom">
                <BrowserFrame shot={p.cover} url={p.link.label} dark={p.dark} priority className="rounded-b-none" sizes="(min-width: 768px) 80vw, 100vw" />
              </div>
              {visualShots[0] && (
                <div data-hero-phone className="absolute -bottom-10 right-2 hidden w-[19%] md:block">
                  <PhoneFrame shot={visualShots[0]} sizes="240px" />
                </div>
              )}
            </div>
          ) : (
            <div data-hero-visual className="mx-auto flex max-w-5xl origin-bottom justify-center gap-3 pb-10 md:gap-8 md:pb-16">
              {visualShots.map((s, i) => (
                <div key={s.src} data-hero-phone className={`w-1/4 max-w-[240px] ${i > 2 ? "hidden md:block" : ""}`}>
                  <PhoneFrame shot={s} sizes="240px" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Overview */}
      <section data-overview className="mx-auto max-w-5xl px-6 py-28 md:py-40">
        <p aria-label={p.description} className="font-display text-3xl leading-[1.15] md:text-5xl">
          {words.map((w, i) => (
            <span key={i} aria-hidden data-word className="inline-block pr-[0.25em]">
              {w}
            </span>
          ))}
        </p>
      </section>

      {/* Problem */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-[1fr_2fr] md:px-10 md:pb-32">
        <h2 className="font-display text-3xl md:text-4xl">The problem</h2>
        <RevealText as="p" className="text-xl leading-relaxed md:text-2xl">
          {p.problem}
        </RevealText>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 pb-28 md:px-10 md:pb-40">
        <RevealText as="h2" className="font-display mb-12 text-5xl md:text-7xl">
          What it does
        </RevealText>
        <ol>
          {p.features.map((f, i) => (
            <li key={f.title} data-feature className="group relative grid gap-3 py-8 md:grid-cols-[6rem_1fr_1.3fr] md:items-center md:gap-10 md:py-10">
              <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
              <span className="block overflow-hidden">
                <span data-num className="font-display block text-2xl text-muted transition-colors duration-300 group-hover:text-accent">
                  {pad(i + 1)}
                </span>
              </span>
              <div data-ftext>
                <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                  {f.title}
                </h3>
              </div>
              <p data-ftext className="max-w-md text-muted md:text-lg">
                {f.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* More screens */}
      {(p.gallery.length > 0 || (p.cover && p.phones.length > 0)) && (
        <section className="px-3 pb-28 md:px-10 md:pb-40">
          <div className="mx-auto grid max-w-6xl items-start gap-6 md:grid-cols-[3fr_1fr] md:gap-10">
            {p.gallery[0] && (
              <div data-drift="4">
                <BrowserFrame shot={p.gallery[0]} url={p.link.label} dark={p.dark} />
              </div>
            )}
            {p.phones[0] && p.cover && (
              <div data-drift="-10" className="mx-auto w-2/3 md:mt-24 md:w-full">
                <PhoneFrame shot={p.phones[0]} sizes="320px" />
              </div>
            )}
            {p.gallery[1] && (
              <div data-drift="6" className="md:col-span-2 md:mx-auto md:w-3/4">
                <BrowserFrame shot={p.gallery[1]} url={p.link.label} dark={p.dark} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* How it's built */}
      <section data-build className="mx-auto grid max-w-6xl gap-10 px-6 pb-28 md:grid-cols-[1fr_2fr] md:px-10 md:pb-40">
        <div>
          <h2 className="font-display mb-6 text-3xl md:text-4xl">How it&apos;s built</h2>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} data-chip className="rounded-full border border-line px-4 py-1.5 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <ul className="space-y-5">
          {p.build.map((b) => (
            <li key={b} data-build-item className="flex gap-4 text-lg leading-relaxed md:text-xl">
              <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Live link */}
      <section className="px-6 pb-28 text-center md:px-10">
        <a
          href={p.link.href}
          target="_blank"
          rel="noreferrer"
          className="font-display group inline-flex items-baseline gap-4 text-5xl underline decoration-line decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-accent md:text-8xl"
        >
          {p.link.label}
          <span className="inline-block text-[0.6em] transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2">↗</span>
        </a>
      </section>

      {/* Next project */}
      <Link
        href={`/work/${next.slug}`}
        style={{ "--i": inkVar(next.slug, next.color) } as React.CSSProperties}
        className="group relative block overflow-hidden border-t border-line px-6 py-20 md:px-10 md:py-28">
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100"
          style={{ backgroundColor: cardVar(next.slug, next.color) }}
        />
        <span className="relative block">
          <span className="mb-4 block text-muted transition-colors duration-500 group-hover:text-[var(--i)] group-hover:opacity-70">Next project</span>
          <span className="font-display flex items-center justify-between gap-6 text-[15vw] leading-none transition-colors duration-500 group-hover:text-[var(--i)] md:text-[9vw]">
            {next.name}
            <span className="text-[0.5em] transition-transform duration-500 group-hover:translate-x-3">→</span>
          </span>
        </span>
      </Link>
    </article>
  );
}
