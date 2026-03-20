import type { Metadata } from "next";
import Image from "next/image";

import { CTAButtons } from "@/components/cta-buttons";
import { FeatureIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { SiteHero } from "@/components/site-hero";
import { business, heroImages, reasons, teamMembers } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about ADELOT Laundry and Dry Cleaning Services in Agege, Lagos.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHero
        eyebrow="About ADELOT"
        title="A friendly local laundry team that understands how important neat clothes feel."
        description="ADELOT Laundry is built around reliable care, respectful service, and polished finishing that helps Agege residents feel ready for work, church, school, and special occasions."
        image={heroImages.about}
        compact
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Local, warm, and serious about garment care."
              description="Your friendly local laundry experts at 23 Ijaiye Road, Agege, delivering professional dry cleaning and perfect pressing since 2021. We treat every garment like our own."
            />
            <p className="mt-6 text-base leading-8 text-slate-600">
              From weekday shirts and school uniforms to aso-ebi, bedding, and
              native wear, our goal is simple: make clothing care easier for
              neighbors who want freshness without stress. We keep service
              personal, communication direct, and finishing clean enough to earn
              repeat trust.
            </p>
            <div className="mt-8">
              <CTAButtons />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <FeatureIcon name={reason.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50/80 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Meet The Team"
            title="Professional, approachable people behind the counter and the finishing table."
            description="These staff cards are ready for your real team photos, while the content already reflects the kind of community-centered service local customers expect."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-600">
                    {member.role}
                  </p>
                  <h2 className="text-xl font-semibold text-slate-950">
                    {member.name}
                  </h2>
                  <p className="text-sm leading-7 text-slate-600">{member.bio}</p>
                  <p className="text-sm leading-6 text-slate-500">
                    {member.image.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-600">
              Hours
            </p>
            <div className="mt-6 space-y-4">
              {business.hours.map((entry) => (
                <div
                  key={entry.day}
                  className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 text-sm"
                >
                  <span className="font-semibold text-slate-800">{entry.day}</span>
                  <span className="text-slate-500">{entry.time}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#f8fafc,#ffffff,#ecfeff)] p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-600">
              Location Highlight
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
              Easy to find on Ijaiye Road, right where Agege families already pass.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              We are positioned for convenient drop-off and pickup, especially for
              customers moving between Agege, Ogba, Ifako, Pen Cinema, and nearby
              work routes.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={business.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
              >
                Open Google Maps
              </a>
              <a
                href={business.callLink}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                Call for directions
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
