"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { useWishlist } from "@/hooks/useWishlist";
import { useAddToCart } from "@/hooks/useAddToCart";
import { formatProductPrice } from "@/lib/util/product-helpers";
import StorePageShell from "@/components/layout/StorePageShell";

export default function WishlistPageContent() {
  const { isLoggedIn } = useAppContext();
  const { items, isLoading, removeFromWishlist, isUpdating } = useWishlist();
  const { addToCart, isAdding } = useAddToCart();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Wishlist" },
  ];

  if (!isLoggedIn) {
    return (
      <StorePageShell
        title="Wishlist"
        breadcrumbs={breadcrumbItems}
        hideTitle
        className="store-wishlist-page"
      >
        <div className="store-empty-state">
          <p className="store-panel-text">
            Please login to view and manage your saved products.
          </p>
          <Link href="/account-login" className="store-btn-primary">
            Login
          </Link>
        </div>
      </StorePageShell>
    );
  }

  if (isLoading) {
    return (
      <StorePageShell
        title="Wishlist"
        breadcrumbs={breadcrumbItems}
        hideTitle
        className="store-wishlist-page"
      >
        <p className="pdp-status">Loading wishlist...</p>
      </StorePageShell>
    );
  }

  if (!items.length) {
    return (
      <StorePageShell
        title="Wishlist"
        breadcrumbs={breadcrumbItems}
        hideTitle
        className="store-wishlist-page"
      >
        <div className="store-empty-state">
          <h2 className="store-panel-title">Your wishlist is empty</h2>
          <p className="store-panel-text">
            Save products you love and come back to them anytime.
          </p>
          <Link href="/product" className="store-btn-primary">
            Continue shopping
          </Link>
        </div>
      </StorePageShell>
    );
  }

  const handleRemove = async (wishlistItemId: string) => {
    setRemovingId(wishlistItemId);
    await removeFromWishlist(wishlistItemId);
    setRemovingId(null);
  };

  const handleAddToCart = async (item: (typeof items)[number]) => {
    if (!item.inStock) {
      return;
    }

    await addToCart({
      variantId: item.variantId,
      quantity: 1,
      productId: item.productId,
    });
  };

  return (
    <StorePageShell
      title="Wishlist"
      breadcrumbs={breadcrumbItems}
      hideTitle
      className="store-wishlist-page"
    >
      <div className="shopping-wishlist-form table-responsive">
        <table className="table text-center store-wishlist-table">
          <thead>
            <tr>
              <th className="product-remove" aria-label="Remove" />
              <th className="product-thumbnail" aria-label="Product image" />
              <th className="product-name">Product name</th>
              <th className="product-price">Unit price</th>
              <th className="product-stock-status">Stock status</th>
              <th className="product-add-to-cart">Add to cart</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.wishlistItemId} className="tbody-item">
                <td className="product-remove">
                  <button
                    type="button"
                    className="remove"
                    aria-label={`Remove ${item.title} from wishlist`}
                    disabled={isUpdating || removingId === item.wishlistItemId}
                    onClick={() => handleRemove(item.wishlistItemId)}
                  >
                    ×
                  </button>
                </td>
                <td className="product-thumbnail">
                  <div className="thumb">
                    <Link href={`/products/${item.productId}`}>
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        width={68}
                        height={68}
                        className="store-wishlist-image"
                        unoptimized
                      />
                    </Link>
                  </div>
                </td>
                <td className="product-name">
                  <Link href={`/products/${item.productId}`} className="title">
                    {item.title}
                  </Link>
                </td>
                <td className="product-price">
                  <span className="price">{formatProductPrice(item.price)}</span>
                </td>
                <td className="product-stock-status">
                  <span
                    className={
                      item.inStock ? "wishlist-in-stock" : "wishlist-out-of-stock"
                    }
                  >
                    {item.inStock ? "In stock" : "Out of stock"}
                  </span>
                </td>
                <td className="product-add-to-cart">
                  <button
                    type="button"
                    className="btn-shop-cart"
                    disabled={!item.inStock || isAdding(item.productId)}
                    onClick={() => handleAddToCart(item)}
                  >
                    {isAdding(item.productId) ? "Adding..." : "Add to cart"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StorePageShell>
  );
}
