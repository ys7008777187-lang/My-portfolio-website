"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
    BookOpen,
    Building2,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    ClipboardCheck,
    ExternalLink,
    FileCheck2,
    KeyRound,
    Layers,
    ShieldCheck,
    ShoppingBag,
    SlidersHorizontal,
    Smartphone,
    X,
    ZoomIn,
} from "lucide-react";
import { getOptimizedUrl } from "../../lib/assetUrl";
import { GM_STORE_URL, GM_TRADE_URL, GM_CREDIT_URL } from "../../lib/siteConfig";
import { CaseStudySummary, CaseStudyClosingNotes } from "./CaseStudySummary";
import styles from "./GMImportsCaseStudy.module.css";

const STOREFRONT_SCREENS = [
    {
        id: "hero",
        label: "Homepage Hero",
        url: "gmimportsgroup.com.au",
        src: "/images/gm-imports-web/home-hero.png",
        title: "Sugarcane Packaging Hero & Excl. GST Header",
        desc: "Announcement bar clarifying 'All prices exclude GST – 10% GST added at checkout', category dropdown, Open Trade Account CTA, and B2B hero slider.",
    },
    {
        id: "categories",
        label: "Categories & Range",
        url: "gmimportsgroup.com.au/#categories",
        src: "/images/gm-imports-web/home-categories.png",
        title: "14-Category Commercial Packaging Discovery",
        desc: "Visual category carousel covering Sugarcane, Kraft, Bags, Beverages & Accessories, Washroom & Hygiene, Cutlery, and Brand Showcases (Foldex & Zenko).",
    },
    {
        id: "catalog",
        label: "384-SKU Catalog",
        url: "gmimportsgroup.com.au/collections/all",
        src: "/images/gm-imports-web/catalog-grid.png",
        title: "384-SKU Historical Snapshot with Pack/Carton Units",
        desc: "Each product card surfaces exact bulk pack counts (500/PKT, 6/CTN, 1000/CTN), category tag, and Excl. GST wholesale pricing.",
    },
    {
        id: "filters",
        label: "Filter Drawer",
        url: "gmimportsgroup.com.au/collections/all?filters=open",
        src: "/images/gm-imports-web/catalog-filters.png",
        title: "Slide-Out Availability & Price Range Filters",
        desc: "Non-blocking slide-out filter panel with stock status (In stock: 384 in the historical build snapshot) and wholesale carton price range filtering.",
    },
    {
        id: "pdp-priced",
        label: "Priced PDP",
        url: "gmimportsgroup.com.au/products/10-3-compartment-round-plates-500-ctn",
        src: "/images/gm-imports-web/product-priced.png",
        title: "Instant B2B Checkout Product Detail Page",
        desc: "Displays SKU metadata, $94.05 Excl. GST indicator, carton quantity stepper, Add to Cart action, plus Bulk Supply & Trade Accounts trust indicators.",
    },
    {
        id: "pdp-quote",
        label: "Quote-Only PDP",
        url: "gmimportsgroup.com.au/products/single-wall-coffee-cup-black-12oz-1000-ctn",
        src: "/images/gm-imports-web/product-quote.png",
        title: "Custom Quote Mode ('Price on Request')",
        desc: "Custom-priced items dynamically swap out the standard Add-to-Cart flow for a 'Request a quote' CTA to capture pallet and recurring foodservice volume leads.",
    },
    {
        id: "mobile",
        label: "Mobile Storefront",
        url: "gmimportsgroup.com.au (390x844)",
        src: "/images/gm-imports-web/mobile-hero.png",
        title: "Responsive Mobile Storefront (390px)",
        desc: "Thumb-friendly header controls, collapsible hamburger drawer, swipeable hero cards, and sticky search/cart bar verified across small screens.",
    },
];

const CREDIT_SCREENS = [
    {
        id: "credit-top",
        label: "Entity, ABN & Billing Form",
        url: "gmimportsgroup.com.au/pages/credit-application",
        src: "/images/gm-imports-web/credit-application-top.png",
        title: "Digital Credit Application — Company & Billing Details",
        desc: "Replaces emailed PDF credit forms with structured inputs: Legal Business Name, Trading Name, Accounts Payable Email, AU +61 phone selector, Company Tax ID, and billing address.",
    },
    {
        id: "credit-bottom",
        label: "Directors, Trade Refs & Submit",
        url: "gmimportsgroup.com.au/pages/credit-application#references",
        src: "/images/gm-imports-web/credit-application-refs.png",
        title: "Requested Credit Limit, Directors & Trade References",
        desc: "Captures Requested Credit Limit (AUD), Requested Payment Terms, Years in Business, Expected Monthly Spend, Director/Owner details, Trade Reference contacts, and binding agreement consent.",
    },
];

