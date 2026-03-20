import Link from "next/link";

import { business } from "@/lib/site-data";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      aria-label={`${business.shortName} home`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#10b981,#22d3ee)] text-sm font-bold tracking-[0.25em] text-white shadow-lg shadow-cyan-200/60">
        AL
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold tracking-[0.18em] text-slate-900">
          ADELOT LAUNDRY
        </span>
        <span className="block truncate text-xs text-slate-500">
          Dry Cleaning • Pressing • Agege
        </span>
      </span>
    </Link>
  );
}
