import { Bike, Landmark, Plane, ShieldCheck, ShoppingBag, Stethoscope } from "lucide-react";
import { clientLogos, industryStrip } from "@/lib/clients";

const icons = { ShoppingBag, Landmark, Bike, Plane, ShieldCheck, Stethoscope };

/**
 * Section 4.3 — moved directly under the hero.
 *
 * Kratya has no public client logos yet, so this renders the verified industry
 * categories. Populate `clientLogos` in /lib/clients.ts and logos take over.
 */
export function TrustStrip() {
  const hasLogos = clientLogos.length > 0;
  const tiles = hasLogos ? clientLogos : industryStrip;

  return (
    <section aria-label="Who Kratya works with" className="hairline bg-paper-sunk py-9">
      <div className="shell flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="eyebrow">In conversation with CX leaders at</p>
        <p className="text-sm text-ink-50">From high-growth consumer brands to regulated support teams.</p>
      </div>

      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            // Two identical runs make the marquee loop seamlessly at -50%.
            <li key={copy} className="flex gap-3" aria-hidden={copy === 1}>
              {tiles.map((tile) => {
                const label = "label" in tile ? tile.label : tile.name;
                const Icon = "icon" in tile ? icons[tile.icon] : ShoppingBag;
                const snippet = "snippet" in tile ? tile.snippet : "";

                return (
                  <div
                    key={`${copy}-${label}`}
                    className="flex min-w-[228px] items-center gap-3 rounded-md border border-rule bg-paper-raised px-4 py-3"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-clay" aria-hidden />
                    <div>
                      <p className="text-sm font-medium leading-tight">{label}</p>
                      {snippet ? <p className="mt-0.5 font-mono text-[10.5px] text-ink-50">{snippet}</p> : null}
                    </div>
                  </div>
                );
              })}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
