import { useSearchParams } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { MapEmbed } from "../components/MapEmbed";
import { QuoteForm } from "../components/QuoteForm";
import { Container, PageHeader } from "../components/ui";
import { company, fullAddress } from "../data/company";
import { eventTypes } from "../data/content";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";

const serviceLabels: Record<string, string> = {
  salao: "Salão",
  buffet: "Buffet",
  decoracao: "Decoração",
  infraestrutura: "Infraestrutura",
};

export default function ContactPage() {
  const [searchParams] = useSearchParams();

  const eventSlug = searchParams.get("tipo");
  const serviceSlug = searchParams.get("servico");

  const initialEventType = eventTypes.find((event) => event.slug === eventSlug)?.formLabel ?? "";
  const initialService = serviceSlug ? (serviceLabels[serviceSlug] ?? "") : "";
  const initialVisit = searchParams.get("visita") === "1";

  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Solicite um orçamento"
        lead="Preencha os dados do evento. A mensagem é montada automaticamente e enviada para o WhatsApp da equipe, já com as informações organizadas."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <QuoteForm
                key={searchParams.toString()}
                initialEventType={initialEventType}
                initialService={initialService}
                initialVisit={initialVisit}
              />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[3px] border border-line bg-paper p-6">
                <h2 className="display-md">Canais de atendimento</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">WhatsApp</dt>
                    <dd className="mt-1">
                      <a
                        href={whatsappUrl(defaultWhatsAppMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-base font-semibold hover:text-bronze"
                      >
                        <MessageCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                        {company.whatsapp.display}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Instagram</dt>
                    <dd className="mt-1">
                      <a
                        href={company.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold hover:text-bronze"
                      >
                        {company.instagram.handle}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Facebook</dt>
                    <dd className="mt-1">
                      <a
                        href={company.facebook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold hover:text-bronze"
                      >
                        {company.facebook.handle}
                      </a>
                    </dd>
                  </div>
                </dl>
                <a
                  href={whatsappUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp mt-6 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Falar direto no WhatsApp
                </a>
              </div>

              <div className="rounded-[3px] border border-line bg-paper p-6">
                <h2 className="display-md">Endereço</h2>
                <address className="mt-4 not-italic leading-relaxed text-muted">
                  <p className="font-semibold text-espresso">{company.name}</p>
                  <p>{fullAddress}</p>
                  <p>CEP {company.address.zip}</p>
                </address>
                <div className="mt-5">
                  <MapEmbed />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
