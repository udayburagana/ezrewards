import Image from "next/image";
import type { CSSProperties } from "react";
import type { FeatureShowcaseProps } from "./types";
import { Pill, SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

export function FeatureShowcase(props: FeatureShowcaseProps) {
  const sectionClass = `${styles.featureSection} ${styles[props.background]} ${props.decorations ? styles.recognitionSection : ""}`;
  const copy = (
    <div className={styles.featureCopy}>
      <SectionEyebrow>{props.eyebrow}</SectionEyebrow>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      {props.tags && <div className={styles.pillRow}>{props.tags.map((tag) => <Pill key={tag}>{tag}</Pill>)}</div>}
      {props.cta && <a className={styles.featureCta} href={props.cta.href}>{props.cta.label}</a>}
    </div>
  );
  const media = (
    <div className={styles.featureMedia}>
      <Image src={props.mediaSrc} alt={props.mediaAlt} width={1280} height={850} sizes="(max-width: 768px) 90vw, 50vw" />
    </div>
  );

  return (
    <section id={props.id} className={sectionClass}>
      <div className={styles.featureInner}>
        {props.mediaSide === "left" ? <>{media}{copy}</> : <>{copy}{media}</>}
      </div>
      {props.decorations?.map((decoration) => (
        <div
          aria-hidden="true"
          className={`${styles.recognitionDecoration} ${styles[decoration.position]}`}
          data-testid="recognition-decoration"
          key={decoration.position}
        >
          <span
            className={styles.recognitionDecorationArtwork}
            style={{ "--recognition-decoration-rotation": `${decoration.rotation}deg` } as CSSProperties}
          >
            <Image src={decoration.src} alt="" width={80} height={80} />
          </span>
        </div>
      ))}
    </section>
  );
}
