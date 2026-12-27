import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { MapEmbed } from "../components/MapEmbed";
import { ServiceIcon } from "../components/ServiceIcon";
import { Container, Photo, Section, SectionHeader } from "../components/ui";
import { company, fullAddress } from "../data/company";
import { eventTypes, quoteSteps, services } from "../data/content";
import { photos } from "../data/photos";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";

export default function HomePage() {
  return (
    <>
      {/* Apresentação */}
      <section className="pt-10 pb-14 sm:pt-14 sm:pb-20">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow">Dracena · São Paulo</p>
            <h1 className="display-xl mt-4">
              Salão, buffet e decoração para o seu evento em Dracena.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              O AGD Centro de Eventos reúne espaço, alimentação, decoração e infraestrutura em um
              só endereço, na Avenida Washington Luiz. Casamentos, formaturas, aniversários e
              confraternizações.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contato" className="btn btn-primary">
                Solicitar orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/espaco" className="btn btn-outline">
                Conhecer o espaço
              </Link>
            </div>
          </div>

          <Photo
            src={photos.salaoMadeira}
            alt="Imagem ilustrativa: salão de eventos com piso de madeira e mesas redondas postas"
            className="mt-10 sm:mt-14"
            imgClassName="aspect-[16/9] sm:aspect-[21/9]"
            priority
          />

          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted">{company.parentName}</dt>
              <dd className="display-md mt-1">Desde 2006 em Dracena</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{company.name}</dt>
              <dd className="display-md mt-1">{company.address.street}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Serviços</dt>
              <dd className="display-md mt-1">Salão, buffet e decoração</dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* A empresa */}
      <Section tone="paper">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="A empresa" title="Uma casa de eventos com história em Dracena" />
          </div>
          <div className="space-y-4 text-muted lg:col-span-7">
            <p>
              O AGD Centro de Eventos faz parte da AGD Eventos e Formaturas, empresa fundada em
              Dracena em 2006. Em 2021, a empresa abriu o Centro de Eventos da Avenida Washington
              Luiz, no bairro Metrópole.
            </p>
            <p>
              A proposta é reunir em um só endereço o salão, o buffet, a decoração e a
              infraestrutura do evento. Quem está planejando uma festa precisa lidar com menos
              fornecedores e mantém os principais serviços sob uma mesma coordenação.
            </p>
            <p className="pt-2">
              <Link to="/servicos" className="link-inline">
                Ver serviços e informações comerciais
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* O espaço */}
      <Section tone="sand">
        <SectionHeader
          eyebrow="O espaço"
          title="Um salão para receber bem"
          lead="Localizado na Avenida Washington Luiz, 860, no bairro Metrópole, o Centro de Eventos oferece salão de festas, buffet, decoração e infraestrutura para eventos sociais."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Photo
            src={photos.salaoJantar}
            alt="Imagem ilustrativa: salão de eventos com mesas redondas postas para jantar"
            className="lg:col-span-7"
            imgClassName="aspect-[3/2]"
          />
          <div className="flex flex-col justify-between lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {services.map((service) => (
                <li key={service.slug} className="flex gap-4 py-4">
                  <ServiceIcon name={service.icon} className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
                  <div>
                    <h3 className="font-sans text-base font-semibold">{service.title}</h3>
                    <p className="mt-1 text-sm text-muted">{service.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/espaco" className="link-inline mt-6">
              Conhecer o espaço em detalhes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Eventos */}
      <Section>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader eyebrow="Eventos" title="Que evento você está planejando?" />
          <Link to="/eventos" className="link-inline">
            Ver todos os eventos e a galeria
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {eventTypes.map((event) => (
            <li key={event.slug} className="group flex h-full flex-col">
              <Link to={`/contato?tipo=${event.slug}`} className="block">
                <div className="overflow-hidden rounded-[3px] bg-sand">
                  <img
                    src={photos[event.photo]}
                    alt={event.photoAlt}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-3 font-sans text-base font-semibold group-hover:text-bronze">
                  {event.label}
                </h3>
              </Link>
              <Link
                to={`/contato?tipo=${event.slug}`}
                className="mt-1 inline-flex min-h-10 items-center gap-1 self-start text-sm font-medium text-bronze underline decoration-bronze/40 underline-offset-4 hover:decoration-bronze"
              >
                <span className="lg:hidden">Orçar</span>
                <span className="hidden lg:inline">{event.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Como funciona */}
      <Section tone="dark">
        <SectionHeader light eyebrow="Orçamento" title="Três passos para começar" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {quoteSteps.map((step, index) => (
            <li key={step.title} className="border-t border-cream/20 pt-5">
              <span className="font-display text-sm text-gold">0{index + 1}</span>
              <h3 className="display-md mt-3">{step.title}</h3>
              <p className="mt-2 text-cream/75">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/contato" className="btn btn-gold">
            Solicitar orçamento
          </Link>
          <a
            href={whatsappUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar pelo WhatsApp
          </a>
        </div>
      </Section>

      {/* Localização */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Localização" title="Como chegar" />
            <address className="mt-6 not-italic leading-relaxed text-muted">
              <p className="font-semibold text-espresso">{company.name}</p>
              <p>{fullAddress}</p>
              <p>CEP {company.address.zip}</p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={company.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Waze
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </Section>
    </>
  );
}
