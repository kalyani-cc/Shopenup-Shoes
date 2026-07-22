"use client";

import BlogPostGrid from "@/components/blog/BlogPostGrid";
import Breadcrumb from "@/components/layout/Breadcrumb";
import { useLatestBlogArticles } from "@/hooks/useBlogArticles";

const BLOG_LIST_LIMIT = 9;

export default function BlogContent() {
  const { articles, loading, error } = useLatestBlogArticles(BLOG_LIST_LIMIT);

  return (
    <>
     
      <section className="store-blog-list">
        <div className="container-fluid shop-page-container">
          <div className="store-blog-list-header">
            <h1 className="store-page-title">Blog</h1>
            <p className="store-blog-list-subtitle">
              Latest news, style tips, and updates from our store.
            </p>
          </div>
          <BlogPostGrid articles={articles} loading={loading} error={error} />
        </div>
      </section>
    </>
  );
}
