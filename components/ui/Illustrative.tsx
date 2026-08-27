import { Info } from "lucide-react";
import { ILLUSTRATIVE } from "@/lib/demo-data";

/**
 * Section 11.3 — every simulated UI, conversation or workflow carries this.
 */
export function Illustrative({ tone = "light" }: { tone?: "light" | "dark" }) {
  const styles =
    tone === "dark"
      ? "border-rule-dark-strong text-white/55"
      : "border-rule-strong text-ink-50";

  return (
    <span className={`chip ${styles}`}>
      <Info aria-hidden className="h-3 w-3" />
      {ILLUSTRATIVE}
    </span>
  );
}
