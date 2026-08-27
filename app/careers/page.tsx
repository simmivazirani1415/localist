import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { careersClosing, careersHero, hiringProcess, openRoles, values, whyKratya } from "@/lib/careers";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: careersHero.sub,
};

export default function CareersPage() {
  return (
    <>
      <section className="shell py-14 lg:py-20">
        <Reveal>
          <p className="eyebrow">Careers</p>
          <h1 className="mt-6 max-w-4xl text-display-xl">{careersHero.title}</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">{careersHero.sub}</p>
          <a href={`mailto:${site.careersEmail}`} className="btn-primary mt-9">
            Write to us
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>
      </section>

      <section className="shell">
        <ul className="grid gap-px border border-rule bg-rule md:grid-cols-3">
          {whyKratya.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.06} className="bg-paper-raised p-7">
              <h2 className="font-display text-xl tracking-[-0.025em]">{item.title}</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-70">{item.line}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="shell py-section">
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-6 max-w-3xl text-display-md">Five things we actually hold each other to.</h2>
        </Reveal>

        <dl className="mt-12 divide-y divide-rule border-y border-rule">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.04}>
              <div className="grid gap-2 py-7 sm:grid-cols-[minmax(0,280px)_1fr] sm:gap-10">
                <dt className="font-display text-xl tracking-[-0.025em]">{value.title}</dt>
                <dd className="max-w-prose text-[15px] leading-relaxed text-ink-70">{value.line}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="hairline bg-paper-sunk py-section">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">How we hire</p>
            <h2 className="mt-6 max-w-3xl text-display-md">One process. Every role. No mystery.</h2>
          </Reveal>

          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
            {hiringProcess.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 0.05} className="bg-paper-raised p-6">
                <span className="font-mono text-[11px] text-clay">{step.n}</span>
                <h3 className="mt-5 font-display text-lg tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-70">{step.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-section">
        <Reveal>
          <p className="eyebrow">Open roles</p>
        </Reveal>

        {openRoles.length > 0 ? (
          <ul className="mt-8 divide-y divide-rule border-y border-rule">
            {openRoles.map((role) => (
              <li key={role.title} className="flex flex-wrap items-baseline justify-between gap-4 py-6">
                <div>
                  <h3 className="font-display text-xl tracking-[-0.025em]">{role.title}</h3>
                  <p className="mt-1.5 font-mono text-[11.5px] text-ink-50">
                    {role.team} · {role.location} · {role.type}
                  </p>
                </div>
                <a href={`mailto:${site.careersEmail}?subject=${encodeURIComponent(role.title)}`} className="btn-secondary">
                  Apply
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.05}>
            <div className="mt-8 max-w-2xl rounded-md border border-rule bg-paper-raised p-8">
              <p className="font-display text-2xl leading-snug tracking-[-0.025em]">
                We hire continuously rather than in batches.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-70">{careersClosing}</p>
              <a href={`mailto:${site.careersEmail}`} className="btn-primary mt-7">
                {site.careersEmail}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        )}
      </section>
    </>
  );
}
