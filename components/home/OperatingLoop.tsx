"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { loopNodes } from "@/lib/loop";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SIZE = 400;
const R = 132;
const CENTER = SIZE / 2;
const CIRCUMFERENCE = 2 * Math.PI * R;

/** Node positions, starting at 12 o'clock and running clockwise. */
const LABEL_R = R + 30;

const positions = loopNodes.map((node, i) => {
  const angle = (i / loopNodes.length) * Math.PI * 2 - Math.PI / 2;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return {
    ...node,
    x: CENTER + R * cos,
    y: CENTER + R * sin,
    labelX: CENTER + LABEL_R * cos,
    labelY: CENTER + LABEL_R * sin + 4,
    // Push side labels away from the ring rather than centring them over it.
    anchor: Math.abs(cos) < 0.25 ? "middle" : cos > 0 ? "start" : "end",
  } as const;
});

/**
 * Section 4.10 — the signature moment.
 * Auto-advances slowly until the visitor interacts, then hands over control.
 */
export function OperatingLoop() {
  const [active, setActive] = useState(0);
  const [userDriven, setUserDriven] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || userDriven || reduced) return;
    const id = setInterval(() => setActive((i) => (i + 1) % loopNodes.length), 4200);
    return () => clearInterval(id);
  }, [inView, userDriven, reduced]);

  const select = (index: number) => {
    setUserDriven(true);
    setActive(index);
  };

  const node = loopNodes[active];
  // The arc sweeps from 12 o'clock to the active node.
  const progress = active / loopNodes.length;

  return (
    <section className="hairline bg-console py-section text-white">
      <div className="shell" ref={ref}>
        <SectionHeading
          eyebrow="The operating loop"
          title="Every conversation teaches the next one."
          tone="dark"
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[420px]">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full" role="presentation">
              <circle cx={CENTER} cy={CENTER} r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

              <motion.circle
                cx={CENTER}
                cy={CENTER}
                r={R}
                fill="none"
                stroke="#BE4A26"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                transform={`rotate(-90 ${CENTER} ${CENTER})`}
                initial={false}
                animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - Math.max(progress, 0.02)) }}
                transition={{ duration: reduced ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
              />

              {positions.map((position, i) => {
                const isActive = i === active;
                return (
                  <g key={position.key}>
                    <circle
                      cx={position.x}
                      cy={position.y}
                      r={isActive ? 11 : 7}
                      fill={isActive ? "#BE4A26" : "#101312"}
                      stroke={isActive ? "#BE4A26" : "rgba(255,255,255,0.35)"}
                      strokeWidth="1.5"
                      className="transition-all duration-300"
                    />
                    <text
                      x={position.labelX}
                      y={position.labelY}
                      textAnchor={position.anchor}
                      fontSize="11"
                      fontFamily="monospace"
                      letterSpacing="1.4"
                      fill={isActive ? "#FFFFFF" : "rgba(255,255,255,0.45)"}
                      className="transition-colors duration-300"
                    >
                      {position.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Real buttons layered over the SVG so the loop is keyboard-operable. */}
            <ul className="absolute inset-0">
              {positions.map((position, i) => (
                <li key={position.key}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    onMouseEnter={() => select(i)}
                    onFocus={() => select(i)}
                    aria-pressed={i === active}
                    className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ left: `${(position.x / SIZE) * 100}%`, top: `${(position.y / SIZE) * 100}%` }}
                  >
                    <span className="sr-only">{position.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-[46%] text-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={node.key}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-2xl tracking-[-0.03em]"
                  >
                    {node.label}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-1 font-mono text-[10px] text-white/50">
                  {String(active + 1).padStart(2, "0")} / {String(loopNodes.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={node.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mono-label text-clay">{node.label}</p>
                <p className="mt-4 font-display text-display-sm text-white">{node.line}</p>
                <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-white/60">{node.detail}</p>
              </motion.div>
            </AnimatePresence>

            <ol className="mt-10 flex flex-wrap gap-x-2 gap-y-2">
              {loopNodes.map((item, i) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    className={`chip transition-colors ${
                      i === active
                        ? "border-clay bg-clay/15 text-white"
                        : "border-rule-dark text-white/55 hover:border-white/35 hover:text-white/75"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
