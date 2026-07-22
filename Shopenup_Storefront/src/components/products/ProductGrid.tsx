"use client";

import { useMemo } from "react";
import type { Product } from "@/lib/shopenup/product";
import { useProductRatings } from "@/hooks/useProductRatings";
import ProductCard from "./ProductCard";
import type { ShopGridView } from "./ShopProductToolbar";

type ProductGridProps = {
  products: Product[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  layout?: "default" | "sidebar" | "related" | "shop";
  gridView?: ShopGridView;
};

function getShopColumnClass(gridView: ShopGridView) {
  switch (gridView) {
    case "grid-2":
      return "col-12 col-sm-6 mb-4";
    case "grid-4":
      return "col-6 col-md-4 col-xl-3 mb-4";
    case "grid-3":
    default:
      return "col-6 col-md-4 mb-4";
  }
}

export default function ProductGrid({
  products,
  loading,
  error,
  emptyMessage = "No products found.",
  layout = "default",
  gridView = "grid-3",
}: ProductGridProps) {
  const productIds = useMemo(() => products.map((product) => product.id), [products]);
  const ratings = useProductRatings(productIds);
  const isShopLayout = layout === "shop";
  const isSidebarLayout = layout === "sidebar";
  const isRelatedLayout = layout === "related";
  const useShopCard = isShopLayout || isRelatedLayout;

  const columnClass = useShopCard
    ? isRelatedLayout
      ? "col-6 col-md-4 col-xl-3 mb-4"
      : getShopColumnClass(gridView)
    : isSidebarLayout
      ? "col-6 col-md-4 col-lg-4 mb-4 mb-sm-6"
      : "col-6 col-lg-4 mb-4 mb-sm-8";

  const rowClass = useShopCard
    ? "row shop-product-grid g-4"
    : isSidebarLayout
      ? "row g-3 g-sm-6"
      : "row mb-n4 mb-sm-n10 g-3 g-sm-6";

  if (loading) {
    return (
      <div className="shop-grid-status">
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shop-grid-status">
        <p className="text-danger">{error}</p>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="shop-grid-status">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={rowClass}>
      {products.map((product) => {
        const ratingData = ratings[product.id];
        const enrichedProduct: Product = {
          ...product,
          rating: ratingData?.rating ?? product.rating ?? 0,
          reviewCount:
            ratingData?.reviewCount ??
            product.reviewCount ??
            product.review_count ??
            0,
        };

        return (
          <div key={product.id} className={columnClass}>
            <ProductCard
              product={enrichedProduct}
              variant={
                useShopCard
                  ? "shop"
                  : isSidebarLayout
                    ? "sidebar"
                    : "default"
              }
            />
          </div>
        );
      })}
    </div>
  );
}
