import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "light",
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
      ) : null}
      <h2
        className={`text-display-md ${eyebrow ? "mt-5" : ""} ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {sub ? (
        <p className={`mt-4 max-w-prose text-base leading-relaxed ${dark ? "text-white/65" : "text-ink-70"}`}>
          {sub}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}
