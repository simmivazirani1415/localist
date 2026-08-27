/**
 * Section 5 — the sitewide demo modal.
 *
 * Frontend-only by design. Wire a real endpoint inside submitDemoRequest()
 * and nothing else in the app has to change.
 */

export type DemoGoal =
  | "Reduce support cost"
  | "Automate more conversations"
  | "Improve QA"
  | "Improve response time"
  | "Explore AI + human CX";

export type DemoChannel = "Voice" | "Chat" | "Email" | "Multiple channels";

export const demoGoals: DemoGoal[] = [
  "Reduce support cost",
  "Automate more conversations",
  "Improve QA",
  "Improve response time",
  "Explore AI + human CX",
];

export const demoChannels: DemoChannel[] = ["Voice", "Chat", "Email", "Multiple channels"];

export type DemoRequest = {
  goal: DemoGoal | null;
  channel: DemoChannel | null;
  name: string;
  email: string;
  company: string;
  /** Where the modal was opened from, useful once this is wired up. */
  source: string;
};

/** The one sentence step 3 reflects back at the visitor. */
export function reflectBack(goal: DemoGoal | null, channel: DemoChannel | null): string {
  if (!goal || !channel) return "Tell us the two things above and we'll show you what that looks like.";

  const channelPhrase: Record<DemoChannel, string> = {
    Voice: "your voice queue",
    Chat: "your chat queue",
    Email: "your email queue",
    "Multiple channels": "voice, chat and email together",
  };

  const goalPhrase: Record<DemoGoal, string> = {
    "Reduce support cost": "take cost out of",
    "Automate more conversations": "automate more of",
    "Improve QA": "score every conversation in",
    "Improve response time": "cut response time across",
    "Explore AI + human CX": "run AI and expert agents across",
  };

  return `So: you want to ${goalPhrase[goal]} ${channelPhrase[channel]} — here's roughly what that looks like.`;
}

/** Which mini-visual step 3 shows, keyed off the two answers. */
export function matchVisual(goal: DemoGoal | null): "cost" | "automation" | "quality" | "speed" | "loop" {
  switch (goal) {
    case "Reduce support cost":
      return "cost";
    case "Automate more conversations":
      return "automation";
    case "Improve QA":
      return "quality";
    case "Improve response time":
      return "speed";
    default:
      return "loop";
  }
}

/**
 * Single seam for a real backend. Replace the console.info with a fetch to
 * your endpoint; every CTA on the site already funnels through here.
 */
export async function submitDemoRequest(request: DemoRequest): Promise<{ ok: true }> {
  // eslint-disable-next-line no-console
  console.info("[kratya] demo request", request);
  await new Promise((resolve) => setTimeout(resolve, 450));
  return { ok: true };
}
