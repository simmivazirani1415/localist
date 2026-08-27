/**
 * Seeded, clearly-illustrative data for every console on the site.
 * Indian context throughout. No real customer, agent or number appears here.
 * Every surface that renders this data carries an "Illustrative example" label.
 */

export const ILLUSTRATIVE = "Illustrative example";

/* ── Section 4.2: the hero conversation ─────────────────────────────── */

export type HeroBeat = {
  kind: "customer" | "tool" | "confidence" | "handoff" | "agent" | "status" | "qa";
  /** ms this beat holds before the next one starts. */
  hold: number;
  text?: string;
  meta?: string;
};

export const heroScript: HeroBeat[] = [
  { kind: "customer", hold: 2200, text: "My refund still hasn't arrived.", meta: "WhatsApp · 21:04" },
  { kind: "tool", hold: 2000, text: "order.status · refund.status", meta: "ORD-48211 · ₹2,499" },
  { kind: "confidence", hold: 2000, text: "Confidence 41%", meta: "Refund timing depends on the bank" },
  { kind: "handoff", hold: 1800, text: "Handing to Meera R.", meta: "Context loaded" },
  {
    kind: "agent",
    hold: 3000,
    text: "Your refund was processed yesterday. It should reach your account within 24 hours.",
    meta: "Meera R. · human agent",
  },
  { kind: "status", hold: 1400, text: "Resolved", meta: "4m 12s" },
  { kind: "qa", hold: 2600, text: "QA 94", meta: "SOP adherence · tone · accuracy" },
];

/* ── Section 4.9 + 6.3: conversation console ────────────────────────── */

export type Turn = {
  from: "customer" | "ai" | "agent" | "system";
  text: string;
  at: string;
  /** AI confidence at this turn, 0–100. */
  confidence?: number;
  tool?: string;
};

export type Conversation = {
  id: string;
  customer: string;
  channel: "Voice" | "Chat" | "WhatsApp" | "Email";
  intent: string;
  language: string;
  waiting: string;
  qa: number;
  sopAdherence: number;
  sentiment: "Positive" | "Neutral" | "Frustrated";
  agent: string;
  flag?: string;
  recommendation?: string;
  turns: Turn[];
};

