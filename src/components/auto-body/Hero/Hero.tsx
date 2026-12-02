import Image from "next/image";
import styles from "./Hero.module.scss";

const benefits = [
  {
    title: "Insurance Claims",
    description:
      "We help you navigate the insurance repair process to make getting your vehicle back on the road as straightforward as possible.",
  },
  {
    title: "Quality Workmanship",
    description:
      "Careful repairs, attention to detail and professional refinishing to restore the appearance of your vehicle.",
  },
  {
    title: "Lasting Results",
    description:
      "From the initial assessment to the finishing touches, we take pride in delivering work you can feel confident in.",
  },
];

export default function Hero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="auto-body-heading"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Collision &amp; Auto Body Repair
          </p>

          <h1
            id="auto-body-heading"
            className={styles.title}
          >
            Auto Body Repair
          </h1>

          <p className={styles.tagline}>
            Precision repairs. Quality finishes. A vehicle
            you can be proud of again.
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
              src="/images/auto-body/truck-front.png"
              alt="Front view of a restored classic black GMC pickup truck"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 620px"
              className={styles.truck}
            />
          </div>
        </div>

        <p className={styles.description}>
          From minor damage to major collision repair, we
          bring the skill, equipment and attention to detail
          needed to restore your vehicle&apos;s safety,
          appearance and value.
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