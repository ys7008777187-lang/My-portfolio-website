"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import projectsData from "../../../data/projects.json";
import { getSelectedHomeProjects } from "../../../data/featuredProjectsConfig";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import { trackEvent } from "../../../lib/analytics";
import styles from "./SelectedWork.module.css";

const defaultSelectedProjects = getSelectedHomeProjects(projectsData);

export default function SelectedWork({
  id = "work",
  heading = "Selected Work",
  subtitle = "Four core case studies across B2B eCommerce, dashboards, mobile flows, and SaaS redesign.",
  projects = defaultSelectedProjects,
  showFooterLinks = true,
  sourcePage = "/",
}) {
  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>Case Studies</span>
            <h2 id={`${id}-heading`} className={styles.title}>
              {heading}
            </h2>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
          {showFooterLinks && (
            <Link href="/work/" className={styles.archiveTopLink}>
              <span>View all work</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => {
            const imgSrc = getOptimizedUrl(project.cardScreenshot || project.image);
            const isPhones = project.visualMode === "phones";

            return (
              <article key={project.id} className={styles.card}>
                <div className={styles.mediaWrap}>
                  <img
                    src={imgSrc}
                    alt={project.cardAlt || project.title}
                    width={960}
                    height={600}
                    loading="eager"
                    decoding="async"
                    className={`${styles.mediaImg} ${isPhones ? styles.mediaImgContain : ""}`}
                  />
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.metaRow}>
                    <span className={styles.statusBadge}>{project.statusBadge}</span>
                    <span className={styles.projectName}>{project.title}</span>
                  </div>

                  <h3 className={styles.cardTitle}>{project.headline}</h3>

                  <p className={styles.cardProblem}>{project.problem}</p>

                  <p className={styles.cardContribution}>
                    <strong>My contribution:</strong> {project.contribution}
                  </p>

                  <div className={styles.cardFooter}>
                    <Link
                      href={project.caseStudyHref}
                      className={styles.caseStudyBtn}
                      onClick={() =>
                        trackEvent("case_study_open", {
                          source_page: sourcePage,
                          project: project.title,
                        })
                      }
                    >
                      <span>View case study</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {showFooterLinks && (
          <div className={styles.bottomBar}>
            <Link href="/work/" className={styles.viewAllBtn}>
              <span>View all work</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <div className={styles.audienceLinks}>
              <Link href="/product-designer/" className={styles.audienceLink}>
                Hiring for Product Design →
              </Link>
              <Link href="/shopify-developer/" className={styles.audienceLink}>
                Need a Shopify B2B store? →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
