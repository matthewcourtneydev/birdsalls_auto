import Image from "next/image";
import Link from "next/link";
import styles from "./UnderstandingPaint.module.scss";

export default function UnderstandingPaint() {
  return (
    <section
      className={styles.section}
      aria-labelledby="understanding-paint-title"
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            Understanding Your Finish
          </p>

          <h2
            id="understanding-paint-title"
            className={styles.title}
          >
            It's More Than
            <br />
            Skin Deep.
          </h2>

          <p className={styles.tagline}>
            Great paint starts beneath the shine.
          </p>

          <p className={styles.description}>
            Your vehicle's finish is made up of several
            layers, each serving a different purpose.
            Over time, everyday exposure, improper
            washing and general wear can leave
            imperfections in the outermost layer of
            your paint.
          </p>

          <p className={styles.description}>
            Paint correction carefully refines the
            clear coat to reduce these imperfections
            and restore the depth, clarity and gloss
            of your vehicle's finish.
          </p>

          <div className={styles.details}>
            <div className={styles.detail}>
              <h3>What Can Be Corrected?</h3>

              <p>
                Swirl marks, light scratches, hazing,
                mild oxidation and other suitable
                surface imperfections.
              </p>
            </div>

            <div className={styles.detail}>
              <h3>When Is Repair Needed?</h3>

              <p>
                Deeper scratches that penetrate the
                clear coat or underlying paint may
                require touch-up or refinishing through
                our{" "}
                <Link href="/auto-body-repair">
                  auto body repair services
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <figure className={styles.figure}>
          <div className={styles.figureHeader}>
            <span>Technical Illustration</span>
            <span>Fig. 01</span>
          </div>

          <div className={styles.diagram}>
            <Image
              src="/images/paint/diagram.png"
              alt="Illustrated cross-section of automotive paint showing the clear coat, base coat, primer and body panel, with examples of swirl marks, surface scratches and deeper paint damage."
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 55vw"
              className={styles.image}
            />
          </div>

          <figcaption className={styles.caption}>
            <span className={styles.captionTitle}>
              Anatomy of Automotive Paint
            </span>

            <span className={styles.captionNote}>
              Simplified illustration. Not to scale.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}