import { MessageCircle } from "lucide-react";
import { defaultWhatsAppMessage, whatsappUrl } from "../lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a equipe pelo WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-leaf text-white shadow-lg shadow-espresso/25 transition-colors hover:bg-leaf-dark sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
