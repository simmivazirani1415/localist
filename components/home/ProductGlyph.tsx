"use client";

import type { ProductSlug } from "@/lib/products";

/**
 * The mini UI visualisation on each explorer card.
 * Six distinct shapes, one shared vocabulary: same stroke weight, same ramp.
 */
export function ProductGlyph({ slug, step }: { slug: ProductSlug; step: number }) {
  const glyphs: Record<ProductSlug, JSX.Element> = {
    flute: <Waveform step={step} />,
    lens: <ScoredList step={step} />,
    granth: <AnswerCards step={step} />,
    sutra: <SopLines step={step} />,
    pulse: <MetricDriver step={step} />,
    compass: <ReadinessBars step={step} />,
  };

  return (
    <div className="h-[104px] w-full rounded-sm border border-rule-dark bg-white/[0.03] p-3">
      {glyphs[slug]}
    </div>
  );
}

const ACTIVE = "#BE4A26";
const DIM = "rgba(255,255,255,0.30)";
const MID = "rgba(255,255,255,0.62)";

function Waveform({ step }: { step: number }) {
  const bars = Array.from({ length: 34 }, (_, i) => {
    // Deterministic pseudo-waveform — no Math.random, so SSR and client agree.
    const h = 6 + Math.abs(Math.sin(i * 0.9) * 26) + (i % 5) * 2;
    return h;
  });

  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="Voice waveform">
      {bars.map((h, i) => {
        const lit = i / bars.length <= (step + 1) / 4;
        return (
          <rect
            key={i}
            x={i * 7}
            y={40 - h / 2}
            width="3"
            height={h}
            rx="1"
            fill={lit ? (step >= 2 ? ACTIVE : MID) : DIM}
          />
        );
      })}
    </svg>
  );
}

function ScoredList({ step }: { step: number }) {
  const rows = [94, 71, 99, 88];
  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="Scored conversation list">
      {rows.map((score, i) => {
        const lit = i <= step;
        const color = score < 80 ? "#A97A16" : "#2E6B4F";
        return (
          <g key={i} opacity={lit ? 1 : 0.35}>
            <rect x="0" y={i * 20} width="168" height="14" rx="2" fill="rgba(255,255,255,0.08)" />
            <rect x="0" y={i * 20} width={score * 1.4} height="14" rx="2" fill={lit ? color : DIM} />
            <text x="180" y={i * 20 + 11} fontSize="11" fontFamily="monospace" fill={lit ? "#fff" : DIM}>
              {score}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AnswerCards({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="Answers surfacing from the knowledge bank">
      <rect x="0" y="0" width="240" height="16" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="4" y="5" width={step >= 1 ? 120 : 60} height="6" rx="1" fill={MID} className="transition-all" />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={step >= i + 1 ? 1 : 0.28}>
          <rect x="0" y={26 + i * 19} width="240" height="15" rx="2" fill="rgba(255,255,255,0.05)" />
          <rect x="4" y={30 + i * 19} width="7" height="7" rx="1" fill={i === 0 ? ACTIVE : DIM} />
          <rect x="17" y={31 + i * 19} width={150 - i * 26} height="5" rx="1" fill={MID} />
          <rect x="206" y={31 + i * 19} width="30" height="5" rx="1" fill={DIM} />
        </g>
      ))}
    </svg>
  );
}

function SopLines({ step }: { step: number }) {
  const widths = [190, 156, 210, 132];
  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="An SOP being written">
      {widths.map((w, i) => (
        <g key={i}>
          <text x="0" y={15 + i * 19} fontSize="10" fontFamily="monospace" fill={step > i ? ACTIVE : DIM}>
            {`0${i + 1}`}
          </text>
          <rect
            x="20"
            y={8 + i * 19}
            width={step > i ? w : step === i ? w * 0.45 : 0}
            height="7"
            rx="1"
            fill={step > i ? MID : "#fff"}
            className="transition-all duration-500"
          />
          {step === i ? <rect x={20 + w * 0.45 + 3} y={7 + i * 19} width="2" height="9" fill={ACTIVE} /> : null}
        </g>
      ))}
    </svg>
  );
}

function MetricDriver({ step }: { step: number }) {
  const series = [62, 60, 58, 59, 55, 52, 48, 46, 44, 43, 41, 39];
  const d = series
    .map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (series.length - 1)) * 236} ${74 - v}`)
    .join(" ");

  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="A metric with its driver">
      <line x1="0" y1="74" x2="240" y2="74" stroke="rgba(255,255,255,0.12)" />
      <path d={d} fill="none" stroke={step >= 1 ? ACTIVE : MID} strokeWidth="2" strokeLinecap="square" />
      {step >= 2 ? (
        <>
          <line x1="150" y1="12" x2="150" y2="74" stroke={ACTIVE} strokeDasharray="3 3" strokeWidth="1" />
          <text x="155" y="20" fontSize="9.5" fontFamily="monospace" fill="#fff">
            refund → AI
          </text>
        </>
      ) : null}
      <circle cx="236" cy={74 - series[series.length - 1]} r="3" fill={ACTIVE} />
    </svg>
  );
}

function ReadinessBars({ step }: { step: number }) {
  const rows = [
    { v: 94, risk: "#2E6B4F" },
    { v: 88, risk: "#2E6B4F" },
    { v: 63, risk: "#A97A16" },
    { v: 41, risk: "#9E2B23" },
  ];
  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" role="img" aria-label="Automation readiness scorecard">
      {rows.map((row, i) => (
        <g key={i} opacity={step >= i ? 1 : 0.3}>
          <rect x="0" y={i * 20} width="200" height="13" rx="2" fill="rgba(255,255,255,0.07)" />
          <rect x="0" y={i * 20} width={step >= i ? row.v * 2 : 0} height="13" rx="2" fill={row.risk} className="transition-all duration-500" />
          <text x="208" y={i * 20 + 10.5} fontSize="10" fontFamily="monospace" fill={DIM}>
            {row.v}
          </text>
        </g>
      ))}
    </svg>
  );
}
