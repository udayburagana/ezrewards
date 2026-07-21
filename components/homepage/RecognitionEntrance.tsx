"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./homepage.module.css";

type EntranceState = "idle" | "waiting" | "entered";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const ENTER_THRESHOLD = 0.25;

export function RecognitionEntrance({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EntranceState>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    let isActive = true;
    const reduceMotion =
      typeof window.matchMedia !== "function" ||
      window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (reduceMotion || typeof IntersectionObserver !== "function") {
      hasEnteredRef.current = true;
      queueMicrotask(() => {
        if (isActive) setState("entered");
      });
      return () => {
        isActive = false;
      };
    }

    queueMicrotask(() => {
      if (isActive) setState("waiting");
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          hasEnteredRef.current ||
          !entry.isIntersecting ||
          entry.intersectionRatio < ENTER_THRESHOLD
        ) {
          return;
        }

        hasEnteredRef.current = true;
        setState("entered");
        observer.disconnect();
      },
      { threshold: [0, ENTER_THRESHOLD] },
    );

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }

    return () => {
      isActive = false;
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={styles.recognitionEntrance}
      data-state={state}
      data-testid="recognition-entrance"
      ref={rootRef}
    >
      {children}
    </div>
  );
}
