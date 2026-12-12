import { useI18n } from "../lib/i18n";

type Props = {
  value: number;
  size?: "sm" | "md";
};

const STAR = "M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8Z";

export function Stars({ value, size = "sm" }: Props) {
  const { t } = useI18n();
  const safe = Math.min(5, Math.max(0, value));
  const percent = (safe / 5) * 100;
  const dimension = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  const row = (className: string) => (
    <span className={`flex gap-0.5 ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <svg key={index} viewBox="0 0 24 24" fill="currentColor" className={dimension}>
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );

  return (
    <span className="inline-flex items-center gap-1.5" role="img" aria-label={t.rated(safe.toFixed(1))}>
      <span className="relative inline-flex">
        {row("text-store-line")}
        <span className="absolute inset-0 overflow-hidden" style={{ width: `${percent}%` }}>
          {row("text-amber-500")}
        </span>
      </span>
      <span className="tabular text-xs font-medium text-store-muted">{safe.toFixed(1)}</span>
    </span>
  );
}
