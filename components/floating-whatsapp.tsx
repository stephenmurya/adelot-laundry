import { MessageIcon } from "@/components/icons";
import { business } from "@/lib/site-data";

export function FloatingWhatsApp() {
  return (
    <a
      href={business.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(16,185,129,0.85)] transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
      aria-label={`WhatsApp ${business.shortName}`}
    >
      <MessageIcon className="h-5 w-5" />
      <span>WhatsApp</span>
    </a>
  );
}
