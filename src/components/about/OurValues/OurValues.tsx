import Image from "next/image";
import styles from "./OurValues.module.scss";

const values = [
  {
    title: "Craftsmanship",
    image: "/images/about/craftsmanship.png",
    description:
      "Taking pride in the details, even the ones you might never notice. Every repair deserves the time, attention and care to do it right.",
  },
  {
    title: "Integrity",
    image: "/images/about/integrity.png",
    description:
      "Honest recommendations, straightforward communication and a commitment to doing what's right for you and your vehicle.",
  },
  {
    title: "Personal Care",
    image: "/images/about/personal-care.png",
    description:
      "Treating every vehicle with the care we'd give our own. We understand how much your vehicle means to you.",
  },
];

export default function OurValues() {
  return (
    <section
      className={styles.section}
      aria-labelledby="our-values-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            What We Stand For
          </p>

          <h2
            id="our-values-title"
            className={styles.title}
          >
            The Standard We Work By.
          </h2>

          <p className={styles.tagline}>
            Good work is about more than the finished
            product.
          </p>
        </div>

        <ul className={styles.values}>
          {values.map((value) => (
            <li
              key={value.title}
              className={styles.value}
            >
              <div className={styles.illustration}>
                <Image
                  src={value.image}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 220px, 300px"
                  className={styles.image}
                />
              </div>

              <h3 className={styles.valueTitle}>
                {value.title}
              </h3>

              <p className={styles.description}>
                {value.description}
              </p>
            </li>
          ))}
        </ul>

        <div
          className={styles.sectionEnd}
          aria-hidden="true"
        >
          <span className={styles.rule} />

          <div className={styles.stripes}>
            <span />
            <span />
            <span />
          </div>

          <span className={styles.rule} />
        </div>
      </div>
    </section>
  );
}