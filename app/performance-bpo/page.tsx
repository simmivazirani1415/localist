import type { Metadata } from "next";
import Link from "next/link";
import { humanProofPoints } from "@/lib/metrics";
import { loopNodes } from "@/lib/loop";
import { DemoButton } from "@/components/ui/DemoButton";
import { Reveal } from "@/components/ui/Reveal";
import { Storyboard } from "@/components/home/Storyboard";
import { primaryCta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Performance BPO",
  description:
    "AI shouldn't have to pretend it can handle everything. When a conversation needs judgment, a trained Kratya agent steps in with the context already loaded.",
};

const beliefs = [
  {
    title: "The handoff is the product",
    line: "Most operations lose the customer at the transfer. We measure the handoff like a feature: under two seconds, with context intact.",
  },
  {
    title: "Agents are scored, not sampled",
    line: "100% of human conversations are scored by Lens against your SOPs — the same rubric the AI is held to.",
  },
  {
    title: "Coaching is the output",
    line: "A low score isn't a report line. It's a coaching item with the clip attached and a named owner.",
  },
  {
    title: "One partner on the SOW",
    line: "AI, agents and quality sit under one contract. Nobody gets to point at the other vendor.",
  },
];

export default function PerformanceBpoPage() {
  return (
    <>
      <section className="shell py-14 lg:py-20">
        <Reveal>
          <p className="eyebrow">The human side of AI</p>
          <h1 className="mt-6 max-w-4xl text-display-xl">
            AI shouldn&rsquo;t have to pretend it can handle everything.
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">
            When a conversation needs judgment, a trained Kratya agent steps in with the customer&rsquo;s history,
            the conversation and the right SOP already in front of them. No starting over. No &ldquo;please explain
            your issue again.&rdquo;
          </p>
          <div className="mt-9">
            <DemoButton label={primaryCta} source="bpo-hero" />
          </div>
        </Reveal>
      </section>

      <section className="shell">
        <Reveal>
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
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
      </section>

      <section className="shell py-section">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">The handoff</p>
            <h2 className="mt-6 text-display-sm">What a person actually receives.</h2>
            <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-70">
              The transfer isn&rsquo;t a warm phrase and a dropped call. It is a packet: the transcript, the reason
              the AI stopped, the records it already pulled, and the SOP open at the right step.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <Storyboard frame="escalate" />
          </Reveal>
        </div>
      </section>

      <section className="hairline bg-paper-sunk py-section">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">How we run it</p>
            <h2 className="mt-6 max-w-3xl text-display-sm">
              A BPO that is measured like software, not like a headcount line.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {beliefs.map((belief, i) => (
              <Reveal as="li" key={belief.title} delay={(i % 2) * 0.06} className="bg-paper-raised p-7">
                <h3 className="font-display text-xl tracking-[-0.025em]">{belief.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-70">{belief.line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-section">
        <Reveal>
          <p className="eyebrow">Same loop</p>
          <h2 className="mt-6 max-w-3xl text-display-sm">
            Human conversations run through exactly the same loop.
          </h2>
          <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            {loopNodes.map((node, i) => (
              <li key={node.key} className="flex items-center gap-3">
                <span className="rounded-sm border border-rule px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                  {node.label}
                </span>
                {i < loopNodes.length - 1 ? <span className="text-ink-30">→</span> : null}
              </li>
            ))}
          </ol>
          <div className="mt-9 flex flex-wrap gap-3">
            <DemoButton label="See how the human loop works" source="bpo-cta" />
            <Link href="/products/lens" className="btn-secondary">
              How scoring works
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
