"use client";

import Link from "next/link";
import BlogPostGrid from "./BlogPostGrid";
import { useLatestBlogArticles } from "@/hooks/useBlogArticles";

const HOME_BLOG_LIMIT = 3;

export default function HomeBlogSection() {
  const { articles, loading, error } = useLatestBlogArticles(HOME_BLOG_LIMIT);

  return (
    <section className="section-space">
      <div className="container">
        <div className="row">
        <div className="col-12">
  <div className="d-flex align-items-center justify-content-between">
    <h2 className="font-bold mb-0">Latest News</h2>

    <div><Link href="/blogs">View all blogs</Link></div>
  </div>
</div>
        </div>
        <BlogPostGrid articles={articles} loading={loading} error={error} />
      </div>
    </section>
  );
}
