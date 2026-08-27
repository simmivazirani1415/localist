import { trustPoints } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

/** Section 4.13 — plain reassurance, not spectacle. */
export function SecurityStrip() {
  return (
    <section className="hairline bg-paper-sunk py-section">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Security & enterprise trust</p>
          <h2 className="mt-6 text-display-sm">Built for real-world CX, including regulated work.</h2>
        </Reveal>

        <Reveal delay={0.06}>
          <dl className="divide-y divide-rule border-y border-rule">
            {trustPoints.map((point) => (
              <div key={point.label} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8">
                <dt className="font-mono text-[13px] sm:w-[230px] sm:shrink-0">{point.label}</dt>
                <dd className="text-[14.5px] text-ink-70">{point.note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
