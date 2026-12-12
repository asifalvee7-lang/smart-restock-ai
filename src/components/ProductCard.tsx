import { categoryName, useI18n } from "../lib/i18n";
import { money, priceBeforeDiscount } from "../lib/format";
import type { Product } from "../services/catalog";
import { SafeImage } from "./SafeImage";
import { Stars } from "./Stars";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const { t, lang } = useI18n();
  const hoverImage = product.images.find((image) => image !== product.thumbnail) ?? null;
  const before = priceBeforeDiscount(product.price, product.discountPercentage);
  const outOfStock = product.stock <= 0;
  const brand = product.brand ?? t.unbranded;

  return (
    <a
      href={`#/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-store-line bg-store-surface transition duration-200 hover:-translate-y-0.5 hover:border-store-accent/40 hover:shadow-[0_10px_30px_-18px_rgba(27,31,35,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-square overflow-hidden bg-store-bg">
        <SafeImage
          src={product.thumbnail || product.images[0] || ""}
          alt={product.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
        {hoverImage ? (
          <img
            src={hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        ) : null}

        {product.discountPercentage >= 1 ? (
          <span className="tabular absolute left-2 top-2 rounded-md bg-store-sale px-1.5 py-0.5 text-[11px] font-semibold text-white">
            −{Math.round(product.discountPercentage)}%
          </span>
        ) : null}

        {outOfStock ? (
          <span className="absolute inset-x-2 bottom-2 rounded bg-store-text/80 px-2 py-1 text-center text-[11px] font-medium text-white">
            {t.outOfStock}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-store-muted">
          {categoryName(product.category, lang)}
        </p>
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug">{product.title}</h3>
        <p className="line-clamp-1 text-xs text-store-muted">{brand}</p>
        <div className="mt-0.5">
          <Stars value={product.rating} />
        </div>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="tabular text-base font-semibold">{money(product.price)}</span>
          {before !== null ? (
            <span className="tabular text-xs text-store-muted line-through">{money(before)}</span>
          ) : null}
        </div>
      </div>
    </a>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-store-line bg-store-surface">
      <div className="aspect-square motion-safe:animate-pulse bg-store-line/70" />
      <div className="space-y-2 p-3">
        <div className="h-2.5 w-1/3 rounded motion-safe:animate-pulse bg-store-line/70" />
        <div className="h-3.5 w-full rounded motion-safe:animate-pulse bg-store-line/70" />
        <div className="h-3.5 w-2/3 rounded motion-safe:animate-pulse bg-store-line/70" />
        <div className="h-4 w-1/3 rounded motion-safe:animate-pulse bg-store-line/70" />
      </div>
    </div>
  );
}
