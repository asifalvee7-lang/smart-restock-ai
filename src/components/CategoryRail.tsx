import { useI18n } from "../lib/i18n";

export type CategoryOption = {
  slug: string;
  label: string;
  count: number;
};

type Props = {
  categories: CategoryOption[];
  total: number;
  active: string;
  onSelect: (slug: string) => void;
};

export function CategoryRail({ categories, total, active, onSelect }: Props) {
  const { t } = useI18n();

  const chip = (selected: boolean) =>
    `shrink-0 rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent ${
      selected
        ? "border-store-accent bg-store-accent text-white"
        : "border-store-line bg-store-surface text-store-text hover:border-store-accent/50 hover:text-store-accent"
    }`;

  return (
    <nav aria-label={t.categoriesAria} className="border-b border-store-line bg-store-surface">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <li>
            <button
              type="button"
              onClick={() => onSelect("all")}
              aria-pressed={active === "all"}
              className={chip(active === "all")}
            >
              {t.allProducts}
              <span className="ml-1.5 text-[11px] opacity-70">{total}</span>
            </button>
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <button
                type="button"
                onClick={() => onSelect(category.slug)}
                aria-pressed={active === category.slug}
                className={chip(active === category.slug)}
              >
                {category.label}
                <span className="ml-1.5 text-[11px] opacity-70">{category.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
