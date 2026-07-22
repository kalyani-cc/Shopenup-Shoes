"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCartWithSync } from "@/hooks/cart";
import { getCheckoutStep } from "@/lib/checkout/getCheckoutStep";
import StorePageShell from "@/components/layout/StorePageShell";
import PaymentWrapper from "./PaymentWrapper";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutDiscountCode from "./CheckoutDiscountCode";
import CheckoutProgress from "./CheckoutProgress";
import EmailStep from "./steps/EmailStep";
import AddressStep from "./steps/AddressStep";
import ShippingStep from "./steps/ShippingStep";
import PaymentStep from "./steps/PaymentStep";
import ReviewStep from "./steps/ReviewStep";

export default function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: cart, isLoading, error } = useCartWithSync({ enabled: true });

  const step = searchParams.get("step") || undefined;
  const currentStep = step || (cart ? getCheckoutStep(cart) : "email");

  useEffect(() => {
    if (!cart || step) {
      return;
    }

    router.replace(`/product-checkout?step=${getCheckoutStep(cart)}`, {
      scroll: false,
    });
  }, [cart, step, router]);

  const checkoutBreadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Checkout" },
  ];

  if (isLoading) {
    return (
      <StorePageShell
        title="Checkout"
        breadcrumbs={checkoutBreadcrumbs}
        hideTitle
      >
        <p className="pdp-status">Loading checkout...</p>
      </StorePageShell>
    );
  }

  if (error) {
    return (
      <StorePageShell
        title="Checkout"
        breadcrumbs={checkoutBreadcrumbs}
        hideTitle
      >
        <div className="store-empty-state">
          <p className="text-danger">Failed to load checkout.</p>
          <Link href="/product-cart" className="store-btn-primary">
            Back to cart
          </Link>
        </div>
      </StorePageShell>
    );
  }

  if (!cart?.items?.length) {
    return (
      <StorePageShell
        title="Checkout"
        breadcrumbs={checkoutBreadcrumbs}
        hideTitle
      >
        <div className="store-empty-state">
          <h2 className="store-panel-title">Your cart is empty</h2>
          <Link href="/product" className="store-btn-primary">
            Continue shopping
          </Link>
        </div>
      </StorePageShell>
    );
  }

  return (
    <StorePageShell
      title="Checkout"
      breadcrumbs={checkoutBreadcrumbs}
      hideTitle
      className="store-checkout-page"
    >
      <CheckoutProgress currentStep={currentStep} />

      <div className="row g-4 g-xl-5 store-checkout-layout">
        <div className="col-12 col-lg-7">
          <div className="checkout-page-coupon-wrap">
            <CheckoutDiscountCode cart={cart} />
          </div>

          <div className="store-checkout-steps billing-form-wrap">
            <PaymentWrapper cart={cart}>
              <EmailStep cart={cart} currentStep={currentStep} />
              {cart.email ? (
                <AddressStep cart={cart} currentStep={currentStep} />
              ) : null}
              {cart.shipping_address?.address_1 ? (
                <ShippingStep cart={cart} currentStep={currentStep} />
              ) : null}
              {cart.shipping_methods?.length ? (
                <PaymentStep cart={cart} currentStep={currentStep} />
              ) : null}
              {cart.payment_collection ? (
                <ReviewStep cart={cart} currentStep={currentStep} />
              ) : null}
            </PaymentWrapper>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="checkout-summary-sticky">
            <CheckoutOrderSummary cart={cart} />
          </div>
        </div>
      </div>
    </StorePageShell>
  );
}
