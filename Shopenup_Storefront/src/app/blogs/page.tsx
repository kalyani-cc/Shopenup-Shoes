import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import Breadcrumb from "@/components/layout/Breadcrumb";
import BlogContent from "@/components/pages/BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest news and updates from our store.",
};

export default function BlogsPage() {
  return (
    <SiteLayout activePath="/blogs">
      {/* <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      /> */}
      <BlogContent />
    </SiteLayout>
  );
}
