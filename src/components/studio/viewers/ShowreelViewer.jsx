"use client";

import { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SHOWREEL_CLIPS } from "../../../data/studioCatalog";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./StudioViewers.module.css";

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

export default function ShowreelViewer({ autoStartOnMount = true, onMediaPlayStateChange }) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  const videoRef = useRef(null);
  const chapter = SHOWREEL_CLIPS[chapterIndex] || SHOWREEL_CLIPS[0];

  useEffect(() => {
    onMediaPlayStateChange?.(isPlaying);
    return () => onMediaPlayStateChange?.(false);
  }, [isPlaying, onMediaPlayStateChange]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !autoStartOnMount) return undefined;

    const attempt = el.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        setIsPlaying(false);
      });
    }
    return undefined;
  }, [chapter.id, autoStartOnMount]);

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
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const selectChapter = (idx) => {
    const bounded = (idx + SHOWREEL_CLIPS.length) % SHOWREEL_CLIPS.length;
    setMediaError(false);
    setCurrentTime(0);
    setDuration(0);
    setChapterIndex(bounded);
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
      <div className={styles.splitLayout}>
        <div className={styles.stageCard}>
          <div className={styles.mediaViewport}>
            {mediaError ? (
              <div className={styles.errorCard}>
                <p>Could not load &ldquo;{chapter.title}&rdquo;.</p>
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
                    <span>Retry clip</span>
                  </button>
                  <button
                    type="button"
                    className={styles.ctrlBtn}
                    onClick={() => selectChapter(chapterIndex + 1)}
                  >
                    <SkipForward size={15} aria-hidden="true" />
                    <span>Play next chapter</span>
                  </button>
                </div>
              </div>
            ) : (
              <video
                ref={videoRef}
                key={chapter.id}
                src={getAssetUrl(chapter.src)}
                poster={chapter.poster ? getOptimizedUrl(chapter.poster) : undefined}
                muted={isMuted}
                playsInline
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onEnded={() => {
                  if (chapterIndex < SHOWREEL_CLIPS.length - 1) {
                    selectChapter(chapterIndex + 1);
                  } else {
                    setIsPlaying(false);
                  }
                }}
                onError={() => {
                  setIsPlaying(false);
                  setMediaError(true);
                }}
                aria-label={chapter.title}
                className={styles.stageVideo}
              />
            )}
          </div>

          <div className={styles.controlsBar}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => selectChapter(chapterIndex - 1)}
              aria-label="Previous showreel chapter"
            >
              <SkipBack size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={styles.ctrlPrimaryBtn}
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
            >
              {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => selectChapter(chapterIndex + 1)}
              aria-label="Next showreel chapter"
            >
              <SkipForward size={15} aria-hidden="true" />
            </button>

            <div className={styles.seekWrap}>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={Math.min(currentTime, duration || 100)}
                onChange={handleSeek}
                aria-label="Seek showreel playback position"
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
              aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
            >
              {isMuted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={handleFullscreen}
              aria-label="Fullscreen showreel"
            >
              <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.stageDetails}>
            <span className={styles.stageKicker}>
              {chapter.durationLabel} · {chapter.role}
            </span>
            <h3 className={styles.stageTitle}>{chapter.title}</h3>
            <p className={styles.stageDesc}>{chapter.description}</p>
          </div>
        </div>

        <aside className={styles.queuePanel} aria-label="Showreel chapters">
          <div className={styles.queueHeader}>
            Curated Showreel ({chapterIndex + 1} / {SHOWREEL_CLIPS.length})
          </div>
          <div className={styles.queueList}>
            {SHOWREEL_CLIPS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.queueItem} ${idx === chapterIndex ? styles.queueItemActive : ""}`}
                onClick={() => selectChapter(idx)}
              >
                <span className={styles.queueIndex}>{String(idx + 1).padStart(2, "0")}</span>
                <img
                  src={getOptimizedUrl(item.poster)}
                  alt=""
                  className={styles.queueThumb}
                  decoding="async"
                />
                <span className={styles.queueCopy}>
                  <span className={styles.queueTitle}>{item.title}</span>
                  <span className={styles.queueSub}>{item.role}</span>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
