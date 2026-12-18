import { MapPin, Navigation } from "lucide-react";
import { mapEmbed, mapLink } from "@/lib/utils";

export default function MapEmbed({ query, title, address, className = "h-[380px]" }: { query: string; title: string; address?: string; className?: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
      <iframe
        title={`Map – ${title}`}
        src={mapEmbed(query)}
        className={`w-full grayscale-[30%] ${className}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
          <div>
            <p className="font-display text-lg font-bold uppercase">{title}</p>
            {address && <p className="text-sm text-ink/60">{address}</p>}
          </div>
        </div>
        <a href={mapLink(query)} target="_blank" rel="noopener noreferrer" className="btn-dark shrink-0 py-2.5"><Navigation className="size-4" />Directions</a>
      </div>
    </div>
  );
}
