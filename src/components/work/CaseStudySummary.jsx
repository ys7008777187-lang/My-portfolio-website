"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { trackEvent } from "../../lib/analytics";
import styles from "./CaseStudySummary.module.css";

/**
 * Shared 30-second recruiter summary card + relevant contact CTAs
 * placed near the top of case studies.
 */
export function CaseStudySummary({
  status,
  projectTitle,
  projectId,
  problem,
  role,
  constraints,
  keyDecision,
  outcome,
  contactType = "role",
  contactLabel = "Discuss a role",
  liveUrl,
  liveLabel = "Live site",
  secondaryLiveUrl,
  secondaryLiveLabel = "Trade account",
  mangaHref,
}) {
  const contactHref = `/contact/?type=${contactType}&source=case-study-${projectId}&project=${encodeURIComponent(projectTitle)}`;

  return (
    <section className={styles.wrapper} aria-label="30-second case study summary">
      <div className={styles.header}>
        <div>
          <span className={styles.kicker}>30-Second Summary</span>
          <h2 className={styles.heading}>Project snapshot</h2>
        </div>
        {status && <span className={styles.statusBadge}>{status}</span>}
      </div>

      <dl className={styles.grid}>
        <div className={styles.item}>
          <dt>Problem</dt>
          <dd>{problem}</dd>
        </div>
        <div className={styles.item}>
          <dt>My role</dt>
          <dd>{role}</dd>
        </div>
        <div className={styles.item}>
          <dt>Constraints</dt>
          <dd>{constraints}</dd>
        </div>
        <div className={styles.item}>
          <dt>Key decision</dt>
          <dd>{keyDecision}</dd>
        </div>
        <div className={`${styles.item} ${styles.itemWide}`}>
          <dt>Outcome &amp; evidence</dt>
          <dd>{outcome}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Link
          href={contactHref}
          className={styles.primaryBtn}
          onClick={() =>
            trackEvent("contact_start", {
              source_page: `/work/${projectId}/`,
              project: projectTitle,
              enquiry_type: contactType,
            })
          }
        >
          <span>{contactLabel}</span>
          <ArrowRight size={16} />
        </Link>

        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={styles.secondaryBtn}>
            <span>{liveLabel}</span>
            <ExternalLink size={15} />
          </a>
        )}

        {secondaryLiveUrl && (
          <a
            href={secondaryLiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            <span>{secondaryLiveLabel}</span>
            <ExternalLink size={15} />
          </a>
        )}

        {mangaHref && (
          <Link href={mangaHref} className={styles.ghostBtn}>
            <BookOpen size={15} />
            <span>Comic chapter view</span>
          </Link>
        )}
      </div>
    </section>
  );
}

/**
 * Focused end-of-case-study notes for trade-off, evidence, and learnings.
 */
export function CaseStudyClosingNotes({ tradeoff, evidence, learned, contactType = "role", contactLabel = "Discuss a role", projectId, projectTitle }) {
  const contactHref = `/contact/?type=${contactType}&source=case-study-${projectId}-end&project=${encodeURIComponent(projectTitle)}`;

  return (
    <section className={styles.notesWrap} aria-label="Trade-off, evidence and learnings">
      <div className={styles.notesGrid}>
        <div className={styles.noteCard}>
          <span className={styles.noteLabel}>Key Trade-Off</span>
          <p>{tradeoff}</p>
        </div>
        <div className={styles.noteCard}>
          <span className={styles.noteLabel}>Supporting Evidence &amp; Status</span>
          <p>{evidence}</p>
        </div>
        <div className={styles.noteCard}>
          <span className={styles.noteLabel}>What I Learned</span>
          <p>{learned}</p>
        </div>
      </div>

      <div className={styles.closingCtaBar}>
        <div>
          <h3 className={styles.closingTitle}>Want to walk through the decisions behind {projectTitle}?</h3>
          <p className={styles.closingCopy}>
            {contactType === "project"
              ? "I can share the workflow approach, scope options, and QA checklist for a similar Shopify or UX build."
              : "Happy to walk through my role, design constraints, and collaboration workflow in an interview."}
          </p>
        </div>
        <Link
          href={contactHref}
          className={styles.primaryBtn}
          onClick={() =>
            trackEvent("contact_start", {
              source_page: `/work/${projectId}/`,
              project: projectTitle,
              enquiry_type: contactType,
            })
          }
        >
          <span>{contactLabel}</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
