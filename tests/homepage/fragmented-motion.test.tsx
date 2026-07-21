import { act, render, screen, within } from "@testing-library/react";
import { Profiler } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FragmentedMotionSection } from "@/components/homepage/FragmentedMotionSection";
import { Homepage } from "@/components/homepage/Homepage";

let observerCallback: IntersectionObserverCallback;
const observe = vi.fn();
const disconnect = vi.fn();

function setReducedMotion(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  );
}

function intersect(isIntersecting: boolean, intersectionRatio: number) {
  act(() => {
    observerCallback(
      [{ isIntersecting, intersectionRatio } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
}

describe("Fragmented motion comparison", () => {
  beforeEach(() => {
    setReducedMotion(false);
    observe.mockClear();
    disconnect.mockClear();
    const MockIntersectionObserver = vi.fn(function (
      this: IntersectionObserver,
      callback: IntersectionObserverCallback,
      options?: IntersectionObserverInit,
    ) {
      observerCallback = callback;
      Object.assign(this, {
        observe,
        disconnect,
        options,
        unobserve: vi.fn(),
        takeRecords: vi.fn(),
        root: null,
        rootMargin: "0px",
        thresholds: [0.35],
      });
    });
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("hides the original section and keeps the motion comparison", () => {
    render(<Homepage />);
    const original = document.getElementById("how-it-works");
    const comparison = document.getElementById(
      "fragmented-motion-comparison",
    );

    expect(original).not.toBeInTheDocument();
    expect(comparison).toBeInTheDocument();
    expect(comparison).toHaveAttribute(
      "aria-labelledby",
      "fragmented-motion-heading",
    );
    expect(
      document.getElementById("fragmented-motion-heading"),
    ).toHaveTextContent(
      "A thank-you in one tool.A reward in another.The bigger picture nowhere.",
    );
  });

  it("renders three semantic motion cards in heading-line order", () => {
    render(<FragmentedMotionSection />);
    const cards = screen.getAllByTestId("fragmented-motion-card");

    expect(cards).toHaveLength(3);
    expect(
      cards.map((card) => within(card).getByRole("heading").textContent),
    ).toEqual([
      "Thank-you isolated in recognition",
      "Reward isolated in rewards",
      "No connected company view",
    ]);
    expect(cards[0]).toHaveTextContent(
      "A recognition message and its reactions remain isolated inside a chat tool.",
    );
    expect(cards[1]).toHaveTextContent(
      "A reward transaction updates Maya's balance inside a separate rewards tool.",
    );
    expect(cards[2]).toHaveTextContent(
      "Recognition and reward systems repeatedly fail to form a shared company timeline.",
    );
    expect(
      document.querySelector("#fragmented-motion-comparison [aria-live]"),
    ).not.toBeInTheDocument();
  });

  it("begins inactive and activates at the shared observer threshold", () => {
    render(<FragmentedMotionSection />);
    const grid = screen.getByTestId("fragmented-motion-grid");

    expect(grid).toHaveAttribute("data-active", "false");
    expect(IntersectionObserver).toHaveBeenCalledOnce();
    expect(IntersectionObserver).toHaveBeenCalledWith(expect.any(Function), {
      threshold: 0.35,
    });
    expect(observe).toHaveBeenCalledWith(grid);

    intersect(true, 0.35);

    expect(grid).toHaveAttribute("data-active", "true");
  });

  it("pauses outside the viewport and ignores equivalent active callbacks", () => {
    const onRender = vi.fn();
    render(
      <Profiler id="fragmented-motion" onRender={onRender}>
        <FragmentedMotionSection />
      </Profiler>,
    );
    const grid = screen.getByTestId("fragmented-motion-grid");

    intersect(true, 0.6);
    expect(grid).toHaveAttribute("data-active", "true");
    const commitsAfterActivation = onRender.mock.calls.length;

    intersect(true, 0.8);
    expect(grid).toHaveAttribute("data-active", "true");
    expect(onRender).toHaveBeenCalledTimes(commitsAfterActivation);

    intersect(false, 0);
    expect(grid).toHaveAttribute("data-active", "false");
    const commitsAfterPause = onRender.mock.calls.length;

    intersect(false, 0);
    expect(grid).toHaveAttribute("data-active", "false");
    expect(onRender).toHaveBeenCalledTimes(commitsAfterPause);
  });

  it("disconnects the one grid observer on unmount", () => {
    const { unmount } = render(<FragmentedMotionSection />);

    unmount();

    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("skips observation and exposes completed content for reduced motion", () => {
    setReducedMotion(true);
    render(<FragmentedMotionSection />);
    const grid = screen.getByTestId("fragmented-motion-grid");

    expect(grid).toHaveAttribute("data-reduced-motion", "true");
    expect(IntersectionObserver).not.toHaveBeenCalled();
    expect(screen.getByText("Amazing work on the launch!")).toBeInTheDocument();
    expect(screen.getByText("♥ 12")).toBeInTheDocument();
    expect(screen.getByText("👏 6")).toBeInTheDocument();
    expect(screen.getByText("500")).toBeInTheDocument();
    expect(screen.getByText("No shared timeline")).toBeInTheDocument();
  });

  it("defines synchronized, scoped, reduced-motion-safe CSS", () => {
    const css = readFileSync(
      join(process.cwd(), "components/homepage/homepage.module.css"),
      "utf8",
    );

    expect(css).toContain(
      ".fragmentedMotion{position:relative;height:810px",
    );
    expect(css).toContain("grid-template-columns:repeat(3,1fr)");
    expect(css).toContain("animation-duration:5.2s");
    expect(css).toContain("animation-play-state:paused");
    const fragmentedCss = css.split("/* Updated Figma frame 119:407 */")[0];
    expect(fragmentedCss).not.toContain("animation-delay:");
    expect(css).toContain(
      ".fragmentedMotionTypedText,.fragmentedMotionMessageCursor{animation-timing-function:steps(27,end)}",
    );
    expect(css).toContain(
      "@media(max-width:1199px){.fragmentedMotion{height:auto}",
    );
    expect(css).toContain(
      "35.57%,38.46%{opacity:1;transform:scaleX(.78) translate3d(0,0,0)}",
    );
    expect(css).toContain(
      '.fragmentedMotionGrid[data-active="true"] .fragmentedMotionAnimated{animation-play-state:running}',
    );
    expect(css).toMatch(
      /@media\(prefers-reduced-motion:reduce\)[\s\S]*\.fragmentedMotionAnimated\{animation:none!important;transition:none!important\}/,
    );
    expect(css).toContain(
      ".fragmentedMotionNumberFinal{opacity:1;transform:translate3d(0,0,0)}",
    );
    expect(css).toContain(
      ".fragmentedMotionDecorationLeft,.fragmentedMotionDecorationRight,.fragmentedMotionDecorationCenter{position:absolute;z-index:1;pointer-events:none}",
    );
    expect(css).toContain(
      ".fragmentedMotionDecorationLeft{bottom:28px;left:32px;width:68px;height:68px}",
    );
    expect(css).toContain(
      ".fragmentedMotionDecorationRight{right:32px;bottom:28px;width:68px;height:68px}",
    );
    expect(css).toContain(
      ".fragmentedMotionDecorationCenter{top:auto;right:calc(50% - 35px);bottom:22px;left:auto;width:70px;height:70px;opacity:.55}",
    );
    expect(css).toContain(
      ".fragmentedMotionConnectorLeft,.fragmentedMotionConnectorRight{opacity:1;transform:scaleX(.68) translate3d(0,0,0)}",
    );

    const comparisonKeyframes = css
      .split(/\r?\n/)
      .filter((line) => line.startsWith("@keyframes fragmentedMotion"));
    expect(comparisonKeyframes.length).toBeGreaterThan(5);
    for (const keyframes of comparisonKeyframes) {
      expect(keyframes).not.toMatch(
        /(?:width|height|top|right|bottom|left|margin|padding):/,
      );
    }
  });
});
