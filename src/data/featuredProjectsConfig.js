/**
 * Enriched presentation & preview data for Home Section 2 ("UI/UX Case Studies")
 * backed strictly by assets and copy from src/data/projects.json and
 * src/components/work/*CaseStudy.jsx.
 */

export const uiuxFilterTabs = [
  { id: "all", label: "All Projects" },
  { id: "saas", label: "Shopify, SaaS & Web" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "concepts", label: "Product Concepts" },
];

export const featuredProjectMeta = {
  10: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "SHOPIFY B2B · UX & QA",
    role: "Shopify Developer, UI/UX Designer & QA Tester",
    domain: "gmimportsgroup.com.au",
    liveUrl: "https://gmimportsgroup.com.au/",
    liveLabel: "LIVE SHOPIFY STORE",
    accentColor: "#95BF47",
    backdrop: "linear-gradient(145deg, #0b1628 0%, #152b48 100%)",
    visualMode: "browser",
    summary:
      "End-to-end B2B Shopify store designed, developed, and UX/QA-tested for GM Imports Australia — 384+ SKUs across 14 categories with Trade Account onboarding and digital Credit Application.",
    challenge:
      "Australian hospitality buyers needed instant Excl. GST bulk pricing, quote-on-request SKUs, structured Trade Account registration, and paperless commercial Credit Applications without PDF friction.",
    solution:
      "Engineered a high-trust Shopify B2B storefront with drawer filtering across 384 SKUs, split direct-buy vs Request-a-Quote PDPs, a 3-step Trade Account funnel + OTP Portal, and full Credit Application QA.",
    highlights: ["Shopify B2B Dev", "Credit App & Trade", "UX & QA Testing"],
    slides: [
      {
        label: "Shopify Storefront Hero & Excl. GST Navigation",
        src: "/images/gm-imports-web/home-hero.png",
        objectPosition: "top center",
      },
      {
        label: "Category Carousel · Sugarcane, Kraft & Bags",
        src: "/images/gm-imports-web/home-categories.png",
        objectPosition: "top center",
      },
      {
        label: "384-SKU Bulk Catalog Grid (Carton & Pack Units)",
        src: "/images/gm-imports-web/catalog-grid.png",
        objectPosition: "top center",
      },
      {
        label: "Slide-Out Filter Drawer (Stock & Price Range)",
        src: "/images/gm-imports-web/catalog-filters.png",
        objectPosition: "top center",
      },
      {
        label: "Priced B2B Product Page ($94.05 Excl. GST)",
        src: "/images/gm-imports-web/product-priced.png",
        objectPosition: "top center",
      },
      {
        label: "Quote-Only Product Flow (Price on Request)",
        src: "/images/gm-imports-web/product-quote.png",
        objectPosition: "top center",
      },
      {
        label: "Credit Application · Business, ABN & Limit Request",
        src: "/images/gm-imports-web/credit-application-top.png",
        objectPosition: "top center",
      },
      {
        label: "Credit Application · Director, Trade Refs & Terms",
        src: "/images/gm-imports-web/credit-application-refs.png",
        objectPosition: "top center",
      },
      {
        label: "Open Trade Account · 3-Step ABN Onboarding",
        src: "/images/gm-imports-web/trade-account-flow.png",
        objectPosition: "top center",
      },
      {
        label: "Passwordless Trade Portal · 6-Digit Email Code",
        src: "/images/gm-imports-web/trade-portal-login.png",
        objectPosition: "top center",
      },
    ],
  },
  8: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "UX CASE STUDY",
    role: "Product Designer · Mobile + Web SaaS",
    domain: "campusbites.app",
    accentColor: "#FF7A00",
    backdrop: "linear-gradient(145deg, #121826 0%, #1c2436 100%)",
    visualMode: "browser",
    summary:
      "Real-time campus food ordering ecosystem eliminating counter crowds and wait times across student, vendor & admin dashboards.",
    challenge:
      "Peak canteen rush hours caused long counter queues, uncoordinated order tracking, and manual stock mistakes for food court vendors.",
    solution:
      "Designed a live order Kanban workflow, instant out-of-stock menu toggles, digital token alerts, and real-time store analytics.",
    highlights: ["Queue Elimination", "Live Kanban", "Store & Admin SaaS"],
    slides: [
      {
        label: "Store Dashboard · Live Revenue & Orders",
        src: "/images/campusbites/Store Dashboard.png",
        objectPosition: "top center",
      },
      {
        label: "Dark Portal Sign-In",
        src: "/images/campusbites/Admin & Store Login.png",
        objectPosition: "center center",
      },
      {
        label: "Live Order Queue Manager",
        src: "/images/campusbites/Store Order.png",
        objectPosition: "top center",
      },
      {
        label: "Instant Menu Availability Toggle",
        src: "/images/campusbites/Menu Store Dashboard.png",
        objectPosition: "top center",
      },
      {
        label: "Revenue Trends & Peak Hours Heatmap",
        src: "/images/campusbites/Analytics Store Dashboard.png",
        objectPosition: "top center",
      },
      {
        label: "Multi-Store Admin Overview",
        src: "/images/campusbites/Admin Dashboard.png",
        objectPosition: "top center",
      },
    ],
  },
  2: {
    group: "mobile",
    isFlagship: true,
    categoryLabel: "UX CASE STUDY",
    role: "Product Designer · Android Mobility App",
    domain: "Myrik EV",
    accentColor: "#FF3B5C",
    backdrop: "linear-gradient(145deg, #111827 0%, #1d2638 100%)",
    visualMode: "phones",
    summary:
      "End-to-end EV ride-hailing and hyperlocal parcel delivery app designed for first-time commuters across Tier 2–4 Bharat towns.",
    challenge:
      "First-time riders in smaller cities struggled with unfamiliar map-first booking apps, opaque pricing, and unmetered transport.",
    solution:
      "Created familiar card-based booking (Shared vs. Private), coin-based loyalty transparency, live driver tracking, and shared-fleet parcel delivery.",
    highlights: ["Tier 2–4 Mobility", "Shared vs Private", "Ride + Parcel Fleet"],
    slides: [
      {
        label: "Home Map & Fare Clarity",
        src: "/images/myrik/screens/home.png",
        secondarySrc: "/images/myrik/screens/booking.png",
      },
      {
        label: "Live Match & Driver Tracking",
        src: "/images/myrik/screens/searching.png",
        secondarySrc: "/images/myrik/screens/tracking.png",
      },
      {
        label: "Hyperlocal Parcel Delivery",
        src: "/images/myrik/screens/delivery_welcome.png",
        secondarySrc: "/images/myrik/screens/delivery_tracking.png",
      },
    ],
  },
  1: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "UI/UX & CRO",
    role: "Lead UX & CRO Expert · B2B SaaS",
    domain: "adtsolution.com",
    accentColor: "#F59E0B",
    backdrop: "linear-gradient(145deg, #161822 0%, #24201c 100%)",
    visualMode: "browser",
    summary:
      "Landing page UX & conversion optimization turning dense global HR, EOR & payroll copy into an outcome-driven B2B funnel.",
    challenge:
      "Directors of HR bounced within 10 seconds due to dense copy blocks, scattered CTAs, and missing product visibility.",
    solution:
      "Reframed the storefront around clear outcome hierarchy, scannable Payroll/EOR/Immigration UI previews, and decisive Book-a-Demo flows.",
    highlights: ["CRO Funnel Strategy", "Global Payroll UI", "50+ Countries UX"],
    slides: [
      {
        label: "Homepage Hero & Trust Proof",
        src: "/images/ADT/Home.jpg",
        objectPosition: "top center",
      },
      {
        label: "Global Payroll Engine Showcase",
        src: "/images/ADT/Payroll.jpg",
        objectPosition: "top center",
      },
      {
        label: "Employer of Record (48h Hiring)",
        src: "/images/ADT/EOR.jpg",
        objectPosition: "top center",
      },
      {
        label: "End-to-End Immigration Flow",
        src: "/images/ADT/Immigration.jpg",
        objectPosition: "top center",
      },
      {
        label: "Outcome-Driven Pricing Tables",
        src: "/images/ADT/Pricing.jpg",
        objectPosition: "top center",
      },
    ],
  },
  7: {
    group: "mobile",
    isFlagship: true,
    categoryLabel: "MOBILE APP",
    role: "Product Designer · Android & iOS",
    domain: "WORQ Social",
    accentColor: "#6C8CFF",
    backdrop: "linear-gradient(145deg, #13152a 0%, #1d2142 100%)",
    visualMode: "phones",
    summary:
      "Social freelance network uniting visual project feeds, verified creator networking, smart scheduling & an in-app fintech wallet.",
    challenge:
      "Freelancers juggled separate platforms for showcasing work, networking, booking clients, and managing milestone payouts.",
    solution:
      "Built a single mobile loop connecting Discover -> Connect -> Hire -> Get Paid with story-led creator discovery and transparent escrow.",
    highlights: ["Social Marketplace", "Creator Profiles", "In-App Wallet"],
    slides: [
      {
        label: "Discovery Feed & Creator Network",
        src: "/images/worq/Feed_or_Landing_screen.jpeg",
        secondarySrc: "/images/worq/Networking_profiles_.jpeg",
      },
      {
        label: "Fintech Wallet & Booking Flow",
        src: "/images/worq/Wallet.jpeg",
        secondarySrc: "/images/worq/Schedule_Booking.jpeg",
      },
    ],
  },
  3: {
    group: "mobile",
    isFlagship: true,
    categoryLabel: "SUPER APP",
    role: "Lead Product Designer · Consumer App",
    domain: "Bhaiyaa App",
    accentColor: "#F97316",
    backdrop: "linear-gradient(145deg, #1d1712 0%, #2b2116 100%)",
    visualMode: "poster",
    summary:
      "High-trust hyperlocal buyer super app integrating groceries, food delivery, local rides & wholesale ordering for Tier 2–3 India.",
    challenge:
      "Regional buyers hesitated on metro-centric apps due to checkout anxiety and lack of transparent local store discovery.",
    solution:
      "Designed warm neighborhood store cards, one-tap Retail/Wholesale mode switching, and clear upfront savings badges.",
    highlights: ["Retail + Wholesale", "Hyperlocal Trust", "4-Month E2E UX"],
    slides: [
      {
        label: "Bhaiyaa Multi-Service Hub Overview",
        src: "/images/projects/bhaiyaa.png",
        objectPosition: "center 65%",
      },
      {
        label: "Local Healthcare & Essentials",
        src: "/images/bhaiyaa/new_screen_1.jpg",
        secondarySrc: "/images/bhaiyaa/new_screen_3.jpg",
        mode: "phones",
      },
    ],
  },
  9: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "WEB REDESIGN",
    role: "Product & UI Designer · SaaS + System",
    domain: "basecamp.com/redesign",
    accentColor: "#34C759",
    backdrop: "linear-gradient(145deg, #12171b 0%, #1a242c 100%)",
    visualMode: "browser",
    liveUrl: "https://melodic-mousse-f64c4a.netlify.app/",
    summary:
      "Dark-mode SaaS homepage & modular design system reimagining team message boards, schedules, to-dos & real-time Campfire chat.",
    challenge:
      "Basecamp's legacy marketing page relied on heavy prose rather than showing live product value to modern remote teams.",
    solution:
      "Crafted a scannable interactive product overview backed by a documented design system and deployed live prototype.",
    highlights: ["Live Prototype", "Design System", "Dark Workspace UI"],
    slides: [
      {
        label: "Redesigned Workspace Overview",
        src: "/images/basecamp/hero.webp",
        objectPosition: "top center",
      },
      {
        label: "Real-Time Campfire Chat Module",
        src: "/images/basecamp/feature-campfire-chat.png",
        objectPosition: "center center",
      },
      {
        label: "Async Message Board",
        src: "/images/basecamp/feature-message-board.png",
        objectPosition: "center center",
      },
      {
        label: "Team Schedule & Milestones",
        src: "/images/basecamp/feature-schedule.png",
        objectPosition: "center center",
      },
      {
        label: "Structured To-Do Tracking",
        src: "/images/basecamp/feature-todo-list.png",
        objectPosition: "center center",
      },
    ],
  },
  4: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "PRODUCT DESIGN",
    role: "Product & App Designer · Hardware UI",
    domain: "behance.net",
    accentColor: "#A855F7",
    backdrop: "linear-gradient(145deg, #161024 0%, #24183a 100%)",
    visualMode: "poster",
    summary:
      "Carbon-fiber smart guitar concept with an integrated onboard touchscreen and mobile companion app for live tuning, pedals & EQ.",
    challenge:
      "Performing guitarists depend on bulky floor pedalboards and separate tuners to dial in tones on stage.",
    solution:
      "Integrated a flush neck/body touch deck synced with an OLED dark-mode iOS app for instant tuning, virtual pedals & equalizer presets.",
    highlights: ["Smart Instrument", "iOS Audio App", "Onboard Touch UI"],
    slides: [
      {
        label: "Apex Smart Guitar & Companion App",
        src: "/images/projects/guitar.png",
        objectPosition: "center center",
      },
    ],
  },
  5: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "WEARABLE IOT",
    role: "Product & UI Designer · Pet Health",
    domain: "behance.net",
    accentColor: "#32ADE6",
    backdrop: "linear-gradient(145deg, #121d2b 0%, #1d2c3f 100%)",
    visualMode: "poster",
    summary:
      "Connected smart pet collar & mobile companion app combining ambient LED health alerts, GPS tracking & live vitals charts.",
    challenge:
      "Pet owners lack real-time visibility into heart rate anomalies, activity drops, and outdoor location during walks.",
    solution:
      "Paired a glowing status-display collar with an approachable health timeline, safe-zone geofencing, and vet-ready vitals logs.",
    highlights: ["Pet Health IoT", "Live Vitals UI", "GPS Safe Zones"],
    slides: [
      {
        label: "Smart Pet Collar & Companion UI",
        src: "/images/projects/wearables.png",
        objectPosition: "center center",
      },
    ],
  },
  6: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "MOBILE & AR",
    role: "UI/UX Designer · Civic Experience",
    domain: "behance.net",
    accentColor: "#22C55E",
    backdrop: "linear-gradient(145deg, #111d15 0%, #182b1e 100%)",
    visualMode: "poster",
    summary:
      "Interactive wildlife sanctuary companion app for Dehradun Zoo (Malsi Deer Park) with illustrated trail maps, AR guidance & tickets.",
    challenge:
      "Park visitors faced confusing paper signage, long entry ticket queues, and sparse educational facts near enclosures.",
    solution:
      "Designed a warm forest-toned mobile guide combining illustrated map pins, AR trail wayfinding, animal info cards & quick booking.",
    highlights: ["AR Trail Guide", "Interactive Map", "Digital Ticketing"],
    slides: [
      {
        label: "Dehradun Zoo Mobile & AR System",
        src: "/images/projects/zoo.png",
        objectPosition: "center center",
      },
    ],
  },
};

