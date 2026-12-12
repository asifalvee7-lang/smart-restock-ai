import { useI18n } from "../lib/i18n";

type Props = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
};

type Item = number | "gap";

/** Numbers around the current page, with gaps for the rest. */
function pageItems(page: number, pageCount: number): Item[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);

  const items: Item[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);

  if (start > 2) items.push("gap");
  for (let value = start; value <= end; value += 1) items.push(value);
  if (end < pageCount - 1) items.push("gap");
  items.push(pageCount);

  return items;
}

export function Pagination({ page, pageCount, onChange }: Props) {
  const { t } = useI18n();

  if (pageCount <= 1) return null;

  const base =
    "tabular grid h-9 min-w-9 place-items-center rounded-lg border px-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent disabled:cursor-not-allowed disabled:opacity-40";
  const idle = `${base} border-store-line bg-store-surface hover:border-store-accent/50 hover:text-store-accent`;
  const current = `${base} border-store-accent bg-store-accent font-semibold text-white`;

  return (
    <nav aria-label={t.pageOf(page, pageCount)} className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={idle}
        aria-label={t.previousPage}
      >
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
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>

      {pageItems(page, pageCount).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="px-1 text-sm text-store-muted">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={item === page ? current : idle}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        className={idle}
        aria-label={t.nextPage}
      >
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
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <p className="w-full text-center text-xs text-store-muted sm:w-auto sm:pl-2">
        {t.pageOf(page, pageCount)}
      </p>
    </nav>
  );
}
