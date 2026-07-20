import Image from "next/image";
import { FragmentedMotionCards } from "./FragmentedMotionCards";
import { SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

const decorations = [
  [
    "/figma/homepage/fragmented-decoration-left.svg",
    styles.fragmentedMotionDecorationLeft,
  ],
  [
    "/figma/homepage/fragmented-decoration-right.svg",
    styles.fragmentedMotionDecorationRight,
  ],
  [
    "/figma/homepage/fragmented-decoration-center.svg",
    styles.fragmentedMotionDecorationCenter,
  ],
] as const;

export function FragmentedMotionSection() {
  return (
    <section
      id="fragmented-motion-comparison"
      className={styles.fragmentedMotion}
      aria-labelledby="fragmented-motion-heading"
    >
      <div className={styles.fragmentedMotionHeading}>
        <SectionEyebrow light>
          Appreciation Gets <span>Fragmented</span>
        </SectionEyebrow>
        <h2 id="fragmented-motion-heading">
          A thank-you in one tool.<br />A reward in another.<br />The bigger picture nowhere.
        </h2>
      </div>
      <FragmentedMotionCards />
      {decorations.map(([src, className]) => (
        <Image
          key={src}
          className={className}
          src={src}
          alt=""
          width={95}
          height={95}
        />
      ))}
    </section>
  );
}
