"use client";

import Image from "next/image";
import {
  formatProductPrice,
  getLineItemVariantLabel,
} from "@/lib/util/product-helpers";
import { convertToLocale } from "@/lib/util/money";
import type { HttpTypes } from "@shopenup/types";

type CheckoutOrderSummaryProps = {
  cart: HttpTypes.StoreCart;
};

export default function CheckoutOrderSummary({ cart }: CheckoutOrderSummaryProps) {
  const items = cart.items ?? [];
  const currencyCode = cart.currency_code || "inr";

  const formatAmount = (amount?: number | null) => {
    if (amount == null) {
      return formatProductPrice(0);
    }

    return convertToLocale({
      amount,
      currency_code: currencyCode,
      locale: "en-IN",
    });
  };

  return (
    <aside className="cart-summary checkout-order-summary">
      <h2 className="cart-summary-title">Your order</h2>

      <ul className="checkout-order-items">
        {items.map((item) => {
          const unitPrice = item.unit_price ?? 0;
          const lineTotal = unitPrice * item.quantity;
          const title =
            item.product_title ||
            item.title ||
            item.variant?.product?.title ||
            "Product";
          const thumbnail =
            item.thumbnail ||
            item.variant?.product?.thumbnail ||
            "/images/modal-product.webp";
          const variantLabel = getLineItemVariantLabel(item);

          return (
            <li key={item.id} className="checkout-order-item">
              <div className="checkout-order-item-main">
                <div className="checkout-order-item-thumb">
                  <Image
                    src={thumbnail}
                    alt={title}
                    width={64}
                    height={64}
                    className="checkout-order-item-image"
                    unoptimized
                  />
                </div>
                <div className="checkout-order-item-info">
                  <span className="checkout-order-item-name">
                    {title}
                    <span className="checkout-order-item-qty">
                      {" "}
                      × {item.quantity}
                    </span>
                  </span>
                  {variantLabel ? (
                    <span className="checkout-order-item-variant">
                      {variantLabel}
                    </span>
                  ) : null}
                </div>
              </div>
              <span className="checkout-order-item-price">
                {formatAmount(lineTotal)}
              </span>
            </li>
          );
        })}
      </ul>

      <dl className="cart-summary-rows">
        <div className="cart-summary-row">
          <dt>Subtotal</dt>
          <dd>{formatAmount(cart.subtotal)}</dd>
        </div>
        {cart.shipping_total != null && cart.shipping_total > 0 ? (
          <div className="cart-summary-row">
            <dt>Shipping</dt>
            <dd>{formatAmount(cart.shipping_total)}</dd>
          </div>
        ) : null}
        {cart.tax_total != null && cart.tax_total > 0 ? (
          <div className="cart-summary-row">
            <dt>Tax</dt>
            <dd>{formatAmount(cart.tax_total)}</dd>
          </div>
        ) : null}
        {cart.discount_total != null && cart.discount_total > 0 ? (
          <div className="cart-summary-row is-discount">
            <dt>Discount</dt>
            <dd>-{formatAmount(cart.discount_total)}</dd>
          </div>
        ) : null}
        <div className="cart-summary-row is-total">
          <dt>Total</dt>
          <dd>{formatAmount(cart.total)}</dd>
        </div>
      </dl>
    </aside>
  );
}
