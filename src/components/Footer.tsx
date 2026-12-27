import { Link } from "react-router-dom";
import { MapPin, MessageCircle } from "lucide-react";
import { company, fullAddress } from "../data/company";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";
import { navItems, Wordmark } from "./Header";
import { Container } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      <Container className="pt-14 pb-28 sm:pt-16 sm:pb-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="AGD Centro de Eventos — página inicial" className="inline-block py-1">
              <Wordmark light />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              Salão de festas, buffet, decoração e infraestrutura para eventos em Dracena/SP.
            </p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Navegação
            </h2>
            <ul className="mt-3 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center text-cream/80 hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Contato
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-cream/85">
              <li className="flex gap-2.5 py-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {fullAddress}
                  <br />
                  CEP {company.address.zip}
                </span>
              </li>
              <li>
                <a
                  href={whatsappUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  WhatsApp {company.whatsapp.display}
                </a>
              </li>
              <li className="flex flex-wrap gap-x-5">
                <a
                  href={company.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-gold"
                >
                  Instagram {company.instagram.handle}
                </a>
                <a
                  href={company.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-gold"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {company.name} · CNPJ {company.cnpj}
          </p>
          <p>
            Site demonstrativo, com imagens ilustrativas.{" "}
            <Link
              to="/demonstracao"
              className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-gold"
            >
              Ver pendências
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
