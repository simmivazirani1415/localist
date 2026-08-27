"use client";

import { useState } from "react";
import { ConversationConsole } from "@/components/consoles/ConversationConsole";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoButton } from "@/components/ui/DemoButton";
import { DemoNudge } from "@/components/DemoNudge";

/** Section 4.9 */
export function TryTheLoop() {
  const [engaged, setEngaged] = useState(false);

  return (
    <section className="shell py-section">
      <SectionHeading
        eyebrow="Try it"
        title="Don't take our word for it. Try the loop."
        sub="Pick a conversation. Watch it move from AI to a person to a score — the same path a real one takes."
      />

      <div className="mt-10">
        <ConversationConsole onEngaged={() => setEngaged(true)} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-prose text-[15px] text-ink-70">
          This is what Kratya watches after the conversation ends.
        </p>
        <DemoButton label="Want to see it with your data?" source="try-the-loop" variant="secondary" />
      </div>

      <DemoNudge
        armed={engaged}
        source="demo-nudge-home"
        message="You've just watched Kratya score a conversation. Want it pointed at yours?"
      />
    </section>
  );
}
