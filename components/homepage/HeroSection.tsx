import Image from "next/image";
import { ArrowLink, OffsetButton, SectionEyebrow } from "./primitives";
import styles from "./homepage.module.css";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.heroInner}>
        <span className={styles.heroCircle} aria-hidden />
        <div className={styles.heroCopy}>
          <div>
            <SectionEyebrow>Employee Appreciation, Made Visible</SectionEyebrow>
            <h1 id="hero-heading" className={styles.heroHeading}>
              <span>GREAT WORK </span><span>SHOULD </span><span className={styles.purpleText}>NEVER </span><span>GO </span><span>UNSEEN.</span>
            </h1>
          </div>
          <div className={styles.heroBottom}>
            <p>EzRewards brings recognition, rewards, redemption,<br className={styles.desktopBreak} /> and insight into one clear appreciation journey.</p>
            <div className={styles.heroActions}>
              <OffsetButton href="#waitlist">Join the Waitlist</OffsetButton>
              <ArrowLink href="#how-it-works">See how it works</ArrowLink>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image className={styles.heroDashboard} src="/figma/homepage/recognition-feed-dashboard.png" alt="EzRewards recognition feed dashboard" width={724} height={407} priority />
          <div className={styles.rewardBadge}>
            <span className={styles.rewardBadgeArtwork}>
              <Image src="/figma/homepage/reward-sent-icon.svg" alt="" width={20} height={20} />
              <strong>Reward Sent</strong>
            </span>
          </div>
          <span className={styles.ownershipBadge}>
            <Image className={styles.ownershipBadgeArtwork} src="/figma/homepage/ownership-badge.svg" alt="Ownership" width={150} height={72} />
          </span>
          <span className={styles.cheersBadge}>
            <Image className={styles.cheersBadgeArtwork} src="/figma/homepage/cheers-badge.svg" alt="12 cheers" width={110} height={110} />
          </span>
        </div>
        <span className={styles.heroStar}>
          <Image className={styles.heroStarArtwork} src="/figma/homepage/hero-star.svg" alt="" width={56} height={56} />
        </span>
      </div>
    </section>
  );
}
