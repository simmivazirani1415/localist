"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, Pause, Play, RotateCcw, SkipForward, User, Wrench } from "lucide-react";
import { heroScript, type HeroBeat } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";

const TOTAL = heroScript.reduce((sum, beat) => sum + beat.hold, 0);

/**
 * Section 4.2 — the hero visual.
 *
 * A conversation moving through the Kratya system: AI handles → AI knows when
 * to stop → a human takes over with context → everything is scored.
 * Auto-plays, loops, pauses, restarts, and skips to the end state.
 */
export function HeroConversation() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(reduced ? heroScript.length - 1 : 0);
  const [playing, setPlaying] = useState(!reduced);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  useEffect(() => {
    if (!playing || reduced) return;
    clear();
    timer.current = setTimeout(() => {
      setIndex((i) => (i + 1) % heroScript.length);
    }, heroScript[index].hold);
    return clear;
  }, [index, playing, reduced]);

  const skipToEnd = useCallback(() => {
    clear();
    setPlaying(false);
    setIndex(heroScript.length - 1);
  }, []);

  const restart = useCallback(() => {
    clear();
    setIndex(0);
    setPlaying(true);
  }, []);

  // Which beats are on screen: everything up to and including the current one.
  const visible = useMemo(() => heroScript.slice(0, index + 1), [index]);
  const elapsed = useMemo(
    () => heroScript.slice(0, index).reduce((sum, beat) => sum + beat.hold, 0),
    [index],
  );

  const confidenceBeat = visible.find((b) => b.kind === "confidence");
  const handedOver = index >= heroScript.findIndex((b) => b.kind === "handoff");
  const qaBeat = visible.find((b) => b.kind === "qa");

  return (
    <div className="console-surface overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-rule-dark px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-1.5 w-1.5 rounded-full bg-signal-good" aria-hidden />
          <span className="mono-label text-white/55">Live conversation</span>
        </div>
        <Illustrative tone="dark" />
      </div>

      <div className="grid gap-0 sm:grid-cols-[1fr_190px]">
        {/* Conversation column */}
        <div className="min-h-[330px] space-y-2.5 px-4 py-4 sm:min-h-[360px]">
          <AnimatePresence initial={false}>
            {visible.map((beat, i) => (
              <Beat key={`${beat.kind}-${i}`} beat={beat} reduced={!!reduced} />
            ))}
          </AnimatePresence>
        </div>

        {/* System state rail */}
        <aside className="console-pane border-t border-rule-dark px-4 py-4 sm:border-l sm:border-t-0">
          <p className="mono-label text-white/55">Handled by</p>
          <div className="mt-2.5 flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-sm border ${
                handedOver ? "border-rule-dark bg-white/5 text-white/50" : "border-white/30 bg-white/10 text-white"
              }`}
            >
              <Bot className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className="text-white/25" aria-hidden>
              →
            </span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-sm border ${
                handedOver ? "border-white/30 bg-white/10 text-white" : "border-rule-dark bg-white/5 text-white/25"
              }`}
            >
              <User className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-white/50">
            {handedOver ? "Meera R. · human" : "Kratya AI"}
          </p>

          <p className="mono-label mt-6 text-white/55">AI confidence</p>
          <ConfidenceMeter value={confidenceBeat ? 41 : index === 0 ? 0 : 88} />

          <p className="mono-label mt-6 text-white/55">Quality</p>
          {qaBeat ? (
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 rounded-sm border border-signal-good/40 bg-signal-good/10 px-2.5 py-2"
            >
              <p className="font-mono text-lg leading-none text-white">94</p>
              <p className="mt-1.5 text-[11px] leading-snug text-white/50">SOP adherence · tone · accuracy</p>
            </motion.div>
          ) : (
            <p className="mt-2 font-mono text-[11px] text-white/50">Scored after close</p>
          )}
        </aside>
      </div>

      {/* Transport */}
      <div className="flex items-center gap-3 border-t border-rule-dark px-4 py-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="rounded-sm p-1 text-white/60 transition-colors hover:text-white"
          aria-label={playing ? "Pause the example" : "Play the example"}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={restart}
          className="rounded-sm p-1 text-white/60 transition-colors hover:text-white"
          aria-label="Restart the example"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={skipToEnd}
          className="rounded-sm p-1 text-white/60 transition-colors hover:text-white"
          aria-label="Skip to the end state"
        >
          <SkipForward className="h-3.5 w-3.5" />
        </button>

        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-clay transition-[width] duration-500 ease-linear"
            style={{ width: `${Math.round(((elapsed + heroScript[index].hold) / TOTAL) * 100)}%` }}
          />
        </div>
        <span className="font-mono text-[10px] text-white/50">
          {String(index + 1).padStart(2, "0")}/{String(heroScript.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function Beat({ beat, reduced }: { beat: HeroBeat; reduced: boolean }) {
  return (
    <motion.div
      layout={!reduced}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={beat.kind === "customer" ? "" : "pl-6"}
    >
      {beat.kind === "customer" ? (
        <Bubble align="left" tone="customer" text={beat.text!} meta={beat.meta} />
      ) : null}

      {beat.kind === "tool" ? (
        <span className="chip border-rule-dark-strong text-white/60">
          <Wrench className="h-3 w-3" aria-hidden />
          {beat.text}
          <span className="text-white/50">·</span>
          <span className="normal-case tracking-normal text-white/55">{beat.meta}</span>
        </span>
      ) : null}

      {beat.kind === "confidence" ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-signal-warn/50 bg-signal-warn/10 text-[#E6BE6A]">{beat.text}</span>
          <span className="text-[11px] text-white/55">{beat.meta}</span>
        </div>
      ) : null}

      {beat.kind === "handoff" ? (
        <div className="flex flex-wrap items-center gap-2 border-l-2 border-clay pl-3">
          <span className="text-[13px] text-white/80">{beat.text}</span>
          <span className="chip border-rule-dark-strong text-white/50">{beat.meta} · 1.4s</span>
        </div>
      ) : null}

      {beat.kind === "agent" ? (
        <Bubble align="right" tone="agent" text={beat.text!} meta={beat.meta} />
      ) : null}

      {beat.kind === "status" ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-signal-good/50 bg-signal-good/15 text-[#8FD3B0]">{beat.text}</span>
          <span className="font-mono text-[11px] text-white/55">{beat.meta}</span>
        </div>
      ) : null}

      {beat.kind === "qa" ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-rule-dark-strong text-white/60">Scored by Lens</span>
          <span className="text-[11px] text-white/55">{beat.meta}</span>
        </div>
      ) : null}
    </motion.div>
  );
}

function Bubble({
  align,
  tone,
  text,
  meta,
}: {
  align: "left" | "right";
  tone: "customer" | "agent";
  text: string;
  meta?: string;
}) {
  return (
    <div className={align === "right" ? "flex justify-end" : ""}>
      <div className="max-w-[85%]">
        <p
          className={`rounded-md border px-3 py-2 text-[13.5px] leading-snug ${
            tone === "customer"
              ? "border-rule-dark bg-white/[0.06] text-white/90"
              : "border-white/20 bg-white text-console"
          }`}
        >
          {text}
        </p>
        {meta ? (
          <p className={`mt-1 font-mono text-[10px] text-white/50 ${align === "right" ? "text-right" : ""}`}>
            {meta}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function ConfidenceMeter({ value }: { value: number }) {
  const tone = value === 0 ? "bg-white/20" : value < 60 ? "bg-signal-warn" : "bg-signal-good";
  return (
    <div className="mt-2">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-lg leading-none text-white">{value || "—"}{value ? "%" : ""}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full transition-[width] duration-500 ${tone}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
