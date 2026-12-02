import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.scss";

const services = [
    {
      title: "Auto Body Repair",
      description:
        "Collision repair, dent removal, paint restoration and insurance claims.",
      image: "/images/home/dent.jpg",
      href: "/auto-body-repair",
    },
    {
      title: "Detailing",
      description:
        "Interior and exterior detailing packages for a like-new finish.",
      image: "/images/home/steam-2.jpg",
      href: "/detailing",
    },
    {
      title: "Paint Correction",
      description:
        "Professional correction to restore clarity, depth and shine.",
      image: "/images/home/buff-3.jpg",
      href: "/paint-correction",
    },
  ];

export default function Services() {
  return (
    <section
      className={styles.services}
      aria-labelledby="services-heading"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div className={styles.eyebrow}>
            <span>Our Services</span>
          </div>

          <h2 id="services-heading" className={styles.title}>
            Complete Vehicle Care
          </h2>

          <p className={styles.description}>
            From collision repair to detailing and paint correction,
            we deliver quality work and lasting results for every
            vehicle.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className={styles.card}
            >
              <div className={styles.cardInner}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={styles.image}
                  />
                </div>

                <div className={styles.cardContent}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}