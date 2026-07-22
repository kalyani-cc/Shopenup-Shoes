"use client";

import { useEffect, useState } from "react";
import {
  productService,
  type ProductCollection,
} from "@/lib/shopenup/product";
import { useProducts } from "@/hooks/useShopenupProducts";
import ProductGrid from "./ProductGrid";
import StorePageShell from "@/components/layout/StorePageShell";

type CollectionProductsContentProps = {
  collectionId: string;
};

export default function CollectionProductsContent({
  collectionId,
}: CollectionProductsContentProps) {
  const [collection, setCollection] = useState<ProductCollection | null>(null);
  const [collectionError, setCollectionError] = useState<string | null>(null);
  const { products, loading, error } = useProducts({
    collection: collectionId,
    limit: 50,
  });

  useEffect(() => {
    let cancelled = false;

    productService
      .getCollection(collectionId)
      .then((data) => {
        if (!cancelled) setCollection(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setCollectionError(
            err instanceof Error ? err.message : "Failed to load collection"
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [collectionId]);

  const title = collection?.title || "Collection";

  return (
    <StorePageShell
      title={title}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Shop", href: "/product" },
        { label: title },
      ]}
      hideTitle
      className="store-category-page"
    >
      {collection?.description ? (
        <p className="store-panel-text">{collection.description}</p>
      ) : null}
      {collectionError ? (
        <p className="text-danger mb-4">{collectionError}</p>
      ) : null}
      <ProductGrid
        products={products}
        loading={loading}
        error={error}
        emptyMessage="No products in this collection yet."
      />
    </StorePageShell>
  );
}
