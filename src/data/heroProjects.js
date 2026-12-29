/**
 * Structured data and projective geometry constants for the homepage hero.
 */

export const HERO_PROJECTS = [
  {
    id: "gm-imports",
    title: "GM Imports",
    detail: "Shopify storefront",
    path: "/work/10/",
    variant: "yh-gm",
    laptop: {
      src: "/yash-hero/screens/gm-desktop.jpg",
      width: 1366,
      height: 948,
      priority: "high",
    },
    mobile: {
      src: "/yash-hero/screens/gm-mobile.jpg",
      width: 390,
      height: 852,
      priority: "high",
    },
  },
  {
    id: "campus-bites",
    title: "Campus Bites",
    detail: "Food ordering",
    path: "/work/8/",
    variant: "yh-campus",
    laptop: {
      src: "/yash-hero/screens/campus-admin.png",
      priority: "low",
    },
    mobile: {
      src: "/yash-hero/screens/campus-mobile.png",
      priority: "low",
    },
  },
  {
    id: "myrik",
    title: "Myrik",
    detail: "Ride booking",
    path: "/work/2/",
    variant: "yh-myrik",
    laptopGroup: [
      "/yash-hero/screens/myrik-home.png",
      "/yash-hero/screens/myrik-booking.png",
      "/yash-hero/screens/myrik-tracking.png",
    ],
    mobile: {
      src: "/yash-hero/screens/myrik-booking.png",
      priority: "low",
    },
  },
  {
    id: "adt-solution",
    title: "ADT Solution",
    detail: "B2B SaaS redesign",
    path: "/work/1/",
    variant: "yh-adt",
    laptop: {
      src: "/yash-hero/screens/adt-payroll.jpg",
      priority: "low",
    },
    mobile: {
      src: "/yash-hero/screens/adt-pricing.png",
      priority: "low",
    },
  },
];

export const HERO_ROLES = [
  "Graphic Designer",
  "Social Media Manager",
  "Marketing & SEO Expert",
  "AI Creative Director",
];

export const HERO_RIBBON_TEXT =
  "PRODUCT DESIGN\u00a0 •\u00a0 B2B SAAS\u00a0 •\u00a0 SHOPIFY\u00a0 •\u00a0 UI/UX\u00a0 •\u00a0 ECOMMERCE\u00a0 •\u00a0 ";

export const HERO_RIBBON_SEGMENTS = [
  {
    id: "yh-path-bottom",
    clipId: "yh-cut-bottom",
    pathD: "M-75 1305 C79 1059 215 905 580 813",
    clipD: "M4 1038 Q63 937 183 837 L677 865 Q390 908 265 1038Z",
    shift: 0,
    phase: 318,
    speed: 36,
    isSide: false,
  },
  {
    id: "yh-path-top",
    clipId: "yh-cut-top",
    pathD: "M915 284 C1120 181 1308 76 1482 256",
    clipD: "M1136 115Q1215 66 1296 78Q1396 94 1475 257Q1411 207 1127 271Z",
    shift: 2,
    phase: 255,
    speed: 36,
    isSide: false,
  },
  {
    id: "yh-path-side",
    clipId: "yh-cut-side",
    pathD: "M1419 191 C1516 349 1383 548 1297 696",
    clipD: "M1420 259 Q1497 274 1510 356Q1508 489 1344 671L1406 343Z",
    shift: 1,
    phase: 172,
    speed: 25,
    isSide: true,
  },
];

export const HERO_FRAMES = {
  laptop: {
    width: 1366,
    height: 948,
    corners: [
      [362, 188],
      [1113, 158],
      [1075, 751],
      [299, 725],
    ],
  },
  mobile: {
    width: 390,
    height: 852,
    corners: [
      [1163, 294.5],
      [1383, 305],
      [1288, 838],
      [1047, 813.5],
    ],
  },
};

/**
 * Computes a CSS 3D matrix transform mapping a rectangular UI plane into
 * photographed device screen corners ordered clockwise from top-left.
 */
export function projectScreen({ width: W, height: H, corners: [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] }) {
  const ax = x1 - x2;
  const bx = x3 - x2;
  const cx = x0 - x1 + x2 - x3;
  const ay = y1 - y2;
  const by = y3 - y2;
  const cy = y0 - y1 + y2 - y3;
  const det = ax * by - bx * ay;
  const p = (cx * by - bx * cy) / det;
  const q = (ax * cy - cx * ay) / det;
  const m = [
    (x1 * (1 + p) - x0) / W,
    (y1 * (1 + p) - y0) / W,
    0,
    p / W,
    (x3 * (1 + q) - x0) / H,
    (y3 * (1 + q) - y0) / H,
    0,
    q / H,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
  return `matrix3d(${m.join(",")})`;
}
