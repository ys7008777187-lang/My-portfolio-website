"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FileText, MapPin, X } from "lucide-react";
import experienceData from "../../../data/experience.json";
import { getAssetUrl } from "../../../lib/assetUrl";
import { trackEvent } from "../../../lib/analytics";
import styles from "./ExperienceLogoStrip.module.css";

const byCompanyId = Object.fromEntries(experienceData.map((item) => [item.id, item]));

const LOGO_ENTRIES = [
  {
    key: "gm-imports",
    expId: 6,
    name: "GM Imports Australia",
    logo: "/images/logos/gm-imports.webp",
    logoWidth: 165,
    logoHeight: 51,
    caption: "Shopify, UI/UX, Graphics & SEO · Present",
    current: true,
    caseStudyHref: "/work/10/",
    caseStudyLabel: "GM Imports Case Study",
  },
  {
    key: "lpu",
    expId: 1,
    name: "Lovely Professional University",
    logo: "/images/logos/lpu.webp",
    logoWidth: 185,
    logoHeight: 44,
    caption: "Assistant Professor · Jan – Jun 2026",
    current: false,
  },
  {
    key: "opendhi",
    expId: 2,
    name: "OpenDhi",
    logo: "/images/logos/opendhi.webp",
    logoWidth: 160,
    logoHeight: 46,
    caption: "UI/UX Intern · Aug – Dec 2025",
    current: false,
  },
  {
    key: "bhaiyaa",
    expId: 2,
    name: "Bhaiyaa (Super App)",
    logo: "/images/logos/bhaiyaa.webp",
    logoWidth: 145,
    logoHeight: 43,
    caption: "App UI & Design System · OpenDhi",
    current: false,
    caseStudyHref: "/work/3/",
    caseStudyLabel: "Bhaiyaa Case Study",
  },
  {
    key: "adt",
    expId: 2,
    name: "Dhi ADT Solution",
    logo: "/images/logos/adt.webp",
    logoWidth: 112,
    logoHeight: 50,
    caption: "B2B SaaS Redesign · OpenDhi",
    current: false,
    caseStudyHref: "/work/1/",
    caseStudyLabel: "ADT Case Study",
  },
  {
    key: "myrik",
    expId: 4,
    name: "MyRik",
    logo: "/images/logos/myrik.webp",
    logoWidth: 132,
    logoHeight: 48,
    caption: "UI/UX Intern · Apr – Jun 2024",
    current: false,
    caseStudyHref: "/work/2/",
    caseStudyLabel: "MyRik Case Study",
  },
  {
    key: "collegedekho",
    expId: 5,
    name: "CollegeDekho",
    logo: "/images/logos/collegedekho.webp",
    logoWidth: 136,
    logoHeight: 50,
    caption: "UI/UX Intern · Jan – Apr 2024",
    current: false,
  },
  {
    key: "the-park",
    expId: 3,
    name: "THE Park Bangalore",
    logo: "/images/logos/the-park.svg",
    logoWidth: 52,
    logoHeight: 52,
    caption: "Freelance Campaign Visuals",
    current: true,
    customSummary:
      "Created social media campaign calendars and branded visual posts for The Park Bangalore as part of independent freelance client work.",
  },
];

