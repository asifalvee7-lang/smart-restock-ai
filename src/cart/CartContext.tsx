import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";

import type { Product } from "../services/catalog";

export type CartLine = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  brand: string | null;
  qty: number;
};

const STORAGE_KEY = "shopiq.cart.v1";
const MAX_QTY = 20;

type CartAction =
  | { type: "add"; product: Product; qty: number }
  | { type: "setQty"; id: number; qty: number }
  | { type: "remove"; id: number }
  | { type: "clear" };

function clampQty(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.round(qty)));
}

function reducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const qty = clampQty(action.qty);
      const existing = state.find((line) => line.id === action.product.id);
      if (existing) {
        return state.map((line) =>
          line.id === action.product.id ? { ...line, qty: clampQty(line.qty + qty) } : line,
        );
      }
      return [
        ...state,
        {
          id: action.product.id,
          title: action.product.title,
          price: action.product.price,
          thumbnail: action.product.thumbnail,
          brand: action.product.brand,
          qty,
        },
      ];
    }
    case "setQty":
      return state.map((line) =>
        line.id === action.id ? { ...line, qty: clampQty(action.qty) } : line,
      );
    case "remove":
      return state.filter((line) => line.id !== action.id);
    case "clear":
      return [];
    default:
      return state;
  }
}

function readStoredCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      if (!entry || typeof entry !== "object") return [];
      const line = entry as Record<string, unknown>;
      if (
        typeof line.id !== "number" ||
        typeof line.title !== "string" ||
        typeof line.price !== "number"
      ) {
        return [];
      }
      return [
        {
          id: line.id,
          title: line.title,
          price: line.price,
          thumbnail: typeof line.thumbnail === "string" ? line.thumbnail : "",
          brand: typeof line.brand === "string" ? line.brand : null,
          qty: typeof line.qty === "number" ? clampQty(line.qty) : 1,
        },
      ];
    });
  } catch {
    return [];
  }
}

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, undefined, readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // A full or blocked storage must not break the cart in memory.
    }
  }, [lines]);

  const add = useCallback((product: Product, qty = 1) => {
    dispatch({ type: "add", product, qty });
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    dispatch({ type: "setQty", id, qty });
  }, []);

  const remove = useCallback((id: number) => {
    dispatch({ type: "remove", id });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((total, line) => total + line.qty, 0);
    const subtotal = lines.reduce((total, line) => total + line.price * line.qty, 0);
    return { lines, count, subtotal, add, setQty, remove, clear };
  }, [lines, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
