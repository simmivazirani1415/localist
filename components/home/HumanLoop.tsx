import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { humanProofPoints } from "@/lib/metrics";
import { Reveal } from "@/components/ui/Reveal";

/** Section 4.11 */
export function HumanLoop() {
  return (
    <section className="hairline bg-paper-sunk py-section">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">The human side of AI</p>
          <h2 className="mt-6 text-display-md">AI shouldn&rsquo;t have to pretend it can handle everything.</h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">
            When a conversation needs judgment, a trained Kratya agent steps in with the customer&rsquo;s history,
            the conversation and the right SOP already in front of them. No starting over. No &ldquo;please explain
            your issue again.&rdquo;
          </p>
          <Link href="/performance-bpo" className="btn-secondary mt-9">
            See how the human loop works
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {humanProofPoints.map((point) => (
              <div key={point.label} className="bg-paper-raised p-6">
                <dt className="sr-only">{point.label}</dt>
                <dd>
                  <p className="font-mono text-3xl leading-none tracking-[-0.03em]">{point.value}</p>
                  <p className="mt-3 text-[13.5px] leading-snug text-ink-70">{point.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