export const conversations: Conversation[] = [
  {
    id: "CX-48211",
    customer: "Ananya Iyer",
    channel: "WhatsApp",
    intent: "Refund not received",
    language: "English",
    waiting: "21:04",
    qa: 94,
    sopAdherence: 96,
    sentiment: "Neutral",
    agent: "Meera R.",
    flag: "Escalated on low confidence",
    recommendation: "No action. Handoff rule worked as designed.",
    turns: [
      { from: "customer", text: "My refund still hasn't arrived. It's been six days.", at: "21:04" },
      { from: "ai", text: "Checking your order and refund status now.", at: "21:04", tool: "order.status · refund.status", confidence: 88 },
      { from: "ai", text: "Refund was initiated on 12 Aug against ORD-48211 for ₹2,499.", at: "21:04", confidence: 74 },
      { from: "system", text: "Confidence 41% — bank settlement timing is outside policy scope.", at: "21:05", confidence: 41 },
      { from: "system", text: "Handed to Meera R. Context loaded in 1.4s.", at: "21:05" },
      { from: "agent", text: "Your refund was processed yesterday. It should reach your account within 24 hours.", at: "21:06" },
      { from: "customer", text: "Okay, thank you.", at: "21:07" },
    ],
  },
  {
    id: "CX-48219",
    customer: "Rohit Bansal",
    channel: "Voice",
    intent: "Payout missing",
    language: "Hinglish",
    waiting: "21:11",
    qa: 71,
    sopAdherence: 68,
    sentiment: "Frustrated",
    agent: "Sahil K.",
    flag: "Refund policy explanation",
    recommendation: "Coach agent — policy window quoted from memory, not from Granth.",
    turns: [
      { from: "customer", text: "Bhai, payout nahi aaya. Three days ho gaye.", at: "21:11" },
      { from: "ai", text: "Let me check your payout ledger for this week.", at: "21:11", tool: "payout.ledger", confidence: 82 },
      { from: "system", text: "Confidence 38% — ledger shows a hold with no stated reason.", at: "21:12", confidence: 38 },
      { from: "system", text: "Handed to Sahil K. Context loaded in 1.8s.", at: "21:12" },
      { from: "agent", text: "Payout holds usually clear in 48 hours, I think.", at: "21:13" },
      { from: "system", text: "Lens: unverified timing quoted. SOP says confirm hold reason first.", at: "21:14" },
    ],
  },
  {
    id: "CX-48224",
    customer: "Fatima Sheikh",
    channel: "Chat",
    intent: "Reschedule appointment",
    language: "English",
    waiting: "21:18",
    qa: 99,
    sopAdherence: 100,
    sentiment: "Positive",
    agent: "AI only",
    recommendation: "Automation candidate confirmed. 340 similar conversations this month.",
    turns: [
      { from: "customer", text: "I need to reschedule my appointment to Saturday.", at: "21:18" },
      { from: "ai", text: "I can do that. You're booked for Thursday 4pm with Dr. Nair.", at: "21:18", tool: "appointments.lookup", confidence: 96 },
      { from: "ai", text: "Saturday has 11:30am and 3:00pm open. Which works?", at: "21:19", confidence: 95 },
      { from: "customer", text: "11:30 please.", at: "21:19" },
      { from: "ai", text: "Moved to Saturday 11:30am. Confirmation sent to your phone.", at: "21:19", confidence: 97 },
    ],
  },
  {
    id: "CX-48230",
    customer: "Devendra Rao",
    channel: "Voice",
    intent: "Loan application rejected",
    language: "English",
    waiting: "21:26",
    qa: 88,
    sopAdherence: 92,
    sentiment: "Frustrated",
    agent: "Priya N.",
    flag: "Regulated intent — auto-escalated",
    recommendation: "No action. Rule-based escalation, not confidence-based.",
    turns: [
      { from: "customer", text: "Why was my application rejected? Nobody explained anything.", at: "21:26" },
      { from: "system", text: "Regulated intent. Escalating by rule, not by confidence.", at: "21:26" },
      { from: "system", text: "Handed to Priya N. Context loaded in 1.1s.", at: "21:26" },
      { from: "agent", text: "I can walk you through the decision factors we're permitted to share, and how to request a review.", at: "21:27" },
      { from: "customer", text: "Yes, please do that.", at: "21:28" },
    ],
  },
];

/* ── Lens: QA breakdown ─────────────────────────────────────────────── */

export const qaCriteria = [
  { label: "Opening & identification", weight: 10 },
  { label: "Policy accuracy", weight: 30 },
  { label: "SOP adherence", weight: 25 },
  { label: "Tone & empathy", weight: 20 },
  { label: "Resolution & close", weight: 15 },
];

export function qaBreakdown(score: number) {
  // Deterministic, seeded from the score so the UI is stable across renders.
  const spread = [4, -6, -2, 6, 1];
  return qaCriteria.map((c, i) => ({
    ...c,
    score: Math.max(40, Math.min(100, score + spread[i % spread.length])),
  }));
}

/* ── Flute: live call ───────────────────────────────────────────────── */

export const fluteCall = {
  number: "+91 160 4xx xx21",
  intent: "Order delayed",
  language: "Hindi → English",
  duration: "02:14",
  transcript: [
    { from: "customer" as const, text: "Order abhi tak nahi aaya.", at: "00:04" },
    { from: "ai" as const, text: "Main abhi check karta hoon. Order ORD-51192, right?", at: "00:07" },
    { from: "customer" as const, text: "Haan, wahi.", at: "00:11" },
    { from: "ai" as const, text: "It's out for delivery, expected by 7pm today.", at: "00:14" },
    { from: "customer" as const, text: "But I was told yesterday also.", at: "00:19" },
    { from: "ai" as const, text: "Let me get you to someone who can look at the delivery history.", at: "00:23" },
  ],
};

/* ── Granth: answer surfacing ───────────────────────────────────────── */

export const granthQuery = "Can a prepaid order be refunded to a different account?";

