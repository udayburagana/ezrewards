import { EarlyAccessForm } from "./EarlyAccessForm";
import { SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

export function EarlyAccessSection() {
  return (
    <section id="waitlist" className={styles.earlyAccess}>
      <div className={styles.earlyInner}>
        <div className={styles.earlyCopy}>
          <SectionEyebrow>Early Access</SectionEyebrow>
          <h2 aria-label="Build a culture people can see.">
            <span>Build a culture people{" "}</span>
            <span>can see.</span>
          </h2>
          <h3>We’re opening early access for selected companies.</h3>
          <p className={styles.earlyDescription}>Share a few details about your company. We’ll review them and contact you when early access becomes available.</p>
        </div>
        <EarlyAccessForm />
      </div>
    </section>
  );
}
