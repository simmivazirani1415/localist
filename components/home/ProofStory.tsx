"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { proofStory } from "@/lib/demo-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Illustrative } from "@/components/ui/Illustrative";

/**
 * Section 4.7 — Problem → What Kratya did → Result.
 *
 * No real case study exists yet, so this is labelled illustrative and shaped to
 * take a real case object later without a component change.
 */
export function ProofStory() {
  const [active, setActive] = useState(0);

  return (
    <section className="shell py-section">
      <SectionHeading
        eyebrow="Where the numbers came from"
        title="Numbers are useful. Knowing why they moved is better."
      />

      <div className="mt-4">
        <Illustrative />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <ol className="space-y-px overflow-hidden rounded-md border border-rule">
          {proofStory.map((beat, i) => {
            const isActive = i === active;
            return (
              <li key={beat.beat}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-current={isActive}
                  className={`flex w-full items-baseline gap-4 border-b border-rule px-5 py-5 text-left transition-colors last:border-b-0 ${
                    isActive ? "bg-ink text-paper" : "bg-paper-raised hover:bg-paper-sunk"
                  }`}
                >
                  <span className={`font-mono text-[11px] ${isActive ? "text-paper/65" : "text-ink-50"}`}>
                    0{i + 1}
                  </span>
                  <span>
                    <span className="mono-label block opacity-60">{beat.beat}</span>
                    <span className="mt-1.5 block text-[15px] leading-snug">{beat.line}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center rounded-md border border-rule bg-paper-sunk p-7 sm:p-10"
        >
          <p className="mono-label text-clay">{proofStory[active].beat}</p>
          <p className="mt-4 font-display text-2xl leading-snug tracking-[-0.025em] sm:text-3xl">
            {proofStory[active].line}
          </p>
          <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink-70">{proofStory[active].detail}</p>
        </motion.div>
      </div>
    </section>
  );
}
