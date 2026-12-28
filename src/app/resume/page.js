"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Printer, ExternalLink, MessageSquare } from "lucide-react";
import profile from "../../data/profile.json";
import experience from "../../data/experience.json";
import education from "../../data/education.json";
import projectsData from "../../data/projects.json";
import { getSelectedHomeProjects } from "../../data/featuredProjectsConfig";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  SITE_URL,
  WHATSAPP_URL,
  PHONE_DISPLAY,
} from "../../lib/siteConfig";
import { trackEvent } from "../../lib/analytics";
import styles from "./page.module.css";

const selectedProjects = getSelectedHomeProjects(projectsData);

const skillGroups = [
  {
    label: "Product & UX",
    items: "User research, JTBD, information architecture, wireframing, user flows, usability testing, heuristic evaluation, competitor audits, RICE prioritization",
  },
  {
    label: "UI & Design Systems",
    items: "Figma, FigJam, Auto Layout, design tokens, components & variants, dev mode specs, micro-interactions, Lottie / Rive, WCAG 2.1 AA contrast checks",
  },
  {
    label: "eCommerce & Build",
    items: "Shopify B2B storefronts, Liquid templates, HTML5, CSS3, Tailwind CSS, basic React, end-to-end functional QA, mobile responsiveness testing",
  },
  {
    label: "Brand, Marketing & SEO",
    items: "On-page SEO (collections, product metadata, URL taxonomy), social media management, digital ad creatives, Illustrator, Photoshop, After Effects, packaging & menu design, video reels",
  },
];

export default function ResumePage() {
  useEffect(() => {
    trackEvent("resume_view", { source_page: "/resume/" });
  }, []);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.toolbar} data-print-hide="true">
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
        <div className={styles.toolbarActions}>
          <Link
            href="/contact/?type=role&source=resume"
            className={styles.contactBtn}
          >
            <MessageSquare size={16} aria-hidden="true" />
            <span>Discuss a role</span>
          </Link>
          <button
            type="button"
            onClick={handlePrint}
            className={styles.printBtn}
          >
            <Printer size={16} aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      <article className={styles.sheet} aria-label="Yash Srivastava Résumé">
        <header className={styles.header}>
          <div className={styles.identity}>
            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.role}>{profile.role}</p>
            <p className={styles.location}>
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location} · {profile.availability}</span>
            </p>
          </div>

          <div className={styles.contactList}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={styles.contactItem}
              onClick={() =>
                trackEvent("email_click", {
                  source_page: "/resume/",
                  destination: "mailto",
                })
              }
            >
              <Mail size={14} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
              onClick={() =>
                trackEvent("linkedin_click", {
                  source_page: "/resume/",
                  destination: "linkedin",
                })
              }
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>linkedin.com/in/yashsrivastavaa035</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span>WhatsApp: {PHONE_DISPLAY}</span>
            </a>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span>yashsrivastava.co.in</span>
            </a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="resume-summary">
          <h2 id="resume-summary" className={styles.sectionTitle}>
            Summary
          </h2>
          <p className={styles.summaryText}>
            Product designer specializing in B2B SaaS dashboards, complex onboarding workflows, and
            Shopify wholesale storefronts. Experienced working remotely with international
            stakeholders from discovery and Figma systems through implementation handoff and
            end-to-end QA testing. Currently working remotely with GM Imports Australia while open
            to international remote product design roles and selected Shopify/UX projects.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="resume-experience">
          <h2 id="resume-experience" className={styles.sectionTitle}>
            Experience
          </h2>
          <div className={styles.experienceList}>
            {experience.map((item) => {
              const bullets = item.description
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean);
              return (
                <div key={item.id} className={styles.expItem}>
                  <div className={styles.expHeader}>
                    <div>
                      <h3 className={styles.expRole}>{item.role}</h3>
                      <p className={styles.expCompany}>
                        {item.company} · {item.location}
                      </p>
                    </div>
                    <div className={styles.expMeta}>
                      <span className={styles.expDuration}>{item.duration}</span>
                      <span className={styles.expType}>{item.type}</span>
                    </div>
                  </div>
                  <ul className={styles.bulletList}>
                    {bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="resume-projects">
          <h2 id="resume-projects" className={styles.sectionTitle}>
            Selected Case Studies
          </h2>
          <div className={styles.projectGrid}>
            {selectedProjects.map((project) => (
              <div key={project.id} className={styles.projectItem}>
                <div className={styles.projectTop}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <span className={styles.projectStatus}>{project.statusBadge}</span>
                </div>
                <p className={styles.projectRole}>{project.role}</p>
                <p className={styles.projectDesc}>{project.contribution}</p>
                <Link
                  href={project.caseStudyHref}
                  className={styles.projectLink}
                  data-print-hide="true"
                >
                  View case study →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="resume-skills">
          <h2 id="resume-skills" className={styles.sectionTitle}>
            Core Skills
          </h2>
          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <div key={group.label} className={styles.skillGroup}>
                <h3 className={styles.skillLabel}>{group.label}</h3>
                <p className={styles.skillItems}>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="resume-education">
          <h2 id="resume-education" className={styles.sectionTitle}>
            Education
          </h2>
          <div className={styles.educationList}>
            {education.map((edu) => (
              <div key={edu.id} className={styles.eduItem}>
                <div className={styles.eduHeader}>
                  <div>
                    <h3 className={styles.eduDegree}>{edu.degree}</h3>
                    <p className={styles.eduSchool}>
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                  <span className={styles.expDuration}>{edu.duration}</span>
                </div>
                {Array.isArray(edu.coursework) && edu.coursework.length > 0 && (
                  <p className={styles.coursework}>
                    <strong>Relevant coursework:</strong> {edu.coursework.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <footer className={styles.sheetFooter}>
          <p>
            Note: No static PDF file is hosted yet — use{" "}
            <strong>Print / Save as PDF</strong> in your browser to export a clean A4/Letter copy.
          </p>
        </footer>
      </article>
    </main>
  );
}
