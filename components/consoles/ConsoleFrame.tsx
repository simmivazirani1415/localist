import type { ReactNode } from "react";

/**
 * The shared shell every product console sits in: same border weight, same
 * radius, same mono header. One design vocabulary across all six.
 */
export function ConsoleFrame({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="console-surface overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-rule-dark px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-good" aria-hidden />
          <span className="mono-label text-white/55">{title}</span>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
