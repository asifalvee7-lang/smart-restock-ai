import { useCart } from "../cart/CartContext";
import { useI18n, type Lang } from "../lib/i18n";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
};

function LangToggle() {
  const { lang, setLang, t } = useI18n();

  const option = (value: Lang) =>
    `rounded-md px-2 py-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent ${
      lang === value ? "bg-store-accent text-white" : "text-store-muted hover:text-store-text"
    }`;

  return (
    <div
      role="group"
      aria-label={t.language}
      className="flex items-center gap-0.5 rounded-lg border border-store-line p-0.5 text-[11px] font-semibold"
    >
      <button type="button" onClick={() => setLang("bn")} aria-pressed={lang === "bn"} className={option("bn")}>
        বাংলা
      </button>
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={option("en")}>
        EN
      </button>
    </div>
  );
}

export function Header({ query, onQueryChange }: Props) {
  const { count } = useCart();
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-30 border-b border-store-line bg-store-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <a
          href="#/"
          className="flex items-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-store-accent text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M4 8h16l-1.3 10.2A2 2 0 0 1 16.7 20H7.3a2 2 0 0 1-2-1.8L4 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold tracking-tight">ShopIQ</span>
            <span className="block text-[11px] text-store-muted">{t.tagline}</span>
          </span>
        </a>

        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="order-last w-full sm:order-none sm:ml-4 sm:w-auto sm:flex-1"
        >
          <label htmlFor="store-search" className="sr-only">
            {t.searchLabel}
          </label>
          <div className="relative">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-store-muted"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="store-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
              className="w-full rounded-lg border border-store-line bg-store-bg py-2 pl-9 pr-9 text-sm outline-none transition placeholder:text-store-muted/80 focus:border-store-accent focus:bg-store-surface focus-visible:ring-2 focus-visible:ring-store-accent/30"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label={t.clearSearch}
                className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-store-muted transition hover:bg-store-line/70 hover:text-store-text"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            ) : null}
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <LangToggle />
          <a
            href="#/cart"
            className="flex items-center gap-2 rounded-lg border border-store-line px-3 py-2 text-sm font-medium transition hover:border-store-accent/50 hover:text-store-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M3 4h2l2.4 10.5A2 2 0 0 0 9.4 16H18l2-8H6" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="17" cy="20" r="1.2" />
            </svg>
            <span className="hidden sm:inline">{t.cartLabel}</span>
            <span
              className="tabular grid h-5 min-w-5 place-items-center rounded-full bg-store-accent px-1 text-[11px] font-semibold text-white"
              aria-label={t.cartItemsAria(count)}
            >
              {count}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
