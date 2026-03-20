import { CTABanner } from "@/components/cta-banner";
import { FeatureIcon } from "@/components/icons";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { SectionHeading } from "@/components/section-heading";
import { SiteHero } from "@/components/site-hero";
import {
  business,
  heroImages,
  homeGallery,
  reasons,
  services,
  testimonials,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <SiteHero
        eyebrow="Agege Laundry Experts"
        title="Fresh, crisp laundry care for busy Agege homes and professionals."
        description={`${business.tagline}. Visit us at ${business.address} for dependable dry cleaning, careful fabric handling, and polished pressing that helps you look ready every day.`}
        image={heroImages.home}
        showStatus
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Services"
          title="Everyday laundry help with professional finishing."
          description="From weekday shirts to bedding and occasion wear, ADELOT keeps garment care simple, affordable, and reliable for Agege households."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <article
              key={service.name}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <FeatureIcon name={service.icon} className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-slate-950">
                {service.name}
              </h2>
              <p className="mt-2 text-sm font-semibold text-emerald-600">
                {service.price}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {service.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/80 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Families Choose Us"
            title="Clean results, calm communication, and careful handling."
            description="We stay focused on what local customers care about most: neat finishing, dependable turnaround, and respectful treatment of every garment."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Gallery"
          title="Authentic Black African visual direction for a proud Agege laundry brand."
          description="These image slots are already wired for responsive next/image use and carry clear placeholder direction for Black African Nigerian people, fabrics, and household moments."
        />
        <div className="mt-10">
          <GalleryLightbox images={homeGallery} />
        </div>
      </section>

      <section className="bg-slate-50/80 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Notes"
            title="Friendly service that keeps people coming back."
            description="Sample testimonial copy is already in place to help the site feel lived-in, trustworthy, and locally relevant from day one."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-base leading-8 text-slate-700">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-6">
                  <p className="font-semibold text-slate-950">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.area}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Call/WhatsApp Now 0802 959 3270"
        description="Need sharp work shirts, fresh household laundry, or neat pressing for a special outfit? Drop off today and let ADELOT handle the finishing."
      />
    </>
  );
}
