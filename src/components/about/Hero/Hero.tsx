import Image from "next/image";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="about-hero-title"
    >
      <div className={styles.inner}>
        <div className={styles.masthead}>
          <span>Birdsall's Auto Works</span>
          <span>Athens, Pennsylvania</span>
        </div>

        <div className={styles.heading}>
          <h1
            id="about-hero-title"
            className={styles.title}
          >
            Built Here. Built With Pride.
          </h1>

          <p className={styles.tagline}>
            Local roots. A passion for the craft.
          </p>
        </div>

        <div className={styles.editorial}>
          <figure className={styles.primaryFigure}>
            <div className={styles.primaryPhoto}>
              <Image
                src="/images/about/hero.jpg"
                alt="Tyler Birdsall working inside his automotive shop."
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                className={styles.image}
              />
            </div>

            <figcaption className={styles.photoCaption}>
              <span>Behind the Work</span>
              <span>Fig. 01</span>
            </figcaption>
          </figure>

          <div className={styles.secondary}>
            <figure className={styles.secondaryFigure}>
              <div className={styles.secondaryPhoto}>
                <Image
                  src="/images/about/hero-detail.jpg"
                  alt="Tyler performing detailed automotive body work."
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className={styles.image}
                />
              </div>

              <figcaption className={styles.photoCaption}>
                <span>Attention to Detail</span>
                <span>Fig. 02</span>
              </figcaption>
            </figure>

            <div className={styles.content}>
              <p className={styles.eyebrow}>
                The People Behind the Work
              </p>

              <h2 className={styles.contentTitle}>
                Homegrown Craftsmanship.
              </h2>

              <p className={styles.description}>
                Born from a passion for automotive work
                and rooted in the community we&apos;ve
                always called home. At Birdsall&apos;s
                Auto Works, every vehicle is an
                opportunity to take pride in what we do.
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

        <div className={styles.signature}>
          <div className={styles.owner}>
            <span className={styles.ownerName}>
              Tyler Birdsall
            </span>

            <span className={styles.ownerRole}>
              Owner
            </span>
          </div>

          <span className={styles.independent}>
            Independently Owned & Operated
          </span>
        </div>
      </div>
    </section>
  );
}