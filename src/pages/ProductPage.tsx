import { useEffect, useState } from "react";

import { useCart } from "../cart/CartContext";
import { QtyStepper } from "../components/QtyStepper";
import { SafeImage } from "../components/SafeImage";
import { Stars } from "../components/Stars";
import { StateBlock } from "../components/StateBlock";
import { useProduct } from "../hooks/useCatalog";
import { categoryName, localDigits, useI18n } from "../lib/i18n";
import { money, priceBeforeDiscount } from "../lib/format";

type Props = {
  id: number;
};

export function ProductPage({ id }: Props) {
  const { t, lang } = useI18n();
  const { product, loading, error, notFound, retry } = useProduct(id);
  const { add } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
    setAdded(false);
  }, [id]);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2600);
    return () => clearTimeout(timer);
  }, [added]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" aria-busy="true">
        <div className="h-4 w-32 rounded motion-safe:animate-pulse bg-store-line/70" />
        <div className="mt-5 grid gap-8 lg:grid-cols-2">
          <div className="aspect-square rounded-xl motion-safe:animate-pulse bg-store-line/60" />
          <div className="space-y-3">
            <div className="h-3 w-24 rounded motion-safe:animate-pulse bg-store-line/70" />
            <div className="h-7 w-3/4 rounded motion-safe:animate-pulse bg-store-line/70" />
            <div className="h-4 w-1/2 rounded motion-safe:animate-pulse bg-store-line/70" />
            <div className="h-20 w-full rounded motion-safe:animate-pulse bg-store-line/60" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <StateBlock
          kind="not-found"
          title={t.productNotFound}
          message={t.productNotFoundText}
          actionLabel={t.backToStore}
          onAction={() => {
            window.location.hash = "/";
          }}
        />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <StateBlock
          kind="error"
          title={t.productErrorTitle}
          message={error ?? t.loadingFailed}
          actionLabel={t.retry}
          onAction={retry}
        />
      </div>
    );
  }

  const gallery =
    product.images.length > 0 ? product.images : product.thumbnail ? [product.thumbnail] : [];
  const shownImage = gallery[activeImage] ?? gallery[0] ?? "";
  const before = priceBeforeDiscount(product.price, product.discountPercentage);
  const outOfStock = product.stock <= 0;
  const maxQty = Math.max(1, Math.min(20, product.stock));

  return (
    <article className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-store-muted">
        <a href="#/" className="rounded font-medium text-store-accent hover:underline">
          {t.allProducts}
        </a>
        <span aria-hidden="true">/</span>
        <span>{categoryName(product.category, lang)}</span>
        <span aria-hidden="true">/</span>
        <span className="line-clamp-1 max-w-[60vw] text-store-text">{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-label={product.title} className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-store-line bg-store-surface">
            <SafeImage
              src={shownImage}
              alt={product.title}
              eager
              className="h-full w-full object-contain p-4"
            />
            {product.discountPercentage >= 1 ? (
              <span className="tabular absolute left-3 top-3 rounded-md bg-store-sale px-2 py-1 text-xs font-semibold text-white">
                −{Math.round(product.discountPercentage)}%
              </span>
            ) : null}
          </div>

          {gallery.length > 1 ? (
            <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {gallery.map((image, index) => (
                <li key={`${image}-${index}`}>
                  <button
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={t.showImage(index + 1, gallery.length)}
                    aria-pressed={index === activeImage}
                    className={`block h-16 w-16 overflow-hidden rounded-lg border bg-store-surface transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent ${
                      index === activeImage
                        ? "border-store-accent ring-1 ring-store-accent"
                        : "border-store-line hover:border-store-accent/50"
                    }`}
                  >
                    <SafeImage src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section aria-label={t.aboutProduct}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-store-muted">
            {categoryName(product.category, lang)}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{product.title}</h1>

          <p className="mt-1.5 text-sm text-store-muted">
            {product.brand ?? t.unbranded}
            {product.sku ? <span className="tabular"> · {product.sku}</span> : null}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars value={product.rating} size="md" />
            <span className="text-xs text-store-muted">{t.noReviews}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="tabular text-3xl font-semibold">{money(product.price)}</span>
            {before !== null ? (
              <span className="tabular text-sm text-store-muted line-through">{money(before)}</span>
            ) : null}
          </div>

          <p className="mt-2 flex items-center gap-2 text-sm">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${outOfStock ? "bg-store-sale" : "bg-store-accent"}`}
            />
            <span className={outOfStock ? "text-store-sale" : "text-store-text"}>
              {outOfStock
                ? t.outOfStock
                : `${t.inStockLabel} — ${localDigits(String(product.stock), lang)}`}
            </span>
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={setQty} max={maxQty} />
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                add(product, qty);
                setAdded(true);
              }}
              className="flex-1 rounded-lg bg-store-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-store-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent disabled:cursor-not-allowed disabled:bg-store-line disabled:text-store-muted sm:flex-none"
            >
              {outOfStock ? t.unavailable : t.addToCart}
            </button>
            <a
              href="#/cart"
              className="rounded-lg border border-store-line px-4 py-2.5 text-sm font-medium transition hover:border-store-accent/50 hover:text-store-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
            >
              {t.viewCart}
            </a>
          </div>

          <p aria-live="polite" className="mt-2 min-h-5 text-xs font-medium text-store-accent">
            {added ? t.addedToCart(qty, product.title) : ""}
          </p>

          {product.description ? (
            <div className="mt-6 border-t border-store-line pt-5">
              <h2 className="text-sm font-semibold">{t.aboutProduct}</h2>
              <p className="mt-2 text-sm leading-relaxed text-store-muted">{product.description}</p>
            </div>
          ) : null}

          <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-store-line pt-5 text-sm sm:grid-cols-2">
            <div className="flex justify-between gap-3 sm:block">
              <dt className="text-store-muted">{t.brand}</dt>
              <dd className="font-medium">{product.brand ?? t.notListed}</dd>
            </div>
            <div className="flex justify-between gap-3 sm:block">
              <dt className="text-store-muted">{t.category}</dt>
              <dd className="font-medium">{categoryName(product.category, lang)}</dd>
            </div>
            <div className="flex justify-between gap-3 sm:block">
              <dt className="text-store-muted">{t.availability}</dt>
              <dd className="font-medium">
                {product.availability || (outOfStock ? t.outOfStock : t.inStockLabel)}
              </dd>
            </div>
            <div className="flex justify-between gap-3 sm:block">
              <dt className="text-store-muted">{t.shipping}</dt>
              <dd className="font-medium">{product.shippingInformation || t.notListed}</dd>
            </div>
            <div className="flex justify-between gap-3 sm:block">
              <dt className="text-store-muted">{t.returns}</dt>
              <dd className="font-medium">{product.returnPolicy || t.notListed}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  );
}
