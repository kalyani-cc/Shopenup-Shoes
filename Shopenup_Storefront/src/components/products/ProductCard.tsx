"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/shopenup/product";
import {
  formatProductPrice,
  getProductImageUrl,
  getProductVariantId,
} from "@/lib/util/product-helpers";
import { useAddToCart } from "@/hooks/useAddToCart";
import WishlistButton from "@/components/wishlist/WishlistButton";
import ProductRatingStars, {
  formatReviewCount,
} from "@/components/products/ProductRatingStars";

type ProductCardProps = {
  product: Product;
  variant?: "default" | "sidebar" | "related" | "shop";
};

export default function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  const { addToCart, isAdding } = useAddToCart();
  const imageUrl = getProductImageUrl(product);
  const variantId = getProductVariantId(product);
  const adding = isAdding(product.id);
  const hasDiscount =
    product.originalPrice != null && product.originalPrice > product.price;
  const rating = product.rating ?? 0;
  const reviewCount = product.reviewCount ?? product.review_count ?? 0;

  const handleAddToCart = async () => {
    if (!variantId) {
      return;
    }

    await addToCart({
      variantId,
      quantity: 1,
      productId: product.id,
    });
  };

  return (
    <div
      className={
        variant === "shop"
          ? "product-item product-shop-item"
          : variant === "sidebar"
            ? "product-item product-st3-item"
            : variant === "related"
              ? "product-item product-related-item"
              : "product-item"
      }
    >
      <div className="product-thumb">
        <Link
          href={`/products/${product.id}`}
          className="d-block product-thumb-link"
        >
          <Image
            src={imageUrl}
            alt={product.title}
            width={200}
            height={200}
            className="product-card-image"
            unoptimized
          />
        </Link>

        {variant !== "shop" && !product.inStock ? (
          <span className="flag-new">Out of stock</span>
        ) : hasDiscount ? (
          <span className="flag-new">sale</span>
        ) : null}

        <div className="product-action">
          <Link
            href={`/products/${product.id}`}
            className="product-action-btn action-btn-quick-view text-center"
          >
            <i className="fa fa-expand" />
          </Link>

          <button
            type="button"
            className="product-action-btn action-btn-cart"
            disabled={!variantId || !product.inStock || adding}
            onClick={handleAddToCart}
          >
            <span>{adding ? "Adding..." : "Add to cart"}</span>
          </button>

          <WishlistButton productId={product.id} variantId={variantId} />
        </div>
      </div>

      <div className="product-info">
        <h4 className="title">
          <Link href={`/products/${product.id}`}>{product.title}</Link>
        </h4>

        <div className="product-rating">
          <ProductRatingStars rating={rating} />
          {variant !== "shop" ? (
            <div className="reviews">
              {formatReviewCount(reviewCount)}
            </div>
          ) : null}
        </div>

        <div className="prices">
          <span className="price">
            {formatProductPrice(product.price)}
          </span>

          {hasDiscount && (
            <span className="price-old">
              {formatProductPrice(product.originalPrice!)}
            </span>
          )}
        </div>
      </div>

      <div className="product-action-bottom product-mobile-actions">
        <button
          type="button"
          className="product-action-btn action-btn-cart-icon"
          disabled={!variantId || !product.inStock || adding}
          onClick={handleAddToCart}
          aria-label={adding ? "Adding to cart" : "Add to cart"}
        >
          <i
            className={adding ? "fa fa-spinner fa-spin" : "fa fa-shopping-bag"}
            aria-hidden="true"
          />
        </button>

        <WishlistButton productId={product.id} variantId={variantId} />
      </div>
    </div>
  );
}
