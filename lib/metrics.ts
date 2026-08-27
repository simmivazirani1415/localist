/**
 * Section 4.6 — outcomes, not numbers.
 * Only claims verified against the live site (PRD 11.1) appear here.
 */

export type Metric = {
  value: number | null;
  prefix?: string;
  suffix?: string;
  /** Rendered verbatim when `value` is null (e.g. "<2s"). */
  display?: string;
  label: string;
  line: string;
};

export const metrics: Metric[] = [
  {
    value: 100,
    suffix: "%",
    label: "of conversations scored",
    line: "Not a 2% sample. The whole picture, from day one.",
  },
  {
    value: 2,
    prefix: "<",
    suffix: "s",
    label: "AI → human handoff",
    line: "A hard conversation reaches a person with context intact.",
  },
  {
    value: 10,
    prefix: "<",
    suffix: " days",
    label: "to go live",
    line: "From first call to scoring real traffic.",
  },
  {
    value: 3,
    prefix: "<",
    suffix: " months",
    label: "automation payback",
    line: "Measured against your month-one baseline.",
  },
];

export const secondaryMetric = {
  display: "up to 15%",
  label: "lower cost to serve",
  line: "Year on year, once automation has earned its share of the volume.",
};

/** Section 4.11 — verified proof points for the human side. */
export const humanProofPoints = [
  { value: "50+", label: "trained agents in the operating network" },
  { value: "<2s", label: "AI-to-human handoff" },
  { value: "24×7", label: "coverage" },
  { value: "100%", label: "of human conversations scored" },
];
