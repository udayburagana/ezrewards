import { AppreciationLoopSection } from "./AppreciationLoopSection";
import { AudienceSection } from "./AudienceSection";
import { EarlyAccessSection } from "./EarlyAccessSection";
import { FeatureStack } from "./FeatureStack";
import { FragmentedSection } from "./FragmentedSection";
import { FragmentedMotionSection } from "./FragmentedMotionSection";
import { HeroSection } from "./HeroSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./homepage.module.css";

const SHOW_STATIC_FRAGMENTED_SECTION = false;

export function Homepage() {
  return (
    <div className={styles.homepage}>
      <SiteHeader />
      <main>
        <HeroSection />
        {SHOW_STATIC_FRAGMENTED_SECTION && <FragmentedSection />}
        <FragmentedMotionSection />
        <AppreciationLoopSection />
        <FeatureStack />
        <AudienceSection />
        <EarlyAccessSection />
      </main>
      <SiteFooter />
    </div>
  );
}
