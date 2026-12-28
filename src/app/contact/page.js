"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  MessageCircle,
  Briefcase,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from "../../lib/siteConfig";
import { trackEvent } from "../../lib/analytics";
import styles from "./page.module.css";

const ENQUIRY_TYPES = {
  role: {
    id: "role",
    label: "Hiring for a role",
    subjectLabel: "Hiring Enquiry (Product Design Role)",
    messageLabel: "About the role",
    messagePrompt: "Share the role, company and job description link.",
    messageHint: "Remote / hybrid expectations, team stage, or timeline are also helpful.",
    submitLabel: "Send role enquiry",
  },
  project: {
    id: "project",
    label: "Starting a project",
    subjectLabel: "Project Enquiry (Shopify / UX)",
    messageLabel: "About your project",
    messagePrompt: "What would you like to build or improve, and when?",
    messageHint: "Include your store or product link if you have one.",
    submitLabel: "Send project enquiry",
  },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailtoDraft(enquiryType, formData) {
  const config = ENQUIRY_TYPES[enquiryType] || ENQUIRY_TYPES.role;
  const subject = `${config.subjectLabel}${formData.name ? ` — ${formData.name}` : ""}`;
  const bodyLines = [
    `Hi Yash,`,
    ``,
    formData.message || config.messagePrompt,
    ``,
    formData.name ? `Name: ${formData.name}` : null,
    formData.email ? `Reply email: ${formData.email}` : null,
  ].filter((line) => line !== null);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join("\n")
  )}`;
}

function ContactContent() {
  const searchParams = useSearchParams();
  const initialTypeParam = searchParams.get("type");
  const sourceParam = searchParams.get("source") || "/contact/";
  const projectParam = searchParams.get("project") || "";

  const resolvedInitialType =
    initialTypeParam === "project" ? "project" : "role";

  const [enquiryType, setEnquiryType] = useState(resolvedInitialType);
  const [formState, setFormState] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: projectParam
      ? `Regarding ${projectParam}: `
      : "",
  });

  const submittingRef = useRef(false);
  const startedTrackedRef = useRef(false);
  const syncedQueryTypeRef = useRef(false);

  useEffect(() => {
    if (!syncedQueryTypeRef.current && (initialTypeParam === "role" || initialTypeParam === "project")) {
      syncedQueryTypeRef.current = true;
      setEnquiryType(initialTypeParam);
    }
  }, [initialTypeParam]);

  const activeConfig = ENQUIRY_TYPES[enquiryType];

  const trackContactStartOnce = (type) => {
    if (startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    trackEvent("contact_start", {
      source_page: sourceParam,
      enquiry_type: type,
    });
  };

  const handleSelectType = (nextType) => {
    if (nextType === enquiryType) return;
    setEnquiryType(nextType);
    if (formState === "error") {
      setFormState("idle");
      setErrorMessage("");
    }
    trackEvent("contact_start", {
      source_page: sourceParam,
      enquiry_type: nextType,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    trackContactStartOnce(enquiryType);
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (formState === "error") {
      setFormState("idle");
      setErrorMessage("");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      trackEvent("email_click", {
        source_page: "/contact/",
        destination: "copy_email",
      });
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API may be blocked; fallback to selecting mailto link silently
      setCopiedEmail(false);
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 10) {
      errors.message =
        enquiryType === "role"
          ? "Please share a few details about the role, company, or job link (at least 10 characters)."
          : "Please share a short note about what you'd like to build or improve (at least 10 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || formState === "loading") return;

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstInvalidId = Object.keys(errors)[0];
      const el = document.getElementById(firstInvalidId);
      if (el) el.focus();
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setErrorMessage("");
    setFormState("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key:
            process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
            "9997c1dd-5b7c-433e-8b57-5fbc315f3bf5",
          from_name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `${activeConfig.subjectLabel} — ${formData.name.trim()}`,
          reason: activeConfig.label,
          source_page: sourceParam,
          message: formData.message.trim(),
        }),
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (response.ok && result && result.success === true) {
        setFormState("success");
        trackEvent("contact_submit_success", {
          source_page: sourceParam,
          enquiry_type: enquiryType,
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormState("error");
        setErrorMessage(
          (result && result.message) ||
            "The form service could not confirm delivery. Your message has not been sent yet — please retry or use the email draft below."
        );
      }
    } catch {
      setFormState("error");
      setErrorMessage(
        "Could not reach the form service. Your message has not been sent — please retry or open an email draft instead."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const mailtoDraftHref = buildMailtoDraft(enquiryType, formData);

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.info}>
            <span className={styles.eyebrow}>Get in Touch</span>
            <h1 className={styles.title}>Have a role or project in mind?</h1>
            <p className={styles.subtitle}>
              Based in Bengaluru and working remotely with international teams. Choose the path
              that fits best or reach out directly below.
            </p>

            <div className={styles.details}>
              <div className={styles.detailCard}>
                <div className={styles.detailRow}>
                  <Mail className={styles.icon} size={20} aria-hidden="true" />
                  <div className={styles.detailText}>
                    <span className={styles.label}>Direct Email</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className={styles.valueLink}
                      onClick={() =>
                        trackEvent("email_click", {
                          source_page: "/contact/",
                          destination: "mailto",
                        })
                      }
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? "Email copied to clipboard" : "Copy email address"}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
                onClick={() =>
                  trackEvent("linkedin_click", {
                    source_page: "/contact/",
                    destination: "linkedin",
                  })
                }
              >
                <ExternalLink className={styles.icon} size={20} aria-hidden="true" />
                <div className={styles.detailText}>
                  <span className={styles.label}>LinkedIn</span>
                  <span className={styles.value}>linkedin.com/in/yashsrivastavaa035</span>
                </div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
              >
                <MessageCircle className={styles.icon} size={20} aria-hidden="true" />
                <div className={styles.detailText}>
                  <span className={styles.label}>WhatsApp / Phone</span>
                  <span className={styles.value}>{PHONE_DISPLAY}</span>
                </div>
              </a>

              <div className={styles.locationRow}>
                <MapPin className={styles.iconMuted} size={18} aria-hidden="true" />
                <span>Bengaluru, India · Open to remote roles globally</span>
              </div>
            </div>
          </div>

          <section className={styles.formPanel} aria-label="Contact form">
            <div
              className={styles.toggleBar}
              role="group"
              aria-label="Choose enquiry type"
            >
              <button
                type="button"
                aria-pressed={enquiryType === "role"}
                className={`${styles.toggleBtn} ${
                  enquiryType === "role" ? styles.toggleBtnActive : ""
                }`}
                onClick={() => handleSelectType("role")}
              >
                <Briefcase size={16} aria-hidden="true" />
                <span>Hiring for a role</span>
              </button>
              <button
                type="button"
                aria-pressed={enquiryType === "project"}
                className={`${styles.toggleBtn} ${
                  enquiryType === "project" ? styles.toggleBtnActive : ""
                }`}
                onClick={() => handleSelectType("project")}
              >
                <Sparkles size={16} aria-hidden="true" />
                <span>Starting a project</span>
              </button>
            </div>

            {formState === "success" ? (
              <div className={styles.successBox} role="status" aria-live="polite">
                <CheckCircle2 size={44} className={styles.successIcon} aria-hidden="true" />
                <h2 className={styles.successTitle}>Enquiry delivered</h2>
                <p className={styles.successText}>
                  Thanks for reaching out. Your{" "}
                  {enquiryType === "role" ? "role enquiry" : "project enquiry"} has been submitted
                  successfully. I&apos;ll reply to your email directly.
                </p>
                <button
                  type="button"
                  className={styles.submitBtn}
                  onClick={() => {
                    setFormState("idle");
                    startedTrackedRef.current = false;
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    className={`${styles.input} ${fieldErrors.name ? styles.inputError : ""}`}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "name-error" : undefined}
                    required
                  />
                  {fieldErrors.name && (
                    <p id="name-error" className={styles.fieldError} role="alert">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className={`${styles.input} ${fieldErrors.email ? styles.inputError : ""}`}
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    required
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className={styles.fieldError} role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>
                    {activeConfig.messageLabel}
                  </label>
                  <p id="message-hint" className={styles.fieldHint}>
                    {activeConfig.messageHint}
                  </p>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={`${styles.input} ${styles.textarea} ${
                      fieldErrors.message ? styles.inputError : ""
                    }`}
                    placeholder={activeConfig.messagePrompt}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "message-hint message-error" : "message-hint"
                    }
                    required
                  />
                  {fieldErrors.message && (
                    <p id="message-error" className={styles.fieldError} role="alert">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {formState === "error" && (
                  <div className={styles.errorBox} role="alert" aria-live="assertive">
                    <div className={styles.errorHeader}>
                      <AlertCircle size={20} aria-hidden="true" />
                      <span>Message was not sent</span>
                    </div>
                    <p className={styles.errorText}>{errorMessage}</p>
                    <div className={styles.errorActions}>
                      <button
                        type="submit"
                        className={styles.retryBtn}
                        disabled={formState === "loading"}
                      >
                        <RotateCcw size={15} aria-hidden="true" />
                        <span>Try again</span>
                      </button>
                      <a
                        href={mailtoDraftHref}
                        className={styles.mailtoFallback}
                        onClick={() =>
                          trackEvent("email_click", {
                            source_page: "/contact/",
                            destination: "mailto_fallback",
                          })
                        }
                      >
                        <Mail size={15} aria-hidden="true" />
                        <span>Open email draft instead</span>
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={formState === "loading"}
                  aria-busy={formState === "loading"}
                >
                  {formState === "loading" ? (
                    <>
                      <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
                      <span>Sending enquiry…</span>
                    </>
                  ) : (
                    <span>{activeConfig.submitLabel}</span>
                  )}
                </button>

                <p className={styles.privacyNote}>
                  Submissions are delivered via Web3Forms. Prefer email?{" "}
                  <a href={mailtoDraftHref} className={styles.inlineDraftLink}>
                    Open email draft instead
                  </a>
                  .
                </p>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.main}>
          <div className={styles.container}>
            <h1 className={styles.title}>Have a role or project in mind?</h1>
            <p className={styles.subtitle}>Loading contact options…</p>
          </div>
        </main>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
