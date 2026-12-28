"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import CreativeBook from "../CreativeBook/CreativeBook";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./GraphicsLightbox.module.css";

/**
 * Shared graphics project lightbox with gallery scroll grid, flipbook support,
 * and full-screen big image popup (`zoomIndex`).
 */
export default function GraphicsLightbox({ project, onClose }) {
    const [zoomIndex, setZoomIndex] = useState(null);
    const [hasScrolledGallery, setHasScrolledGallery] = useState(false);

    const zoomImages = project?.images?.length
        ? project.images
        : project?.image
            ? [project.image]
            : [];

    const [prevProject, setPrevProject] = useState(project);
    if (project !== prevProject) {
        setPrevProject(project);
        if (project) setHasScrolledGallery(false);
        setZoomIndex(null);
    }

    useEffect(() => {
        if (!project && zoomIndex === null) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                if (zoomIndex !== null) setZoomIndex(null);
                else onClose();
            } else if (zoomIndex !== null && zoomImages.length > 1) {
                if (e.key === "ArrowRight") {
                    setZoomIndex((prev) => (prev + 1) % zoomImages.length);
                } else if (e.key === "ArrowLeft") {
                    setZoomIndex((prev) => (prev - 1 + zoomImages.length) % zoomImages.length);
                }
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [project, zoomIndex, zoomImages.length, onClose]);

    return (
        <>
            <AnimatePresence>
                {project && (
                    <motion.div
                        className={styles.lightboxOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    >
                        <motion.div
                            className={styles.lightboxContent}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", damping: 22, stiffness: 350 }}
                        >
                            <button
                                type="button"
                                className={styles.lightboxClose}
                                onClick={onClose}
                                aria-label="Close project lightbox"
                            >
                                <X size={24} />
                            </button>

                            {!project.hidePageInfo && (
                                <div className={styles.lightboxHeader}>
                                    <h2>{project.title}</h2>
                                    {project.description && <p>{project.description}</p>}
                                </div>
                            )}

                            <div className={styles.lightboxBody}>
                                {project.isCarouselBook ? (
                                    <CreativeBook
                                        images={project.images}
                                        title={project.title}
                                        isComic={project.isComic}
                                        bookFormat={project.bookFormat || "square"}
                                        hidePageInfo={project.hidePageInfo}
                                        onZoomPage={(pageIdx) => setZoomIndex(pageIdx)}
                                    />
                                ) : project.images && project.images.length > 0 ? (
                                    <>
                                        <div
                                            className={styles.lightboxGallery}
                                            onScroll={(e) => {
                                                if (e.target.scrollTop > 50 && !hasScrolledGallery) {
                                                    setHasScrolledGallery(true);
                                                }
                                            }}
                                        >
                                            <div className={styles.mangaGrid}>
                                                {project.images.map((imgSrc, i) => (
                                                    <button
                                                        type="button"
                                                        key={i}
                                                        className={styles.lightboxGalleryItem}
                                                        onClick={() => setZoomIndex(i)}
                                                        aria-label={`View ${project.title} graphic ${i + 1} full size`}
                                                    >
                                                        <img
                                                            src={getOptimizedUrl(imgSrc)}
                                                            alt={`${project.title} ${i + 1}`}
                                                            className={styles.lightboxImage}
                                                            loading="lazy"
                                                        />
                                                        <span className={styles.galleryZoomBadge} aria-hidden="true">
                                                            <ZoomIn size={15} />
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {!hasScrolledGallery && project.images.length > 1 && (
                                                <motion.div
                                                    className={styles.scrollHint}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                >
                                                    <span>Tap any graphic to enlarge · Scroll for more</span>
                                                    <ChevronDown size={20} className={styles.bounceIcon} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        className={styles.lightboxSingleItem}
                                        onClick={() => setZoomIndex(0)}
                                        aria-label={`View ${project.title} full size`}
                                    >
                                        <img
                                            src={getOptimizedUrl(project.image)}
                                            alt={project.title}
                                            className={styles.lightboxSingleImg}
                                        />
                                        <span className={styles.singleZoomHint}>
                                            <ZoomIn size={15} />
                                            <span>Tap to view full screen</span>
                                        </span>
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {zoomIndex !== null && zoomImages[zoomIndex] && (
                    <motion.div
                        className={styles.bigZoomOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${project?.title || "Graphic"} full size preview`}
                    >
                        <div className={styles.bigZoomTopBar} onClick={(e) => e.stopPropagation()}>
                            <div className={styles.bigZoomMeta}>
                                <span className={styles.bigZoomTitle}>{project?.title}</span>
                                {zoomImages.length > 1 && (
                                    <span className={styles.bigZoomCounter}>
                                        {zoomIndex + 1} / {zoomImages.length}
                                    </span>
                                )}
                            </div>
                            <button
                                type="button"
                                className={styles.bigZoomClose}
                                onClick={() => setZoomIndex(null)}
                                aria-label="Close full size preview"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {zoomImages.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.bigZoomNav} ${styles.bigZoomPrev}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setZoomIndex((zoomIndex - 1 + zoomImages.length) % zoomImages.length);
                                }}
                                aria-label="Previous graphic"
                            >
                                <ChevronLeft size={28} />
                            </button>
                        )}

                        <motion.img
                            key={zoomImages[zoomIndex]}
                            src={getOptimizedUrl(zoomImages[zoomIndex])}
                            alt={`${project?.title || "Graphic"} ${zoomIndex + 1}`}
                            className={styles.bigZoomImg}
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                        />

                        {zoomImages.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.bigZoomNav} ${styles.bigZoomNext}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setZoomIndex((zoomIndex + 1) % zoomImages.length);
                                }}
                                aria-label="Next graphic"
                            >
                                <ChevronRight size={28} />
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
