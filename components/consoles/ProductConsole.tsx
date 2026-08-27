"use client";

import type { ProductSlug } from "@/lib/products";
import { ConversationConsole } from "./ConversationConsole";
import { FluteConsole } from "./FluteConsole";
import { GranthConsole } from "./GranthConsole";
import { SutraConsole } from "./SutraConsole";
import { PulseConsole } from "./PulseConsole";
import { CompassConsole } from "./CompassConsole";

/** Each product gets a distinct console shape, one shared design vocabulary. */
export function ProductConsole({ slug, onEngaged }: { slug: ProductSlug; onEngaged?: () => void }) {
  switch (slug) {
    case "flute":
      return <FluteConsole onEngaged={onEngaged} />;
    case "lens":
      return <ConversationConsole detailed onEngaged={onEngaged} />;
    case "granth":
      return <GranthConsole onEngaged={onEngaged} />;
    case "sutra":
      return <SutraConsole onEngaged={onEngaged} />;
    case "pulse":
      return <PulseConsole onEngaged={onEngaged} />;
    case "compass":
      return <CompassConsole onEngaged={onEngaged} />;
  }
}
