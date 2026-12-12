import { useEffect, useMemo, useState } from "react";

import { categoryName, localDigits, useI18n } from "../lib/i18n";
import { money, priceBeforeDiscount } from "../lib/format";
import type { Product } from "../services/catalog";
import { SafeImage } from "./SafeImage";

function secondsToMidnight(): number {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
}

function clock(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

type Props = {
  products: Product[];
};

/** PRD wireframe: a Flash Sale bar with a clock, then the discounted items. */
export function FlashSaleStrip({ products }: Props) {
  const { t, lang } = useI18n();
  const [seconds, setSeconds] = useState(secondsToMidnight);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(secondsToMidnight()), 1000);
    return () => clearInterval(timer);
  }, []);

  const deals = useMemo(
    () =>
      [...products]
        .filter((product) => product.discountPercentage >= 10 && product.stock > 0)
        .sort((a, b) => b.discountPercentage - a.discountPercentage)
        .slice(0, 8),
    [products],
  );

  if (deals.length === 0) return null;

  return (
    <section aria-label={t.flashSale} className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-xl border border-store-line bg-store-surface">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-store-line bg-store-accentSoft px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-store-accent">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
              <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z" />
            </svg>
            {t.flashSale}
          </span>
          <span className="text-xs text-store-muted">{t.flashEndsIn}</span>
          <span className="tabular rounded-md bg-store-surface px-2 py-0.5 text-sm font-semibold text-store-text">
            {localDigits(clock(seconds), lang)}
          </span>
        </div>

        <ul className="flex snap-x gap-3 overflow-x-auto p-3">
          {deals.map((product) => {
            const before = priceBeforeDiscount(product.price, product.discountPercentage);
            return (
              <li key={product.id} className="snap-start">
                <a
                  href={`#/product/${product.id}`}
                  className="flex w-[260px] gap-3 rounded-lg border border-store-line bg-store-surface p-2 transition hover:border-store-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
                >
                  <span className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-store-bg">
                    <SafeImage
                      src={product.thumbnail || product.images[0] || ""}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.08em] text-store-muted">
                      {categoryName(product.category, lang)}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-sm font-medium leading-snug">
                      {product.title}
                    </span>
                    <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span className="tabular text-sm font-semibold">{money(product.price)}</span>
                      {before !== null ? (
                        <span className="tabular text-[11px] text-store-muted line-through">
                          {money(before)}
                        </span>
                      ) : null}
                      <span className="tabular ml-auto rounded bg-store-sale px-1 py-0.5 text-[10px] font-semibold text-white">
                        −{Math.round(product.discountPercentage)}%
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
