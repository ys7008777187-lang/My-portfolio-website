"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronsLeftRight,
  Clock,
  ExternalLink,
  Film,
  Instagram,
  Lightbulb,
  Maximize,
  Pause,
  Play,
  Sparkles,
  Ticket,
} from "lucide-react";
import GraphicsLightbox from "../../ui/GraphicsLightbox/GraphicsLightbox";
import { featuredShortFilm } from "../../../data/aiShortFilms";
import { graphicsProjects } from "../../../data/graphicsProjects";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./AIShortFilmsTheater.module.css";

const azaadComicProject =
  graphicsProjects.find((p) => p.id === featuredShortFilm.comicProjectId) || null;

/**
 * Movie theater premiere showcase ("5. AI SHORT FILMS") starring AZAAD — The Cage
 * featuring full-stage closing/opening plush velvet curtains, top scalloped valance,
 * marquee lights, optional house-lights dimmer, and full 5:36 screening.
 */
export default function AIShortFilmsTheater({ sectionNumber = "5." }) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightsDimmed, setLightsDimmed] = useState(false);
  const [lightboxProject, setLightboxProject] = useState(null);

  const videoRef = useRef(null);
  const theaterScreenRef = useRef(null);

  useEffect(() => {
    if (!lightsDimmed) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightsDimmed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightsDimmed]);

  const startOrToggleScreening = ({ scrollIntoView = false } = {}) => {
    if (scrollIntoView) {
      theaterScreenRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    if (!curtainsOpen) {
      setCurtainsOpen(true);
    }

    const videoEl = videoRef.current;
    if (!hasStarted) {
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }

    if (!videoEl) return;
    if (videoEl.paused) {
      const attempt = videoEl.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(() => setIsPlaying(false));
      }
    } else {
      videoEl.pause();
    }
  };

  const handleToggleCurtains = () => {
    if (curtainsOpen) {
      videoRef.current?.pause();
      setIsPlaying(false);
      setCurtainsOpen(false);
      return;
    }
    setCurtainsOpen(true);
  };

  useEffect(() => {
    if (!hasStarted) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const attempt = videoEl.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => setIsPlaying(false));
    }
  }, [hasStarted]);

  const handleOpenSceneInLightbox = (sceneIndex = 0) => {
    if (azaadComicProject) {
      setLightboxProject(azaadComicProject);
      return;
    }
    const orderedImages = featuredShortFilm.scenes.map((s) => s.src);
    setLightboxProject({
      id: `${featuredShortFilm.id}-scenes-${sceneIndex}`,
      title: `${featuredShortFilm.title} — Storyboard Scenes`,
      description: featuredShortFilm.synopsis,
      images: orderedImages,
    });
  };

  const handleFullscreen = () => {
    const videoEl = videoRef.current;
    if (!curtainsOpen) setCurtainsOpen(true);
    if (!hasStarted) {
      setHasStarted(true);
      setIsPlaying(true);
    }
    if (videoEl && typeof videoEl.requestFullscreen === "function") {
      videoEl.requestFullscreen().catch(() => {});
    }
  };

  return (
    <>
      {lightsDimmed && (
        <button
          type="button"
          className={styles.houseLightsBackdrop}
          onClick={() => setLightsDimmed(false)}
          aria-label="Turn theater house lights back on"
        />
      )}

      <section
        className={`${styles.section} ${lightsDimmed ? styles.sectionLit : ""}`}
        id="ai-short-films"
      >
        <div className={styles.container}>
          {/* ── Section Header ── */}
          <div className={styles.header}>
            <div className={styles.headerTop}>
              <div className={styles.headerTitleGroup}>
                {sectionNumber && (
                  <span className={styles.sectionNumber}>{sectionNumber}</span>
                )}
                <h2 className={styles.title}>AI SHORT FILMS</h2>
              </div>

              <div className={styles.headerControls}>
                <button
                  type="button"
                  className={`${styles.lightsBtn} ${
                    lightsDimmed ? styles.lightsBtnActive : ""
                  }`}
                  onClick={() => setLightsDimmed((prev) => !prev)}
                  aria-pressed={lightsDimmed}
                >
                  <Lightbulb size={16} />
                  <span>{lightsDimmed ? "LIGHTS ON" : "DIM HOUSE LIGHTS"}</span>
                </button>

                <button
                  type="button"
                  className={styles.lightsBtn}
                  onClick={handleToggleCurtains}
                  aria-pressed={curtainsOpen}
                >
                  <ChevronsLeftRight size={16} />
                  <span>{curtainsOpen ? "CLOSE CURTAINS" : "OPEN CURTAINS"}</span>
                </button>

                <button
                  type="button"
                  className={styles.ticketBtn}
                  onClick={() => startOrToggleScreening({ scrollIntoView: true })}
                >
                  {isPlaying ? (
                    <>
                      <Pause size={16} />
                      <span>PAUSE FILM</span>
                    </>
                  ) : (
                    <>
                      <Ticket size={16} />
                      <span>WATCH AZAAD ({featuredShortFilm.runtime})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className={styles.subtitle}>
              NOW SCREENING AT CHITRANGA CINEMA — WRITTEN, DIRECTED &amp; PRODUCED WITH AI FILM TOOLS.
            </p>
          </div>

          {/* ── Movie Theater Proscenium & Screen ── */}
          <div
            ref={theaterScreenRef}
            className={`${styles.auditoriumFrame} ${
              isPlaying ? styles.auditoriumPlaying : ""
            }`}
          >
            {/* Glowing Cinema Marquee */}
            <div className={styles.marqueeBar}>
              <div className={styles.marqueeBulbsTop} aria-hidden="true" />
              <div className={styles.marqueeContent}>
                <div className={styles.marqueeLeft}>
                  <span className={styles.nowShowingBadge}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    {curtainsOpen ? "NOW SCREENING" : "FEATURE PREMIERE"}
                  </span>
                  <span className={styles.marqueeStudio}>
                    {featuredShortFilm.auditorium}
                  </span>
                </div>

                <div className={styles.marqueeTitleGroup}>
                  <span className={styles.marqueeFilmTitle}>
                    {featuredShortFilm.title}: {featuredShortFilm.subtitle}
                  </span>
                </div>

                <div className={styles.marqueeRight}>
                  <span className={styles.marqueeSpecPill}>
                    <Clock size={12} />
                    <span>{featuredShortFilm.runtime}</span>
                  </span>
                  <span className={styles.marqueeSpecPill}>
                    {featuredShortFilm.resolution}
                  </span>
                </div>
              </div>
              <div className={styles.marqueeBulbsBottom} aria-hidden="true" />
            </div>

            {/* Curtained Screen Chamber */}
            <div className={styles.proscenium}>
              <div className={styles.projectorGlow} aria-hidden="true" />
              <div className={styles.curtainValance} aria-hidden="true" />

              {/* Full-Stage Left & Right Plush Velvet Curtains */}
              <div
                className={`${styles.curtainPanel} ${styles.curtainLeft} ${
                  curtainsOpen ? styles.curtainLeftOpen : ""
                }`}
                aria-hidden="true"
              >
                <div className={styles.curtainFolds} />
                <div className={styles.curtainLightWash} />
                <div className={styles.curtainGoldTrim} />
              </div>

              <div
                className={`${styles.curtainPanel} ${styles.curtainRight} ${
                  curtainsOpen ? styles.curtainRightOpen : ""
                }`}
                aria-hidden="true"
              >
                <div className={styles.curtainFolds} />
                <div className={styles.curtainLightWash} />
                <div className={styles.curtainGoldTrim} />
              </div>

              {/* Center Overlay Over Closed Curtains */}
              <div
                className={`${styles.curtainPlaque} ${
                  curtainsOpen ? styles.curtainPlaqueHidden : ""
                }`}
                aria-hidden={curtainsOpen}
              >
                <div className={styles.plaqueInner}>
                  <span className={styles.slateKicker}>
                    <Sparkles size={13} />
                    <span>{featuredShortFilm.studio} · {featuredShortFilm.issueBadge}</span>
                  </span>

                  <h3 className={styles.slateMovieTitle}>
                    {featuredShortFilm.title}
                    <span className={styles.slateMovieSubtitle}>
                      — {featuredShortFilm.subtitle} —
                    </span>
                  </h3>

                  <p className={styles.slateQuote}>
                    &ldquo;{featuredShortFilm.quote}&rdquo;
                  </p>

                  <div className={styles.plaqueActions}>
                    <button
                      type="button"
                      className={styles.premierePlayBtn}
                      onClick={() => startOrToggleScreening()}
                      tabIndex={curtainsOpen ? -1 : 0}
                    >
                      <Play size={22} fill="currentColor" style={{ marginLeft: "2px" }} />
                      <span>OPEN CURTAINS &amp; PLAY ({featuredShortFilm.runtime})</span>
                    </button>

                    <button
                      type="button"
                      className={styles.partCurtainsBtn}
                      onClick={handleToggleCurtains}
                      tabIndex={curtainsOpen ? -1 : 0}
                    >
                      <ChevronsLeftRight size={16} />
                      <span>PART CURTAINS</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Widescreen 16:9 Projection Screen */}
              <div className={styles.cinemaScreen}>
                {hasStarted ? (
                  <video
                    ref={videoRef}
                    src={getAssetUrl(featuredShortFilm.videoSrc)}
                    poster={getOptimizedUrl(featuredShortFilm.stageBackdropSrc)}
                    controls
                    playsInline
                    onPlay={() => {
                      setCurtainsOpen(true);
                      setIsPlaying(true);
                    }}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setCurtainsOpen(false);
                    }}
                    aria-label={`${featuredShortFilm.title} — ${featuredShortFilm.subtitle}`}
                    className={styles.cinemaVideo}
                  />
                ) : (
                  <div className={styles.premiereSlate}>
                    <img
                      src={getOptimizedUrl(featuredShortFilm.stageBackdropSrc)}
                      alt={`${featuredShortFilm.title} atmosphere backdrop`}
                      className={styles.slateBackdropImg}
                      decoding="async"
                    />
                    <div className={styles.slateOverlay} />

                    <div className={styles.slateForeground}>
                      <span className={styles.slateKicker}>
                        <Sparkles size={13} />
                        <span>{featuredShortFilm.studio} · {featuredShortFilm.issueBadge}</span>
                      </span>

                      <h3 className={styles.slateMovieTitle}>
                        {featuredShortFilm.title}
                        <span className={styles.slateMovieSubtitle}>
                          — {featuredShortFilm.subtitle} —
                        </span>
                      </h3>

                      <p className={styles.slateQuote}>
                        &ldquo;{featuredShortFilm.quote}&rdquo;
                      </p>

                      <div className={styles.slateActionRow}>
                        <button
                          type="button"
                          className={styles.premierePlayBtn}
                          onClick={() => startOrToggleScreening()}
                        >
                          <Play size={26} fill="currentColor" style={{ marginLeft: "3px" }} />
                          <span>PLAY SHORT FILM ({featuredShortFilm.runtime})</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Subtle Theater Seating Silhouette Horizon + Status Rail */}
            <div className={styles.auditoriumFoot}>
              <div className={styles.audienceSeats} aria-hidden="true" />
              <div className={styles.controlStrip}>
                <div className={styles.controlMeta}>
                  <Film size={15} />
                  <span>
                    A CHITRANGA SHORT FILM WRITTEN &amp; CREATED BY{" "}
                    <strong>{featuredShortFilm.creator.toUpperCase()}</strong>
                  </span>
                </div>

                <div className={styles.controlButtons}>
                  <button
                    type="button"
                    className={styles.stripActionBtn}
                    onClick={handleToggleCurtains}
                  >
                    <ChevronsLeftRight size={14} />
                    <span>{curtainsOpen ? "CLOSE CURTAINS" : "OPEN CURTAINS"}</span>
                  </button>

                  <button
                    type="button"
                    className={styles.stripActionBtn}
                    onClick={() => startOrToggleScreening()}
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                    <span>{isPlaying ? "PAUSE" : hasStarted ? "RESUME" : "PLAY FILM"}</span>
                  </button>

                  {hasStarted && (
                    <button
                      type="button"
                      className={styles.stripActionBtn}
                      onClick={handleFullscreen}
                    >
                      <Maximize size={14} />
                      <span>FULLSCREEN</span>
                    </button>
                  )}

                  <a
                    href={featuredShortFilm.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.stripLinkBtn}
                  >
                    <Instagram size={14} />
                    <span>REEL</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Lobby Playbill & Storyboard Stills ── */}
          <div className={styles.playbillGrid}>
            <div className={styles.posterCard}>
              <button
                type="button"
                className={styles.posterImageBtn}
                onClick={() => handleOpenSceneInLightbox(0)}
                aria-label="Open Azaad poster and comic panels"
              >
                <img
                  src={getOptimizedUrl(featuredShortFilm.posterSrc, {
                    thumbnail: true,
                  })}
                  alt={`${featuredShortFilm.title} official poster`}
                  className={styles.posterImg}
                  decoding="async"
                />
                <span className={styles.posterTag}>OFFICIAL KEY ART</span>
              </button>

              <div className={styles.posterActions}>
                <button
                  type="button"
                  className={styles.posterComicBtn}
                  onClick={() => handleOpenSceneInLightbox(0)}
                >
                  <BookOpen size={16} />
                  <span>
                    READ COMIC ISSUE ({azaadComicProject?.images?.length || 17}P)
                  </span>
                </button>
              </div>
            </div>

            <div className={styles.playbillDetails}>
              <div className={styles.playbillTop}>
                <div>
                  <span className={styles.playbillGenre}>
                    {featuredShortFilm.genre}
                  </span>
                  <h3 className={styles.playbillHeading}>
                    {featuredShortFilm.title} — {featuredShortFilm.subtitle}
                  </h3>
                </div>
                <div className={styles.themesRow}>
                  {featuredShortFilm.themes.map((theme) => (
                    <span key={theme} className={styles.themePill}>
                      {theme}
                    </span>
                  ))}
                </div>
              </div>

              <p className={styles.playbillSynopsis}>
                {featuredShortFilm.synopsis}
              </p>

              <div className={styles.creditsGrid}>
                {featuredShortFilm.credits.map((item) => (
                  <div key={item.label} className={styles.creditBox}>
                    <span className={styles.creditLabel}>{item.label}</span>
                    <span className={styles.creditValue}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div className={styles.scenesHeader}>
                <span className={styles.scenesHeading}>
                  KEY STORYBOARD ACTS (CLICK TO INSPECT FULL COMIC)
                </span>
              </div>

              <div className={styles.scenesGrid}>
                {featuredShortFilm.scenes.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    className={styles.sceneCard}
                    onClick={() => handleOpenSceneInLightbox(idx)}
                  >
                    <div className={styles.sceneThumbWrap}>
                      <img
                        src={getOptimizedUrl(scene.src, { thumbnail: true })}
                        alt={scene.label}
                        className={styles.sceneThumb}
                        decoding="async"
                      />
                    </div>
                    <div className={styles.sceneMeta}>
                      <span className={styles.sceneLabel}>{scene.label}</span>
                      <span className={styles.sceneCaption}>{scene.caption}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <GraphicsLightbox
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
      />
    </>
  );
}
