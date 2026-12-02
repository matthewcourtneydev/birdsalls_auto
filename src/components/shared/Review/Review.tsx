"use client";

import { useId, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { googleReviews, reviews } from "@/data/reviews";
import styles from "./Review.module.scss";

interface ReviewsProps {
  heading?: string;
}

export default function Reviews({
  heading = "Google Reviews",
}: ReviewsProps) {
  const headingId = useId();

  const [activeIndex, setActiveIndex] = useState(0);

  const previousReview = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + reviews.length) % reviews.length
    );
  };

  const nextReview = () => {
    setActiveIndex(
      (previous) => (previous + 1) % reviews.length
    );
  };

  return (
    <section
      className={styles.reviews}
      aria-labelledby={headingId}
    >
      <div className={styles.inner}>
        <h2
          id={headingId}
          className={styles.heading}
        >
          {heading}
        </h2>

        <div
          className={styles.layout}
          role="group"
          aria-roledescription="carousel"
          aria-label="Selected Google customer reviews"
        >
          <div className={styles.rating}>
            <span className={styles.score}>
              {googleReviews.rating.toFixed(1)}
            </span>

            <span
              className={styles.stars}
              role="img"
              aria-label={`${googleReviews.rating} out of 5 stars`}
            >
              ★★★★★
            </span>

            <span className={styles.count}>
              {googleReviews.count} Google Reviews
            </span>
          </div>

          <div
            className={styles.testimonial}
            aria-live="polite"
            aria-atomic="true"
          >
            {reviews.map((review, index) => {
              const isActive = index === activeIndex;

              return (
                <figure
                  key={review.name}
                  className={`${styles.figure} ${
                    isActive ? styles.visible : ""
                  }`}
                  aria-hidden={!isActive}
                >
                  <blockquote className={styles.quote}>
                    “{review.quote}”
                  </blockquote>

                  <figcaption className={styles.author}>
                    — {review.name}
                  </figcaption>

                  <span className={styles.srOnly}>
                    {review.rating} out of 5 stars.
                    Selected Google review excerpt.
                    Review {index + 1} of {reviews.length}.
                  </span>
                </figure>
              );
            })}
          </div>

          <button
            type="button"
            className={`${styles.control} ${styles.previous}`}
            onClick={previousReview}
            aria-label="Previous review"
          >
            <ChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`${styles.control} ${styles.next}`}
            onClick={nextReview}
            aria-label="Next review"
          >
            <ChevronRight aria-hidden="true" />
          </button>

          <div
            className={styles.pagination}
            role="group"
            aria-label="Select a review"
          >
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                className={`${styles.dot} ${
                  index === activeIndex ? styles.active : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review ${index + 1} by ${review.name}`}
                aria-current={
                  index === activeIndex ? "true" : undefined
                }
              />
            ))}
          </div>
        </div>

        <a
          href={googleReviews.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Read All Google Reviews
          <span className={styles.srOnly}>
            {" "}(opens in a new tab)
          </span>
        </a>
      </div>
    </section>
  );
}