"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Search } from "lucide-react";
import { granthAnswers, granthQuery } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";
import { ConsoleFrame } from "./ConsoleFrame";

/** Granth — an answer-surfacing panel. */
export function GranthConsole({ onEngaged }: { onEngaged?: () => void }) {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(reduced ? granthQuery.length : 0);
  const [selected, setSelected] = useState(0);
  const interactions = useRef(0);
  const notified = useRef(false);

  const done = typed >= granthQuery.length;

  useEffect(() => {
    if (done || reduced) return;
    const id = setTimeout(() => setTyped((t) => t + 1), 26);
    return () => clearTimeout(id);
  }, [typed, done, reduced]);

  useEffect(() => {
    if (notified.current || !onEngaged) return;
    // Autoplay reaching the end is not engagement — require a real interaction.
    if ((done && interactions.current > 0) || interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  }, [done, onEngaged]);

  const answer = granthAnswers[selected];

  return (
    <ConsoleFrame
      title="Granth · knowledge bank"
      action={
        <button
          type="button"
          onClick={() => {
            interactions.current += 1;
            setTyped(0);
          }}
          className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55 hover:text-white"
        >
          Ask again
        </button>
      }
    >
      <div className="border-b border-rule-dark p-4">
        <div className="flex items-center gap-2.5 rounded-sm border border-rule-dark-strong bg-white/[0.04] px-3 py-2.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-white/55" aria-hidden />
          <p className="text-[13.5px] text-white/85">
            {granthQuery.slice(0, typed)}
            {!done ? <span className="animate-caret-blink text-clay">|</span> : null}
          </p>
        </div>
        <p className="mt-2 font-mono text-[10.5px] text-white/50">
          Asked by an agent, mid-conversation. The AI reads the same bank.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
        <ul className="console-pane border-b border-rule-dark lg:border-b-0 lg:border-r">
          {granthAnswers.map((item, i) => (
            <li key={item.clause}>
              <button
                type="button"
                onClick={() => {
                  interactions.current += 1;
                  setSelected(i);
                }}
                aria-current={i === selected}
                className={`w-full border-b border-rule-dark px-4 py-3.5 text-left transition-colors ${
                  i === selected ? "bg-white/[0.07]" : "hover:bg-white/[0.035]"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10.5px] text-clay">{item.clause}</span>
                  <span className="font-mono text-[10.5px] text-white/55">{item.confidence}%</span>
                </span>
                <span className="mt-1.5 block text-[13px] text-white/85">{item.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <motion.div key={selected} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="p-5">
          <div className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5 text-white/55" aria-hidden />
            <span className="mono-label text-white/55">
              {answer.clause} · updated {answer.updated}
            </span>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-white/85">{answer.body}</p>

          <div className="mt-6 rounded-sm border border-rule-dark bg-white/[0.03] p-3.5">
            <p className="mono-label text-white/55">Source</p>
            <p className="mt-1.5 text-[12.5px] leading-snug text-white/60">
              Refund policy · clause {answer.clause}. Shown, not summarised away — so the agent can check it.
            </p>
          </div>

          <div className="mt-5">
            <Illustrative tone="dark" />
          </div>
        </motion.div>
      </div>
    </ConsoleFrame>
  );
}
