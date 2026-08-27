"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bike, Landmark, Plane, ShieldCheck, ShoppingBag, Stethoscope, Plus } from "lucide-react";
import { industries } from "@/lib/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { ShoppingBag, Landmark, Bike, Plane, ShieldCheck, Stethoscope };

/** Section 4.12 — six tiles, each expanding to the line a real customer says. */
export function IndustryExplorer() {
  const [open, setOpen] = useState<string | null>(industries[0].slug);

  return (
    <section className="shell py-section">
      <SectionHeading
        eyebrow="Industries"
        title="Built for conversations where getting it wrong is expensive."
      />

      <ul className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => {
          const Icon = icons[industry.icon];
          const isOpen = open === industry.slug;

          return (
            <li key={industry.slug} className="bg-paper-raised">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : industry.slug)}
                aria-expanded={isOpen}
                className="flex w-full flex-col p-6 text-left transition-colors hover:bg-paper-sunk"
              >
                <span className="flex w-full items-start justify-between gap-3">
                  <Icon className="h-4 w-4 text-clay" aria-hidden />
                  <Plus
                    aria-hidden
                    className={`h-3.5 w-3.5 text-ink-30 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>

                <span className="mt-6 font-display text-xl tracking-[-0.025em]">{industry.name}</span>

                <span className="mt-3 font-display text-[17px] italic leading-snug text-ink-70">
                  &ldquo;{industry.customerLine}&rdquo;
                </span>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.span
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="block overflow-hidden"
                    >
                      <span className="mt-5 block border-t border-rule pt-4">
                        <span className="mono-label block text-ink-50">Why it&rsquo;s expensive</span>
                        <span className="mt-1.5 block text-[13.5px] leading-relaxed text-ink-70">
                          {industry.stake}
                        </span>
                        <span className="mono-label mt-4 block text-ink-50">How Kratya handles it</span>
                        <span className="mt-1.5 block text-[13.5px] leading-relaxed text-ink-70">
                          {industry.handling}
                        </span>
                      </span>
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
