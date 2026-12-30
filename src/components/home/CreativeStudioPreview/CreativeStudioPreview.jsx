import Link from "next/link";
import { ArrowRight, Palette, Film, Clapperboard, BookOpen } from "lucide-react";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./CreativeStudioPreview.module.css";

const studioItems = [
  {
    title: "Graphics & Packaging",
    description: "Display menu boards, chemical labels, carton dielines, and print catalogues.",
    href: "/work/graphics/",
    image: "/images/artworks/gm-imports/display-menus/cover.jpg",
    alt: "Display menu board designs for hospitality brands",
    icon: Palette,
  },
  {
    title: "Video Edits & Reels",
    description: "Product commercials, brand campaigns for GM Imports, and motion graphics.",
    href: "/work/video-edits/",
    image: "/images/artworks/gm-imports/video-posters/sugarcane-range.webp",
    alt: "Sugarcane packaging commercial reel still",
    icon: Film,
  },
  {
    title: "AI Short Film",
    description: "AZAAD — The Cage (05:36), a Chitranga psychological sci-fi short film.",
    href: "/creative-studio/#ai-short-films",
    image: "/images/artworks/are-we-free/cover.jpg",
    alt: "AZAAD — The Cage AI short film cover art",
    icon: Clapperboard,
  },
  {
    title: "Interactive Books",
    description: "Chitranga comic issues and the 97-page GM Imports catalogue reader.",
    href: "/creative-studio/#chitranga-books",
    image: "/images/artworks/gm-imports-catalogue/cover.jpg",
    alt: "GM Imports 2026 product catalogue cover",
    icon: BookOpen,
  },
];

export default function CreativeStudioPreview() {
  return (
    <section className={styles.section} id="creative-studio-preview" aria-labelledby="studio-preview-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Creative Studio</span>
            <h2 id="studio-preview-heading" className={styles.title}>
              Graphics, Video, Film &amp; Interactive Books
            </h2>
            <p className={styles.subtitle}>
              Heavy galleries, video players, and interactive books live in their own studio space so this homepage stays fast and focused.
            </p>
          </div>
          <Link href="/creative-studio/" prefetch={false} className={styles.openStudioBtn}>
            <span>Open Creative Studio</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.grid}>
          {studioItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href={item.href} prefetch={false} className={styles.card}>
                <div className={styles.thumbWrap}>
                  <img
                    src={getOptimizedUrl(item.image, { thumbnail: true })}
                    alt={item.alt}
                    width={400}
                    height={250}
                    loading="lazy"
                    decoding="async"
                    className={styles.thumb}
                  />
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.cardIcon} aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
