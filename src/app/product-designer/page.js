import Link from "next/link";
import { ArrowRight, FileText, MapPin, Briefcase, CheckCircle2 } from "lucide-react";
import SelectedWork from "../../components/home/SelectedWork/SelectedWork";
import experience from "../../data/experience.json";
import { LINKEDIN_URL } from "../../lib/siteConfig";
import styles from "./page.module.css";

const strengths = [
  {
    title: "Complex B2B Workflows",
    detail:
      "Breaking down multi-step onboarding, wholesale ordering, quote flows, and tax/pricing tables into clear, low-friction steps.",
  },
  {
    title: "Figma Systems & Handoff",
    detail:
      "Structured tokens, component variants, interactive states, and edge-case specs so developers receive clear, build-ready screens.",
  },
  {
    title: "Practical Build & QA Eye",
    detail:
      "Comfortable shipping HTML/CSS and Shopify Liquid changes directly, then running functional and mobile responsiveness QA.",
  },
];

export default function ProductDesignerPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="pd-heading">
        <div className={styles.container}>
          <span className={styles.eyebrow}>For Recruiters &amp; Hiring Managers</span>
          <h1 id="pd-heading" className={styles.title}>
            Product Designer for B2B SaaS &amp; eCommerce
          </h1>
          <p className={styles.lead}>
            I&apos;m Yash Srivastava, based in Bengaluru and working remotely with GM Imports
            Australia. I focus on dashboards, multi-role workflows, wholesale eCommerce, and clear
            Figma-to-engineering handoff.
          </p>

          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <MapPin size={16} aria-hidden="true" />
              Bengaluru, India · Remote-ready
            </span>
            <span className={styles.metaItem}>
              <Briefcase size={16} aria-hidden="true" />
              Open to international remote roles
            </span>
          </div>

          <div className={styles.ctaRow}>
            <Link
              href="/contact/?type=role&source=product-designer"
              className={styles.primaryBtn}
            >
              <span>Discuss a role</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/resume/" className={styles.secondaryBtn}>
              <FileText size={16} aria-hidden="true" />
              <span>View résumé</span>
            </Link>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.textLink}
            >
              LinkedIn profile →
            </a>
          </div>
        </div>
      </section>

      <SelectedWork
        id="pd-work"
        heading="Featured Case Studies"
        subtitle="Four projects showing how I approach B2B wholesale UX, multi-role dashboards, mobile onboarding, and SaaS information hierarchy."
        showFooterLinks={false}
        sourcePage="/product-designer/"
      />

      <section className={styles.section} aria-labelledby="pd-strengths">
        <div className={styles.container}>
          <h2 id="pd-strengths" className={styles.sectionTitle}>
            How I contribute to a product team
          </h2>
          <div className={styles.strengthGrid}>
            {strengths.map((item) => (
              <div key={item.title} className={styles.strengthCard}>
                <CheckCircle2 size={20} className={styles.strengthIcon} aria-hidden="true" />
                <h3 className={styles.cardHeading}>{item.title}</h3>
                <p className={styles.cardText}>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="pd-experience">
        <div className={styles.container}>
          <h2 id="pd-experience" className={styles.sectionTitle}>
            Verified Role History
          </h2>
          <div className={styles.timeline}>
            {experience.map((item) => (
              <article key={item.id} className={styles.timelineItem}>
                <div className={styles.timelineHeader}>
                  <div>
                    <h3 className={styles.roleTitle}>{item.role}</h3>
                    <p className={styles.companyLine}>
                      {item.company} · {item.location}
                    </p>
                  </div>
                  <div className={styles.roleBadges}>
                    <span className={styles.badge}>{item.type}</span>
                    <span className={styles.duration}>{item.duration}</span>
                  </div>
                </div>
                <p className={styles.roleSummary}>
                  {item.description.split("\n")[0]}
                </p>
              </article>
            ))}
          </div>

          <div className={styles.bottomCta}>
            <div>
              <h2 className={styles.bottomTitle}>Hiring for a remote product designer?</h2>
              <p className={styles.bottomSubtitle}>
                Share the role, company, and job description link — I reply promptly via email or
                LinkedIn.
              </p>
            </div>
            <div className={styles.ctaRow}>
              <Link
                href="/contact/?type=role&source=product-designer-footer"
                className={styles.primaryBtn}
              >
                <span>Discuss a role</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/resume/" className={styles.secondaryBtn}>
                <span>Print / Save résumé</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
