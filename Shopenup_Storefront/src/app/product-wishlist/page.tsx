import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import ProductWishlistContent from "@/components/pages/ProductWishlistContent";

export const metadata: Metadata = {
  title: "Wishlist | Shopenup Shoes",
};

export default function ProductWishlistPage() {
  return (
    <SiteLayout activePath="/product-wishlist">
      <ProductWishlistContent />
    </SiteLayout>
  );
}
