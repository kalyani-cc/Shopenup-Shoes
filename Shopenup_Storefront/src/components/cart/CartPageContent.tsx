"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  useCartWithSync,
  useDeleteLineItem,
  useUpdateLineItem,
} from "@/hooks/cart";
import { useAppContext } from "@/context/AppContext";
import { formatProductPrice, getLineItemVariantLabel } from "@/lib/util/product-helpers";
import PromoCodeForm from "@/components/cart/PromoCodeForm";
import CartAvailabilityCheck from "@/components/cart/CartAvailabilityCheck";
import QuantitySelector from "@/components/ui/QuantitySelector";
import StorePageShell from "@/components/layout/StorePageShell";

function CartPageShell({ children }: { children: React.ReactNode }) {
  return (
    <StorePageShell
      title="Shopping Cart"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cart" },
      ]}
      hideTitle
      className="cart-page"
    >
      {children}
    </StorePageShell>
  );
}

export default function CartPageContent() {
  const { pincode } = useAppContext();
  const { data: cart, isLoading } = useCartWithSync({ enabled: true });
  const { mutateAsync: updateLineItem, isPending: isUpdating } =
    useUpdateLineItem();
  const { mutateAsync: deleteLineItem, isPending: isDeleting } =
    useDeleteLineItem();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [availabilityMap, setAvailabilityMap] = useState<
    Record<string, { available: number; isAvailable: boolean }>
  >({});

  const items = cart?.items ?? [];

  const cartItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return dateA - dateB;
    });
  }, [items]);

  const resolvedQuantities = useMemo(() => {
    const next: Record<string, number> = { ...quantities };
    cartItems.forEach((item) => {
      if (next[item.id] === undefined) {
        next[item.id] = item.quantity;
      }
    });
    return next;
  }, [cartItems, quantities]);

  const subtotal =
    cart?.subtotal ??
    cartItems.reduce((sum, item) => {
      const unitPrice =
        item.unit_price ??
        item.variant?.calculated_price?.calculated_amount ??
        0;
      return sum + unitPrice * item.quantity;
    }, 0);

  const discountTotal = cart?.discount_total ?? 0;
  const orderTotal = Math.max(0, subtotal - discountTotal);

  const unavailableItems = useMemo(() => {
    if (!pincode || pincode.length !== 6) return [];

    return cartItems.filter((item) => {
      if (!item.variant_id) return false;
      const availability = availabilityMap[item.variant_id];
      return availability && !availability.isAvailable;
    });
  }, [availabilityMap, cartItems, pincode]);

  const canCheckout = unavailableItems.length === 0;

  const handleRemove = async (lineId: string) => {
    await deleteLineItem({
      lineId,
      itemsCount: cartItems.length,
    });
  };

  const handleQuantityChange = async (lineId: string, nextQuantity: number) => {
    const quantity = Math.max(1, nextQuantity);
    setQuantities((current) => ({
      ...current,
      [lineId]: quantity,
    }));
    await updateLineItem({ lineId, quantity });
  };

  if (isLoading) {
    return (
      <CartPageShell>
        <p className="pdp-status">Loading cart...</p>
      </CartPageShell>
    );
  }

  if (!cartItems.length) {
    return (
      <CartPageShell>
        <div className="cart-empty-state">
          <h1 className="cart-page-title">Your cart is empty</h1>
          <p className="cart-empty-text">
            Browse our collection and add items to your cart.
          </p>
          <Link href="/product" className="pdp-add-btn cart-empty-btn">
            Continue shopping
          </Link>
        </div>
      </CartPageShell>
    );
  }

  return (
    <CartPageShell>
      <CartAvailabilityCheck
        cartItems={cartItems}
        onAvailabilityData={setAvailabilityMap}
      />

      <h1 className="cart-page-title">Shopping Cart</h1>

      <div className="row g-4 g-xl-5 cart-page-layout">
        <div className="col-12 col-lg-7">
          <div className="cart-items-list">
            {cartItems.map((item) => {
              const title =
                item.product_title ||
                item.title ||
                item.variant?.product?.title ||
                "Product";
              const thumbnail =
                item.thumbnail ||
                item.variant?.product?.thumbnail ||
                "/images/modal-product.webp";
              const unitPrice =
                item.unit_price ??
                item.variant?.calculated_price?.calculated_amount ??
                0;
              const quantity = resolvedQuantities[item.id] ?? item.quantity;
              const lineTotal = unitPrice * quantity;
              const variantLabel = getLineItemVariantLabel(item);

              return (
                <article key={item.id} className="cart-item-card">
                  <div className="cart-item-thumb">
                    <Link href={`/products/${item.product_id}`}>
                      <Image
                        src={thumbnail}
                        alt={title}
                        width={140}
                        height={140}
                        className="cart-item-image"
                        unoptimized
                      />
                    </Link>
                  </div>

                  <div className="cart-item-body">
                    <div className="cart-item-head">
                      <Link
                        href={`/products/${item.product_id}`}
                        className="cart-item-title"
                      >
                        {title}
                      </Link>
                      <button
                        type="button"
                        className="cart-item-remove"
                        disabled={isDeleting}
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${title}`}
                      >
                        ×
                      </button>
                    </div>

                    {variantLabel ? (
                      <p className="cart-item-variant">{variantLabel}</p>
                    ) : null}

                    <p className="cart-item-unit-price">
                      {formatProductPrice(unitPrice)}
                    </p>

                    <div className="cart-item-actions-row">
                      <QuantitySelector
                        value={quantity}
                        size="compact"
                        readOnly
                        disabled={isUpdating}
                        decrementDisabled={quantity <= 1}
                        onChange={(nextQuantity) =>
                          handleQuantityChange(item.id, nextQuantity)
                        }
                      />

                      <span className="cart-item-line-total">
                        {formatProductPrice(lineTotal)}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {cart ? (
            <div className="cart-coupon-wrap">
              <PromoCodeForm cart={cart} layout="cart" />
            </div>
          ) : null}
        </div>

        <div className="col-12 col-lg-5">
          <aside className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>

            <dl className="cart-summary-rows">
              <div className="cart-summary-row">
                <dt>Subtotal</dt>
                <dd>{formatProductPrice(subtotal)}</dd>
              </div>
              {discountTotal > 0 ? (
                <div className="cart-summary-row is-discount">
                  <dt>Discount</dt>
                  <dd>-{formatProductPrice(discountTotal)}</dd>
                </div>
              ) : null}
              <div className="cart-summary-row is-total">
                <dt>Total</dt>
                <dd>{formatProductPrice(orderTotal)}</dd>
              </div>
            </dl>

            {!pincode || pincode.length !== 6 ? (
              <p className="pdp-pincode-note">
                Set your delivery pincode from the menu to verify availability
                before checkout.
              </p>
            ) : null}

            {unavailableItems.length > 0 ? (
              <div className="checkout-alert checkout-alert-danger">
                <p className="mb-2">
                  Some items are not available for delivery to pincode {pincode}.
                </p>
                <ul className="mb-0">
                  {unavailableItems.map((item) => (
                    <li key={item.id}>
                      {item.product_title || item.title || "Product"}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="cart-summary-actions">
              {canCheckout ? (
                <Link href="/product-checkout" className="pdp-add-btn cart-checkout-btn">
                  Proceed to checkout
                </Link>
              ) : (
                <span className="pdp-add-btn cart-checkout-btn is-disabled">
                  Proceed to checkout
                </span>
              )}
              <Link href="/product" className="pdp-view-cart-link">
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </CartPageShell>
  );
}
