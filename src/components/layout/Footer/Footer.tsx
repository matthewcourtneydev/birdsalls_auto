import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.scss";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

const services = [
  { label: "Auto Body Repair", href: "/auto-body-repair" },
  { label: "Paint Correction", href: "/paint-correction" },
];

export default function Footer() {
  return (
    <footer className={`${styles.footer} texture-dark`}>
      <div className={styles.inner}>
        {/* Estimate CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <span className={styles.eyebrow}>
              Let's get you back on the road
            </span>

            <h2 className={styles.ctaTitle}>
              Ready to get started?
            </h2>

            <p>
              Quality workmanship. Right here in the Valley.
            </p>
          </div>

          <Link href="/estimate" className={styles.cta}>
            Get an Estimate
          </Link>
        </section>

        {/* Main footer */}
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Birdsall's Auto Works home">
              <Image
                src="/images/logos/logo.png"
                alt="Birdsall's Auto Works"
                width={180}
                height={90}
                className={styles.logo}
              />
            </Link>

            <p className={styles.tagline}>
              Bringing life back to vehicles.
            </p>
          </div>

          <nav
            className={styles.column}
            aria-label="Footer navigation"
          >
            <h3>Explore</h3>

            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            className={styles.column}
            aria-label="Our services"
          >
            <h3>Services</h3>

            <ul>
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.column}>
            <h3>Visit the Shop</h3>

            <address className={styles.address}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=109+New+Street+Athens+PA+18810"
                target="_blank"
                rel="noopener noreferrer"
              >
                109 New Street
                <br />
                Athens, PA 18810
              </a>

              <a href="tel:5704239369">
                (570) 423-9369
              </a>
            </address>

            <div className={styles.hours}>
              <span>Monday – Friday</span>
              <span>8 AM – 5 PM</span>
              <span>Saturday & Sunday: Closed</span>
            </div>
          </div>
        </div>

        {/* Legal and website credit */}
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Birdsall's Auto Works LLC.
            All rights reserved.
          </p>

          <a
            href="https://goodformweb.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website by Goodform Web Co.
          </a>
        </div>
      </div>
    </footer>
  );
}