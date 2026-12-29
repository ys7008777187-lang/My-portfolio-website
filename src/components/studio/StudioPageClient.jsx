"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import StudioDialog from "./StudioDialog";
import {
  STUDIO_ASSETS,
  STUDIO_CATEGORIES,
  STUDIO_HOTSPOTS,
  VIEWER_TO_HASH,
  resolveViewerFromLocation,
} from "../../data/studioCatalog";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { createStudioAmbience } from "../../lib/studioAmbience";
import styles from "./StudioPage.module.css";

const ShowreelViewer = dynamic(() => import("./viewers/ShowreelViewer"), {
  ssr: false,
  loading: () => <div className={styles.viewerLoading}>Loading showreel…</div>,
});

const GraphicsViewer = dynamic(() => import("./viewers/GraphicsViewer"), {
  ssr: false,
  loading: () => <div className={styles.viewerLoading}>Loading graphics archive…</div>,
});

const VideoViewer = dynamic(() => import("./viewers/VideoViewer"), {
  ssr: false,
  loading: () => <div className={styles.viewerLoading}>Loading video edits suite…</div>,
});

const CinemaViewer = dynamic(() => import("./viewers/CinemaViewer"), {
  ssr: false,
  loading: () => <div className={styles.viewerLoading}>Loading Chitranga cinema…</div>,
});

const BooksViewer = dynamic(() => import("./viewers/BooksViewer"), {
  ssr: false,
  loading: () => <div className={styles.viewerLoading}>Loading interactive books…</div>,
});

const VIEWER_META = {
  showreel: {
    eyebrow: "Curated Reel",
    title: "Creative Studio Showreel",
  },
  graphics: {
    eyebrow: "01 · Graphics & Packaging",
    title: "Graphics & Packaging",
  },
  videos: {
    eyebrow: "02 · Video Edits & Reels",
    title: "Video Edits & Reels",
  },
  films: {
    eyebrow: "03 · AI Short Films",
    title: "AI Short Films",
  },
  books: {
    eyebrow: "04 · Interactive Library",
    title: "Chitranga & Interactive Books",
  },
};

function StudioYsMark({ width = 45, height = 29, className = "" }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 46 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left slanted Y */}
      <path
        d="M5.5 2H12.2L15.4 13.6L21.9 2H27.9L17.4 19.3L15.5 28H9.2L11.2 19.1L5.5 2Z"
        fill="#FDD211"
      />
      {/* Right slanted S */}
      <path
        d="M27.4 2H43.2L41.8 7.5H31.8L30.8 11.9H40.9L38.3 24.4L34.7 28H21.1L22.5 22.3H32.9L34 17.3H23.8L26.5 4.4L27.4 2Z"
        fill="#FDD211"
      />
    </svg>
  );
}

