import type { Metadata } from "next";

import { CTABanner } from "@/components/cta-banner";
import { ContactForm } from "@/components/contact-form";
import { FeatureIcon } from "@/components/icons";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { MapEmbed } from "@/components/map-embed";
import { SectionHeading } from "@/components/section-heading";
import { SiteHero } from "@/components/site-hero";
import { business, contactGallery, heroImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, WhatsApp, visit, or send a quick enquiry to ADELOT Laundry in Agege, Lagos.",
};

export default function ContactPage() {
  const contactCards = [
    {
      title: "Visit the shop",
      body: business.address,
      actionLabel: "Open Map",
      actionLink: business.mapLink,
      icon: "map" as const,
    },
    {
      title: "Call directly",
      body: business.phoneDisplay,
      actionLabel: "Call Now",
      actionLink: business.callLink,
      icon: "phone" as const,
    },
    {
      title: "Chat on WhatsApp",
      body: "Quick questions, pickup timing, and service enquiries.",
      actionLabel: "WhatsApp Us",
      actionLink: business.whatsappLink,
      icon: "message" as const,
    },
  ];

  return (
    <>
      <SiteHero
        eyebrow="Contact ADELOT"
        title="Reach out, drop off, and let us keep your clothes fresh and polished."
        description="Call, send a WhatsApp message, or visit the shop at 23 Ijaiye Road, Agege. The page below combines map, contact form, and a lightbox gallery so customers can act quickly from their phones."
        image={heroImages.contact}
        compact
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {contactCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <FeatureIcon name={card.icon} className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
              <a
                href={card.actionLink}
                target={card.actionLink.startsWith("http") ? "_blank" : undefined}
                rel={card.actionLink.startsWith("http") ? "noreferrer" : undefined}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                {card.actionLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/80 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Send A Quick Enquiry"
              title="Tell us what you need and how to reach you."
              description="The form is intentionally simple for mobile users: name, phone number, service needed, and a short note."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="space-y-6">
            <MapEmbed />
            <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">
                Hours & Address
              </p>
              <p className="mt-4 text-lg font-semibold text-slate-950">
                {business.address}
              </p>
              <div className="mt-5 space-y-3">
                {business.hours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="font-medium text-slate-700">{entry.day}</span>
                    <span className="text-slate-500">{entry.time}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Contact page gallery with a lightbox feel."
          description="These visuals help the site feel warm and community-rooted while staying true to the brief for Black African representation."
        />
        <div className="mt-10">
          <GalleryLightbox images={contactGallery} />
        </div>
      </section>

      <CTABanner
        title="Call/WhatsApp Now 0802 959 3270"
        description="For directions, service questions, pricing confirmation, or same-day pressing availability, reach out and we will guide you quickly."
      />
    </>
  );
}
