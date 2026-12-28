"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  ShoppingCart,
  CheckCircle2,
  Users,
  Palette,
  Zap,
  ShieldCheck,
  Lightbulb,
  RotateCcw,
  Award,
  MessageSquare,
} from "lucide-react";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { CaseStudySummary, CaseStudyClosingNotes } from "./CaseStudySummary";
import styles from "./BhaiyaaCaseStudy.module.css";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function BhaiyaaCaseStudy() {
  return (
    <div className={styles.container}>
      {/* 1. INTRODUCTION */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <motion.div initial="hidden" animate="visible" variants={stagger} className={styles.heroContent}>
          <motion.span variants={fadeInUp} className={styles.badge}>
            Internship Case Study · OpenDhi
          </motion.span>
          <motion.h1 variants={fadeInUp} className={styles.title}>
            Bhaiyaa Super App: Module UI, Design System &amp; Motion
          </motion.h1>
          <motion.p variants={fadeInUp} className={styles.subtitle}>
            UI refinements across Food, Mart, Events, and Services, Figma design system improvements, and Lottie/Rive micro-animations delivered during my UI/UX Designer internship at OpenDhi (Aug 2025 – Dec 2025).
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
              <span className={styles.metaLabel}>Features Owned</span>
              <span className={styles.metaValue}>Module UI · Tokens · Motion</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className={styles.heroMockupWrapper}
        >
          <div className={`${styles.heroMockup} ${styles.mockupBack}`}>
            <img src={getOptimizedUrl("/images/bhaiyaa/new_screen_3.jpg")} alt="Bhaiyaa Services screen" />
          </div>
          <div className={`${styles.heroMockup} ${styles.mockupFront}`}>
            <img src={getOptimizedUrl("/images/bhaiyaa/new_screen_1.jpg")} alt="Bhaiyaa Home screen" />
          </div>
        </motion.div>
      </section>

      <div className={styles.contentWrapper}>
        <CaseStudySummary
          status="Internship · Aug–Dec 2025"
          projectId="3"
          projectTitle="Bhaiyaa Super App"
          problem="Across Bhaiyaa's hyperlocal Food, Mart, Events, and Services modules, UI patterns, component states, and motion cues needed tighter consistency and clearer developer handoff."
          role="UI/UX Designer Intern at OpenDhi (Aug – Dec 2025, Hyderabad). Owned specific UI refinements across Food, Mart, Events, and Services; Figma design system tokens, components and states; and branded After Effects → Lottie/Rive loader & micro-animations."
          constraints="Contributed inside an active multi-module internship team with existing product scope and engineering handoff sprints."
          keyDecision="Consolidated repeated UI controls into shared Figma tokens/states and kept motion assets lightweight (Lottie/Rive) so feedback felt responsive without heavy asset overhead."
          outcome="Shipped refined module screens, stronger design system documentation for dev handoff, and branded motion assets. Earlier draft percentage metrics were removed pending verified post-launch analytics."
          contactType="role"
          contactLabel="Discuss a role"
          mangaHref="/manga/3/"
        />

        {/* 2. WHAT I OWNED */}
        <section className={styles.section} id="problem">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>01. Scope &amp; Ownership</span>
            <h2 className={styles.sectionTitle}>Clear Contributions Inside a Multi-Module App</h2>
          </div>
          <div className={styles.grid2Col}>
            <div>
              <p className={styles.sectionText}>
                At <strong>OpenDhi</strong>, Bhaiyaa brings together multiple local everyday services in one mobile app. Rather than leading the entire company strategy, my role focused on high-leverage execution across three specific tracks:
              </p>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <strong>Module UI Refinements:</strong> Iterated on screens and interaction clarity across Food, Mart, Events, and Services.
                </li>
                <li className={styles.listItem}>
                  <strong>Figma Design System:</strong> Organized design tokens, reusable components, and interactive states to make developer handoff predictable.
                </li>
                <li className={styles.listItem}>
                  <strong>Branded Motion:</strong> Built micro-animations and a branded loader animation (After Effects → Lottie/Rive) aligned with motion guidelines.
                </li>
              </ul>
            </div>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>Design Direction</h3>
              <p className={styles.sectionText}>
                The app serves Tier-2/3 users who value familiarity, clear labels, and straightforward actions. Consistency across service tabs reduces hesitation when moving from ordering food to booking local services.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CORE PRINCIPLES */}
        <section className={styles.section} id="opportunity">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>02. Guiding Principles</span>
            <h2 className={styles.sectionTitle}>Designing for Clarity &amp; Reuse</h2>
          </div>
          <div className={styles.principleGrid}>
            <div className={styles.principleCard}>
              <ShieldCheck className={styles.principleIcon} />
              <h3 className={styles.boxTitle}>Trust First</h3>
              <p className={styles.sectionText}>Surface prices, store details, and help actions clearly so users know what happens next.</p>
            </div>
            <div className={styles.principleCard}>
              <Zap className={styles.principleIcon} />
              <h3 className={styles.boxTitle}>Low Cognitive Load</h3>
              <p className={styles.sectionText}>Use clear visual categories and consistent spacing across Food, Mart, Events, and Services.</p>
            </div>
            <div className={styles.principleCard}>
              <MessageSquare className={styles.principleIcon} />
              <h3 className={styles.boxTitle}>Clean Handoff</h3>
              <p className={styles.sectionText}>Document component states and tokens in Figma so engineering receives unambiguous specs.</p>
            </div>
          </div>
        </section>

        {/* 4. MODULE OVERVIEW */}
        <section className={styles.section} id="solution">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>03. Refined Modules</span>
            <h2 className={styles.sectionTitle}>Food, Mart, Events &amp; Services</h2>
          </div>

          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}><Users size={24} color="var(--color-accent)" /></div>
              <h3 className={styles.featureTitle}>Community &amp; Services</h3>
              <p className={styles.featureDesc}>Structured local listings with recognizable icons and readable hierarchy.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}><ShoppingCart size={24} color="var(--color-accent)" /></div>
              <h3 className={styles.featureTitle}>Mart &amp; Food Flows</h3>
              <p className={styles.featureDesc}>Streamlined browsing and cart states designed for everyday budget smartphones.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}><Smartphone size={24} color="var(--color-accent)" /></div>
              <h3 className={styles.featureTitle}>Motion &amp; Loader</h3>
              <p className={styles.featureDesc}>Lightweight Lottie/Rive micro-animations giving crisp loading and tap feedback.</p>
            </div>
          </div>

          <div className={styles.mockupGrid} style={{ marginTop: "40px" }}>
            {[
              { src: "/images/bhaiyaa/new_screen_1.jpg", alt: "Bhaiyaa discovery screen" },
              { src: "/images/bhaiyaa/new_screen_3.jpg", alt: "Bhaiyaa service selection screen" },
              { src: "/images/bhaiyaa/new_screen_5.jpg", alt: "Bhaiyaa checkout flow screen" },
            ].map((screen, i) => (
              <div key={i} className={styles.mockupCard}>
                <img src={getOptimizedUrl(screen.src)} alt={screen.alt} className={styles.mockupImage} />
              </div>
            ))}
          </div>
        </section>

        {/* 5. DESIGN DECISIONS & ITERATIONS */}
        <section className={styles.section} id="decisions">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>04. System &amp; Motion Decisions</span>
            <h2 className={styles.sectionTitle}>Balancing Consistency and Performance</h2>
          </div>

          <div className={styles.grid2Col}>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>
                <Lightbulb size={18} style={{ marginRight: "8px", color: "var(--color-highlight)", verticalAlign: "middle" }} />
                UX &amp; System Decisions
              </h3>
              <ul className={styles.list}>
                <li className={styles.listItem}><strong>Icon + Label Clarity:</strong> Paired concise labels with recognizable icons across modules.</li>
                <li className={styles.listItem}><strong>Tokenized States:</strong> Standardized default, loading, empty, and error component states in Figma.</li>
              </ul>
            </div>
            <div className={styles.boxCard}>
              <h3 className={styles.boxTitle}>
                <Palette size={18} style={{ marginRight: "8px", color: "var(--color-accent)", verticalAlign: "middle" }} />
                Motion Decisions
              </h3>
              <ul className={styles.list}>
                <li className={styles.listItem}><strong>Vector Over Video:</strong> Exported After Effects animations to Lottie/Rive to keep app payload light.</li>
                <li className={styles.listItem}><strong>Touch Target Comfort:</strong> Kept primary buttons generous and high-contrast for varied screen brightness.</li>
              </ul>
            </div>
          </div>

          <div className={styles.iterationCard} style={{ marginTop: "24px" }}>
            <h3 className={styles.boxTitle}>Clearer Mode Separation</h3>
            <div className={styles.iterationCompare}>
              <div className={styles.iterationBox}>
                <h4><RotateCcw size={14} style={{ marginRight: "8px", verticalAlign: "middle" }} /> Earlier Layout</h4>
                <p className={styles.personaStat}>Long combined vertical feeds blurred boundaries between Food, Mart, and Services.</p>
              </div>
              <div className={styles.iterationBox} style={{ border: "1px solid var(--color-highlight)" }}>
                <h4><CheckCircle2 size={14} color="var(--color-highlight)" style={{ marginRight: "8px", verticalAlign: "middle" }} /> Refined Structure</h4>
                <p className={styles.personaStat}>Distinct category entry points with shared component tokens for predictable navigation.</p>
              </div>
            </div>
          </div>
        </section>

        <CaseStudyClosingNotes
          projectId="3"
          projectTitle="Bhaiyaa Super App"
          contactType="role"
          contactLabel="Discuss a role"
          tradeoff="Prioritized lightweight Lottie/Rive motion and reusable Figma components over flashy custom transitions per screen so engineering could ship consistently across four modules."
          evidence="Represents UI/UX Designer internship deliverables at OpenDhi (Aug – Dec 2025). Earlier draft impact percentages (-60% bounce, 2.8x repeat orders, -45% support queries) were removed because no verified production dataset accompanies them."
          learned="Strong systems work rarely looks dramatic in a single screenshot, but clean tokens, states, and motion specs save teams significant friction across every sprint."
        />
      </div>
    </div>
  );
}
