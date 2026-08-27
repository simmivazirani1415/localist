import { metrics, secondaryMetric } from "@/lib/metrics";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

/** Section 4.6 — outcomes, not numbers. Each carries the line that explains it. */
export function Metrics() {
  return (
    <section id="outcomes" className="scroll-mt-20 bg-console py-section text-white">
      <div className="shell">
        <Reveal>
          <p className="eyebrow-dark">Outcomes</p>
          <h2 className="mt-5 max-w-3xl text-display-md text-white">
            What you should expect, and what each number actually means.
          </h2>
        </Reveal>

        <dl className="mt-14 grid gap-px border border-rule-dark bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 0.06} className="bg-console p-6">
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <p className="whitespace-nowrap font-mono text-[clamp(1.85rem,2.6vw,2.5rem)] leading-none tracking-[-0.04em]">
                  {metric.value !== null ? (
                    <CountUp value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                  ) : (
                    metric.display
                  )}
                </p>
                <p className="mt-4 text-[15px] font-medium text-white/90">{metric.label}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">{metric.line}</p>
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[12px] text-white/55">
            <span className="text-white/80">{secondaryMetric.display}</span> {secondaryMetric.label} —{" "}
            {secondaryMetric.line}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
