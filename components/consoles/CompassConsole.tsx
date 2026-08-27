"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { compassIntents } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";
import { ConsoleFrame } from "./ConsoleFrame";

const riskTone = {
  Low: "border-signal-good/50 bg-signal-good/15 text-[#8FD3B0]",
  Medium: "border-signal-warn/50 bg-signal-warn/10 text-[#E6BE6A]",
  High: "border-signal-risk/60 bg-signal-risk/15 text-[#E79B93]",
} as const;

/** Compass — a readiness scorecard. */
export function CompassConsole({ onEngaged }: { onEngaged?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [selected, setSelected] = useState<number | null>(0);
  const interactions = useRef(0);
  const notified = useRef(false);

  useEffect(() => {
    if (notified.current || !onEngaged) return;
    if (interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  });

  const automatable = compassIntents.filter((intent) => intent.verdict === "Automate now");
  const share = automatable.reduce((sum, intent) => sum + intent.volume, 0);

  return (
    <ConsoleFrame title="Compass · readiness audit">
      <div ref={ref} className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
        <div className="border-b border-rule-dark lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-[1fr_60px_86px] gap-3 border-b border-rule-dark px-4 py-2.5">
            <span className="mono-label text-white/55">Intent</span>
            <span className="mono-label text-right text-white/55">Vol</span>
            <span className="mono-label text-right text-white/55">Readiness</span>
          </div>

          <ul>
            {compassIntents.map((intent, i) => (
              <li key={intent.intent}>
                <button
                  type="button"
                  onClick={() => {
                    interactions.current += 1;
                    setSelected(i);
                  }}
                  aria-current={i === selected}
                  className={`grid w-full grid-cols-[1fr_60px_86px] items-center gap-3 border-b border-rule-dark px-4 py-3 text-left transition-colors ${
                    i === selected ? "bg-white/[0.07]" : "hover:bg-white/[0.035]"
                  }`}
                >
                  <span className="truncate text-[13px] text-white/85">{intent.intent}</span>
                  <span className="text-right font-mono text-[11px] text-white/55">{intent.volume}%</span>
                  <span className="flex items-center justify-end gap-2">
                    <span className="h-1.5 w-10 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        className="block h-full"
                        style={{
                          background:
                            intent.risk === "Low" ? "#2E6B4F" : intent.risk === "Medium" ? "#A97A16" : "#9E2B23",
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: inView ? `${intent.readiness}%` : 0 }}
                        transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </span>
                    <span className="w-6 text-right font-mono text-[11px] text-white/70">{intent.readiness}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="console-pane p-5">
          <p className="mono-label text-white/55">Verdict</p>

          {selected !== null ? (
            <motion.div key={selected} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
              <p className="text-[14px] text-white/90">{compassIntents[selected].intent}</p>
              <span className={`chip mt-3 ${riskTone[compassIntents[selected].risk]}`}>
                {compassIntents[selected].risk} risk
              </span>
              <p className="mt-3 text-[13px] leading-snug text-white/70">{compassIntents[selected].verdict}</p>
            </motion.div>
          ) : null}

          <div className="mt-6 border-t border-rule-dark pt-4">
            <p className="mono-label text-white/55">Safe to automate now</p>
            <p className="mt-2 font-mono text-3xl leading-none">{share}%</p>
            <p className="mt-2 text-[11.5px] leading-snug text-white/50">
              of current volume, across {automatable.length} intents. The rest stays with people until it earns the move.
            </p>
          </div>

          <div className="mt-5">
            <Illustrative tone="dark" />
          </div>
        </aside>
      </div>
    </ConsoleFrame>
  );
}
