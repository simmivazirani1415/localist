"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, type Product } from "@/lib/products";
import { ProductConsole } from "@/components/consoles/ProductConsole";
import { DemoButton } from "@/components/ui/DemoButton";
import { DemoNudge } from "@/components/DemoNudge";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Section 6.1 — the template every product page renders through.
 * Name → positioning → interactive demo → how it works → capabilities →
 * outcome → how it works with humans → CTA.
 */
export function ProductPage({ product }: { product: Product }) {
  const [engaged, setEngaged] = useState(false);
  const others = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <section className="shell pb-10 pt-14 lg:pt-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-rule-strong font-mono text-[11px] text-ink-70">
              {product.mark}
            </span>
            <span className="eyebrow">{product.category}</span>
          </div>

          <h1 className="mt-8 max-w-4xl text-display-xl">{product.positioning}</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">{product.body}</p>

          <div className="mt-9">
            <DemoButton label={product.cta} source={`product-${product.slug}-hero`} />
          </div>
        </Reveal>
      </section>

      <section className="shell pb-section">
        <Reveal>
          <ProductConsole slug={product.slug} onEngaged={() => setEngaged(true)} />
        </Reveal>
        {product.slug === "lens" ? (
          <Reveal delay={0.06}>
            <p className="mt-6 max-w-prose font-display text-xl leading-snug tracking-[-0.02em]">
              This is the loop: score → coach → improve.
            </p>
          </Reveal>
        ) : null}
      </section>

      <section className="hairline bg-paper-sunk py-section">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-6 text-display-sm">Three moves, in order.</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <ol className="divide-y divide-rule border-y border-rule">
              {product.howItWorks.map((step, i) => (
                <li key={step.step} className="flex gap-6 py-6">
                  <span className="font-mono text-[11px] text-clay">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl tracking-[-0.025em]">{step.step}</h3>
                    <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-ink-70">{step.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="shell py-section">
        <Reveal>
          <p className="eyebrow">What it does</p>
          <h2 className="mt-6 max-w-3xl text-display-sm">Three capabilities that carry the weight.</h2>
        </Reveal>

        <ul className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-3">
          {product.capabilities.map((capability, i) => (
            <Reveal as="li" key={capability.title} delay={i * 0.06} className="bg-paper-raised p-7">
              <h3 className="font-display text-xl tracking-[-0.025em]">{capability.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-70">{capability.line}</p>
            </Reveal>
          ))}
        </ul>

        {product.proof.length ? (
          <Reveal delay={0.1}>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-rule pt-8">
              {product.proof.map((point) => (
                <div key={point.label}>
                  <dt className="sr-only">{point.label}</dt>
                  <dd>
                    <p className="font-mono text-2xl leading-none tracking-[-0.03em]">{point.value}</p>
                    <p className="mt-2 text-[13px] text-ink-50">{point.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}
      </section>

      <section className="bg-console py-section text-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow-dark">With humans</p>
            <h2 className="mt-6 text-display-sm text-white">Where the people come in.</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-prose text-lg leading-relaxed text-white/70">{product.humanLoop}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton label={product.cta} source={`product-${product.slug}-cta`} variant="dark" />
              <Link href="/products" className="btn-ghost-dark">
                All six products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell py-section">
        <p className="eyebrow">Rest of the system</p>
        <ul className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
          {others.map((item) => (
            <li key={item.slug} className="bg-paper-raised">
              <Link href={`/products/${item.slug}`} className="flex h-full flex-col p-5 transition-colors hover:bg-paper-sunk">
                <span className="mono-label text-ink-50">{item.category}</span>
                <span className="mt-4 flex items-center gap-1.5 font-display text-xl tracking-[-0.025em]">
                  {item.name}
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-30" aria-hidden />
                </span>
                <span className="mt-2 text-[13px] leading-snug text-ink-70">{item.oneLiner}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <DemoNudge
        armed={engaged}
        source={`demo-nudge-${product.slug}`}
        message={`You've just watched ${product.name} work on a sample conversation. Want it pointed at yours?`}
      />
    </>
  );
}
