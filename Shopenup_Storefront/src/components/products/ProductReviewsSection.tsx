"use client";

import { useEffect, useState } from "react";
import { productService } from "@/lib/shopenup/product";
import { formatDate } from "@/lib/util/date";
import type { StoreProductReview } from "@/types/global";
import ProductRatingStars, {
  formatReviewCount,
} from "@/components/products/ProductRatingStars";

type ProductReviewsSectionProps = {
  productId: string;
};

function ReviewsHeader({
  averageRating,
  reviewCount,
}: {
  averageRating?: number;
  reviewCount?: number;
}) {
  return (
    <div className="product-reviews-header">
      <h3 className="product-reviews-title">Customer Reviews</h3>
      {reviewCount && reviewCount > 0 ? (
        <p className="product-reviews-summary">
          <ProductRatingStars
            rating={averageRating || 0}
            wrapperClassName="product-reviews-summary-stars"
          />
          <span>
            {averageRating?.toFixed(1)} out of 5 · {formatReviewCount(reviewCount)}
          </span>
        </p>
      ) : null}
    </div>
  );
}

export default function ProductReviewsSection({
  productId,
}: ProductReviewsSectionProps) {
  const [reviews, setReviews] = useState<StoreProductReview[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
      return;
    }

    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await productService.getProductReviewsById({
          productId,
          limit: 20,
          offset: 0,
        });

        setReviews(response.reviews || []);
        setAverageRating(response.average_rating || 0);
        setReviewCount(response.count || 0);
      } catch {
        setError("Unable to load reviews right now.");
        setReviews([]);
        setAverageRating(0);
        setReviewCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  if (loading) {
    return (
      <section className="product-reviews-section" id="product-reviews">
        <div className="container">
          <ReviewsHeader />
          <p className="product-reviews-status">Loading reviews...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return null;
  }

  if (reviewCount === 0) {
    return (
      <section className="product-reviews-section" id="product-reviews">
        <div className="container">
          <ReviewsHeader />
          <p className="product-reviews-empty">
            No reviews yet. Be the first to review this product.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="product-reviews-section" id="product-reviews">
      <div className="container">
        <ReviewsHeader
          averageRating={averageRating}
          reviewCount={reviewCount}
        />

        <ul className="product-reviews-list">
          {reviews.map((review) => (
            <li key={review.id} className="product-reviews-card">
              <div className="product-reviews-card-head">
                <span className="product-reviews-author">
                  {review.first_name} {review.last_name}
                </span>
                <ProductRatingStars
                  rating={review.rating}
                  wrapperClassName="product-reviews-stars"
                />
              </div>

              {review.title ? (
                <p className="product-reviews-card-title">{review.title}</p>
              ) : null}

              <p className="product-reviews-text">{review.content}</p>

              {review.created_at ? (
                <time className="product-reviews-date" dateTime={review.created_at}>
                  {formatDate(review.created_at)}
                </time>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
