"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import styles from "./homepage.module.css";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const START_VIEWPORT_RATIO = 0.85;
const END_VIEWPORT_RATIO = 0.2;

type RecognitionStyle = CSSProperties & { "--recognition-progress": number };

function progressForTop(top: number, viewportHeight: number) {
  const start = viewportHeight * START_VIEWPORT_RATIO;
  const end = viewportHeight * END_VIEWPORT_RATIO;
  return Math.min(1, Math.max(0, (start - top) / (start - end)));
}

export function RecognitionEntrance({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion =
      typeof window.matchMedia !== "function" ||
      window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (reduceMotion) {
      root.style.setProperty("--recognition-progress", "1");
      return;
    }

    let frameId = 0;
    const update = () => {
      frameId = 0;
      const progress = progressForTop(
        root.getBoundingClientRect().top,
        window.innerHeight,
      );
      root.style.setProperty("--recognition-progress", String(progress));
    };
    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      className={styles.recognitionEntrance}
      data-testid="recognition-entrance"
      ref={rootRef}
      style={{ "--recognition-progress": 1 } as RecognitionStyle}
    >
      {children}
    </div>
  );
}
