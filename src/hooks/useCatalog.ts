import { useEffect, useState } from "react";

import { catalog, CatalogError, type Product } from "../services/catalog";

function errorMessage(error: unknown): string {
  if (error instanceof CatalogError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong while loading products.";
}

export type ProductsState = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

/** Loads the full catalog once for the storefront grid. */
export function useProducts() {
  const [state, setState] = useState<ProductsState>({ products: [], loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ products: [], loading: true, error: null });

    catalog
      .listProducts(controller.signal)
      .then((products) => {
        if (controller.signal.aborted) return;
        setState({ products, loading: false, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ products: [], loading: false, error: errorMessage(error) });
      });

    return () => controller.abort();
  }, [attempt]);

  return { ...state, retry: () => setAttempt((value) => value + 1) };
}

export type ProductState = {
  product: Product | null;
  loading: boolean;
  error: string | null;
  notFound: boolean;
};

/** Loads one product for the detail page. */
export function useProduct(id: number) {
  const [state, setState] = useState<ProductState>({
    product: null,
    loading: true,
    error: null,
    notFound: false,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ product: null, loading: true, error: null, notFound: false });

    catalog
      .getProduct(id, controller.signal)
      .then((product) => {
        if (controller.signal.aborted) return;
        setState({ product, loading: false, error: null, notFound: false });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof CatalogError && error.kind === "not-found") {
          setState({ product: null, loading: false, error: null, notFound: true });
          return;
        }
        setState({ product: null, loading: false, error: errorMessage(error), notFound: false });
      });

    return () => controller.abort();
  }, [id, attempt]);

  return { ...state, retry: () => setAttempt((value) => value + 1) };
}

/** Keeps typing responsive while the grid filters. */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
