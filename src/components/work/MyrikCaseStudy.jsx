"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Target,
  Activity,
  CheckCircle,
  Navigation,
  Package,
  AlertTriangle,
  Clock,
  Truck,
  Lightbulb,
  Layers,
  ArrowRight,
  Smartphone,
  Shield,
  Compass,
} from "lucide-react";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { IMAGES } from "../../constants/images";
import { CaseStudySummary, CaseStudyClosingNotes } from "./CaseStudySummary";
import styles from "./MyrikCaseStudy.module.css";

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function MyrikCaseStudy() {
  return (
    <div className={styles.container}>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGrid} />
        <motion.div initial="hidden" animate="visible" variants={stagger} className={styles.heroContent}>
          <motion.span variants={fadeInUp} className={styles.badge}>
            UX Case Study · Internship Work
          </motion.span>
          <motion.h1 variants={fadeInUp} className={styles.title}>
            Myrik: Helping First-Time Riders See Fares Before Booking
          </motion.h1>
          <motion.p variants={fadeInUp} className={styles.subtitle}>
            Mobile UX, wireframes, and usability iterations for an EV ride-hailing platform aimed at smaller Indian cities — designed during my UI/UX Designer internship at Myrik (Apr 2024 – Jun 2024).
          </motion.p>
          <motion.div variants={fadeInUp} className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>My Role</span>
              <span className={styles.metaValue}>UI/UX Designer Intern</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Internship Period</span>
              <span className={styles.metaValue}>Apr 2024 – Jun 2024</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Location</span>
              <span className={styles.metaValue}>Mumbai, Maharashtra</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Platform</span>
              <span className={styles.metaValue}>Android (Rider &amp; Delivery)</span>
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
            <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.HOME)} alt="Myrik home screen" />
          </div>
          <div className={`${styles.heroMockup} ${styles.mockupFront}`}>
            <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.SPLASH_NEW)} alt="Myrik splash screen" />
          </div>
        </motion.div>
      </section>

      <div className={styles.contentWrapper}>
        <CaseStudySummary
          status="Internship · Apr–Jun 2024"
          projectId="2"
          projectTitle="Myrik"
          problem="First-time commuters in smaller towns often hesitate on ride-hailing apps when location prompts appear without context, fares are unclear before booking, and navigation relies on dense text or unfamiliar map patterns."
          role="UI/UX Designer Intern (Apr 2024 – Jun 2024, Mumbai). Conducted user research, wireframing, interactive prototyping, responsive UI design, and usability/A/B testing support. Any later portfolio presentation reflects my documentation of that internship work."
          constraints="Short internship window, emerging smartphone users accustomed to WhatsApp/UPI patterns, and bandwidth-conscious Android screens."
          keyDecision="Added a plain-language pre-permission screen before the OS location prompt and shifted booking confirmation from dense tables to clear upfront fare cards (Shared vs Private)."
          outcome="Delivered onboarding, booking, live tracking, and local parcel delivery screen flows supported by usability iteration. Earlier draft conversion percentages were removed pending documented measurement methodology, sample size, and test period."
          contactType="role"
          contactLabel="Discuss a role"
          mangaHref="/manga/2/"
        />

        {/* ===== 01. OVERVIEW ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>01. Overview</span>
            <h2 className={styles.sectionTitle}>The Brief &amp; My Involvement</h2>
          </div>
          <div className={styles.contentRow}>
            <div>
              <p className={styles.sectionText}>
                <strong>Myrik</strong> is an EV ride-hailing startup focused on affordable local transit in India&apos;s Tier 2–4 cities. During my <strong>UI/UX Designer internship (April – June 2024)</strong>, I worked on user research, wireframing, prototyping, responsive interface screens, and usability iteration across core rider and local delivery flows.
              </p>
              <p className={styles.sectionText}>
                This case study documents the UX problems we tackled and the key interface iterations produced during that internship, rather than claiming ongoing ownership of the company&apos;s full product timeline.
              </p>
            </div>
            <div className={styles.highlightCard}>
              <Target className={styles.cardIcon} size={28} />
              <h3 className={styles.cardTitle}>Design Goals</h3>
              <ul className={styles.swotList}>
                <li><strong>Familiar Patterns:</strong> Build on OTP and card flows users already know from UPI and messaging apps</li>
                <li><strong>Upfront Pricing:</strong> Show fare clarity before riders commit to booking</li>
                <li><strong>Context Before Prompts:</strong> Explain why location access helps before asking</li>
                <li><strong>Shared-Fleet Concept:</strong> Explore rider and parcel delivery on one driver network</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== 02. PROBLEM ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>02. Problem</span>
            <h2 className={styles.sectionTitle}>Everyday Friction for Small-Town Commuters</h2>
            <p className={styles.sectionText}>
              Informal local transit presents practical trust and clarity barriers that generic metro-style booking apps rarely address directly.
            </p>
          </div>

          <div className={styles.swotGrid} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <div className={styles.swotItem} style={{ borderLeft: "3px solid #f87171", borderBottom: "none" }}>
              <AlertTriangle color="#f87171" size={24} style={{ marginBottom: "12px" }} />
              <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem" }}>Fare Uncertainty</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.92rem", marginBottom: 0 }}>
                Without metered or upfront pricing, commuters often have to negotiate fares before every trip.
              </p>
            </div>
            <div className={styles.swotItem} style={{ borderLeft: "3px solid #facc15", borderBottom: "none" }}>
              <Clock color="#facc15" size={24} style={{ marginBottom: "12px" }} />
              <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem" }}>Unpredictable Waits</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.92rem", marginBottom: 0 }}>
                Limited real-time visibility into nearby vehicles leaves riders guessing whether a shared auto will arrive.
              </p>
            </div>
            <div className={styles.swotItem} style={{ borderLeft: "3px solid var(--color-accent)", borderBottom: "none" }}>
              <Smartphone color="var(--color-accent)" size={24} style={{ marginBottom: "12px" }} />
              <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem" }}>Unfamiliar Interfaces</h3>
              <p className={styles.sectionText} style={{ fontSize: "0.92rem", marginBottom: 0 }}>
                Map-heavy screens, dense fare tables, and unexplained permission dialogs create hesitation for first-time app riders.
              </p>
            </div>
          </div>
        </section>

        {/* ===== 03. ONBOARDING ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>03. Onboarding Flow</span>
            <h2 className={styles.sectionTitle}>Earning Context Before Asking for Permissions</h2>
            <p className={styles.sectionText}>
              Each onboarding screen was designed to introduce one clear step at a time using familiar phone + OTP authentication and plain-language location context.
            </p>
          </div>

          <div className={styles.deliveryMockupGallery}>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.ONBOARDING)} alt="Step 1: Welcome" />
              </div>
              <div className={styles.deliveryPhoneLabel}>01. WELCOME</div>
              <p className={styles.flowDesc} style={{ maxWidth: "160px" }}>
                Clear visual intro to the service before registration.
              </p>
            </div>

            <div className={styles.flowArrow} style={{ marginTop: "145px" }} />

            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.LOGIN)} alt="Step 2: Phone Login" />
              </div>
              <div className={styles.deliveryPhoneLabel}>02. PHONE LOGIN</div>
              <p className={styles.flowDesc} style={{ maxWidth: "160px" }}>
                Single phone input reduces cognitive load compared to email/password.
              </p>
            </div>

            <div className={styles.flowArrow} style={{ marginTop: "145px" }} />

            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.VERIFICATION)} alt="Step 3: OTP" />
              </div>
              <div className={styles.deliveryPhoneLabel}>03. OTP VERIFY</div>
              <p className={styles.flowDesc} style={{ maxWidth: "160px" }}>
                Familiar verification flow similar to everyday UPI apps.
              </p>
            </div>

            <div className={styles.flowArrow} style={{ marginTop: "145px" }} />

            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.PERMISSIONS)} alt="Step 4: Permissions" />
              </div>
              <div className={styles.deliveryPhoneLabel}>04. PERMISSIONS</div>
              <p className={styles.flowDesc} style={{ maxWidth: "160px" }}>
                Pre-permission card explains why location helps before the OS dialog.
              </p>
            </div>

            <div className={styles.flowArrow} style={{ marginTop: "145px" }} />

            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.HOME_MAP)} alt="Step 5: Ready to Ride" />
              </div>
              <div className={styles.deliveryPhoneLabel}>05. READY TO RIDE</div>
              <p className={styles.flowDesc} style={{ maxWidth: "160px" }}>
                Immediate map view with prominent booking entry points.
              </p>
            </div>
          </div>
        </section>

        {/* ===== 04. CORE BOOKING FLOW ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>04. Core Booking Flow</span>
            <h2 className={styles.sectionTitle}>Clear Upfront Fares &amp; Live Tracking</h2>
            <p className={styles.sectionText}>
              Simplifying booking into three visual stages so riders know the fare, matching progress, and live driver approach.
            </p>
          </div>

          <div className={styles.flexEqual} style={{ marginTop: 0 }}>
            <div className={styles.boxCard} style={{ margin: 0, height: "auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h3 className={styles.boxTitle}>Design Rationale</h3>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <strong>Upfront Pricing Cards:</strong> Shows fare choices clearly before confirmation to reduce hesitation.
                </li>
                <li className={styles.listItem}>
                  <strong>Shared vs Private Options:</strong> Reflects how local e-rickshaws already operate, letting riders balance cost and privacy.
                </li>
                <li className={styles.listItem}>
                  <strong>Live Matching &amp; Tracking:</strong> Clear visual status gives riders reassurance while waiting for pickup.
                </li>
              </ul>
            </div>
            <div className={styles.mockupSideBySide} style={{ alignItems: "center" }}>
              <div className={styles.heroMockup} style={{ position: "relative", width: "150px", height: "320px", transform: "none", animation: "none", border: "5px solid #1a1a1a", background: "#0a0a0a", margin: 0 }}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.BOOKING)} alt="Myrik booking screen with fare options" />
                <div style={{ position: "absolute", bottom: "-22px", left: 0, width: "100%", textAlign: "center", fontSize: "10px", color: "var(--color-text-muted)" }}>1. BOOKING</div>
              </div>
              <div className={styles.heroMockup} style={{ position: "relative", width: "150px", height: "320px", transform: "none", animation: "none", border: "5px solid var(--color-accent)", background: "#111", margin: 0 }}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.SEARCHING)} alt="Myrik driver matching screen" />
                <div style={{ position: "absolute", bottom: "-22px", left: 0, width: "100%", textAlign: "center", fontSize: "10px", color: "var(--color-accent)", fontWeight: "bold" }}>2. MATCHING</div>
              </div>
              <div className={styles.heroMockup} style={{ position: "relative", width: "150px", height: "320px", transform: "none", animation: "none", border: "5px solid #1a1a1a", background: "#0a0a0a", margin: 0 }}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.TRACKING)} alt="Myrik live tracking screen" />
                <div style={{ position: "absolute", bottom: "-22px", left: 0, width: "100%", textAlign: "center", fontSize: "10px", color: "var(--color-text-muted)" }}>3. TRACKING</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== 05. DESIGN DECISIONS ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>05. Design Decisions</span>
            <h2 className={styles.sectionTitle}>Key Choices Behind the Flows</h2>
          </div>

          <div className={styles.grid3Col} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            <div className={styles.designDecisionCard}>
              <div className={styles.ddIcon}><Smartphone size={22} /></div>
              <h3 className={styles.ddTitle}>Android-First, Lightweight Assets</h3>
              <p className={styles.ddDesc}>Prioritized readable system typography and lightweight screens to keep interaction responsive on modest hardware and slower connections.</p>
            </div>

            <div className={styles.designDecisionCard}>
              <div className={styles.ddIcon}><Layers size={22} /></div>
              <h3 className={styles.ddTitle}>Card-Based Home Actions</h3>
              <p className={styles.ddDesc}>Used clear home action cards rather than hiding common booking tasks behind deep drawer menus.</p>
            </div>

            <div className={styles.designDecisionCard}>
              <div className={styles.ddIcon}><Shield size={22} /></div>
              <h3 className={styles.ddTitle}>UPI &amp; Cash Flexibility</h3>
              <p className={styles.ddDesc}>Structured checkout around familiar digital payments alongside cash fallback so riders can pick what they trust.</p>
            </div>

            <div className={styles.designDecisionCard}>
              <div className={styles.ddIcon}><Compass size={22} /></div>
              <h3 className={styles.ddTitle}>Visual-First Hierarchy</h3>
              <p className={styles.ddDesc}>Balanced concise labels with clear icons, maps, and color cues to reduce reading burden across languages.</p>
            </div>
          </div>
        </section>

        {/* ===== 06. DELIVERY EXTENSION ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>06. Local Parcel Flow</span>
            <h2 className={styles.sectionTitle}>Extending the Fleet Concept to Local Delivery</h2>
            <p className={styles.sectionText}>
              Explored how the same nearby e-rickshaw network could support parcel pickup and drop-off alongside passenger rides.
            </p>
          </div>

          <div className={styles.infographicFlow}>
            <div className={styles.flowNode}>
              <div className={styles.flowIconBox}><Package size={20} /></div>
              <div className={styles.flowLabel}>Request</div>
            </div>
            <div className={styles.flowArrow} />
            <div className={styles.flowNode}>
              <div className={styles.flowIconBox} style={{ background: "var(--color-accent)", color: "#000" }}><Activity size={20} /></div>
              <div className={styles.flowLabel}>Match</div>
            </div>
            <div className={styles.flowArrow} />
            <div className={styles.flowNode}>
              <div className={styles.flowIconBox}><MapPin size={20} /></div>
              <div className={styles.flowLabel}>Pickup</div>
            </div>
            <div className={styles.flowArrow} />
            <div className={styles.flowNode}>
              <div className={styles.flowIconBox}><Truck size={20} /></div>
              <div className={styles.flowLabel}>Deliver</div>
            </div>
            <div className={styles.flowArrow} />
            <div className={styles.flowNode}>
              <div className={styles.flowIconBox}><CheckCircle size={20} /></div>
              <div className={styles.flowLabel}>Confirm</div>
            </div>
          </div>

          <div className={styles.deliveryMockupGallery}>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.DELIVERY_WELCOME)} alt="Delivery Welcome" />
              </div>
              <span className={styles.deliveryPhoneLabel}>Welcome</span>
            </div>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.DELIVERY_PICKUP)} alt="Pickup and Drop" />
              </div>
              <span className={styles.deliveryPhoneLabel}>Book</span>
            </div>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.DELIVERY_SELECT_RIDE)} alt="Select Ride" />
              </div>
              <span className={styles.deliveryPhoneLabel}>Match</span>
            </div>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.DELIVERY_TRACKING)} alt="Tracking" />
              </div>
              <span className={styles.deliveryPhoneLabel}>Track</span>
            </div>
            <div className={styles.deliveryMockupItem}>
              <div className={styles.deliveryPhone}>
                <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.DELIVERY_ORDERS)} alt="Order History" />
              </div>
              <span className={styles.deliveryPhoneLabel}>History</span>
            </div>
          </div>
        </section>

        {/* ===== 07. ITERATIONS ===== */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>07. Key Iterations</span>
            <h2 className={styles.sectionTitle}>What Changed During Testing</h2>
          </div>

          <div className={styles.iterationBlock}>
            <h3 className={styles.cardTitle}>Iteration 1: Splash Screen Simplification</h3>
            <p className={styles.sectionText}>
              The earlier splash screen relied on a heavier illustration that slowed visual clarity. We moved to a cleaner branded welcome screen with a focused value proposition.
            </p>
            <div className={styles.iterationCompare}>
              <div className={styles.iterationSide}>
                <div className={styles.iterationLabel} style={{ color: "#f87171" }}>BEFORE</div>
                <div className={styles.deliveryPhone} style={{ width: "160px", height: "340px" }}>
                  <img src={getOptimizedUrl(IMAGES.PROJECTS.MYRIK.SCREENS.SPLASH_ORIGINAL)} alt="Original splash screen" />
                </div>
                <p className={styles.flowDesc}>Heavier illustration, slower visual focus</p>
              </div>
              <div className={styles.iterationArrow}>
                <ArrowRight size={24} color="var(--color-accent)" />
              </div>
              <div className={styles.iterationSide}>
                <div className={styles.iterationLabel} style={{ color: "var(--color-highlight)" }}>AFTER</div>
                <div className={styles.deliveryPhone} style={{ width: "160px", height: "340px" }}>
                  <img src={getOptimizedUrl("/images/myrik/screens/splash_new.png")} alt="Refined splash screen" />
                </div>
                <p className={styles.flowDesc}>Cleaner branding and faster recognition</p>
              </div>
            </div>
          </div>

          <div className={styles.iterationBlock} style={{ marginTop: "24px" }}>
            <h3 className={styles.cardTitle}>Iteration 2: Pre-Permission Explanation</h3>
            <p className={styles.sectionText}>
              System location dialogs without prior context caused hesitation during testing. Introducing a simple pre-permission card explained why location access enables nearby pickup matching before triggering the OS prompt.
            </p>
          </div>

          <div className={styles.iterationBlock} style={{ marginTop: "24px" }}>
            <h3 className={styles.cardTitle}>Iteration 3: Visual Booking Cards</h3>
            <p className={styles.sectionText}>
              Replacing a dense fare/distance/ETA table with larger visual cards, clearer Shared vs Private choices, and a dedicated driver-matching state made the booking step easier to scan.
            </p>
          </div>
        </section>

        <CaseStudyClosingNotes
          projectId="2"
          projectTitle="Myrik"
          contactType="role"
          contactLabel="Discuss a role"
          tradeoff="Prioritized larger touch targets, plain-language copy, and simple card choices over compact information density or stylized animations so first-time riders could navigate comfortably."
          evidence="Screens shown reflect my UI/UX Designer internship work (Apr 2024 – Jun 2024). Earlier draft figures (35% booking improvement and 60% → 92% permission change) were removed from public copy pending documented measurement methods, sample sizes, and test periods."
          learned="Designing for emerging-market riders isn't about stripping capability away — it's about removing guesswork at high-anxiety moments like permissions, fare confirmation, and waiting for pickup."
        />
      </div>
    </div>
  );
}
