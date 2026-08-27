"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, Bot, Play, RotateCcw, User, Wrench } from "lucide-react";
import { conversations, qaBreakdown, type Conversation, type Turn } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";

const STEP_MS = 900;

/**
 * Sections 4.9 and 6.3.
 *
 * Three panes: conversations · the live conversation · the quality score.
 * Selecting a conversation replays it turn by turn. Seeded data, no backend.
 */
export function ConversationConsole({
  detailed = false,
  onEngaged,
}: {
  /** Lens build adds SOP adherence, sentiment, agent and the recommended action. */
  detailed?: boolean;
  /** Fires once the visitor has really used it — drives the demo-completion nudge. */
  onEngaged?: () => void;
}) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [turn, setTurn] = useState(reduced ? Number.MAX_SAFE_INTEGER : 0);
  const [playing, setPlaying] = useState(!reduced);
  const interactions = useRef(0);
  const notified = useRef(false);

  const conversation = conversations[selected];
  const shownTurns = useMemo(
    () => conversation.turns.slice(0, Math.min(turn + 1, conversation.turns.length)),
    [conversation.turns, turn],
  );
  const finished = turn >= conversation.turns.length - 1;

  useEffect(() => {
    if (!playing || reduced || finished) return;
    const id = setTimeout(() => setTurn((t) => t + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, turn, finished, reduced]);

  // Section 6.4 — surface the prompt after a finished run or three interactions.
  useEffect(() => {
    if (notified.current || !onEngaged) return;
    // Autoplay reaching the end is not engagement — require a real interaction.
    if ((finished && interactions.current > 0) || interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  }, [finished, onEngaged]);

  const select = useCallback((index: number) => {
    interactions.current += 1;
    setSelected(index);
    setTurn(0);
    setPlaying(true);
  }, []);

  const breakdown = qaBreakdown(conversation.qa);

  return (
    <div className="console-surface overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-rule-dark px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-good" aria-hidden />
          <span className="mono-label text-white/55">{detailed ? "Lens · quality console" : "Kratya console"}</span>
        </div>
        <Illustrative tone="dark" />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)_minmax(0,270px)]">
        {/* Pane 1 — conversations */}
        <div className="console-pane border-b border-rule-dark lg:border-b-0 lg:border-r">
          <p className="mono-label border-b border-rule-dark px-4 py-2.5 text-white/55">Conversations</p>
          <ul className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:block lg:max-h-[420px] lg:snap-none lg:overflow-y-auto">
            {conversations.map((item, i) => (
              <li key={item.id} className="w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-auto">
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-current={i === selected}
                  className={`h-full w-full border-b border-r border-rule-dark px-4 py-3.5 text-left transition-colors lg:border-r-0 ${
                    i === selected ? "bg-white/[0.07]" : "hover:bg-white/[0.035]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[13.5px] text-white/90">{item.customer}</span>
                    <ScorePip score={item.qa} />
                  </div>
                  <p className="mt-1 truncate text-[12px] text-white/55">{item.intent}</p>
                  <p className="mt-1.5 font-mono text-[10px] text-white/50">
                    {item.channel} · {item.language} · {item.waiting}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Pane 2 — the live conversation */}
        <div className="flex min-h-[300px] flex-col border-b border-rule-dark lg:min-h-[420px] lg:border-b-0">
          <div className="flex items-center justify-between border-b border-rule-dark px-4 py-2.5">
            <span className="mono-label text-white/55">Live conversation</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-white/50">{conversation.id}</span>
              <button
                type="button"
                onClick={() => {
                  interactions.current += 1;
                  setTurn(0);
                  setPlaying(true);
                }}
                className="rounded-sm p-1 text-white/50 transition-colors hover:text-white"
                aria-label="Replay this conversation"
              >
                {finished ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4">
            <AnimatePresence initial={false}>
              {shownTurns.map((item, i) => (
                <TurnRow key={`${conversation.id}-${i}`} turn={item} reduced={!!reduced} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Pane 3 — quality score */}
        <div className="console-pane lg:border-l">
          <p className="mono-label border-b border-rule-dark px-4 py-2.5 text-white/55">Quality score</p>

          <div className="px-4 py-4">
            <AnimatePresence mode="wait">
              {finished ? (
                <motion.div
                  key={conversation.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Dial score={conversation.qa} />

                  {detailed ? (
                    <dl className="mt-5 space-y-2.5 border-t border-rule-dark pt-4">
                      <Row label="SOP adherence" value={`${conversation.sopAdherence}%`} />
                      <Row label="Sentiment" value={conversation.sentiment} />
                      <Row label="Handled by" value={conversation.agent} />
                    </dl>
                  ) : null}

                  <ul className="mt-5 space-y-2.5 border-t border-rule-dark pt-4">
                    {breakdown.map((criterion) => (
                      <li key={criterion.label}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11.5px] text-white/60">{criterion.label}</span>
                          <span className="font-mono text-[10px] text-white/55">{criterion.score}</span>
                        </div>
                        <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full bg-white/60 transition-[width] duration-500"
                            style={{ width: `${criterion.score}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  {conversation.flag ? (
                    <p className="mt-5 flex items-start gap-2 rounded-sm border border-signal-warn/40 bg-signal-warn/10 px-2.5 py-2 text-[11.5px] leading-snug text-[#E6BE6A]">
                      <AlertTriangle className="mt-[1px] h-3 w-3 shrink-0" aria-hidden />
                      {conversation.flag}
                    </p>
                  ) : null}

                  {detailed && conversation.recommendation ? (
                    <p className="mt-3 rounded-sm border border-rule-dark bg-white/[0.04] px-2.5 py-2 text-[11.5px] leading-snug text-white/60">
                      <span className="mono-label block text-clay">Recommended action</span>
                      <span className="mt-1 block">{conversation.recommendation}</span>
                    </p>
                  ) : null}
                </motion.div>
              ) : (
                <motion.p
                  key="pending"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-[11px] text-white/50"
                >
                  Scoring after the conversation closes<span className="animate-caret-blink">_</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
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

function TurnRow({ turn, reduced }: { turn: Turn; reduced: boolean }) {
  const base = {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.25 },
  };

  if (turn.from === "system") {
    return (
      <motion.div {...base} className="flex items-center gap-2 pl-1">
        <span className="h-px w-4 bg-white/20" aria-hidden />
        <span className="font-mono text-[10.5px] leading-snug text-white/55">{turn.text}</span>
      </motion.div>
    );
  }

  const isCustomer = turn.from === "customer";

  return (
    <motion.div {...base} className={isCustomer ? "" : "flex justify-end"}>
      <div className="max-w-[86%]">
        <div className="mb-1 flex items-center gap-1.5">
          {isCustomer ? null : turn.from === "ai" ? (
            <Bot className="h-3 w-3 text-white/55" aria-hidden />
          ) : (
            <User className="h-3 w-3 text-white/55" aria-hidden />
          )}
          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/50">
            {turn.from === "customer" ? "Customer" : turn.from === "ai" ? "Kratya AI" : "Agent"} · {turn.at}
          </span>
        </div>

        <p
          className={`rounded-md border px-3 py-2 text-[13px] leading-snug ${
            isCustomer
              ? "border-rule-dark bg-white/[0.06] text-white/90"
              : turn.from === "ai"
                ? "border-rule-dark-strong bg-white/[0.03] text-white/80"
                : "border-white/20 bg-white text-console"
          }`}
        >
          {turn.text}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {turn.tool ? (
            <span className="chip border-rule-dark text-white/55">
              <Wrench className="h-2.5 w-2.5" aria-hidden />
              {turn.tool}
            </span>
          ) : null}
          {typeof turn.confidence === "number" ? (
            <span
              className={`chip ${
                turn.confidence < 60
                  ? "border-signal-warn/50 bg-signal-warn/10 text-[#E6BE6A]"
                  : "border-rule-dark text-white/55"
              }`}
            >
              conf {turn.confidence}%
            </span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

function ScorePip({ score }: { score: number }) {
  const tone = score >= 90 ? "text-[#8FD3B0]" : score >= 80 ? "text-white/70" : "text-[#E6BE6A]";
  return <span className={`font-mono text-[11px] ${tone}`}>{score}</span>;
}

function Dial({ score }: { score: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const tone = score >= 90 ? "#2E6B4F" : score >= 80 ? "#BE4A26" : "#A97A16";

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 84 84" className="h-[84px] w-[84px] shrink-0" role="img" aria-label={`QA score ${score}`}>
        <circle cx="42" cy="42" r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          stroke={tone}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
          transform="rotate(-90 42 42)"
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1)" }}
        />
        <text x="42" y="47" textAnchor="middle" fontSize="20" fontFamily="monospace" fill="#fff">
          {score}
        </text>
      </svg>
      <div>
        <p className="mono-label text-white/55">QA score</p>
        <p className="mt-1.5 text-[12.5px] leading-snug text-white/60">
          Scored against your SOP, with the line that caused it attached.
        </p>
      </div>
    </div>
  );
}
