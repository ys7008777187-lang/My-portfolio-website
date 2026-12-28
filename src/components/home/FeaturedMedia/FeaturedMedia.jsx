"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ZoomIn } from "lucide-react";
import GraphicsLightbox from "../../ui/GraphicsLightbox/GraphicsLightbox";
import FeaturedVideoTheater from "./FeaturedVideoTheater";
import { renderCardDecor } from "../ComicDecor/ComicDecor";
import { graphicsProjects, getFeaturedGraphics } from "../../../data/graphicsProjects";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import { textVariants } from "../../../lib/animationPresets";
import styles from "./FeaturedMedia.module.css";

const totalGraphicsCount = graphicsProjects.length;

/**
 * Top 3 Graphics & Packaging comic showcase cards on the Home page.
 */
export function FeaturedGraphics({ sectionNumber = "" }) {
    const [selectedProject, setSelectedProject] = useState(null);
    const items = getFeaturedGraphics(3);

    return (
        <>
            <section className={styles.section} id="graphics">
                <div className={styles.container}>
                    <motion.div
                        className={styles.header}
                        variants={textVariants.headerEntrance}
                        initial="visible"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.05 }}
                    >
                        <div className={styles.headerTop}>
                            <div className={styles.headerTitleGroup}>
                                {sectionNumber && (
                                    <span className={styles.sectionNumber}>{sectionNumber}</span>
                                )}
                                <h2 className={styles.title}>GRAPHICS &amp; PACKAGING</h2>
                            </div>
                            <Link href="/work/graphics/" className={styles.viewAllBtn}>
                                <span>{`VIEW ALL GRAPHICS (${totalGraphicsCount})`}</span>
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                        <p className={styles.subtitle}>
                            Menu boards, takeaway menus &amp; commercial product labels crafted for brands.
                        </p>
                    </motion.div>

                    <div className={styles.grid}>
                        {items.map((item, index) => {
                            const issueNum = String(index + 1).padStart(2, "0");
                            const mediaSrc = getOptimizedUrl(item.image, { thumbnail: true });

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 1, y: 0 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.05 }}
                                    transition={{ duration: 0.35 }}
                                    className={styles.cardWrapper}
                                >
                                    <button
                                        type="button"
                                        className={styles.card}
                                        onClick={() => setSelectedProject(item)}
                                    >
                                        <div className={styles.cardHeader}>
                                            <div className={styles.issueRow}>
                                                <span className={styles.issueLabel}>
                                                    {`ISSUE ${issueNum} · ${item.category}`}
                                                </span>
                                                {item.isNew && <span className={styles.issuePill}>NEW</span>}
                                            </div>
                                            <h3 className={styles.cardTitle}>{item.title}</h3>
                                        </div>

                                        <div className={`${styles.imageWrapper} ${styles.graphicAspect}`}>
                                            <img
                                                src={mediaSrc}
                                                alt={item.title}
                                                className={styles.image}
                                                decoding="async"
                                            />
                                            <span className={styles.zoomCornerBadge} aria-hidden="true">
                                                <ZoomIn size={14} />
                                            </span>
                                        </div>

                                        {renderCardDecor(index, `decor-graphic-${item.id}`, styles)}

                                        <div className={styles.cardFooter}>
                                            <span className={styles.cta}>
                                                {`VIEW GRAPHICS (${item.images?.length || 1})`}{" "}
                                                <ArrowRight className={styles.arrow} />
                                            </span>
                                        </div>
                                    </button>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <GraphicsLightbox
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
}

/**
 * Full interactive all-videos section ("4. VIDEO EDITS & REELS") on the Home page.
 */
export function FeaturedVideos() {
    return <FeaturedVideoTheater />;
}
