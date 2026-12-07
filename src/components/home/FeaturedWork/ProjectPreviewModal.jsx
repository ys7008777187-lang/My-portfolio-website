"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import ProjectSlideVisual from "./ProjectSlideVisual";
import styles from "./FeaturedWork.module.css";

/**
 * Interactive case study quick-preview popup allowing visitors to inspect
 * multi-screen mockups, problem/solution context, and launch the full study.
 */
export default function ProjectPreviewModal({
  project,
  initialSlideIndex = 0,
  onClose,
}) {
  const [slideIdx, setSlideIdx] = useState(initialSlideIndex);
  const slides = project?.slides?.length ? project.slides : [];

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (slides.length > 1 && e.key === "ArrowRight") {
        setSlideIdx((prev) => (prev + 1) % slides.length);
      } else if (slides.length > 1 && e.key === "ArrowLeft") {
        setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, slides.length, onClose]);

  if (!project || typeof document === "undefined") return null;

  const activeSlide = slides[slideIdx] || slides[0];
  const isBrowserScroll =
    (activeSlide?.mode || project.visualMode) === "browser";

  return createPortal(
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-preview-title"
    >
      <div
        className={styles.modalDialog}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <div className={styles.modalHeaderMeta}>
            <span className={styles.modalCategoryPill}>
              {project.categoryLabel}
            </span>
            <h3 id="project-preview-title" className={styles.modalTitle}>
              {project.title}
            </h3>
            <span className={styles.modalRole}>{project.role}</span>
          </div>
          <button
            type="button"
            className={styles.modalCloseBtn}
            onClick={onClose}
            aria-label="Close project preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.modalStageColumn}>
            <div className={styles.modalStageFrame}>
              <ProjectSlideVisual
                project={project}
                slide={activeSlide}
                isModal
              />

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.modalNavArrow} ${styles.modalNavPrev}`}
                    onClick={() =>
                      setSlideIdx(
                        (prev) => (prev - 1 + slides.length) % slides.length
                      )
                    }
                    aria-label="Previous screen"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.modalNavArrow} ${styles.modalNavNext}`}
                    onClick={() =>
                      setSlideIdx((prev) => (prev + 1) % slides.length)
                    }
                    aria-label="Next screen"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className={styles.modalCaptionBar}>
              <span className={styles.modalCaptionText}>
                {activeSlide?.label || project.title}
                {isBrowserScroll ? " · Scroll screen to inspect full page" : ""}
              </span>
              {slides.length > 1 && (
                <span className={styles.modalCounter}>
                  {`${slideIdx + 1} / ${slides.length}`}
                </span>
              )}
            </div>

            {slides.length > 1 && (
              <div className={styles.modalThumbStrip}>
                {slides.map((s, idx) => (
                  <button
                    key={`${project.id}-thumb-${idx}`}
                    type="button"
                    className={`${styles.modalThumbBtn} ${
                      idx === slideIdx ? styles.modalThumbBtnActive : ""
                    }`}
                    onClick={() => setSlideIdx(idx)}
                  >
                    <img
                      src={getOptimizedUrl(s.src, { thumbnail: true })}
                      alt={s.label}
                      className={styles.modalThumbImg}
                    />
                    <span className={styles.modalThumbNum}>{idx + 1}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.modalInfoColumn}>
            <div className={styles.modalInfoCard}>
              <span className={styles.modalBlockLabel}>OVERVIEW</span>
              <p className={styles.modalSummary}>{project.summary}</p>
            </div>

            {project.challenge && (
              <div className={styles.modalInfoCard}>
                <span className={styles.modalBlockLabel}>THE CHALLENGE</span>
                <p className={styles.modalText}>{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className={styles.modalInfoCard}>
                <span className={styles.modalBlockLabel}>DESIGN SOLUTION</span>
                <p className={styles.modalText}>{project.solution}</p>
              </div>
            )}

            {project.highlights?.length > 0 && (
              <div className={styles.modalTags}>
                {project.highlights.map((tag) => (
                  <span key={tag} className={styles.tagChip}>
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.modalActions}>
              {project.isExternalCaseStudy ? (
                <a
                  href={project.caseStudyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.modalPrimaryBtn}
                >
                  <span>VIEW ON BEHANCE</span>
                  <ArrowUpRight size={18} />
                </a>
              ) : (
                <Link
                  href={project.caseStudyHref}
                  className={styles.modalPrimaryBtn}
                  onClick={onClose}
                >
                  <span>READ FULL CASE STUDY</span>
                  <ArrowRight size={18} />
                </Link>
              )}

              {project.mangaHref && (
                <Link
                  href={project.mangaHref}
                  className={styles.modalSecondaryBtn}
                  onClick={onClose}
                >
                  <BookOpen size={16} />
                  <span>COMIC CHAPTER VIEW</span>
                </Link>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.modalSecondaryBtn}
                >
                  <ExternalLink size={16} />
                  <span>{project.liveLabel || "LIVE PROTOTYPE"}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
