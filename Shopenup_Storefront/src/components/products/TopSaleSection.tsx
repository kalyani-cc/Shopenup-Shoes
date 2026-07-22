"use client";

import { useCollections } from "@/hooks/useShopenupProducts";
import ProductCard from "@/components/products/ProductCard";
import { Link } from "react-aria-components";


const PRODUCTS_PER_COLLECTION = 2;

type CollectionItem = {
  id: string;
  title: string;
  products: any[];
};

function CollectionProducts({
  collection,
}: {
  collection: CollectionItem;
}) {
  const visibleProducts = collection.products.slice(
    0,
    PRODUCTS_PER_COLLECTION
  );

  return (
    <div className="top-sale-collection">
      <h3 className="top-sale-collection-title">
        {collection.title}
      </h3>

      <div className="top-sale-products">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="top-sale-product-card"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TopSaleSection() {
  const { collections, loading, error } = useCollections();

  const fourCollections = collections.slice(0, 4);

  if (loading) {
    return <p className="py-10 text-center">Loading collections...</p>;
  }

  if (error) {
    return <p className="py-10 text-center">{error}</p>;
  }

  if (!fourCollections.length) {
    return null;
  }

  return (
    <section className="top-sale-section">
      <div className="container-fluid shop-page-container">
        <div className="top-sale-heading">
          <h2>RECOMMENDED FOR YOU</h2>
        </div>

        <div className="top-sale-collections-grid">
          {fourCollections.map((collection) => (
            <CollectionProducts
              key={collection.id}
              collection={collection}
            />
          ))}
        </div>

        <div className="flex justify-center items-center mt-14">
          <a href="/product" className="bg-transparent border-transparent">
            <button className="btn view-all-products">View All Products</button>
          </a>
        </div>
      </div>
    </section>
  );
}