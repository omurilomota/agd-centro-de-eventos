import { formatDateBR, phoneDigits, todayISO } from "./format";

export type QuoteValues = {
  eventType: string;
  date: string;
  flexibleDate: boolean;
  guests: string;
  period: string;
  services: string[];
  visit: boolean;
  name: string;
  phone: string;
  email: string;
  city: string;
  notes: string;
};

export const emptyQuote: QuoteValues = {
  eventType: "",
  date: "",
  flexibleDate: false,
  guests: "",
  period: "",
  services: [],
  visit: false,
  name: "",
  phone: "",
  email: "",
  city: "",
  notes: "",
};

export const periodOptions = ["Almoço", "Jantar", "Dia todo", "A definir"];

export const serviceOptions = [
  "Salão",
  "Buffet",
  "Decoração",
  "Infraestrutura",
  "Ainda não sei",
];

export type QuoteErrors = Partial<Record<keyof QuoteValues, string>>;

export function validateQuote(values: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};

  if (!values.eventType) {
    errors.eventType = "Selecione o tipo de evento.";
  }

  if (values.date && values.date < todayISO()) {
    errors.date = "Informe uma data a partir de hoje.";
  }

  const guests = Number(values.guests);
  if (!values.guests.trim()) {
    errors.guests = "Informe o número estimado de convidados.";
  } else if (!Number.isInteger(guests) || guests < 1) {
    errors.guests = "Informe um número válido de convidados.";
  }

  if (values.services.length === 0) {
    errors.services = "Selecione ao menos uma opção.";
  }

  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome.";
  }

  const digits = phoneDigits(values.phone);
  if (digits.length < 10 || digits.length > 11) {
    errors.phone = "Informe um telefone com DDD.";
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }

  return errors;
}

/** Monta a mensagem de orçamento, organizada por assunto, para envio pelo WhatsApp. */
export function buildQuoteMessage(values: QuoteValues): string {
  const lines: string[] = [
    "Olá, equipe AGD! Gostaria de solicitar um orçamento.",
    "",
    "Sobre o evento",
    `• Tipo: ${values.eventType}`,
  ];

  if (values.date) {
    lines.push(
      `• Data: ${formatDateBR(values.date)}${values.flexibleDate ? " (flexível)" : ""}`,
    );
  } else {
    lines.push("• Data: a definir");
  }

  lines.push(`• Convidados: cerca de ${values.guests.trim()}`);
  lines.push(`• Período: ${values.period || "a definir"}`);
  lines.push(`• Serviços: ${values.services.join(", ")}`);
  lines.push(`• Visita ao espaço: ${values.visit ? "sim, gostaria de conhecer" : "não"}`);
  lines.push("", "Meus dados", `• Nome: ${values.name.trim()}`);
  lines.push(`• WhatsApp: ${values.phone.trim()}`);

  if (values.email.trim()) lines.push(`• E-mail: ${values.email.trim()}`);
  if (values.city.trim()) lines.push(`• Cidade: ${values.city.trim()}`);

  if (values.notes.trim()) {
    lines.push("", "Observações", values.notes.trim());
  }

  return lines.join("\n");
}
