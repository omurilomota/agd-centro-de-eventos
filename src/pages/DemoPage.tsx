import { ExternalLink } from "lucide-react";
import { PageHeader, Section, SectionHeader } from "../components/ui";
import { designNotes, pendingGroups, sources } from "../data/content";
import { photoCredits } from "../data/photos";

export default function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Demonstração"
        title="Sobre esta demonstração"
        lead="Este site é uma proposta visual e funcional para o AGD Centro de Eventos. Nenhuma informação foi inventada: o que aparece aqui vem de fontes públicas ou está marcado como pendente."
      />

      <Section tone="paper">
        <SectionHeader eyebrow="Fontes" title="O que já está confirmado" />
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {sources.map((source) => (
            <li key={source.label} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-sans text-base font-semibold sm:col-span-4">{source.label}</h3>
              <div className="sm:col-span-8">
                <p className="text-muted">{source.detail}</p>
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-inline mt-2 text-sm"
                  >
                    Abrir a fonte
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Pendências"
          title="O que precisa ser confirmado com a empresa"
          lead="Itens necessários antes de publicar o site como oficial."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {pendingGroups.map((group) => (
            <div key={group.title} className="rounded-[3px] border border-line bg-paper p-6">
              <h3 className="display-md">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader
          eyebrow="Imagens"
          title="Sobre as fotografias"
          lead="Todas as fotografias deste site são ilustrativas, obtidas no banco de imagens Pexels, e não retratam o AGD Centro de Eventos nem eventos realizados nele. Elas serão substituídas por registros reais, com autorização de clientes e fotógrafos."
        />
        <ul className="mt-8 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {photoCredits.map((credit) => (
            <li key={credit.key}>
              <a
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-bronze"
              >
                {credit.title}
              </a>{" "}
              <span className="text-muted">— {credit.author}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader eyebrow="Direção de design" title="Decisões que orientam o projeto" />
        <dl className="mt-10 grid gap-8 sm:grid-cols-2">
          {designNotes.map((note) => (
            <div key={note.title}>
              <dt className="display-md">{note.title}</dt>
              <dd className="mt-2 text-muted">{note.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
