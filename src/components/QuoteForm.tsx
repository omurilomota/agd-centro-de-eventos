import { useMemo, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Copy, MessageCircle } from "lucide-react";
import { eventTypes } from "../data/content";
import { formatPhone, todayISO } from "../lib/format";
import {
  buildQuoteMessage,
  emptyQuote,
  periodOptions,
  serviceOptions,
  validateQuote,
  type QuoteErrors,
  type QuoteValues,
} from "../lib/quote";
import { whatsappUrl } from "../lib/whatsapp";

type QuoteFormProps = {
  initialEventType?: string;
  initialService?: string;
  initialVisit?: boolean;
};

const fieldIds: Record<string, string> = {
  eventType: "campo-tipo",
  date: "campo-data",
  guests: "campo-convidados",
  services: "campo-servico-0",
  name: "campo-nome",
  phone: "campo-whatsapp",
  email: "campo-email",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function QuoteForm({ initialEventType = "", initialService = "", initialVisit = false }: QuoteFormProps) {
  const [values, setValues] = useState<QuoteValues>(() => ({
    ...emptyQuote,
    eventType: initialEventType,
    services: initialService ? [initialService] : [],
    visit: initialVisit,
  }));
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const eventOptions = useMemo(() => [...eventTypes.map((event) => event.formLabel), "Outro"], []);
  const today = useMemo(() => todayISO(), []);

  function update<K extends keyof QuoteValues>(key: K, value: QuoteValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function toggleService(label: string) {
    setValues((previous) => {
      let services: string[];
      if (previous.services.includes(label)) {
        services = previous.services.filter((item) => item !== label);
      } else if (label === "Ainda não sei") {
        services = [label];
      } else {
        services = [...previous.services.filter((item) => item !== "Ainda não sei"), label];
      }
      return { ...previous, services };
    });
    setErrors((previous) => {
      if (!previous.services) return previous;
      const next = { ...previous };
      delete next.services;
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateQuote(values);
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(fieldIds[firstError])?.focus();
      return;
    }

    const message = buildQuoteMessage(values);
    setSubmittedMessage(message);
    setCopied(false);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  async function copyMessage() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = submittedMessage;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  if (submittedMessage) {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="rounded-[3px] border border-line bg-paper p-6 outline-none sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-leaf" aria-hidden="true" />
          <div>
            <h2 className="display-md">Mensagem pronta para envio</h2>
            <p className="mt-2 text-muted">
              Abrimos o WhatsApp em uma nova aba com o seu pedido preenchido. Se a conversa não
              abriu, use o botão abaixo.
            </p>
          </div>
        </div>

        <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-[3px] border border-line bg-cream p-4 font-sans text-sm leading-relaxed text-cocoa">
          {submittedMessage}
        </pre>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(submittedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Abrir o WhatsApp
          </a>
          <button type="button" onClick={copyMessage} className="btn btn-outline">
            <Copy className="h-4 w-4" aria-hidden="true" />
            {copied ? "Mensagem copiada" : "Copiar mensagem"}
          </button>
          <button type="button" onClick={() => setSubmittedMessage(null)} className="btn btn-outline">
            Alterar informações
          </button>
        </div>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-[3px] border border-line bg-paper p-6 sm:p-8">
      <p className="text-sm text-muted">Os campos marcados com * são obrigatórios.</p>

      {hasErrors && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-[3px] border border-danger/40 bg-danger/5 px-4 py-3 text-sm text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Verifique os campos destacados antes de enviar.
        </p>
      )}

      <fieldset className="mt-8">
        <legend className="display-md">Sobre o evento</legend>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <label htmlFor="campo-tipo" className="block text-sm font-semibold">
              Tipo de evento <span className="text-bronze">*</span>
            </label>
            <select
              id="campo-tipo"
              className="field mt-1.5"
              value={values.eventType}
              onChange={(event) => update("eventType", event.target.value)}
              aria-invalid={Boolean(errors.eventType)}
              aria-describedby={errors.eventType ? "erro-tipo" : undefined}
            >
              <option value="" disabled>
                Selecione
              </option>
              {eventOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FieldError id="erro-tipo" message={errors.eventType} />
          </div>

          <div>
            <label htmlFor="campo-data" className="block text-sm font-semibold">
              Data pretendida
            </label>
            <input
              id="campo-data"
              type="date"
              min={today}
              className="field mt-1.5"
              value={values.date}
              onChange={(event) => update("date", event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "erro-data" : undefined}
            />
            <label className="mt-2 inline-flex items-center gap-2 text-sm text-cocoa">
              <input
                type="checkbox"
                className="h-4 w-4 accent-espresso"
                checked={values.flexibleDate}
                onChange={(event) => update("flexibleDate", event.target.checked)}
              />
              Data flexível
            </label>
            <FieldError id="erro-data" message={errors.date} />
          </div>

          <div>
            <label htmlFor="campo-convidados" className="block text-sm font-semibold">
              Convidados estimados <span className="text-bronze">*</span>
            </label>
            <input
              id="campo-convidados"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="Ex.: 120"
              className="field mt-1.5"
              value={values.guests}
              onChange={(event) => update("guests", event.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? "erro-convidados" : undefined}
            />
            <FieldError id="erro-convidados" message={errors.guests} />
          </div>

          <div>
            <label htmlFor="campo-periodo" className="block text-sm font-semibold">
              Período
            </label>
            <select
              id="campo-periodo"
              className="field mt-1.5"
              value={values.period}
              onChange={(event) => update("period", event.target.value)}
            >
              <option value="">Selecione</option>
              {periodOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset
        className="mt-10"
        aria-invalid={Boolean(errors.services)}
        aria-describedby={errors.services ? "erro-servicos" : undefined}
      >
        <legend className="display-md">
          Serviços de interesse <span className="text-bronze">*</span>
        </legend>
        <p className="mt-1 text-sm text-muted">Selecione o que você já sabe que deseja.</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {serviceOptions.map((option, index) => {
            const checked = values.services.includes(option);
            return (
              <label key={option} className="cursor-pointer">
                <input
                  id={`campo-servico-${index}`}
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => toggleService(option)}
                />
                <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-cocoa transition-colors hover:border-espresso peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-bronze peer-focus-visible:ring-offset-2">
                  {option}
                </span>
              </label>
            );
          })}
        </div>
        <FieldError id="erro-servicos" message={errors.services} />
      </fieldset>

      <fieldset className="mt-10">
        <legend className="display-md">Seus dados</legend>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="campo-nome" className="block text-sm font-semibold">
              Nome <span className="text-bronze">*</span>
            </label>
            <input
              id="campo-nome"
              type="text"
              autoComplete="name"
              placeholder="Nome e sobrenome"
              className="field mt-1.5"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "erro-nome" : undefined}
            />
            <FieldError id="erro-nome" message={errors.name} />
          </div>

          <div>
            <label htmlFor="campo-whatsapp" className="block text-sm font-semibold">
              WhatsApp ou telefone <span className="text-bronze">*</span>
            </label>
            <input
              id="campo-whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(18) 99999-9999"
              className="field mt-1.5"
              value={values.phone}
              onChange={(event) => update("phone", formatPhone(event.target.value))}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "erro-whatsapp" : undefined}
            />
            <FieldError id="erro-whatsapp" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="campo-email" className="block text-sm font-semibold">
              E-mail
            </label>
            <input
              id="campo-email"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com.br"
              className="field mt-1.5"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "erro-email" : undefined}
            />
            <FieldError id="erro-email" message={errors.email} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="campo-cidade" className="block text-sm font-semibold">
              Cidade
            </label>
            <input
              id="campo-cidade"
              type="text"
              autoComplete="address-level2"
              placeholder="Ex.: Dracena"
              className="field mt-1.5"
              value={values.city}
              onChange={(event) => update("city", event.target.value)}
            />
          </div>
        </div>
      </fieldset>

      <div className="mt-10">
        <label className="flex items-start gap-3 rounded-[3px] border border-line bg-cream p-4">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-espresso"
            checked={values.visit}
            onChange={(event) => update("visit", event.target.checked)}
          />
          <span>
            <span className="block text-sm font-semibold">Gostaria de conhecer o espaço</span>
            <span className="mt-0.5 block text-sm text-muted">
              Inclui o pedido de visita na mensagem enviada à equipe.
            </span>
          </span>
        </label>

        <label htmlFor="campo-observacoes" className="mt-6 block text-sm font-semibold">
          Observações
        </label>
        <textarea
          id="campo-observacoes"
          rows={4}
          placeholder="Conte o que já sabe sobre o evento: horário, estilo, dúvidas."
          className="field mt-1.5"
          value={values.notes}
          onChange={(event) => update("notes", event.target.value)}
        />
      </div>

      <div className="mt-8">
        <button type="submit" className="btn btn-whatsapp w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enviar pelo WhatsApp
        </button>
        <p className="mt-3 text-sm text-muted">
          Ao enviar, o WhatsApp será aberto com a mensagem pronta. Nenhum dado fica armazenado
          neste site.
        </p>
      </div>
    </form>
  );
}
