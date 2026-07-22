import type { Metadata } from "next";
import { Suspense } from "react";
import SiteLayout from "@/components/layout/SiteLayout";
import ProductCheckoutContent from "@/components/pages/ProductCheckoutContent";

export const metadata: Metadata = {
  title: "Checkout | Shopenup Shoes",
};

export default function ProductCheckoutPage() {
  return (
    <SiteLayout activePath="/product-checkout">
      <Suspense
        fallback={
          <section className="pdp-page store-page">
            <div className="container-fluid shop-page-container">
              <p className="pdp-status">Loading checkout...</p>
            </div>
          </section>
        }
      >
        <ProductCheckoutContent />
      </Suspense>
    </SiteLayout>
  );
}
