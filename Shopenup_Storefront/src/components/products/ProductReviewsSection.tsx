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
      <section className="section-space pt-0" id="product-reviews">
        <div className="container">
          <p className="text-center mb-0">Loading reviews...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return null;
  }

  if (reviewCount === 0) {
    return (
      <section className="section-space pt-0" id="product-reviews">
        <div className="container">
          <div className="section-title">
            <h4 className="title">Customer Reviews</h4>
          </div>
          <p className="mb-0">No reviews yet. Be the first to review this product.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space pt-0" id="product-reviews">
      <div className="container">
        <div className="section-title">
          <h2 className="title">Customer Reviews</h2>
          <p className="m-0">
            {averageRating.toFixed(1)} out of 5 · {formatReviewCount(reviewCount)}
          </p>
        </div>

        <div className="row">
          <div className="col-12">
            {reviews.map((review) => (
              <div key={review.id} className="product-review-item mb-4">
                <div className="product-review-top">
                  <div className="product-review-content">
                    <div className="product-review-name">
                      {review.first_name} {review.last_name}
                    </div>
                    <ProductRatingStars
                      rating={review.rating}
                      wrapperClassName="product-review-icon"
                    />
                  </div>
                </div>

                {review.title ? (
                  <h5 className="mb-2">{review.title}</h5>
                ) : null}

                <p className="desc mb-2">{review.content}</p>

                {review.created_at ? (
                  <small className="text-muted">
                    {formatDate(review.created_at)}
                  </small>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
