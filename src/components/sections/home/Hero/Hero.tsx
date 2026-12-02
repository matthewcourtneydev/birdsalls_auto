import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Restored.</h1>

        <div className={styles.stripes} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className={styles.visual}>
          <div className={styles.shadow} aria-hidden="true" />

          <Image
            src="/images/home/hero_truck.png"
            alt="Classic black GMC Sierra pickup truck"
            fill
            sizes="(max-width: 768px) 100vw, 70vw"
            className={styles.truck}
            priority
          />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            Collision Repair · Athens, PA
          </span>

          <p className={styles.tagline}>
            Bringing life back
            <br />
            to vehicles.
          </p>

          <Link href="/estimate" className={styles.cta}>
            Get an Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}