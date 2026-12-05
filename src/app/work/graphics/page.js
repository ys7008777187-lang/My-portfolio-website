"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, X, ChevronDown, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import ContactCTA from "../../../components/home/ContactCTA/ContactCTA";
import CreativeBook from "../../../components/ui/CreativeBook/CreativeBook";
import { getAssetUrl, getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./page.module.css";

const GM_CATALOGUE_PAGES = Array.from(
    { length: 97 },
    (_, i) => `/images/artworks/gm-imports-catalogue/page-${String(i + 1).padStart(2, "0")}.webp`
);

const gmSeriesPaths = (folder, count) =>
    Array.from(
        { length: count },
        (_, i) => `/images/artworks/gm-imports/${folder}/${String(i + 1).padStart(2, "0")}.webp`
    );

const graphicsProjects = [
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

/* ── Accent colors cycle ── */
const panelColors = [
    "#FFB86C", "#6C8CFF", "#FF6B9D", "#00E5A8",
    "#8BE9FD", "#BD93F9", "#F1FA8C", "#FF79C6",
    "#50FA7B", "#FF5555", "#6C8CFF", "#FFB86C",
    "#00E5A8", "#BD93F9", "#FF6B9D", "#8BE9FD",
    "#F1FA8C", "#FF79C6", "#50FA7B", "#FF5555",
];

/* ── Animations ── */
const panelVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            delay: i * 0.06,
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

export default function GraphicsPage() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [zoomIndex, setZoomIndex] = useState(null);
    const [hasScrolledGallery, setHasScrolledGallery] = useState(false);
    const [activeFilter, setActiveFilter] = useState("all");

    const zoomImages = selectedProject?.images?.length
        ? selectedProject.images
        : selectedProject?.image
            ? [selectedProject.image]
            : [];

    useEffect(() => {
        if (selectedProject) setHasScrolledGallery(false);
        setZoomIndex(null);
    }, [selectedProject]);

    useEffect(() => {
        if (!selectedProject && zoomIndex === null) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                if (zoomIndex !== null) setZoomIndex(null);
                else setSelectedProject(null);
            } else if (zoomIndex !== null && zoomImages.length > 1) {
                if (e.key === "ArrowRight") {
                    setZoomIndex((prev) => (prev + 1) % zoomImages.length);
                } else if (e.key === "ArrowLeft") {
                    setZoomIndex((prev) => (prev - 1 + zoomImages.length) % zoomImages.length);
                }
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedProject, zoomIndex, zoomImages.length]);

    const categories = [
        "all",
        "Menu Design",
        "Label Design",
        "Packaging & Cartons",
        "Catalogues & Books",
        "Social & Campaigns",
        "Branding & Identity",
        "Chitranga Comics",
    ];
    const categoryCounts = categories.reduce((acc, cat) => {
        acc[cat] = cat === "all"
            ? graphicsProjects.length
            : graphicsProjects.filter(p => p.category === cat).length;
        return acc;
    }, {});
    const baseProjects = activeFilter === "all"
        ? graphicsProjects
        : graphicsProjects.filter(p => p.category === activeFilter);

    // Sort projects so that those with isNew: true appear at the top
    const filteredProjects = [...baseProjects].sort((a, b) => {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return 0;
    });

    return (
        <main className={styles.main}>
            {/* ═══ COMIC TOP STRIP ═══ */}
            <div className={styles.topStrip}>
                <span className={styles.stripLeft}>MEANWHILE, IN THE DESIGN MULTIVERSE...</span>
                <span className={styles.stripCenter}>
                    A COLLECTION OF <strong>CREATIVE ADVENTURES</strong>
                </span>
            </div>

            <div className={styles.container}>
                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Link href="/work" className={styles.backLink}>
                        <ArrowLeft size={18} />
                        <span>Back to Work</span>
                    </Link>
                </motion.div>

                {/* ═══ COMIC HERO HEADER ═══ */}
                <motion.div
                    className={styles.comicHeader}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <div className={styles.headerLeft}>
                        <span className={styles.headerLabel}>VISUAL CREATIONS</span>
                        <h1 className={styles.comicTitle}>
                            GRAPHICS <span className={styles.ampersand}>&</span> ARTWORK
                        </h1>
                        <p className={styles.comicSubtitle}>
                            Logos, branding, illustrations, comics, and artistic compositions — each piece crafted with passion and precision.
                        </p>
                    </div>
                    <div className={styles.headerRight}>
                        <div className={styles.speechBubble}>
                            <span>EVERY PIXEL TELLS A STORY!</span>
                        </div>
                    </div>
                </motion.div>

                {/* ═══ FILTER TABS ═══ */}
                <motion.div
                    className={styles.filterBar}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterBtnActive : ""}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat === "all" ? `All Works (${categoryCounts[cat]})` : `${cat} (${categoryCounts[cat]})`}
                        </button>
                    ))}
                </motion.div>

                {/* ═══ COMIC PANEL GRID ═══ */}
                <motion.div
                    className={styles.panelGrid}
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => {
                            const color = panelColors[index % panelColors.length];
                            return (
                                <motion.article
                                    key={project.id}
                                    className={styles.panel}
                                    style={{ "--panel-color": color }}
                                    custom={index}
                                    variants={panelVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                                    layout
                                    onClick={() => setSelectedProject(project)}
                                >
                                    {/* Issue badge */}
                                    <div className={styles.issueBadge} style={{ backgroundColor: color }}>
                                        <span className={styles.issueLabel}>ISSUE</span>
                                        <span className={styles.issueNum}>#{String(index + 1).padStart(2, "0")}</span>
                                    </div>

                                    {/* Tagline bubble */}
                                    {project.tagline && (
                                        <div className={styles.taglineBubble}>
                                            <span>{project.tagline}</span>
                                        </div>
                                    )}

                                    {/* NEW badge */}
                                    {project.isNew && (
                                        <span className={styles.newBadge}>NEW</span>
                                    )}

                                    {/* Image */}
                                    <div className={styles.panelImageWrap}>
                                        <Image
                                            src={getOptimizedUrl(project.image, { thumbnail: true })}
                                            alt={project.title}
                                            fill
                                            unoptimized
                                            style={{ objectFit: "cover" }}
                                            className={styles.panelImage}
                                        />
                                        <div className={styles.panelOverlay} />

                                        {/* Hover view button */}
                                        <motion.div
                                            className={styles.viewBtn}
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <ArrowUpRight size={22} />
                                        </motion.div>
                                    </div>

                                    {/* Content */}
                                    <div className={styles.panelContent}>
                                        <h3 className={styles.panelTitle}>{project.title}</h3>
                                        <span className={styles.panelCategory} style={{ color }}>
                                            {project.category}
                                        </span>
                                        <p className={styles.panelDesc}>{project.description}</p>
                                    </div>

                                    {/* Bottom speed-line accent */}
                                    <div className={styles.panelAccentBar} style={{ background: color }} />
                                </motion.article>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>

                {/* ═══ BOTTOM QUOTE ═══ */}
                <div className={styles.bottomQuote}>
                    <span>DESIGN IS NOT JUST WHAT IT LOOKS LIKE...</span>
                    <strong>IT&apos;S HOW IT WORKS!</strong>
                </div>
            </div>

            {/* ═══ LIGHTBOX ═══ */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className={styles.lightboxOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            className={styles.lightboxContent}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", damping: 22, stiffness: 350 }}
                        >
                            <button className={styles.lightboxClose} onClick={() => setSelectedProject(null)}>
                                <X size={24} />
                            </button>

                            {!selectedProject.hidePageInfo && (
                                <div className={styles.lightboxHeader}>
                                    <h2>{selectedProject.title}</h2>
                                    {selectedProject.description && <p>{selectedProject.description}</p>}
                                </div>
                            )}

                            <div className={styles.lightboxBody}>
                                {selectedProject.isCarouselBook ? (
                                    <CreativeBook
                                        images={selectedProject.images}
                                        title={selectedProject.title}
                                        isComic={selectedProject.isComic}
                                        bookFormat={selectedProject.bookFormat || "square"}
                                        hidePageInfo={selectedProject.hidePageInfo}
                                        onZoomPage={(pageIdx) => setZoomIndex(pageIdx)}
                                    />
                                ) : selectedProject.images && selectedProject.images.length > 0 ? (
                                    <>
                                        <div
                                            className={styles.lightboxGallery}
                                            onScroll={(e) => {
                                                if (e.target.scrollTop > 50 && !hasScrolledGallery) {
                                                    setHasScrolledGallery(true);
                                                }
                                            }}
                                        >
                                            <div className={styles.mangaGrid}>
                                                {selectedProject.images.map((imgSrc, i) => (
                                                    <button
                                                        type="button"
                                                        key={i}
                                                        className={styles.lightboxGalleryItem}
                                                        onClick={() => setZoomIndex(i)}
                                                        aria-label={`View ${selectedProject.title} graphic ${i + 1} full size`}
                                                    >
                                                        <img
                                                            src={getOptimizedUrl(imgSrc)}
                                                            alt={`${selectedProject.title} ${i + 1}`}
                                                            className={styles.lightboxImage}
                                                            loading="lazy"
                                                        />
                                                        <span className={styles.galleryZoomBadge} aria-hidden="true">
                                                            <ZoomIn size={15} />
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {!hasScrolledGallery && selectedProject.images.length > 1 && (
                                                <motion.div
                                                    className={styles.scrollHint}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                >
                                                    <span>Tap any graphic to enlarge · Scroll for more</span>
                                                    <ChevronDown size={20} className={styles.bounceIcon} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        className={styles.lightboxSingleItem}
                                        onClick={() => setZoomIndex(0)}
                                        aria-label={`View ${selectedProject.title} full size`}
                                    >
                                        <img
                                            src={getOptimizedUrl(selectedProject.image)}
                                            alt={selectedProject.title}
                                            className={styles.lightboxSingleImg}
                                        />
                                        <span className={styles.singleZoomHint}>
                                            <ZoomIn size={15} />
                                            <span>Tap to view full screen</span>
                                        </span>
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ═══ FULL-SCREEN IMAGE POPUP ═══ */}
            <AnimatePresence>
                {zoomIndex !== null && zoomImages[zoomIndex] && (
                    <motion.div
                        className={styles.bigZoomOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${selectedProject?.title || "Graphic"} full size preview`}
                    >
                        <div className={styles.bigZoomTopBar} onClick={(e) => e.stopPropagation()}>
                            <div className={styles.bigZoomMeta}>
                                <span className={styles.bigZoomTitle}>{selectedProject?.title}</span>
                                {zoomImages.length > 1 && (
                                    <span className={styles.bigZoomCounter}>
                                        {zoomIndex + 1} / {zoomImages.length}
                                    </span>
                                )}
                            </div>
                            <button
                                type="button"
                                className={styles.bigZoomClose}
                                onClick={() => setZoomIndex(null)}
                                aria-label="Close full size preview"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {zoomImages.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.bigZoomNav} ${styles.bigZoomPrev}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setZoomIndex((zoomIndex - 1 + zoomImages.length) % zoomImages.length);
                                }}
                                aria-label="Previous graphic"
                            >
                                <ChevronLeft size={28} />
                            </button>
                        )}

                        <motion.img
                            key={zoomImages[zoomIndex]}
                            src={getOptimizedUrl(zoomImages[zoomIndex])}
                            alt={`${selectedProject?.title || "Graphic"} ${zoomIndex + 1}`}
                            className={styles.bigZoomImg}
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                        />

                        {zoomImages.length > 1 && (
                            <button
                                type="button"
                                className={`${styles.bigZoomNav} ${styles.bigZoomNext}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setZoomIndex((zoomIndex + 1) % zoomImages.length);
                                }}
                                aria-label="Next graphic"
                            >
                                <ChevronRight size={28} />
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <ContactCTA />
        </main>
    );
}
