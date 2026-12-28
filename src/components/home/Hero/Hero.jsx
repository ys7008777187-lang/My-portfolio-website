"use client";

import Link from "next/link";
import { ArrowDown, FileText } from "lucide-react";
import { getAssetUrl, getOptimizedUrl } from "@/lib/assetUrl";
import { trackEvent } from "@/lib/analytics";
import styles from "./Hero.module.css";

const HERO_COLUMNS = [
  {
    direction: "up",
    items: [
      {
        type: "video",
        src: "/videos/bhaiyaa-animation.mp4",
        poster: "/images/projects/bhaiyaa.png",
        label: "Bhaiyaa App Motion",
      },
      {
        type: "image",
        src: "/images/gm-imports-web/home-hero.png",
        label: "GM Imports Storefront",
      },
      {
        type: "image",
        src: "/images/campusbites/Store Dashboard.png",
        label: "Campus Bites Dashboard",
      },
      {
        type: "video",
        src: "/videos/do-it-motion.mp4",
        poster: "/images/artworks/gm-imports/video-posters/kraft-collection.webp",
        label: "Kinetic Motion Study",
      },
    ],
  },
  {
    direction: "down",
    items: [
      {
        type: "image",
        src: "/images/ADT/Payroll.jpg",
        label: "ADT Global Payroll",
      },
      {
        type: "video",
        src: "/videos/gm-imports/beverages-accessories.mp4",
        poster: "/images/artworks/gm-imports/video-posters/beverages-accessories.webp",
        label: "GM Imports Commercial",
      },
      {
        type: "image",
        src: "/images/myrik/screens/booking.png",
        label: "Myrik EV Flow",
      },
      {
        type: "image",
        src: "/images/basecamp/hero.webp",
        label: "Basecamp Redesign",
      },
    ],
  },
  {
    direction: "upSlow",
    items: [
      {
        type: "video",
        src: "/videos/hero-bg.mp4",
        poster: "/images/hero-bg-poster.webp",
        label: "Chitranga Film Frame",
      },
      {
        type: "image",
        src: "/images/gm-imports-web/trade-account-flow.png",
        label: "B2B Trade Onboarding",
      },
      {
        type: "video",
        src: "/videos/gm-imports/kraft-collection.mp4",
        poster: "/images/artworks/gm-imports/video-posters/kraft-collection.webp",
        label: "Kraft Range Commercial",
      },
      {
        type: "image",
        src: "/images/artworks/are-we-free/cover.jpg",
        label: "AZAAD Short Film",
      },
    ],
  },
  {
    direction: "downSlow",
    items: [
      {
        type: "image",
        src: "/images/campusbites/Admin Dashboard.png",
        label: "Campus Bites Admin",
      },
      {
        type: "video",
        src: "/videos/instagram/DeQ5zTnxh5B.mp4",
        poster: "/images/instagram/DeQ5zTnxh5B.jpg",
        label: "Instagram Reel Edit",
      },
      {
        type: "image",
        src: "/images/ADT/Home.jpg",
        label: "ADT SaaS Redesign",
      },
      {
        type: "image",
        src: "/images/artworks/gm-imports-catalogue/cover.jpg",
        label: "2026 Product Catalogue",
      },
    ],
  },
];

function HeroWallTile({ item }) {
  if (item.type === "video") {
    return (
      <div className={styles.wallFrame}>
        <div className={styles.filmSprocketsTop} aria-hidden="true" />
        <div className={styles.wallMediaWrap}>
          <video
            src={getAssetUrl(item.src)}
            poster={item.poster ? getOptimizedUrl(item.poster) : undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
            className={styles.wallMedia}
          />
          <span className={styles.wallTag}>{item.label}</span>
        </div>
        <div className={styles.filmSprocketsBottom} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={styles.wallFrame}>
      <div className={styles.filmSprocketsTop} aria-hidden="true" />
      <div className={styles.wallMediaWrap}>
        <img
          src={getOptimizedUrl(item.src)}
          alt=""
          width={480}
          height={300}
          loading="eager"
          decoding="async"
          className={styles.wallMedia}
        />
        <span className={styles.wallTag}>{item.label}</span>
      </div>
      <div className={styles.filmSprocketsBottom} aria-hidden="true" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      {/* Moving 4-column up/down showcase wall of projects and video edits */}
      <div className={styles.wallStage} aria-hidden="true">
        <div className={styles.wallGrid}>
          {HERO_COLUMNS.map((col, colIdx) => {
            const trackClass =
              col.direction === "up"
                ? styles.trackUp
                : col.direction === "down"
                  ? styles.trackDown
                  : col.direction === "upSlow"
                    ? styles.trackUpSlow
                    : styles.trackDownSlow;

            return (
              <div key={colIdx} className={styles.wallColumn}>
                <div className={`${styles.wallTrack} ${trackClass}`}>
                  {[0, 1].map((dup) => (
                    <div key={dup} className={styles.wallTrackSegment}>
                      {col.items.map((item, itemIdx) => (
                        <HeroWallTile key={`${colIdx}-${dup}-${itemIdx}`} item={item} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.scrim} />
        <div className={styles.halftone} />
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.centerColumn}>
          <p className={styles.nameLabel}>Yash Srivastava</p>

          <h1 className={styles.headline}>
            Product Designer for{" "}
            <span className={styles.headlineAccent}>B2B SaaS &amp; eCommerce</span>
          </h1>

          <p className={styles.intro}>
            I design dashboards and build Shopify stores. For GM Imports Australia, I
            designed, built and tested a wholesale storefront with online trade and
            credit applications.
          </p>

          <p className={styles.statusLine}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>
              Bengaluru, India · Open to remote roles and selected freelance projects
            </span>
          </p>

          <div className={styles.ctaRow}>
            <Link href="/#work" className={styles.primaryCta}>
              <span>View selected work</span>
              <ArrowDown size={18} aria-hidden="true" />
            </Link>

            <Link
              href="/resume/"
              className={styles.secondaryCta}
              onClick={() => trackEvent("resume_view", { source_page: "/" })}
            >
              <FileText size={18} aria-hidden="true" />
              <span>View résumé</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
