import { graphicsProjects } from "./graphicsProjects";
import {
  allVideos,
  gmImportsPosts,
  instagramPosts,
  motionWork,
} from "./videoProjects";
import { featuredShortFilm } from "./aiShortFilms";

export const STUDIO_ASSETS = {
  roomImage: "/images/studio/studio-room.webp",
  roomWidth: 1817,
  roomHeight: 866,
  mobileVisibleFraction: 0.68,
};

export const STUDIO_HOTSPOTS = [
  {
    id: "pinboard",
    label: "Design board",
    viewerId: "graphics",
    actionText: "Design board, open Graphics & Packaging",
    x: 0.4336,
    y: 0.1751,
  },
  {
    id: "monitor",
    label: "Edit suite",
    viewerId: "videos",
    actionText: "Edit suite, open Video Edits & Reels",
    x: 0.66756,
    y: 0.53184,
  },
  {
    id: "camera",
    label: "Film camera",
    viewerId: "films",
    actionText: "Film camera, open AI Short Films",
    x: 0.91756,
    y: 0.48408,
  },
];

export const STUDIO_CATEGORIES = [
  {
    id: "graphics",
    index: "01",
    label: "Graphics & Packaging",
    coverSrc: "/images/studio/graphics.webp",
    coverAlt: "Cheesy Bite artisan pizza box packaging and takeaway menu sheet",
    coverWidth: 846,
    coverHeight: 458,
    objectPosition: "50% 48%",
    row: 1,
    hash: "graphics",
    archiveHref: "/work/graphics/",
  },
  {
    id: "videos",
    index: "02",
    label: "Video Edits & Reels",
    coverSrc: "/images/studio/videos.webp",
    coverAlt: "Iced coffee swirl still representing video edits and commercial reels",
    coverWidth: 847,
    coverHeight: 458,
    objectPosition: "50% 46%",
    row: 1,
    hash: "videos",
    hasPlayRing: true,
    archiveHref: "/work/video-edits/",
  },
  {
    id: "films",
    index: "03",
    label: "AI Short Films",
    coverSrc: "/images/studio/films.webp",
    coverAlt: "AZAAD — The Cage AI short film still with barred window light",
    coverWidth: 846,
    coverHeight: 458,
    objectPosition: "50% 44%",
    row: 2,
    hash: "ai-short-films",
  },
  {
    id: "books",
    index: "04",
    label: "Chitranga & Interactive Books",
    coverSrc: "/images/studio/books.webp",
    coverAlt: "Open illustrated comic spread alongside The Nexus Point printed book cover",
    coverWidth: 847,
    coverHeight: 458,
    objectPosition: "50% 48%",
    row: 2,
    hash: "chitranga-books",
    archiveHref: "/work/graphics/",
  },
];

export const VIEWER_TO_HASH = {
  graphics: "graphics",
  videos: "videos",
  films: "ai-short-films",
  books: "chitranga-books",
  showreel: "showreel",
};

export const HASH_TO_VIEWER = {
  "#graphics": "graphics",
  "#videos": "videos",
  "#ai-short-films": "films",
  "#chitranga-books": "books",
  "#showreel": "showreel",
};

export function resolveViewerFromLocation(hash = "", search = "") {
  const cleanHash = (hash || "").toLowerCase();
  if (HASH_TO_VIEWER[cleanHash]) {
    return HASH_TO_VIEWER[cleanHash];
  }
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const q = (params.get("viewer") || "").toLowerCase();
      if (VIEWER_TO_HASH[q]) return q;
    } catch {
      // Ignore malformed query strings
    }
  }
  return null;
}

/**
 * Curated showreel sequence composed strictly from existing playable portfolio clips
 * (commercials, motion studies, and AZAAD short film excerpt).
 */
