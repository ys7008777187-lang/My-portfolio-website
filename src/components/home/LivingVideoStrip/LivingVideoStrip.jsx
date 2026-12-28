"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Instagram, Play, X } from "lucide-react";
import { gmImportsPosts, instagramPosts, motionWork, allVideos } from "../../../data/videoProjects";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./LivingVideoStrip.module.css";

const ROW_ONE_VIDEOS = [
  { ...gmImportsPosts[0], livePreview: false }, // Sugarcane Packaging Solutions
  { ...gmImportsPosts[10], livePreview: true }, // Beverages & Cup Accessories (2.8 MB)
  { ...gmImportsPosts[1], livePreview: false }, // Distributors Warehouse Reel
  { ...gmImportsPosts[11], livePreview: true }, // Kraft Takeaway Collection (2.8 MB)
  { ...gmImportsPosts[2], livePreview: false }, // Greaseproof Paper Wraps
  { ...gmImportsPosts[9], livePreview: true }, // Sugarcane Range Wide (4.7 MB)
].filter(Boolean);

const ROW_TWO_VIDEOS = [
  { ...instagramPosts[0], livePreview: false }, // AZAAD — The Cage
  { ...motionWork[5], thumbnail: "/images/projects/bhaiyaa.png", livePreview: true }, // Brand Identity — Bhaiyaa (1.1 MB)
  { ...instagramPosts[6], livePreview: false }, // Kailasa Temple
  { ...motionWork[1], thumbnail: "/images/hero-bg-poster.webp", livePreview: true }, // Character Animation Loop (2.7 MB)
  { ...instagramPosts[10], livePreview: true }, // Captain Smit Machchhar (3.1 MB)
  { ...motionWork[3], thumbnail: "/images/artworks/gm-imports/video-posters/kraft-collection.webp", livePreview: true }, // Kinetic Typography DO IT (2.5 MB)
].filter(Boolean);

function FilmFrame({ item, code, isHovered, isDuplicate, onHover, onLeave, onSelect }) {
  const posterUrl =
    item.thumbnail && !item.thumbnail.endsWith(".mp4")
      ? getOptimizedUrl(item.thumbnail)
      : undefined;
  const videoUrl = getAssetUrl(item.videoSrc);
  const showVideo = isHovered || item.livePreview;

  return (
    <button
      type="button"
      tabIndex={isDuplicate ? -1 : undefined}
      className={styles.frameBtn}
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(item.id)}
      onBlur={onLeave}
      onClick={() => onSelect(item)}
      aria-label={`Play video: ${item.title}`}
    >
      <div className={styles.frameTopBar} aria-hidden="true">
        <div className={styles.sprockets} />
        <span className={styles.frameCode}>{`${code} · REEL`}</span>
      </div>

      <div className={styles.frameVisual}>
        {showVideo ? (
          <video
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className={styles.frameMedia}
          />
        ) : posterUrl ? (
          <img
            src={posterUrl}
            alt={item.title}
            width={360}
            height={220}
            loading="eager"
            decoding="async"
            className={styles.frameMedia}
          />
        ) : (
          <video
            src={videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className={styles.frameMedia}
          />
        )}

        <div className={styles.frameGradient} aria-hidden="true" />

        <span className={styles.playPill} aria-hidden="true">
          <Play size={13} fill="currentColor" />
        </span>

        <div className={styles.frameCaption}>
          <span className={styles.frameCat}>{item.tag || item.tagline || item.category}</span>
          <strong className={styles.frameTitle}>{item.title}</strong>
        </div>
      </div>

      <div className={styles.frameBottomBar} aria-hidden="true">
        <span className={styles.filmStock}>CHITRANGA · 24 FPS</span>
        <div className={styles.sprockets} />
      </div>
    </button>
  );
}

export default function LivingVideoStrip() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <>
      <section
        className={styles.section}
        id="living-videos"
        aria-labelledby="living-videos-heading"
      >
        <div className={styles.headerContainer}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>Video Edits &amp; Motion</span>
            <h2 id="living-videos-heading" className={styles.title}>
              Living Video <span className={styles.titleSub}>Strip</span>
            </h2>
          </div>

          <p className={styles.headerQuote}>
            &ldquo;Commercials, Instagram reels &amp; UI motion studies — hover to preview, tap any
            frame to watch here.&rdquo;
          </p>
        </div>

        {/* Opposing Horizontal Moving Film-Strip Tracks */}
        <div className={styles.marqueeGroup}>
          <div className={styles.marqueeRow}>
            <div className={`${styles.marqueeTrack} ${styles.trackLeft}`}>
              {[0, 1].map((dup) => (
                <div key={dup} className={styles.trackSegment} aria-hidden={dup === 1}>
                  {ROW_ONE_VIDEOS.map((item, idx) => (
                    <FilmFrame
                      key={`r1-${dup}-${item.id}`}
                      item={item}
                      code={`#${String(idx + 1).padStart(2, "0")}A`}
                      isHovered={hoveredId === `${dup}-${item.id}`}
                      isDuplicate={dup === 1}
                      onHover={() => setHoveredId(`${dup}-${item.id}`)}
                      onLeave={() => setHoveredId(null)}
                      onSelect={setActiveVideo}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.marqueeRow}>
            <div className={`${styles.marqueeTrack} ${styles.trackRight}`}>
              {[0, 1].map((dup) => (
                <div key={dup} className={styles.trackSegment} aria-hidden={dup === 1}>
                  {ROW_TWO_VIDEOS.map((item, idx) => (
                    <FilmFrame
                      key={`r2-${dup}-${item.id}`}
                      item={item}
                      code={`#${String(idx + 1).padStart(2, "0")}B`}
                      isHovered={hoveredId === `r2-${dup}-${item.id}`}
                      isDuplicate={dup === 1}
                      onHover={() => setHoveredId(`r2-${dup}-${item.id}`)}
                      onLeave={() => setHoveredId(null)}
                      onSelect={setActiveVideo}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footerContainer}>
          <span className={styles.footerHint}>
            [ HOVER FRAME TO PREVIEW · CLICK ANY FRAME TO PLAY ]
          </span>
          <div className={styles.footerLinks}>
            <Link href="/work/video-edits/" className={styles.exploreLink}>
              <span>{`Explore all ${allVideos.length} videos`}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/creative-studio/#videos" className={styles.studioLink}>
              Open Creative Studio theater →
            </Link>
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <div>
                <span className={styles.modalCat}>{activeVideo.category}</span>
                <h3 className={styles.modalTitle}>{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.modalVideoWrap}>
              <video
                key={activeVideo.id}
                src={getAssetUrl(activeVideo.videoSrc)}
                poster={
                  activeVideo.thumbnail && !activeVideo.thumbnail.endsWith(".mp4")
                    ? getOptimizedUrl(activeVideo.thumbnail)
                    : undefined
                }
                controls
                autoPlay
                playsInline
                className={styles.modalVideo}
              />
            </div>

            <div className={styles.modalBottom}>
              <p className={styles.modalDesc}>{activeVideo.description}</p>
              <div className={styles.modalActions}>
                {activeVideo.instagramUrl && (
                  <a
                    href={activeVideo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.igBtn}
                  >
                    <Instagram size={15} aria-hidden="true" />
                    <span>View on Instagram</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                <Link href="/work/video-edits/" className={styles.archiveBtn}>
                  <span>All {allVideos.length} videos</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
