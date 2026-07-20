"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./homepage.module.css";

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
  return (
    typeof window.matchMedia !== "function" ||
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function getReducedMotionServerSnapshot() {
  return true;
}

function animated(...classNames: string[]) {
  return [styles.fragmentedMotionAnimated, ...classNames].join(" ");
}

export function FragmentedMotionCards() {
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver !== "function") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextActive =
          entry.isIntersecting && entry.intersectionRatio >= 0.35;
        if (activeRef.current !== nextActive) {
          activeRef.current = nextActive;
          setActive(nextActive);
        }
      },
      { threshold: 0.35 },
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={gridRef}
      className={styles.fragmentedMotionGrid}
      data-testid="fragmented-motion-grid"
      data-active={active}
      data-reduced-motion={reducedMotion}
    >
      <article
        className={styles.fragmentedMotionCard}
        data-testid="fragmented-motion-card"
      >
        <h3>Thank-you isolated in recognition</h3>
        <p className={styles.srOnly}>
          A recognition message and its reactions remain isolated inside a chat tool.
        </p>
        <div className={styles.fragmentedMotionScene} aria-hidden="true">
          <span className={styles.fragmentedMotionAppLabel}>
            <span>Recog</span>nition
          </span>
          <div className={styles.fragmentedMotionPerson}>
            <span className={styles.fragmentedMotionAvatar}>M</span>
            <strong>Maya</strong>
          </div>
          <div
            className={animated(styles.fragmentedMotionMessageBubble)}
          >
            <span className={animated(styles.fragmentedMotionTypedText)}>
              Amazing work on the launch!
            </span>
            <span
              className={animated(styles.fragmentedMotionMessageCursor)}
            />
          </div>
          <div className={styles.fragmentedMotionReactions}>
            <span
              className={animated(styles.fragmentedMotionReactionHeart)}
            >
              ♥ 12
            </span>
            <span
              className={animated(styles.fragmentedMotionReactionClap)}
            >
              👏 6
            </span>
          </div>
        </div>
      </article>

      <article
        className={styles.fragmentedMotionCard}
        data-testid="fragmented-motion-card"
      >
        <h3>Reward isolated in rewards</h3>
        <p className={styles.srOnly}>
          A reward transaction updates Maya&apos;s balance inside a separate rewards tool.
        </p>
        <div className={styles.fragmentedMotionScene} aria-hidden="true">
          <span className={styles.fragmentedMotionAppLabel}>Rewards</span>
          <div
            className={animated(styles.fragmentedMotionRecipient)}
          >
            <span className={styles.fragmentedMotionAvatar}>M</span>
            <span>
              <strong>Maya</strong>
              <small>Reward recipient</small>
            </span>
            <span className={animated(styles.fragmentedMotionRewardChip)}>
              +500 points
            </span>
          </div>
          <div className={styles.fragmentedMotionBalance}>
            <span>Reward balance</span>
            <div className={styles.fragmentedMotionBalanceValue}>
              <span className={animated(styles.fragmentedMotionNumberStart)}>0</span>
              <span className={animated(styles.fragmentedMotionNumberMid)}>250</span>
              <span className={animated(styles.fragmentedMotionNumberFinal)}>500</span>
            </div>
            <small>credits</small>
          </div>
        </div>
      </article>

      <article
        className={styles.fragmentedMotionCard}
        data-testid="fragmented-motion-card"
      >
        <h3>No connected company view</h3>
        <p className={styles.srOnly}>
          Recognition and reward systems repeatedly fail to form a shared company timeline.
        </p>
        <div className={styles.fragmentedMotionScene} aria-hidden="true">
          <span className={styles.fragmentedMotionAppLabel}>Disconnected view</span>
          <div className={styles.fragmentedMotionConnection}>
            <div className={styles.fragmentedMotionEndpoint}>
              <span className={styles.fragmentedMotionEndpointIcon}>✦</span>
              <strong>Thank-you</strong>
            </div>
            <span
              className={animated(styles.fragmentedMotionConnectorLeft)}
            />
            <div className={styles.fragmentedMotionConnectionCenter}>
              <span className={animated(styles.fragmentedMotionBreak)}>×</span>
              <small>No shared timeline</small>
            </div>
            <span
              className={animated(styles.fragmentedMotionConnectorRight)}
            />
            <div className={styles.fragmentedMotionEndpoint}>
              <span className={styles.fragmentedMotionEndpointIcon}>◇</span>
              <strong>Reward</strong>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
