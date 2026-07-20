import { audienceCards } from "./content";
import { SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

export function AudienceSection() {
  return (
    <section id="about" className={styles.audience}>
      <div className={styles.audienceInner}>
        <SectionEyebrow>Built For The Whole Company</SectionEyebrow>
        <h2>Broad enough for<br />everyone. Clear enough<br />for every day.</h2>
        <div className={styles.audienceGrid}>
          {audienceCards.map((card) => (
            <article data-testid="audience-card" key={card.title} className={`${styles.audienceCard} ${styles[card.color]}`}>
              <span aria-hidden>↗</span><div><h3>{card.title}</h3><p>{card.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
