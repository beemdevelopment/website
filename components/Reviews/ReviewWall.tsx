import { useState } from "react";
import { ShieldCheck, Star } from "lucide-react";
import { reviews } from "../../data/reviews";

export default function ReviewWall() {
  const [paused, setPaused] = useState(false);
  const sliding = reviews.length > 3;
  const midpoint = Math.ceil(reviews.length / 2);
  const rows =
    reviews.length > 6
      ? [reviews.slice(0, midpoint), reviews.slice(midpoint)]
      : [reviews];

  return (
    <section
      className={`reviews-section${sliding ? " is-sliding" : ""}`}
      id="reviews"
      aria-labelledby="reviews-title"
      data-paused={paused}
    >
      <div className="container reviews-heading">
        <div>
          <h2 id="reviews-title">What our users say.</h2>
          <p>
            A selection of five-star reviews from our Google Play community.
          </p>
        </div>
      </div>
      <p className="sr-only" id="review-instructions">
        Reviews pause when hovered or focused. Press Space while a row is
        focused to pause or resume playback.
      </p>
      <div className="review-rows" id="review-rows">
        {rows.map((row, rowIndex) => (
          <div
            className="review-row"
            key={rowIndex}
            role="region"
            aria-label={`User reviews, row ${rowIndex + 1}`}
            aria-describedby="review-instructions"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === " " && event.target === event.currentTarget) {
                event.preventDefault();
                setPaused(!paused);
              }
            }}
          >
            <div className="review-track">
              {Array.from({ length: sliding ? 2 : 1 }, (_, copy) => (
                <div
                  className="review-group"
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                >
                  {row.map((review) => (
                    <figure className="review-card" key={review.text}>
                      <div
                        className="review-stars"
                        role="img"
                        aria-label={`${review.stars} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < review.stars ? "currentColor" : "none"}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <blockquote>{review.text}</blockquote>
                      <figcaption>
                        <span className="review-avatar">
                          <ShieldCheck size={15} />
                        </span>
                        <span>
                          {copy === 0 ? (
                            <a
                              href={review.url}
                              title={`Read ${review.author}'s review on Google Play`}
                            >
                              {review.author}
                            </a>
                          ) : (
                            review.author
                          )}
                          <small>
                            Google Play review &middot;{" "}
                            {review.date.getFullYear()}
                          </small>
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
