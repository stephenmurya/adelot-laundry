import { ArrowRightIcon, MessageIcon, PhoneIcon } from "@/components/icons";
import { business } from "@/lib/site-data";

type CTAButtonsProps = {
  className?: string;
  large?: boolean;
};

export function CTAButtons({
  className = "",
  large = false,
}: CTAButtonsProps) {
  const baseClasses = large
    ? "min-h-14 px-5 py-3 text-base"
    : "min-h-12 px-4 py-3 text-sm";

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={business.callLink}
        className={`inline-flex items-center justify-center gap-3 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${baseClasses}`}
      >
        <PhoneIcon className="h-5 w-5" />
        <span className="text-left">
          <span className="block font-semibold">Call Now</span>
          <span className="block text-xs/5 text-emerald-50">
            {business.phoneDisplay}
          </span>
        </span>
      </a>
      <a
        href={business.whatsappLink}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center justify-center gap-3 rounded-full border border-cyan-200 bg-white text-slate-900 shadow-sm transition hover:border-cyan-300 hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${baseClasses}`}
      >
        <MessageIcon className="h-5 w-5 text-cyan-600" />
        <span className="text-left">
          <span className="block font-semibold">WhatsApp Now</span>
          <span className="block text-xs/5 text-slate-500">
            {business.phoneDisplay}
          </span>
        </span>
        <ArrowRightIcon className="hidden h-4 w-4 text-cyan-600 sm:block" />
      </a>
    </div>
  );
}
