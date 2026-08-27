import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { Wordmark } from "./ui/Mark";

/** Section 9 — minimal. Kratya plus the Sanskrit line. */
export function Footer() {
  return (
    <footer className="hairline mt-section bg-paper">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm italic text-ink-50">{site.tagline}</p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="mono-label text-ink-50">{column.title}</p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-ink-70 transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="hairline">
        <div className="shell flex flex-col gap-2 py-6 font-mono text-[11px] text-ink-50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <a href={`mailto:${site.email}`} className="hover:text-ink">
              {site.email}
            </a>
            <span className="px-2">·</span>
            {site.city}
            <span className="px-2">·</span>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </p>
          <p>© {new Date().getFullYear()} {site.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
