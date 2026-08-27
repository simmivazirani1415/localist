/** Section 7 — careers. Culture first, roles second, process visible. */

export const careersHero = {
  title: "Build the thing that ought to be done.",
  sub:
    "We're building customer service that actually works — across AI, people and operations. If you like owning real problems instead of moving tickets around, you'll probably like it here.",
};

export const whyKratya = [
  { title: "Ship to production, not slides", line: "What you build goes in front of real customer conversations." },
  { title: "Founders in the room", line: "Short decisions. No relay of intent through three layers." },
  { title: "Own a surface, not a ticket", line: "You own an outcome end to end, including the parts that are boring." },
];

export const values = [
  { title: "Close the loop", line: "Work isn't done when it ships. It's done when the number moves." },
  { title: "Own the number", line: "Every metric has a name against it. Usually yours." },
  { title: "Truth before comfort", line: "Say the uncomfortable thing early, when it's still cheap." },
  { title: "Earn the automation", line: "AI takes more responsibility only after it has proved it can hold it." },
  { title: "Feel the operator's floor", line: "Everyone spends time with real conversations. Nobody designs from a deck." },
];

export const hiringProcess = [
  { n: "01", title: "Apply", line: "A short note beats a long CV. Tell us what you've owned." },
  { n: "02", title: "First conversation", line: "What you've built, what broke, what you'd do differently." },
  { n: "03", title: "Real work", line: "A problem we actually have. Paid if it takes real time." },
  { n: "04", title: "Meet the team", line: "The people you'd work with, not a panel of proxies." },
  { n: "05", title: "Decision", line: "We move quickly and tell you where you stand." },
];

export const careersClosing =
  "Don't see the right role? Curious about Kratya? Write to careers@kratya.ai — we usually reply fast.";

export type Role = {
  title: string;
  team: string;
  location: string;
  type: string;
};

/**
 * Open roles are intentionally empty until the founder supplies the live list.
 * The page renders the culture, the process and the write-in path either way.
 */
export const openRoles: Role[] = [];
