import Image from "next/image";
import styles from "./OurShop.module.scss";

export default function OurShop() {
  return (
    <section
      className={styles.section}
      aria-labelledby="our-shop-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            The Next Chapter
          </p>

          <h2
            id="our-shop-title"
            className={styles.title}
          >
            Same Pride. A New Chapter.
          </h2>

          <p className={styles.tagline}>
            Investing in the shop. Investing in the work.
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={styles.photo}>
            <Image
              src="/images/about/shop.jpg"
              alt="The exterior of Birdsall's Auto Works in Athens, Pennsylvania."
              fill
              sizes="(max-width: 768px) 100vw, 90vw"
              className={styles.image}
            />
          </div>

          <figcaption className={styles.details}>
            <div className={styles.dateCard}>
              <span className={styles.dateLabel}>
                Reopened
              </span>

              <time
                dateTime="2026-09"
                className={styles.date}
              >
                Sept. 2026
              </time>

              <div
                className={styles.dateStripes}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className={styles.content}>
              <p>
                After temporarily closing for
                renovations, Birdsall&apos;s Auto Works
                reopened its doors in September 2026,
                marking the next chapter for our
                independently owned automotive shop.
              </p>

              <p>
                While the shop has changed, our
                commitment to quality workmanship,
                personal service and the community
                we call home remains the same.
              </p>
            </div>
          </figcaption>
        </figure>

        <div className={styles.footer}>
          <span>
            109 New Street · Athens, PA
          </span>

          <span>
            Locally Owned &amp; Operated
          </span>
        </div>
      </div>
    </section>
  );
}