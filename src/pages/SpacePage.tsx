import { Link } from "react-router-dom";
import { ExternalLink, MapPin } from "lucide-react";
import { MapEmbed } from "../components/MapEmbed";
import { ServiceIcon } from "../components/ServiceIcon";
import { Container, PageHeader, PendingTag, Photo, Section, SectionHeader } from "../components/ui";
import { company, fullAddress } from "../data/company";
import { services, spaceFacts } from "../data/content";
import { photos } from "../data/photos";

export default function SpacePage() {
  return (
    <>
      <PageHeader
        eyebrow="O espaço"
        title="AGD Centro de Eventos"
        lead="Um salão de festas no bairro Metrópole, em Dracena, com buffet, decoração e infraestrutura para eventos sociais."
        meta={
          <p className="mt-6 inline-flex items-center gap-2 text-cocoa">
            <MapPin className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
            {fullAddress}
          </p>
        }
      />

      <section className="py-10 sm:py-14">
        <Container>
          <Photo
            src={photos.salaoMesas}
            alt="Imagem ilustrativa: salão de eventos com mesas postas e paredes de tijolo"
            imgClassName="aspect-[16/9] sm:aspect-[21/9]"
            priority
          />
        </Container>
      </section>

      <Section tone="paper">
        <SectionHeader
          eyebrow="Estrutura"
          title="O que você encontra aqui"
          lead="Os serviços abaixo são os informados pela própria empresa em seus canais oficiais."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug} className="rounded-[3px] border border-line bg-cream p-6">
              <ServiceIcon name={service.icon} className="block h-6 w-6 text-bronze" />
              <h3 className="display-md mt-4">{service.title}</h3>
              <p className="mt-2 text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Referências"
          title="Formas de montar o salão"
          lead="Imagens ilustrativas, usadas apenas como referência de formato. Serão substituídas por fotografias reais do espaço."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <Photo
            src={photos.salaoCerimonia}
            alt="Imagem ilustrativa: salão com cadeiras brancas alinhadas para cerimônia"
            caption="Referência: montagem para cerimônia."
            imgClassName="aspect-[3/2]"
          />
          <Photo
            src={photos.mesaPosta}
            alt="Imagem ilustrativa: mesa posta com flores e velas"
            caption="Referência: mesa posta para recepção."
            imgClassName="aspect-[3/2]"
          />
          <Photo
            src={photos.mesaFlores}
            alt="Imagem ilustrativa: mesa longa de madeira decorada com flores"
            caption="Referência: mesa decorada com flores."
            imgClassName="aspect-[3/2]"
          />
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Ficha técnica"
              title="O que ainda falta informar"
              lead="Estes itens serão preenchidos com os dados oficiais da empresa. Enquanto isso, a equipe esclarece cada um deles no atendimento."
            />
            <Link to="/contato?visita=1" className="btn btn-primary mt-8">
              Solicitar visita ao espaço
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {spaceFacts.map((fact) => (
                <li key={fact} className="flex items-center justify-between gap-4 py-4">
                  <span className="font-medium">{fact}</span>
                  <PendingTag />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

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
