"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ExternalLink,
    Film,
    Instagram,
    Maximize2,
    Pause,
    Play,
    SkipBack,
    SkipForward,
    Square,
} from "lucide-react";
import { renderCardDecor } from "../ComicDecor/ComicDecor";
import { allVideos, videoCollections } from "../../../data/videoProjects";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./FeaturedVideoTheater.module.css";

const isVideoAsset = (src) => Boolean(src && src.endsWith(".mp4"));

function InlineCardVideo({ src, poster, title, onEnded }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;
        const attempt = el.play();
        if (attempt && typeof attempt.catch === "function") {
            attempt.catch(() => {});
        }
    }, [src]);

    return (
        <video
            ref={videoRef}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            onEnded={onEnded}
            aria-label={title}
            className={styles.activeCardVideo}
        />
    );
}

function CardPreviewMedia({ item }) {
    const thumb = item.thumbnail || item.videoSrc;
    if (isVideoAsset(thumb)) {
        return (
            <video
                src={`${getAssetUrl(thumb)}#t=0.5`}
                preload="metadata"
                muted
                playsInline
                className={styles.cardThumbImage}
            />
        );
    }

    return (
        <img
            src={getOptimizedUrl(thumb)}
            alt={item.title}
            className={styles.cardThumbImage}
            decoding="async"
        />
    );
}

/**
 * Full-catalog interactive comic video section ("4. VIDEO EDITS & REELS"):
 * includes a big Cinema Stage with Play/Prev/Next + Play All queue,
 * category filters, a scrollable playlist selector, and all 32 playable cards.
 */
