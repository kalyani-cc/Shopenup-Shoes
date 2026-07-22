"use client";

import { useEffect, useState } from "react";
import { productService, type ProductCategory } from "@/lib/shopenup/product";
import { useProducts } from "@/hooks/useShopenupProducts";
import ProductGrid from "./ProductGrid";
import StorePageShell from "@/components/layout/StorePageShell";

type CategoryProductsContentProps = {
  categoryId: string;
};

export default function CategoryProductsContent({
  categoryId,
}: CategoryProductsContentProps) {
  const [category, setCategory] = useState<ProductCategory | null>(null);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const { products, loading, error } = useProducts({
    category: categoryId,
    limit: 50,
  });

  useEffect(() => {
    let cancelled = false;

    productService
      .getCategory(categoryId)
      .then((data) => {
        if (!cancelled) setCategory(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setCategoryError(
            err instanceof Error ? err.message : "Failed to load category"
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  const title = category?.name || "Category";

  return (
<>
    {/* <StorePageShell
        title={title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/product" },
          { label: title },
        ]}
        hideTitle
        className="store-category-page"
      > */}
        {category?.description ? (
          <p className="store-panel-text">{category.description}</p>
        ) : null}
        {categoryError ? (
          <p className="text-danger mb-4">{categoryError}</p>
        ) : null}
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          emptyMessage="No products in this category yet."
        />
    {/* </StorePageShell> */}
    
  </>
  );
}
