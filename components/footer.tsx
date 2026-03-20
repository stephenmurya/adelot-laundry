import Link from "next/link";

import { CTAButtons } from "@/components/cta-buttons";
import { business, navigationLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.7fr_0.8fr] lg:px-8">
        <div>
          <p className="text-lg font-bold tracking-[0.16em] text-slate-950">
            ADELOT LAUNDRY
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
            {business.description}
          </p>
          <p className="mt-4 text-sm font-medium text-slate-700">
            {business.address}
          </p>
          <div className="mt-6">
            <CTAButtons />
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">
            Explore
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 transition hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">
            Opening Hours
          </h2>
          <div className="mt-4 space-y-3">
            {business.hours.map((entry) => (
              <div
                key={entry.day}
                className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 text-sm"
              >
                <span className="font-medium text-slate-700">{entry.day}</span>
                <span className="text-slate-500">{entry.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {business.name}. Proudly serving Agege,
            Lagos.
          </p>
          <p>Drop Off Today – Get Fresh Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
