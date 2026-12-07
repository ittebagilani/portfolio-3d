import Link from "next/link";

// Phase 4 swaps this for the playful 3D physics 404.
export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="font-display text-[30vw] leading-none md:text-[20vw]">404</p>
      <p className="text-muted">This page wandered off.</p>
      <Link href="/" className="rounded-full border border-line px-6 py-3 hover:bg-fg hover:text-bg">
        Back home
      </Link>
    </section>
  );
}
