import { ExternalLink } from "lucide-react";
import { company } from "../data/company";

export function MapEmbed() {
  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden rounded-[3px] border border-line bg-sand sm:h-96">
        <p
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-sm text-muted"
        >
          Carregando mapa…
        </p>
        <iframe
          title={`Mapa de localização do ${company.name}`}
          src={company.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="relative h-full w-full"
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        Mapa do Google Maps.{" "}
        <a
          href={company.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-espresso"
        >
          Abrir em uma nova aba
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
