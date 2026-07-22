import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import OrderConfirmationContent from "@/components/checkout/OrderConfirmationContent";

export const metadata: Metadata = {
  title: "Order Confirmation",
};

export default function OrderConfirmationPage() {
  return (
    <SiteLayout activePath="/product-checkout">
      <OrderConfirmationContent />
    </SiteLayout>
  );
}