"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import StorePageShell from "@/components/layout/StorePageShell";
import { getOrder } from "@/lib/shopenup/orders-client";
import { convertToLocale } from "@/lib/util/money";
import { formatOrderAddress } from "@/lib/util/order-helpers";

export default function OrderConfirmationContent() {
  const params = useParams();
  const orderId = params.orderId as string;

  const { data: order, isLoading, error } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    enabled: !!orderId,
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Order Confirmation" },
  ];

  if (isLoading) {
    return (
      <StorePageShell
        breadcrumbs={breadcrumbs}
        hideTitle
        className="store-order-confirmation-page"
      >
        <p className="pdp-status">Loading order...</p>
      </StorePageShell>
    );
  }

  if (error || !order) {
    return (
      <StorePageShell
        breadcrumbs={breadcrumbs}
        hideTitle
        className="store-order-confirmation-page"
      >
        <div className="store-order-confirmation-panel">
          <div className="store-order-confirmation-header">
            <h1 className="store-order-confirmation-title">Order not found</h1>
          </div>
          <div className="store-order-confirmation-actions">
            <Link href="/product" className="store-btn-primary">
              Continue shopping
            </Link>
          </div>
        </div>
      </StorePageShell>
    );
  }

  const formatAmount = (amount?: number | null) =>
    convertToLocale({
      amount: amount || 0,
      currency_code: order.currency_code || "inr",
      locale: "en-IN",
    });

  return (
    <StorePageShell
      breadcrumbs={breadcrumbs}
      hideTitle
      className="store-order-confirmation-page"
    >
      <div className="store-order-confirmation-panel">
        <div className="store-order-confirmation-header">
          <h1 className="store-order-confirmation-title">
            Thank you for your order!
          </h1>
          <p className="store-order-confirmation-id">Order #{order.id}</p>
        </div>

        <div className="store-order-confirmation-addresses">
          <div className="store-order-confirmation-address-card">
            <h2>Shipping Address</h2>
            <address>{formatOrderAddress(order.shipping_address)}</address>
          </div>
          <div className="store-order-confirmation-address-card">
            <h2>Billing Address</h2>
            <address>{formatOrderAddress(order.billing_address)}</address>
          </div>
        </div>

        <div className="store-order-confirmation-table-wrap">
          <table className="store-order-confirmation-table">
            <tbody>
              {order.items?.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.title} × {item.quantity}
                  </td>
                  <td className="text-end">
                    {formatAmount((item.unit_price || 0) * item.quantity)}
                  </td>
                </tr>
              ))}
              <tr>
                <th>Total</th>
                <td className="text-end">{formatAmount(order.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="store-order-confirmation-actions">
          <Link href="/product" className="store-btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    </StorePageShell>
  );
}
