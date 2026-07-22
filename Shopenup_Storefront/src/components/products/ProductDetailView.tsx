"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useProduct } from "@/hooks/useShopenupProducts";
import { useAddToCart } from "@/hooks/useAddToCart";
import { useAppContext } from "@/context/AppContext";
import WishlistButton from "@/components/wishlist/WishlistButton";
import QuantitySelector from "@/components/ui/QuantitySelector";
import RelatedProductsSection from "@/components/products/RelatedProductsSection";
import ProductReviewsSection from "@/components/products/ProductReviewsSection";
import ProductAvailabilityCheck from "@/components/products/ProductAvailabilityCheck";
import ProductVariantSelector from "@/components/products/ProductVariantSelector";
import ProductRatingStars, {
  formatReviewCount,
} from "@/components/products/ProductRatingStars";
import { useProductRating } from "@/hooks/useProductRating";
import {
  findVariantByOptions,
  formatProductPrice,
  getInitialVariantOptions,
  getProductImageUrls,
} from "@/lib/util/product-helpers";
import Breadcrumb from "@/components/layout/Breadcrumb";

type ProductDetailViewProps = {
  productId: string;
};

export default function ProductDetailView({ productId }: ProductDetailViewProps) {
  const { product, loading, error } = useProduct(productId);
  const { rating, reviewCount, loading: ratingLoading } =
    useProductRating(productId);
  const { addToCart, isAdding } = useAddToCart();
  const { pincode } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    {}
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isAvailableForPincode, setIsAvailableForPincode] = useState(false);
  const [availableQuantity, setAvailableQuantity] = useState(9999);

  const handleAvailabilityChange = useCallback((isAvailable: boolean) => {
    setIsAvailableForPincode(isAvailable);
  }, []);

  const handleQuantityChange = useCallback((quantity: number) => {
    setAvailableQuantity(quantity);
  }, []);

  useEffect(() => {
    if (product) {
      setSelectedOptions(getInitialVariantOptions(product));
      setSelectedImageIndex(0);
    }
  }, [product]);

  const productImages = useMemo(
    () => (product ? getProductImageUrls(product) : []),
    [product]
  );

  const activeImageUrl =
    productImages[selectedImageIndex] ?? productImages[0] ?? "";

  const selectedVariant = useMemo(() => {
    if (!product?.variants?.length) {
      return undefined;
    }

    if (product.variants.length === 1) {
      return product.variants[0];
    }

    return findVariantByOptions(product.variants, selectedOptions);
  }, [product, selectedOptions]);

  useEffect(() => {
    setQuantity(1);
  }, [selectedVariant?.id]);

  const handleOptionChange = (optionId: string, value: string) => {
    setSelectedOptions((current) => {
      if (current[optionId] === value) {
        const next = { ...current };
        delete next[optionId];
        return next;
      }

      return {
        ...current,
        [optionId]: value,
      };
    });
  };

  if (loading) {
    return (
      <>
       
        <section className="pdp-page">
          <div className="container-fluid shop-page-container">
            <p className="pdp-status">Loading product...</p>
          </div>
        </section>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        {/* <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/product" },
            { label: "Product" },
          ]}
        /> */}
        <section className="pdp-page">
          <div className="container-fluid shop-page-container">
            <p className="pdp-status text-danger">{error || "Product not found."}</p>
            <Link href="/product" className="btn mt-4">
              Back to shop
            </Link>
          </div>
        </section>
      </>
    );
  }

  const imageUrl = activeImageUrl;
  const variantId = selectedVariant?.id;
  const displayPrice = selectedVariant?.price ?? product.price;
  const displayOriginalPrice =
    selectedVariant?.originalPrice ?? product.originalPrice;
  const hasDiscount =
    displayOriginalPrice != null && displayOriginalPrice > displayPrice;
  const hasPincode = !!pincode && pincode.length === 6;
  const hasMultipleVariants = (product.variants?.length ?? 0) > 1;
  const requiresVariantSelection =
    hasMultipleVariants && product.options?.some((option) => {
      const values = (option.values ?? []).filter(
        (value) =>
          value.value &&
          value.value.trim().toLowerCase() !== "default option value"
      );

      return values.length > 1 && !selectedOptions[option.id];
    });
  const showOutOfStock = hasPincode
    ? !!variantId && !requiresVariantSelection && !isAvailableForPincode
    : !product.inStock;

  const canAddToCart =
    !!variantId &&
    !requiresVariantSelection &&
    hasPincode &&
    isAvailableForPincode &&
    !isAdding(product.id);

  const handleAddToCart = async () => {
    if (!variantId || !canAddToCart) {
      return;
    }

    await addToCart({
      variantId,
      quantity: Math.min(quantity, availableQuantity),
      productId: product.id,
    });
  };

  return (
    <>
      {/* <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/product" },
          { label: product.title },
        ]}
      /> */}
      <section className="pdp-page">
        <div className="container-fluid shop-page-container">
          <div className="row g-4 g-xl-5 pdp-main">
                <div className="col-12 col-lg-6">
                  <div className="pdp-gallery">
                    {showOutOfStock ? (
                      <span className="pdp-badge">Out of stock</span>
                    ) : hasDiscount ? (
                      <span className="pdp-badge">Sale</span>
                    ) : null}

                    <div className="pdp-main-image">
                      <Image
                        src={imageUrl}
                        alt={product.title}
                        width={700}
                        height={700}
                        className="pdp-image"
                        unoptimized
                        priority
                      />
                    </div>

                    {productImages.length > 1 ? (
                      <div className="pdp-thumbnails">
                        {productImages.map((img, index) => (
                          <button
                            key={`${img}-${index}`}
                            type="button"
                            className={`pdp-thumb${
                              selectedImageIndex === index ? " active" : ""
                            }`}
                            onClick={() => setSelectedImageIndex(index)}
                            aria-label={`View product image ${index + 1}`}
                            aria-pressed={selectedImageIndex === index}
                          >
                            <Image
                              src={img}
                              alt={`${product.title} ${index + 1}`}
                              width={100}
                              height={100}
                              className="pdp-thumb-image"
                              unoptimized
                            />
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

            <div className="col-12 col-lg-6">
              <div className="pdp-info">
                {product.categoryName ? (
                  <p className="pdp-category">{product.categoryName}</p>
                ) : null}

                <h1 className="pdp-title">{product.title}</h1>

                {!ratingLoading ? (
                  <div className="pdp-rating">
                    <ProductRatingStars
                      rating={rating}
                      wrapperClassName="pdp-stars"
                    />
                    <button
                      type="button"
                      className="pdp-review-link"
                      onClick={() => {
                        document
                          .getElementById("product-reviews")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      {reviewCount > 0
                        ? formatReviewCount(reviewCount)
                        : "No reviews yet"}
                    </button>
                  </div>
                ) : null}

                <div className="pdp-price-block">
                  <span className="pdp-price">
                    {formatProductPrice(displayPrice)}
                  </span>
                  {hasDiscount ? (
                    <span className="pdp-price-old">
                      {formatProductPrice(displayOriginalPrice!)}
                    </span>
                  ) : null}
                </div>

                {product.description ? (
                  <div
                    className="pdp-description"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                ) : null}

                {product.options && product.variants ? (
                  <ProductVariantSelector
                    options={product.options}
                    variants={product.variants}
                    selectedOptions={selectedOptions}
                    onOptionChange={handleOptionChange}
                  />
                ) : null}

                <div className="pdp-quantity-wrap">
                  <span className="pdp-quantity-label">Quantity</span>
                  <QuantitySelector
                    value={quantity}
                    max={
                      pincode && pincode.length === 6
                        ? availableQuantity
                        : undefined
                    }
                    onChange={setQuantity}
                  />
                </div>

                <div className="pdp-actions">
                  <WishlistButton
                    productId={product.id}
                    variantId={variantId}
                    className="pdp-wishlist-btn"
                    activeClassName="is-active"
                  />
                  <button
                    type="button"
                    className="pdp-add-btn"
                    disabled={!canAddToCart}
                    onClick={handleAddToCart}
                  >
                    {requiresVariantSelection
                      ? "Select options"
                      : isAdding(product.id)
                        ? "Adding..."
                        : "Add to cart"}
                  </button>
                </div>

                {variantId ? (
                  <ProductAvailabilityCheck
                    key={variantId}
                    variantIds={[variantId]}
                    cartQuantity={0}
                    layout="detail"
                    onAvailabilityChange={handleAvailabilityChange}
                    onQuantityChange={handleQuantityChange}
                  />
                ) : null}

                {!hasPincode ? (
                  <p className="pdp-pincode-note">
                    Set your delivery pincode from the menu to check availability.
                  </p>
                ) : null}

                {showOutOfStock ? (
                  <p className="pdp-stock-note">
                    {hasPincode
                      ? "Out of stock in your area."
                      : "This product is out of stock."}
                  </p>
                ) : null}

                <Link href="/product-cart" className="pdp-view-cart-link">
                  View cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductReviewsSection productId={product.id} />

      <RelatedProductsSection
        productId={product.id}
        categoryId={product.categoryId}
        categoryName={product.categoryName}
      />
    </>
  );
}
