import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import BlogDetailView from "@/components/blog/BlogDetailView";

export const metadata: Metadata = {
  title: "Blog Post",
};

type PageProps = {
  params: { articleId: string };
};

export default function BlogArticlePage({ params }: PageProps) {
  return (
    <SiteLayout activePath="/blogs">
      <BlogDetailView articleId={params.articleId} />
    </SiteLayout>
  );
}
