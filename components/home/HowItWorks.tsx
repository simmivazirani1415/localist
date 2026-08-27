"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { howItWorks } from "@/lib/how-it-works";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Storyboard } from "./Storyboard";

/** Section 4.5 — three steps, with a synced storyboard. The active step drives the frame. */
export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [userDriven, setUserDriven] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px -25% 0px" });
  const reduced = useReducedMotion();

  // Auto-advances while visible, then hands control over on first interaction.
  useEffect(() => {
    if (!inView || userDriven || reduced) return;
    const id = setInterval(() => setActive((i) => (i + 1) % howItWorks.length), 3800);
    return () => clearInterval(id);
  }, [inView, userDriven, reduced]);

  const select = (index: number) => {
    setUserDriven(true);
    setActive(index);
  };

  return (
    <section id="how-it-works" className="hairline scroll-mt-20 bg-paper-sunk py-section">
      <div className="shell" ref={ref}>
        <SectionHeading eyebrow="How it works" title="Three steps. That's the whole system." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <ol className="space-y-1">
            {howItWorks.map((step, i) => {
              const isActive = i === active;
              return (
                <li key={step.n}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    onFocus={() => select(i)}
                    aria-current={isActive}
                    className={`relative w-full border-l-2 py-5 pl-6 pr-3 text-left transition-colors ${
                      isActive ? "border-clay" : "border-rule hover:border-ink-30"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-ink-50">{step.n}</span>
                      <span
                        className={`font-display text-2xl tracking-[-0.025em] transition-colors ${
                          isActive ? "text-ink" : "text-ink-50"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>
                    <motion.span
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0.75 }}
                      className="mt-2 block max-w-prose text-[15px] leading-relaxed text-ink-70"
                    >
                      {step.line}
                    </motion.span>
                  </button>
                </li>
              );
            })}
          </ol>

          <Storyboard frame={howItWorks[active].frame} />
        </div>
      </div>
    </section>
  );
}
