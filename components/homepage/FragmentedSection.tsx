import Image from "next/image";
import { problemCards } from "./content";
import { SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

const decorations = [
  ["/figma/homepage/fragmented-decoration-left.svg", styles.fragmentLeft],
  ["/figma/homepage/fragmented-decoration-right.svg", styles.fragmentRight],
  ["/figma/homepage/fragmented-decoration-center.svg", styles.fragmentCenter],
] as const;

export function FragmentedSection() {
  return (
    <section id="how-it-works" className={styles.fragmented}>
      <div className={styles.fragmentHeading}>
        <SectionEyebrow light>Appreciation Gets Fragmented</SectionEyebrow>
        <h2>A thank-you in one tool.<br />A reward in another.<br />The bigger picture nowhere.</h2>
      </div>
      <div className={styles.problemGrid}>
        {problemCards.map((card) => (
          <article key={card.title} className={styles.problemCard}>
            <h3>{card.title}</h3><p>{card.description}</p>
          </article>
        ))}
      </div>
      {decorations.map(([src, className]) => <Image key={src} className={className} src={src} alt="" width={95} height={95} />)}
    </section>
  );
}
