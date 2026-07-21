import { readFileSync } from "node:fs";
import { act, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeatureStack } from "@/components/homepage/FeatureStack";

let frameCallback: FrameRequestCallback | undefined;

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

function flushFrame() {
  const callback = frameCallback;
  frameCallback = undefined;
  act(() => callback?.(performance.now()));
}

describe("Recognition scroll motion", () => {
  beforeEach(() => {
    setReducedMotion(false);
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    frameCallback = undefined;
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((callback: FrameRequestCallback) => {
        frameCallback = callback;
        return 1;
      }),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
  });

  afterEach(() => vi.unstubAllGlobals());

  it("wraps only Recognition and renders its three Figma decorations", () => {
    render(<FeatureStack />);

    const panels = screen.getAllByTestId("feature-stack-panel");
    const recognition = within(panels[0]).getByTestId("recognition-entrance");
    const decorations = within(recognition).getAllByTestId("recognition-decoration");

    expect(decorations).toHaveLength(3);
    expect(decorations.map((item) => item.querySelector("img")?.getAttribute("src"))).toEqual([
      "/figma/homepage/recognition-decoration-top-right.svg",
      "/figma/homepage/recognition-decoration-bottom-right.svg",
      "/figma/homepage/recognition-decoration-bottom-left.svg",
    ]);
    expect(within(panels[1]).queryByTestId("recognition-entrance")).toBeNull();
    expect(within(panels[2]).queryByTestId("recognition-entrance")).toBeNull();
  });

  it("scrubs progress from 0 to 1 and reverses with scroll", () => {
    render(<FeatureStack />);
    const entrance = screen.getByTestId("recognition-entrance");
    let top = 850;
    vi.spyOn(entrance, "getBoundingClientRect").mockImplementation(
      () => ({ top } as DOMRect),
    );

    flushFrame();
    expect(entrance.style.getPropertyValue("--recognition-progress")).toBe("0");

    top = 525;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(Number(entrance.style.getPropertyValue("--recognition-progress"))).toBeCloseTo(0.5, 5);

    top = 200;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(entrance.style.getPropertyValue("--recognition-progress")).toBe("1");

    top = 525;
    act(() => window.dispatchEvent(new Event("scroll")));
    flushFrame();
    expect(Number(entrance.style.getPropertyValue("--recognition-progress"))).toBeCloseTo(0.5, 5);
  });

  it("clamps progress and batches repeated scroll events into one frame", () => {
    render(<FeatureStack />);
    const entrance = screen.getByTestId("recognition-entrance");
    let top = 1000;
    vi.spyOn(entrance, "getBoundingClientRect").mockImplementation(
      () => ({ top } as DOMRect),
    );

    flushFrame();
    expect(entrance.style.getPropertyValue("--recognition-progress")).toBe("0");

    vi.mocked(requestAnimationFrame).mockClear();
    top = 0;
    act(() => {
      window.dispatchEvent(new Event("scroll"));
      window.dispatchEvent(new Event("scroll"));
    });
    expect(requestAnimationFrame).toHaveBeenCalledOnce();
    flushFrame();
    expect(entrance.style.getPropertyValue("--recognition-progress")).toBe("1");
  });

  it("settles immediately and skips listeners for reduced motion", () => {
    setReducedMotion(true);
    const addEventListener = vi.spyOn(window, "addEventListener");
    render(<FeatureStack />);

    expect(screen.getByTestId("recognition-entrance").style.getPropertyValue("--recognition-progress")).toBe("1");
    expect(addEventListener).not.toHaveBeenCalledWith("scroll", expect.any(Function), expect.anything());
  });

  it("removes listeners and cancels a pending frame on unmount", () => {
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<FeatureStack />);
    unmount();

    expect(removeEventListener).toHaveBeenCalledWith("scroll", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith("resize", expect.any(Function));
    expect(cancelAnimationFrame).toHaveBeenCalledWith(1);
  });

  it("defines responsive distances, scroll ranges, and reduced-motion fallback", () => {
    const css = readFileSync("components/homepage/homepage.module.css", "utf8");

    expect(css).toContain("--recognition-content-distance:700px");
    expect(css).toContain("--recognition-decoration-distance:200px");
    expect(css).toContain("--recognition-copy-progress:");
    expect(css).toContain("--recognition-top-progress:");
    expect(css).toContain("--recognition-bottom-right-progress:");
    expect(css).toContain("--recognition-bottom-left-progress:");
    expect(css).toContain("--recognition-content-distance:min(55vw,480px)");
    expect(css).toContain("--recognition-decoration-distance:140px");
    expect(css).toContain("--recognition-content-distance:85vw");
    expect(css).toContain("--recognition-decoration-distance:96px");
    expect(css).toMatch(/@media\(prefers-reduced-motion:reduce\)[\s\S]*--recognition-progress:1/);
  });
});