function NorthEastArrow({ size = 15, strokeWidth = 1.9, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 12L12 4M12 4H5.5M12 4V10.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function WaveformIcon({ active = false }) {
  return (
    <svg
      width="18"
      height="16"
      viewBox="0 0 18 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="1.5" y={active ? "5" : "6.5"} width="1.6" height={active ? "6" : "3"} fill="currentColor" />
      <rect x="5" y={active ? "2.5" : "4"} width="1.6" height={active ? "11" : "8"} fill="currentColor" />
      <rect x="8.5" y={active ? "1" : "2.5"} width="1.6" height={active ? "14" : "11"} fill="currentColor" />
      <rect x="12" y={active ? "3.5" : "5"} width="1.6" height={active ? "9" : "6"} fill="currentColor" />
      <rect x="15.5" y={active ? "5.5" : "6.5"} width="1.6" height={active ? "5" : "3"} fill="currentColor" />
    </svg>
  );
}

export default function StudioPageClient() {
  const [activeViewer, setActiveViewer] = useState(null);
  const [tooltipId, setTooltipId] = useState("monitor");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundWanted, setSoundWanted] = useState(false);
  const [mediaIsPlaying, setMediaIsPlaying] = useState(false);

  const mainRef = useRef(null);
  const indexHeadingRef = useRef(null);
  const openerRef = useRef(null);
  const pushedHistoryRef = useRef(false);
  const ambienceRef = useRef(null);

  // Clean up Web Audio ambience controller on unmount / route exit
  useEffect(() => {
    return () => {
      if (ambienceRef.current) {
        ambienceRef.current.destroy();
        ambienceRef.current = null;
      }
    };
  }, []);

  // Coordinate ambient audio cleanly with media playback and page visibility
  useEffect(() => {
    const controller = ambienceRef.current;
    if (!controller) return undefined;

    if (mediaIsPlaying || activeViewer) {
      controller.suspendImmediate();
      return undefined;
    }

    if (soundWanted && !document.hidden) {
      controller.start().then((ok) => setSoundEnabled(ok));
    }

    return undefined;
  }, [mediaIsPlaying, activeViewer, soundWanted]);

  useEffect(() => {
    const onVisibilityChange = () => {
      const controller = ambienceRef.current;
      if (!controller) return;
      if (document.hidden) {
        controller.suspendImmediate();
      } else if (soundWanted && !activeViewer && !mediaIsPlaying) {
        controller.start().then((ok) => setSoundEnabled(ok));
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [soundWanted, activeViewer, mediaIsPlaying]);

  // Read deep link on initial mount & sync browser Back/Forward history
  useEffect(() => {
    const initial = resolveViewerFromLocation(
      window.location.hash,
      window.location.search
    );
    if (initial) {
      pushedHistoryRef.current = false;
      window.requestAnimationFrame(() => setActiveViewer(initial));
    }

    const handlePopState = () => {
      const resolved = resolveViewerFromLocation(
        window.location.hash,
        window.location.search
      );
      pushedHistoryRef.current = Boolean(resolved);
      setActiveViewer(resolved);
      if (!resolved) {
        setMediaIsPlaying(false);
        window.requestAnimationFrame(() => {
          openerRef.current?.focus?.({ preventScroll: true });
        });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Escape dismisses visible hotspot tooltip when no viewer is open
  useEffect(() => {
    if (activeViewer) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setTooltipId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeViewer]);

  const openViewer = useCallback((viewerId, triggerEl = null) => {
    if (!viewerId || !VIEWER_META[viewerId]) return;
    if (triggerEl) {
      openerRef.current = triggerEl;
    } else if (document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }

    setActiveViewer(viewerId);

    const hashSlug = VIEWER_TO_HASH[viewerId];
    const targetHash = hashSlug ? `#${hashSlug}` : "";
    if (window.location.hash.toLowerCase() !== targetHash) {
      window.history.pushState(
        { studioViewer: viewerId },
        "",
        `${window.location.pathname}${targetHash}`
      );
      pushedHistoryRef.current = true;
    }
  }, []);

  const closeViewer = useCallback(() => {
    setMediaIsPlaying(false);
    setActiveViewer(null);

    if (pushedHistoryRef.current && window.history.state?.studioViewer) {
      pushedHistoryRef.current = false;
      window.history.back();
    } else {
      if (window.location.hash || window.location.search) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      window.requestAnimationFrame(() => {
        openerRef.current?.focus?.({ preventScroll: true });
      });
    }
  }, []);

  const handleExploreWork = useCallback(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heading = indexHeadingRef.current;
    const sectionEl = document.getElementById("studio-index");
    if (sectionEl) {
      sectionEl.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
    if (heading) {
      window.setTimeout(() => {
        heading.focus({ preventScroll: true });
      }, reduced ? 0 : 280);
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    window.setTimeout(() => {
      mainRef.current?.focus({ preventScroll: true });
    }, reduced ? 0 : 280);
  }, []);

  const handleToggleSound = useCallback(async () => {
    if (!ambienceRef.current) {
      ambienceRef.current = createStudioAmbience();
    }
    const controller = ambienceRef.current;

    if (soundWanted) {
      setSoundWanted(false);
      setSoundEnabled(false);
      await controller.fadeOut();
      return;
    }

    const started = await controller.start();
    if (started) {
      setSoundWanted(true);
      setSoundEnabled(true);
    } else {
      setSoundWanted(false);
      setSoundEnabled(false);
    }
  }, [soundWanted]);

  const currentViewerMeta = activeViewer ? VIEWER_META[activeViewer] : null;

  return (
    <div className={styles.studioShell}>
      <main id="studio-main" ref={mainRef} tabIndex={-1} className={styles.main}>
        {/* ═══ INTERACTIVE STUDIO ROOM HERO ═══ */}
        <section className={styles.hero} aria-label="Creative Studio Showcase">
          {/* Interactive Scene Layer (photograph + aligned hotspots share exact coordinate box) */}
          <div className={styles.sceneFrame}>
            <div className={styles.sceneLayer}>
              <img
                src={getOptimizedUrl(STUDIO_ASSETS.roomImage)}
                alt="Yash Srivastava's studio desk with pinboard sketches, dual monitors running timeline edits, yellow desk lamp, and cinema camera"
                width={STUDIO_ASSETS.roomWidth}
                height={STUDIO_ASSETS.roomHeight}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={styles.roomImg}
              />

              {STUDIO_HOTSPOTS.map((spot) => {
                const showTooltip = tooltipId === spot.id;
                const flipLeft = spot.id === "camera";
                return (
                  <button
                    key={spot.id}
                    type="button"
                    data-hotspot={spot.id}
                    className={styles.hotspotBtn}
                    style={{
                      left: `${spot.x * 100}%`,
                      top: `${spot.y * 100}%`,
                    }}
                    aria-label={spot.actionText}
                    onMouseEnter={() => setTooltipId(spot.id)}
                    onFocus={() => setTooltipId(spot.id)}
                    onMouseLeave={() => {
                      setTooltipId((cur) => (cur === spot.id ? "monitor" : cur));
                    }}
                    onClick={(e) => openViewer(spot.viewerId, e.currentTarget)}
                  >
                    <span className={styles.hotspotDot} aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 2.2V11.8M2.2 7H11.8"
                          stroke="#0A0A0A"
                          strokeWidth="2.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>

                    {showTooltip && (
                      <span
                        className={`${styles.hotspotTooltip} ${
                          flipLeft ? styles.hotspotTooltipLeft : styles.hotspotTooltipRight
                        }`}
                        aria-hidden="true"
                      >
                        {spot.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left Copy Column (over dark studio wall on desktop, above scene on mobile) */}
          <div className={styles.heroCopyWrap}>
            <h1 className={styles.heroTitle}>
              <span className={styles.titleWhite}>CREATIVE</span>
              <span className={styles.titleRow}>
                <span className={styles.titleYellow}>STUDIO</span>
                <span className={styles.titleDot} aria-hidden="true">
                  .
                </span>
              </span>
            </h1>

            <p className={styles.heroIntro}>
              A look inside my work in design,
              <br className={styles.desktopBreak} /> film and interactive storytelling.
            </p>

            <button
              type="button"
              className={styles.showreelBtn}
              onClick={(e) => openViewer("showreel", e.currentTarget)}
            >
              <svg width="13" height="15" viewBox="0 0 13 15" fill="none" aria-hidden="true">
                <path d="M1.5 1.5L12 7.5L1.5 13.5V1.5Z" fill="#0A0A0A" />
              </svg>
              <span>Play showreel</span>
            </button>
          </div>

          {/* Hero Bottom Utility Row */}
          <div className={styles.heroUtilities}>
            <button
              type="button"
              className={styles.exploreBtn}
              onClick={handleExploreWork}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 2.5V13.5M8 13.5L3.2 8.8M8 13.5L12.8 8.8"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="square"
                />
              </svg>
              <span>Explore the work</span>
            </button>

            <button
              type="button"
              className={styles.soundBtn}
              aria-pressed={soundEnabled}
              onClick={handleToggleSound}
            >
              <WaveformIcon active={soundEnabled} />
              <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
            </button>
          </div>
        </section>

        {/* ═══ STUDIO INDEX (01–04) ═══ */}
        <section className={styles.indexSection} id="studio-index" aria-labelledby="studio-index-heading">
          <div className={styles.indexHeader}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.sparkleIcon}
              aria-hidden="true"
            >
              <path
                d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
                fill="#FDD211"
              />
            </svg>

            <h2
              ref={indexHeadingRef}
              id="studio-index-heading"
              tabIndex={-1}
              className={styles.indexTitle}
            >
              STUDIO INDEX
            </h2>

            <span className={styles.indexRule} aria-hidden="true" />
          </div>

          <div className={styles.indexGrid}>
            {STUDIO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-studio-card={cat.id}
                className={styles.categoryCard}
                aria-label={`${cat.index} ${cat.label} — open interactive viewer`}
                onClick={(e) => openViewer(cat.id, e.currentTarget)}
              >
                <span
                  className={`${styles.cardMedia} ${
                    cat.row === 1 ? styles.cardMediaRow1 : styles.cardMediaRow2
                  }`}
                >
                  <img
                    src={getOptimizedUrl(cat.coverSrc)}
                    alt={cat.coverAlt}
                    width={cat.coverWidth}
                    height={cat.coverHeight}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: cat.objectPosition }}
                    className={styles.cardCoverImg}
                  />

                  {cat.hasPlayRing && (
                    <span className={styles.playRing} aria-hidden="true">
                      <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                        <path d="M3 2L18.5 11L3 20V2Z" fill="#FBFBFB" />
                      </svg>
                    </span>
                  )}
                </span>

                <span className={styles.cardCaption}>
                  <span className={styles.cardCaptionLeft}>
                    <span className={styles.cardIndex}>{cat.index}</span>
                    <span className={styles.cardLabel}>{cat.label}</span>
                  </span>
                  <NorthEastArrow size={17} strokeWidth={1.75} className={styles.cardArrow} />
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* ═══ SLIM FOOTER ═══ */}
      <footer className={styles.footer}>
        <div className={styles.footerRuleWrap}>
          <span className={styles.footerRule} aria-hidden="true" />
        </div>
        <div className={styles.footerInner}>
          <div className={styles.footerLeft}>
            <Link
              href="/"
              prefetch={false}
              className={styles.footerYsLink}
              aria-label="Yash Srivastava — Home"
            >
              <StudioYsMark width={39} height={25} />
            </Link>
            <span className={styles.footerPipe} aria-hidden="true">
              |
            </span>
            <span className={styles.footerCopy}>&copy; Yash Srivastava</span>
          </div>

          <button
            type="button"
            className={styles.backToTopBtn}
            onClick={handleBackToTop}
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </footer>

      {/* ═══ ON-DEMAND VIEWER DIALOG ═══ */}
      <StudioDialog
        isOpen={Boolean(activeViewer && currentViewerMeta)}
        titleId="studio-viewer-title"
        eyebrow={currentViewerMeta?.eyebrow}
        title={currentViewerMeta?.title || ""}
        onClose={closeViewer}
      >
        {activeViewer === "showreel" && (
          <ShowreelViewer
            autoStartOnMount
            onMediaPlayStateChange={setMediaIsPlaying}
          />
        )}
        {activeViewer === "graphics" && <GraphicsViewer />}
        {activeViewer === "videos" && (
          <VideoViewer onMediaPlayStateChange={setMediaIsPlaying} />
        )}
        {activeViewer === "films" && (
          <CinemaViewer
            onMediaPlayStateChange={setMediaIsPlaying}
            onOpenBooks={() => openViewer("books")}
            onClose={closeViewer}
          />
        )}
        {activeViewer === "books" && <BooksViewer onClose={closeViewer} />}
      </StudioDialog>
    </div>
  );
}
