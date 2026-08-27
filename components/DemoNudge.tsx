"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useDemoModal } from "./DemoModal";

const STORAGE_KEY = "kratya:demo-nudge-shown";

/**
 * Section 6.4 — after a visitor finishes a product interaction, offer to point
 * it at their CX. Non-blocking, dismissible, once per session.
 */
export function DemoNudge({ armed, message, source }: { armed: boolean; message: string; source: string }) {
  const [visible, setVisible] = useState(false);
  const { open } = useDemoModal();

  useEffect(() => {
    if (!armed) return;
    if (typeof window !== "undefined" && window.sessionStorage.getItem(STORAGE_KEY)) return;

    const id = setTimeout(() => {
      setVisible(true);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Private mode — showing it once per page load is fine.
      }
    }, 2600);

    return () => clearTimeout(id);
  }, [armed]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 z-40 rounded-md border border-rule bg-paper-raised p-4 shadow-lg sm:left-auto sm:right-6 sm:w-[360px]"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-[14px] leading-snug text-ink-70">{message}</p>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="-mr-1 -mt-1 rounded-sm p-1 text-ink-50 hover:text-ink"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              open(source);
            }}
            className="btn-primary mt-4 w-full py-2.5 text-[13px]"
          >
            Book a conversation
          </button>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
