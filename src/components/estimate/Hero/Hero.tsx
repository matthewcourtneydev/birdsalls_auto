import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="estimate-heading"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          Let&apos;s Get to Work
        </p>

        <div className={styles.titleRow}>
          <div
            className={`${styles.stripes} ${styles.leftStripes}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <h1
            id="estimate-heading"
            className={styles.title}
          >
            Get an Estimate.
          </h1>

          <div
            className={`${styles.stripes} ${styles.rightStripes}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>
        </div>

        <p className={styles.tagline}>
          Let&apos;s get you back on the road.
        </p>

        <p className={styles.description}>
          Tell us a little about your vehicle and the
          work you need. We&apos;ll review your request
          and help you determine the next steps.
        </p>
      </div>
    </section>
  );
}