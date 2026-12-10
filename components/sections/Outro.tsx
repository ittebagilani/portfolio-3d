import { site } from "@/content/site";
import Magnetic from "@/components/ui/Magnetic";
import RevealText from "@/components/ui/RevealText";

// A breather after the projects, where the scroll line picks up again before
// the footer.
export default function Outro() {
  const github = site.socials.find((s) => s.label === "GitHub");
  return (
    <section data-section="outro" className="flex min-h-[110vh] flex-col items-center justify-center px-6 text-center">
      <RevealText as="h2" className="font-display max-w-4xl text-5xl md:text-8xl" style={{ lineHeight: 1.08 }}>
        Want to see <span className="italic pr-[0.15em]">more?</span>
      </RevealText>
      {github && (
        <div className="mt-10">
          <Magnetic>
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-block rounded-full border border-fg bg-fg px-7 py-3.5 text-base text-bg transition-colors duration-300 hover:bg-bg hover:text-fg"
            >
              See it on GitHub ↗
            </a>
          </Magnetic>
        </div>
      )}
    </section>
  );
}
