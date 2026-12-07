const GM_CATALOGUE_PAGES = Array.from(
    { length: 97 },
    (_, i) => `/images/artworks/gm-imports-catalogue/page-${String(i + 1).padStart(2, "0")}.webp`
);

const gmSeriesPaths = (folder, count) =>
    Array.from(
        { length: count },
        (_, i) => `/images/artworks/gm-imports/${folder}/${String(i + 1).padStart(2, "0")}.webp`
    );

export const graphicsProjects = [
    {
        id: "gm-imports-display-menus",
        title: "Display Menu Boards — Garlic Boyz, Cheesy Bite & Sip 'N' Bite",
        category: "Menu Design",
        icon: "🖥️",
        image: "/images/artworks/gm-imports/display-menus/cover.jpg",
        images: gmSeriesPaths("display-menus", 12),
        isNew: true,
        tagline: "TV & COUNTER DISPLAYS!",
        description: "Wide-format digital TV display menu boards created for Garlic Boyz (4x 52\" counter screens), Cheesy Bite (5-screen TV menu), and Sip 'N' Bite Kebabs (3-screen menu)."
    },
    {
        id: "gm-imports-handout-menus",
        title: "Handout & Tri-Fold Menus — Cheesy Bite, Garlic Boyz & Sip 'N' Bite",
        category: "Menu Design",
        icon: "📄",
        image: "/images/artworks/gm-imports/handout-menus/cover.jpg",
        images: gmSeriesPaths("handout-menus", 9),
        isNew: true,
        tagline: "PRINT & TAKEAWAY MENUS!",
        description: "Print-ready tri-fold, 4-fold, 8pp DL brochure, and double-sided takeaway handout menus crafted for Cheesy Bite, Garlic Boyz & Sip 'N' Bite."
    },
    {
        id: "gm-imports-labels",
        title: "GM Imports — Chemical & Cleaning Product Labels (5L / 20L)",
        category: "Label Design",
        icon: "🏷️",
        image: "/images/artworks/gm-imports/chemical-labels/cover.jpg",
        images: gmSeriesPaths("chemical-labels", 16),
        isNew: true,
        tagline: "5L & 20L PRINT LABELS!",
        description: "Commercial chemical product label suite (155x115mm 5L & 210x145mm 20L 3mm bleed) for Floor Cleaner, Dishwashing Mint & Apple, Hand Soap, Bleach, Sanitiser, Degreaser & Truck Wash."
    },
    {
        id: "gm-imports-cartons",
        title: "FOLDEX — Carton & Box Dieline Packaging",
        category: "Packaging & Cartons",
        icon: "📦",
        image: "/images/artworks/gm-imports/foldex-cartons/cover.jpg",
        images: gmSeriesPaths("foldex-cartons", 10),
        isNew: true,
        tagline: "CUT, FOLD & CARTON DIELINES!",
        description: "Print-ready corrugated carton dielines and mockups for FOLDEX: Burger Box (415x315x315mm), 7\"/8\"/9\"/10\" Plate cartons, BF006, SC-P853 8x5 box & Steel Wool Scrubber."
    },
    {
        id: "gm-imports-client-print",
        title: "Custom Client Packaging, Bags & Stickers",
        category: "Packaging & Cartons",
        icon: "🍕",
        image: "/images/artworks/gm-imports/client-packaging-print/cover.jpg",
        images: gmSeriesPaths("client-packaging-print", 10),
        isNew: true,
        tagline: "CUSTOM BRANDED PACKAGING!",
        description: "Custom printed pizza boxes, SOS & twisted-handle paper bags, cutlery packs, and round sticker rolls branded for Cheesy Bite, Garlic Boyz & Sip 'N' Bite."
    },
    {
        id: "gm-imports-catalogue",
        title: "GM Imports — Product Catalogue 2026",
        category: "Catalogues & Books",
        icon: "📖",
        image: "/images/artworks/gm-imports-catalogue/cover.jpg",
        images: GM_CATALOGUE_PAGES,
        isCarouselBook: true,
        bookFormat: "a4",
        isNew: true,
        tagline: "97-PAGE B2B CATALOGUE!",
        description: "Complete 2026 Product Catalogue for GM Imports Australia (23 categories across foodservice, packaging, cleaning, industrial & custom branding)."
    },
    {
        id: "gm-imports-christmas",
        title: "GM Imports — Christmas & Festive (@gmimportsau)",
        category: "Social & Campaigns",
        icon: "🎄",
        image: "/images/artworks/gm-imports/christmas-campaigns/cover.jpg",
        images: gmSeriesPaths("christmas-campaigns", 19),
        isNew: true,
        tagline: "FESTIVE CAMPAIGNS!",
        description: "Live @gmimportsau Christmas graphics & carousels — Christmas Eve Special, Follow the Ribbon, Great Feast, HO HO HO & Party Pack reveals."
    },
    {
        id: "gm-imports-trade",
        title: "GM Imports — Trade, Packaging & Brand Ads",
        category: "Social & Campaigns",
        icon: "📣",
        image: "/images/artworks/gm-imports/trade-and-campaigns/cover.jpg",
        images: gmSeriesPaths("trade-and-campaigns", 16),
        isNew: true,
        tagline: "BRAND & TRADE ADS!",
        description: "@gmimportsau wholesale & trade ads — Custom Printed Packaging, Distributors Welcome, Adelaide & Victoria pallets, Uber Bags, Kraft & Chemical lines."
    },
    {
        id: "gm-imports-diwali-halloween",
        title: "GM Imports — Diwali & Halloween Carousels",
        category: "Social & Campaigns",
        icon: "✨",
        image: "/images/artworks/gm-imports/diwali-halloween/cover.jpg",
        images: gmSeriesPaths("diwali-halloween", 13),
        isNew: true,
        tagline: "SEASONAL STORIES!",
        description: "Multi-slide Instagram carousels & campaign posters crafted for Diwali Party Pack Essentials and Halloween takeaway promotions."
    },
    {
        id: "gm-imports-hospitality",
        title: "GM Imports — Hospitality Product Carousels",
        category: "Social & Campaigns",
        icon: "🥡",
        image: "/images/artworks/gm-imports/hospitality-carousels/cover.jpg",
        images: gmSeriesPaths("hospitality-carousels", 33),
        isNew: true,
        tagline: "SWIPE TO EXPLORE!",
        description: "Story-driven Instagram carousels: Glove Guide, The Lunch Run (Sugarcane), Cafe Bag Check, Just One Little Order, and The Closing Shift."
    },
    {
        id: "are-we-free",
        title: "Are We Free?",
        category: "Chitranga Comics",
        icon: "📖",
        image: "/images/artworks/are-we-free/cover.jpg",
        images: [
            "/images/artworks/are-we-free/cover.jpg",
            "/images/artworks/are-we-free/00.png",
            "/images/artworks/are-we-free/1.png",
            "/images/artworks/are-we-free/2.png",
            "/images/artworks/are-we-free/3.png",
            "/images/artworks/are-we-free/4.png",
            "/images/artworks/are-we-free/5.png",
            "/images/artworks/are-we-free/6.png",
            "/images/artworks/are-we-free/7.png",
            "/images/artworks/are-we-free/8.png",
            "/images/artworks/are-we-free/9.png",
            "/images/artworks/are-we-free/10.png",
            "/images/artworks/are-we-free/11.png",
            "/images/artworks/are-we-free/12.png",
            "/images/artworks/are-we-free/13.png",
            "/images/artworks/are-we-free/14.png",
            "/images/artworks/are-we-free/15.png"
        ],
        isCarouselBook: true,
        bookFormat: "comic",
        isComic: true,
        isNew: true,
        tagline: "A THOUGHT-PROVOKING TALE!",
        description: "An original Chitranga exploring freedom"
    },
    {
        id: "political-posts",
        title: "Political Posts",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/political-posts/GANDHI FAMILY.png",
        images: [
            "/images/artworks/political-posts/1.png",
            "/images/artworks/political-posts/2.png",
            "/images/artworks/political-posts/3.png",
            "/images/artworks/political-posts/4.png",
            "/images/artworks/political-posts/5.png",
            "/images/artworks/political-posts/GANDHI FAMILY.png"
        ],
        isNew: true,
        tagline: "VISUAL PROPAGANDA, REDESIGNED!",
        description: "Political Posts & Campaign Creatives"
    },
    {
        id: "the-nexus-point-issue-3",
        title: "The Nexus Point: Issue 3",
        category: "Chitranga Comics",
        icon: "📖",
        image: "/images/artworks/the-nexus-point-issue-3/0.png",
        images: [
            "/images/artworks/the-nexus-point-issue-3/0.png",
            "/images/artworks/the-nexus-point-issue-3/1.png",
            "/images/artworks/the-nexus-point-issue-3/2.png",
            "/images/artworks/the-nexus-point-issue-3/3.png",
            "/images/artworks/the-nexus-point-issue-3/4.png",
            "/images/artworks/the-nexus-point-issue-3/5.png",
            "/images/artworks/the-nexus-point-issue-3/6.png",
            "/images/artworks/the-nexus-point-issue-3/7.png",
            "/images/artworks/the-nexus-point-issue-3/8.png",
            "/images/artworks/the-nexus-point-issue-3/9.png",
            "/images/artworks/the-nexus-point-issue-3/10.png",
            "/images/artworks/the-nexus-point-issue-3/11.png",
            "/images/artworks/the-nexus-point-issue-3/12.png",
            "/images/artworks/the-nexus-point-issue-3/13.png",
            "/images/artworks/the-nexus-point-issue-3/14.png",
            "/images/artworks/the-nexus-point-issue-3/15.png",
            "/images/artworks/the-nexus-point-issue-3/16.png",
            "/images/artworks/the-nexus-point-issue-3/17.png",
            "/images/artworks/the-nexus-point-issue-3/18.png",
            "/images/artworks/the-nexus-point-issue-3/19.png",
            "/images/artworks/the-nexus-point-issue-3/20.png",
            "/images/artworks/the-nexus-point-issue-3/21.png",
            "/images/artworks/the-nexus-point-issue-3/22.png",
            "/images/artworks/the-nexus-point-issue-3/23.png",
            "/images/artworks/the-nexus-point-issue-2/Back Cover (2).png"
        ],
        isCarouselBook: true,
        bookFormat: "tall",
        isComic: true,
        isNew: true,
        hidePageInfo: true,
        tagline: "THE SAGA CONTINUES!",
        description: "Issue 3 of The Nexus Point Chitranga"
    },
    {
        id: "the-nexus-point-issue-2",
        title: "The Nexus Point: Issue 2",
        category: "Chitranga Comics",
        icon: "📖",
        image: "/images/artworks/the-nexus-point-issue-2/Cover-v2.png",
        images: [
            "/images/artworks/the-nexus-point-issue-2/Cover-v2.png",
            "/images/artworks/the-nexus-point-issue-2/1.png",
            "/images/artworks/the-nexus-point-issue-2/2.png",
            "/images/artworks/the-nexus-point-issue-2/3.png",
            "/images/artworks/the-nexus-point-issue-2/4.png",
            "/images/artworks/the-nexus-point-issue-2/5.png",
            "/images/artworks/the-nexus-point-issue-2/6.png",
            "/images/artworks/the-nexus-point-issue-2/7.png",
            "/images/artworks/the-nexus-point-issue-2/8.png",
            "/images/artworks/the-nexus-point-issue-2/9.png",
            "/images/artworks/the-nexus-point-issue-2/10.png",
            "/images/artworks/the-nexus-point-issue-2/11.png",
            "/images/artworks/the-nexus-point-issue-2/12.png",
            "/images/artworks/the-nexus-point-issue-2/13.png",
            "/images/artworks/the-nexus-point-issue-2/14.png",
            "/images/artworks/the-nexus-point-issue-2/15.png",
            "/images/artworks/the-nexus-point-issue-2/16.png",
            "/images/artworks/the-nexus-point-issue-2/17.png",
            "/images/artworks/the-nexus-point-issue-2/18.png",
            "/images/artworks/the-nexus-point-issue-2/19.png",
            "/images/artworks/the-nexus-point-issue-2/20.png",
            "/images/artworks/the-nexus-point-issue-2/Back Cover (2).png"
        ],
        isCarouselBook: true,
        bookFormat: "tall",
        isComic: true,
        tagline: "THE PLOT THICKENS!",
        description: "Issue 2 of The Nexus Point Chitranga"
    },
    {
        id: "the-nexus-point-book",
        title: "The Nexus Point: Issue 1",
        category: "Chitranga Comics",
        icon: "📖",
        image: "/images/artworks/the-nexus-point/0.png",
        images: [
            "/images/artworks/the-nexus-point/0.png",
            "/images/artworks/the-nexus-point/1.png",
            "/images/artworks/the-nexus-point/2.png",
            "/images/artworks/the-nexus-point/3.png",
            "/images/artworks/the-nexus-point/4.png",
            "/images/artworks/the-nexus-point/6.png",
            "/images/artworks/the-nexus-point/7.png",
            "/images/artworks/the-nexus-point/8.png",
            "/images/artworks/the-nexus-point/9.png",
            "/images/artworks/the-nexus-point/10.png",
            "/images/artworks/the-nexus-point/11.png",
            "/images/artworks/the-nexus-point/12.png",
            "/images/artworks/the-nexus-point/13.png",
            "/images/artworks/the-nexus-point/14.png",
            "/images/artworks/the-nexus-point/15.png",
            "/images/artworks/the-nexus-point/16.png",
            "/images/artworks/the-nexus-point/17.png",
            "/images/artworks/the-nexus-point/18.png",
            "/images/artworks/the-nexus-point/19.png",
            "/images/artworks/the-nexus-point/20.png",
            "/images/artworks/the-nexus-point/21.png",
            "/images/artworks/the-nexus-point/23.png",
            "/images/artworks/the-nexus-point/24.png",
            "/images/artworks/the-nexus-point/25.png",
            "/images/artworks/the-nexus-point/26.png",
            "/images/artworks/the-nexus-point/28.png",
            "/images/artworks/the-nexus-point/29.png",
            "/images/artworks/the-nexus-point/30.png",
            "/images/artworks/the-nexus-point/31.png",
            "/images/artworks/the-nexus-point/32.png",
            "/images/artworks/the-nexus-point/33.png",
            "/images/artworks/the-nexus-point/34.png",
            "/images/artworks/the-nexus-point/Back Cover (2).png"
        ],
        isCarouselBook: true,
        bookFormat: "tall",
        isComic: true,
        tagline: "WHERE IT ALL BEGAN!",
        description: "An interactive Chitranga / comic presentation"
    },
    {
        id: "fifth-layer-book",
        title: "Fifth Layer Foundation",
        category: "Catalogues & Books",
        icon: "📖",
        image: "/images/artworks/fifth-layer/frame 1.png",
        images: [
            "/images/artworks/fifth-layer/frame 1.png",
            "/images/artworks/fifth-layer/frame 2.png",
            "/images/artworks/fifth-layer/frame 3.png",
            "/images/artworks/fifth-layer/frame 4.png",
            "/images/artworks/fifth-layer/frame 5.png",
            "/images/artworks/fifth-layer/frame 6.png",
            "/images/artworks/fifth-layer/frame 7.png",
            "/images/artworks/fifth-layer/frame 8.png",
            "/images/artworks/fifth-layer/frame 9.png",
            "/images/artworks/fifth-layer/frame 10.png"
        ],
        isCarouselBook: true,
        bookFormat: "square",
        tagline: "STORIES THAT INSPIRE!",
        description: "An interactive editorial story book presentation"
    },
    {
        id: "comic-magazine-book",
        title: "Comic Magazine",
        category: "Catalogues & Books",
        icon: "📖",
        image: "/images/artworks/comic-magazine/cover-v2.png",
        images: [
            "/images/artworks/comic-magazine/cover-v2.png",
            "/images/artworks/comic-magazine/Page 1.png",
            "/images/artworks/comic-magazine/Page 2.png",
            "/images/artworks/comic-magazine/Page 3.png",
            "/images/artworks/comic-magazine/Page 4.png",
            "/images/artworks/comic-magazine/Page 5.png",
            "/images/artworks/comic-magazine/Page 6.png",
            "/images/artworks/comic-magazine/Page 7.png",
            "/images/artworks/comic-magazine/Page 8.png",
            "/images/artworks/comic-magazine/Page 9.png",
            "/images/artworks/comic-magazine/Page 10.png",
            "/images/artworks/comic-magazine/page 11.png",
            "/images/artworks/comic-magazine/page 12.png",
            "/images/artworks/comic-magazine/Page 13.png",
            "/images/artworks/comic-magazine/Page 14.png",
            "/images/artworks/comic-magazine/page15.png",
            "/images/artworks/comic-magazine/back-cover.png"
        ],
        isCarouselBook: true,
        bookFormat: "square",
        tagline: "PAGE AFTER PAGE OF FUN!",
        description: "An interactive comic book presentation"
    },
    {
        id: "fashion-campaign",
        title: "Fashion",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/fashion-1-v2.jpg",
        images: [
            "/images/artworks/fashion-1-v2.jpg",
            "/images/artworks/fashion-2.jpg",
            "/images/artworks/fashion-campaign/1.png",
            "/images/artworks/fashion-campaign/2.png",
            "/images/artworks/fashion-campaign/3.png",
            "/images/artworks/fashion-campaign/4.png",
            "/images/artworks/fashion-campaign/5.png",
            "/images/artworks/fashion-campaign/6.png",
            "/images/artworks/fashion-campaign/8.png",
            "/images/artworks/fashion-campaign/9.png",
            "/images/artworks/fashion-campaign/10.png"
        ],
        isNew: true,
        tagline: "STYLE MEETS DESIGN!",
        description: "Fashion Promotional Campaign Graphics"
    },
    {
        id: "og0",
        title: "White Lotus",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/Frame 18.jpg",
        images: [
            "/images/artworks/Hoarding.jpg",
            "/images/artworks/Frame 18.jpg",
            "/images/artworks/Whatsapp.jpg",
            "/images/artworks/Performance AD.jpg",
            "/images/artworks/Instagram 1.jpg",
            "/images/artworks/Instagram 2.jpg",
            "/images/artworks/Instagram 3.jpg",
            "/images/artworks/Instagram 4.jpg"
        ],
        tagline: "BLOOMING CREATIVITY!",
        description: "Original artwork: White Lotus Gallery"
    },
    {
        id: "og1",
        title: "Packaging Design",
        category: "Packaging & Cartons",
        icon: "📦",
        image: "/images/artworks/10154603.jpg",
        images: [
            "/images/artworks/10154603.jpg",
            "/images/artworks/9938169.jpg"
        ],
        tagline: "WRAP IT RIGHT!",
        description: "Original artwork: Packaging Design Gallery"
    },
    {
        id: "og2",
        title: "Branding",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/10818.jpg",
        tagline: "IDENTITY CRAFTED!",
        description: "Original artwork: Branding"
    },
    {
        id: "og5",
        title: "Aaduri",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/Aaduri.jpg",
        tagline: "ELEGANCE IN DETAIL!",
        description: "Original artwork: Aaduri"
    },
    {
        id: "og6",
        title: "Artwork",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/Artwork.jpg",
        tagline: "PURE EXPRESSION!",
        description: "Original artwork: Artwork"
    },
    {
        id: "og7",
        title: "Baisakhi Posters",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/Baisakhi Creatives.jpg",
        images: [
            "/images/artworks/Baisakhi Creatives.jpg",
            "/images/artworks/Baishaki poster.jpg",
            "/images/artworks/Baishaki Postet.jpg"
        ],
        tagline: "FESTIVE VIBES!",
        description: "Original artwork: Baisakhi Posters Collection"
    },
    {
        id: "og10",
        title: "Coffee Table Book",
        category: "Catalogues & Books",
        icon: "📖",
        image: "/images/artworks/Coffee Table book-01.jpg",
        images: [
            "/images/artworks/Coffee Table book-01.jpg",
            "/images/artworks/Coffee Table book-02.jpg",
            "/images/artworks/Coffee Table book-03.jpg",
            "/images/artworks/Coffee Table book-04.jpg",
            "/images/artworks/Coffee Table book-05.jpg",
            "/images/artworks/coffee-table-back-cover.png"
        ],
        isCarouselBook: true,
        bookFormat: "landscape",
        tagline: "READ IN STYLE!",
        description: "Original artwork: Coffee Table Book (Multiple Pages)"
    },
    {
        id: "og18",
        title: "Hoarding",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/Hoarding.jpg",
        tagline: "LARGER THAN LIFE!",
        description: "Original artwork: Hoarding"
    },
    {
        id: "og16",
        title: "Galleria Furniture 2",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/Galleria Furniture 2.jpeg",
        tagline: "DESIGNED TO IMPRESS!",
        description: "Original artwork: Galleria Furniture 2"
    },
    {
        id: "og23",
        title: "IPL Posters",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/KING.png",
        images: [
            "/images/artworks/KING.png",
            "/images/artworks/RCB.png",
            "/images/artworks/A4 - 2.jpg"
        ],
        tagline: "GAME ON!",
        description: "Original artwork: IPL Posters Gallery"
    },
    {
        id: "og24",
        title: "Naga Creatives",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/Naga Creatives (1005 x 1920).png",
        tagline: "CULTURAL FIRE!",
        description: "Original artwork: Naga Creatives"
    },
    {
        id: "og27",
        title: "The Park",
        category: "Branding & Identity",
        icon: "🎨",
        image: "/images/artworks/The park.jpeg",
        tagline: "NATURE CAPTURED!",
        description: "Original artwork: The Park"
    },
    {
        id: "og29",
        title: "World Health Day",
        category: "Social & Campaigns",
        icon: "🎨",
        image: "/images/artworks/World Health Day.jpg",
        images: [
            "/images/artworks/World Health Day.jpg",
            "/images/artworks/WHD.jpg"
        ],
        tagline: "HEALTH IS WEALTH!",
        description: "Original artwork: World Health Day Collection"
    }
];

export const graphicsCategories = [
    "all",
    "Menu Design",
    "Label Design",
    "Packaging & Cartons",
    "Catalogues & Books",
    "Social & Campaigns",
    "Branding & Identity",
    "Chitranga Comics",
];

export const getFeaturedGraphics = (count = 3) =>
    [...graphicsProjects]
        .sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
        .slice(0, count);
