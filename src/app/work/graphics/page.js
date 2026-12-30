"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ContactCTA from "../../../components/home/ContactCTA/ContactCTA";
import GraphicsLightbox from "../../../components/ui/GraphicsLightbox/GraphicsLightbox";
import { graphicsProjects, graphicsCategories } from "../../../data/graphicsProjects";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./page.module.css";

/* ── Accent colors cycle ── */
const panelColors = [
    "#FFB86C", "#6C8CFF", "#FF6B9D", "#00E5A8",
    "#8BE9FD", "#BD93F9", "#F1FA8C", "#FF79C6",
    "#50FA7B", "#FF5555", "#6C8CFF", "#FFB86C",
    "#00E5A8", "#BD93F9", "#FF6B9D", "#8BE9FD",
    "#F1FA8C", "#FF79C6", "#50FA7B", "#FF5555",
];

/* ── Animations ── */
const panelVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            delay: i * 0.06,
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

export default function GraphicsPage() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeFilter, setActiveFilter] = useState("all");

    const categories = graphicsCategories;
    const categoryCounts = categories.reduce((acc, cat) => {
        acc[cat] = cat === "all"
            ? graphicsProjects.length
            : graphicsProjects.filter(p => p.category === cat).length;
        return acc;
    }, {});
    const baseProjects = activeFilter === "all"
        ? graphicsProjects
        : graphicsProjects.filter(p => p.category === activeFilter);

    // Sort projects so that those with isNew: true appear at the top
    const filteredProjects = [...baseProjects].sort((a, b) => {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return 0;
    });

    return (
        <main className={styles.main}>
            {/* ═══ COMIC TOP STRIP ═══ */}
            <div className={styles.topStrip}>
                <span className={styles.stripLeft}>MEANWHILE, IN THE DESIGN MULTIVERSE...</span>
                <span className={styles.stripCenter}>
                    A COLLECTION OF <strong>CREATIVE ADVENTURES</strong>
                </span>
            </div>

            <div className={styles.container}>
                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Link href="/work" prefetch={false} className={styles.backLink}>
                        <ArrowLeft size={18} />
                        <span>Back to Work</span>
                    </Link>
                </motion.div>

                {/* ═══ COMIC HERO HEADER ═══ */}
                <motion.div
                    className={styles.comicHeader}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <div className={styles.headerLeft}>
                        <span className={styles.headerLabel}>VISUAL CREATIONS</span>
                        <h1 className={styles.comicTitle}>
                            GRAPHICS <span className={styles.ampersand}>&</span> ARTWORK
                        </h1>
                        <p className={styles.comicSubtitle}>
                            Logos, branding, illustrations, comics, and artistic compositions — each piece crafted with passion and precision.
                        </p>
                    </div>
                    <div className={styles.headerRight}>
                        <div className={styles.speechBubble}>
                            <span>EVERY PIXEL TELLS A STORY!</span>
                        </div>
                    </div>
                </motion.div>

                {/* ═══ FILTER TABS ═══ */}
                <motion.div
                    className={styles.filterBar}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterBtnActive : ""}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat === "all" ? `All Works (${categoryCounts[cat]})` : `${cat} (${categoryCounts[cat]})`}
                        </button>
                    ))}
                </motion.div>

                {/* ═══ COMIC PANEL GRID ═══ */}
                <motion.div
                    className={styles.panelGrid}
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => {
                            const color = panelColors[index % panelColors.length];
                            return (
                                <motion.article
                                    key={project.id}
                                    className={styles.panel}
                                    style={{ "--panel-color": color }}
                                    custom={index}
                                    variants={panelVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                                    layout
                                    onClick={() => setSelectedProject(project)}
                                >
                                    {/* Issue badge */}
                                    <div className={styles.issueBadge} style={{ backgroundColor: color }}>
                                        <span className={styles.issueLabel}>ISSUE</span>
                                        <span className={styles.issueNum}>#{String(index + 1).padStart(2, "0")}</span>
                                    </div>

                                    {/* Tagline bubble */}
                                    {project.tagline && (
                                        <div className={styles.taglineBubble}>
                                            <span>{project.tagline}</span>
                                        </div>
                                    )}

                                    {/* NEW badge */}
                                    {project.isNew && (
                                        <span className={styles.newBadge}>NEW</span>
                                    )}

                                    {/* Image */}
                                    <div className={styles.panelImageWrap}>
                                        <Image
                                            src={getOptimizedUrl(project.image, { thumbnail: true })}
                                            alt={project.title}
                                            fill
                                            loading={index < 6 ? "eager" : "lazy"}
                                            unoptimized
                                            style={{ objectFit: "cover" }}
                                            className={styles.panelImage}
                                        />
                                        <div className={styles.panelOverlay} />

                                        {/* Hover view button */}
                                        <motion.div
                                            className={styles.viewBtn}
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <ArrowUpRight size={22} />
                                        </motion.div>
                                    </div>

                                    {/* Content */}
                                    <div className={styles.panelContent}>
                                        <h3 className={styles.panelTitle}>{project.title}</h3>
                                        <span className={styles.panelCategory} style={{ color }}>
                                            {project.category}
                                        </span>
                                        <p className={styles.panelDesc}>{project.description}</p>
                                    </div>

                                    {/* Bottom speed-line accent */}
                                    <div className={styles.panelAccentBar} style={{ background: color }} />
                                </motion.article>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>

                {/* ═══ BOTTOM QUOTE ═══ */}
                <div className={styles.bottomQuote}>
                    <span>DESIGN IS NOT JUST WHAT IT LOOKS LIKE...</span>
                    <strong>IT&apos;S HOW IT WORKS!</strong>
                </div>
            </div>

            {/* ═══ SHARED LIGHTBOX & BIG POPUP ═══ */}
            <GraphicsLightbox
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />

            <ContactCTA />
        </main>
    );
}
