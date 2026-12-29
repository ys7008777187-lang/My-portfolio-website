"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  Instagram,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { getStudioFilmsList } from "../../../data/studioCatalog";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./StudioViewers.module.css";

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

export default function CinemaViewer({
  onMediaPlayStateChange,
  onOpenBooks,
  onClose,
}) {
  const films = useMemo(() => getStudioFilmsList(), []);
  const [selectedId, setSelectedId] = useState(films[0]?.id || "azaad-the-cage");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  const videoRef = useRef(null);
  const film = useMemo(
    () => films.find((f) => f.id === selectedId) || films[0],
    [films, selectedId]
  );

  useEffect(() => {
    onMediaPlayStateChange?.(isPlaying);
    return () => onMediaPlayStateChange?.(false);
  }, [isPlaying, onMediaPlayStateChange]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  };

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
    el.play().catch(() => setIsPlaying(false));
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

  const switchFilm = (id) => {
    setSelectedId(id);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setMediaError(false);
  };

  return (
    <div className={styles.viewerStack}>
      <div className={styles.splitLayout}>
        <div className={styles.stageCard}>
          <div className={styles.mediaViewport}>
            {mediaError ? (
              <div className={styles.errorCard}>
                <p>Unable to load &ldquo;{film.displayTitle}&rdquo;.</p>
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
                    <span>Retry screening</span>
                  </button>
                  {films.length > 1 && (
                    <button
                      type="button"
                      className={styles.ctrlBtn}
                      onClick={() => {
                        const idx = films.findIndex((f) => f.id === film.id);
                        switchFilm(films[(idx + 1) % films.length].id);
                      }}
                    >
                      <span>Switch film</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <video
                ref={videoRef}
                key={film.id}
                src={getAssetUrl(film.videoSrc)}
                poster={getOptimizedUrl(film.stageBackdropSrc || film.posterSrc)}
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
                aria-label={film.displayTitle}
                className={styles.stageVideo}
              />
            )}
          </div>

          <div className={styles.controlsBar}>
            <button
              type="button"
              className={styles.ctrlPrimaryBtn}
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause film" : "Play film"}
            >
              {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={handleReplay}
              aria-label="Replay from beginning"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Replay</span>
            </button>

            <div className={styles.seekWrap}>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={Math.min(currentTime, duration || 100)}
                onChange={handleSeek}
                aria-label="Seek film timeline"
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
              aria-label={isMuted ? "Unmute film" : "Mute film"}
            >
              {isMuted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={handleFullscreen}
              aria-label="Fullscreen cinema"
            >
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.stageDetails}>
            <span className={styles.stageKicker}>
              {film.studio} · {film.genre} · {film.runtime}
            </span>
            <h3 className={styles.stageTitle}>{film.displayTitle}</h3>
            {film.quote && (
              <p className={styles.stageDesc} style={{ color: "#fdd211" }}>
                &ldquo;{film.quote}&rdquo;
              </p>
            )}
            <p className={styles.stageDesc}>{film.synopsis}</p>

            {film.credits?.length > 0 && (
              <div className={styles.creditsGrid}>
                {film.credits.map((c) => (
                  <div key={c.label} className={styles.creditItem}>
                    <span className={styles.creditLabel}>{c.label}</span>
                    <span className={styles.creditValue}>{c.value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.stageMetaFooter}>
              <div className={styles.errorActions}>
                {film.instagramUrl && (
                  <a
                    href={film.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryLink}
                  >
                    <Instagram size={14} aria-hidden="true" />
                    <span>Instagram reel</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
                {film.comicProjectId && onOpenBooks && (
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    onClick={onOpenBooks}
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Read Chitranga issue</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={onClose}
              >
                Exit cinema
              </button>
            </div>
          </div>
        </div>

        <aside className={styles.queuePanel} aria-label="Choose a short film">
          <div className={styles.queueHeader}>
            Chitranga Program ({films.length})
          </div>
          <div className={styles.queueList}>
            {films.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.queueItem} ${item.id === film.id ? styles.queueItemActive : ""}`}
                onClick={() => switchFilm(item.id)}
              >
                <span className={styles.queueIndex}>{String(idx + 1).padStart(2, "0")}</span>
                <img
                  src={getOptimizedUrl(item.posterSrc, {
                    thumbnail: item.posterSrc?.includes("/images/artworks/"),
                  })}
                  alt=""
                  className={styles.queueThumb}
                  decoding="async"
                />
                <span className={styles.queueCopy}>
                  <span className={styles.queueTitle}>{item.displayTitle}</span>
                  <span className={styles.queueSub}>{item.runtime} · {item.genre}</span>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
