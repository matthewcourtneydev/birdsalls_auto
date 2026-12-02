import Image from "next/image";
import styles from "./OurStory.module.scss";

export default function OurStory() {
  return (
    <section
      className={styles.section}
      aria-labelledby="our-story-title"
    >
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <span>The Birdsall&apos;s Story</span>

          <div
            className={styles.headerRule}
            aria-hidden="true"
          />
        </div>

        <div className={styles.layout}>
          <div className={styles.photography}>
            <figure className={styles.primaryFigure}>
              <div className={styles.primaryPhoto}>
                <Image
                  src="/images/about/detailing.jpg"
                  alt="Tyler working on the painted finish of a vehicle."
                  fill
                  sizes="(max-width: 900px) 90vw, 45vw"
                  className={styles.image}
                />
              </div>

              <figcaption className={styles.primaryCaption}>
                Pride in the Process
              </figcaption>
            </figure>

            <figure className={styles.insetFigure}>
              <div className={styles.insetPhoto}>
                <Image
                  src="/images/about/owner.jpg"
                  alt="Tyler working at a computer inside the shop."
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                  className={styles.image}
                />
              </div>

              <figcaption className={styles.insetCaption}>
                Behind the Business
              </figcaption>
            </figure>
          </div>

          <div className={styles.content}>
            <h2
              id="our-story-title"
              className={styles.title}
            >
              From Passion
              <br />
              to Profession.
            </h2>

            <p className={styles.tagline}>
              Every great finish has a beginning.
            </p>

            <div className={styles.copy}>
              <p>
                Growing up in Athens, Pennsylvania,
                Tyler got his start in the automotive
                industry through detailing. What began
                as a passion for bringing vehicles back
                to their best eventually grew into a
                business of his own.
              </p>

              <p>
                Today, Birdsall&apos;s Auto Works
                specializes in auto body repair and
                paint correction, carrying forward
                the same attention to detail that
                started it all.
              </p>

              <p>
                As an independently owned business,
                we take pride in the relationships
                we build, the vehicles entrusted to
                us and the quality of the work that
                leaves our shop.
              </p>
            </div>

            <div className={styles.statement}>
              <p>
                The work has evolved.
                <br />
                The pride remains the same.
              </p>

              <div
                className={styles.stripes}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}