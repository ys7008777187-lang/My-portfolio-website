"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Instagram, ExternalLink } from "lucide-react";
import { getAssetUrl } from "../../../lib/assetUrl";
import { INSTAGRAM_PROFILE_URL } from "../../../data/videoProjects";
import styles from "./VideoLightbox.module.css";

/**
 * Shared video player lightbox for Home showcase cards and the Video Edits page.
 */
export default function VideoLightbox({ project, onClose }) {
    useEffect(() => {
        if (!project) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [project, onClose]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    className={styles.lightboxOverlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={project.title}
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
                            aria-label="Close video player"
                        >
                            <X size={24} />
                        </button>

                        <div className={styles.lightboxHeader}>
                            <h2>{project.title}</h2>
                            {project.description && <p>{project.description}</p>}
                        </div>

                        <div className={styles.lightboxBody}>
                            <div className={styles.lightboxSingleItem}>
                                {project.videoSrc && project.videoSrc.endsWith(".mp4") ? (
                                    <video
                                        src={getAssetUrl(project.videoSrc)}
                                        controls
                                        autoPlay
                                        playsInline
                                        className={styles.lightboxImage}
                                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                    />
                                ) : (
                                    <img
                                        src={getAssetUrl(project.videoSrc)}
                                        alt={project.title}
                                        className={styles.lightboxImage}
                                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                    />
                                )}
                            </div>
                        </div>

                        {(project.id?.startsWith("ig") || project.instagramUrl) && (
                            <div className={styles.lightboxFooter}>
                                <a
                                    href={project.instagramUrl || INSTAGRAM_PROFILE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.lightboxIgLink}
                                >
                                    <Instagram size={16} />
                                    <span>View this Reel on Instagram</span>
                                    <ExternalLink size={13} />
                                </a>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
