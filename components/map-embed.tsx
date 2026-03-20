import { business } from "@/lib/site-data";

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
      <iframe
        title="Map showing ADELOT Laundry at 23 Ijaiye Road, Agege, Lagos"
        src={business.mapEmbed}
        className="h-[320px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
