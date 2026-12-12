const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export function money(value: number): string {
  return currency.format(Number.isFinite(value) ? value : 0);
}

/** "kitchen-accessories" becomes "Kitchen accessories". */
export function categoryLabel(slug: string): string {
  const words = slug.replace(/[-_]+/g, " ").trim().split(/\s+/);
  return words
    .map((word, index) =>
      index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.toLowerCase(),
    )
    .join(" ");
}

export function ratingText(value: number): string {
  return value.toFixed(1);
}

/** Original price before the API's discount, for the struck-through figure. */
export function priceBeforeDiscount(price: number, discountPercentage: number): number | null {
  if (!Number.isFinite(price) || !Number.isFinite(discountPercentage) || discountPercentage <= 0) {
    return null;
  }
  const base = price / (1 - Math.min(discountPercentage, 95) / 100);
  return Number.isFinite(base) ? base : null;
}
