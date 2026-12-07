import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.name} | ${site.name}`, description: p.summary } : {};
}

// Phase 4 adds the card-to-hero shared transition, parallax image columns
// and the scroll-into "Next project" footer.
export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      <header className="px-6 pb-16 pt-36 md:px-10">
        <Link href="/#work" className="eyebrow hover:text-fg">
          ← All work
        </Link>
        <h1 className="font-display mt-10 text-[18vw] md:text-[12vw]">{p.name}</h1>
        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-4">
          <div>
            <p className="eyebrow mb-2">Dates</p>
            <p>{p.dates}</p>
          </div>
          <div>
            <p className="eyebrow mb-2">Stack</p>
            <p>{p.stack.join(", ")}</p>
          </div>
          <div>
            <p className="eyebrow mb-2">Live</p>
            <a href={p.link.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
              {p.link.label}
            </a>
          </div>
          <p className="text-muted md:col-span-1">{p.summary}</p>
        </div>
      </header>

      <div className="relative mx-6 aspect-[16/9] overflow-hidden rounded-3xl md:mx-10">
        <Image src={p.cover} alt={`${p.name} cover (placeholder image)`} fill priority sizes="100vw" className="object-cover" />
      </div>

      <section className="mx-auto max-w-3xl px-6 py-32">
        <p className="eyebrow mb-6">Overview</p>
        <p className="font-display text-4xl leading-tight md:text-5xl">{p.description}</p>
      </section>

      <section className="grid gap-6 px-6 md:grid-cols-2 md:px-10">
        {p.gallery.map((src, n) => (
          <div key={src} className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${n % 2 ? "md:mt-32" : ""}`}>
            <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </section>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-32 block border-t border-line px-6 py-24 md:px-10"
      >
        <p className="eyebrow mb-6">Next project</p>
        <p className="font-display text-[16vw] transition-opacity group-hover:opacity-60 md:text-[10vw]">
          {next.name}
        </p>
      </Link>
    </article>
  );
}
