import Image from "next/image";
import styles from "./Location.module.scss";

const MAP_URL =
  "https://maps.google.com/maps?q=Birdsall%27s%20Auto%20Works%2C%20109%20New%20Street%2C%20Athens%2C%20PA%2018810&t=&z=16&ie=UTF8&iwloc=&output=embed";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Birdsall%27s+Auto+Works+109+New+Street+Athens+PA+18810";

export default function Location() {
  return (
    <section
      className={styles.location}
      aria-labelledby="location-heading"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2
            id="location-heading"
            className={styles.title}
          >
            Right Here in Athens.
          </h2>

          <p className={styles.tagline}>
            Local roots. Quality work.
          </p>

          <p className={styles.description}>
            Proudly serving Athens and the surrounding
            communities. Stop by our shop or give us a
            call to discuss your vehicle.
          </p>
        </div>

        <div className={styles.locationPanel}>
          <div className={styles.visuals}>
            <div className={styles.shopImage}>
              <Image
                src="/images/home/shop.jpg"
                alt="Exterior of Birdsall's Auto Works in Athens, Pennsylvania"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.image}
              />
            </div>

            <div className={styles.map}>
              <iframe
                src={MAP_URL}
                title="Google Maps location of Birdsall's Auto Works"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className={styles.addressBar}>
            <div className={styles.addressContent}>
              <span className={styles.shopName}>
                Birdsall&apos;s Auto Works
              </span>

              <address className={styles.address}>
                109 New Street, Athens, PA 18810
              </address>
            </div>

            <div
              className={styles.stripes}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.button}
            >
              Get Directions
              <span className={styles.srOnly}>
                {" "}(opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}