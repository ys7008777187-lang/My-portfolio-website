"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { getOrderedStudioVideos } from "../../../data/studioCatalog";
import { videoCollections as rawVideoCollections } from "../../../data/videoProjects";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./StudioViewers.module.css";

const isMp4 = (src) => Boolean(src && src.endsWith(".mp4"));

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

export default function VideoViewer({ onMediaPlayStateChange }) {
  const orderedVideos = useMemo(() => getOrderedStudioVideos(), []);
  const [collectionFilter, setCollectionFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(orderedVideos[0]?.id || "");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [mediaError, setMediaError] = useState(false);
  const [autoPlayNextNonce, setAutoPlayNextNonce] = useState(0);

  const videoRef = useRef(null);

  const filteredList = useMemo(() => {
    if (collectionFilter === "all") return orderedVideos;
    return orderedVideos.filter((v) => v.collectionId === collectionFilter);
  }, [orderedVideos, collectionFilter]);

  const currentIdx = useMemo(() => {
    const idx = filteredList.findIndex((v) => v.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredList, selectedId]);

  const activeVideo = filteredList[currentIdx] || orderedVideos[0];
  const activeIsMp4 = isMp4(activeVideo?.videoSrc);
  const posterUrl =
    activeVideo?.thumbnail && !isMp4(activeVideo.thumbnail)
      ? getOptimizedUrl(activeVideo.thumbnail)
      : undefined;

  useEffect(() => {
    onMediaPlayStateChange?.(isPlaying);
    return () => onMediaPlayStateChange?.(false);
  }, [isPlaying, onMediaPlayStateChange]);

  useEffect(() => {
    if (autoPlayNextNonce === 0) return;
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => setIsPlaying(false));
  }, [activeVideo?.id, autoPlayNextNonce]);

  const selectVideo = (videoId, shouldPlay = true) => {
    setSelectedId(videoId);
    setMediaError(false);
    setCurrentTime(0);
    setDuration(0);
    if (shouldPlay) {
      setAutoPlayNextNonce((n) => n + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const stepVideo = (delta) => {
    if (!filteredList.length) return;
    const nextIdx = (currentIdx + delta + filteredList.length) % filteredList.length;
    selectVideo(filteredList[nextIdx].id, true);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setIsMuted(next);
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    const el = videoRef.current;
    if (!el || !Number.isFinite(val)) return;
    el.currentTime = val;
    setCurrentTime(val);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (el && typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className={styles.viewerStack}>
      <div className={styles.filterRow} role="tablist" aria-label="Filter video edits">
        {rawVideoCollections.map((col) => (
          <button
            key={col.id}
            type="button"
            role="tab"
            aria-selected={collectionFilter === col.id}
            className={`${styles.filterPill} ${collectionFilter === col.id ? styles.filterPillActive : ""}`}
            onClick={() => {
              setCollectionFilter(col.id);
              const nextList =
                col.id === "all"
                  ? orderedVideos
                  : orderedVideos.filter((v) => v.collectionId === col.id);
              if (nextList.length && !nextList.some((v) => v.id === selectedId)) {
                selectVideo(nextList[0].id, false);
              }
            }}
          >
            {col.label} ({col.count})
          </button>
        ))}
      </div>

      <div className={styles.splitLayout}>
        <div className={styles.stageCard}>
          <div className={styles.mediaViewport}>
            {mediaError ? (
              <div className={styles.errorCard}>
                <p>Could not play &ldquo;{activeVideo.title}&rdquo;.</p>
                <div className={styles.errorActions}>
                  <button
                    type="button"
                    className={styles.ctrlPrimaryBtn}
                    onClick={() => {
                      setMediaError(false);
                      videoRef.current?.load();
                    }}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    <span>Retry video</span>
                  </button>
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    onClick={() => stepVideo(1)}
                  >
                    <span>Play next video</span>
                  </button>
                </div>
              </div>
            ) : activeIsMp4 ? (
              <video
                ref={videoRef}
                key={activeVideo.id}
                src={getAssetUrl(activeVideo.videoSrc)}
                poster={posterUrl}
                muted={isMuted}
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onEnded={() => setIsPlaying(false)}
                onError={() => {
                  setIsPlaying(false);
                  setMediaError(true);
                }}
                aria-label={activeVideo.title}
                className={styles.stageVideo}
              />
            ) : (
              <img
                src={getAssetUrl(activeVideo.videoSrc)}
                alt={activeVideo.title}
                className={styles.stageImage}
                onError={() => setMediaError(true)}
              />
            )}
          </div>

          <div className={styles.controlsBar}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepVideo(-1)}
              aria-label="Previous video"
            >
              <SkipBack size={15} aria-hidden="true" />
            </button>

            {activeIsMp4 && (
              <button
                type="button"
                className={styles.ctrlPrimaryBtn}
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>
            )}

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepVideo(1)}
              aria-label="Next video"
            >
              <SkipForward size={15} aria-hidden="true" />
            </button>

            {activeIsMp4 && (
              <>
                <div className={styles.seekWrap}>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={Math.min(currentTime, duration || 100)}
                    onChange={handleSeek}
                    aria-label="Seek video position"
                    className={styles.seekInput}
                  />
                  <span className={styles.timeReadout}>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <button
                  type="button"
                  className={styles.ctrlBtn}
                  onClick={toggleMute}
                  aria-pressed={isMuted}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
                </button>

                <button
                  type="button"
                  className={styles.ctrlBtn}
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                >
                  <Maximize2 size={15} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className={styles.stageDetails}>
            <span className={styles.stageKicker}>
              {activeVideo.collectionLabel} · {activeVideo.category}
            </span>
            <h3 className={styles.stageTitle}>{activeVideo.title}</h3>
            <p className={styles.stageDesc}>{activeVideo.description}</p>
            <div className={styles.stageMetaFooter}>
              {activeVideo.instagramUrl ? (
                <a
                  href={activeVideo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryLink}
                >
                  <Instagram size={14} aria-hidden="true" />
                  <span>Watch on Instagram</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ) : (
                <span />
              )}
              <Link href="/work/video-edits/" prefetch={false} className={styles.archiveLink}>
                <span>View all videos</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <aside className={styles.queuePanel} aria-label="Video playlist">
          <div className={styles.queueHeader}>
            Playlist ({currentIdx + 1} / {filteredList.length})
          </div>
          <div className={styles.queueList}>
            {filteredList.map((item, idx) => {
              const hasStaticThumb = item.thumbnail && !isMp4(item.thumbnail);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.queueItem} ${item.id === activeVideo.id ? styles.queueItemActive : ""}`}
                  onClick={() => selectVideo(item.id, true)}
                >
                  <span className={styles.queueIndex}>{String(idx + 1).padStart(2, "0")}</span>
                  {hasStaticThumb ? (
                    <img
                      src={getOptimizedUrl(item.thumbnail)}
                      alt=""
                      className={styles.queueThumb}
                      decoding="async"
                    />
                  ) : (
                    <span className={styles.queueThumb} aria-hidden="true" />
                  )}
                  <span className={styles.queueCopy}>
                    <span className={styles.queueTitle}>{item.title}</span>
                    <span className={styles.queueSub}>{item.category}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
