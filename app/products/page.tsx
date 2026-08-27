import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { loopNodes } from "@/lib/loop";
import { DemoButton } from "@/components/ui/DemoButton";
import { Reveal } from "@/components/ui/Reveal";
import { primaryCta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description: "Six products. One operating system. Each one does a job — together, they close the loop.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="shell py-14 lg:py-20">
        <Reveal>
          <p className="eyebrow">Products</p>
          <h1 className="mt-6 max-w-4xl text-display-xl">Six products. One operating system.</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-70">
            Each one does a job. Together, they close the loop — handle the conversation, know when to stop, score
            what happened, and turn it into the next improvement.
          </p>
        </Reveal>
      </section>

      <section className="shell">
        <ul className="grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={(i % 3) * 0.06} className="bg-paper-raised">
              <Link href={`/products/${product.slug}`} className="flex h-full flex-col p-7 transition-colors hover:bg-paper-sunk">
                <span className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-rule-strong font-mono text-[11px] text-ink-70">
                    {product.mark}
                  </span>
                  <span className="mono-label text-ink-50">{product.category}</span>
                </span>

                <span className="mt-7 flex items-center gap-1.5 font-display text-2xl tracking-[-0.03em]">
                  {product.name}
                  <ArrowUpRight className="h-4 w-4 text-ink-30" aria-hidden />
                </span>
                <span className="mt-3 text-[15px] leading-snug text-ink-70">{product.oneLiner}</span>
                <span className="mt-auto pt-7 text-[13px] leading-snug text-ink-50">{product.outcome}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="shell py-section">
        <Reveal>
          <p className="eyebrow">How they fit together</p>
          <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            {loopNodes.map((node, i) => (
              <li key={node.key} className="flex items-center gap-3">
                <span className="rounded-sm border border-rule px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                  {node.label}
                </span>
                {i < loopNodes.length - 1 ? <span className="text-ink-30">→</span> : null}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-ink-70">
            Compass says what to automate. Flute and the chat agents handle it. Granth answers. Lens scores. Sutra
            writes down what worked. Pulse proves it moved the number — and the loop starts again.
          </p>
          <div className="mt-9">
            <DemoButton label={primaryCta} source="products-index" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
