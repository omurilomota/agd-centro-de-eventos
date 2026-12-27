import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Gallery } from "../components/Gallery";
import { PageHeader, Section, SectionHeader } from "../components/ui";
import { eventTypes } from "../data/content";
import { photos } from "../data/photos";

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Eventos"
        title="Eventos que recebemos"
        lead="Do casamento à confraternização, o espaço se adapta ao formato da celebração. Veja os tipos de evento e peça um orçamento para o seu."
      />

      <Section>
        <div className="space-y-16 sm:space-y-20">
          {eventTypes.map((event, index) => (
            <article
              key={event.slug}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <figure className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={photos[event.photo]}
                  alt={event.photoAlt}
                  className="aspect-[3/2] w-full rounded-[3px] object-cover"
                />
                <figcaption className="mt-2 text-xs text-muted">Imagem ilustrativa.</figcaption>
              </figure>

              <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <h2 className="display-lg">{event.label}</h2>
                <p className="mt-4 text-muted">{event.description}</p>
                <h3 className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                  O que ajuda a definir
                </h3>
                <ul className="mt-3 space-y-2 text-cocoa">
                  {event.planning.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to={`/contato?tipo=${event.slug}`} className="btn btn-primary mt-7">
                  {event.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader
          eyebrow="Galeria"
          title="Referências de eventos"
          lead="Todas as fotografias abaixo são ilustrativas, de banco de imagens, e não retratam eventos realizados no AGD. A galeria será substituída por registros reais do espaço."
        />
        <div className="mt-10">
          <Gallery />
        </div>
      </Section>
    </>
  );
}
