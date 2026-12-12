import { useI18n } from "../lib/i18n";

type Props = {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  label?: string;
};

export function QtyStepper({ value, onChange, max = 20, label }: Props) {
  const { t } = useI18n();
  const limit = Math.max(1, max);

  return (
    <div
      className="inline-flex items-center rounded-lg border border-store-line bg-store-surface"
      role="group"
      aria-label={label ?? t.quantity}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label={t.decreaseQty}
        className="grid h-9 w-9 place-items-center rounded-l-lg text-store-muted transition hover:text-store-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent disabled:opacity-40"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span className="tabular w-9 text-center text-sm font-semibold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(limit, value + 1))}
        disabled={value >= limit}
        aria-label={t.increaseQty}
        className="grid h-9 w-9 place-items-center rounded-r-lg text-store-muted transition hover:text-store-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent disabled:opacity-40"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
