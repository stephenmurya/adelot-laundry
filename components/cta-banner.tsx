import { CTAButtons } from "@/components/cta-buttons";

type CTABannerProps = {
  title: string;
  description: string;
};

export function CTABanner({ title, description }: CTABannerProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-cyan-100 bg-[linear-gradient(135deg,#ecfeff,#ffffff_46%,#ecfdf5)] p-8 shadow-[0_24px_60px_-40px_rgba(14,165,233,0.45)] sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-600">
              Fresh Clothes, Easy Pickup
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {description}
            </p>
          </div>
          <div className="lg:justify-self-end">
            <CTAButtons large />
          </div>
        </div>
      </div>
    </section>
  );
}
