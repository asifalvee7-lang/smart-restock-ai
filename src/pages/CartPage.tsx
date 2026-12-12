import { useState } from "react";

import { useCart } from "../cart/CartContext";
import { QtyStepper } from "../components/QtyStepper";
import { SafeImage } from "../components/SafeImage";
import { StateBlock } from "../components/StateBlock";
import { money } from "../lib/format";
import { useI18n, type Strings } from "../lib/i18n";
import { recordSale, type DemoSale } from "../lib/sales";

type Fields = { name: string; phone: string; address: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", address: "" };

function validate(fields: Fields, t: Strings): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = t.invalidName;
  if (fields.phone.replace(/[^\d]/g, "").length < 6) errors.phone = t.invalidPhone;
  if (fields.address.trim().length < 6) errors.address = t.invalidAddress;
  return errors;
}

export function CartPage() {
  const { t } = useI18n();
  const { lines, count, subtotal, setQty, remove, clear } = useCart();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState<DemoSale | null>(null);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields, t);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // FR-STORE-04, local only: the order is recorded in this browser, never sent.
    const sale = recordSale({
      lines: lines.map((line) => ({
        productId: line.id,
        title: line.title,
        qty: line.qty,
        price: line.price,
      })),
      total: subtotal,
    });
    setPlaced(sale);
    clear();
    setFields(EMPTY);
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-store-line bg-store-surface p-8 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-store-accentSoft text-store-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <h1 className="mt-4 text-xl font-semibold">{t.orderPlaced}</h1>
          <p className="mt-2 text-sm text-store-muted">{t.orderPlacedText}</p>

          <dl className="mx-auto mt-5 max-w-sm space-y-1.5 rounded-lg border border-store-line bg-store-bg p-3 text-left text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-store-muted">{t.total}</dt>
              <dd className="tabular font-semibold">{money(placed.total)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-store-muted">{t.cartLabel}</dt>
              <dd className="tabular">{placed.lines.reduce((sum, line) => sum + line.qty, 0)}</dd>
            </div>
          </dl>
          <p className="mx-auto mt-3 max-w-sm text-[11px] leading-snug text-store-muted">
            {t.savedSaleNote}
          </p>

          <a
            href="#/"
            className="mt-6 inline-block rounded-lg bg-store-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-store-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
          >
            {t.continueShopping}
          </a>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <StateBlock
          kind="empty"
          title={t.emptyCartTitle}
          message={t.emptyCartText}
          actionLabel={t.browseProducts}
          onAction={() => {
            window.location.hash = "/";
          }}
        />
      </div>
    );
  }

  const delivery = 0;
  const total = subtotal + delivery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{t.yourCart}</h1>
      <p className="mt-1 text-sm text-store-muted">{t.cartSummary(count)}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <section aria-label={t.cartLabel} className="divide-y divide-store-line rounded-xl border border-store-line bg-store-surface">
          {lines.map((line) => (
            <div key={line.id} className="flex flex-wrap items-center gap-4 p-3 sm:p-4">
              <a href={`#/product/${line.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-store-bg">
                <SafeImage src={line.thumbnail} alt={line.title} className="h-full w-full object-cover" />
              </a>
              <div className="min-w-0 flex-1">
                <a href={`#/product/${line.id}`} className="line-clamp-2 text-sm font-medium hover:underline">
                  {line.title}
                </a>
                <p className="mt-0.5 text-xs text-store-muted">{line.brand ?? t.unbranded}</p>
                <p className="tabular mt-1 text-sm font-semibold">{money(line.price)}</p>
              </div>
              <div className="flex items-center gap-3">
                <QtyStepper
                  value={line.qty}
                  onChange={(qty) => setQty(line.id, qty)}
                  label={`${t.quantity}: ${line.title}`}
                />
                <p className="tabular w-20 text-right text-sm font-semibold">{money(line.price * line.qty)}</p>
              </div>
              <button
                type="button"
                onClick={() => remove(line.id)}
                aria-label={`${t.remove}: ${line.title}`}
                className="rounded-md px-2 py-1 text-xs font-medium text-store-muted transition hover:text-store-sale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
              >
                {t.remove}
              </button>
            </div>
          ))}
        </section>

        <section aria-label={t.deliveryDetails} className="rounded-xl border border-store-line bg-store-surface p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-semibold">{t.subtotal}</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-store-muted">{t.subtotal}</dt>
              <dd className="tabular font-medium">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-store-muted">{t.delivery}</dt>
              <dd className="font-medium">{delivery === 0 ? t.free : money(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-store-line pt-2 text-base">
              <dt className="font-semibold">{t.total}</dt>
              <dd className="tabular font-semibold">{money(total)}</dd>
            </div>
          </dl>

          <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
            <h3 className="text-sm font-semibold">{t.deliveryDetails}</h3>
            <div>
              <label htmlFor="checkout-name" className="mb-1 block text-xs font-medium text-store-muted">
                {t.fullName}
              </label>
              <input
                id="checkout-name"
                value={fields.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "checkout-name-error" : undefined}
                className="w-full rounded-lg border border-store-line bg-store-bg px-3 py-2 text-sm outline-none focus:border-store-accent focus:bg-store-surface"
              />
              {errors.name ? (
                <p id="checkout-name-error" className="mt-1 text-xs text-store-sale">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="checkout-phone" className="mb-1 block text-xs font-medium text-store-muted">
                {t.phone}
              </label>
              <input
                id="checkout-phone"
                inputMode="tel"
                value={fields.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
                className="w-full rounded-lg border border-store-line bg-store-bg px-3 py-2 text-sm outline-none focus:border-store-accent focus:bg-store-surface"
              />
              {errors.phone ? (
                <p id="checkout-phone-error" className="mt-1 text-xs text-store-sale">
                  {errors.phone}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="checkout-address" className="mb-1 block text-xs font-medium text-store-muted">
                {t.address}
              </label>
              <textarea
                id="checkout-address"
                rows={2}
                value={fields.address}
                onChange={(event) => update("address", event.target.value)}
                aria-invalid={errors.address ? true : undefined}
                aria-describedby={errors.address ? "checkout-address-error" : undefined}
                className="w-full rounded-lg border border-store-line bg-store-bg px-3 py-2 text-sm outline-none focus:border-store-accent focus:bg-store-surface"
              />
              {errors.address ? (
                <p id="checkout-address-error" className="mt-1 text-xs text-store-sale">
                  {errors.address}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-store-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-store-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-store-accent"
            >
              {t.placeOrder}
            </button>
            <p className="text-[11px] leading-snug text-store-muted">{t.checkoutNote}</p>
          </form>
        </section>
      </div>
    </div>
  );
}
