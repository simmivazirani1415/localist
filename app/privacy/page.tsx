import type { Metadata } from "next";
import { site, trustPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Kratya handles data, and who to contact about it.",
};

export default function PrivacyPage() {
  return (
    <section className="shell max-w-prose py-14 lg:py-20">
      <p className="eyebrow">Privacy</p>
      <h1 className="mt-6 text-display-md">How we handle data.</h1>

      <p className="mt-8 text-[15px] leading-relaxed text-ink-70">
        This page is a placeholder. The full privacy notice needs legal review before it goes live — it is the one
        page on this site that should not be drafted from a design brief.
      </p>

      <dl className="mt-10 divide-y divide-rule border-y border-rule">
        {trustPoints.map((point) => (
          <div key={point.label} className="py-5">
            <dt className="font-mono text-[13px]">{point.label}</dt>
            <dd className="mt-1.5 text-[14.5px] text-ink-70">{point.note}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-[15px] text-ink-70">
        Questions about data handling go to{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-ink">
          {site.email}
        </a>
        .
      </p>
    </section>
  );
}
