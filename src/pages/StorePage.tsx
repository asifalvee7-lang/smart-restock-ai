import { useEffect, useMemo, useState } from "react";

import { CategoryRail, type CategoryOption } from "../components/CategoryRail";
import { FlashSaleStrip } from "../components/FlashSaleStrip";
import { HeroSlider } from "../components/HeroSlider";
import { Pagination } from "../components/Pagination";
import { ProductGrid } from "../components/ProductGrid";
import { StateBlock } from "../components/StateBlock";
import { useDebouncedValue, useProducts } from "../hooks/useCatalog";
import { categoryName, useI18n } from "../lib/i18n";
import { catalog } from "../services/catalog";

const PAGE_SIZE = 12;

type Props = {
  query: string;
  category: string;
  onCategoryChange: (slug: string) => void;
  onClearFilters: () => void;
};

export function StorePage({ query, category, onCategoryChange, onClearFilters }: Props) {
  const { t, lang } = useI18n();
  const { products, loading, error, retry } = useProducts();
  const [page, setPage] = useState(1);

  const searchTerm = useDebouncedValue(query.trim().toLowerCase(), 200);

  const categories = useMemo<CategoryOption[]>(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([slug, count]) => ({ slug, label: categoryName(slug, lang), count }))
      .sort((a, b) => a.label.localeCompare(b.label, lang === "bn" ? "bn" : "en"));
  }, [products, lang]);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!searchTerm) return true;
      const haystack = [
        product.title,
        product.description,
        product.brand ?? "",
        product.category,
        product.categoryLabel,
        categoryName(product.category, lang),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchTerm);
    });
  }, [products, category, searchTerm, lang]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);

  useEffect(() => {
    setPage(1);
  }, [searchTerm, category]);

  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeCategory = categories.find((option) => option.slug === category) ?? null;
  const hasFilters = searchTerm.length > 0 || category !== "all";

  const slides = useMemo(
    () =>
      [...products]
        .filter((product) => product.thumbnail)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3),
    [products],
  );

  function changePage(next: number) {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filtered.length);

  const stats: Array<{ label: string; value: string }> = [
    { label: t.statProducts, value: loading ? "—" : String(products.length) },
    { label: t.statCategories, value: loading ? "—" : String(categories.length) },
    { label: t.statSource, value: catalog.label },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-store-accent">
          {t.kicker}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.heroTitle}</h1>
            <p className="mt-1.5 text-sm text-store-muted">{t.heroText}</p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[11px] uppercase tracking-wide text-store-muted">{stat.label}</dt>
                <dd className="tabular text-lg font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mt-5">
        <CategoryRail
          categories={categories}
          total={products.length}
          active={category}
          onSelect={onCategoryChange}
        />
      </div>

      <HeroSlider products={slides} />

      <FlashSaleStrip products={products} />

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6" aria-label={t.heroTitle}>
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-base font-semibold">{activeCategory ? activeCategory.label : t.allProducts}</h2>
          <p aria-live="polite" className="text-sm text-store-muted">
            {loading
              ? t.loadingProducts
              : error
                ? t.loadingFailed
                : searchTerm
                  ? t.resultsFor(filtered.length, query.trim())
                  : t.results(filtered.length)}
          </p>
          {!loading && !error && filtered.length > 0 ? (
            <p className="tabular ml-auto text-xs text-store-muted">
              {t.showing(rangeStart, rangeEnd, filtered.length)}
            </p>
          ) : null}
        </div>

        {error ? (
          <StateBlock
            kind="error"
            title={t.errorTitle}
            message={error}
            actionLabel={t.retry}
            onAction={retry}
          />
        ) : !loading && filtered.length === 0 ? (
          <StateBlock
            kind="empty"
            title={t.emptyTitle}
            message={hasFilters ? t.emptyFilterText : t.emptyCatalogText}
            actionLabel={hasFilters ? t.clearFilters : t.reload}
            onAction={hasFilters ? onClearFilters : retry}
          />
        ) : (
          <ProductGrid products={visible} loading={loading} />
        )}

        {!loading && !error ? (
          <Pagination page={safePage} pageCount={pageCount} onChange={changePage} />
        ) : null}
      </section>
    </>
  );
}
