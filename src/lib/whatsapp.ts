import { company } from "../data/company";

/** Gera o link de conversa no WhatsApp com a mensagem já preenchida. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${company.whatsapp.digits}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage =
  "Olá, equipe AGD! Vim pelo site e gostaria de informações sobre eventos.";
