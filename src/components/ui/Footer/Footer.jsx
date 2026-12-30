"use client";
import Link from "next/link";
import { Linkedin, Instagram, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import BrandLogo from "../BrandLogo/BrandLogo";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  WHATSAPP_URL,
} from "../../../lib/siteConfig";
import { trackEvent } from "../../../lib/analytics";
import styles from "./Footer.module.css";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/creative-studio/", label: "Creative Studio" },
  { href: "/resume/", label: "Résumé" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
];

const audienceLinks = [
  { href: "/product-designer/", label: "For Recruiters" },
  { href: "/shopify-developer/", label: "For Shopify Clients" },
  { href: "/work/uiux/", label: "All UI/UX Case Studies" },
  { href: "/work/graphics/", label: "Graphics & Packaging" },
  { href: "/work/video-edits/", label: "Video Edits & Reels" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-print-hide="true">
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <BrandLogo size={44} wordmark="Yash Srivastava" />
            </Link>
            <p className={styles.tagline}>
              Product Designer for B2B SaaS &amp; eCommerce
            </p>
            <p className={styles.location}>
              Bengaluru, India · Open to remote roles and selected freelance projects
            </p>
          </div>

          <div className={styles.linksGrid}>
            <div className={styles.linkColumn}>
              <h3 className={styles.columnTitle}>Navigation</h3>
              <ul className={styles.linkList}>
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className={styles.link}
                      onClick={() => {
                        if (link.href === "/resume/") trackEvent("resume_view");
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h3 className={styles.columnTitle}>Explore</h3>
              <ul className={styles.linkList}>
                {audienceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h3 className={styles.columnTitle}>Connect</h3>
              <ul className={styles.linkList}>
                <li>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={styles.socialLink}
                    onClick={() => trackEvent("linkedin_click", { destination: "footer" })}
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} className={styles.externalIcon} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <Instagram size={16} aria-hidden="true" />
                    <span>Instagram (@chitranga420)</span>
                    <ArrowUpRight size={13} className={styles.externalIcon} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight size={13} className={styles.externalIcon} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className={styles.emailLink}
                    onClick={() => trackEvent("email_click", { destination: "footer" })}
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Yash Srivastava. All rights reserved.
          </p>
          <p className={styles.credits}>
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
