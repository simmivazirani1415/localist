"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { products, type Product } from "@/lib/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGlyph } from "./ProductGlyph";

/**
 * Section 4.8 — six products, one operating system.
 * Horizontal drag/scroll on desktop, swipeable snap carousel on mobile.
 */
export function ProductExplorer() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncEdges();
    const el = trackRef.current;
    el?.addEventListener("scroll", syncEdges, { passive: true });
    window.addEventListener("resize", syncEdges);
    return () => {
      el?.removeEventListener("scroll", syncEdges);
      window.removeEventListener("resize", syncEdges);
    };
  }, [syncEdges]);

  const nudge = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  useDragScroll(trackRef);

  return (
    <section id="products" className="scroll-mt-20 bg-console py-section text-white">
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Products"
          title="Six products. One operating system."
          sub="Each one does a job. Together, they close the loop."
          tone="dark"
        />

        <div className="hidden items-center gap-2 md:flex">
          <NudgeButton direction="left" disabled={atStart} onClick={() => nudge(-1)} />
          <NudgeButton direction="right" disabled={atEnd} onClick={() => nudge(1)} />
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        style={{ paddingInline: "max(1.25rem, calc((100vw - 1240px) / 2 + 2.5rem))" }}
      >
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
        <div className="w-1 shrink-0 sm:w-5" aria-hidden />
      </div>

      <p className="shell mt-6 font-mono text-[11px] text-white/50 md:hidden">Swipe to see all six →</p>
    </section>
  );
}

function NudgeButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Previous products" : "Next products"}
      className="rounded-sm border border-rule-dark p-2.5 text-white/70 transition-colors hover:border-white/40 hover:text-white disabled:opacity-25"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);

  // The "Try it" micro-interaction: a 3-second, four-frame in-card demo.
  useEffect(() => {
    if (!running) return;
    if (step >= product.tryIt.length - 1) {
      const done = setTimeout(() => setRunning(false), 900);
      return () => clearTimeout(done);
    }
    const id = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(id);
  }, [running, step, product.tryIt.length]);

  const start = () => {
    setStep(0);
    setRunning(true);
  };

  return (
    <article className="flex w-[300px] shrink-0 snap-start flex-col rounded-md border border-rule-dark bg-console-raised p-5 sm:w-[336px]">
      <div className="flex items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-rule-dark-strong font-mono text-[11px] text-white/70">
          {product.mark}
        </span>
        <span className="mono-label text-white/55">{product.category}</span>
      </div>

      <h3 className="mt-5 font-display text-2xl tracking-[-0.03em]">{product.name}</h3>
      <p className="mt-2 min-h-[48px] text-[14.5px] leading-snug text-white/65">{product.oneLiner}</p>

      <div className="mt-5">
        <ProductGlyph slug={product.slug} step={running ? step : -1} />
        <p className="mt-2 min-h-[16px] font-mono text-[10.5px] text-clay">
          {running && step >= 0 ? product.tryIt[step] : ""}
        </p>
      </div>

      <p className="mt-4 border-t border-rule-dark pt-4 text-[13px] leading-snug text-white/50">
        {product.outcome}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={start}
          disabled={running}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/70 transition-colors hover:text-white disabled:text-white/50"
        >
          <Play className="h-3 w-3" aria-hidden />
          {running ? "Running" : "Try it"}
        </button>

        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1 text-[13px] text-white/70 transition-colors hover:text-white"
        >
          {product.name}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/** Click-and-drag the track on pointer devices; native scroll still works everywhere. */
function useDragScroll(ref: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let down = false;
    let startX = 0;
    let startScroll = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      down = true;
      startX = event.clientX;
      startScroll = el.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!down) return;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 4) el.style.cursor = "grabbing";
      el.scrollLeft = startScroll - delta;
    };

    const onPointerUp = () => {
      down = false;
      el.style.cursor = "";
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [ref]);
}
