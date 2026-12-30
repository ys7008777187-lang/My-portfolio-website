"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, Instagram, ExternalLink, Sparkles, Heart, Film } from "lucide-react";
import ContactCTA from "../../../components/home/ContactCTA/ContactCTA";
import VideoLightbox from "../../../components/ui/VideoLightbox/VideoLightbox";
import {
    INSTAGRAM_HANDLE,
    INSTAGRAM_PROFILE_URL,
    GM_INSTAGRAM_HANDLE,
    GM_INSTAGRAM_PROFILE_URL,
    gmImportsPosts,
    instagramPosts,
    motionWork,
} from "../../../data/videoProjects";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./page.module.css";

const panelColors = ['#FF6B9D', '#8BE9FD', '#FFB86C', '#50FA7B', '#FF79C6', '#BD93F9', '#F1FA8C'];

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

function InstagramReelsSection({
    handle,
    profileUrl,
    badgeText,
    headline,
    bio,
    posts,
    followLabel,
    bannerTitle,
    bannerSubtitle,
    viewHandleLabel,
    onSelectProject,
}) {
    return (
        <motion.section
            className={styles.igSection}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Instagram Profile Spotlight Card */}
            <div className={styles.igProfileCard}>
                <div className={styles.igProfileLeft}>
                    <div className={styles.igAvatarWrap}>
                        <div className={styles.igAvatarGlow} />
                        <div className={styles.igAvatar}>
                            <Instagram size={36} color="#fff" />
                        </div>
                    </div>
                    <div className={styles.igProfileMeta}>
                        <div className={styles.igHandleRow}>
                            <span className={styles.igHandle}>@{handle}</span>
                            <span className={styles.igVerifiedBadge}>✓ {badgeText}</span>
                        </div>
                        <h2 className={styles.igHeadline}>{headline}</h2>
                        <p className={styles.igBio}>{bio}</p>
                    </div>
                </div>

                <div className={styles.igProfileActions}>
                    <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.igPrimaryBtn}
                    >
                        <Instagram size={18} />
                        <span>{followLabel}</span>
                        <ExternalLink size={14} />
                    </a>
                </div>
            </div>

            {/* Reels Grid Showcase */}
            <div className={styles.igGrid}>
                {posts.map((reel, index) => {
                    const color = panelColors[(index + 2) % panelColors.length];
                    const igUrl = reel.instagramUrl || profileUrl;
                    const isVideoThumb = reel.thumbnail && reel.thumbnail.endsWith('.mp4');

                    return (
                        <motion.div
                            key={reel.id}
                            className={styles.reelCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.35 }}
                        >
                            <div className={styles.reelMediaWrap} onClick={() => onSelectProject(reel)}>
                                {isVideoThumb ? (
                                    <video
                                        src={`${getAssetUrl(reel.thumbnail)}#t=0.5`}
                                        preload="metadata"
                                        muted
                                        playsInline
                                        className={styles.reelVideo}
                                    />
                                ) : (
                                    <img
                                        src={getOptimizedUrl(reel.thumbnail)}
                                        alt={reel.title}
                                        loading={index < 3 ? "eager" : "lazy"}
                                        decoding="async"
                                        className={styles.reelVideo}
                                    />
                                )}
                                <div className={styles.reelOverlay} />

                                {/* Tag badge */}
                                <div className={styles.reelTagBadge} style={{ background: color }}>
                                    <span>{reel.tag}</span>
                                </div>

                                {/* Play icon */}
                                <div className={styles.reelPlayBtn}>
                                    <Play size={20} fill="#fff" style={{ marginLeft: '2px' }} />
                                </div>

                                {/* Instagram watermark */}
                                <div className={styles.reelWatermark}>
                                    <Instagram size={13} />
                                    <span>@{handle}</span>
                                </div>
                            </div>

                            <div className={styles.reelInfo}>
                                <div className={styles.reelCategoryRow}>
                                    <span className={styles.reelCategory}>{reel.category}</span>
                                    <Heart size={14} className={styles.reelHeart} />
                                </div>
                                <h3 className={styles.reelTitle}>{reel.title}</h3>
                                <p className={styles.reelDesc}>{reel.description}</p>

                                <div className={styles.reelActions}>
                                    <button
                                        type="button"
                                        className={styles.reelPreviewBtn}
                                        onClick={() => onSelectProject(reel)}
                                    >
                                        <Play size={13} />
                                        <span>Watch Video</span>
                                    </button>
                                    <a
                                        href={igUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.reelDirectLink}
                                    >
                                        <Instagram size={13} />
                                        <span>Instagram</span>
                                        <ExternalLink size={11} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Bottom Instagram Banner CTA */}
            <div className={styles.igBannerCta}>
                <div className={styles.igBannerContent}>
                    <Sparkles size={24} className={styles.igSparkle} />
                    <div>
                        <h3 className={styles.igBannerTitle}>{bannerTitle}</h3>
                        <p className={styles.igBannerSubtitle}>{bannerSubtitle}</p>
                    </div>
                </div>
                <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.igBannerBtn}
                >
                    <Instagram size={18} />
                    <span>{viewHandleLabel}</span>
                    <ExternalLink size={14} />
                </a>
            </div>
        </motion.section>
    );
}

