"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { getOptimizedUrl } from "@/lib/assetUrl";
import { trackEvent } from "@/lib/analytics";
import {
  HERO_FRAMES,
  HERO_PROJECTS,
  HERO_RIBBON_SEGMENTS,
  HERO_RIBBON_TEXT,
  HERO_ROLES,
  projectScreen,
} from "@/data/heroProjects";
import "./yashHero.css";

const LAPTOP_TRANSFORM = projectScreen(HERO_FRAMES.laptop);
const MOBILE_TRANSFORM = projectScreen(HERO_FRAMES.mobile);
const RIBBON_PHRASES = HERO_RIBBON_TEXT.split("\u00a0 •\u00a0 ").filter(Boolean);

const subscribeReducedMotion = (callback) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  }
  mq.addListener(callback);
  return () => mq.removeListener(callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServerSnapshot = () => false;

function phraseAt(shift) {
  return (
    RIBBON_PHRASES.slice(shift).concat(RIBBON_PHRASES.slice(0, shift)).join("\u00a0 •\u00a0 ") +
    "\u00a0 •\u00a0 "
  );
}

/**
 * Homepage hero with projected live project slider and curved SVG ribbon ticker.
 */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [userPaused, setUserPaused] = useState(null);
  const paused = userPaused !== null ? userPaused : prefersReduced;

  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const artRef = useRef(null);
  const rigRef = useRef(null);
  const textPathRefs = useRef([]);
  const dragStartRef = useRef(null);
  const lastDragRef = useRef(-1e6);
  const playStateRef = useRef(null);

  const showProject = useCallback((next) => {
    const resolved = ((next % HERO_PROJECTS.length) + HERO_PROJECTS.length) % HERO_PROJECTS.length;
    indexRef.current = resolved;
    setIndex(resolved);
  }, []);

  useEffect(() => {
    let aborted = false;
    const art = artRef.current;
    const rig = rigRef.current;
    if (!art || !rig) return undefined;

    const fit = () => {
      if (aborted) return;
      rig.style.setProperty("--ys-scale", String(art.getBoundingClientRect().width / 1515));
    };

    let sizing = null;
    if (typeof ResizeObserver !== "undefined") {
      sizing = new ResizeObserver(fit);
      sizing.observe(art);
    } else {
      window.addEventListener("resize", fit);
    }
    fit();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    pausedRef.current = reduce.matches;

    let steps = [];
    let elapsed = 0;
    let prev = 0;
    let frame = 0;
    let visible = true;

    const draw = () => {
      textPathRefs.current.forEach((p, i) => {
        if (!p || !steps[i]) return;
        const { size, phase, speed } = steps[i];
        const offset = ((phase + elapsed * speed) % size) - size;
        p.setAttribute("startOffset", offset.toFixed(2));
      });
    };

    const measure = () => {
      if (aborted) return;
      steps = HERO_RIBBON_SEGMENTS.map((seg, i) => {
        const path = textPathRefs.current[i];
        if (!path || !path.parentNode?.parentNode) {
          return { size: 1360, phase: seg.phase, speed: seg.speed };
        }
        const sample = document.createElementNS("http://www.w3.org/2000/svg", "text");
        const phrase = phraseAt(seg.shift);
        sample.setAttribute("visibility", "hidden");
        sample.textContent = phrase;
        path.parentNode.parentNode.appendChild(sample);
        const size = sample.getComputedTextLength() || 1360;
        sample.remove();
        path.textContent = phrase.repeat(4);
        return { size, phase: seg.phase, speed: seg.speed };
      });
      draw();
    };

    const tick = (time) => {
      if (prev) elapsed += Math.min(80, time - prev) / 1000;
      prev = time;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const playState = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      prev = 0;
      if (!pausedRef.current && visible && !document.hidden && !aborted) {
        frame = requestAnimationFrame(tick);
      }
    };
    playStateRef.current = playState;

    const handleReduceChange = (e) => {
      pausedRef.current = e.matches;
      setUserPaused(null);
      playState();
    };

    if (typeof reduce.addEventListener === "function") {
      reduce.addEventListener("change", handleReduceChange);
    } else if (typeof reduce.addListener === "function") {
      reduce.addListener(handleReduceChange);
    }
    document.addEventListener("visibilitychange", playState);

    let observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        playState();
      });
      observer.observe(art);
    }

    measure();
    playState();
    document.fonts?.ready?.then(() => {
      if (!aborted) measure();
    });

    return () => {
      aborted = true;
      playStateRef.current = null;
      if (sizing) {
        sizing.disconnect();
      } else {
        window.removeEventListener("resize", fit);
      }
      if (observer) observer.disconnect();
      if (typeof reduce.removeEventListener === "function") {
        reduce.removeEventListener("change", handleReduceChange);
      } else if (typeof reduce.removeListener === "function") {
        reduce.removeListener(handleReduceChange);
      }
      document.removeEventListener("visibilitychange", playState);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    playStateRef.current?.();
  }, [paused]);

  const handleMotionToggle = () => {
    const nextPaused = !paused;
    pausedRef.current = nextPaused;
    setUserPaused(nextPaused);
    playStateRef.current?.();
  };

  const handleGalleryKeyDown = (e) => {
    if (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey) return;
    const actions = {
      ArrowLeft: indexRef.current - 1,
      ArrowRight: indexRef.current + 1,
      Home: 0,
      End: HERO_PROJECTS.length - 1,
    };
    if (Object.prototype.hasOwnProperty.call(actions, e.key)) {
      e.preventDefault();
      showProject(actions[e.key]);
    }
  };

  const handleVisitPointerDown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    dragStartRef.current = [e.clientX, e.clientY, e.pointerId];
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
  };

  const handleVisitPointerCancel = () => {
    dragStartRef.current = null;
  };

  const handleVisitPointerUp = (e) => {
    const start = dragStartRef.current;
    if (!start || start[2] !== e.pointerId) return;
    const dx = e.clientX - start[0];
    const dy = e.clientY - start[1];
    dragStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      lastDragRef.current = performance.now();
      showProject(indexRef.current + (dx < 0 ? 1 : -1));
    }
  };

  const handleVisitClick = (e) => {
    if (e.detail !== 0 && performance.now() - lastDragRef.current < 370) {
      e.preventDefault();
      return;
    }
    const current = HERO_PROJECTS[indexRef.current];
    trackEvent("hero_case_study_click", {
      project: current.title,
      path: current.path,
      trigger: "device_stage",
    });
  };

  const activeProject = HERO_PROJECTS[index];
  const motionLabel = paused ? "Play ribbon text" : "Pause ribbon text";

  return (
    <div className="yh-band">
      <div className="yh-shell">
        <div className="yh-layout">
          <section className="yh-copy" aria-labelledby="yh-title">
            <div className="yh-titlebox">
              <h1 id="yh-title">
                <span className="yh-sr">Yash Srivastava — </span>
                <span className="yh-product">Product</span>{" "}
                <span className="yh-designer">Designer</span>{" "}
                <span className="yh-focus">for B2B SaaS &amp; eCommerce</span>
              </h1>
              <button
                type="button"
                className="yh-motion"
                aria-label={motionLabel}
                title={motionLabel}
                data-paused={paused ? "true" : "false"}
                onClick={handleMotionToggle}
              >
                <svg aria-hidden="true" viewBox="0 0 48 48">
                  <path
                    d="M24 1v46M4 12.5l40 23m0-23-40 23"
                    strokeWidth="9"
                    stroke="currentColor"
                  />
                </svg>
              </button>
            </div>

            <p className="yh-intro">
              I design dashboards and build Shopify stores. For{" "}
              <strong>GM Imports Australia</strong>, I designed, built and tested a wholesale
              storefront with online trade and credit applications.
            </p>

            <h2 className="yh-eyebrow">Also currently working as</h2>
            <ul className="yh-skills" aria-label="Additional roles">
              {HERO_ROLES.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>

            <p className="yh-status">
              <span aria-hidden="true" />
              <span>
                Bengaluru, India <b>·</b> Open to remote roles and selected freelance projects
              </span>
            </p>

            <div className="yh-buttons">
              <Link
                prefetch={false}
                className="yh-button yh-primary"
                href="/creative-studio/"
                onClick={() => trackEvent("hero_creative_studio_click", { source_page: "/" })}
              >
                Creative Studio{" "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </Link>
              <Link
                prefetch={false}
                className="yh-button yh-resume"
                href="/resume/"
                onClick={() => trackEvent("resume_view", { source_page: "/_hero" })}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 2h9l5 5v15H5Z M14 2v6h5 M8.5 12h7m-7 4h7" />
                </svg>
                View résumé
              </Link>
            </div>
          </section>

          <section
            className="yh-gallery"
            aria-roledescription="carousel"
            aria-label="Featured projects"
            role="region"
            onKeyDown={handleGalleryKeyDown}
          >
            <div className="yh-art" ref={artRef}>
              <img
                className="yh-stage"
                src={getOptimizedUrl("/yash-hero/stage.png")}
                width={1515}
                height={1038}
                alt=""
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />

              <svg
                className="yh-ribbons"
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 1515 1038"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {HERO_RIBBON_SEGMENTS.map((seg) => (
                    <path key={seg.id} id={seg.id} d={seg.pathD} />
                  ))}
                  {HERO_RIBBON_SEGMENTS.map((seg) => (
                    <clipPath key={seg.clipId} id={seg.clipId}>
                      <path d={seg.clipD} />
                    </clipPath>
                  ))}
                </defs>
                {HERO_RIBBON_SEGMENTS.map((seg, i) => (
                  <g
                    key={seg.id}
                    className={seg.isSide ? "yh-ink yh-side" : "yh-ink"}
                    clipPath={`url(#${seg.clipId})`}
                  >
                    <text>
                      <textPath
                        ref={(el) => {
                          textPathRefs.current[i] = el;
                        }}
                        href={`#${seg.id}`}
                        startOffset="0"
                        data-shift={seg.shift}
                      />
                    </text>
                  </g>
                ))}
              </svg>

              <div className="yh-rig" ref={rigRef} aria-hidden="true">
                <div className="yh-cutout">
                  <div
                    className="yh-display yh-laptop"
                    style={{ transform: LAPTOP_TRANSFORM }}
                  >
                    {HERO_PROJECTS.map((project, i) => {
                      const active = i === index;
                      return (
                        <div
                          key={project.id}
                          className={`yh-slide ${project.variant}${active ? " is-active" : ""}`}
                          aria-hidden={!active}
                        >
                          {project.laptopGroup ? (
                            <>
                              <div className="yh-myrik-work">
                                <span>Myrik</span>
                                <span>Ride booking</span>
                              </div>
                              <div className="yh-apps">
                                {project.laptopGroup.map((src) => (
                                  <img
                                    key={src}
                                    src={getOptimizedUrl(src)}
                                    alt=""
                                    draggable={false}
                                    loading="lazy"
                                    decoding="async"
                                    fetchPriority="low"
                                  />
                                ))}
                              </div>
                            </>
                          ) : (
                            <img
                              src={getOptimizedUrl(project.laptop.src)}
                              width={project.laptop.width}
                              height={project.laptop.height}
                              alt=""
                              draggable={false}
                              loading={i === 0 ? "eager" : "lazy"}
                              decoding="async"
                              fetchPriority={project.laptop.priority}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="yh-display yh-mobile"
                  style={{ transform: MOBILE_TRANSFORM }}
                >
                  {HERO_PROJECTS.map((project, i) => {
                    const active = i === index;
                    return (
                      <div
                        key={project.id}
                        className={`yh-slide ${project.variant}${active ? " is-active" : ""}`}
                        aria-hidden={!active}
                      >
                        <img
                          src={getOptimizedUrl(project.mobile.src)}
                          width={project.mobile.width}
                          height={project.mobile.height}
                          alt=""
                          draggable={false}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          fetchPriority={project.mobile.priority}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <svg className="yh-pointer" aria-hidden="true" viewBox="0 0 1515 1038">
                <g transform="translate(1138 208)">
                  <path
                    d="M1 0 53 45 25 49 6 71Z"
                    fill="#080808"
                    stroke="#ffd411"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <rect x="37" y="-24" width="78" height="39" rx="16" fill="#ffd411" />
                  <text
                    x="76"
                    y="2"
                    fill="#090909"
                    fontFamily="YHDM, sans-serif"
                    fontSize="21"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    Yash
                  </text>
                </g>
              </svg>

              <Link
                prefetch={false}
                className="yh-visit"
                draggable={false}
                href={activeProject.path}
                aria-label={`Open ${activeProject.title} case study`}
                onPointerDown={handleVisitPointerDown}
                onPointerCancel={handleVisitPointerCancel}
                onPointerUp={handleVisitPointerUp}
                onClick={handleVisitClick}
              />
            </div>

            <div className="yh-controls">
              <span className="yh-count" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className="yh-track"
                aria-hidden="true"
                style={{ "--fill": String((index + 1) / HERO_PROJECTS.length) }}
              >
                <span />
              </span>
              <Link
                prefetch={false}
                className="yh-view"
                href={activeProject.path}
                onClick={() =>
                  trackEvent("hero_case_study_click", {
                    project: activeProject.title,
                    path: activeProject.path,
                    trigger: "caption",
                  })
                }
              >
                <strong>{activeProject.title}</strong>
                <span className="yh-slash">/</span>
                <span className="yh-description">{activeProject.detail}</span>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </Link>
              <div className="yh-arrows">
                <button
                  aria-label="Previous project"
                  type="button"
                  className="yh-prev"
                  onClick={() => showProject(indexRef.current - 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 12H3m7-7-7 7 7 7" />
                  </svg>
                </button>
                <button
                  aria-label="Next project"
                  type="button"
                  className="yh-next"
                  onClick={() => showProject(indexRef.current + 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h18m-7-7 7 7-7 7" />
                  </svg>
                </button>
              </div>
              <span className="yh-reader" role="status" aria-live="polite" aria-atomic="true">
                {`Project ${index + 1} of ${HERO_PROJECTS.length}. ${activeProject.title}, ${activeProject.detail}.`}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
