"use client";

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import { trackEvent } from "../../../lib/analytics";
import styles from "./HomeAbout.module.css";

export default function HomeAbout() {
  return (
    <section className={styles.section} id="about" aria-labelledby="home-about-heading">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.portraitWrap}>
            <img
              src={getOptimizedUrl("/images/yash-portrait.jpg")}
              alt="Yash Srivastava — Portrait"
              width={600}
              height={750}
              loading="eager"
              decoding="async"
              className={styles.portrait}
            />
          </div>

          <div className={styles.content}>
            <span className={styles.eyebrow}>About</span>
            <h2 id="home-about-heading" className={styles.title}>
              Design backed by systems thinking and QA
            </h2>
            <p className={styles.bio}>
              I hold a Master&apos;s in Design from DIT University and focus on
              turning messy workflows into clear dashboards, mobile flows, and
              Shopify storefronts. Because I also write HTML, CSS, and Shopify
              Liquid and run manual QA checks, I design screens with real edge
              cases and developer handoff in mind.
            </p>

            <div className={styles.teamExample}>
              <h3 className={styles.exampleHeading}>How I work with a team</h3>
              <p className={styles.exampleText}>
                During my UI/UX internship at OpenDhi (Aug – Dec 2025), I paired
                with product and engineering across two tracks: I benchmarked
                global payroll competitors (Multiplier and Skuad) and used the
                RICE framework to prioritize ADT Solution&apos;s redesign backlog,
                while tightening Bhaiyaa&apos;s Figma tokens, component states, and
                Lottie/Rive specs so engineers could build consistently across
                Food, Mart, Events, and Services.
              </p>
            </div>

            <div className={styles.actions}>
              <Link href="/about/" className={styles.primaryLink}>
                <span>More about me</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/resume/"
                className={styles.secondaryLink}
                onClick={() => trackEvent("resume_view", { source_page: "/#about" })}
              >
                <FileText size={16} aria-hidden="true" />
                <span>View résumé</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
