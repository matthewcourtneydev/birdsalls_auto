import { Check } from "lucide-react";
import styles from "./CorrectionServices.module.scss";

const services = [
  {
    number: "01",
    title: "1 Stage Correction",
    tagline: "Refresh & Enhance",
    description:
      "A single-stage polishing process designed to address lighter surface imperfections while improving the overall appearance of your paint.",
    features: [
      "Light swirl marks",
      "Minor surface imperfections",
      "Enhanced gloss and clarity",
    ],
  },
  {
    number: "02",
    title: "2 Stage Correction",
    tagline: "Correct & Refine",
    description:
      "A two-step approach that combines more intensive correction with finish refinement to address more noticeable paint imperfections.",
    features: [
      "Moderate swirl marks",
      "Light to moderate scratches",
      "Cutting and finishing stages",
    ],
  },
  {
    number: "03",
    title: "3 Stage Correction",
    tagline: "Advanced Correction",
    description:
      "A more intensive, multi-step correction process for demanding paint conditions, where the condition of the finish allows.",
    features: [
      "More pronounced imperfections",
      "Multiple correction stages",
      "Final gloss refinement",
    ],
  },
  {
    number: "04",
    title: "Orange Peel Removal",
    tagline: "Surface Refinement",
    description:
      "Specialized correction designed to reduce uneven paint texture and improve the clarity of reflections across suitable painted surfaces.",
    features: [
      "Uneven paint texture",
      "Specialized surface leveling",
      "Improved reflection clarity",
    ],
  },
];

export default function CorrectionServices() {
  return (
    <section
      className={styles.section}
      aria-labelledby="correction-services-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Tailored to Your Finish
          </p>

          <h2
            id="correction-services-title"
            className={styles.title}
          >
            The Right Level of Correction.
          </h2>

          <p className={styles.subtitle}>
            Different finishes. Different needs.
            The same attention to detail.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <article
              key={service.number}
              className={styles.card}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardHeader}>
                  <span
                    className={styles.number}
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>

                  <h3 className={styles.cardTitle}>
                    {service.title}
                  </h3>
                </div>

                <div className={styles.cardBody}>
                  <p className={styles.cardTagline}>
                    {service.tagline}
                  </p>

                  <p className={styles.description}>
                    {service.description}
                  </p>

                  <ul className={styles.features}>
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <Check
                          size={20}
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={styles.cardStripes}
                    aria-hidden="true"
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.note}>
          Every vehicle is different. The right
          correction begins with an inspection.
        </p>
      </div>
    </section>
  );
}