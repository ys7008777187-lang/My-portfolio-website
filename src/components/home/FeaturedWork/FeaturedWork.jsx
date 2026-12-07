"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
} from "lucide-react";
import projectsData from "../../../data/projects.json";
import {
  uiuxFilterTabs,
  buildEnrichedProjects,
} from "../../../data/featuredProjectsConfig";
import { textVariants } from "../../../lib/animationPresets";
import ProjectSlideVisual from "./ProjectSlideVisual";
import ProjectPreviewModal from "./ProjectPreviewModal";
import styles from "./FeaturedWork.module.css";

const allProjects = buildEnrichedProjects(projectsData);
const DEFAULT_VISIBLE_COUNT = 6;

const FeaturedWork = () => {
  const [activeGroup, setActiveGroup] = useState("all");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [slideIndexes, setSlideIndexes] = useState({});
  const [previewState, setPreviewState] = useState(null);

  const filterOptions = useMemo(() => {
    return uiuxFilterTabs.map((tab) => ({
      ...tab,
      count:
        tab.id === "all"
          ? allProjects.length
          : allProjects.filter((p) => p.group === tab.id).length,
    }));
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeGroup === "all") return allProjects;
    return allProjects.filter((p) => p.group === activeGroup);
  }, [activeGroup]);

  const visibleProjects =
    activeGroup === "all" && !showAllProjects
      ? filteredProjects.slice(0, DEFAULT_VISIBLE_COUNT)
      : filteredProjects;

  const stepCardSlide = (projectId, totalSlides, delta) => {
    if (totalSlides <= 1) return;
    setSlideIndexes((prev) => {
      const current = prev[projectId] || 0;
      return {
        ...prev,
        [projectId]: (current + delta + totalSlides) % totalSlides,
      };
    });
  };

  return (
    <>
      <section className={styles.section} id="work">
        <div className={styles.container}>
          <motion.div
            className={styles.header}
            variants={textVariants.headerEntrance}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            <div className={styles.headerTop}>
              <div className={styles.headerTitleGroup}>
                <span className={styles.sectionNumber}>2.</span>
                <h2 className={styles.title}>UI/UX CASE STUDIES</h2>
              </div>
              <Link href="/work/uiux" className={styles.viewAllBtn}>
                <span>{`ALL UI/UX WORK (${allProjects.length})`}</span>
                <ArrowRight size={17} />
              </Link>
            </div>
            <p className={styles.subtitle}>
              Explore product case studies with interactive screen previews — mobile apps, SaaS &amp; web UX.
            </p>
          </motion.div>

          {/* Category filter pills */}
          <div className={styles.filterBar} role="tablist" aria-label="UI/UX Project Categories">
            {filterOptions.map((tab) => {
              const isActive = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ""
                  }`}
                  onClick={() => setActiveGroup(tab.id)}
                >
                  {`${tab.label} (${tab.count})`}
                </button>
              );
            })}
          </div>

          <div className={styles.grid}>
            {visibleProjects.map((project, index) => {
              const issueNum = String(project.orderIndex + 1).padStart(2, "0");
              const slides = project.slides || [];
              const activeIdx = slideIndexes[project.id] || 0;
              const currentSlide = slides[activeIdx] || slides[0];
              const slideCount = slides.length;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.08 }}
                  className={styles.card}
                >
                  {/* Slim comic top bar */}
                  <div className={styles.cardTopBar}>
                    <span className={styles.issueLabel}>
                      {`${issueNum} · ${project.categoryLabel}`}
                    </span>
                    <span className={styles.screenCountPill}>
                      <Layers size={12} />
                      <span>
                        {slideCount > 1
                          ? `${slideCount} SCREENS`
                          : project.isExternalCaseStudy
                            ? "BEHANCE"
                            : "CONCEPT"}
                      </span>
                    </span>
                  </div>

                  {/* Interactive visual mockup stage */}
                  <div className={styles.visualContainer}>
                    <div
                      role="button"
                      tabIndex={0}
                      className={styles.stageTrigger}
                      onClick={() =>
                        setPreviewState({ project, slideIndex: activeIdx })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPreviewState({ project, slideIndex: activeIdx });
                        }
                      }}
                      aria-label={`Quick preview screens for ${project.title}`}
                    >
                      <ProjectSlideVisual
                        project={project}
                        slide={currentSlide}
                      />
                    </div>

                    {/* Screen caption & quick inline switcher bar */}
                    <div className={styles.stageControlsBar}>
                      <span className={styles.stageCaption}>
                        {currentSlide?.label || project.title}
                      </span>
                      {slideCount > 1 && (
                        <div className={styles.stagePager}>
                          <button
                            type="button"
                            className={styles.pagerBtn}
                            onClick={() =>
                              stepCardSlide(project.id, slideCount, -1)
                            }
                            aria-label={`Previous screen for ${project.title}`}
                          >
                            <ChevronLeft size={14} />
                          </button>
                          <span className={styles.pagerCount}>
                            {`${activeIdx + 1}/${slideCount}`}
                          </span>
                          <button
                            type="button"
                            className={styles.pagerBtn}
                            onClick={() =>
                              stepCardSlide(project.id, slideCount, 1)
                            }
                            aria-label={`Next screen for ${project.title}`}
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clear project info body */}
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardRole}>{project.role}</p>
                    <p className={styles.cardSummary}>{project.summary}</p>

                    <div className={styles.tagRow}>
                      {(project.highlights || []).slice(0, 3).map((tag) => (
                        <span key={tag} className={styles.tagChip}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dual clear actions + Comic Chapter shortcut */}
                  <div className={styles.cardFooter}>
                    {project.isExternalCaseStudy ? (
                      <a
                        href={project.caseStudyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryActionBtn}
                      >
                        <span>CASE STUDY</span>
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <Link
                        href={project.caseStudyHref}
                        className={styles.primaryActionBtn}
                      >
                        <span>CASE STUDY</span>
                        <ArrowRight size={16} />
                      </Link>
                    )}

                    <Link
                      href={project.mangaHref}
                      className={styles.previewActionBtn}
                      aria-label={`Read ${project.title} as Comic Chapter`}
                    >
                      <BookOpen size={15} />
                      <span>COMIC</span>
                    </Link>

                    <button
                      type="button"
                      className={styles.previewActionBtn}
                      onClick={() =>
                        setPreviewState({ project, slideIndex: activeIdx })
                      }
                      aria-label={`Preview ${project.title} screens in popup`}
                    >
                      <Eye size={15} />
                      <span>PREVIEW</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Toggle to reveal remaining concept studies cleanly */}
          {activeGroup === "all" && allProjects.length > DEFAULT_VISIBLE_COUNT && (
            <div className={styles.showMoreWrap}>
              <button
                type="button"
                className={styles.showMoreBtn}
                onClick={() => setShowAllProjects((prev) => !prev)}
              >
                {showAllProjects
                  ? `SHOW FEATURED (${DEFAULT_VISIBLE_COUNT})`
                  : `SHOW ALL ${allProjects.length} PROJECTS (+${
                      allProjects.length - DEFAULT_VISIBLE_COUNT
                    } PRODUCT CONCEPTS)`}
              </button>
            </div>
          )}
        </div>
      </section>

      {previewState?.project && (
        <ProjectPreviewModal
          key={`${previewState.project.id}-${previewState.slideIndex || 0}`}
          project={previewState.project}
          initialSlideIndex={previewState.slideIndex || 0}
          onClose={() => setPreviewState(null)}
        />
      )}
    </>
  );
};

export default FeaturedWork;
