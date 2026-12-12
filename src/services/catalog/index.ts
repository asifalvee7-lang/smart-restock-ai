import { dummyJsonCatalog } from "./dummyjson";
import type { CatalogProvider } from "./types";

/**
 * The single data entry point for the storefront.
 *
 * To change the data provider later, implement `CatalogProvider` in a new file
 * (for example `shopify.ts`, `supabase.ts`) and swap the line below. Nothing in
 * the UI imports a concrete provider.
 */
export const catalog: CatalogProvider = dummyJsonCatalog;

export { CatalogError, dummyJsonCatalog } from "./dummyjson";
export type { CatalogProvider, Product } from "./types";
