"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/lib/shopenup/blog";
import {
  useBlogArticle,
  useLatestBlogArticles,
} from "@/hooks/useBlogArticles";
import BlogPostGrid from "@/components/blog/BlogPostGrid";
import Breadcrumb from "@/components/layout/Breadcrumb";
import {
  formatBlogDate,
  getBlogCategory,
  getBlogImageUrl,
} from "@/lib/util/blog-helpers";

type BlogDetailViewProps = {
  articleId: string;
};

function truncateLabel(value: string, max = 48) {
  return value.length <= max ? value : `${value.slice(0, max).trim()}…`;
}

function renderBodyContent(body: BlogArticle["body"] | undefined) {
  if (!body?.content?.length) {
    return null;
  }

  return body.content
    .map((block, index) => {
      const text =
        block.content
          ?.map((item) => ("text" in item && item.text ? item.text : ""))
          .join("")
          .trim() || "";

      if (!text) {
        return null;
      }

      if (block.type === "heading") {
        const level = block.attrs?.level || 2;
        const HeadingTag = `h${Math.min(Math.max(level, 2), 4)}` as
          | "h2"
          | "h3"
          | "h4";

        return (
          <HeadingTag
            key={`heading-${index}`}
            className="store-blog-post-heading"
          >
            {text}
          </HeadingTag>
        );
      }

      return (
        <p key={`paragraph-${index}`} className="store-blog-post-paragraph">
          {text}
        </p>
      );
    })
    .filter(Boolean);
}

function BlogPostShell({
 
  children,
}: {
 
  children: ReactNode;
}) {
  return (
    <>
      
      <section className="store-blog-post-page">{children}</section>
    </>
  );
}

export default function BlogDetailView({ articleId }: BlogDetailViewProps) {
  const { article, loading, error } = useBlogArticle(articleId);
  const { articles: latestArticles, loading: relatedLoading } =
    useLatestBlogArticles(4);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, [articleId]);

 

  if (loading) {
    return (
      <BlogPostShell> 
        <div className="container-fluid shop-page-container">
          <p className="store-blog-post-status">Loading article...</p>
        </div>
      </BlogPostShell>
    );
  }

  if (error || !article) {
    return (
      <BlogPostShell>
        <div className="container-fluid shop-page-container">
          <div className="store-blog-post-status">
            <p>{error || "Article not found."}</p>
            <Link href="/blogs" className="store-btn-primary">
              Back to blog
            </Link>
          </div>
        </div>
      </BlogPostShell>
    );
  }

  const bodyContent = renderBodyContent(article.body);
  const fallbackText =
    article.seo_description ||
    article.subtitle ||
    "No content available for this article yet.";
  const category = getBlogCategory(article);
  const relatedPosts = latestArticles
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  return (
    <BlogPostShell>
      <div className="container-fluid shop-page-container">
        <article className="store-blog-post">
          <Link href="/blogs" className="store-blog-post-back">
            ← Back to blog
          </Link>

          <header className="store-blog-post-header">
            {/* <div className="store-blog-post-category">
              <span className="store-blog-post-tag">{category}</span>
            </div> */}
            <h1 className="store-blog-post-title">{article.title}</h1>
          </header>

          <div className="store-blog-post-media">
            <Image
              src={getBlogImageUrl(article)}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 1140px"
              className="store-blog-post-media-image"
              unoptimized
              priority
            />
          </div>

          <div className="store-blog-post-meta-row">
            <ul className="store-blog-post-meta">
              <li>
                <i className="fa fa-calendar-o" aria-hidden="true" />
                <span>{formatBlogDate(article.created_at)}</span>
              </li>
              <li>
                <i className="fa fa-user-o" aria-hidden="true" />
                <span>{article.author || "Admin"}</span>
              </li>
            </ul>

            <div className="store-blog-post-share">
              <span>Share:</span>
              {shareUrl ? (
                <>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                  >
                    <i className="fa fa-facebook" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Twitter"
                  >
                    <i className="fa fa-twitter" />
                  </a>
                  <a
                    href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${encodeURIComponent(article.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Pinterest"
                  >
                    <i className="fa fa-pinterest-p" />
                  </a>
                </>
              ) : null}
            </div>
          </div>

          <div className="store-blog-post-content">
            {bodyContent?.length ? (
              bodyContent
            ) : (
              <p className="store-blog-post-paragraph">{fallbackText}</p>
            )}
          </div>
        </article>

        {relatedPosts.length ? (
          <section className="store-blog-post-related">
            <h2 className="store-page-title">More from the blog</h2>
            <BlogPostGrid
              articles={relatedPosts}
              loading={relatedLoading}
              emptyMessage=""
            />
          </section>
        ) : null}
      </div>
    </BlogPostShell>
  );
}