/**
 * Merges projects.json records with enriched presentation metadata,
 * preserving display priority: flagship UX case studies first.
 */
export function buildEnrichedProjects(rawProjects) {
  const priorityOrder = [10, 8, 2, 1, 7, 3, 9, 4, 5, 6];
  const published = Array.isArray(rawProjects)
    ? rawProjects.filter((p) => p.status === "Published")
    : [];

  const sorted = [...published].sort((a, b) => {
    const idxA = priorityOrder.indexOf(a.id);
    const idxB = priorityOrder.indexOf(b.id);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
  });

  return sorted.map((project, index) => {
    const meta = featuredProjectMeta[project.id] || {
      group: "concepts",
      isFlagship: false,
      categoryLabel: (project.category || "PROJECT").toUpperCase(),
      role: project.category || "Product Designer",
      domain: "Case Study",
      accentColor: "#007AFF",
      backdrop: "linear-gradient(145deg, #141720 0%, #1e2432 100%)",
      visualMode: "poster",
      summary: `${project.category} case study showcasing design thinking and interface craft.`,
      challenge: "",
      solution: "",
      highlights: [project.category].filter(Boolean),
      slides: [{ label: project.title, src: project.image, objectPosition: "center" }],
    };

    const hasFullCaseStudy = [10, 1, 2, 3, 7, 8, 9].includes(project.id);

    return {
      ...project,
      ...meta,
      orderIndex: index,
      caseStudyHref: hasFullCaseStudy ? `/work/${project.id}` : project.link || `/work/${project.id}`,
      isExternalCaseStudy: !hasFullCaseStudy && Boolean(project.link),
      mangaHref: `/manga/${project.id}`,
    };
  });
}
