"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import {
  demoChannels,
  demoGoals,
  matchVisual,
  reflectBack,
  submitDemoRequest,
  type DemoChannel,
  type DemoGoal,
} from "@/lib/demo";
import { MiniVisual } from "./ui/MiniVisual";

type DemoContextValue = { open: (source?: string) => void };

const DemoContext = createContext<DemoContextValue>({ open: () => {} });

export function useDemoModal() {
  return useContext(DemoContext);
}

/** Section 5 — one modal, opened by every primary CTA on the site. */
export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("unknown");

  const open = useCallback((from = "unknown") => {
    setSource(from);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <DemoContext.Provider value={value}>
      {children}
      <DemoModal isOpen={isOpen} source={source} onClose={() => setIsOpen(false)} />
    </DemoContext.Provider>
  );
}

const STEPS = [
  "What would you like to improve?",
  "Where do most of your conversations happen?",
  "Let's show you what that could look like.",
];

function DemoModal({ isOpen, source, onClose }: { isOpen: boolean; source: string; onClose: () => void }) {
  const reduced = useReducedMotion();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<DemoGoal | null>(null);
  const [channel, setChannel] = useState<DemoChannel | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Reset the flow whenever the modal is reopened.
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setStatus("idle");
      restoreFocusRef.current = document.activeElement as HTMLElement;
    } else {
      restoreFocusRef.current?.focus?.();
    }
  }, [isOpen]);

  // Lock the page behind the modal.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  // Escape to close + focus trap.
  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, step]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    await submitDemoRequest({ goal, channel, name, email, company, source });
    setStatus("sent");
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative w-full max-w-2xl overflow-hidden rounded-t-lg border border-rule bg-paper-raised shadow-2xl sm:rounded-lg"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-rule px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2" aria-hidden>
                {STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === step ? "w-6 bg-clay" : i < step ? "w-1.5 bg-ink-30" : "w-1.5 bg-rule"
                    }`}
                  />
                ))}
                <span className="ml-2 font-mono text-[11px] text-ink-50">
                  {String(step + 1).padStart(2, "0")} / 03
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 rounded-sm p-2 text-ink-50 transition-colors hover:text-ink"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-5 py-7 sm:px-7">
              <h2 id={titleId} className="text-display-sm">
                {status === "sent" ? "That's booked with us." : STEPS[step]}
              </h2>

              {status === "sent" ? (
                <SentState onClose={onClose} />
              ) : (
                <>
                  {step === 0 ? (
                    <OptionGrid
                      options={demoGoals}
                      selected={goal}
                      onSelect={(v) => {
                        setGoal(v);
                        setStep(1);
                      }}
                    />
                  ) : null}

                  {step === 1 ? (
                    <OptionGrid
                      options={demoChannels}
                      selected={channel}
                      onSelect={(v) => {
                        setChannel(v);
                        setStep(2);
                      }}
                    />
                  ) : null}

                  {step === 2 ? (
                    <form onSubmit={onSubmit} className="mt-6">
                      <p className="max-w-prose text-[15px] leading-relaxed text-ink-70">
                        {reflectBack(goal, channel)}
                      </p>

                      <div className="mt-5 rounded-md border border-rule bg-paper-sunk p-4">
                        <MiniVisual kind={matchVisual(goal)} />
                      </div>

                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        <Field label="Name" value={name} onChange={setName} autoFocus />
                        <Field label="Work email" value={email} onChange={setEmail} type="email" />
                        <Field label="Company" value={company} onChange={setCompany} />
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="btn-primary"
                          disabled={status === "sending" || !name || !email || !company}
                        >
                          {status === "sending" ? "Sending…" : "Book a conversation"}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </button>
                        <button type="button" className="btn text-sm text-ink-50 hover:text-ink" onClick={() => setStep(1)}>
                          <ArrowLeft className="h-4 w-4" aria-hidden />
                          Back
                        </button>
                      </div>
                    </form>
                  ) : null}

                  {step > 0 && step < 2 ? (
                    <button
                      type="button"
                      className="btn mt-6 -ml-2 text-sm text-ink-50 hover:text-ink"
                      onClick={() => setStep((s) => s - 1)}
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                      Back
                    </button>
                  ) : null}
                </>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function OptionGrid<T extends string>({
  options,
  selected,
  onSelect,
}: {
  options: readonly T[];
  selected: T | null;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="mt-6 grid gap-2 sm:grid-cols-2">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          data-autofocus={i === 0 ? "" : undefined}
          onClick={() => onSelect(option)}
          className={`group flex items-center justify-between rounded-md border px-4 py-3.5 text-left text-[15px] transition-colors ${
            selected === option
              ? "border-ink bg-ink text-paper"
              : "border-rule hover:border-ink-30 hover:bg-paper-sunk"
          }`}
        >
          {option}
          <ArrowRight
            aria-hidden
            className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-60"
          />
        </button>
      ))}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoFocus?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mono-label text-ink-50">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        autoFocus={autoFocus}
        data-autofocus={autoFocus ? "" : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-sm border border-rule bg-paper px-3 py-2.5 text-[15px] outline-none transition-colors focus:border-ink"
      />
    </div>
  );
}

function SentState({ onClose }: { onClose: () => void }) {
  return (
    <div className="mt-5">
      <p className="flex items-center gap-2 text-[15px] text-ink-70">
        <Check className="h-4 w-4 text-signal-good" aria-hidden />
        A founder picks this up — usually within a day. No SDR queue.
      </p>
      <button type="button" className="btn-primary mt-6" onClick={onClose}>
        Back to the site
      </button>
    </div>
  );
}
