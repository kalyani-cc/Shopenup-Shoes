"use client";

import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import { useRelatedProducts } from "@/hooks/useShopenupProducts";

type RelatedProductsSectionProps = {
  productId: string;
  categoryId?: string;
  categoryName?: string;
  limit?: number;
};

export default function RelatedProductsSection({
  productId,
  categoryId,
  categoryName,
  limit = 4,
}: RelatedProductsSectionProps) {
  const { products, loading, error } = useRelatedProducts(
    productId,
    categoryId,
    limit
  );

  if (!categoryId) {
    return null;
  }

  if (!loading && !error && products.length === 0) {
    return null;
  }

  return (
    <section className="related-products-section" aria-labelledby="related-products-title">
      <div className="container-fluid shop-page-container">
        <div className="related-products-header">
          <h2 id="related-products-title" className="related-products-title">
            Related Products
          </h2>
          <p className="related-products-subtitle">
            {categoryName
              ? `More from ${categoryName}`
              : "You may also like these products"}
          </p>
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          layout="related"
          emptyMessage="No related products found in this category."
        />

        {!loading && products.length > 0 ? (
          <div className="related-products-footer">
            <Link href="/product" className="related-products-view-all">
              View all products
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