const TRADE_SCREENS = [
    {
        id: "trade-onboarding",
        label: "3-Step Onboarding & ABN Form",
        url: "gmimportsgroup.com.au/pages/open-trade-account",
        src: "/images/gm-imports-web/trade-account-flow.png",
        title: "Open Trade Account — Guided 3-Step Wholesale Sign-Up",
        desc: "Two-column layout pairing a clear 'What you'll need' checklist (Business Name, ABN, Billing Address) with the registration form so trade buyers apply in ~2 minutes.",
    },
    {
        id: "trade-submit",
        label: "Shipping Sync & Approval Flow",
        url: "gmimportsgroup.com.au/pages/open-trade-account#submit",
        src: "/images/gm-imports-web/trade-account-submit.png",
        title: "Automated Shipping Sync & Approval Next Steps",
        desc: "'Same as billing address' reduces duplicate entry, while the sidebar sets clear post-submission review steps and direct support contact.",
    },
    {
        id: "trade-portal",
        label: "Passwordless Email OTP Portal",
        url: "gmimportsgroup.com.au/pages/trade-portal",
        src: "/images/gm-imports-web/trade-portal-login.png",
        title: "Trade Portal — Passwordless 6-Digit Email Code Login",
        desc: "Approved wholesale customers sign in using their registered business email and a 6-digit one-time code to unlock automatic trade pricing with zero forgotten passwords.",
    },
];

const ALL_GALLERY_ITEMS = [...STOREFRONT_SCREENS, ...CREDIT_SCREENS, ...TRADE_SCREENS];

const QA_TEST_CASES = [
    {
        category: "Pricing & Tax QA",
        status: "PASSED",
        title: "Excl. GST Consistency & 10% Checkout Tax",
        desc: "Audited announcement banner copy, collection grids, and PDP price labels to verify 'Excl. GST – 10% GST added at checkout' displays reliably without confusing B2B buyers.",
    },
    {
        category: "SKU Flow QA",
        status: "PASSED",
        title: "Instant Add-to-Cart vs. Price-on-Request Isolation",
        desc: "Tested priced SKUs ($94.05 Excl. GST + qty stepper) separately from quote-gated items ('Request a quote') across 384 products to confirm zero broken checkout states.",
    },
    {
        category: "Forms & Validation QA",
        status: "PASSED",
        title: "Credit Application & Trade ABN Field Validation",
        desc: "Verified Australian +61 phone inputs, State/territory dropdowns, ABN formatting, 'Same as billing address' toggle behavior, and mandatory Credit Terms consent gating.",
    },
    {
        category: "UX & Responsive QA",
        status: "PASSED",
        title: "Filter Drawer, Search & 390px Mobile Breakpoints",
        desc: "Tested stock/price drawer filtering ($0–$3,291.67), 14 category links, passwordless 6-digit OTP sign-in copy clarity, and mobile touch targets without horizontal overflow.",
    },
];

/**
 * Interactive case study detailing Shopify B2B design, development, Credit Application,
 * Trade Account onboarding, and UX/QA testing for gmimportsgroup.com.au.
 */
