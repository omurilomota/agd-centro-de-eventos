import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { DemoNotice } from "./DemoNotice";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { Header } from "./Header";

const pageTitles: Record<string, string> = {
  "/": "AGD Centro de Eventos — Dracena/SP | Demonstração",
  "/espaco": "O Espaço | AGD Centro de Eventos",
  "/eventos": "Eventos | AGD Centro de Eventos",
  "/servicos": "Serviços e informações comerciais | AGD Centro de Eventos",
  "/contato": "Contato e orçamento | AGD Centro de Eventos",
  "/demonstracao": "Sobre esta demonstração | AGD Centro de Eventos",
};

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    document.title = pageTitles[pathname] ?? "Página não encontrada | AGD Centro de Eventos";
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-[3px] focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Pular para o conteúdo
      </a>
      <DemoNotice />
      <Header />
      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {pathname !== "/contato" && <FloatingWhatsApp />}
    </div>
  );
}
