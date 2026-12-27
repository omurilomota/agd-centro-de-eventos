import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-site ${className}`}>{children}</div>;
}

type Tone = "cream" | "sand" | "paper" | "dark";

const toneClasses: Record<Tone, string> = {
  cream: "bg-cream",
  sand: "bg-sand",
  paper: "bg-paper",
  dark: "bg-espresso text-cream",
};

export function Section({
  children,
  tone = "cream",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${toneClasses[tone]} py-16 sm:py-20 lg:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className={`eyebrow ${light ? "!text-gold" : ""}`}>{eyebrow}</p>
      <h2 className="display-lg mt-3">{title}</h2>
      {lead && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-cream/80" : "text-muted"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  meta,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  meta?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-cream pt-10 pb-10 sm:pt-16 sm:pb-14">
      <Container>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-xl mt-3 max-w-3xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
        {meta}
      </Container>
    </header>
  );
}

export function PendingTag({ children = "A confirmar" }: { children?: ReactNode }) {
  return <span className="tag-pending">{children}</span>;
}

type PhotoProps = {
  src: string;
  alt: string;
  /** Legenda exibida abaixo da imagem. Use `false` para omitir. */
  caption?: string | false;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export const illustrativeCaption = "Imagem ilustrativa — não retrata o espaço do AGD.";

export function Photo({
  src,
  alt,
  caption = illustrativeCaption,
  className = "",
  imgClassName = "",
  priority = false,
}: PhotoProps) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`w-full rounded-[3px] object-cover ${imgClassName}`}
      />
      {caption && <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>}
    </figure>
  );
}
