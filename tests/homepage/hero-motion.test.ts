import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(
  join(process.cwd(), "components/homepage/homepage.module.css"),
  "utf8",
);

describe("Hero ambient motion", () => {
  it.each([
    ["rewardBadge", "rewardFloat", "6.5s"],
    ["ownershipBadge", "ownershipFloat", "5.2s"],
    ["cheersBadge", "cheersFloat", "7.8s"],
    ["heroStar", "starFloat", "4.7s"],
  ])("assigns %s an independent transform animation", (selector, name, duration) => {
    expect(css).toMatch(
      new RegExp(
        `\\.${selector}\\{[^}]*animation:${name} ${duration} ease-in-out infinite alternate`,
      ),
    );
  });

  it("keeps the dashboard outside the ambient animation system", () => {
    const dashboardRule = css.match(/\.heroDashboard\{([^}]*)\}/)?.[1] ?? "";
    expect(dashboardRule).not.toContain("animation:");
    expect(dashboardRule).not.toContain("will-change:");
  });

  it("uses transform-only keyframes", () => {
    const keyframes = [
      ...css.matchAll(
        /@keyframes (?:rewardFloat|ownershipFloat|cheersFloat|starFloat)\{([\s\S]*?)\}\}/g,
      ),
    ];

    expect(keyframes).toHaveLength(4);
    for (const [, body] of keyframes) {
      expect(body).toContain("transform:");
      expect(body).not.toMatch(
        /(?:width|height|top|right|bottom|left|margin|padding|opacity):/,
      );
    }
  });

  it("disables ambient animation for reduced motion and preserves the reward tilt", () => {
    const reducedMotion =
      css.match(/@media\(prefers-reduced-motion:reduce\)\{([\s\S]*)\}\s*$/)?.[1] ?? "";

    expect(reducedMotion).toContain(
      ".rewardBadge,.ownershipBadge,.cheersBadge,.heroStar{animation:none!important}",
    );
    expect(reducedMotion).toContain(".rewardBadge{transform:rotate(10deg)}");
  });
});
