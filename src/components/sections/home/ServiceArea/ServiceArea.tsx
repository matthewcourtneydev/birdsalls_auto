import Image from "next/image";
import styles from "./ServiceArea.module.scss";

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Birdsall%27s+Auto+Works+Athens+PA";

export default function ServiceArea() {
  return (
    <section
      className={styles.serviceArea}
      aria-labelledby="service-area-title"
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            Proudly Serving the Valley
          </span>

          <h2 id="service-area-title" className={styles.title}>
            <span>Local Roots.</span>
            <span>Quality Work.</span>
          </h2>

          <p className={styles.tagline}>
            Quality vehicle care, close to home.
          </p>

          <p className={styles.description}>
            Based in Athens, Pennsylvania, Birdsall&apos;s
            Auto Works proudly serves drivers throughout
            the Valley and surrounding communities.
            From collision repair to detailing and paint
            correction, we&apos;re here to keep your vehicle
            looking its best.
          </p>

          <ul className={styles.communities}>
            <li>Athens, PA</li>
            <li>Sayre, PA</li>
            <li>Waverly, NY</li>
            <li>Towanda, PA</li>
          </ul>

          <a
            className={styles.cta}
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </a>
        </div>

        <div className={styles.visual}>
          <Image
            src="/images/home/map.png"
            alt="Illustrated map of the Valley highlighting Birdsall's Auto Works in Athens, Pennsylvania."
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className={styles.map}
          />
        </div>
      </div>
    </section>
  );
}