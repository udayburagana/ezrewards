"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./homepage.module.css";

const PHRASES = ["nice work", "great job", "well done"] as const;
const HOLD_MS = 1400;
const DELETE_MS = 45;
const EMPTY_PAUSE_MS = 250;
const TYPE_MS = 85;

type Phase = "hold" | "delete" | "pause" | "type";

type Machine = {
  phraseIndex: number;
  text: string;
  phase: Phase;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onStoreChange: () => void) {
  if (typeof window.matchMedia !== "function") {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return typeof window.matchMedia !== "function" ||
    window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return true;
}

export function TypewriterPhrase() {
  const [machine, setMachine] = useState<Machine>({
    phraseIndex: 0,
    text: PHRASES[0],
    phase: "hold",
  });
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const slotRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const deadlineRef = useRef(0);
  const remainingDelayRef = useRef(HOLD_MS);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    if (typeof IntersectionObserver !== "function") {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });

    if (slotRef.current) {
      observer.observe(slotRef.current);
    }

    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !isVisible) {
      return;
    }

    const delay = remainingDelayRef.current;
    deadlineRef.current = Date.now() + delay;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;

      setMachine((current) => {
        if (current.phase === "hold") {
          remainingDelayRef.current = DELETE_MS;
          return { ...current, phase: "delete" };
        }

        if (current.phase === "delete") {
          const text = current.text.slice(0, -1);
          if (text.length > 0) {
            remainingDelayRef.current = DELETE_MS;
            return { ...current, text };
          }

          remainingDelayRef.current = EMPTY_PAUSE_MS;
          return { ...current, text, phase: "pause" };
        }

        if (current.phase === "pause") {
          remainingDelayRef.current = TYPE_MS;
          return {
            phraseIndex: (current.phraseIndex + 1) % PHRASES.length,
            text: "",
            phase: "type",
          };
        }

        const target = PHRASES[current.phraseIndex];
        const text = target.slice(0, current.text.length + 1);
        if (text === target) {
          remainingDelayRef.current = HOLD_MS;
          return { ...current, text, phase: "hold" };
        }

        remainingDelayRef.current = TYPE_MS;
        return { ...current, text };
      });
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
        remainingDelayRef.current = Math.max(0, deadlineRef.current - Date.now());
      }
    };
  }, [isVisible, machine, reduceMotion]);

  const activeText = reduceMotion ? PHRASES[0] : machine.text;

  return (
    <span ref={slotRef} className={styles.typewriterSlot} aria-hidden="true">
      {PHRASES.map((phrase) => (
        <span className={styles.typewriterSizer} key={phrase}>
          {phrase}
        </span>
      ))}
      <span className={styles.typewriterActive}>
        <span data-testid="typewriter-active-phrase">{activeText}</span>
        {!reduceMotion && (
          <span
            aria-hidden="true"
            className={styles.typewriterCursor}
            data-testid="typewriter-cursor"
          />
        )}
      </span>
    </span>
  );
}
