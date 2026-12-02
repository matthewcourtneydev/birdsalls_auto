import Link from "next/link";
import styles from "./EstimateCTA.module.scss";

interface EstimateCTAProps {
  eyebrow?: string;
  title?: string;
  tagline?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export default function EstimateCTA({
  eyebrow = "Let's Get to Work",
  title = "Let's Make It Right.",
  tagline = "Get back on the road with confidence.",
  description = "Contact Birdsall's Auto Works to discuss your repair and request an estimate.",
  buttonLabel = "Request an Estimate",
  href = "/estimate",
}: EstimateCTAProps) {
  return (
    <section className={styles.section}>
      <div
        className={`${styles.stripes} ${styles.stripesLeft}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      <div
        className={`${styles.stripes} ${styles.stripesRight}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      <div className={styles.inner}>
        <span className={styles.eyebrow}>
          {eyebrow}
        </span>

        <h2 className={styles.title}>
          {title}
        </h2>

        <p className={styles.tagline}>
          {tagline}
        </p>

        <p className={styles.description}>
          {description}
        </p>

        <Link href={href} className={styles.cta}>
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}