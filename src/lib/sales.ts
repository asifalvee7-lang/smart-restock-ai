/**
 * Demo sales (PRD FR-STORE-04, local-only).
 *
 * The real product writes a row to the Supabase `sales` table and a trigger lowers
 * stock. There is no backend here, so the order is kept in this browser instead.
 * It is a record only: no stock is changed and nothing leaves the machine.
 */
export type DemoSaleLine = {
  productId: number;
  title: string;
  qty: number;
  price: number;
};

export type DemoSale = {
  id: string;
  placedAt: string;
  lines: DemoSaleLine[];
  total: number;
};

const STORAGE_KEY = "shopiq.sales.v1";
const MAX_SALES = 50;

export function readSales(): DemoSale[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      if (!entry || typeof entry !== "object") return [];
      const sale = entry as Record<string, unknown>;
      if (typeof sale.id !== "string" || !Array.isArray(sale.lines)) return [];
      const lines = sale.lines.flatMap((line) => {
        if (!line || typeof line !== "object") return [];
        const item = line as Record<string, unknown>;
        if (typeof item.productId !== "number" || typeof item.title !== "string") return [];
        return [
          {
            productId: item.productId,
            title: item.title,
            qty: typeof item.qty === "number" ? item.qty : 1,
            price: typeof item.price === "number" ? item.price : 0,
          },
        ];
      });
      return [
        {
          id: sale.id,
          placedAt: typeof sale.placedAt === "string" ? sale.placedAt : "",
          lines,
          total: typeof sale.total === "number" ? sale.total : 0,
        },
      ];
    });
  } catch {
    return [];
  }
}

export function recordSale(input: { lines: DemoSaleLine[]; total: number }): DemoSale {
  const sale: DemoSale = {
    id: `demo-${Date.now().toString(36)}`,
    placedAt: new Date().toISOString(),
    lines: input.lines,
    total: input.total,
  };

  try {
    const next = [sale, ...readSales()].slice(0, MAX_SALES);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // A blocked or full storage must not stop the confirmation.
  }

  return sale;
}
