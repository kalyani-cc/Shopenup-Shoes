import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Brancy - Cosmetic & Beauty Salon Website Template",
};

export default function ContactPage() {
  return (
    <SiteLayout activePath="/contact">
      <ContactContent />
    </SiteLayout>
  );
}
