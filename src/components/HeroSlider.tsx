import { useEffect, useState } from "react";

import { categoryName, useI18n } from "../lib/i18n";
import { money } from "../lib/format";
import type { Product } from "../services/catalog";
import { SafeImage } from "./SafeImage";
import { Stars } from "./Stars";

type Props = {
  products: Product[];
};

/** PRD wireframe: a banner slider with three slides, built from real products. */
export function HeroSlider({ products }: Props) {
  const { t, lang } = useI18n();
  const [index, setIndex] = useState(0);
  const count = products.length;

  useEffect(() => {
    if (index > 0 && index >= count) setIndex(0);
  }, [count, index]);

  if (count === 0) return null;

  const safeIndex = Math.min(index, count - 1);
  const slide = products[safeIndex];

  const control =
    "grid h-8 w-8 place-items-center rounded-full border border-store-line bg-store-surface text-store-text transition hover:border-store-accent/60 hover:text-store-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent";

  return (
    <section
      aria-label={t.bannerAria}
      aria-roledescription="carousel"
      className="mx-auto mt-6 max-w-7xl px-4 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-2xl border border-store-line bg-store-surface">
        <a
          key={slide.id}
          href={`#/product/${slide.id}`}
          className="grid gap-4 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent sm:grid-cols-[minmax(0,1fr)_260px] sm:items-center sm:p-6"
          aria-roledescription="slide"
          aria-label={`${safeIndex + 1} / ${count}`}
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-store-accent">
              {t.topRated} · {categoryName(slide.category, lang)}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {slide.title}
            </h2>
            <div className="mt-2">
              <Stars value={slide.rating} size="md" />
            </div>
            <p className="tabular mt-2 text-lg font-semibold">{money(slide.price)}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-store-accent">
              {t.openProduct}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          <div className="order-first aspect-[4/3] overflow-hidden rounded-xl bg-store-bg sm:order-none">
            <SafeImage
              src={slide.thumbnail || slide.images[0] || ""}
              alt={slide.title}
              eager
              className="h-full w-full object-cover"
            />
          </div>
        </a>

        <div className="flex items-center gap-2 border-t border-store-line px-4 py-2.5 sm:absolute sm:bottom-3 sm:right-3 sm:border-0 sm:bg-store-surface/90 sm:p-0 sm:backdrop-blur">
          <button
            type="button"
            onClick={() => setIndex((safeIndex - 1 + count) % count)}
            className={control}
            aria-label={t.previousBanner}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-4 w-4">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5">
            {products.map((product, dotIndex) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={t.showBanner(dotIndex + 1)}
                aria-current={dotIndex === safeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent ${
                  dotIndex === safeIndex ? "w-5 bg-store-accent" : "w-2 bg-store-line hover:bg-store-accent/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIndex((safeIndex + 1) % count)}
            className={control}
            aria-label={t.nextBanner}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
