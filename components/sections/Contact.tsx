import { site } from "@/content/site";
import Magnetic from "@/components/ui/Magnetic";
import RevealText from "@/components/ui/RevealText";

// The page lifts away to reveal this footer, fixed underneath (Sticky Footer).
export default function Contact() {
  return (
    <div
      id="contact"
      className="relative h-screen"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <footer
        data-section="contact"
        className="fixed bottom-0 flex h-screen w-full flex-col justify-between bg-fg px-6 pb-8 pt-28 text-bg md:px-10"
      >
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.18em] opacity-60">Contact</p>
          <RevealText as="h2" className="font-display text-[15vw] md:text-[11vw]">
            Wanna get <span className="italic">in touch?</span>
          </RevealText>
          <p className="mt-8 max-w-md">{site.availability}</p>
        </div>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="block rounded-full bg-bg px-8 py-5 text-lg text-fg transition-colors hover:bg-accent hover:text-bg"
            >
              {site.email}
            </a>
          </Magnetic>
          <ul className="flex gap-6 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <Magnetic>
                  <a href={s.href} target="_blank" rel="noreferrer" className="block px-2 py-1 hover:opacity-60">
                    {s.label}
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex justify-between border-t border-bg/15 pt-6 text-xs opacity-60">
          <span>{site.name}</span>
          <span>© 2026</span>
        </div>
      </footer>
    </div>
  );
}
