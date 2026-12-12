import type { Product } from "../services/catalog";
import { ProductCard, ProductCardSkeleton } from "./ProductCard";

type Props = {
  products: Product[];
  loading: boolean;
  skeletonCount?: number;
};

export function ProductGrid({ products, loading, skeletonCount = 12 }: Props) {
  return (
    <ul
      aria-busy={loading}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
    >
      {loading
        ? Array.from({ length: skeletonCount }, (_, index) => (
            <li key={`skeleton-${index}`}>
              <ProductCardSkeleton />
            </li>
          ))
        : products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
    </ul>
  );
}
