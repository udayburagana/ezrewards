import type { CSSProperties } from "react";
import { loopCards } from "./content";
import { SectionEyebrow } from "./primitives";
import { TypewriterPhrase } from "./TypewriterPhrase";
import styles from "./homepage.module.css";

type RotationProperties = CSSProperties & {
  "--base-rotation": string;
  "--hover-rotation": string;
};

export function AppreciationLoopSection() {
  return (
    <section className={styles.loopSection}>
      <div className={styles.loopInner}>
        <SectionEyebrow>The Appreciation Loop</SectionEyebrow>
        <h2>
          From “<span className={styles.srOnly}>nice work</span>
          <TypewriterPhrase />” to a{" "}<br />culture you can actually see.
        </h2>
        <div className={styles.loopCards}>
          {loopCards.map((card) => {
            const rotationStyle: RotationProperties = {
              "--base-rotation": `${card.rotation}deg`,
              "--hover-rotation": `${card.rotation * -1}deg`,
            };

            return (
              <article data-testid="loop-card" className={styles.loopCard} key={card.number} style={rotationStyle}>
                <span>{card.number}</span>
                <div><h3>{card.title}</h3><p>{card.description}</p></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
