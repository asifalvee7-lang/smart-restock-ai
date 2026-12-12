import { useI18n } from "../lib/i18n";
import { catalog } from "../services/catalog";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-12 border-t border-store-line bg-store-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-8 text-xs text-store-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-semibold text-store-text">ShopIQ</span> · {t.footerNote}
        </p>
        <p>
          {t.footerSource}{" "}
          <a
            href="https://dummyjson.com"
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-store-accent underline-offset-2 hover:underline"
          >
            {catalog.label}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
