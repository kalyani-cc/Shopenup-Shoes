"use client";

import type { ProductCollection } from "@/lib/shopenup/product";

type CollectionProductGridProps = {
  collection: ProductCollection;
};

export default function CollectionProductGrid({
  collection,
}: CollectionProductGridProps) {
  // FETCH ALL PRODUCTS USING collection.id HERE

  return (
    <div>
      <h3 className="mb-6 text-xl font-bold uppercase">
        {collection.title}
      </h3>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {/* products.slice(0, 8).map(...) */}
      </div>
    </div>
  );
}