/** Section 4.12 — six industries, each with the line a real customer actually says. */

export type Industry = {
  slug: string;
  name: string;
  customerLine: string;
  /** What makes the conversation expensive to get wrong. */
  stake: string;
  /** What Kratya does with it. */
  handling: string;
  icon: "ShoppingBag" | "Landmark" | "Bike" | "Plane" | "ShieldCheck" | "Stethoscope";
};

export const industries: Industry[] = [
  {
    slug: "d2c",
    name: "D2C & E-commerce",
    customerLine: "Where's my refund?",
    stake: "High volume, low patience. One bad refund thread becomes a review.",
    handling: "AI reads order and payment state before it answers. Anything disputed goes to a person.",
    icon: "ShoppingBag",
  },
  {
    slug: "bfsi",
    name: "BFSI & Lending",
    customerLine: "Why was my application rejected?",
    stake: "Regulated language. The wrong explanation is a compliance problem, not a CSAT problem.",
    handling: "Policy-checked answers only. Anything near a decision rationale escalates by rule, not by confidence.",
    icon: "Landmark",
  },
  {
    slug: "gig-quick-commerce",
    name: "Gig & Quick Commerce",
    customerLine: "My payout is missing.",
    stake: "The person on the other end is working. Minutes matter more than politeness.",
    handling: "Payout status pulled first, answered in the rider's language, escalated the moment it looks like a ledger issue.",
    icon: "Bike",
  },
  {
    slug: "travel-mobility",
    name: "Travel & Mobility",
    customerLine: "My driver cancelled. Now what?",
    stake: "The customer is stranded and the clock is running.",
    handling: "Resolve-in-the-moment first, refund mechanics second. Live disruptions route straight to a human.",
    icon: "Plane",
  },
  {
    slug: "insurance",
    name: "Insurance",
    customerLine: "What's covered under my policy?",
    stake: "Coverage answers are contractual. Approximate is worse than nothing.",
    handling: "Answers cite the policy clause or they don't get sent. Claims judgment stays with people.",
    icon: "ShieldCheck",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    customerLine: "I need to reschedule my appointment.",
    stake: "Sensitive data, low tolerance for error, high repeat volume.",
    handling: "Scheduling automates cleanly. Anything clinical stops at the handoff by design.",
    icon: "Stethoscope",
  },
];
