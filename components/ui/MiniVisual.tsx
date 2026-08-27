"use client";

/**
 * Step 3 of the demo modal shows the visual that matches the visitor's answers.
 * All inline SVG — no chart library, no image files.
 */
export function MiniVisual({ kind }: { kind: "cost" | "automation" | "quality" | "speed" | "loop" }) {
  const copy: Record<typeof kind, string> = {
    cost: "Cost to serve, as automation takes the repeatable volume.",
    automation: "Automation share, rising only as readiness allows.",
    quality: "Every conversation scored, not a 2% sample.",
    speed: "Time to first useful answer, across the queue.",
    loop: "AI handles, people solve, QA scores. Every conversation feeds the next.",
  };

  return (
    <div>
      <p className="mono-label text-ink-50">{kind === "loop" ? "The loop" : "What moves"}</p>
      <div className="mt-3">
        {kind === "loop" ? <LoopGlyph /> : <TrendGlyph kind={kind} />}
      </div>
      <p className="mt-3 text-sm text-ink-70">{copy[kind]}</p>
    </div>
  );
}

function TrendGlyph({ kind }: { kind: "cost" | "automation" | "quality" | "speed" }) {
  // Descending for cost and speed (lower is better), ascending for the rest.
  const descending = kind === "cost" || kind === "speed";
  const points = descending
    ? [46, 44, 41, 39, 34, 31, 27, 24, 21, 18]
    : [18, 21, 25, 27, 32, 36, 39, 43, 47, 52];

  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${(i / (points.length - 1)) * 260} ${60 - p}`)
    .join(" ");

  return (
    <svg viewBox="0 0 260 62" className="h-16 w-full" role="img" aria-label="Illustrative trend line">
      {[0, 20, 40, 60].map((y) => (
        <line key={y} x1="0" y1={y} x2="260" y2={y} stroke="#E2DFD7" strokeWidth="1" />
      ))}
      <path d={d} fill="none" stroke="#BE4A26" strokeWidth="2" strokeLinecap="square" />
      <circle cx="260" cy={60 - points[points.length - 1]} r="3" fill="#BE4A26" />
    </svg>
  );
}

function LoopGlyph() {
  const nodes = ["Observe", "Verify", "Coach", "Automate", "Prove"];
  return (
    <svg viewBox="0 0 260 62" className="h-16 w-full" role="img" aria-label="The Kratya operating loop">
      <line x1="14" y1="31" x2="246" y2="31" stroke="#E2DFD7" strokeWidth="1" />
      {nodes.map((n, i) => {
        const x = 18 + (i * 224) / (nodes.length - 1);
        return (
          <g key={n}>
            <circle cx={x} cy="31" r="4.5" fill={i === 0 ? "#BE4A26" : "#FBFAF7"} stroke="#101211" strokeWidth="1.4" />
            <text x={x} y="52" textAnchor="middle" fontSize="7.5" fill="#767A77" fontFamily="monospace">
              {n.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
