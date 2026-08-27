"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, PhoneForwarded, User } from "lucide-react";
import { fluteCall } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";
import { ConsoleFrame } from "./ConsoleFrame";

/** Flute — a live call view. */
export function FluteConsole({ onEngaged }: { onEngaged?: () => void }) {
  const reduced = useReducedMotion();
  const [line, setLine] = useState(reduced ? fluteCall.transcript.length - 1 : 0);
  const [playing, setPlaying] = useState(!reduced);
  const interactions = useRef(0);
  const notified = useRef(false);

  const finished = line >= fluteCall.transcript.length - 1;

  useEffect(() => {
    if (!playing || finished || reduced) return;
    const id = setTimeout(() => setLine((l) => l + 1), 1400);
    return () => clearTimeout(id);
  }, [playing, line, finished, reduced]);

  useEffect(() => {
    if (notified.current || !onEngaged) return;
    // Autoplay reaching the end is not engagement — require a real interaction.
    if ((finished && interactions.current > 0) || interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  }, [finished, onEngaged]);

  return (
    <ConsoleFrame
      title="Flute · live call"
      action={
        <button
          type="button"
          onClick={() => {
            interactions.current += 1;
            setLine(0);
            setPlaying(true);
          }}
          className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55 hover:text-white"
        >
          Replay call
        </button>
      }
    >
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,250px)]">
        <div className="border-b border-rule-dark p-5 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-rule-dark-strong">
              <Phone className="h-4 w-4 text-white/70" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[13px] text-white/85">{fluteCall.number}</p>
              <p className="font-mono text-[10.5px] text-white/55">
                {fluteCall.intent} · {fluteCall.language} · {fluteCall.duration}
              </p>
            </div>
            <span className="chip ml-auto border-signal-good/50 bg-signal-good/15 text-[#8FD3B0]">Connected</span>
          </div>

          <Waveform active={playing && !finished} reduced={!!reduced} />

          <ul className="mt-5 space-y-2.5">
            {fluteCall.transcript.slice(0, line + 1).map((turn, i) => (
              <motion.li
                key={i}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex gap-3"
              >
                <span className="mt-[3px] w-9 shrink-0 font-mono text-[10px] text-white/50">{turn.at}</span>
                <span className="text-[13px] leading-snug text-white/80">
                  <span className="mono-label mr-2 text-white/50">
                    {turn.from === "ai" ? "Flute" : "Caller"}
                  </span>
                  {turn.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <aside className="console-pane p-5">
          <p className="mono-label text-white/55">Call state</p>
          <dl className="mt-3 space-y-2.5">
            <Row label="Intent" value="Order delayed" />
            <Row label="Language" value="Hindi → English" />
            <Row label="Order pulled" value="ORD-51192" />
            <Row label="Confidence" value={finished ? "44%" : "91%"} />
          </dl>

          {finished ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-sm border border-clay/50 bg-clay/10 p-3"
            >
              <p className="flex items-center gap-2 text-[12.5px] text-white/85">
                <PhoneForwarded className="h-3.5 w-3.5 text-clay" aria-hidden />
                Transferring in 1.6s
              </p>
              <p className="mt-2 flex items-center gap-2 font-mono text-[11px] text-white/50">
                <User className="h-3 w-3" aria-hidden />
                Priya N. · delivery queue
              </p>
              <p className="mt-2.5 text-[11.5px] leading-snug text-white/50">
                Recording, transcript and delivery history arrive with the call.
              </p>
            </motion.div>
          ) : (
            <p className="mt-5 font-mono text-[11px] text-white/50">
              Watching for a handoff signal<span className="animate-caret-blink">_</span>
            </p>
          )}

          <div className="mt-5 border-t border-rule-dark pt-4">
            <Illustrative tone="dark" />
          </div>
        </aside>
      </div>
    </ConsoleFrame>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt className="text-[11.5px] text-white/55">{label}</dt>
      <dd className="font-mono text-[11px] text-white/80">{value}</dd>
    </div>
  );
}

function Waveform({ active, reduced }: { active: boolean; reduced: boolean }) {
  const bars = Array.from({ length: 56 }, (_, i) => 4 + Math.abs(Math.sin(i * 0.7) * 22) + (i % 4) * 3);

  return (
    <div className="mt-5 flex h-16 items-center gap-[3px] rounded-sm border border-rule-dark bg-white/[0.03] px-3">
      {bars.map((height, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-white/40"
          style={{ height }}
          animate={active && !reduced ? { scaleY: [1, 0.45, 1.15, 0.7, 1] } : { scaleY: 1 }}
          transition={{ duration: 1.4, repeat: active && !reduced ? Infinity : 0, delay: (i % 9) * 0.08 }}
        />
      ))}
    </div>
  );
}
