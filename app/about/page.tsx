import type { Metadata } from "next";
import { aboutHero, sanskritNote, timeline } from "@/lib/about";
import { DemoButton } from "@/components/ui/DemoButton";
import { Reveal } from "@/components/ui/Reveal";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutHero.body,
};

export default function AboutPage() {
  return (
    <>
      <section className="shell py-14 lg:py-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h1 className="mt-6 max-w-4xl text-display-xl">{aboutHero.title}</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">{aboutHero.body}</p>
        </Reveal>
      </section>

      <section className="hairline bg-paper-sunk py-section">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">How we got here</p>
          </Reveal>

          <ol className="mt-10">
            {timeline.map((entry, i) => (
              <Reveal as="li" key={entry.label} delay={i * 0.05}>
                <div className="grid gap-3 border-t border-rule py-7 sm:grid-cols-[64px_minmax(0,260px)_1fr] sm:gap-8">
                  <span className="font-mono text-[11px] text-clay">0{i + 1}</span>
                  <h2 className="font-display text-xl tracking-[-0.025em]">{entry.label}</h2>
                  <p className="max-w-prose text-[15px] leading-relaxed text-ink-70">{entry.line}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-section">
        <Reveal>
          <figure className="max-w-3xl">
            <blockquote className="font-display text-display-md">{sanskritNote}</blockquote>
            <figcaption className="mt-6 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-50">
              Sanskrit · the name
            </figcaption>
          </figure>

          <div className="mt-12 flex flex-wrap gap-3">
            <DemoButton label={primaryCta} source="about-cta" />
            <a href={`mailto:${site.email}`} className="btn-secondary">
              Talk to the founder
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
