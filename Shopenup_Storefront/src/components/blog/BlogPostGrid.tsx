"use client";

import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/lib/shopenup/blog";
import {
  formatBlogDate,
  getBlogDetailHref,
  getBlogImageUrl,
} from "@/lib/util/blog-helpers";

type BlogPostGridProps = {
  articles: BlogArticle[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
};

export default function BlogPostGrid({
  articles,
  loading,
  error,
  emptyMessage = "No blog posts available yet.",
}: BlogPostGridProps) {
  if (loading) {
    return (
      <div className="text-center py-5">
        <p>Loading blog posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5">
        <p className="text-danger">{error}</p>
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="text-center py-5">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="row g-5 store-blog-grid">
      {articles.map((article) => {
        const detailHref = getBlogDetailHref(article);

        return (
          <div key={article.id} className="col-md-6 col-lg-4">
            <article className="blog-card">
              <Link href={detailHref} className="blog-image-wrapper">
                <Image
                  src={getBlogImageUrl(article)}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
                  className="blog-image"
                  unoptimized
                />
              </Link>

              <div className="blog-content">
                <ul className="blog-meta">
                  <li>
                    <i className="fa fa-calendar-o" />
                    <span>{formatBlogDate(article.created_at)}</span>
                  </li>

                  <li>
                    <i className="fa fa-user-o" />
                    <span>{article.author || "ADMIN"}</span>
                  </li>
                </ul>

                <h4 className="blog-title">
                  <Link href={detailHref}>{article.title}</Link>
                </h4>

                <p className="blog-description">
                  {article.seo_description ||
                    article.subtitle ||
                    "Read the latest update from our blog."}
                </p>

                <Link href={detailHref} className="blog-read-more">
                  <span>READ MORE</span>
                  <span className="blog-arrow">→</span>
                </Link>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}