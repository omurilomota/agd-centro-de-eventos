import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";
import { Container } from "./ui";

export const navItems = [
  { to: "/", label: "Início" },
  { to: "/espaco", label: "O Espaço" },
  { to: "/eventos", label: "Eventos" },
  { to: "/servicos", label: "Serviços" },
  { to: "/contato", label: "Contato" },
];

/** Marca tipográfica proposta para o site. Não é o logotipo oficial do AGD. */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-none">
      <span
        className={`font-display text-[1.75rem] font-semibold tracking-[0.01em] ${
          light ? "text-gold" : "text-espresso"
        }`}
      >
        AGD
      </span>
      <span
        className={`mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.22em] ${
          light ? "text-cream/75" : "text-muted"
        }`}
      >
        Centro de Eventos
      </span>
    </span>
  );
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return `py-1 text-[0.9375rem] font-medium transition-colors ${
    isActive
      ? "text-espresso underline decoration-bronze decoration-2 underline-offset-8"
      : "text-cocoa hover:text-espresso"
  }`;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link to="/" aria-label="AGD Centro de Eventos — página inicial">
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contato" className="btn btn-primary !min-h-11 !px-5">
            Solicitar orçamento
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] text-espresso hover:bg-sand lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </Container>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu principal"
          className="border-t border-line bg-cream lg:hidden"
        >
          <Container className="py-5">
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `block py-3.5 text-lg font-medium ${isActive ? "text-bronze" : "text-espresso"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <Link to="/contato" className="btn btn-primary w-full">
                Solicitar orçamento
              </Link>
              <a
                href={whatsappUrl(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Falar pelo WhatsApp
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
