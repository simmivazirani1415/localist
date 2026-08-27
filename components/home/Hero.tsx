import { HeroConversation } from "./HeroConversation";
import { DemoButton } from "@/components/ui/DemoButton";
import { primaryCta } from "@/lib/site";

/** Section 4.2 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow">AI-native customer experience</p>

          <h1 className="mt-6 text-display-xl">
            Your customers shouldn&rsquo;t have to know who&rsquo;s handling the conversation.
          </h1>

          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">
            Kratya combines AI, expert agents and continuous quality control into one CX operation — so
            customers get fast answers, and you stay accountable for the outcome.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <DemoButton label={primaryCta} source="hero" />
            <a href="#how-it-works" className="btn-secondary">
              Explore the system
            </a>
          </div>
        </div>

        <div className="lg:pl-4">
          <HeroConversation />
        </div>
      </div>
    </section>
  );
}
