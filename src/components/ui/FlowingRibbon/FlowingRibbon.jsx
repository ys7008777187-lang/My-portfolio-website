"use client";
import { useSyncExternalStore } from "react";
import { ALL_CHARS } from "../../../lib/indicChars";
import styles from "./FlowingRibbon.module.css";

/**
 * FlowingRibbon — Subtle persistent floating Indian-script characters.
 * Pure CSS animations, disabled under prefers-reduced-motion.
 */

const CHAR_COUNT = 14;

const STATIC_CHARS = Array.from({ length: CHAR_COUNT }, (_, i) => {
  // Deterministic values so SSR/hydration stays clean and subtle
  const seed = (i * 37 + 13) % 100;
  return {
    id: i,
    char: ALL_CHARS[(i * 29 + 7) % ALL_CHARS.length],
    x: (i * 7.3 + 4) % 96,
    size: 12 + (seed % 8),
    opacity: 0.02 + ((seed % 3) * 0.008),
    duration: 28 + (seed % 18),
    delay: -((i * 5) % 35),
    sway: ((i % 2 === 0 ? 1 : -1) * (18 + (seed % 24))),
    rotation: (seed * 3.2) % 360,
  };
});

const subscribe = (cb) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getSnapshot = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerSnapshot = () => false;

export default function FlowingRibbon() {
  const shouldAnimate = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!shouldAnimate) return null;

  return (
    <div className={styles.ribbon} aria-hidden="true" data-print-hide="true">
      {STATIC_CHARS.map((c) => (
        <span
          key={c.id}
          className={styles.floatingChar}
          style={{
            left: `${c.x}%`,
            fontSize: `${c.size}px`,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
            "--opacity": c.opacity,
            "--sway": `${c.sway}px`,
            "--rotation": `${c.rotation}deg`,
          }}
        >
          {c.char}
        </span>
      ))}
    </div>
  );
}
