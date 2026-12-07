"use client";

import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./FeaturedWork.module.css";

/**
 * Renders a crisp device-framed visual (browser window, dual phones, or full poster)
 * for both card previews and the interactive modal viewer.
 */
export default function ProjectSlideVisual({
  project,
  slide,
  isModal = false,
}) {
  const mode = slide?.mode || (slide?.secondarySrc ? "phones" : project.visualMode);
  const primarySrc = getOptimizedUrl(slide?.src || project.image, {
    thumbnail: !isModal && mode !== "browser",
  });

  if (mode === "phones" && slide?.secondarySrc) {
    const secondSrc = getOptimizedUrl(slide.secondarySrc, {
      thumbnail: !isModal,
    });

    return (
      <div
        className={`${styles.phonesStage} ${isModal ? styles.phonesStageModal : ""}`}
        style={{ background: project.backdrop }}
      >
        <div className={`${styles.phoneFrame} ${styles.phoneLeft}`}>
          <div className={styles.phoneNotch} aria-hidden="true" />
          <img
            src={primarySrc}
            alt={`${project.title} — ${slide.label} screen 1`}
            className={styles.phoneScreenImg}
            decoding="async"
          />
        </div>
        <div className={`${styles.phoneFrame} ${styles.phoneRight}`}>
          <div className={styles.phoneNotch} aria-hidden="true" />
          <img
            src={secondSrc}
            alt={`${project.title} — ${slide.label} screen 2`}
            className={styles.phoneScreenImg}
            decoding="async"
          />
        </div>
      </div>
    );
  }

  if (mode === "browser") {
    const imgSrc = getOptimizedUrl(slide?.src || project.image, {
      thumbnail: !isModal,
    });

    return (
      <div
        className={`${styles.browserStage} ${isModal ? styles.browserStageModal : ""}`}
        style={{ background: project.backdrop }}
      >
        <div
          className={`${styles.browserWindow} ${
            isModal ? styles.browserWindowModal : ""
          }`}
        >
          <div className={styles.browserChrome}>
            <div className={styles.browserDots} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className={styles.browserUrl}>{project.domain}</span>
          </div>
          <div
            className={
              isModal ? styles.browserScrollBody : styles.browserViewport
            }
          >
            <img
              src={imgSrc}
              alt={`${project.title} — ${slide?.label || "Screen preview"}`}
              className={
                isModal ? styles.browserFullImg : styles.browserCropImg
              }
              style={
                !isModal
                  ? { objectPosition: slide?.objectPosition || "top center" }
                  : undefined
              }
              decoding="async"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.posterStage} ${isModal ? styles.posterStageModal : ""}`}
      style={{ background: project.backdrop }}
    >
      <img
        src={getOptimizedUrl(slide?.src || project.image, { thumbnail: !isModal })}
        alt={`${project.title} — ${slide?.label || "Project showcase"}`}
        className={isModal ? styles.posterModalImg : styles.posterCardImg}
        style={
          !isModal
            ? { objectPosition: slide?.objectPosition || "center center" }
            : undefined
        }
        decoding="async"
      />
    </div>
  );
}
