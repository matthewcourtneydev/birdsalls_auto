import Image from "next/image";
import styles from "./Hero.module.scss";

const benefits = [
  {
    title: "Reduce Imperfections",
    description:
      "Address swirl marks, light scratches and surface defects that diminish the appearance of your paint.",
  },
  {
    title: "Restore Clarity",
    description:
      "Reduce hazing and dullness to reveal the true depth and character of your vehicle's finish.",
  },
  {
    title: "Enhance Gloss",
    description:
      "Refine the painted surface for a smoother, richer and more reflective finish.",
  },
];

export default function Hero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="paint-correction-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Precision Paint Restoration
          </p>

          <h1
            id="paint-correction-title"
            className={styles.title}
          >
            Paint Correction
          </h1>

          <p className={styles.tagline}>
            Restore the finish. Rediscover the shine.
          </p>
        </div>

        <div className={styles.visual}>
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

          <div className={styles.vehicle}>
            <Image
              src="/images/paint/hero.png"
              alt="Gloss black classic Dodge Charger R/T viewed from the rear three-quarter angle."
              fill
              priority
              sizes="(max-width: 768px) 95vw, (max-width: 1100px) 85vw, 920px"
              className={styles.car}
            />
          </div>
        </div>

        <p className={styles.description}>
          Your vehicle's paint deserves more than a
          temporary shine. Through careful inspection,
          professional polishing and precise correction
          techniques, we reduce surface imperfections
          and bring back the depth, clarity and gloss
          of your finish.
        </p>

        <ul className={styles.benefits}>
          {benefits.map((benefit) => (
            <li
              key={benefit.title}
              className={styles.benefit}
            >
              <h2 className={styles.benefitTitle}>
                {benefit.title}
              </h2>

              <p className={styles.benefitDescription}>
                {benefit.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}