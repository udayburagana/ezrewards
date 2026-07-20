import Image from "next/image";
import type { FeatureShowcaseProps } from "./types";
import { Pill, SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

export function FeatureShowcase(props: FeatureShowcaseProps) {
  const sectionClass = `${styles.featureSection} ${styles[props.background]}`;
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

  return <section id={props.id} className={sectionClass}><div className={styles.featureInner}>{props.mediaSide === "left" ? <>{media}{copy}</> : <>{copy}{media}</>}</div></section>;
}
