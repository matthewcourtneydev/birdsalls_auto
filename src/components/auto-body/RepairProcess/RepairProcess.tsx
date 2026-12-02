import Image from "next/image";
import styles from "./RepairProcess.module.scss";

const steps = [
  {
    number: "01",
    title: "Assess",
    image: "/images/auto-body/process-assess.png",
    description:
      "Thoroughly inspect the damage and create a detailed repair plan.",
  },
  {
    number: "02",
    title: "Repair",
    image: "/images/auto-body/process-repair.png",
    description:
      "Complete the necessary structural and body repairs with precision and care.",
  },
  {
    number: "03",
    title: "Refinish",
    image: "/images/auto-body/process-refinish.png",
    description:
      "Expert preparation, paint matching and professional refinishing for a seamless look.",
  },
  {
    number: "04",
    title: "Final Check",
    image: "/images/auto-body/process-final-check.png",
    description:
      "A detailed final inspection to ensure everything looks and performs as it should.",
  },
];

export default function RepairProcess() {
  return (
    <section
      className={styles.process}
      aria-labelledby="repair-process-heading"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            The Repair Process
          </span>

          <h2
            id="repair-process-heading"
            className={styles.title}
          >
            From Damage to Restoration.
          </h2>

          <p className={styles.subtitle}>
            A straightforward process to get you back on the road.
          </p>
        </div>

        <ol className={styles.steps} role="list">
          {steps.map((step) => (
            <li key={step.number} className={styles.step}>
              <div className={styles.illustration}>
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 80vw, (max-width: 1024px) 40vw, 22vw"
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