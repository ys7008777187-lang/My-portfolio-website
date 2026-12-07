"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
  ZoomIn,
} from "lucide-react";
import ContactCTA from "../../../components/home/ContactCTA/ContactCTA";
import projectsData from "../../../data/projects.json";
import {
  MANGA_CHAPTER_ORDER,
  getMangaChapter,
  getNeighborChapters,
} from "../../../data/mangaChapters";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./page.module.css";

/**
 * Rich multi-act comic book chapter viewer (/manga/[id]) telling the full
 * design story, user personas & use cases, workflows, screens, and outcome
 * through to a proper finale for all 9 portfolio projects.
 */
export default function ClientPage({ project }) {
  const [zoomScreen, setZoomScreen] = useState(null);

  const chapter = getMangaChapter(project);
  const { prevId, nextId } = getNeighborChapters(project?.id);
  const prevProject = projectsData.find((p) => Number(p.id) === prevId);
  const nextProject = projectsData.find((p) => Number(p.id) === nextId);

  useEffect(() => {
    if (!zoomScreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setZoomScreen(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomScreen]);

  const panels = chapter?.panels || [];
  const meta = chapter?.meta || {};

  return (
    <main className={styles.main}>
      {/* ── Top Bar & Chapter Switcher ── */}
      <div className={styles.navContainer}>
        <div className={styles.topActionRow}>
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={18} />
            <span>BACK TO HOME</span>
          </Link>

          <div className={styles.topRightActions}>
            {meta.caseStudyHref && (
              <Link href={meta.caseStudyHref} className={styles.caseStudySwitchBtn}>
                <Layers size={16} />
                <span>INTERACTIVE CASE STUDY</span>
                <ArrowRight size={15} />
              </Link>
            )}
            {meta.externalUrl && (
              <a
                href={meta.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLinkBtn}
              >
                <span>LIVE / BEHANCE</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Quick Issue Bar (01..09) */}
        <nav className={styles.issueStrip} aria-label="Comic Chapters">
          {MANGA_CHAPTER_ORDER.map((id, idx) => {
            const p = projectsData.find((item) => Number(item.id) === id);
            if (!p) return null;
            const isActive = Number(project.id) === id;
            return (
              <Link
                key={id}
                href={`/manga/${id}`}
                className={`${styles.issueTab} ${
                  isActive ? styles.issueTabActive : ""
                }`}
              >
                <span>{`#${String(idx + 1).padStart(2, "0")}`}</span>
                <span>{p.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className={styles.container}>
        {/* ── Comic Issue Cover Masthead ── */}
        <header className={styles.comicHeader}>
          <div className={styles.mastheadTop}>
            <div className={styles.issueBanner}>
              <span className={styles.issueLabel}>ISSUE</span>
              <span className={styles.issueNum}>
                #{String(project.id).padStart(2, "0")}
              </span>
              <span className={styles.issueSep}>—</span>
              <span className={styles.issueTitle}>
                {project.category.toUpperCase()}
              </span>
            </div>

            {chapter?.speechBubble && (
              <div className={styles.speechBubble}>
                <span>{chapter.speechBubble}</span>
              </div>
            )}
          </div>

          <h1 className={styles.title}>{project.title}</h1>
          {chapter?.tagline && (
            <p className={styles.chapterTagline}>{chapter.tagline}</p>
          )}

          <div className={styles.metaStrip}>
            <div className={styles.metaPill}>
              <span className={styles.metaKey}>ROLE</span>
              <span className={styles.metaVal}>
                {meta.role || project.category}
              </span>
            </div>
            <div className={styles.metaPill}>
              <span className={styles.metaKey}>PLATFORM</span>
              <span className={styles.metaVal}>
                {meta.platform || "Digital Product"}
              </span>
            </div>
            <div className={styles.metaPill}>
              <span className={styles.metaKey}>SCOPE</span>
              <span className={styles.metaVal}>
                {meta.scope || "UX Research & UI"}
              </span>
            </div>
          </div>
        </header>

        {/* ── Multi-Act Comic Panels Grid ── */}
        <div className={styles.mangaGrid}>
          {panels.map((panel, index) => {
            const colSpan = panel.colSpan || 12;

            return (
              <motion.section
                key={`${project.id}-panel-${index}`}
                className={`${styles.comicPanel} ${styles[`panel_${panel.type}`]} ${
                  panel.tone ? styles[`tone_${panel.tone}`] : ""
                }`}
                style={{ gridColumn: `span ${colSpan}` }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.42, ease: "easeOut" }}
              >
                {panel.type === "story" && (
                  <div className={styles.storyBody}>
                    <div className={styles.storyHeaderRow}>
                      {panel.act && (
                        <span className={styles.actBadge}>{panel.act}</span>
                      )}
                      {panel.sfx && (
                        <span className={styles.sfxBadge}>{panel.sfx}</span>
                      )}
                    </div>
                    <h2 className={styles.storyTitle}>{panel.title}</h2>
                    <div className={styles.storyCopy}>
                      {panel.body.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                )}

                {panel.type === "quote" && (
                  <div className={styles.quoteBubbleBox}>
                    {panel.speaker && (
                      <span className={styles.quoteSpeaker}>{panel.speaker}</span>
                    )}
                    <p className={styles.quoteText}>
                      &ldquo;{panel.content}&rdquo;
                    </p>
                  </div>
                )}

                {panel.type === "usecases" && (
                  <div className={styles.useCasesSection}>
                    <div className={styles.stripHeader}>
                      {panel.act && (
                        <span className={styles.actBadgeDark}>{panel.act}</span>
                      )}
                      <h2 className={styles.stripTitle}>{panel.title}</h2>
                    </div>

                    <div className={styles.useCasesGrid}>
                      {panel.cases.map((uc, uIdx) => (
                        <div key={uIdx} className={styles.useCaseCard}>
                          <span className={styles.useCaseRole}>{uc.role}</span>
                          <h3 className={styles.useCaseActor}>{uc.actor}</h3>
                          <p className={styles.useCaseScenario}>{uc.scenario}</p>
                          <div className={styles.useCaseOutcome}>
                            <CheckCircle2 size={15} />
                            <span>{uc.outcome}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {panel.type === "workflow" && (
                  <div className={styles.workflowSection}>
                    <div className={styles.stripHeader}>
                      {panel.act && (
                        <span className={styles.actBadgeDark}>{panel.act}</span>
                      )}
                      <h2 className={styles.stripTitle}>{panel.title}</h2>
                    </div>

                    <div className={styles.workflowTrack}>
                      {panel.steps.map((st, sIdx) => (
                        <div key={sIdx} className={styles.workflowNode}>
                          <span className={styles.workflowNum}>{st.step}</span>
                          <span className={styles.workflowLabel}>
                            {st.label}
                          </span>
                          <span className={styles.workflowDetail}>
                            {st.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {panel.type === "comparison" && (
                  <div className={styles.comparisonSection}>
                    <div className={styles.stripHeader}>
                      {panel.act && (
                        <span className={styles.actBadgeDark}>{panel.act}</span>
                      )}
                      <h2 className={styles.stripTitle}>{panel.title}</h2>
                    </div>

                    <div className={styles.comparisonPairs}>
                      {panel.pairs.map((pair, pIdx) => (
                        <div key={pIdx} className={styles.comparisonRow}>
                          <div className={styles.beforeBox}>
                            <span className={styles.beforeTag}>BEFORE</span>
                            <h3>{pair.beforeTitle}</h3>
                            <p>{pair.beforeDesc}</p>
                          </div>
                          <div className={styles.afterBox}>
                            <span className={styles.afterTag}>AFTER FIX</span>
                            <h3>{pair.afterTitle}</h3>
                            <p>{pair.afterDesc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {panel.type === "screen" && (
                  <div className={styles.screenPanelCard}>
                    <div className={styles.screenTopBar}>
                      <span className={styles.screenBadge}>
                        {panel.badge || "SCREEN PANEL"}
                      </span>
                      <button
                        type="button"
                        className={styles.zoomBtn}
                        onClick={() => setZoomScreen(panel)}
                        aria-label={`Enlarge ${panel.badge || project.title}`}
                      >
                        <ZoomIn size={14} />
                        <span>ENLARGE</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      className={`${styles.screenImageWrap} ${
                        styles[`aspect_${panel.aspect || "wide"}`]
                      }`}
                      onClick={() => setZoomScreen(panel)}
                      aria-label={`Zoom ${panel.caption || project.title}`}
                    >
                      <img
                        src={getOptimizedUrl(panel.src)}
                        alt={panel.caption || `${project.title} panel`}
                        className={styles.screenImage}
                        decoding="async"
                      />
                    </button>

                    {panel.caption && (
                      <div className={styles.panelCaptionBar}>
                        <p className={styles.panelCaptionText}>
                          {panel.caption}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {panel.type === "impact" && (
                  <div className={styles.impactSection}>
                    <div className={styles.stripHeader}>
                      {panel.act && (
                        <span className={styles.actBadgeDark}>{panel.act}</span>
                      )}
                      <h2 className={styles.stripTitle}>{panel.title}</h2>
                    </div>

                    <div className={styles.statsGrid}>
                      {panel.stats.map((st, sIdx) => (
                        <div key={sIdx} className={styles.statCard}>
                          <span className={styles.statVal}>{st.value}</span>
                          <span className={styles.statLbl}>{st.label}</span>
                        </div>
                      ))}
                    </div>

                    {panel.note && (
                      <p className={styles.impactNote}>{panel.note}</p>
                    )}
                  </div>
                )}
              </motion.section>
            );
          })}
        </div>

        {/* ── Proper Chapter Ending & Neighbor Navigation ── */}
        {chapter?.ending && (
          <section className={styles.finaleCard}>
            <span className={styles.finaleBadge}>{chapter.ending.badge}</span>
            <h2 className={styles.finaleTitle}>{chapter.ending.title}</h2>
            <p className={styles.finaleSummary}>{chapter.ending.summary}</p>

            <div className={styles.finaleActions}>
              {meta.caseStudyHref && (
                <Link href={meta.caseStudyHref} className={styles.finalePrimaryBtn}>
                  <span>OPEN FULL CASE STUDY</span>
                  <ArrowRight size={17} />
                </Link>
              )}
              {meta.externalUrl && (
                <a
                  href={meta.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.finaleSecondaryBtn}
                >
                  <span>OPEN EXTERNAL PROJECT</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </section>
        )}

        <nav className={styles.chapterFooterNav} aria-label="Chapter Navigation">
          {prevProject && (
            <Link href={`/manga/${prevProject.id}`} className={styles.chapterNavBtn}>
              <ArrowLeft size={16} />
              <span>PREV: {prevProject.title}</span>
            </Link>
          )}
          <Link href="/work/uiux" className={styles.chapterAllBtn}>
            ALL UI/UX CHAPTERS
          </Link>
          {nextProject && (
            <Link href={`/manga/${nextProject.id}`} className={styles.chapterNavBtn}>
              <span>NEXT: {nextProject.title}</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </nav>
      </div>

      {/* Click-to-Enlarge Comic Screen Zoom */}
      {zoomScreen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.zoomOverlay}
            onClick={() => setZoomScreen(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className={styles.zoomDialog}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.zoomBar}>
                <span className={styles.zoomTitle}>
                  {zoomScreen.badge || project.title}
                </span>
                <button
                  type="button"
                  className={styles.zoomCloseBtn}
                  onClick={() => setZoomScreen(null)}
                  aria-label="Close enlarged panel"
                >
                  <X size={20} />
                </button>
              </div>
              <div className={styles.zoomBody}>
                <img
                  src={getOptimizedUrl(zoomScreen.src)}
                  alt={zoomScreen.caption || project.title}
                  className={styles.zoomImg}
                />
              </div>
              {zoomScreen.caption && (
                <div className={styles.zoomCaption}>{zoomScreen.caption}</div>
              )}
            </div>
          </div>,
          document.body
        )}

      <ContactCTA sectionNumber="—" />
    </main>
  );
}
