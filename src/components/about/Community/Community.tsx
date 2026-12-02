import Image from "next/image";
import styles from "./Community.module.scss";

const communityItems = [
  {
    image: "/images/about/baseball.jpg",
    alt: "Athens Little League players and coaches gathered in front of a Birdsall's Auto Works sponsorship banner.",
    label: "Supporting the Next Generation",
    title: ["Proud Sponsor of", "Athens Little League"],
  },
  {
    image: "/images/about/ribbon.jpg",
    alt: "Community members gathered outside Birdsall's Auto Works for a ribbon-cutting ceremony.",
    label: "Local Connections",
    title: ["Celebrating", "Together"],
  },
  {
    image: "/images/about/theater.jpg",
    alt: "Birdsall's Auto Works recognized as a sponsor during a community event.",
    label: "Giving Back",
    title: ["Supporting Our", "Community"],
  },
];

export default function Community() {
  return (
    <section
      className={styles.section}
      aria-labelledby="community-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Rooted in the Valley
          </p>

          <h2
            id="community-title"
            className={styles.title}
          >
            More Than a Place to Work.
          </h2>

          <p className={styles.tagline}>
            It&apos;s the place we call home.
          </p>
        </div>

        <figure className={styles.hometown}>
          <div className={styles.hometownPhoto}>
            <Image
              src="/images/about/athens.jpg"
              alt="A scenic overlook of Athens, Pennsylvania, surrounded by the wooded hills of the Valley."
              fill
              sizes="(max-width: 768px) 100vw, 90vw"
              className={styles.image}
            />
          </div>

          <figcaption className={styles.photoCaption}>
            <span>The Place We Call Home</span>
            <span>Athens, Pennsylvania</span>
          </figcaption>
        </figure>

        <div className={styles.introduction}>
          <div className={styles.statement}>
            <h3 className={styles.statementTitle}>
              Local Roots.
              <br />
              Lasting Connections.
            </h3>

            <div
              className={styles.stripes}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className={styles.copy}>
            <p>
              Athens isn&apos;t just where we do
              business. It&apos;s where our story
              began.
            </p>

            <p>
              Having grown up in Athens, Tyler
              understands the importance of
              supporting the people, organizations
              and independent businesses that make
              the Valley special.
            </p>

            <p>
              From sponsoring Athens Little League
              to supporting community events, we
              take pride in giving back to the
              community that has supported us along
              the way.
            </p>
          </div>
        </div>

        <div className={styles.gallery}>
          {communityItems.map((item) => (
            <figure
              key={item.image}
              className={styles.figure}
            >
              <div className={styles.galleryPhoto}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 600px) 90vw, 33vw"
                  className={styles.image}
                />
              </div>

              <figcaption className={styles.galleryCaption}>
                <span className={styles.captionLabel}>
                  {item.label}
                </span>

                <h3 className={styles.captionTitle}>
                  <span>{item.title[0]}</span>{" "}
                  <span>{item.title[1]}</span>
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.closing}>
          <span
            className={styles.closingRule}
            aria-hidden="true"
          />

          <p>
            Proud to call the Valley home.
          </p>

          <span
            className={styles.closingRule}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}