import { act, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppreciationLoopSection } from "@/components/homepage/AppreciationLoopSection";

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

function intersect(isIntersecting: boolean) {
  act(() => {
    observerCallback(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
}

function advance(milliseconds: number) {
  act(() => vi.advanceTimersByTime(milliseconds));
}

function advanceRepeatedly(milliseconds: number, count: number) {
  for (let index = 0; index < count; index += 1) {
    advance(milliseconds);
  }
}

function finishPhraseCycle() {
  advance(1400);
  advanceRepeatedly(45, 9);
  advance(250);
  advanceRepeatedly(85, 9);
}

describe("Appreciation Loop animation", () => {
  beforeEach(() => {
    vi.useFakeTimers();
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
        thresholds: [0],
      });
    });
    vi.stubGlobal(
      "IntersectionObserver",
      MockIntersectionObserver,
    );
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("initially exposes static nice work accessibly and waits for intersection", () => {
    render(<AppreciationLoopSection />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /from “nice work” to a culture you can actually see\./i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );

    advance(5000);

    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );
  });

  it("keeps the typewriter heading to two lines in a viewport-height section", () => {
    const { container } = render(<AppreciationLoopSection />);
    const heading = screen.getByRole("heading", { level: 2 });
    const css = readFileSync(
      join(process.cwd(), "components/homepage/homepage.module.css"),
      "utf8",
    );

    expect(heading.querySelectorAll("br")).toHaveLength(1);
    expect(screen.getByTestId("typewriter-active-phrase")).toBeInTheDocument();
    expect(container.querySelector("section")?.className).toMatch(/loopSection/);
    expect(css).toMatch(/\.loopSection\{[^}]*height:100svh/);
  });

  it("deletes nice work one character at a time and types great job", () => {
    render(<AppreciationLoopSection />);
    intersect(true);

    advance(1400);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );

    advance(45);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice wor",
    );

    advanceRepeatedly(45, 8);
    expect(screen.getByTestId("typewriter-active-phrase")).toBeEmptyDOMElement();

    advance(250);
    advance(85);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent("g");

    advanceRepeatedly(85, 8);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "great job",
    );
  });

  it("cycles through well done and returns to nice work", () => {
    render(<AppreciationLoopSection />);
    intersect(true);
    const phrase = screen.getByTestId("typewriter-active-phrase");
    finishPhraseCycle();
    expect(phrase).toHaveTextContent("great job");

    finishPhraseCycle();
    expect(phrase).toHaveTextContent("well done");

    finishPhraseCycle();
    expect(phrase).toHaveTextContent("nice work");
  });

  it("pauses off-screen and resumes the remaining delay", () => {
    render(<AppreciationLoopSection />);
    intersect(true);
    advance(1000);
    intersect(false);

    advance(5000);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );

    intersect(true);
    advance(399);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );

    advance(46);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice wor",
    );
  });

  it("preserves a partial character delay when pausing mid-deletion", () => {
    render(<AppreciationLoopSection />);
    intersect(true);
    advance(1400 + 45);
    advance(20);
    intersect(false);

    advance(5000);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice wor",
    );

    intersect(true);
    advance(24);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice wor",
    );

    advance(1);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice wo",
    );
  });

  it("clears its timer and disconnects its observer on unmount", () => {
    const clearTimeoutSpy = vi.spyOn(window, "clearTimeout");
    const { unmount } = render(<AppreciationLoopSection />);
    intersect(true);

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(disconnect).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps nice work static and hides the cursor for reduced motion", () => {
    setReducedMotion(true);
    render(<AppreciationLoopSection />);

    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );
    expect(screen.queryByTestId("typewriter-cursor")).not.toBeInTheDocument();
    expect(IntersectionObserver).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stays static when observer browser APIs are unavailable", () => {
    vi.unstubAllGlobals();

    render(<AppreciationLoopSection />);

    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );
    advance(5000);
    expect(screen.getByTestId("typewriter-active-phrase")).toHaveTextContent(
      "nice work",
    );
  });

  it("keeps five card labels and assigns base and inverse rotation variables", () => {
    render(<AppreciationLoopSection />);
    const cards = screen.getAllByTestId("loop-card");

    expect(cards).toHaveLength(5);
    expect(cards.map((card) => card.querySelector("h3")?.textContent)).toEqual([
      "Recognize",
      "Celebrate",
      "Reward",
      "Redeem",
      "Understand",
    ]);

    const rotations = [
      ["-3deg", "3deg"],
      ["3deg", "-3deg"],
      ["-3deg", "3deg"],
      ["3deg", "-3deg"],
      ["-3deg", "3deg"],
    ];
    cards.forEach((card, index) => {
      expect(card.style.getPropertyValue("--base-rotation")).toBe(
        rotations[index][0],
      );
      expect(card.style.getPropertyValue("--hover-rotation")).toBe(
        rotations[index][1],
      );
    });
  });

  it("scopes inverse hover to precise pointers and disables it for reduced motion", () => {
    const css = readFileSync(
      join(process.cwd(), "components/homepage/homepage.module.css"),
      "utf8",
    );

    expect(css).toContain("transform:rotate(var(--base-rotation))");
    expect(css).toContain(
      "transition:transform 220ms cubic-bezier(0.22,1,0.36,1)",
    );
    expect(css).toContain(
      '.typewriterSizer::after{content:"";display:inline-block;width:3px}',
    );
    expect(css).toMatch(
      /@media\(hover:hover\) and \(pointer:fine\)\{\.loopCard:hover\{transform:rotate\(var\(--hover-rotation\)\)\}\}/,
    );
    expect(css).toMatch(
      /@media\(prefers-reduced-motion:reduce\)[\s\S]*\.loopCard:hover\{transform:rotate\(var\(--base-rotation\)\)!important\}/,
    );
  });
});
