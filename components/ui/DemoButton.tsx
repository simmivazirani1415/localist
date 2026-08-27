"use client";

import { ArrowRight } from "lucide-react";
import { useDemoModal } from "@/components/DemoModal";

/** Every primary CTA on the site routes through here into the one modal. */
export function DemoButton({
  label,
  source,
  variant = "primary",
  className = "",
}: {
  label: string;
  source: string;
  variant?: "primary" | "secondary" | "dark" | "ghost-dark";
  className?: string;
}) {
  const { open } = useDemoModal();

  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    dark: "btn-dark",
    "ghost-dark": "btn-ghost-dark",
  } as const;

  return (
    <button type="button" onClick={() => open(source)} className={`${variants[variant]} ${className}`}>
      {label}
      <ArrowRight aria-hidden className="h-4 w-4" />
    </button>
  );
}
