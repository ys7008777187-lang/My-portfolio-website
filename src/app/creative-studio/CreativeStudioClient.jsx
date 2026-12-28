"use client";

import dynamic from "next/dynamic";
import styles from "./page.module.css";

const FeaturedGraphics = dynamic(
  () =>
    import("../../components/home/FeaturedMedia/FeaturedMedia").then(
      (mod) => mod.FeaturedGraphics
    ),
  {
    ssr: false,
    loading: () => (
      <div className={styles.loadingBox}>Loading graphics &amp; packaging…</div>
    ),
  }
);

const FeaturedVideoTheater = dynamic(
  () => import("../../components/home/FeaturedMedia/FeaturedVideoTheater"),
  {
    ssr: false,
    loading: () => (
      <div className={styles.loadingBox}>Loading video theater…</div>
    ),
  }
);

const AIShortFilmsTheater = dynamic(
  () =>
    import("../../components/home/AIShortFilmsTheater/AIShortFilmsTheater"),
  {
    ssr: false,
    loading: () => (
      <div className={styles.loadingBox}>Loading AI short films cinema…</div>
    ),
  }
);

const ChitrangaBookcase = dynamic(
  () => import("../../components/home/ChitrangaBookcase/ChitrangaBookcase"),
  {
    ssr: false,
    loading: () => (
      <div className={styles.loadingBox}>Loading interactive books…</div>
    ),
  }
);

export default function CreativeStudioClient() {
  return (
    <div className={styles.studioModules}>
      <FeaturedGraphics sectionNumber="" />
      <FeaturedVideoTheater sectionNumber="" />
      <AIShortFilmsTheater sectionNumber="" />
      <ChitrangaBookcase sectionNumber="" />
    </div>
  );
}
