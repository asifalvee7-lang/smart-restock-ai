type Kind = "loading" | "error" | "empty" | "not-found";

const ICONS: Record<Kind, string> = {
  loading: "M12 3a9 9 0 1 0 9 9",
  error: "M12 8v5m0 3.5v.5M10.3 3.9 2.6 17.2A1.5 1.5 0 0 0 3.9 19.5h16.2a1.5 1.5 0 0 0 1.3-2.3L13.7 3.9a1.5 1.5 0 0 0-2.6 0Z",
  empty: "M4 9h16M4 9l2-5h12l2 5M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9M9 13h6",
  "not-found": "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm4.5-3.5L21 21",
};

type Props = {
  kind: Kind;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function StateBlock({ kind, title, message, actionLabel, onAction }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-store-line bg-store-surface px-6 py-14 text-center">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`h-8 w-8 text-store-muted ${kind === "loading" ? "motion-safe:animate-spin" : ""}`}
      >
        <path d={ICONS[kind]} />
      </svg>
      <p className="mt-4 text-base font-semibold">{title}</p>
      {message ? <p className="mt-1 max-w-md text-sm text-store-muted">{message}</p> : null}
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-lg bg-store-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-store-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
