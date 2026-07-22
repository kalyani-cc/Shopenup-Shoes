type ProductRatingStarsProps = {
  rating: number;
  wrapperClassName?: string;
};

export default function ProductRatingStars({
  rating,
  wrapperClassName = "rating",
}: ProductRatingStarsProps) {
  const normalizedRating = Math.max(0, Math.min(5, rating));

  return (
    <div className={wrapperClassName}>
      {Array.from({ length: 5 }, (_, index) => {
        const starNumber = index + 1;
        const isRated = normalizedRating >= starNumber;

        return (
          <i
            key={index}
            className="fa fa-star"
            style={{
              color: isRated ? "#000" : "#cfcfcf",
            }}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export function formatReviewCount(count: number) {
  if (count === 1) {
    return "1 review";
  }

  return `${count} reviews`;
}