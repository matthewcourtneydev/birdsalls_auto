import Image from "next/image";
import styles from "./BeforeAfter.module.scss";

export default function BeforeAfter() {
  return (
    <section
      className={styles.section}
      aria-labelledby="before-after-heading"
    >
      <div className={styles.comparison}>
        <div className={`${styles.panel} ${styles.before}`}>
          <Image
            src="/images/home/before-1.jpg"
            alt="Red Ford F-150 with extensive front-end collision damage"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />

          <span className={styles.label}>Before</span>
        </div>

        <div className={`${styles.panel} ${styles.after}`}>
          <Image
            src="/images/home/after-1.jpg"
            alt="Red Ford F-150 following front-end collision repairs"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />

          <span className={styles.label}>After</span>
        </div>
      </div>

      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.frame}>
          <span className={styles.eyebrow}>
            Real Results
          </span>

          <h2
            id="before-after-heading"
            className={styles.title}
          >
            <span>Damage.</span>
            <span>Undone.</span>
          </h2>

          <p className={styles.tagline}>
            Quality repairs. Lasting results.
          </p>
        </div>
      </div>
    </section>
  );
}