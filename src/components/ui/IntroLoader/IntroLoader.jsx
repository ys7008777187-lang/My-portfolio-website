"use client";

import { useEffect, useRef, useState } from "react";
import { getAssetUrl } from "@/lib/assetUrl";
import styles from "./IntroLoader.module.css";

const FADE_MS = 150;
const TARGET_TOTAL_MS = 2250;
const MIN_WAIT_MS = 250;
const MAX_WAIT_MS = 1650;
const FINISH_AT_TIME_SEC = 1.6;
const STALL_MS = 850;
const INTRO_SESSION_KEY = "ys_intro_seen";

/**
 * Full-screen brand reveal video intro played on initial app load with sound
 * enabled whenever allowed (and automatic unlock on first user interaction).
 */
export default function IntroLoader() {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);
  const videoRef = useRef(null);
  const videoSrc = getAssetUrl("/videos/logo-reveal.mp4");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let finishing = false;
    let unlockCleanup = null;
    let fadeTimer = null;
    let maxTimer = null;
    let stallTimer = null;
    let reduceRaf = 0;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || alreadySeen) {
      reduceRaf = requestAnimationFrame(() => {
        if (!cancelled) setDone(true);
      });
      return () => {
        cancelled = true;
        if (reduceRaf) cancelAnimationFrame(reduceRaf);
      };
    }

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const finishOnce = () => {
      if (cancelled || finishing) return;
      finishing = true;
      unlockCleanup?.();
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
      setFading(true);
      fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        document.documentElement.style.overflow = prevOverflow;
        setDone(true);
      }, FADE_MS);
    };

    const handleUnlock = () => {
      if (cancelled || finishing) return;
      video.muted = false;
      video.volume = 1;
      const retry = video.play();
      if (retry && typeof retry.catch === "function") {
        retry.catch(() => {});
      }
      removeUnlockListeners();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", handleUnlock, true);
      window.removeEventListener("touchstart", handleUnlock, true);
      window.removeEventListener("keydown", handleUnlock, true);
      unlockCleanup = null;
    };

    const attachUnlockListeners = () => {
      window.addEventListener("pointerdown", handleUnlock, { capture: true, passive: true });
      window.addEventListener("touchstart", handleUnlock, { capture: true, passive: true });
      window.addEventListener("keydown", handleUnlock, { capture: true, passive: true });
      unlockCleanup = removeUnlockListeners;
    };

    const onTimeUpdate = () => {
      if (video.currentTime >= FINISH_AT_TIME_SEC) {
        finishOnce();
      }
    };

    video.addEventListener("ended", finishOnce);
    video.addEventListener("error", finishOnce);
    video.addEventListener("timeupdate", onTimeUpdate);

    const elapsed = typeof performance !== "undefined" ? performance.now() : 0;
    const waitBudget = Math.min(MAX_WAIT_MS, Math.max(MIN_WAIT_MS, TARGET_TOTAL_MS - elapsed));
    maxTimer = window.setTimeout(finishOnce, waitBudget);
    stallTimer = window.setTimeout(() => {
      if (!cancelled && video.paused && video.currentTime === 0) {
        finishOnce();
      }
    }, STALL_MS);

    const startPlayback = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
      } catch {
        // Browser blocked unmuted autoplay before gesture: keep the logo animation
        // running smoothly and unmute seamlessly on the first interaction.
        if (cancelled || finishing) return;
        attachUnlockListeners();
        try {
          video.muted = true;
          await video.play();
        } catch {
          finishOnce();
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
      if (fadeTimer) clearTimeout(fadeTimer);
      if (maxTimer) clearTimeout(maxTimer);
      if (stallTimer) clearTimeout(stallTimer);
      if (reduceRaf) cancelAnimationFrame(reduceRaf);
      unlockCleanup?.();
      video.removeEventListener("ended", finishOnce);
      video.removeEventListener("error", finishOnce);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.pause();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`${styles.overlay}${fading ? ` ${styles.fading}` : ""}`}
      data-intro-loader=""
      aria-hidden="true"
    >
      <div className={styles.stage}>
        <video
          ref={videoRef}
          className={styles.video}
          src={videoSrc}
          playsInline
          preload="auto"
        />
      </div>
    </div>
  );
}
