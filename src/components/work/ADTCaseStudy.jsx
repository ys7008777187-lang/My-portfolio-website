"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Layers,
  Eye,
  Pointer,
  Target,
  RefreshCcw,
} from "lucide-react";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { CaseStudySummary, CaseStudyClosingNotes } from "./CaseStudySummary";
import styles from "./ADTCaseStudy.module.css";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function ADTCaseStudy() {
  return (
    <div className={styles.container}>
      {/* 1. INTRODUCTION */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGrid}>
          <motion.div initial="hidden" animate="visible" variants={stagger} className={styles.heroText}>
            <motion.span variants={fadeInUp} className={styles.badge}>
              B2B SaaS Redesign Proposal · OpenDhi Internship
            </motion.span>
            <motion.h1 variants={fadeInUp} className={styles.title}>
              ADT Solution: Making Payroll Services Easier to Compare Before a Demo
            </motion.h1>
            <motion.p variants={fadeInUp} className={styles.subtitle}>
              A fold-by-fold website redesign, tax calculator &amp; pricing table restructure, and competitor benchmark created during my UI/UX Designer internship at OpenDhi (Aug – Dec 2025).
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>My Role</span>
                <span className={styles.metaValue}>UI/UX Designer Intern (OpenDhi)</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Period</span>
                <span className={styles.metaValue}>Aug 2025 – Dec 2025</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Deliverables</span>
                <span className={styles.metaValue}>Website Redesign · Benchmark · RICE</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className={styles.heroImageWrapper}>
            <div className={styles.heroMockupContainer}>
              <div className={styles.laptopMockup} style={{ marginTop: 0, marginBottom: 0, width: "100%", maxWidth: "none" }}>
                <div className={styles.heroLaptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/Home.jpg")} alt="ADT Solution redesigned homepage" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className={styles.contentWrapper}>
        <CaseStudySummary
          status="Internship Redesign · No Post-Launch Data"
          projectId="1"
          projectTitle="ADT Solution"
          problem="HR and finance buyers visiting ADT Solution's website faced dense walls of text, limited product visibility, and competing CTAs, making it difficult to compare Global Payroll, EOR, and Immigration services before booking a demo."
          role="UI/UX Designer Intern at OpenDhi (Aug – Dec 2025). Responsible for the fold-by-fold website redesign, tax calculator and tax table layout optimization, competitor benchmarking (Multiplier, Skuad), and RICE-prioritized design backlog."
          constraints="Worked within internship sprint timelines and B2B HR/payroll domain copy without access to post-launch analytics."
          keyDecision="Reorganized navigation by solution, paired outcome-oriented headings with visible product UI previews across Payroll/EOR/Immigration, and simplified pricing and tax comparison tables for faster scanning."
          outcome="Delivered fold-by-fold high-fidelity designs, competitor benchmark notes, and a RICE-prioritized backlog. Previous draft conversion projections have been removed because post-launch measurements are not available."
          contactType="role"
          contactLabel="Discuss a role"
          mangaHref="/manga/1/"
        />

        {/* 2. PROBLEM STATEMENT */}
        <section className={styles.section} id="problem">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>01. The Challenge</span>
            <h2 className={styles.sectionTitle}>Dense Copy, Unclear Comparison.</h2>
          </div>
          <div className={styles.grid2Col}>
            <div>
              <p className={styles.sectionText}>
                ADT Solution offered global HR, Employer of Record (EOR), and payroll capabilities, but its website relied heavily on text descriptions rather than showing how the platform works or helping visitors quickly compare service paths.
              </p>
              <h3 className={styles.boxTitle} style={{ marginTop: "32px" }}>Friction Identified in the Audit:</h3>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <strong>Cognitive Overload:</strong> Long paragraphs forced HR and finance leads to read every block before finding relevant benefits.
                </li>
                <li className={styles.listItem}>
                  <strong>Low Product Visibility:</strong> Visitors lacked clear dashboard and workflow previews showing what they would evaluate in a demo.
                </li>
                <li className={styles.listItem}>
                  <strong>Competing Calls to Action:</strong> Generic actions like &ldquo;Learn More&rdquo; and &ldquo;Contact Us&rdquo; competed with booking a demo.
                </li>
              </ul>
            </div>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>Competitor Benchmarking</h3>
              <p className={styles.sectionText}>
                I authored a research document benchmarking global payroll and EOR competitors — specifically <strong>Multiplier</strong> and <strong>Skuad</strong> — to examine how they structure solution pages, compliance messaging, pricing comparisons, and demo flows.
              </p>
              <div className={styles.problemState} style={{ marginTop: "24px" }}>
                <strong>I applied the RICE framework to prioritize redesign tasks into design backlogs and sprint plans.</strong>
              </div>
            </div>
          </div>
        </section>

        {/* 3. UX AUDIT SUMMARY */}
        <section className={styles.section} id="audit">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>02. Heuristic Audit</span>
            <h2 className={styles.sectionTitle}>Diagnosing the Friction</h2>
            <p className={styles.sectionText}>
              Before designing new layouts, I reviewed the existing pages fold by fold to pinpoint structural and hierarchy blockers.
            </p>
          </div>

          <div className={styles.auditGrid}>
            <div className={styles.auditCard}>
              <Eye color="var(--color-accent)" size={28} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>1. Clarity Deficit</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.95rem" }}>
                The hero section leaned on broad corporate copy instead of immediately answering what the platform covers and who it serves.
              </p>
            </div>
            <div className={styles.auditCard}>
              <Layers color="var(--color-accent)" size={28} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>2. Weak Hierarchy</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.95rem" }}>
                Service details appeared as flat bullet lists with limited visual grouping, increasing reading effort.
              </p>
            </div>
            <div className={styles.auditCard}>
              <ShieldCheck color="var(--color-accent)" size={28} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>3. Missing Proof Context</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.95rem" }}>
                Payroll buyers need visible product previews and compliance context right beside capability claims.
              </p>
            </div>
            <div className={styles.auditCard}>
              <Pointer color="var(--color-accent)" size={28} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>4. Split Demo Intent</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.95rem" }}>
                Multiple secondary CTAs with similar visual weight made the primary demo-booking path harder to spot.
              </p>
            </div>
          </div>
        </section>

        {/* 4. REDESIGN STRATEGY */}
        <section className={styles.section} id="strategy">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>03. Redesign Strategy</span>
            <h2 className={styles.sectionTitle}>Structuring Pages Fold by Fold</h2>
          </div>

          <div className={styles.grid2Col}>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>A. Information Architecture</h3>
              <p className={styles.sectionText}>
                Restructured top-level navigation to group capabilities by <strong>Solutions</strong> (Payroll, EOR, Immigration) and buyer use cases so visitors can self-select quickly.
              </p>
              <p className={styles.sectionText}>
                <em>Goal: Help HR and finance leads jump straight to the service they are evaluating.</em>
              </p>
            </div>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>B. Content &amp; Section Framing</h3>
              <p className={styles.sectionText}>
                Reframed dense feature descriptions into scannable outcome headlines paired with supporting interface previews across the About, Payroll, EOR, and Immigration pages.
              </p>
              <div className={styles.laptopMockup} style={{ marginTop: "24px", margin: "24px auto 0", maxWidth: "100%" }}>
                <div className={styles.laptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/About us.jpg")} alt="ADT Solution About Us page redesign" />
                </div>
              </div>
              <p className={styles.imageCaption}>About page restructure</p>
            </div>
          </div>

          <div className={styles.imageGrid}>
            <div className={styles.imageWrapper} style={{ background: "transparent", border: "none", padding: 0 }}>
              <div className={styles.laptopMockup} style={{ marginTop: 0, width: "100%" }}>
                <div className={styles.laptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/Payroll.jpg")} alt="ADT Global Payroll redesign" />
                </div>
              </div>
              <p className={styles.imageCaption}>Global Payroll view</p>
            </div>
            <div className={styles.imageWrapper} style={{ background: "transparent", border: "none", padding: 0 }}>
              <div className={styles.laptopMockup} style={{ marginTop: 0, width: "100%" }}>
                <div className={styles.laptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/EOR.jpg")} alt="ADT Employer of Record redesign" />
                </div>
              </div>
              <p className={styles.imageCaption}>Employer of Record view</p>
            </div>
            <div className={styles.imageWrapper} style={{ background: "transparent", border: "none", padding: 0 }}>
              <div className={styles.laptopMockup} style={{ marginTop: 0, width: "100%" }}>
                <div className={styles.laptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/Immigration.jpg")} alt="ADT Immigration flow redesign" />
                </div>
              </div>
              <p className={styles.imageCaption}>Immigration workflow</p>
            </div>
          </div>
        </section>

        {/* 5. KEY INTERVENTIONS */}
        <section className={styles.section} id="improvements">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>04. Key UI Changes</span>
            <h2 className={styles.sectionTitle}>Hero, Tax Tables &amp; Pricing Clarity</h2>
          </div>

          <div className={styles.improvementRow}>
            <div className={styles.problemState}>
              <div className={styles.statTag} style={{ color: "#ff6b6b", background: "rgba(255, 59, 48, 0.12)" }}>
                Before: Hero Focus
              </div>
              <h3 className={styles.boxTitle}>Generic Headline &amp; Competing Actions</h3>
              <p className={styles.sectionText}>
                Broad messaging and equal-weight buttons made it unclear what differentiated the platform or which step to take first.
              </p>
            </div>
            <div className={styles.solutionState}>
              <div className={styles.statTag}>After: Outcome Hierarchy</div>
              <h3 className={styles.boxTitle}>Specific Scope &amp; Clear Primary CTA</h3>
              <p className={styles.sectionText}>
                Elevated a single high-contrast demo CTA alongside a lower-emphasis exploration action and a visible product mockup in the opening fold.
              </p>
            </div>
          </div>

          <div className={styles.improvementRow}>
            <div className={styles.problemState}>
              <div className={styles.statTag} style={{ color: "#ff6b6b", background: "rgba(255, 59, 48, 0.12)" }}>
                Before: Dense Tables
              </div>
              <h3 className={styles.boxTitle}>Hard-to-Scan Comparison Blocks</h3>
              <p className={styles.sectionText}>
                Tax and pricing details were presented as tight rows of small text, making plan and service comparisons tedious.
              </p>
            </div>
            <div className={styles.solutionState}>
              <div className={styles.statTag}>After: Scannable Pricing &amp; Tax Layout</div>
              <h3 className={styles.boxTitle}>Structured Cards &amp; Table Spacing</h3>
              <p className={styles.sectionText}>
                Reworked pricing tiers, tax calculator presentation, and tax tables using clearer weight hierarchy, spacing, and card grouping.
              </p>
              <div className={styles.laptopMockup} style={{ marginTop: "24px", margin: "24px auto 0", maxWidth: "100%" }}>
                <div className={styles.laptopScreen}>
                  <img src={getOptimizedUrl("/images/ADT/Pricing.jpg")} alt="ADT redesigned pricing and comparison tables" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. DESIGN GOALS (NOT MEASURED OUTCOMES) */}
        <section className={styles.section} id="cro">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>05. Design Goals &amp; Tactics</span>
            <h2 className={styles.sectionTitle}>Hypotheses Prepared for Evaluation</h2>
            <p className={styles.sectionText}>
              These changes were structured as testable conversion hypotheses — no post-launch percentage results are claimed because production analytics are not available.
            </p>
          </div>
          <div className={styles.grid2Col}>
            <div className={styles.auditCard} style={{ background: "var(--color-bg-glass)" }}>
              <Target color="var(--color-highlight)" size={24} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>Persistent Demo Access</h3>
              <p className={styles.sectionText}>
                Designed a clear sticky header action after scrolling past the hero so buyers reading deep Payroll or EOR comparisons can reach the demo request in one click.
              </p>
            </div>
            <div className={styles.auditCard} style={{ background: "var(--color-bg-glass)" }}>
              <RefreshCcw color="var(--color-highlight)" size={24} style={{ marginBottom: "16px" }} />
              <h3 className={styles.boxTitle}>Action-Oriented Microcopy</h3>
              <p className={styles.sectionText}>
                Refined generic form buttons (&ldquo;Submit&rdquo;) toward value-specific labels so buyers know what happens after clicking.
              </p>
            </div>
          </div>
        </section>

        <CaseStudyClosingNotes
          projectId="1"
          projectTitle="ADT Solution"
          contactType="role"
          contactLabel="Discuss a role"
          tradeoff="Prioritized dense comparison clarity and product mockups over editorial whitespace and decorative storytelling, because HR and finance buyers evaluate risk and feature parity first."
          evidence="Redesigned screens shown above come from my OpenDhi internship work (Aug – Dec 2025), backed by the Multiplier and Skuad competitor benchmark and RICE prioritization backlog. Earlier draft projection figures (+35%, -40%, 2x) were removed pending real post-launch measurement."
          learned="In B2B SaaS marketing pages, separating hypotheses from verified outcomes matters as much as visual polish. Showing clear product views and structured comparisons helps stakeholders critique designs objectively."
        />
      </div>
    </div>
  );
}
