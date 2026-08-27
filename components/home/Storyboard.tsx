"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageSquare, Phone, User, Mail } from "lucide-react";
import { Illustrative } from "@/components/ui/Illustrative";

type Frame = "handle" | "escalate" | "improve";

/** The frame beside Section 4.5. Driven by the active step, drawn entirely in code. */
export function Storyboard({ frame }: { frame: Frame }) {
  return (
    <div className="console-surface overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule-dark px-4 py-3">
        <span className="mono-label text-white/55">
          {frame === "handle" ? "Front line" : frame === "escalate" ? "Handoff" : "After the conversation"}
        </span>
        <Illustrative tone="dark" />
      </div>

      <div className="relative min-h-[300px] p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={frame}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {frame === "handle" ? <HandleFrame /> : null}
            {frame === "escalate" ? <EscalateFrame /> : null}
            {frame === "improve" ? <ImproveFrame /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const channels = [
  { icon: Phone, label: "Voice", count: 412 },
  { icon: MessageSquare, label: "Chat", count: 1_286 },
  { icon: Mail, label: "Email", count: 233 },
];

function HandleFrame() {
  return (
    <div>
      <p className="mono-label text-white/55">Incoming, right now</p>
      <ul className="mt-3 space-y-2">
        {channels.map((channel, i) => (
          <li
            key={channel.label}
            className="flex items-center gap-3 rounded-sm border border-rule-dark bg-white/[0.04] px-3 py-2.5"
          >
            <channel.icon className="h-4 w-4 text-white/50" aria-hidden />
            <span className="text-sm text-white/85">{channel.label}</span>
            <span className="ml-auto font-mono text-[11px] text-white/55">{channel.count.toLocaleString("en-IN")}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-signal-good" aria-hidden />
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-sm border border-rule-dark bg-white/[0.03] p-3.5">
        <div className="flex items-center gap-2">
          <Bot className="h-3.5 w-3.5 text-white" aria-hidden />
          <span className="mono-label text-white/55">AI handling</span>
          <span className="ml-auto font-mono text-[11px] text-white/70">62% of volume</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] bg-clay" />
        </div>
        <p className="mt-3 text-[12.5px] leading-snug text-white/50">
          Order status, refund status and scheduling — the conversations that repeat.
        </p>
      </div>
    </div>
  );
}

function EscalateFrame() {
  return (
    <div>
      <p className="mono-label text-white/55">Confidence check</p>

      <div className="mt-3 rounded-sm border border-signal-warn/40 bg-signal-warn/10 p-3.5">
        <p className="font-mono text-2xl leading-none text-[#E6BE6A]">41%</p>
        <p className="mt-2 text-[12.5px] leading-snug text-white/60">
          Below the threshold for this intent. AI stops rather than guessing.
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Node icon={Bot} label="Kratya AI" dim />
        <div className="relative h-px flex-1 bg-white/15">
          <span className="absolute -top-[7px] left-1/2 -translate-x-1/2 rounded-sm border border-rule-dark bg-console px-1.5 font-mono text-[10px] text-clay">
            1.4s
          </span>
        </div>
        <Node icon={User} label="Meera R." />
      </div>

      <div className="mt-5 rounded-sm border border-rule-dark bg-white/[0.04] p-3.5">
        <p className="mono-label text-white/55">Arrives with</p>
        <ul className="mt-2.5 space-y-1.5 text-[12.5px] text-white/70">
          <li>· Full transcript and the reason for the handoff</li>
          <li>· Order, payment and refund state already pulled</li>
          <li>· The SOP that applies, open at the right step</li>
        </ul>
      </div>
    </div>
  );
}

function Node({ icon: Icon, label, dim }: { icon: typeof Bot; label: string; dim?: boolean }) {
  return (
    <div className="text-center">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-sm border ${
          dim ? "border-rule-dark bg-white/5 text-white/50" : "border-white/30 bg-white/10 text-white"
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <p className="mt-1.5 font-mono text-[10px] text-white/55">{label}</p>
    </div>
  );
}

const scoreRows = [
  { label: "Policy accuracy", score: 96 },
  { label: "SOP adherence", score: 92 },
  { label: "Tone & empathy", score: 88 },
];

function ImproveFrame() {
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mono-label text-white/55">QA score</p>
          <p className="mt-2 font-mono text-4xl leading-none text-white">94</p>
        </div>
        <span className="chip border-signal-good/50 bg-signal-good/15 text-[#8FD3B0]">Scored by Lens</span>
      </div>

      <ul className="mt-5 space-y-3">
        {scoreRows.map((row) => (
          <li key={row.label}>
            <div className="flex items-baseline justify-between">
              <span className="text-[12.5px] text-white/70">{row.label}</span>
              <span className="font-mono text-[11px] text-white/50">{row.score}</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-white/70" style={{ width: `${row.score}%` }} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-2">
        <Outcome label="Coaching" line="Refund-timing language, queued for Sahil K." />
        <Outcome label="Knowledge" line="Granth answer REF-04.2 updated with the bank-timing caveat." />
        <Outcome label="Automation" line="Appointment reschedule crossed its readiness threshold." />
      </div>
    </div>
  );
}

function Outcome({ label, line }: { label: string; line: string }) {
  return (
    <div className="flex gap-3 rounded-sm border border-rule-dark bg-white/[0.03] px-3 py-2.5">
      <span className="mono-label mt-[3px] w-[76px] shrink-0 text-clay">{label}</span>
      <span className="text-[12.5px] leading-snug text-white/65">{line}</span>
    </div>
  );
}
