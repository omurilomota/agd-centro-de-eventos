import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { ServiceIcon } from "../components/ServiceIcon";
import { PageHeader, PendingTag, Photo, Section, SectionHeader } from "../components/ui";
import { commercialTerms, quoteChecklist, quoteSteps, services } from "../data/content";
import { photos } from "../data/photos";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title="Serviços e informações comerciais"
        lead="O que o AGD oferece, como pedir um orçamento e quais informações comerciais ainda precisam ser confirmadas."
      />

      <Section>
        <SectionHeader eyebrow="O que oferecemos" title="Quatro serviços, um só endereço" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.slug}
              className="flex flex-col justify-between rounded-[3px] border border-line bg-paper p-6 sm:p-8"
            >
              <div>
                <ServiceIcon name={service.icon} className="block h-6 w-6 text-bronze" />
                <h3 className="display-md mt-4">{service.title}</h3>
                <p className="mt-2 text-muted">{service.description}</p>
              </div>
              <Link to={`/contato?servico=${service.slug}`} className="link-inline mt-4">
                Incluir no orçamento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Photo
            src={photos.buffet}
            alt="Imagem ilustrativa: buffet servido em cubas térmicas"
            caption="Imagem ilustrativa — não retrata o buffet do AGD."
            imgClassName="aspect-[3/2]"
          />
          <Photo
            src={photos.decoracaoVelas}
            alt="Imagem ilustrativa: mesa decorada com velas e flores"
            caption="Imagem ilustrativa — não retrata a decoração do AGD."
            imgClassName="aspect-[3/2]"
          />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeader eyebrow="Orçamento" title="Como pedir um orçamento" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {quoteSteps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-5">
              <span className="font-display text-sm text-bronze">0{index + 1}</span>
              <h3 className="display-md mt-3">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Link to="/contato" className="btn btn-primary">
            Preencher o formulário
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="Preparação" title="O que informar no pedido" />
            <ul className="mt-8 space-y-3 text-cocoa">
              {quoteChecklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Não precisa ter tudo definido. Com as informações principais, a equipe já consegue
              orientar sobre disponibilidade e opções.
            </p>
          </div>

          <div className="lg:col-span-6">
            <SectionHeader eyebrow="Condições" title="O que ainda falta definir" />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {commercialTerms.map((term) => (
                <li key={term} className="flex items-center justify-between gap-4 py-4">
                  <span className="font-medium">{term}</span>
                  <PendingTag />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Estes itens serão preenchidos com as informações oficiais da empresa. Valores e
              condições são informados diretamente no atendimento.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeader
          light
          eyebrow="Atendimento"
          title="Prefere conversar antes de preencher?"
          lead="Fale direto com a equipe pelo WhatsApp e conte o que está planejando."
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar pelo WhatsApp
          </a>
          <Link to="/contato" className="btn btn-ghost-light">
            Solicitar orçamento
          </Link>
        </div>
      </Section>
    </>
  );
}
