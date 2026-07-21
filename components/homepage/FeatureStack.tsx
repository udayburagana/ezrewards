import type { CSSProperties } from "react";
import { featureShowcases } from "./content";
import { FeatureShowcase } from "./FeatureShowcase";
import { RecognitionEntrance } from "./RecognitionEntrance";
import styles from "./homepage.module.css";

type FeatureStackPanelStyle = CSSProperties & {
  "--feature-stack-index": number;
};

export function FeatureStack() {
  return (
    <div className={styles.featureStack} data-testid="feature-stack">
      {featureShowcases.map((feature, index) => {
        const panelStyle: FeatureStackPanelStyle = {
          "--feature-stack-index": index,
        };

        const showcase = <FeatureShowcase {...feature} />;

        return (
          <div
            className={styles.featureStackPanel}
            data-testid="feature-stack-panel"
            key={feature.id}
            style={panelStyle}
          >
            {feature.id === "product" ? (
              <RecognitionEntrance>{showcase}</RecognitionEntrance>
            ) : (
              showcase
            )}
          </div>
        );
      })}
    </div>
  );
}
