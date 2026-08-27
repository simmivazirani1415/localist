/**
 * Section 6 — every product page renders from this file.
 * `slug` also selects which code-built console the ProductConsole component draws.
 */

export type ProductSlug = "flute" | "lens" | "granth" | "sutra" | "pulse" | "compass";

export type Product = {
  slug: ProductSlug;
  name: string;
  category: string;
  /** Homepage explorer card line. */
  oneLiner: string;
  /** Product page positioning line. */
  positioning: string;
  body: string;
  /** One outcome line on the explorer card. Verified claims only. */
  outcome: string;
  /** The 3-second in-card demo caption sequence. */
  tryIt: string[];
  howItWorks: { step: string; line: string }[];
  capabilities: { title: string; line: string }[];
  proof: { value: string; label: string }[];
  humanLoop: string;
  cta: string;
  /** Two-letter mono mark drawn instead of a logo file. */
  mark: string;
};

export const products: Product[] = [
  {
    slug: "flute",
    name: "Flute",
    category: "Voice platform",
    oneLiner: "Voice AI that sounds like it belongs on the call.",
    positioning: "Voice AI that sounds like it belongs on the call.",
    body:
      "Most voice bots announce themselves in the first two seconds. Flute handles the call the way a good agent would — it listens, it interrupts politely, it holds the thread across a code-switch from English to Hindi, and it hands over the moment the call stops being routine.",
    outcome: "Handles routine calls end to end; hands the rest over in under two seconds.",
    tryIt: ["Call connects", "Intent: refund status", "Confidence drops", "Warm transfer"],
    howItWorks: [
      { step: "Answer", line: "Picks up on the TRAI 160-series number, in the caller's language." },
      { step: "Act", line: "Checks order, payment and ticket state before it speaks." },
      { step: "Hand over", line: "Transfers to a person with the transcript and context already loaded." },
    ],
    capabilities: [
      { title: "Barge-in that works", line: "The caller can interrupt mid-sentence and be understood." },
      { title: "Code-switching", line: "English, Hindi and Hinglish inside a single call, without a restart." },
      { title: "Honest handoff", line: "When it shouldn't answer, it says so and transfers rather than guessing." },
    ],
    proof: [
      { value: "<2s", label: "AI-to-human handoff" },
      { value: "24×7", label: "coverage" },
      { value: "100%", label: "of calls scored" },
    ],
    humanLoop:
      "Every transferred call arrives with the recording, the transcript and the reason for the transfer. The agent never asks the caller to start again.",
    cta: "Hear what Flute would sound like on your calls",
    mark: "FL",
  },
  {
    slug: "lens",
    name: "Lens",
    category: "Auto-QA engine",
    oneLiner: "Know what happened on every conversation.",
    positioning: "Know what happened on every conversation.",
    body:
      "Instead of manually sampling a few calls, Lens scores every conversation against your SOPs. Not a 2% sample that flatters the average — the whole picture, from day one, with the evidence attached to the score.",
    outcome: "100% of conversations scored, with the line that caused the score attached.",
    tryIt: ["Conversation scored", "Issue detected", "Coaching queued", "SOP updated"],
    howItWorks: [
      { step: "Score", line: "Every conversation is graded against your SOP, not a generic rubric." },
      { step: "Evidence", line: "Each deduction points at the exact line that caused it." },
      { step: "Coach", line: "Repeat misses become a coaching item, not a spreadsheet row." },
    ],
    capabilities: [
      { title: "Full-population QA", line: "Voice, chat and email — scored, not sampled." },
      { title: "Evidence-linked scoring", line: "No score without the transcript line that justifies it." },
      { title: "Drift detection", line: "Tells you when a whole cohort starts sliding, before CSAT does." },
    ],
    proof: [
      { value: "100%", label: "of conversations scored" },
      { value: "<10 days", label: "to score real traffic" },
      { value: "24×7", label: "coverage" },
    ],
    humanLoop:
      "Scores don't sit in a dashboard. Low scores route to the team lead as a coaching item with the clip queued up.",
    cta: "See what Lens could find in your CX",
    mark: "LE",
  },
  {
    slug: "granth",
    name: "Granth",
    category: "Knowledge bank",
    oneLiner: "Give every agent the right answer, at the right time.",
    positioning: "Give every agent the right answer, at the right time.",
    body:
      "Your policies already exist. They're just spread across a wiki, three PDFs and one senior agent's memory. Granth turns them into one answer surface that both the AI and the human read from — so the customer gets the same answer either way.",
    outcome: "One answer surface for AI and humans, so both say the same thing.",
    tryIt: ["Question asked", "Clause retrieved", "Answer surfaced", "Source shown"],
    howItWorks: [
      { step: "Ingest", line: "Policies, SOPs and past resolutions become one searchable bank." },
      { step: "Surface", line: "The right clause appears while the conversation is still open." },
      { step: "Cite", line: "Every answer carries its source, so it can be checked." },
    ],
    capabilities: [
      { title: "One source, two readers", line: "The AI and the agent read from the same bank." },
      { title: "Answers with citations", line: "The clause is shown, not summarised away." },
      { title: "Stale-answer flags", line: "When policy changes, the affected answers are marked, not silently wrong." },
    ],
    proof: [
      { value: "<10 days", label: "to go live" },
      { value: "100%", label: "of answers traceable to a source" },
    ],
    humanLoop:
      "When an agent can't find an answer, that gap is logged. Gaps become the next thing Sutra writes.",
    cta: "See Granth answer a question from your policy",
    mark: "GR",
  },
  {
    slug: "sutra",
    name: "Sutra",
    category: "SOP creation",
    oneLiner: "Turn good conversations into better playbooks.",
    positioning: "Turn good conversations into better playbooks.",
    body:
      "Your best agent already knows the right way to handle a stuck refund. Sutra watches how the good conversations actually go and writes the SOP from them — then keeps it honest as reality drifts.",
    outcome: "SOPs written from what works, not from what someone remembers.",
    tryIt: ["Transcript read", "Pattern found", "Draft SOP written", "Sent for review"],
    howItWorks: [
      { step: "Read", line: "Sutra reads the conversations that resolved cleanly." },
      { step: "Draft", line: "It writes the steps as an SOP, in your words." },
      { step: "Review", line: "A human approves before it becomes policy. Always." },
    ],
    capabilities: [
      { title: "Written from evidence", line: "Every step traces back to conversations that actually worked." },
      { title: "Human sign-off", line: "Nothing becomes policy without a named approver." },
      { title: "Drift alerts", line: "When practice diverges from the SOP, you hear about it." },
    ],
    proof: [{ value: "100%", label: "of SOPs traceable to real conversations" }],
    humanLoop:
      "Sutra drafts. A team lead approves. The approved SOP is what Lens scores against — so the loop stays closed.",
    cta: "See Sutra draft an SOP from a transcript",
    mark: "SU",
  },
  {
    slug: "pulse",
    name: "Pulse",
    category: "Analytics",
    oneLiner: "See what's moving the number.",
    positioning: "See what's moving the number.",
    body:
      "A CX dashboard that says AHT went up by 11% is not information. Pulse shows the number and the reason underneath it — which intent, which cohort, which day it started.",
    outcome: "Every metric arrives with its driver attached.",
    tryIt: ["Metric moves", "Driver isolated", "Cohort named", "Action proposed"],
    howItWorks: [
      { step: "Track", line: "QA, CSAT, FCR, AHT and cost to serve, from the same conversation data." },
      { step: "Attribute", line: "Each movement is decomposed into the intents driving it." },
      { step: "Act", line: "The driver becomes a coaching item or an automation candidate." },
    ],
    capabilities: [
      { title: "Driver decomposition", line: "The 'why' sits next to the 'what', not three clicks away." },
      { title: "Baseline discipline", line: "Everything is measured against your month-one baseline." },
      { title: "One number per owner", line: "Each metric has a person accountable for it." },
    ],
    proof: [
      { value: "up to 15%", label: "lower cost to serve, year on year" },
      { value: "<3 months", label: "automation payback" },
    ],
    humanLoop:
      "Pulse is what the weekly operating review runs on. Same numbers for you and for us — one partner on the SOW.",
    cta: "See Pulse run against your metrics",
    mark: "PU",
  },
  {
    slug: "compass",
    name: "Compass",
    category: "Readiness audit",
    oneLiner: "Know what to automate before you automate it.",
    positioning: "Know what to automate before you automate it.",
    body:
      "Most automation projects fail at the scoping stage, not the build stage. Compass reads your existing conversations and tells you which intents are safe to automate now, which need a person, and what it would be worth.",
    outcome: "A ranked view of what to automate, before anyone builds anything.",
    tryIt: ["Volume read", "Intents ranked", "Risk scored", "Plan drawn"],
    howItWorks: [
      { step: "Read", line: "Your real conversation volume, clustered into intents." },
      { step: "Score", line: "Each intent gets an automation-readiness and a risk score." },
      { step: "Sequence", line: "You get an order of operations, with the payback on each step." },
    ],
    capabilities: [
      { title: "Intent clustering", line: "Your volume, grouped by what customers actually want." },
      { title: "Risk scoring", line: "Flags the intents where a wrong answer is expensive." },
      { title: "Payback estimate", line: "Modelled against your baseline, not an industry average." },
    ],
    proof: [
      { value: "<10 days", label: "to go live" },
      { value: "<3 months", label: "automation payback" },
    ],
    humanLoop:
      "Compass usually recommends automating less than people expect at first, and more later. That is the point.",
    cta: "Get a readiness view of your CX",
    mark: "CO",
  },
];

export const productsBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<ProductSlug, Product>;

export function getProduct(slug: string): Product | undefined {
  return productsBySlug[slug as ProductSlug];
}