export default function ExperienceLogoStrip() {
  const [selectedKey, setSelectedKey] = useState(null);

  const selectedEntry = useMemo(
    () => LOGO_ENTRIES.find((e) => e.key === selectedKey) || null,
    [selectedKey]
  );

  const selectedExp = selectedEntry ? byCompanyId[selectedEntry.expId] : null;
  const selectedBullets = useMemo(() => {
    if (!selectedEntry) return [];
    if (selectedEntry.customSummary) return [selectedEntry.customSummary];
    if (!selectedExp?.description) return [];
    return selectedExp.description
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }, [selectedEntry, selectedExp]);

  const handleToggleEntry = (key) => {
    setSelectedKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      className={styles.section}
      id="experience"
      aria-labelledby="home-experience-heading"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Experience &amp; Teams</span>
            <h2 id="home-experience-heading" className={styles.title}>
              Companies I&apos;ve Worked With
            </h2>
          </div>

          <div className={styles.headerActions}>
            <Link
              href="/resume/"
              className={styles.resumeBtn}
              onClick={() => trackEvent("resume_view", { source_page: "/#experience" })}
            >
              <FileText size={16} aria-hidden="true" />
              <span>View printable résumé</span>
            </Link>
            <Link href="/about/#experience" className={styles.timelineLink}>
              <span>Full timeline</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Marquee of Official Organization Logos */}
      <div className={styles.stripViewport}>
        <div className={styles.stripTrack}>
          {[0, 1].map((dup) => (
            <div key={dup} className={styles.stripSegment} aria-hidden={dup === 1}>
              {LOGO_ENTRIES.map((item) => {
                const isSelected = selectedKey === item.key;
                return (
                  <button
                    key={`${dup}-${item.key}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : undefined}
                    aria-expanded={dup === 0 ? isSelected : undefined}
                    onClick={() => handleToggleEntry(item.key)}
                    className={`${styles.logoCard} ${isSelected ? styles.logoCardActive : ""}`}
                    aria-label={`${item.name} — ${item.caption}. Click for role details.`}
                  >
                    <div className={styles.logoPlate}>
                      <img
                        src={getAssetUrl(item.logo)}
                        alt={dup === 1 ? "" : `${item.name} logo`}
                        width={item.logoWidth}
                        height={item.logoHeight}
                        loading="eager"
                        decoding="async"
                        className={styles.logoImg}
                      />
                    </div>
                    <div className={styles.logoMeta}>
                      <span className={styles.logoName}>
                        {item.name}
                        {item.current && (
                          <span className={styles.liveDot} title="Current" aria-hidden="true" />
                        )}
                      </span>
                      <span className={styles.logoCaption}>{item.caption}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.container}>
        <p className={styles.stripHint}>
          Tap or click any company logo above to inspect role details
        </p>

        {selectedEntry && selectedExp && (
          <div className={styles.detailCard} role="region" aria-label={`${selectedEntry.name} role details`}>
            <div className={styles.detailTop}>
              <div className={styles.detailBrand}>
                <div className={styles.detailPlate}>
                  <img
                    src={getAssetUrl(selectedEntry.logo)}
                    alt={`${selectedEntry.name} logo`}
                    width={selectedEntry.logoWidth}
                    height={selectedEntry.logoHeight}
                    className={styles.detailImg}
                  />
                </div>
                <div>
                  <div className={styles.detailTitleRow}>
                    <span className={styles.detailCompany}>{selectedEntry.name}</span>
                    <span className={styles.detailBadge}>{selectedExp.type}</span>
                    {selectedEntry.current && (
                      <span className={styles.currentBadge}>Current</span>
                    )}
                  </div>
                  <h3 className={styles.detailRole}>
                    {selectedEntry.key === "the-park"
                      ? "Freelance Social Media & Brand Visuals"
                      : selectedExp.role}
                  </h3>
                  <div className={styles.detailMeta}>
                    <span className={styles.detailMetaItem}>
                      <Calendar size={14} aria-hidden="true" />
                      <span>{selectedExp.duration}</span>
                    </span>
                    <span className={styles.detailMetaItem}>
                      <MapPin size={14} aria-hidden="true" />
                      <span>
                        {selectedEntry.key === "the-park"
                          ? "Bengaluru / Remote"
                          : selectedExp.location}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelectedKey(null)}
                aria-label="Close role details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <ul className={styles.detailBullets}>
              {selectedBullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            <div className={styles.detailFooter}>
              {selectedEntry.caseStudyHref && (
                <Link href={selectedEntry.caseStudyHref} className={styles.caseBtn}>
                  <span>{selectedEntry.caseStudyLabel || "View case study"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
              <Link href="/resume/" className={styles.secondaryLink}>
                Open full résumé →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