export const SHOWREEL_CLIPS = [
  {
    id: "reel-sugarcane",
    title: "Sugarcane Range — Brand Commercial",
    role: "Brand Commercial · GM Imports Australia",
    src: "/videos/gm-imports/sugarcane-range.mp4",
    poster: "/images/artworks/gm-imports/video-posters/sugarcane-range.webp",
    durationLabel: "Excerpt 01",
    description:
      "Wide commercial showcase produced for GM Imports Australia's eco-friendly sugarcane packaging lineup.",
  },
  {
    id: "reel-beverages",
    title: "Beverages & Cup Accessories Showcase",
    role: "Hospitality Reel · GM Imports Australia",
    src: "/videos/gm-imports/beverages-accessories.mp4",
    poster: "/images/artworks/gm-imports/video-posters/beverages-accessories.webp",
    durationLabel: "Excerpt 02",
    description:
      "Café cup, lid, and beverage packaging spot edited for web and social campaigns.",
  },
  {
    id: "reel-packaging-3d",
    title: "3D Kinetic Motion Study",
    role: "Motion Direction · Product Animation",
    src: "/videos/packaging-motion.mp4",
    poster: "/images/artworks/gm-imports/video-posters/kraft-collection.webp",
    durationLabel: "Excerpt 03",
    description:
      "Isometric lighting and dynamic camera transitions exploring 3D product motion.",
  },
  {
    id: "reel-azaad",
    title: "AZAAD — The Cage (Short Film)",
    role: "AI Short Film · Chitranga Originals",
    src: featuredShortFilm.videoSrc,
    poster: featuredShortFilm.stageBackdropSrc,
    durationLabel: "Excerpt 04",
    description:
      "Psychological sci-fi AI short film written & directed by Yash Srivastava.",
  },
  {
    id: "reel-do-it",
    title: "Kinetic Typography — DO IT",
    role: "Motion Graphics · Sound & Rhythm",
    src: "/videos/do-it-motion.mp4",
    poster: "/images/studio/videos.webp",
    durationLabel: "Excerpt 05",
    description:
      "High-contrast typographic motion study focusing on timing and impact frames.",
  },
];

export const STUDIO_GRAPHICS_ITEMS = [
  ...graphicsProjects.filter((p) => p.id === "gm-imports-client-print"),
  ...graphicsProjects.filter((p) => p.id === "gm-imports-display-menus"),
  ...graphicsProjects.filter((p) => p.id === "gm-imports-handout-menus"),
  ...graphicsProjects.filter(
    (p) =>
      p.id !== "gm-imports-client-print" &&
      p.id !== "gm-imports-display-menus" &&
      p.id !== "gm-imports-handout-menus"
  ),
];

export function getInitialGraphicsProject() {
  return (
    STUDIO_GRAPHICS_ITEMS.find((p) => /cheesy bite/i.test(`${p.title} ${p.description}`)) ||
    STUDIO_GRAPHICS_ITEMS[0]
  );
}

export function getOrderedStudioVideos() {
  let preferredIdx = allVideos.findIndex((v) =>
    /beverage/i.test(`${v.title} ${v.category}`)
  );
  if (preferredIdx === -1) {
    preferredIdx = allVideos.findIndex((v) =>
      /café|cafe/i.test(`${v.title} ${v.category}`)
    );
  }
  if (preferredIdx <= 0) return allVideos;
  const preferred = allVideos[preferredIdx];
  return [preferred, ...allVideos.filter((_, i) => i !== preferredIdx)];
}

export function getStudioFilmsList() {
  const azaad = {
    ...featuredShortFilm,
    displayTitle: `${featuredShortFilm.title} — ${featuredShortFilm.subtitle}`,
    isFlagshipFilm: true,
  };

  const narrativeReels = instagramPosts
    .filter((p) => p.id !== "ig-azaad")
    .slice(0, 6)
    .map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.tag || "CHITRANGA REEL",
      displayTitle: p.title,
      studio: "CHITRANGA (@CHITRANGA420)",
      genre: p.category,
      runtime: "Reel Short",
      resolution: "HD",
      creator: "Yash Srivastava",
      videoSrc: p.videoSrc,
      posterSrc: p.thumbnail,
      stageBackdropSrc: p.thumbnail,
      instagramUrl: p.instagramUrl,
      synopsis: p.description,
      themes: [p.tag, p.category].filter(Boolean),
      credits: [
        { label: "Creator", value: "Yash Srivastava" },
        { label: "Channel", value: "@chitranga420" },
        { label: "Format", value: p.category },
      ],
      scenes: [],
      isFlagshipFilm: false,
    }));

  return [azaad, ...narrativeReels];
}

const BOOK_PRIORITY = [
  "the-nexus-point-issue-3",
  "the-nexus-point-issue-2",
  "the-nexus-point-book",
  "are-we-free",
  "gm-imports-catalogue",
  "comic-magazine-book",
  "fifth-layer-book",
];

export const STUDIO_BOOKS = graphicsProjects
  .filter((p) => p.isCarouselBook && Array.isArray(p.images) && p.images.length > 0)
  .sort((a, b) => {
    const ai = BOOK_PRIORITY.indexOf(a.id);
    const bi = BOOK_PRIORITY.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

export { gmImportsPosts, motionWork, allVideos };
