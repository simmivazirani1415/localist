/**
 * The Kratya mark, drawn in code.
 *
 * The live site's logo file could not be retrieved from this environment, so
 * this is a geometric stand-in: a closed loop with one open segment — the
 * operating loop, mid-cycle. Replace the <svg> body when the real mark exists.
 */
export function Mark({ className = "h-6 w-6", tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  const stroke = tone === "paper" ? "#FBFAF7" : "#101211";

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      <path
        d="M12 2.6a9.4 9.4 0 1 1-8.1 4.66"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path d="M12 7.4v9.2M12 12l5-4.6M12 12l5 4.6" stroke="#BE4A26" strokeWidth="2.1" strokeLinecap="square" />
    </svg>
  );
}

export function Wordmark({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="h-[22px] w-[22px]" tone={tone} />
      <span
        className={`font-display text-[19px] font-semibold tracking-[-0.035em] ${
          tone === "paper" ? "text-white" : "text-ink"
        }`}
      >
        Kratya
      </span>
    </span>
  );
}
