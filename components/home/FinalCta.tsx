import { DemoButton } from "@/components/ui/DemoButton";
import { Reveal } from "@/components/ui/Reveal";
import { primaryCta, site } from "@/lib/site";

/** Section 4.15 — short. No giant paragraph. */
export function FinalCta() {
  return (
    <section className="bg-console py-section text-white">
      <div className="shell max-w-3xl">
        <Reveal>
          <p className="eyebrow-dark">Ready to see it work?</p>
          <h2 className="mt-6 text-display-lg text-white">
            Let&rsquo;s put your customer conversations through the loop.
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-white/65">
            Bring us your biggest CX problem. We&rsquo;ll show you where AI can help, where people should stay
            involved, and how we&rsquo;d measure the difference.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <DemoButton label={primaryCta} source="final-cta" variant="dark" />
            <a href={`mailto:${site.email}`} className="btn-ghost-dark">
              Talk to the founder
            </a>
          </div>

          <p className="mt-8 font-mono text-[11.5px] text-white/55">
            No SDR maze. No six-week sales sequence. Just a conversation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