export default function GMImportsCaseStudy() {
    const [activeStoreTab, setActiveStoreTab] = useState(STOREFRONT_SCREENS[0].id);
    const [activeCreditTab, setActiveCreditTab] = useState(CREDIT_SCREENS[0].id);
    const [activeTradeTab, setActiveTradeTab] = useState(TRADE_SCREENS[0].id);
    const [zoomIndex, setZoomIndex] = useState(null);

    const activeStore =
        STOREFRONT_SCREENS.find((s) => s.id === activeStoreTab) || STOREFRONT_SCREENS[0];
    const activeCredit =
        CREDIT_SCREENS.find((s) => s.id === activeCreditTab) || CREDIT_SCREENS[0];
    const activeTrade =
        TRADE_SCREENS.find((s) => s.id === activeTradeTab) || TRADE_SCREENS[0];

    const openZoomById = (screenId) => {
        const idx = ALL_GALLERY_ITEMS.findIndex((item) => item.id === screenId);
        setZoomIndex(idx >= 0 ? idx : 0);
    };

    useEffect(() => {
        if (zoomIndex === null) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKeyDown = (e) => {
            if (e.key === "Escape") setZoomIndex(null);
            else if (e.key === "ArrowRight") {
                setZoomIndex((i) => (i + 1) % ALL_GALLERY_ITEMS.length);
            } else if (e.key === "ArrowLeft") {
                setZoomIndex((i) => (i - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [zoomIndex]);

    return (
        <div className={styles.container}>
            {/* ── 1. HERO SHOWCASE ── */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <div>
                        <div className={styles.badgeRow}>
                            <span className={styles.shopifyBadge}>
                                <ShoppingBag size={14} />
                                <span>Shopify Design &amp; Development</span>
                            </span>
                            <span className={styles.qaBadge}>
                                <ClipboardCheck size={14} />
                                <span>UX &amp; QA Tested</span>
                            </span>
                        </div>

                        <h1 className={styles.heroTitle}>
                            GM Imports Australia: <span className={styles.heroAccent}>B2B Shopify Platform</span>
                        </h1>

                        <p className={styles.heroSubtitle}>
                            Designed, developed, and end-to-end UX &amp; QA tested the commercial packaging storefront at{" "}
                            <strong>gmimportsgroup.com.au</strong> — structuring 384+ wholesale SKUs, Excl. GST bulk pricing, digital Credit Applications, and Trade Account onboarding, alongside SEO, @gmimportsau social media, digital marketing campaigns, and print/packaging graphics.
                        </p>

                        <div className={styles.heroActions}>
                            <a
                                href="https://gmimportsgroup.com.au/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.livePrimaryBtn}
                            >
                                <span>Visit gmimportsgroup.com.au</span>
                                <ExternalLink size={16} />
                            </a>
                            <Link href="/manga/10" className={styles.secondaryBtn}>
                                <BookOpen size={16} />
                                <span>Read Comic Chapter</span>
                            </Link>
                        </div>

                        <div className={styles.metaGrid}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>My Role</span>
                                <span className={styles.metaValue}>Shopify · UI/UX · Graphics · Social · SEO</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Market &amp; Entity</span>
                                <span className={styles.metaValue}>Melbourne VIC · Australia B2B</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Catalog Scale</span>
                                <span className={styles.metaValue}>384+ SKUs · 14 Categories</span>
                            </div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Core Workflows</span>
                                <span className={styles.metaValue}>Trade Account · Credit App</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.browserFrame}>
                        <div className={styles.browserChrome}>
                            <div className={styles.browserDots} aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </div>
                            <span className={styles.browserUrl}>https://gmimportsgroup.com.au/</span>
                        </div>
                        <button
                            type="button"
                            className={styles.zoomTrigger}
                            onClick={() => openZoomById("hero")}
                            aria-label="Enlarge GM Imports live homepage screenshot"
                        >
                            <img
                                src={getOptimizedUrl("/images/gm-imports-web/home-hero.png")}
                                alt="GM Imports live Shopify homepage showing sugarcane packaging hero and navigation"
                            />
                            <span className={styles.zoomHintPill}>
                                <ZoomIn size={13} />
                                <span>Enlarge Screenshot</span>
                            </span>
                        </button>
                    </div>
                </div>
            </section>

            <div className={styles.content}>
                <CaseStudySummary
                    status="Shipped · Remote Client Work"
                    projectId="10"
                    projectTitle="GM Imports Australia"
                    problem="Hospitality wholesale buyers needed upfront Excl. GST carton pricing, separate quote-on-request SKUs, and online Trade Account and commercial credit applications instead of manual email/PDF onboarding."
                    role="Shopify Developer, UI/UX & Graphic Designer, Social Media Manager, Digital Marketing & SEO Specialist (Remote)."
                    constraints="Working remotely across time zones with Australian GST pricing rules, mixed priced vs custom-quote catalog SKUs, and manual credit underwriting fields."
                    keyDecision="Separated direct carton checkout from 'Price on request' quote SKUs, added persistent Excl. GST notices, and structured Trade Account and Credit Application flows into clear guided steps with shipping-address sync."
                    outcome="Live production storefront at gmimportsgroup.com.au. Historical build snapshot documented 384+ SKUs across 14 categories, verified across desktop and 390px mobile QA checks. Live product counts may vary over time."
                    contactType="project"
                    contactLabel="Discuss a Shopify project"
                    liveUrl={GM_STORE_URL}
                    liveLabel="Visit live store"
                    secondaryLiveUrl={GM_TRADE_URL}
                    secondaryLiveLabel="Open trade account page"
                    mangaHref="/manga/10/"
                />

                {/* ── 2. METRICS & B2B CHALLENGE ── */}
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionKicker}>01 · Overview &amp; Challenge</span>
                        <h2 className={styles.sectionTitle}>Built for Australian Commercial Packaging Procurement</h2>
                        <p className={styles.sectionLead}>
                            GM Imports Group (Om Mantra Pty Ltd) supplies restaurants, franchises, warehouses, and distributors across Melbourne and Australia. The Shopify storefront needed to eliminate trade friction from first visit to recurring credit orders.
                        </p>
                    </div>

                    <div className={styles.twoCol}>
                        <div className={styles.infoPanel}>
                            <h3 className={styles.infoPanelTitle}>
                                <Layers size={18} color="#7dd3fc" />
                                <span>The B2B Storefront Challenge</span>
                            </h3>
                            <ul className={styles.checkList}>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Organize 384+ carton-packed products (Sugarcane, Kraft, Bags, Coffee Cups, Gloves, Commercial Kitchen &amp; Cleaning) cleanly without overwhelming buyers.</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Support both direct online orders (with clear Excl. GST + 10% GST at checkout disclosure) and bulk custom-quote items (&ldquo;Price on request&rdquo;).</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Replace manual email/PDF onboarding for new wholesale buyers applying for Trade Accounts and commercial Credit Terms.</span>
                                </li>
                            </ul>
                        </div>

                        <div className={styles.infoPanel}>
                            <h3 className={styles.infoPanelTitle}>
                                <ShoppingBag size={18} color="#95bf47" />
                                <span>Shopify Engineering &amp; UX Solution</span>
                            </h3>
                            <ul className={styles.checkList}>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Custom Shopify Liquid layout sections featuring a persistent Excl. GST announcement bar, category megamenu, brand hubs (Foldex &amp; Zenko), and slide-out filter drawer.</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Dedicated <strong>Open Trade Account</strong> flow (3-step ABN application + 6-digit passwordless Trade Portal sign-in) and full digital <strong>Credit Application</strong>.</span>
                                </li>
                                <li>
                                    <CheckCircle2 size={16} color="#95bf47" />
                                    <span>Rigorous end-to-end UX &amp; QA verification across pricing states, AU phone/ABN form validation, billing-shipping sync, and mobile breakpoints.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                        <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <span className={styles.statValue}>384+</span>
                            <span className={styles.statLabel}>Wholesale SKUs in the historical build snapshot</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statValue}>14</span>
                            <span className={styles.statLabel}>Product categories plus Foldex &amp; Zenko brand hubs</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statValue}>3-Step</span>
                            <span className={styles.statLabel}>Guided ABN Trade Account onboarding &amp; portal flow</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statValue}>Digital</span>
                            <span className={styles.statLabel}>Online Credit Application &amp; email-code Trade Portal</span>
                        </div>
                    </div>
                </section>

                {/* ── 3. INTERACTIVE STOREFRONT SCREENS ── */}
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionKicker}>02 · Live Website Architecture</span>
                        <h2 className={styles.sectionTitle}>Explore the Developed Shopify Storefront</h2>
                        <p className={styles.sectionLead}>
                            Inspect every screen developed on gmimportsgroup.com.au — from category navigation and slide-out catalog filtering to priced vs. quote-only product flows. Click any screen to enlarge.
                        </p>
                    </div>

                    <div className={styles.tabBar} role="tablist" aria-label="GM Imports Storefront Screens">
                        {STOREFRONT_SCREENS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activeStoreTab === tab.id}
                                className={`${styles.tabBtn} ${
                                    activeStoreTab === tab.id ? styles.tabBtnActive : ""
                                }`}
                                onClick={() => setActiveStoreTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className={styles.browserFrame}>
                        <div className={styles.browserChrome}>
                            <div className={styles.browserDots} aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </div>
                            <span className={styles.browserUrl}>{activeStore.url}</span>
                        </div>
                        <button
                            type="button"
                            className={styles.zoomTrigger}
                            onClick={() => openZoomById(activeStore.id)}
                            aria-label={`Enlarge ${activeStore.title}`}
                        >
                            <img
                                src={getOptimizedUrl(activeStore.src)}
                                alt={activeStore.title}
                            />
                            <span className={styles.zoomHintPill}>
                                <ZoomIn size={13} />
                                <span>Inspect Full Screen</span>
                            </span>
                        </button>
                    </div>

                    <div className={styles.tabDescBar}>
                        <div>
                            <span className={styles.tabDescTitle}>{activeStore.title}</span>
                            <p className={styles.tabDescCopy}>{activeStore.desc}</p>
                        </div>
                        <a
                            href="https://gmimportsgroup.com.au/collections/all"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.secondaryBtn}
                        >
                            <span>Open Live Catalog</span>
                            <ExternalLink size={14} />
                        </a>
                    </div>
                </section>

                {/* ── 4. CREDIT APPLICATION DEEP DIVE ── */}
                <section className={styles.section} id="credit-application">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionKicker}>03 · Credit Application (/pages/credit-application)</span>
                        <h2 className={styles.sectionTitle}>Digital B2B Commercial Credit Application</h2>
                        <p className={styles.sectionLead}>
                            Engineered an end-to-end digital Credit Application capturing legal entity identity, ABN/Company Tax ID, billing &amp; shipping sync, credit limits, director credentials, trade references, and terms consent in one clean flow.
                        </p>
                    </div>

                    <div className={styles.workflowGrid}>
                        <div className={styles.featureStack}>
                            <div className={styles.featureBox}>
                                <h3 className={styles.featureBoxTitle}>
                                    <Building2 size={17} color="#95bf47" />
                                    <span>1. Business Identity &amp; AU Address Validation</span>
                                </h3>
                                <p className={styles.featureBoxText}>
                                    Collects Legal Business Name, Trading Name, Accounts Payable email, Company Tax ID, AU (+61) phone inputs, and Australian State/territory billing with a &ldquo;Same as billing address&rdquo; shipping toggle.
                                </p>
                                <div className={styles.fieldChips}>
                                    <span className={styles.fieldChip}>Legal Business Name</span>
                                    <span className={styles.fieldChip}>Trading Name</span>
                                    <span className={styles.fieldChip}>Company Tax ID</span>
                                    <span className={styles.fieldChip}>AU +61 Phone</span>
                                    <span className={styles.fieldChip}>Same as Billing Sync</span>
                                </div>
                            </div>

                            <div className={styles.featureBox}>
                                <h3 className={styles.featureBoxTitle}>
                                    <FileCheck2 size={17} color="#7dd3fc" />
                                    <span>2. Financial Risk, Directors &amp; Trade References</span>
                                </h3>
                                <p className={styles.featureBoxText}>
                                    Structured underwriting fields allow the GM Imports finance team to review applications without chasing incomplete PDF scans.
                                </p>
                                <div className={styles.fieldChips}>
                                    <span className={styles.fieldChip}>Requested Credit Limit (AUD)</span>
                                    <span className={styles.fieldChip}>Requested Payment Terms</span>
                                    <span className={styles.fieldChip}>Years &amp; Nature of Business</span>
                                    <span className={styles.fieldChip}>Monthly Credit Spend</span>
                                    <span className={styles.fieldChip}>Director / Owner 1</span>
                                    <span className={styles.fieldChip}>Trade Reference 1</span>
                                    <span className={styles.fieldChip}>Credit Terms Consent</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className={styles.tabBar} role="tablist" aria-label="Credit Application Screens">
                                {CREDIT_SCREENS.map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCreditTab === tab.id}
                                        className={`${styles.tabBtn} ${
                                            activeCreditTab === tab.id ? styles.tabBtnActive : ""
                                        }`}
                                        onClick={() => setActiveCreditTab(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className={styles.browserFrame}>
                                <div className={styles.browserChrome}>
                                    <div className={styles.browserDots} aria-hidden="true">
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <span className={styles.browserUrl}>{activeCredit.url}</span>
                                </div>
                                <button
                                    type="button"
                                    className={styles.zoomTrigger}
                                    onClick={() => openZoomById(activeCredit.id)}
                                    aria-label={`Enlarge ${activeCredit.title}`}
                                >
                                    <img
                                        src={getOptimizedUrl(activeCredit.src)}
                                        alt={activeCredit.title}
                                    />
                                    <span className={styles.zoomHintPill}>
                                        <ZoomIn size={13} />
                                        <span>Inspect Form Screen</span>
                                    </span>
                                </button>
                            </div>

                            <div className={styles.tabDescBar}>
                                <div>
                                    <span className={styles.tabDescTitle}>{activeCredit.title}</span>
                                    <p className={styles.tabDescCopy}>{activeCredit.desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 5. TRADE ACCOUNT & PORTAL DEEP DIVE ── */}
                <section className={styles.section} id="trade-account">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionKicker}>04 · Trade Account &amp; Portal (/pages/open-trade-account)</span>
                        <h2 className={styles.sectionTitle}>3-Step Trade Onboarding &amp; Passwordless Portal</h2>
                        <p className={styles.sectionLead}>
                            Designed the Trade Account acquisition funnel to communicate approval expectations upfront, capture Australian Business Numbers (ABN), and let approved wholesale buyers sign in with a 6-digit email OTP code.
                        </p>
                    </div>

                    <div className={styles.tabBar} role="tablist" aria-label="Trade Account Screens">
                        {TRADE_SCREENS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activeTradeTab === tab.id}
                                className={`${styles.tabBtn} ${
                                    activeTradeTab === tab.id ? styles.tabBtnActive : ""
                                }`}
                                onClick={() => setActiveTradeTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className={styles.workflowGrid}>
                        <div>
                            <div className={styles.browserFrame}>
                                <div className={styles.browserChrome}>
                                    <div className={styles.browserDots} aria-hidden="true">
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <span className={styles.browserUrl}>{activeTrade.url}</span>
                                </div>
                                <button
                                    type="button"
                                    className={styles.zoomTrigger}
                                    onClick={() => openZoomById(activeTrade.id)}
                                    aria-label={`Enlarge ${activeTrade.title}`}
                                >
                                    <img
                                        src={getOptimizedUrl(activeTrade.src)}
                                        alt={activeTrade.title}
                                    />
                                    <span className={styles.zoomHintPill}>
                                        <ZoomIn size={13} />
                                        <span>Inspect Trade Flow</span>
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className={styles.featureStack}>
                            <div className={styles.featureBox}>
                                <h3 className={styles.featureBoxTitle}>
                                    <KeyRound size={17} color="#95bf47" />
                                    <span>How Trade Onboarding Works</span>
                                </h3>
                                <p className={styles.featureBoxText}>{activeTrade.desc}</p>
                            </div>

                            <div className={styles.featureBox}>
                                <h3 className={styles.featureBoxTitle}>
                                    <ShieldCheck size={17} color="#7dd3fc" />
                                    <span>What Buyers See Before Applying</span>
                                </h3>
                                <ul className={styles.checkList}>
                                    <li>
                                        <CheckCircle2 size={15} color="#95bf47" />
                                        <span><strong>01–03 Step Clarity:</strong> Business Details → Requirements → Submit &amp; Start Trading.</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} color="#95bf47" />
                                        <span><strong>Checklist Transparency:</strong> Upfront &ldquo;What you&rsquo;ll need&rdquo; (ABN, Contact Info, Billing Address) &amp; &ldquo;What happens next&rdquo; approval timeline.</span>
                                    </li>
                                    <li>
                                        <CheckCircle2 size={15} color="#95bf47" />
                                        <span><strong>Zero-Password Portal Login:</strong> Approved buyers receive a 6-digit email verification code at /pages/trade-portal to immediately activate automatic trade pricing.</span>
                                    </li>
                                </ul>
                            </div>

                            <a
                                href="https://gmimportsgroup.com.au/pages/open-trade-account"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.livePrimaryBtn}
                            >
                                <span>Inspect Live Trade Account Page</span>
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>
                </section>

                {/* ── 6. QA TESTING & UX TESTING MATRIX ── */}
                <section className={styles.section} id="qa-testing">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionKicker}>05 · Quality Assurance &amp; Usability Testing</span>
                        <h2 className={styles.sectionTitle}>End-to-End QA &amp; UX Verification Log</h2>
                        <p className={styles.sectionLead}>
                            Beyond visual design and Shopify implementation, I conducted hands-on QA testing and UX validation across real catalog edge cases, Australian B2B compliance disclosures, and desktop/mobile breakpoints.
                        </p>
                    </div>

                    <div className={styles.qaGrid}>
                        {QA_TEST_CASES.map((tc) => (
                            <div key={tc.title} className={styles.qaCard}>
                                <div className={styles.qaCardHead}>
                                    <span className={styles.qaCategory}>
                                        <SlidersHorizontal size={14} />
                                        <span>{tc.category}</span>
                                    </span>
                                    <span className={styles.qaStatus}>{tc.status}</span>
                                </div>
                                <h3 className={styles.qaTitle}>{tc.title}</h3>
                                <p className={styles.qaDesc}>{tc.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.mobileSplitGrid}>
                        {[
                            STOREFRONT_SCREENS[2],
                            CREDIT_SCREENS[0],
                            TRADE_SCREENS[2],
                        ].map((item) => (
                            <div key={item.id} className={styles.miniScreenCard}>
                                <button
                                    type="button"
                                    className={styles.miniScreenImgBtn}
                                    onClick={() => openZoomById(item.id)}
                                    aria-label={`Open full preview of ${item.title}`}
                                >
                                    <img
                                        src={getOptimizedUrl(item.src, { thumbnail: true })}
                                        alt={item.title}
                                    />
                                </button>
                                <span className={styles.miniScreenLabel}>
                                    {item.label} — {item.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
                <CaseStudyClosingNotes
                    projectId="10"
                    projectTitle="GM Imports Australia"
                    contactType="project"
                    contactLabel="Discuss a Shopify project"
                    tradeoff="Chose a clean, structured B2B catalogue with explicit Excl. GST notices and manual-review credit applications over heavy decorative animations or instant automated credit approval, so buyers always understood pricing rules and underwriting expectations."
                    evidence="Screenshots capture the live storefront, filter drawer showing the historical 384 in-stock SKU snapshot, priced vs quote-only PDPs, blank public Trade Account and Credit Application forms, and 390px mobile layout. No private customer or credit records are published."
                    learned="In B2B eCommerce, trust comes from operational clarity — stating GST rules, pack quantities, quote states, and approval steps directly where buyers make decisions prevents broken checkout expectations."
                />
            </div>

            {/* ── Screenshot Zoom Lightbox ── */}
            {zoomIndex !== null &&
                ALL_GALLERY_ITEMS[zoomIndex] &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        className={styles.zoomOverlay}
                        onClick={() => setZoomIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label="GM Imports screenshot lightbox"
                    >
                        <div className={styles.zoomDialog} onClick={(e) => e.stopPropagation()}>
                            <div className={styles.zoomBar}>
                                <span className={styles.zoomTitle}>
                                    {ALL_GALLERY_ITEMS[zoomIndex].title} ({zoomIndex + 1} / {ALL_GALLERY_ITEMS.length})
                                </span>
                                <button
                                    type="button"
                                    className={styles.zoomClose}
                                    onClick={() => setZoomIndex(null)}
                                    aria-label="Close screenshot preview"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <div className={styles.zoomViewport}>
                                <button
                                    type="button"
                                    className={`${styles.zoomNavBtn} ${styles.zoomPrev}`}
                                    onClick={() =>
                                        setZoomIndex(
                                            (i) => (i - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length
                                        )
                                    }
                                    aria-label="Previous screenshot"
                                >
                                    <ChevronLeft size={22} />
                                </button>

                                <img
                                    src={getOptimizedUrl(ALL_GALLERY_ITEMS[zoomIndex].src)}
                                    alt={ALL_GALLERY_ITEMS[zoomIndex].title}
                                />

                                <button
                                    type="button"
                                    className={`${styles.zoomNavBtn} ${styles.zoomNext}`}
                                    onClick={() =>
                                        setZoomIndex((i) => (i + 1) % ALL_GALLERY_ITEMS.length)
                                    }
                                    aria-label="Next screenshot"
                                >
                                    <ChevronRight size={22} />
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
}
