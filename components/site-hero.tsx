import Image from "next/image";

import { CTAButtons } from "@/components/cta-buttons";
import { MapPinIcon } from "@/components/icons";
import { OpenStatusBadge } from "@/components/open-status-badge";
import type { GalleryImage } from "@/lib/site-data";
import { business, stats } from "@/lib/site-data";

type SiteHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: GalleryImage;
  showStatus?: boolean;
  compact?: boolean;
};

export function SiteHero({
  eyebrow,
  title,
  description,
  image,
  showStatus = false,
  compact = false,
}: SiteHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_48%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_42%)]" />
      <div
        className={`mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:px-8 ${
          compact ? "lg:py-14" : "lg:min-h-[calc(100vh-5.5rem)] lg:py-16"
        }`}
      >
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-600">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {showStatus ? <OpenStatusBadge /> : null}
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
              <MapPinIcon className="h-4 w-4 text-emerald-500" />
              {business.locationNote}
            </span>
          </div>

          <CTAButtons className="mt-8" large />

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-5 top-12 h-24 w-24 rounded-full bg-cyan-200/60 blur-3xl" />
          <div className="absolute -right-8 bottom-10 h-32 w-32 rounded-full bg-emerald-200/60 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.28)]">
            <div className="relative aspect-[4/5] sm:aspect-[5/6]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05),rgba(15,23,42,0.48))]" />
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/50 bg-white/88 p-4 shadow-lg backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-600">
                Visual Direction
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {image.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
