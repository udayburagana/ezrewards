import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { FeatureStack } from "@/components/homepage/FeatureStack";
import { Homepage } from "@/components/homepage/Homepage";

describe("FeatureStack", () => {
  it("renders the configured features in their original order", () => {
    render(<FeatureStack />);

    const panels = screen.getAllByTestId("feature-stack-panel");
    expect(panels).toHaveLength(3);
    expect(
      panels.map((panel) =>
        ["Recognition", "Rewards + Wallet", "Reports + AI"].find((label) =>
          within(panel).queryByText(label, { exact: true }),
        ),
      ),
    ).toEqual(["Recognition", "Rewards + Wallet", "Reports + AI"]);
  });

  it("preserves feature ids, backgrounds, and media sides", () => {
    render(<FeatureStack />);

    const panels = screen.getAllByTestId("feature-stack-panel");
    const sections = panels.map((panel) => panel.querySelector("section"));

    expect(sections.map((section) => section?.id)).toEqual(["product", "pricing", "reports"]);
    expect(sections[0]?.className).toMatch(/lime/);
    expect(sections[1]?.className).toMatch(/coral/);
    expect(sections[2]?.className).toMatch(/purple/);

    const childKinds = panels.map((panel) => {
      const inner = panel.querySelector("section > div");
      return Array.from(inner?.children ?? []).map((child) =>
        child.querySelector("img") ? "media" : "copy",
      );
    });
    expect(childKinds).toEqual([
      ["copy", "media"],
      ["media", "copy"],
      ["copy", "media"],
    ]);
  });

  it("assigns an increasing stack index to every panel", () => {
    render(<FeatureStack />);

    expect(
      screen.getAllByTestId("feature-stack-panel").map((panel) =>
        panel.style.getPropertyValue("--feature-stack-index"),
      ),
    ).toEqual(["0", "1", "2"]);
  });

  it("uses viewport-height stages without changing sticky positioning", () => {
    const css = readFileSync("components/homepage/homepage.module.css", "utf8");

    expect(css).toContain(
      ".featureStack{position:relative}.featureStackPanel,.featureStackPanel .featureSection{height:100svh}.featureStackPanel{position:sticky;top:0",
    );
    expect(css).toContain(
      "@media(prefers-reduced-motion:reduce){.featureStackPanel{position:relative;top:auto;z-index:auto}.featureStackPanel,.featureStackPanel .featureSection{height:100svh}}",
    );
  });

  it("keeps feature ids unique", () => {
    const { container } = render(<FeatureStack />);

    for (const id of ["product", "pricing", "reports"]) {
      expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
  });

  it("keeps FeatureStack and FeatureShowcase server-rendered", () => {
    const stackSource = readFileSync("components/homepage/FeatureStack.tsx", "utf8");
    const showcaseSource = readFileSync("components/homepage/FeatureShowcase.tsx", "utf8");

    expect(stackSource).not.toMatch(/^\s*["']use client["']/m);
    expect(showcaseSource).not.toMatch(/^\s*["']use client["']/m);
  });

  it("places the stack between Appreciation Loop and Audience on the homepage", () => {
    const { container } = render(<Homepage />);
    const mainChildren = Array.from(container.querySelector("main")?.children ?? []);
    const stack = screen.getByTestId("feature-stack");
    const appreciation = screen.getByText("The Appreciation Loop").closest("section");
    const audience = screen.getByText("Built For The Whole Company").closest("section");

    expect(mainChildren.indexOf(stack)).toBe(mainChildren.indexOf(appreciation!) + 1);
    expect(mainChildren.indexOf(audience!)).toBe(mainChildren.indexOf(stack) + 1);
    for (const id of ["product", "pricing", "reports"]) {
      expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
  });
});
