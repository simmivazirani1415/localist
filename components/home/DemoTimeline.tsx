import { afterBooking } from "@/lib/how-it-works";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Section 4.14 — what happens after you hit book.
 * Timings are placeholders until the founder confirms them.
 */
export function DemoTimeline() {
  return (
    <section className="shell py-section">
      <SectionHeading eyebrow="After you book" title="What happens after you hit book." />

      <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {afterBooking.map((step, i) => (
          <Reveal as="li" key={step.n} delay={i * 0.06} className="relative bg-paper-raised p-6">
            <span className="font-mono text-[11px] text-clay">{step.n}</span>
            <h3 className="mt-5 font-display text-xl tracking-[-0.025em]">{step.title}</h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-ink-70">{step.line}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
