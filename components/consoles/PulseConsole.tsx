"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { pulseMetrics } from "@/lib/demo-data";
import { Illustrative } from "@/components/ui/Illustrative";
import { ConsoleFrame } from "./ConsoleFrame";

/** Pulse — a metric-with-driver view. */
export function PulseConsole({ onEngaged }: { onEngaged?: () => void }) {
  const [selected, setSelected] = useState(0);
  const interactions = useRef(0);
  const notified = useRef(false);

  useEffect(() => {
    if (notified.current || !onEngaged) return;
    if (interactions.current >= 3) {
      notified.current = true;
      onEngaged();
    }
  });

  const metric = pulseMetrics[selected];

  return (
    <ConsoleFrame title="Pulse · operating metrics">
      <div className="grid lg:grid-cols-[minmax(0,270px)_minmax(0,1fr)]">
        <ul className="console-pane border-b border-rule-dark lg:border-b-0 lg:border-r">
          {pulseMetrics.map((item, i) => (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => {
                  interactions.current += 1;
                  setSelected(i);
                }}
                aria-current={i === selected}
                className={`w-full border-b border-rule-dark px-4 py-3.5 text-left transition-colors ${
                  i === selected ? "bg-white/[0.07]" : "hover:bg-white/[0.035]"
                }`}
              >
                <span className="block text-[12.5px] text-white/60">{item.label}</span>
                <span className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-lg text-white">{item.value}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      item.direction === "good" ? "text-[#8FD3B0]" : "text-[#E6BE6A]"
                    }`}
                  >
                    {item.delta}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <motion.div key={metric.key} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="mono-label text-white/55">{metric.label}</p>
              <p className="mt-2 font-mono text-4xl leading-none tracking-[-0.03em]">{metric.value}</p>
            </div>
            <span
              className={`chip ${
                metric.direction === "good"
                  ? "border-signal-good/50 bg-signal-good/15 text-[#8FD3B0]"
                  : "border-signal-warn/50 bg-signal-warn/10 text-[#E6BE6A]"
              }`}
            >
              {metric.direction === "good" ? (
                <TrendingDown className="h-3 w-3" aria-hidden />
              ) : (
                <TrendingUp className="h-3 w-3" aria-hidden />
              )}
              {metric.delta} · 12 weeks
            </span>
          </div>

          <Sparkline series={metric.series} />

          <div className="mt-5 rounded-sm border border-clay/40 bg-clay/[0.08] p-3.5">
            <p className="mono-label text-clay">Driver</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">{metric.driver}</p>
          </div>

          <p className="mt-4 text-[11.5px] leading-snug text-white/55">
            Measured against your month-one baseline. Same numbers for you and for us.
          </p>

          <div className="mt-5">
            <Illustrative tone="dark" />
          </div>
        </motion.div>
      </div>
    </ConsoleFrame>
  );
}

function Sparkline({ series }: { series: number[] }) {
  const width = 520;
  const height = 120;
  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;

  const point = (value: number, i: number) => {
    const x = (i / (series.length - 1)) * width;
    const y = height - 12 - ((value - min) / range) * (height - 30);
    return [x, y] as const;
  };

  const line = series.map((value, i) => `${i === 0 ? "M" : "L"} ${point(value, i).join(" ")}`).join(" ");
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  const [lastX, lastY] = point(series[series.length - 1], series.length - 1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="mt-6 h-[120px] w-full"
      role="img"
      aria-label="Twelve-week trend"
    >
      {[0.25, 0.5, 0.75].map((fraction) => (
        <line
          key={fraction}
          x1="0"
          y1={height * fraction}
          x2={width}
          y2={height * fraction}
          stroke="rgba(255,255,255,0.07)"
        />
      ))}
      <path d={area} fill="rgba(190,74,38,0.12)" />
      <path d={line} fill="none" stroke="#BE4A26" strokeWidth="2" strokeLinecap="square" />
      <circle cx={lastX} cy={lastY} r="3.5" fill="#BE4A26" />
    </svg>
  );
}
