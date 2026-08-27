/**
 * Section 4.3 — trust strip.
 *
 * Kratya has no public client logos yet, so `clientLogos` is intentionally
 * empty and the industry strip renders instead. Drop real entries in here and
 * the TrustStrip component swaps to logos automatically — no component edits.
 */

export type ClientLogo = {
  name: string;
  /** Inline SVG path data drawn in a 0 0 120 32 viewBox, or a public/ image path. */
  mark?: string;
};

export const clientLogos: ClientLogo[] = [];

export type IndustryTile = {
  label: string;
  /** Lucide icon name resolved in components/TrustStrip.tsx */
  icon: "ShoppingBag" | "Landmark" | "Bike" | "Plane" | "ShieldCheck" | "Stethoscope";
  snippet: string;
};

export const industryStrip: IndustryTile[] = [
  { label: "D2C unicorns", icon: "ShoppingBag", snippet: "Refunds, returns, delivery" },
  { label: "BFSI lenders", icon: "Landmark", snippet: "Applications, collections" },
  { label: "Quick commerce", icon: "Bike", snippet: "Order-level, minute-level" },
  { label: "Gig platforms", icon: "Bike", snippet: "Payouts, onboarding" },
  { label: "Travel & mobility", icon: "Plane", snippet: "Cancellations, refunds" },
  { label: "Insurance", icon: "ShieldCheck", snippet: "Policy, claims, renewals" },
  { label: "Healthcare", icon: "Stethoscope", snippet: "Appointments, records" },
];
