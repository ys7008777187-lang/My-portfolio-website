import Link from "next/link";
import { ArrowRight, BookOpen, Film, Image as ImageIcon, Clapperboard } from "lucide-react";
import CreativeStudioClient from "./CreativeStudioClient";
import { INSTAGRAM_URL } from "../../lib/siteConfig";
import styles from "./page.module.css";

const jumpLinks = [
  { href: "#graphics", label: "Graphics & Packaging", icon: ImageIcon },
  { href: "#videos", label: "Video Edits & Reels", icon: Film },
  { href: "#ai-short-films", label: "AI Short Films", icon: Clapperboard },
  { href: "#chitranga-books", label: "Interactive Books", icon: BookOpen },
];

export default function CreativeStudioPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="studio-heading">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Visual Direction &amp; Motion</span>
          <h1 id="studio-heading" className={styles.title}>
            Creative Studio
          </h1>
          <p className={styles.lead}>
            Beyond product design and Shopify systems, I produce commercial graphics, packaging,
            Instagram video reels, AI short films, and interactive books under Chitranga.
          </p>

          <nav className={styles.jumpNav} aria-label="Creative Studio sections">
            {jumpLinks.map(({ href, label, icon: Icon }) => (
              <a key={href} href={href} className={styles.jumpLink}>
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </nav>

          <div className={styles.quickLinks}>
            <Link href="/work/graphics/" className={styles.subLink}>
              Full graphics archive <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/work/video-edits/" className={styles.subLink}>
              Full video edits archive <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.subLink}
            >
              Instagram @chitranga420 <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CreativeStudioClient />
    </main>
  );
}
