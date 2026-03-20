import type { Metadata } from "next";

import { CTABanner } from "@/components/cta-banner";
import { FeatureIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { SiteHero } from "@/components/site-hero";
import { business, heroImages, processSteps, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Dry cleaning, laundry, pressing, shirt specials, fabric care, and bedding service for Agege, Lagos.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHero
        eyebrow="Laundry Services"
        title="Affordable garment care for daily wear, occasion wear, and home essentials."
        description="ADELOT Laundry helps Agege residents keep workwear, family laundry, native outfits, and bedding fresh, neat, and ready to use."
        image={heroImages.services}
        compact
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Handle"
          title="Six dependable service lines for homes and professionals."
          description="Prices below are flexible placeholders you can update easily, while the layout is ready for live service lists and promotion blocks."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                  <FeatureIcon name={service.icon} className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {service.price}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">
                {service.name}
              </h2>
              <p className="mt-3 text-sm font-medium text-slate-700">
                {service.summary}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/80 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="A simple four-step process built for busy Lagos schedules."
            description="Customers should know exactly what happens after drop-off. This section keeps the process easy to scan on phones and clear enough for first-time visitors."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                  0{index + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Drop Off Today – Get Fresh Tomorrow"
        description={`Need a quick quote or want to confirm garment type before coming in? Call or WhatsApp ${business.phoneDisplay} and we’ll guide you.`}
      />
    </>
  );
}
