import { readFileSync } from "node:fs";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeatureStack } from "@/components/homepage/FeatureStack";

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

describe("Recognition entrance motion", () => {
  beforeEach(() => {
    setReducedMotion(false);
    observe.mockClear();
    disconnect.mockClear();
    const MockIntersectionObserver = vi.fn(function (
      this: IntersectionObserver,
      callback: IntersectionObserverCallback,
    ) {
      observerCallback = callback;
      Object.assign(this, {
        observe,
        disconnect,
        unobserve: vi.fn(),
        takeRecords: vi.fn(),
        root: null,
        rootMargin: "0px",
        thresholds: [0, 0.25],
      });
    });
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("wraps only Recognition and renders its three Figma decorations", () => {
    render(<FeatureStack />);

    const panels = screen.getAllByTestId("feature-stack-panel");
    const recognition = within(panels[0]).getByTestId("recognition-entrance");
    const decorations = within(recognition).getAllByTestId(
      "recognition-decoration",
    );

    expect(decorations).toHaveLength(3);
    expect(
      decorations.map((decoration) =>
        decoration.querySelector("img")?.getAttribute("src"),
      ),
    ).toEqual([
      "/figma/homepage/recognition-decoration-top-right.svg",
      "/figma/homepage/recognition-decoration-bottom-right.svg",
      "/figma/homepage/recognition-decoration-bottom-left.svg",
    ]);
    expect(
      decorations.map((decoration) =>
        decoration.firstElementChild?.getAttribute("style"),
      ),
    ).toEqual([
      "--recognition-decoration-rotation: -18.58deg;",
      "--recognition-decoration-rotation: -53.83deg;",
      "--recognition-decoration-rotation: 0deg;",
    ]);
    expect(within(panels[1]).queryByTestId("recognition-entrance")).toBeNull();
    expect(within(panels[2]).queryByTestId("recognition-entrance")).toBeNull();
    expect(within(panels[1]).queryByTestId("recognition-decoration")).toBeNull();
    expect(within(panels[2]).queryByTestId("recognition-decoration")).toBeNull();
  });

  it("enters once at 25 percent visibility and never resets", async () => {
    render(<FeatureStack />);
    const entrance = screen.getByTestId("recognition-entrance");

    await waitFor(() =>
      expect(entrance).toHaveAttribute("data-state", "waiting"),
    );
    expect(IntersectionObserver).toHaveBeenCalledWith(expect.any(Function), {
      threshold: [0, 0.25],
    });
    expect(observe).toHaveBeenCalledWith(entrance);

    intersect(true, 0.24);
    expect(entrance).toHaveAttribute("data-state", "waiting");

    intersect(true, 0.25);
    expect(entrance).toHaveAttribute("data-state", "entered");
    expect(disconnect).toHaveBeenCalledOnce();

    intersect(false, 0);
    expect(entrance).toHaveAttribute("data-state", "entered");
  });

  it("shows the settled state without observing for reduced motion", async () => {
    setReducedMotion(true);
    render(<FeatureStack />);

    await waitFor(() =>
      expect(screen.getByTestId("recognition-entrance")).toHaveAttribute(
        "data-state",
        "entered",
      ),
    );
    expect(IntersectionObserver).not.toHaveBeenCalled();
  });

  it("shows the settled state when IntersectionObserver is unavailable", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<FeatureStack />);

    await waitFor(() =>
      expect(screen.getByTestId("recognition-entrance")).toHaveAttribute(
        "data-state",
        "entered",
      ),
    );
  });

  it("defines the exact desktop, responsive, and reduced-motion contracts", () => {
    const css = readFileSync(
      "components/homepage/homepage.module.css",
      "utf8",
    );

    expect(css).toContain("--recognition-content-distance:700px");
    expect(css).toContain("--recognition-decoration-distance:200px");
    expect(css).toContain("transition:transform 550ms ease-in-out");
    expect(css).toContain("transition:transform 550ms ease-out 200ms");
    expect(css).toContain("transition:transform 550ms ease-out 300ms");
    expect(css).toContain("transition:transform 500ms ease-out 400ms");
    expect(css).toContain(
      "transform:rotate(var(--recognition-decoration-rotation))",
    );
    expect(css).toContain("--recognition-content-distance:min(55vw,480px)");
    expect(css).toContain("--recognition-decoration-distance:140px");
    expect(css).toContain("--recognition-content-distance:85vw");
    expect(css).toContain("--recognition-decoration-distance:96px");
    expect(css).toMatch(
      /@media\(prefers-reduced-motion:reduce\)[\s\S]*\.recognitionEntrance[\s\S]*transition:none!important/,
    );
  });
});
