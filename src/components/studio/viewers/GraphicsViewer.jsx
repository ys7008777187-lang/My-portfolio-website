"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  STUDIO_GRAPHICS_ITEMS,
  getInitialGraphicsProject,
} from "../../../data/studioCatalog";
import { graphicsCategories } from "../../../data/graphicsProjects";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./StudioViewers.module.css";

export default function GraphicsViewer() {
  const defaultProject = useMemo(() => getInitialGraphicsProject(), []);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(defaultProject.id);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "all") return STUDIO_GRAPHICS_ITEMS;
    return STUDIO_GRAPHICS_ITEMS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const projectIndex = useMemo(() => {
    const idx = visibleProjects.findIndex((p) => p.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [visibleProjects, selectedId]);

  const project = visibleProjects[projectIndex] || visibleProjects[0] || defaultProject;
  const images = useMemo(
    () => (project?.images?.length ? project.images : [project.image]).filter(Boolean),
    [project]
  );

  const safeSlideIdx = slideIdx >= images.length ? 0 : slideIdx;
  const currentSrc = getOptimizedUrl(images[safeSlideIdx]);

  const selectProject = (nextId) => {
    setSelectedId(nextId);
    setSlideIdx(0);
    setIsZoomed(false);
    setImgError(false);
  };

  const stepSlide = (delta) => {
    if (images.length <= 1) return;
    setImgError(false);
    setIsZoomed(false);
    setSlideIdx((safeSlideIdx + delta + images.length) % images.length);
  };

  const stepProject = (delta) => {
    if (visibleProjects.length <= 1) return;
    const nextIdx = (projectIndex + delta + visibleProjects.length) % visibleProjects.length;
    selectProject(visibleProjects[nextIdx].id);
  };

  return (
    <div className={styles.viewerStack}>
      <div className={styles.filterRow} role="tablist" aria-label="Filter graphics categories">
        {graphicsCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`${styles.filterPill} ${activeCategory === cat ? styles.filterPillActive : ""}`}
            onClick={() => {
              setActiveCategory(cat);
              setSlideIdx(0);
              setIsZoomed(false);
              setImgError(false);
            }}
          >
            {cat === "all" ? `All (${STUDIO_GRAPHICS_ITEMS.length})` : cat}
          </button>
        ))}
      </div>

      <div className={styles.splitLayout}>
        <div className={styles.stageCard}>
          <div className={styles.mediaViewport}>
            {imgError ? (
              <div className={styles.errorCard}>
                <p>Unable to load preview image for {project.title}.</p>
                <div className={styles.errorActions}>
                  <button
                    type="button"
                    className={styles.ctrlPrimaryBtn}
                    onClick={() => {
                      setImgError(false);
                      setRetryToken((n) => n + 1);
                    }}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    <span>Retry image</span>
                  </button>
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    onClick={() => stepProject(1)}
                  >
                    <span>Next graphic project</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <img
                  key={`${currentSrc}-${retryToken}`}
                  src={currentSrc}
                  alt={`${project.title} — item ${safeSlideIdx + 1} of ${images.length}`}
                  className={`${styles.stageImage} ${isZoomed ? styles.stageImageZoomed : ""}`}
                  onClick={() => setIsZoomed((z) => !z)}
                  onError={() => setImgError(true)}
                />
                <button
                  type="button"
                  className={styles.stageOverlayBtn}
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-pressed={isZoomed}
                >
                  {isZoomed ? <ZoomOut size={14} aria-hidden="true" /> : <ZoomIn size={14} aria-hidden="true" />}
                  <span>{isZoomed ? "Reset zoom" : "Zoom"}</span>
                </button>
              </>
            )}
          </div>

          <div className={styles.controlsBar}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepSlide(-1)}
              disabled={images.length <= 1}
              aria-label="Previous image in project"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              <span>Prev image</span>
            </button>

            <span className={styles.timeReadout}>
              Image {safeSlideIdx + 1} / {images.length}
            </span>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepSlide(1)}
              disabled={images.length <= 1}
              aria-label="Next image in project"
            >
              <span>Next image</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepProject(-1)}
              disabled={visibleProjects.length <= 1}
              aria-label="Previous graphics project"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              <span>Prev project</span>
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepProject(1)}
              disabled={visibleProjects.length <= 1}
              aria-label="Next graphics project"
            >
              <span>Next project</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>

          {images.length > 1 && (
            <div className={styles.thumbsStrip} aria-label="Project slides">
              {images.slice(0, 18).map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSlideIdx(idx);
                    setImgError(false);
                    setIsZoomed(false);
                  }}
                  aria-label={`Preview slide ${idx + 1}`}
                  className={`${styles.thumbBtn} ${idx === safeSlideIdx ? styles.thumbBtnActive : ""}`}
                >
                  <img
                    src={getOptimizedUrl(src, { thumbnail: true })}
                    alt=""
                    className={styles.thumbImg}
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          )}

          <div className={styles.stageDetails}>
            <span className={styles.stageKicker}>{project.category}</span>
            <h3 className={styles.stageTitle}>{project.title}</h3>
            <p className={styles.stageDesc}>{project.description}</p>
            <div className={styles.stageMetaFooter}>
              <span className={styles.timeReadout}>
                Project {projectIndex + 1} of {visibleProjects.length}
              </span>
              <Link href="/work/graphics/" prefetch={false} className={styles.archiveLink}>
                <span>View all graphics</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <aside className={styles.queuePanel} aria-label="Graphics & packaging projects">
          <div className={styles.queueHeader}>
            Graphics Index ({visibleProjects.length})
          </div>
          <div className={styles.queueList}>
            {visibleProjects.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.queueItem} ${item.id === project.id ? styles.queueItemActive : ""}`}
                onClick={() => selectProject(item.id)}
              >
                <span className={styles.queueIndex}>{String(idx + 1).padStart(2, "0")}</span>
                <img
                  src={getOptimizedUrl(item.image, { thumbnail: true })}
                  alt=""
                  className={styles.queueThumb}
                  decoding="async"
                />
                <span className={styles.queueCopy}>
                  <span className={styles.queueTitle}>{item.title}</span>
                  <span className={styles.queueSub}>
                    {item.category} · {item.images?.length || 1} items
                  </span>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
