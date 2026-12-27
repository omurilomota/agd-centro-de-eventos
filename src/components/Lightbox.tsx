import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "../data/content";
import { photos } from "../data/photos";

type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  // Ao abrir: bloqueia a rolagem da página e devolve o foco ao botão de origem ao fechar.
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  // Navegação por teclado e foco restrito à caixa de diálogo.
  useEffect(() => {
    if (index === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        onNavigate((index + 1) % items.length);
        return;
      }
      if (event.key === "ArrowLeft") {
        onNavigate((index - 1 + items.length) % items.length);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, items.length, onClose, onNavigate]);

  if (index === null) return null;

  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — imagem ${index + 1} de ${items.length}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/95 p-4 sm:p-8"
    >
      <div
        ref={dialogRef}
        className="flex max-h-full w-full max-w-5xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 text-cream">
          <p className="text-sm">
            <span className="font-semibold">{item.title}</span>
            <span className="text-cream/60">
              {" "}
              · {index + 1} de {items.length}
            </span>
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar imagem"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cream hover:bg-cream/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 items-center justify-center">
          <img
            src={photos[item.photo]}
            alt={item.alt}
            className="max-h-[72vh] w-auto max-w-full rounded-[3px] object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((index - 1 + items.length) % items.length)}
                aria-label="Imagem anterior"
                className="absolute left-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso/80 text-cream hover:bg-espresso sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % items.length)}
                aria-label="Próxima imagem"
                className="absolute right-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso/80 text-cream hover:bg-espresso sm:right-4"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <p className="pt-3 text-xs text-cream/70">
          Imagem ilustrativa — não é um registro de evento realizado no AGD.
        </p>
      </div>
    </div>
  );
}