export const granthAnswers = [
  {
    title: "Refund destination policy",
    clause: "REF-04.2",
    body: "Prepaid refunds return to the original payment instrument. No exceptions without a written finance approval.",
    confidence: 96,
    updated: "12 Aug",
  },
  {
    title: "Failed-instrument exception",
    clause: "REF-04.7",
    body: "If the original instrument is closed, collect an alternate account with a bank verification and route to finance.",
    confidence: 88,
    updated: "02 Aug",
  },
  {
    title: "What to say to the customer",
    clause: "SOP-REF-11",
    body: "Say where the money is going and when. Do not promise a date the bank controls.",
    confidence: 84,
    updated: "28 Jul",
  },
];

/* ── Sutra: SOP being written ───────────────────────────────────────── */

export const sutraSource = "12 resolved conversations · refund-delay intent";

export const sutraSteps = [
  "Confirm the order ID and the refund reference before saying anything about timing.",
  "State where the refund is: initiated, processed, or settled. Use the ledger, not the ticket.",
  "If it is settled and the customer hasn't received it, hand to a person. Bank timing is not ours to promise.",
  "Close by telling the customer what happens next and who owns it.",
];

/* ── Pulse: metric with driver ──────────────────────────────────────── */

export const pulseMetrics = [
  {
    key: "aht",
    label: "Average handle time",
    value: "4m 18s",
    delta: "-11%",
    direction: "good" as const,
    driver: "Refund-status conversations moved to AI. They were the longest human queue.",
    series: [62, 60, 58, 59, 55, 52, 48, 46, 44, 43, 41, 39],
  },
  {
    key: "qa",
    label: "QA score",
    value: "91",
    delta: "+6",
    direction: "good" as const,
    driver: "Coaching on policy accuracy after Lens flagged a repeated miss in the payout cohort.",
    series: [78, 79, 81, 80, 83, 85, 84, 87, 88, 89, 90, 91],
  },
  {
    key: "automation",
    label: "Automation share",
    value: "38%",
    delta: "+9pt",
    direction: "good" as const,
    driver: "Appointment rescheduling crossed the readiness threshold and was handed to AI.",
    series: [21, 22, 24, 25, 26, 28, 29, 31, 33, 35, 36, 38],
  },
  {
    key: "escalation",
    label: "Escalation rate",
    value: "17%",
    delta: "+2pt",
    direction: "warn" as const,
    driver: "Deliberate. New regulated intents escalate by rule while the SOP is being written.",
    series: [12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17],
  },
];

/* ── Compass: readiness scorecard ───────────────────────────────────── */

export const compassIntents = [
  { intent: "Order status", volume: 31, readiness: 94, risk: "Low" as const, verdict: "Automate now" },
  { intent: "Refund status", volume: 22, readiness: 88, risk: "Low" as const, verdict: "Automate now" },
  { intent: "Appointment reschedule", volume: 12, readiness: 91, risk: "Low" as const, verdict: "Automate now" },
  { intent: "Payout query", volume: 14, readiness: 63, risk: "Medium" as const, verdict: "Assist, don't automate" },
  { intent: "Policy coverage", volume: 11, readiness: 41, risk: "High" as const, verdict: "Keep with people" },
  { intent: "Application rejection", volume: 10, readiness: 22, risk: "High" as const, verdict: "Keep with people" },
];

/* ── Section 4.7: proof story ───────────────────────────────────────── */

export const proofStory = [
  {
    beat: "Problem",
    line: "Support volume grew faster than the team.",
    detail:
      "Every hiring plan was a month behind the volume. Quality was sampled at 2%, so nobody could say which conversations were going wrong.",
  },
  {
    beat: "What Kratya did",
    line: "AI took the repeatable conversations. Humans handled exceptions. QA scored everything.",
    detail:
      "Compass ranked the intents. Flute and the chat agents took the top of that list. Lens started scoring 100% of conversations from week one.",
  },
  {
    beat: "Result",
    line: "More automation without losing control of quality.",
    detail:
      "Automation share went up because the readiness score said it could, not because a target said it should. Every conversation still carries a score.",
  },
];
