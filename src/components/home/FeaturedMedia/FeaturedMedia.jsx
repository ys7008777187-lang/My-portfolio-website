"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Instagram, ZoomIn } from "lucide-react";
import GraphicsLightbox from "../../ui/GraphicsLightbox/GraphicsLightbox";
import VideoLightbox from "../../ui/VideoLightbox/VideoLightbox";
import { renderCardDecor } from "../ComicDecor/ComicDecor";
import { graphicsProjects, getFeaturedGraphics } from "../../../data/graphicsProjects";
import { gmImportsPosts, instagramPosts, motionWork, getFeaturedVideos } from "../../../data/videoProjects";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import { textVariants } from "../../../lib/animationPresets";
import styles from "./FeaturedMedia.module.css";

const totalGraphicsCount = graphicsProjects.length;
const totalVideosCount = gmImportsPosts.length + instagramPosts.length + motionWork.length;

/**
 * Shared 3-card comic showcase section matching `FeaturedWork` design tokens
 * for Home Graphics and Home Video sections.
 */
function FeaturedMediaSection({
    id,
    sectionNumber,
    title,
    subtitle,
    viewAllHref,
    viewAllLabel,
    items,
    kind,
    onSelectItem,
}) {
    const isVideo = kind === "video";

    return (
        <section className={styles.section} id={id}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    variants={textVariants.headerEntrance}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <div className={styles.headerTop}>
                        <div className={styles.headerTitleGroup}>
                            <span className={styles.sectionNumber}>{sectionNumber}</span>
                            <h2 className={styles.title}>{title}</h2>
                        </div>
                        <Link href={viewAllHref} className={styles.viewAllBtn}>
                            <span>{viewAllLabel}</span>
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                    <p className={styles.subtitle}>{subtitle}</p>
                </motion.div>

                <div className={styles.grid}>
                    {items.map((item, index) => {
                        const issueNum = String(index + 1).padStart(2, "0");
                        const labelText = isVideo
                            ? `REEL ${issueNum} · @GMIMPORTSAU`
                            : `ISSUE ${issueNum} · ${item.category}`;
                        const badgeText = isVideo ? "REEL" : item.isNew ? "NEW" : null;
                        const mediaSrc = isVideo
                            ? getOptimizedUrl(item.thumbnail)
                            : getOptimizedUrl(item.image, { thumbnail: true });
                        const ctaText = isVideo
                            ? "WATCH REEL"
                            : `VIEW GRAPHICS (${item.images?.length || 1})`;

                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                className={styles.cardWrapper}
                            >
                                <button
                                    type="button"
                                    className={styles.card}
                                    onClick={() => onSelectItem(item)}
                                >
                                    {/* Blue comic header matching FeaturedWork */}
                                    <div className={styles.cardHeader}>
                                        <div className={styles.issueRow}>
                                            <span className={styles.issueLabel}>{labelText}</span>
                                            {badgeText && <span className={styles.issuePill}>{badgeText}</span>}
                                        </div>
                                        <h3 className={styles.cardTitle}>{item.title}</h3>
                                    </div>

                                    {/* Media showcase frame */}
                                    <div
                                        className={`${styles.imageWrapper} ${
                                            isVideo ? styles.videoAspect : styles.graphicAspect
                                        }`}
                                    >
                                        <img
                                            src={mediaSrc}
                                            alt={item.title}
                                            className={styles.image}
                                            decoding="async"
                                        />

                                        {isVideo ? (
                                            <>
                                                <div className={styles.videoScrim} aria-hidden="true" />
                                                <span className={styles.playBadge} aria-hidden="true">
                                                    <Play size={24} fill="currentColor" style={{ marginLeft: "3px" }} />
                                                </span>
                                                <span className={styles.reelCornerTag} aria-hidden="true">
                                                    <Instagram size={12} />
                                                    <span>@gmimportsau</span>
                                                </span>
                                            </>
                                        ) : (
                                            <span className={styles.zoomCornerBadge} aria-hidden="true">
                                                <ZoomIn size={14} />
                                            </span>
                                        )}
                                    </div>

                                    {/* Shared comic SVG decorations */}
                                    {renderCardDecor(index, `decor-${kind}-${item.id}`, styles)}

                                    {/* Yellow speech-bubble CTA footer */}
                                    <div className={styles.cardFooter}>
                                        <span className={styles.cta}>
                                            {ctaText} <ArrowRight className={styles.arrow} />
                                        </span>
                                    </div>
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function FeaturedGraphics() {
    const [selectedProject, setSelectedProject] = useState(null);
    const items = getFeaturedGraphics(3);

    return (
        <>
            <FeaturedMediaSection
                id="graphics"
                sectionNumber="3."
                title="GRAPHICS & PACKAGING"
                subtitle="Menu boards, takeaway menus & commercial product labels crafted for brands."
                viewAllHref="/work/graphics"
                viewAllLabel={`VIEW ALL GRAPHICS (${totalGraphicsCount})`}
                items={items}
                kind="graphic"
                onSelectItem={setSelectedProject}
            />
            <GraphicsLightbox
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
}

export function FeaturedVideos() {
    const [selectedVideo, setSelectedVideo] = useState(null);
    const items = getFeaturedVideos(3);

    return (
        <>
            <FeaturedMediaSection
                id="videos"
                sectionNumber="4."
                title="VIDEO EDITS & REELS"
                subtitle="High-converting product reels, B2B trade commercials & motion storytelling."
                viewAllHref="/work/video-edits"
                viewAllLabel={`WATCH ALL VIDEOS (${totalVideosCount})`}
                items={items}
                kind="video"
                onSelectItem={setSelectedVideo}
            />
            <VideoLightbox
                project={selectedVideo}
                onClose={() => setSelectedVideo(null)}
            />
        </>
    );
}
