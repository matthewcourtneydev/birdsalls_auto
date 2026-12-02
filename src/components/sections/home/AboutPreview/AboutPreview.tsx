import Image from "next/image";
import Link from "next/link";
import styles from "./AboutPreview.module.scss";

export default function AboutPreview() {
  return (
    <section
      className={styles.section}
      aria-labelledby="about-preview-heading"
    >
      <div className={styles.inner}>
        <div className={styles.visual}>
          <Image
            src="/images/home/shop.jpg"
            alt="Exterior of Birdsall's Auto Works in Athens, Pennsylvania"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            About Birdsall&apos;s
          </span>

          <h2
            id="about-preview-heading"
            className={styles.title}
          >
            Built on Craftsmanship.
          </h2>

          <p className={styles.description}>
            Birdsall&apos;s Auto Works is a locally owned
            auto body shop in Athens, Pennsylvania. From
            collision repairs to detailing and paint
            correction, we take pride in the work we do
            and the vehicles we bring back to life.
          </p>

          <Link href="/about" className={styles.cta}>
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}