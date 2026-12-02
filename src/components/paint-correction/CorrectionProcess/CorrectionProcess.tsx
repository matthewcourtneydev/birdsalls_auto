import Image from "next/image";
import styles from "./CorrectionProcess.module.scss";

const steps = [
  {
    number: "01",
    title: "Inspect",
    image: "/images/paint/inspect.png",
    alt: "Hand-drawn illustration of a flashlight revealing paint imperfections.",
    description:
      "Carefully evaluate the condition of your paint and determine the appropriate level of correction.",
  },
  {
    number: "02",
    title: "Prepare",
    image: "/images/paint/prepare.png",
    alt: "Hand-drawn illustration of a painted surface being prepared for correction.",
    description:
      "Thoroughly clean and prepare the painted surfaces for a safe and effective correction process.",
  },
  {
    number: "03",
    title: "Correct",
    image: "/images/paint/correct.png",
    alt: "Hand-drawn illustration of a professional automotive polishing machine.",
    description:
      "Use precise polishing techniques to reduce surface imperfections and restore paint clarity.",
  },
  {
    number: "04",
    title: "Refine",
    image: "/images/paint/refine.png",
    alt: "Hand-drawn illustration representing a refined and polished automotive finish.",
    description:
      "Refine and inspect the finished surface for improved depth, gloss and overall appearance.",
  },
];

export default function CorrectionProcess() {
  return (
    <section
      className={styles.section}
      aria-labelledby="correction-process-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Our Correction Process
          </p>

          <h2
            id="correction-process-title"
            className={styles.title}
          >
            Precision in Every Pass.
          </h2>

          <p className={styles.subtitle}>
            A careful approach to restoring your
            vehicle's finish.
          </p>
        </div>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li
              key={step.number}
              className={styles.step}
            >
              <div className={styles.illustration}>
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 480px) 75vw, (max-width: 900px) 40vw, 25vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.stepHeading}>
                <span
                  className={styles.number}
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <h3 className={styles.stepTitle}>
                  {step.title}
                </h3>
              </div>

              <p className={styles.description}>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}