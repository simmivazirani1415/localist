/** Section 4.10 — the operating loop. Signature moment of the site. */

export type LoopNode = {
  key: string;
  label: string;
  line: string;
  detail: string;
};

export const loopNodes: LoopNode[] = [
  {
    key: "observe",
    label: "Observe",
    line: "See every conversation.",
    detail: "Voice, chat and email land in the same place. Nothing is sampled away.",
  },
  {
    key: "verify",
    label: "Verify",
    line: "Check the answer against policy and context.",
    detail: "Lens scores against your SOP, and points at the line that caused the score.",
  },
  {
    key: "coach",
    label: "Coach",
    line: "Turn misses into coaching.",
    detail: "A repeated miss becomes a coaching item with the clip attached, not a spreadsheet row.",
  },
  {
    key: "automate",
    label: "Automate",
    line: "Give AI more responsibility when it earns it.",
    detail: "An intent moves to AI when its readiness score says so — never because a target says so.",
  },
  {
    key: "prove",
    label: "Prove",
    line: "Tie the work back to QA, CSAT, FCR and cost.",
    detail: "Measured against your month-one baseline. Same numbers for you and for us.",
  },
];
