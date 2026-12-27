import { useCallback, useMemo, useState } from "react";
import { galleryCategories, galleryItems, type GalleryCategory } from "../data/content";
import { photos } from "../data/photos";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      category === "todos"
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  );

  const handleClose = useCallback(() => setLightboxIndex(null), []);
  const handleNavigate = useCallback((index: number) => setLightboxIndex(index), []);

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar galeria por tipo de evento"
        className="flex flex-wrap gap-2"
      >
        {galleryCategories.map((item) => {
          const active = item.slug === category;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCategory(item.slug);
                setLightboxIndex(null);
              }}
              className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors ${
                active
                  ? "bg-espresso text-cream"
                  : "border border-line bg-paper text-cocoa hover:border-espresso"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Ampliar imagem: ${item.title} (ilustrativa)`}
              className="group relative block w-full overflow-hidden rounded-[3px] bg-sand text-left"
            >
              <img
                src={photos[item.photo]}
                alt={item.alt}
                className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-2 left-2 rounded-[2px] bg-espresso/75 px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-cream">
                Ilustrativa
              </span>
            </button>
            <p className="mt-2 text-sm text-cocoa">{item.title}</p>
          </li>
        ))}
      </ul>

      <Lightbox
        items={items}
        index={lightboxIndex}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
