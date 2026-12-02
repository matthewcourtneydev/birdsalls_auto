import styles from "./FAQ.module.scss";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

export default function FAQ({
  eyebrow = "Good to Know",
  title = "Questions? We've Got Answers.",
  subtitle = "Know what to expect before we get to work.",
  items,
}: FAQProps) {
  return (
    <section
      className={styles.faq}
      aria-labelledby="faq-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            {eyebrow}
          </span>

          <h2 id="faq-title" className={styles.title}>
            {title}
          </h2>

          <p className={styles.subtitle}>
            {subtitle}
          </p>
        </div>

        <div className={styles.accordion}>
          {items.map((item) => (
            <details
              key={item.question}
              className={styles.item}
              name="service-faq"
            >
              <summary className={styles.question}>
                <span>{item.question}</span>

                <span
                  className={styles.indicator}
                  aria-hidden="true"
                />
              </summary>

              <div className={styles.answer}>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}