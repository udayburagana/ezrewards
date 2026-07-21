import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(
  join(process.cwd(), "components/homepage/homepage.module.css"),
  "utf8",
);

describe("Hero ambient motion", () => {
  it("uses one shared two-second boomerang animation for all four decorations", () => {
    expect(css).toContain("animation:heroArtworkTilt 2s cubic-bezier(.5,0,.5,1) infinite alternate");
    expect(css).toContain(".rewardBadgeArtwork,.ownershipBadgeArtwork,.cheersBadgeArtwork,.heroStarArtwork");
    expect(css.match(/@keyframes heroArtworkTilt/g)).toHaveLength(1);
  });

  it("uses the Figma rotation ranges without animating the dashboard", () => {
    expect(css).toContain("--hero-artwork-start:10deg");
    expect(css).toContain("--hero-artwork-end:5deg");
    expect(css).toContain("--hero-artwork-start:0deg");
    expect(css).toContain("--hero-artwork-end:-5deg");
    expect(css).toMatch(/@keyframes heroArtworkTilt\{0%\{transform:rotate\(var\(--hero-artwork-start\)\)\}100%\{transform:rotate\(var\(--hero-artwork-end\)\)\}\}/);

    const dashboardRule = css.match(/\.heroDashboard\{([^}]*)\}/)?.[1] ?? "";
    expect(dashboardRule).not.toContain("animation:");
  });

  it("disables hero motion for reduced-motion users", () => {
    const reducedMotion = css.match(/@media\(prefers-reduced-motion:reduce\)\{([\s\S]*)\}\s*$/)?.[1] ?? "";
    expect(reducedMotion).toContain(
      ".rewardBadgeArtwork,.ownershipBadgeArtwork,.cheersBadgeArtwork,.heroStarArtwork{animation:none!important;transform:rotate(var(--hero-artwork-end))}",
    );
  });
});
