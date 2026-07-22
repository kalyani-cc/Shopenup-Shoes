import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import ProductCartContent from "@/components/pages/ProductCartContent";

export const metadata: Metadata = {
  title: "Cart | Shopenup Shoes",
};

export default function ProductCartPage() {
  return (
    <SiteLayout activePath="/product-cart">
      <ProductCartContent />
    </SiteLayout>
  );
}
