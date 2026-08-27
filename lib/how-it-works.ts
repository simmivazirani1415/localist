/** Section 4.5 — three steps, ruthlessly short, each driving a storyboard frame. */

export const howItWorks = [
  {
    n: "01",
    title: "Handle",
    line: "AI handles conversations across voice, chat and other channels.",
    frame: "handle" as const,
  },
  {
    n: "02",
    title: "Escalate",
    line: "When AI shouldn't answer, a trained person gets the conversation with its context intact.",
    frame: "escalate" as const,
  },
  {
    n: "03",
    title: "Improve",
    line: "Every conversation is scored and turned into coaching, better knowledge and smarter automation.",
    frame: "improve" as const,
  },
];

/** Section 4.14 — what happens after you hit book. Timings need founder confirmation. */
export const afterBooking = [
  { n: "01", title: "You write in", line: "Tell us your biggest CX problem in two lines." },
  { n: "02", title: "A founder replies", line: "Usually within a day. No SDR queue." },
  { n: "03", title: "The demo", line: "30 minutes, run on conversations that look like yours." },
  {
    n: "04",
    title: "A readiness view",
    line: "Where AI can safely take over, where people should stay, and what we'd measure.",
  },
];
