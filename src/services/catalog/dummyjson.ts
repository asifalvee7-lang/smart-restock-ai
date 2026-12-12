import { categoryLabel } from "../../lib/format";
import type { CatalogProvider, Product } from "./types";

/**
 * DummyJSON adapter.
 *
 * All HTTP and all response mapping live here. The UI only sees `Product`.
 * Requirement: products come from GET /products?limit=0 and are never hardcoded.
 */
const BASE_URL = "https://dummyjson.com";
const TIMEOUT_MS = 12_000;

export type CatalogErrorKind = "network" | "http" | "not-found" | "shape";

export class CatalogError extends Error {
  readonly kind: CatalogErrorKind;

  constructor(message: string, kind: CatalogErrorKind) {
    super(message);
    this.name = "CatalogError";
    this.kind = kind;
  }
}

type RawProduct = {
  id?: unknown;
  title?: unknown;
  description?: unknown;
  category?: unknown;
  price?: unknown;
  discountPercentage?: unknown;
  rating?: unknown;
  stock?: unknown;
  brand?: unknown;
  images?: unknown;
  thumbnail?: unknown;
  availabilityStatus?: unknown;
  sku?: unknown;
  shippingInformation?: unknown;
  returnPolicy?: unknown;
};

type RawListResponse = {
  products?: unknown;
  total?: unknown;
};

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const forwardAbort = () => controller.abort();

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", forwardAbort);
  }

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (response.status === 404) {
      throw new CatalogError("This product is not in the catalog any more.", "not-found");
    }
    if (!response.ok) {
      throw new CatalogError(
        `The catalog service answered with HTTP ${response.status}. Try again in a moment.`,
        "http",
      );
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof CatalogError) throw error;
    if (signal?.aborted) throw error;
    throw new CatalogError(
      "The catalog service could not be reached. Check the connection and try again.",
      "network",
    );
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", forwardAbort);
  }
}

function readText(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function readNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function readImages(raw: RawProduct): string[] {
  const seen = new Set<string>();
  const list = Array.isArray(raw.images) ? raw.images : [];
  for (const item of list) {
    const url = readText(item);
    if (url) seen.add(url);
  }
  const thumbnail = readText(raw.thumbnail);
  if (seen.size === 0 && thumbnail) seen.add(thumbnail);
  return [...seen];
}

/** Maps one API row into the store shape. Returns null when the row is unusable. */
function mapProduct(raw: RawProduct): Product | null {
  if (typeof raw.id !== "number" || !Number.isFinite(raw.id)) return null;
  const title = readText(raw.title);
  if (!title) return null;

  const category = readText(raw.category) ?? "uncategorised";
  const rating = Math.min(5, Math.max(0, readNumber(raw.rating)));

  return {
    id: raw.id,
    title,
    description: readText(raw.description) ?? "",
    price: Math.max(0, readNumber(raw.price)),
    category,
    categoryLabel: categoryLabel(category),
    brand: readText(raw.brand),
    rating,
    images: readImages(raw),
    thumbnail: readText(raw.thumbnail) ?? "",
    stock: Math.max(0, Math.round(readNumber(raw.stock))),
    discountPercentage: Math.max(0, readNumber(raw.discountPercentage)),
    availability: readText(raw.availabilityStatus) ?? "",
    sku: readText(raw.sku) ?? "",
    shippingInformation: readText(raw.shippingInformation) ?? "",
    returnPolicy: readText(raw.returnPolicy) ?? "",
  };
}

export async function listProducts(signal?: AbortSignal): Promise<Product[]> {
  const payload = await request<RawListResponse>("/products?limit=0", signal);
  if (!Array.isArray(payload.products)) {
    throw new CatalogError("The catalog service returned an unexpected payload.", "shape");
  }
  return payload.products
    .map((row) => mapProduct(row as RawProduct))
    .filter((product): product is Product => product !== null);
}

export async function getProduct(id: number, signal?: AbortSignal): Promise<Product> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new CatalogError("That product id is not valid.", "not-found");
  }
  const payload = await request<RawProduct>(`/products/${id}`, signal);
  const product = mapProduct(payload);
  if (!product) throw new CatalogError("The catalog service returned an unexpected payload.", "shape");
  return product;
}

export const dummyJsonCatalog: CatalogProvider = {
  id: "dummyjson",
  label: "DummyJSON",
  listProducts,
  getProduct,
};
