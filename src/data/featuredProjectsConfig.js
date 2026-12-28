/**
 * Single source of truth for featured projects on the Home page,
 * /product-designer/, /shopify-developer/, and /work/uiux/.
 *
 * Every role, status, and scope claim is aligned with src/data/experience.json
 * and verified workspace records.
 */

export const SELECTED_HOME_PROJECT_IDS = [10, 8, 2, 1];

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
    categoryLabel: "SHOPIFY B2B · LIVE CLIENT WORK",
    statusBadge: "Shipped · Remote Client",
    headline: "Bringing wholesale ordering and trade applications online",
    role: "Shopify Dev, UI/UX & Graphic Designer, Social Media & SEO (Remote)",
    contribution: "Storefront build, Excl. GST & quote-mode UX, Trade & Credit flows, SEO, @gmimportsau social reels, digital marketing & packaging/catalogue graphics",
    problem: "Wholesale buyers needed clear carton pricing, quote-on-request SKUs, and online Trade Account and credit applications instead of manual PDF/email onboarding.",
    domain: "gmimportsgroup.com.au",
    liveUrl: "https://gmimportsgroup.com.au/",
    tradeUrl: "https://gmimportsgroup.com.au/pages/open-trade-account",
    creditUrl: "https://gmimportsgroup.com.au/pages/credit-application",
    liveLabel: "Visit live store",
    accentColor: "#95BF47",
    backdrop: "linear-gradient(145deg, #0b1628 0%, #152b48 100%)",
    visualMode: "browser",
    cardScreenshot: "/images/gm-imports-web/home-hero.png",
    cardAlt: "GM Imports Australia Shopify wholesale storefront hero with Excl. GST bar and trade CTA",
    summary:
      "I built a Shopify storefront where wholesale buyers can order by the carton, request a quote or apply for a trade account.",
    challenge:
      "Australian hospitality buyers needed upfront Excl. GST carton pricing, quote-on-request SKUs, structured Trade Account registration, and paperless credit applications without PDF back-and-forth.",
    solution:
      "Built a B2B Shopify storefront with slide-out availability and price filters, split priced vs Request-a-Quote product pages, a 3-step ABN Trade Account flow with OTP portal login, and a structured digital Credit Application.",
    highlights: ["Shopify B2B", "SEO & Digital Marketing", "Graphics & Social Media"],
    slides: [
      { label: "Storefront Hero & Excl. GST Header", src: "/images/gm-imports-web/home-hero.png", objectPosition: "top center" },
      { label: "Category Carousel", src: "/images/gm-imports-web/home-categories.png", objectPosition: "top center" },
      { label: "Wholesale Catalog Grid", src: "/images/gm-imports-web/catalog-grid.png", objectPosition: "top center" },
      { label: "Filter Drawer (384 In-Stock Snapshot)", src: "/images/gm-imports-web/catalog-filters.png", objectPosition: "top center" },
      { label: "Priced Product Page (Excl. GST)", src: "/images/gm-imports-web/product-priced.png", objectPosition: "top center" },
      { label: "Quote-Only Product Flow", src: "/images/gm-imports-web/product-quote.png", objectPosition: "top center" },
      { label: "Digital Credit Application", src: "/images/gm-imports-web/credit-application-top.png", objectPosition: "top center" },
      { label: "Directors & Trade References", src: "/images/gm-imports-web/credit-application-refs.png", objectPosition: "top center" },
      { label: "3-Step Trade Account Flow", src: "/images/gm-imports-web/trade-account-flow.png", objectPosition: "top center" },
      { label: "Passwordless Trade Portal Login", src: "/images/gm-imports-web/trade-portal-login.png", objectPosition: "top center" },
    ],
  },
  8: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "PRODUCT DESIGN · PROTOTYPE",
    statusBadge: "Case Study · Prototype",
    headline: "Coordinating student orders, kitchen queues and pickups",
    role: "Product Designer (Student App, Store & Admin Dashboards)",
    contribution: "End-to-end UX flows, live kitchen queue board, menu stock toggles, OTP pickup & admin console",
    problem: "Peak campus lunch rushes created crowded counters, manual order shout-outs, and abandoned unpaid tickets across student food courts.",
    domain: "campus-bites-case-study",
    accentColor: "#FF7A00",
    backdrop: "linear-gradient(145deg, #121826 0%, #1c2436 100%)",
    visualMode: "browser",
    cardScreenshot: "/images/campusbites/Store Dashboard.png",
    cardAlt: "Campus Bites store dashboard showing live order queue, prep times, and revenue metrics",
    summary:
      "A multi-role campus food ordering system connecting students, food court kitchens and campus administrators through prepaid orders, live status queues and OTP pickup tokens.",
    challenge:
      "Peak canteen rush hours caused long counter queues, uncoordinated order tracking, and manual stock mistakes for food court vendors.",
    solution:
      "Designed a live order Kanban workflow, instant out-of-stock menu toggles, digital token alerts, and real-time store analytics — plus failure-state handling for payment drops and mid-rush closures.",
    highlights: ["Multi-Role SaaS", "Kitchen Kanban", "OTP Pickup"],
    slides: [
      { label: "Store Dashboard", src: "/images/campusbites/Store Dashboard.png", objectPosition: "top center" },
      { label: "Live Order Queue", src: "/images/campusbites/Store Order.png", objectPosition: "top center" },
      { label: "Menu Availability Toggle", src: "/images/campusbites/Menu Store Dashboard.png", objectPosition: "top center" },
      { label: "Store Analytics", src: "/images/campusbites/Analytics Store Dashboard.png", objectPosition: "top center" },
      { label: "Admin Console", src: "/images/campusbites/Admin Dashboard.png", objectPosition: "top center" },
    ],
  },
  2: {
    group: "mobile",
    isFlagship: true,
    categoryLabel: "MOBILE UX · INTERNSHIP",
    statusBadge: "Internship · Apr–Jun 2024",
    headline: "Helping first-time riders see fares before booking",
    role: "UI/UX Designer Intern (Apr 2024 – Jun 2024)",
    contribution: "User research, wireframing, prototyping, responsive UI, usability testing & pre-permission flow",
    problem: "First-time commuters in smaller Indian towns struggled with unfamiliar ride-hailing maps, unclear location permissions, and uncertainty around fares before booking.",
    domain: "Myrik EV",
    accentColor: "#FF3B5C",
    backdrop: "linear-gradient(145deg, #111827 0%, #1d2638 100%)",
    visualMode: "phones",
    cardScreenshot: "/images/myrik/screens/booking.png",
    cardAlt: "Myrik mobile booking screen displaying shared and private EV ride options with upfront fares",
    summary:
      "Mobile EV ride-hailing and local parcel delivery flows designed during my UI/UX internship at Myrik — focused on clear upfront fares, phone-only login, and context before location prompts.",
    challenge:
      "First-time riders hesitated at uncontextualised permission prompts and dense fare tables while relying on informal, unmetered transport.",
    solution:
      "Created a guided pre-permission screen, card-based booking comparing Shared vs Private options upfront, clear driver matching states, and a companion parcel flow.",
    highlights: ["Internship", "Mobile Flows", "Usability Testing"],
    slides: [
      { label: "Home & Booking Clarity", src: "/images/myrik/screens/home.png", secondarySrc: "/images/myrik/screens/booking.png" },
      { label: "Live Match & Tracking", src: "/images/myrik/screens/searching.png", secondarySrc: "/images/myrik/screens/tracking.png" },
      { label: "Local Parcel Delivery", src: "/images/myrik/screens/delivery_welcome.png", secondarySrc: "/images/myrik/screens/delivery_tracking.png" },
    ],
  },
  1: {
    group: "saas",
    isFlagship: true,
    categoryLabel: "B2B SAAS · INTERNSHIP REDESIGN",
    statusBadge: "Internship · Redesign Proposal",
    headline: "Making payroll services easier to compare before a demo",
    role: "UI/UX Designer Intern · OpenDhi (Aug 2025 – Dec 2025)",
    contribution: "Fold-by-fold website redesign, tax calculator & table layout, competitor benchmark (Multiplier, Skuad), RICE backlog",
    problem: "HR and finance buyers had to wade through dense text walls and competing CTAs without clear product visuals or scannable service comparisons before booking a demo.",
    domain: "ADT Solution",
    accentColor: "#F59E0B",
    backdrop: "linear-gradient(145deg, #161822 0%, #24201c 100%)",
    visualMode: "browser",
    cardScreenshot: "/images/ADT/Payroll.jpg",
    cardAlt: "ADT Solution global payroll comparison and website redesign preview",
    summary:
      "Fold-by-fold B2B SaaS website redesign created during my OpenDhi internship — restructuring Global Payroll, EOR, Immigration, pricing tables, and demo CTAs after benchmarking Multiplier and Skuad.",
    challenge:
      "Prospective B2B buyers couldn't quickly verify product scope, compliance coverage, or service differences across dense text-heavy pages.",
    solution:
      "Re-architected navigation by solution, paired benefit copy with interface previews for Payroll/EOR/Immigration, restructured pricing & tax tables, and prioritized a clear demo path.",
    highlights: ["B2B SaaS", "Competitor Audit", "Pricing & Tax Tables"],
    slides: [
      { label: "Homepage Hero Redesign", src: "/images/ADT/Home.jpg", objectPosition: "top center" },
      { label: "Global Payroll View", src: "/images/ADT/Payroll.jpg", objectPosition: "top center" },
      { label: "Employer of Record View", src: "/images/ADT/EOR.jpg", objectPosition: "top center" },
      { label: "Immigration Flow", src: "/images/ADT/Immigration.jpg", objectPosition: "top center" },
      { label: "Pricing & Tax Table Redesign", src: "/images/ADT/Pricing.jpg", objectPosition: "top center" },
    ],
  },
  3: {
    group: "mobile",
    isFlagship: false,
    categoryLabel: "SUPER APP · INTERNSHIP",
    statusBadge: "Internship · Aug–Dec 2025",
    headline: "Refining Food, Mart, Events and Services flows with a stronger design system",
    role: "UI/UX Designer Intern · OpenDhi (Aug 2025 – Dec 2025)",
    contribution: "UI refinements across Food, Mart, Events & Services; Figma tokens/components; AE → Lottie/Rive loader & micro-animations",
    problem: "Multiple hyperlocal service modules needed cohesive UI states, clearer navigation buckets, and smoother developer handoff across a single Figma system.",
    domain: "Bhaiyaa App",
    accentColor: "#F97316",
    backdrop: "linear-gradient(145deg, #1d1712 0%, #2b2116 100%)",
    visualMode: "poster",
    cardScreenshot: "/images/projects/bhaiyaa.png",
    cardAlt: "Bhaiyaa Super App screens across Food, Mart, Events and Services modules",
    summary:
      "UI refinements, Figma design system improvements (tokens, components, states), and branded Lottie/Rive motion assets delivered during my OpenDhi internship.",
    challenge:
      "Scaling consistent visual patterns and handoff states across Food, Mart, Events, and Services modules.",
    solution:
      "Tightened component states and tokens in Figma, refined key screens, and created lightweight motion assets aligned with product guidelines.",
    highlights: ["Design System", "Lottie / Rive", "Module UI"],
    slides: [
      { label: "Bhaiyaa Multi-Service Overview", src: "/images/projects/bhaiyaa.png", objectPosition: "center 65%" },
      { label: "Refined App Screens", src: "/images/bhaiyaa/new_screen_1.jpg", secondarySrc: "/images/bhaiyaa/new_screen_3.jpg", mode: "phones" },
    ],
  },
  7: {
    group: "mobile",
    isFlagship: false,
    categoryLabel: "MOBILE APP · CONCEPT",
    statusBadge: "Concept · Case Study",
    headline: "Combining freelance discovery, scheduling and wallet flows",
    role: "Product Designer (Concept Project)",
    contribution: "Information architecture, user journeys, swipe discovery, booking & escrow-style wallet screens",
    problem: "Freelancers often split portfolio display, client messaging, scheduling, and payment tracking across several unrelated tools.",
    domain: "WORQ Concept",
    accentColor: "#6C8CFF",
    backdrop: "linear-gradient(145deg, #13152a 0%, #1d2142 100%)",
    visualMode: "phones",
    cardScreenshot: "/images/worq/Feed_or_Landing_screen.jpeg",
    cardAlt: "WORQ concept mobile app discovery feed and networking screens",
    summary:
      "Concept social freelance marketplace uniting visual project feeds, creator profiles, calendar booking, and a milestone wallet.",
    challenge:
      "Design a single mobile loop connecting discovery, hiring, and payout transparency.",
    solution:
      "Mapped 10 core modules spanning onboarding, feed, swipe networking, chat, booking, and wallet states.",
    highlights: ["Concept", "IA & Flows", "Mobile UI"],
    slides: [
      { label: "Discovery Feed & Networking", src: "/images/worq/Feed_or_Landing_screen.jpeg", secondarySrc: "/images/worq/Networking_profiles_.jpeg" },
      { label: "Wallet & Booking Flow", src: "/images/worq/Wallet.jpeg", secondarySrc: "/images/worq/Schedule_Booking.jpeg" },
    ],
  },
  9: {
    group: "saas",
    isFlagship: false,
    categoryLabel: "WEB REDESIGN · ASSIGNMENT",
    statusBadge: "Assignment · Live Prototype",
    headline: "Turning a text-heavy SaaS homepage into interactive product previews",
    role: "UI/UX Designer & Frontend Developer (Assignment)",
    contribution: "Homepage redesign, React/Vite prototype, live design system page, WCAG contrast checks",
    problem: "The original marketing layout relied on heavy copy blocks that made it harder to scan what the workspace product actually looks like.",
    domain: "basecamp-redesign",
    accentColor: "#34C759",
    backdrop: "linear-gradient(145deg, #12171b 0%, #1a242c 100%)",
    visualMode: "browser",
    cardScreenshot: "/images/basecamp/hero.webp",
    cardAlt: "Basecamp homepage redesign live React prototype screenshot",
    liveUrl: "https://melodic-mousse-f64c4a.netlify.app/",
    liveLabel: "Open live prototype",
    summary:
      "UI/UX design assignment for Envizn Labs — a live React prototype reimagining Basecamp's homepage with a bento feature grid, interactive previews, and a documented design system.",
    challenge:
      "Modernize a text-heavy SaaS homepage while keeping readability and accessibility clear.",
    solution:
      "Built an interactive React + Vite prototype with animated feature mockups and a standalone design system page verifying WCAG AA/AAA text contrast.",
    highlights: ["Live Prototype", "Design System", "WCAG Checked"],
    slides: [
      { label: "Redesigned Hero Overview", src: "/images/basecamp/hero.webp", objectPosition: "top center" },
      { label: "Campfire Chat Module", src: "/images/basecamp/feature-campfire-chat.png", objectPosition: "center center" },
      { label: "Message Board", src: "/images/basecamp/feature-message-board.png", objectPosition: "center center" },
    ],
  },
  4: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "PRODUCT CONCEPT",
    statusBadge: "Concept · Behance",
    headline: "Smart guitar onboard touchscreen & companion app",
    role: "Product & UI Designer (Concept)",
    contribution: "Hardware UI layout, mobile tuner/pedal companion screens",
    problem: "Performing guitarists carry bulky pedalboards and separate tuners to tweak tones on stage.",
    domain: "behance.net",
    accentColor: "#A855F7",
    backdrop: "linear-gradient(145deg, #161024 0%, #24183a 100%)",
    visualMode: "poster",
    cardScreenshot: "/images/projects/guitar.png",
    cardAlt: "Futuristic smart guitar concept and companion mobile app",
    summary:
      "Carbon-fiber smart guitar concept with an integrated touch surface and mobile companion app for tuning, pedals, and EQ presets.",
    highlights: ["Concept", "Hardware UI", "Mobile App"],
    slides: [{ label: "Smart Guitar Concept", src: "/images/projects/guitar.png", objectPosition: "center center" }],
  },
  5: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "IOT CONCEPT",
    statusBadge: "Concept · Behance",
    headline: "Connected pet collar & health monitoring companion app",
    role: "Product & UI Designer (Concept)",
    contribution: "Collar alert concept, GPS safe-zone & vitals timeline UI",
    problem: "Pet owners have limited real-time visibility into activity drops and walk location.",
    domain: "behance.net",
    accentColor: "#32ADE6",
    backdrop: "linear-gradient(145deg, #121d2b 0%, #1d2c3f 100%)",
    visualMode: "poster",
    cardScreenshot: "/images/projects/wearables.png",
    cardAlt: "Smart pet collar wearable concept and mobile companion UI",
    summary:
      "Smart pet collar concept combining ambient LED status alerts with a mobile vitals timeline and GPS safe-zone map.",
    highlights: ["Concept", "IoT UI", "Mobile App"],
    slides: [{ label: "Pet Collar Concept", src: "/images/projects/wearables.png", objectPosition: "center center" }],
  },
  6: {
    group: "concepts",
    isFlagship: false,
    categoryLabel: "WEB & AR CONCEPT",
    statusBadge: "Concept · Behance",
    headline: "Dehradun Zoo visitor guide & illustrated trail map",
    role: "UI/UX Designer (Concept)",
    contribution: "Illustrated map pins, animal info cards & booking flow concept",
    problem: "Visitors face confusing paper signage and limited enclosure context inside large parks.",
    domain: "behance.net",
    accentColor: "#22C55E",
    backdrop: "linear-gradient(145deg, #111d15 0%, #182b1e 100%)",
    visualMode: "poster",
    cardScreenshot: "/images/projects/zoo.png",
    cardAlt: "Dehradun Zoo mobile and AR visitor guide concept",
    summary:
      "Wildlife sanctuary companion concept for Dehradun Zoo (Malsi Deer Park) combining illustrated trail maps, AR guidance ideas, and ticketing.",
    highlights: ["Concept", "Map UX", "Mobile Guide"],
    slides: [{ label: "Dehradun Zoo Concept", src: "/images/projects/zoo.png", objectPosition: "center center" }],
  },
};

export function buildEnrichedProjects(rawProjects) {
  const priorityOrder = [10, 8, 2, 1, 3, 7, 9, 4, 5, 6];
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
      statusBadge: project.category || "Project",
      headline: project.description || project.title,
      role: project.category || "Product Designer",
      contribution: project.description || "",
      problem: project.description || "",
      domain: "Case Study",
      accentColor: "#FFCC00",
      backdrop: "linear-gradient(145deg, #141720 0%, #1e2432 100%)",
      visualMode: "poster",
      cardScreenshot: project.image,
      cardAlt: project.title,
      summary: project.description || "",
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
      caseStudyHref: hasFullCaseStudy ? `/work/${project.id}/` : project.link || `/work/${project.id}/`,
      isExternalCaseStudy: !hasFullCaseStudy && Boolean(project.link),
      mangaHref: `/manga/${project.id}/`,
    };
  });
}

export function getSelectedHomeProjects(rawProjects) {
  const all = buildEnrichedProjects(rawProjects);
  return SELECTED_HOME_PROJECT_IDS.map((id) => all.find((p) => p.id === id)).filter(Boolean);
}