export default function FeaturedVideoTheater() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [stageVideoId, setStageVideoId] = useState(allVideos[0]?.id || null);
    const [isStagePlaying, setIsStagePlaying] = useState(false);
    const [isPlayAll, setIsPlayAll] = useState(false);
    const [stagePlayNonce, setStagePlayNonce] = useState(0);
    const [playingCardId, setPlayingCardId] = useState(null);

    const stageVideoRef = useRef(null);
    const stageSectionRef = useRef(null);

    const filteredVideos = useMemo(() => {
        if (activeFilter === "all") return allVideos;
        return allVideos.filter((v) => v.collectionId === activeFilter);
    }, [activeFilter]);

    const stageIndex = useMemo(() => {
        const idx = filteredVideos.findIndex((v) => v.id === stageVideoId);
        return idx >= 0 ? idx : 0;
    }, [filteredVideos, stageVideoId]);

    const stageVideo = filteredVideos[stageIndex] || allVideos[0];
    const stageIsMp4 = isVideoAsset(stageVideo?.videoSrc);
    const stagePoster =
        stageVideo?.thumbnail && !isVideoAsset(stageVideo.thumbnail)
            ? getOptimizedUrl(stageVideo.thumbnail)
            : undefined;

    // Trigger playback reliably after React swaps the <video key={stageVideo.id}> source.
    useEffect(() => {
        if (stagePlayNonce === 0) return;
        const el = stageVideoRef.current;
        if (!el) return;
        const attempt = el.play();
        if (attempt && typeof attempt.catch === "function") {
            attempt.catch(() => setIsStagePlaying(false));
        }
    }, [stageVideo?.id, stagePlayNonce]);

    // Auto-advance GIF items during Play All mode so the queue never stalls.
    useEffect(() => {
        if (!isPlayAll || !isStagePlaying || stageIsMp4 || filteredVideos.length <= 1) return;
        const timer = setTimeout(() => {
            const nextIdx = (stageIndex + 1) % filteredVideos.length;
            setStageVideoId(filteredVideos[nextIdx].id);
            setStagePlayNonce((n) => n + 1);
        }, 4000);
        return () => clearTimeout(timer);
    }, [isPlayAll, isStagePlaying, stageIsMp4, stageIndex, filteredVideos]);

    const handleSelectFilter = (filterId) => {
        setActiveFilter(filterId);
        setPlayingCardId(null);
        setIsStagePlaying(false);
        setIsPlayAll(false);
        stageVideoRef.current?.pause();
        const nextList =
            filterId === "all" ? allVideos : allVideos.filter((v) => v.collectionId === filterId);
        if (nextList.length > 0 && !nextList.some((v) => v.id === stageVideoId)) {
            setStageVideoId(nextList[0].id);
        }
    };

    const startStageItem = (item, { keepPlayAll = false, scrollToStage = false } = {}) => {
        if (!item) return;
        setPlayingCardId(null);
        setStageVideoId(item.id);
        setIsStagePlaying(true);
        setIsPlayAll(keepPlayAll);
        setStagePlayNonce((n) => n + 1);
        if (scrollToStage) {
            stageSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        if (item.id === stageVideo?.id && isVideoAsset(item.videoSrc) && stageVideoRef.current) {
            const attempt = stageVideoRef.current.play();
            if (attempt && typeof attempt.catch === "function") {
                attempt.catch(() => {});
            }
        }
    };

    const handleStagePlayToggle = () => {
        setPlayingCardId(null);
        const el = stageVideoRef.current;
        if (!stageIsMp4) {
            setIsStagePlaying((prev) => !prev);
            return;
        }
        if (el && !el.paused) {
            el.pause();
            setIsStagePlaying(false);
            setIsPlayAll(false);
            return;
        }
        setIsStagePlaying(true);
        if (el) {
            const attempt = el.play();
            if (attempt && typeof attempt.catch === "function") {
                attempt.catch(() => setIsStagePlaying(false));
            }
        } else {
            setStagePlayNonce((n) => n + 1);
        }
    };

    const handlePlayAllToggle = () => {
        if (isPlayAll && isStagePlaying) {
            stageVideoRef.current?.pause();
            setIsStagePlaying(false);
            setIsPlayAll(false);
            return;
        }
        const target = stageVideo || filteredVideos[0];
        startStageItem(target, { keepPlayAll: true, scrollToStage: true });
    };

    const handleStageStep = (delta) => {
        if (filteredVideos.length === 0) return;
        const nextIdx = (stageIndex + delta + filteredVideos.length) % filteredVideos.length;
        startStageItem(filteredVideos[nextIdx], { keepPlayAll: isPlayAll });
    };

    const handleStageEnded = () => {
        if (isPlayAll && filteredVideos.length > 1) {
            const nextIdx = (stageIndex + 1) % filteredVideos.length;
            setStageVideoId(filteredVideos[nextIdx].id);
            setStagePlayNonce((n) => n + 1);
            return;
        }
        setIsStagePlaying(false);
        setIsPlayAll(false);
    };

    const handleCardPlayToggle = (item) => {
        if (playingCardId === item.id) {
            setPlayingCardId(null);
            return;
        }
        stageVideoRef.current?.pause();
        setIsStagePlaying(false);
        setIsPlayAll(false);
        setStageVideoId(item.id);
        setPlayingCardId(item.id);
    };

    return (
        <section className={styles.section} id="videos">
            <div className={styles.container}>
                {/* ── Section Header ── */}
                <div className={styles.header}>
                    <div className={styles.headerTop}>
                        <div className={styles.headerTitleGroup}>
                            <span className={styles.sectionNumber}>4.</span>
                            <h2 className={styles.title}>VIDEO EDITS &amp; REELS</h2>
                        </div>
                        <div className={styles.headerActions}>
                            <button
                                type="button"
                                className={`${styles.playAllBtn} ${isPlayAll && isStagePlaying ? styles.playAllBtnActive : ""}`}
                                onClick={handlePlayAllToggle}
                            >
                                {isPlayAll && isStagePlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
                                <span>
                                    {isPlayAll && isStagePlaying
                                        ? `PAUSE QUEUE (${stageIndex + 1}/${filteredVideos.length})`
                                        : `PLAY ALL (${filteredVideos.length})`}
                                </span>
                            </button>
                            <Link href="/work/video-edits" className={styles.viewAllBtn}>
                                <span>FULL ARCHIVE</span>
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    </div>
                    <p className={styles.subtitle}>
                        ALL {allVideos.length} REELS, COMMERCIALS &amp; MOTION EDITS — CHOOSE ANY VIDEO &amp; TAP PLAY TO WATCH.
                    </p>
                </div>

                {/* ── Category Filter Bar ── */}
                <div className={styles.filterBar} role="tablist" aria-label="Filter videos by collection">
                    {videoCollections.map((col) => (
                        <button
                            key={col.id}
                            type="button"
                            role="tab"
                            aria-selected={activeFilter === col.id}
                            className={`${styles.filterBtn} ${activeFilter === col.id ? styles.filterBtnActive : ""}`}
                            onClick={() => handleSelectFilter(col.id)}
                        >
                            {col.label} ({col.count})
                        </button>
                    ))}
                </div>

                {/* ── Big Cinema Stage + Choose-Any-Video Queue ── */}
                {stageVideo && (
                    <div ref={stageSectionRef} id="videos-stage" className={styles.theaterGrid}>
                        {/* Main Stage Frame */}
                        <div className={styles.stageBox}>
                            <div className={styles.stageHeader}>
                                <div className={styles.stageMetaRow}>
                                    <span className={styles.stageTrackLabel}>
                                        NOW PLAYING · {String(stageIndex + 1).padStart(2, "0")} /{" "}
                                        {String(filteredVideos.length).padStart(2, "0")} · {stageVideo.collectionLabel}
                                    </span>
                                    <span className={styles.stageTagPill}>{stageVideo.displayBadge}</span>
                                </div>
                                <div className={styles.stageTitleRow}>
                                    <h3 className={styles.stageTitle}>{stageVideo.title}</h3>
                                    <div className={styles.stageControls}>
                                        <button
                                            type="button"
                                            className={styles.transportBtn}
                                            onClick={() => handleStageStep(-1)}
                                            aria-label="Previous video"
                                        >
                                            <SkipBack size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className={`${styles.transportBtn} ${styles.transportPrimaryBtn}`}
                                            onClick={handleStagePlayToggle}
                                            aria-label={isStagePlaying ? "Pause stage video" : "Play stage video"}
                                        >
                                            {isStagePlaying ? (
                                                <>
                                                    <Pause size={16} />
                                                    <span>PAUSE</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Play size={16} fill="currentColor" />
                                                    <span>PLAY</span>
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            className={styles.transportBtn}
                                            onClick={() => handleStageStep(1)}
                                            aria-label="Next video"
                                        >
                                            <SkipForward size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.stageViewport}>
                                {stageIsMp4 ? (
                                    <video
                                        ref={stageVideoRef}
                                        key={stageVideo.id}
                                        src={getAssetUrl(stageVideo.videoSrc)}
                                        poster={stagePoster}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        onLoadedMetadata={(e) => {
                                            if (!stagePoster && stagePlayNonce === 0 && !isStagePlaying && e.currentTarget.currentTime === 0) {
                                                e.currentTarget.currentTime = 0.4;
                                            }
                                        }}
                                        onPlay={() => {
                                            setPlayingCardId(null);
                                            setIsStagePlaying(true);
                                        }}
                                        onPause={() => setIsStagePlaying(false)}
                                        onEnded={handleStageEnded}
                                        className={styles.stageMedia}
                                    />
                                ) : (
                                    <img
                                        src={getAssetUrl(stageVideo.videoSrc)}
                                        alt={stageVideo.title}
                                        className={styles.stageMedia}
                                    />
                                )}

                                {!isStagePlaying && stageIsMp4 && (
                                    <button
                                        type="button"
                                        className={styles.stageBigPlayBtn}
                                        onClick={handleStagePlayToggle}
                                        aria-label={`Play ${stageVideo.title}`}
                                    >
                                        <Play size={34} fill="currentColor" style={{ marginLeft: "4px" }} />
                                        <span>TAP TO PLAY</span>
                                    </button>
                                )}
                            </div>

                            <div className={styles.stageFooter}>
                                <p className={styles.stageDesc}>{stageVideo.description}</p>
                                {stageVideo.instagramUrl && (
                                    <a
                                        href={stageVideo.instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.stageIgLink}
                                    >
                                        <Instagram size={14} />
                                        <span>Instagram</span>
                                        <ExternalLink size={12} />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Choose Any Video Playlist Panel */}
                        <div className={styles.playlistPanel}>
                            <div className={styles.playlistHeader}>
                                <span className={styles.playlistHeading}>
                                    <Film size={16} />
                                    <span>CHOOSE ANY VIDEO ({filteredVideos.length})</span>
                                </span>
                                <span className={styles.playlistCountPill}>
                                    {String(stageIndex + 1).padStart(2, "0")} / {filteredVideos.length}
                                </span>
                            </div>

                            <div className={styles.playlistList}>
                                {filteredVideos.map((item, idx) => {
                                    const isCurrentStage = item.id === stageVideo.id;
                                    const isRowPlaying =
                                        (isCurrentStage && isStagePlaying) || playingCardId === item.id;
                                    const hasStaticThumb =
                                        item.thumbnail && !isVideoAsset(item.thumbnail);

                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            className={`${styles.playlistItem} ${isCurrentStage ? styles.playlistItemActive : ""}`}
                                            onClick={() => startStageItem(item, { keepPlayAll: isPlayAll })}
                                        >
                                            <span className={styles.playlistIdx}>
                                                {String(idx + 1).padStart(2, "0")}
                                            </span>
                                            <span className={styles.playlistThumbWrap}>
                                                {hasStaticThumb ? (
                                                    <img
                                                        src={getOptimizedUrl(item.thumbnail)}
                                                        alt=""
                                                        className={styles.playlistThumb}
                                                        decoding="async"
                                                    />
                                                ) : (
                                                    <video
                                                        src={`${getAssetUrl(item.thumbnail || item.videoSrc)}#t=0.5`}
                                                        preload="metadata"
                                                        muted
                                                        playsInline
                                                        className={styles.playlistThumb}
                                                    />
                                                )}
                                            </span>
                                            <span className={styles.playlistInfo}>
                                                <span className={styles.playlistItemTitle}>{item.title}</span>
                                                <span className={styles.playlistItemCat}>{item.category}</span>
                                            </span>
                                            <span
                                                className={`${styles.playlistPlayIcon} ${isRowPlaying ? styles.playlistPlayIconActive : ""}`}
                                                aria-hidden="true"
                                            >
                                                {isRowPlaying ? (
                                                    <Pause size={14} />
                                                ) : (
                                                    <Play size={14} fill="currentColor" style={{ marginLeft: "2px" }} />
                                                )}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── All Videos Playable Comic Grid ── */}
                <div className={styles.libraryBar}>
                    <span className={styles.libraryTitle}>
                        ALL VIDEOS LIBRARY ({filteredVideos.length})
                    </span>
                    <span className={styles.libraryHint}>
                        Tap any card&apos;s Play button to watch right inside the card, or open in the Big Player above.
                    </span>
                </div>

                <div className={styles.videoGrid}>
                    {filteredVideos.map((item, index) => {
                        const trackNum = String(index + 1).padStart(2, "0");
                        const isInlinePlaying = playingCardId === item.id;
                        const isInStage = stageVideo?.id === item.id && isStagePlaying;
                        const itemIsMp4 = isVideoAsset(item.videoSrc);
                        const cardPoster =
                            item.thumbnail && !isVideoAsset(item.thumbnail)
                                ? getOptimizedUrl(item.thumbnail)
                                : undefined;

                        const cardBadge = (
                            item.displayBadge === "📌 @GMIMPORTSAU REEL"
                                ? "IG REEL"
                                : String(item.displayBadge || "REEL").replace(/^📌\s*/u, "")
                        );

                        return (
                            <article
                                key={item.id}
                                className={`${styles.card} ${isInlinePlaying || isInStage ? styles.cardActive : ""}`}
                            >
                                {/* Blue Comic Header */}
                                <div className={styles.cardHeader}>
                                    <div className={styles.issueRow}>
                                        <span className={styles.issueLabel}>
                                            REEL {trackNum} · {item.collectionId === "gm-imports" ? "GM IMPORTS" : item.collectionLabel}
                                        </span>
                                        <span
                                            className={`${styles.issuePill} ${isInlinePlaying ? styles.issuePillPlaying : ""}`}
                                        >
                                            {isInlinePlaying
                                                ? "PLAYING"
                                                : isInStage
                                                  ? "ON STAGE"
                                                  : cardBadge}
                                        </span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                </div>

                                {/* Video / Poster Frame */}
                                <div className={styles.cardMediaWrap}>
                                    {isInlinePlaying ? (
                                        itemIsMp4 ? (
                                            <InlineCardVideo
                                                src={getAssetUrl(item.videoSrc)}
                                                poster={cardPoster}
                                                title={item.title}
                                                onEnded={() => setPlayingCardId(null)}
                                            />
                                        ) : (
                                            <img
                                                src={getAssetUrl(item.videoSrc)}
                                                alt={item.title}
                                                className={styles.activeCardVideo}
                                            />
                                        )
                                    ) : (
                                        <>
                                            <CardPreviewMedia item={item} />
                                            <div className={styles.videoScrim} aria-hidden="true" />
                                            <button
                                                type="button"
                                                className={styles.cardPlayBtn}
                                                onClick={() => handleCardPlayToggle(item)}
                                                aria-label={`Play ${item.title}`}
                                            >
                                                <Play size={24} fill="currentColor" style={{ marginLeft: "3px" }} />
                                            </button>
                                            <span className={styles.reelCornerTag} aria-hidden="true">
                                                {item.collectionId === "motion" ? (
                                                    <Film size={12} />
                                                ) : (
                                                    <Instagram size={12} />
                                                )}
                                                <span>{item.collectionLabel}</span>
                                            </span>
                                        </>
                                    )}
                                </div>

                                {/* Shared Comic SVG Decorations */}
                                {renderCardDecor(index, `theater-${item.id}`, styles)}

                                {/* Yellow Speech-Bubble Footer Controls */}
                                <div className={styles.cardFooter}>
                                    <button
                                        type="button"
                                        className={styles.cardPrimaryAction}
                                        onClick={() => handleCardPlayToggle(item)}
                                    >
                                        {isInlinePlaying ? (
                                            <>
                                                <Square size={15} fill="currentColor" />
                                                <span>STOP VIDEO</span>
                                            </>
                                        ) : (
                                            <>
                                                <Play size={15} fill="currentColor" />
                                                <span>PLAY VIDEO</span>
                                            </>
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        className={styles.cardStageAction}
                                        onClick={() =>
                                            startStageItem(item, {
                                                keepPlayAll: false,
                                                scrollToStage: true,
                                            })
                                        }
                                        title="Play in the large theater stage above"
                                    >
                                        <Maximize2 size={14} />
                                        <span>BIG STAGE</span>
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
