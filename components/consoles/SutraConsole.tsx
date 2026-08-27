"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, FileEdit } from "lucide-react";
import { sutraSource, sutraSteps } from "@/lib/demo-data";
import { conversations } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";
import { ConsoleFrame } from "./ConsoleFrame";

/** Sutra — an SOP being written from a transcript. */
export function SutraConsole({ onEngaged }: { onEngaged?: () => void }) {
  const reduced = useReducedMotion();
  const [written, setWritten] = useState(reduced ? sutraSteps.length : 0);
  const interactions = useRef(0);
  const notified = useRef(false);

  const done = written >= sutraSteps.length;

  useEffect(() => {
    if (done || reduced) return;
    const id = setTimeout(() => setWritten((w) => w + 1), 1200);
    return () => clearTimeout(id);
  }, [written, done, reduced]);

  useEffect(() => {
    if (notified.current || !onEngaged) return;
    // Autoplay reaching the end is not engagement — require a real interaction.
    if ((done && interactions.current > 0) || interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  }, [done, onEngaged]);

  const transcript = conversations[0].turns;

  return (
    <ConsoleFrame
      title="Sutra · SOP draft"
      action={
        <button
          type="button"
          onClick={() => {
            interactions.current += 1;
            setWritten(0);
          }}
          className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55 hover:text-white"
        >
          Rewrite
        </button>
      }
    >
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-rule-dark p-5 lg:border-b-0 lg:border-r">
          <p className="mono-label text-white/55">Read from</p>
          <p className="mt-1.5 font-mono text-[11px] text-white/60">{sutraSource}</p>

          <ul className="mt-4 space-y-2">
            {transcript.slice(0, 5).map((turn, i) => (
              <li
                key={i}
                className={`rounded-sm border px-3 py-2 text-[12px] leading-snug transition-colors ${
                  i < written
                    ? "border-clay/40 bg-clay/[0.08] text-white/80"
                    : "border-rule-dark bg-white/[0.02] text-white/55"
                }`}
              >
                <span className="mono-label mr-2 text-white/50">
                  {turn.from === "customer" ? "Cust" : turn.from === "ai" ? "AI" : turn.from === "agent" ? "Agent" : "Sys"}
                </span>
                {turn.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2">
            <FileEdit className="h-3.5 w-3.5 text-white/55" aria-hidden />
            <span className="mono-label text-white/55">Draft SOP · refund delay</span>
          </div>

          <ol className="mt-4 space-y-3">
            {sutraSteps.map((step, i) => (
              <motion.li
                key={i}
                initial={false}
                animate={{ opacity: i < written ? 1 : 0.25 }}
                className="flex gap-3"
              >
                <span className="mt-[2px] font-mono text-[10.5px] text-clay">0{i + 1}</span>
                <span className="text-[13px] leading-snug text-white/80">
                  {step}
                  {i === written ? <span className="animate-caret-blink text-clay">|</span> : null}
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="mt-6 rounded-sm border border-rule-dark bg-white/[0.03] p-3.5">
            <p className="flex items-center gap-2 text-[12.5px] text-white/80">
              <Check className={`h-3.5 w-3.5 ${done ? "text-signal-good" : "text-white/25"}`} aria-hidden />
              {done ? "Sent to a team lead for approval" : "Drafting…"}
            </p>
            <p className="mt-2 text-[11.5px] leading-snug text-white/50">
              Sutra drafts. A human approves. Nothing becomes policy without a named approver.
            </p>
          </div>

          <div className="mt-5">
            <Illustrative tone="dark" />
          </div>
        </div>
      </div>
    </ConsoleFrame>
  );
}
