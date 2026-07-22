"use client";

import { useRef } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useShopCollectionSpotlights } from "@/hooks/useShopenupProducts";
import {
  buildProductListingUrl,
  parseProductListingParams,
} from "@/lib/util/product-listing-url";
import { getProductImageUrl } from "@/lib/util/product-helpers";

const PLACEHOLDER_IMAGE = "/images/modal-product.webp";

export default function ShopCollectionsStrip() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = parseProductListingParams(searchParams);
  const trackRef = useRef<HTMLDivElement>(null);
  const { collections, loading, error } = useShopCollectionSpotlights();

  const scrollTrack = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const amount = Math.max(track.clientWidth * 0.75, 280);
    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handleCollectionSelect = (collectionId: string) => {
    const isActive = filters.collection === collectionId;

    router.push(
      buildProductListingUrl(filters, {
        collection: isActive ? undefined : collectionId,
        category: undefined,
      }),
      { scroll: false }
    );
  };

  if (loading) {
    return (
      <div className="shop-collections-strip shop-collections-strip--loading">
        <p>Loading collections...</p>
      </div>
    );
  }

  if (error || !collections.length) {
    return null;
  }

  return (
    <section className="shop-collections-strip" aria-label="Shop collections">
      <button
        type="button"
        className="shop-collections-nav shop-collections-nav-prev"
        onClick={() => scrollTrack("prev")}
        aria-label="Previous collections"
      >
        <i className="fa fa-angle-left" aria-hidden="true" />
      </button>

      <div className="shop-collections-track-wrap">
        <div className="shop-collections-track" ref={trackRef}>
          {collections.map((collection) => {
            const isActive = filters.collection === collection.id;
            const imageUrl = collection.spotlightProduct
              ? getProductImageUrl(collection.spotlightProduct)
              : PLACEHOLDER_IMAGE;

            return (
              <button
                key={collection.id}
                type="button"
                className={`shop-collection-card${
                  isActive ? " is-active" : ""
                }`}
                onClick={() => handleCollectionSelect(collection.id)}
                aria-pressed={isActive}
              >
                <div className="shop-collection-image">
                  <Image
                    src={imageUrl}
                    alt={collection.title}
                    fill
                    sizes="160px"
                    className="shop-collection-image-media"
                    unoptimized
                  />
                </div>
                <h3 className="shop-collection-title">{collection.title}</h3>
                <p className="shop-collection-count">
                  {collection.productCount}{" "}
                  {collection.productCount === 1 ? "Product" : "Products"}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="shop-collections-nav shop-collections-nav-next"
        onClick={() => scrollTrack("next")}
        aria-label="Next collections"
      >
        <i className="fa fa-angle-right" aria-hidden="true" />
      </button>
    </section>
  );
}
