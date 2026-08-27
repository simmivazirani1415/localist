import { Reveal } from "@/components/ui/Reveal";

/** Section 4.4 */
export function Positioning() {
  return (
    <section className="shell py-section">
      <Reveal>
        <p className="eyebrow">Not just software</p>
      </Reveal>

      <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <h2 className="text-display-lg">
            AI can answer. People can solve. Kratya makes sure the whole thing works.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="lg:pt-2">
          <p className="max-w-prose text-lg leading-relaxed text-ink-70">
            Most CX software stops at the dashboard. Most BPOs stop at handling the conversation. Kratya connects
            the two — AI handles what it can, expert agents step in when they should, and every conversation feeds
            back into the system.
          </p>
          <p className="mt-7 border-l-2 border-clay pl-5 font-display text-xl leading-snug tracking-[-0.02em]">
            One operation. One loop. One team accountable for the number.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
