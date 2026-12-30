"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Copy, Check, Linkedin, MessageCircle } from "lucide-react";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "../../../lib/siteConfig";
import { trackEvent } from "../../../lib/analytics";
import styles from "./ContactCTA.module.css";

export default function ContactCTA({ sourcePage = "contact-cta" }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    trackEvent("email_click", { source_page: sourcePage, destination: "copy" });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className={styles.section} id="contact" aria-labelledby="cta-heading">
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.copyCol}>
            <span className={styles.eyebrow}>Get in touch</span>
            <h2 id="cta-heading" className={styles.title}>
              Have a role or project in mind?
            </h2>
            <p className={styles.subtitle}>
              Based in Bengaluru, India and open to international remote product design roles as well as selected Shopify and UX projects.
            </p>

            <div className={styles.pathButtons}>
              <Link
                href={`/contact/?type=role&source=${encodeURIComponent(sourcePage)}`}
                prefetch={false}
                className={styles.primaryBtn}
                onClick={() =>
                  trackEvent("contact_start", {
                    source_page: sourcePage,
                    enquiry_type: "role",
                  })
                }
              >
                <span>Hiring for a role</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={`/contact/?type=project&source=${encodeURIComponent(sourcePage)}`}
                prefetch={false}
                className={styles.secondaryBtn}
                onClick={() =>
                  trackEvent("contact_start", {
                    source_page: sourcePage,
                    enquiry_type: "project",
                  })
                }
              >
                <span>Starting a project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.channelsCol}>
            <div className={styles.emailBox}>
              <span className={styles.channelLabel}>Direct email</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={styles.emailLink}
                onClick={() => trackEvent("email_click", { source_page: sourcePage, destination: "mailto" })}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyBtn}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied email" : "Copy email"}</span>
              </button>
            </div>

            <div className={styles.socialRow}>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className={styles.socialPill}
                onClick={() => trackEvent("linkedin_click", { source_page: sourcePage, destination: "cta" })}
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialPill}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
