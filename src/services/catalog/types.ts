/**
 * The store's own product shape. Nothing outside this folder knows about DummyJSON
 * field names, so a different data provider only has to return this shape.
 */
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  categoryLabel: string;
  brand: string | null;
  rating: number;
  images: string[];
  thumbnail: string;
  stock: number;
  discountPercentage: number;
  availability: string;
  sku: string;
  shippingInformation: string;
  returnPolicy: string;
};

export type CatalogProvider = {
  /** Identifier shown in the UI footer, for example "dummyjson". */
  id: string;
  /** Human label of the data source. */
  label: string;
  /** Every product the provider can list. */
  listProducts(signal?: AbortSignal): Promise<Product[]>;
  /** One product, or a "not-found" CatalogError. */
  getProduct(id: number, signal?: AbortSignal): Promise<Product>;
};