export default function VideoEditsPage() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeFilter, setActiveFilter] = useState("all");

    const filterTabs = [
        { id: "all", label: `All Videos (${gmImportsPosts.length + instagramPosts.length + motionWork.length})` },
        { id: "gm-imports", label: `GM Imports Commercials (${gmImportsPosts.length})` },
        { id: "chitranga", label: `@chitranga420 Reels (${instagramPosts.length})` },
        { id: "motion", label: `Motion Design (${motionWork.length})` },
    ];

    return (
        <main className={styles.main}>
            {/* ═══ COMIC TOP STRIP ═══ */}
            <div className={styles.topStrip}>
                <span className={styles.stripLeft}>MEANWHILE, IN THE DESIGN MULTIVERSE...</span>
                <span className={styles.stripCenter}>
                    A COLLECTION OF <strong>MOTION STORIES &amp; REELS</strong>
                </span>
            </div>

            <div className={styles.container}>
                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Link href="/work" className={styles.backLink}>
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
                        <h1 className={styles.comicTitle}>VIDEO EDITS</h1>
                        <p className={styles.comicSubtitle}>
                            Dynamic video editing, motion graphics, and visual storytelling that captivates audiences.
                        </p>
                    </div>
                    <div className={styles.headerRight}>
                        <div className={styles.speechBubble}>
                            <span>LIGHTS, CAMERA, ACTION!</span>
                        </div>
                    </div>
                </motion.div>

                {/* ═══ CATEGORY FILTER BAR ═══ */}
                <div className={styles.filterBar}>
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`${styles.filterBtn} ${activeFilter === tab.id ? styles.filterBtnActive : ""}`}
                            onClick={() => setActiveFilter(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* ═══════════════════════════════════════════════════════ */}
                {/* GM IMPORTS (@gmimportsau) — COMMERCIAL REELS & VIDEOS */}
                {/* ═══════════════════════════════════════════════════════ */}
                {(activeFilter === "all" || activeFilter === "gm-imports") && (
                <InstagramReelsSection
                    handle={GM_INSTAGRAM_HANDLE}
                    profileUrl={GM_INSTAGRAM_PROFILE_URL}
                    badgeText="BRAND CLIENT"
                    headline="GM IMPORTS — REELS &amp; COMMERCIALS"
                    bio="Wholesale Packaging • Hospitality • Custom Branding • AI Video Commercials • Melbourne, Australia"
                    posts={gmImportsPosts}
                    followLabel="VIEW @GMIMPORTSAU"
                    bannerTitle="EXPLORE GM IMPORTS ON INSTAGRAM"
                    bannerSubtitle={`Commercial reels, product showcases, and AI-produced campaigns managed for @${GM_INSTAGRAM_HANDLE}`}
                    viewHandleLabel={`VIEW @${GM_INSTAGRAM_HANDLE}`}
                    onSelectProject={setSelectedProject}
                />
                )}

                {/* ═══════════════════════════════════════════════════════ */}
                {/* INSTAGRAM REELS — PRIMARY SECTION (@chitranga420)     */}
                {/* ═══════════════════════════════════════════════════════ */}
                {(activeFilter === "all" || activeFilter === "chitranga") && (
                <InstagramReelsSection
                    handle={INSTAGRAM_HANDLE}
                    profileUrl={INSTAGRAM_PROFILE_URL}
                    badgeText="CREATOR"
                    headline="INSTAGRAM REELS &amp; SHORTS"
                    bio="VFX • Disaster Science • Ancient Architecture • Short Films • Visual Storytelling"
                    posts={instagramPosts}
                    followLabel="FOLLOW ON INSTAGRAM"
                    bannerTitle="CATCH THE LATEST EDITS ON INSTAGRAM"
                    bannerSubtitle={`New reels, creative workflows, and motion breakdowns posted regularly on @${INSTAGRAM_HANDLE}`}
                    viewHandleLabel={`VIEW @${INSTAGRAM_HANDLE}`}
                    onSelectProject={setSelectedProject}
                />
                )}

                {/* ═══════════════════════════════════════════════════════ */}
                {/* MOTION DESIGN WORK — PORTFOLIO VIDEOS                 */}
                {/* ═══════════════════════════════════════════════════════ */}
                {(activeFilter === "all" || activeFilter === "motion") && (
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    style={{ marginTop: activeFilter === "all" ? '3rem' : '0' }}
                >
                    <div className={styles.sectionDivider}>
                        <Film size={20} />
                        <h2 className={styles.sectionDividerTitle}>MOTION DESIGN WORK</h2>
                        <span className={styles.sectionDividerSub}>Portfolio pieces &amp; motion graphics reels</span>
                    </div>

                    <motion.div className={styles.panelGrid} layout>
                        <AnimatePresence mode="popLayout">
                            {motionWork.map((project, index) => {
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

                                        {/* Image / Poster */}
                                        <div className={styles.panelImageWrap}>
                                            {project.thumbnail && project.thumbnail.endsWith('.mp4') ? (
                                                <video
                                                    src={`${getAssetUrl(project.thumbnail)}#t=0.5`}
                                                    preload="metadata"
                                                    muted
                                                    playsInline
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        position: 'absolute',
                                                        inset: 0
                                                    }}
                                                    className={styles.panelImage}
                                                />
                                            ) : (
                                                <img
                                                    src={getOptimizedUrl(project.thumbnail)}
                                                    alt={project.title}
                                                    loading={index < 3 ? "eager" : "lazy"}
                                                    decoding="async"
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        position: 'absolute',
                                                        inset: 0
                                                    }}
                                                    className={styles.panelImage}
                                                />
                                            )}
                                            <div className={styles.panelOverlay} />

                                            {/* Hover play button */}
                                            <motion.div
                                                className={styles.playIcon}
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                <Play fill="currentColor" size={24} style={{ marginLeft: "3px" }} />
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
                </motion.section>
                )}

                {/* ═══ BOTTOM QUOTE ═══ */}
                <div className={styles.bottomQuote}>
                    <span>DESIGN IS NOT JUST WHAT IT LOOKS LIKE...</span>
                    <strong>IT&apos;S HOW IT WORKS!</strong>
                </div>
            </div>

            {/* ═══ SHARED VIDEO PLAYER LIGHTBOX ═══ */}
            <VideoLightbox
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />

            <ContactCTA />
        </main>
    );
}
