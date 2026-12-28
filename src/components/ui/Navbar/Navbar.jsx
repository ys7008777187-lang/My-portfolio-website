"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import BrandLogo from "../BrandLogo/BrandLogo";
import { trackEvent } from "../../../lib/analytics";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/creative-studio/", label: "Creative Studio" },
  { href: "/resume/", label: "Résumé" },
];

function isRouteActive(pathname, href) {
  const cleanPath = pathname === "/" ? "/" : pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/work/") {
    return cleanPath.startsWith("/work/") && !cleanPath.startsWith("/work/graphics/") && !cleanPath.startsWith("/work/video-edits/");
  }
  if (href === "/creative-studio/") {
    return (
      cleanPath.startsWith("/creative-studio/") ||
      cleanPath.startsWith("/work/graphics/") ||
      cleanPath.startsWith("/work/video-edits/")
    );
  }
  return cleanPath === href || cleanPath.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const mobileCloseRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileOpen]);

  const handleLinkClick = (href) => {
    setIsMobileOpen(false);
    if (href === "/resume/") {
      trackEvent("resume_view", { source_page: pathname });
    }
  };

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
      data-print-hide="true"
    >
      <nav className={styles.nav} aria-label="Primary navigation">
        {/* Custom YS Crest Brand Mark */}
        <Link href="/" className={styles.logoBadge} aria-label="Yash Srivastava — Home">
          <BrandLogo size={42} wordmark="YASH" submark="PRODUCT DESIGN" />
        </Link>

        {/* Desktop Navigation */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => {
            const isActive = isRouteActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleLinkClick(link.href)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className={styles.actions}>
          <Link
            href="/contact/"
            className={styles.contactCta}
            onClick={() =>
              trackEvent("contact_start", {
                source_page: pathname,
                enquiry_type: "general",
              })
            }
          >
            Contact Yash
          </Link>

          <ThemeToggle />

          <button
            ref={toggleBtnRef}
            type="button"
            className={styles.mobileToggle}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={styles.mobileMenu}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.mobileTopBar}>
            <Link
              href="/"
              className={styles.logoBadge}
              onClick={() => setIsMobileOpen(false)}
              aria-label="Yash Srivastava — Home"
            >
              <BrandLogo size={42} wordmark="YASH" submark="PRODUCT DESIGN" />
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              className={styles.mobileToggle}
              onClick={() => {
                setIsMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className={styles.mobileLinks}>
            <li>
              <Link
                href="/"
                className={`${styles.mobileLink} ${pathname === "/" ? styles.mobileLinkActive : ""}`}
                onClick={() => setIsMobileOpen(false)}
              >
                Home
              </Link>
            </li>
            {navLinks.map((link) => {
              const isActive = isRouteActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleLinkClick(link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/blog/"
                className={`${styles.mobileLink} ${pathname.startsWith("/blog") ? styles.mobileLinkActive : ""}`}
                onClick={() => setIsMobileOpen(false)}
              >
                Blog
              </Link>
            </li>
          </ul>

          <div className={styles.mobileFooterActions}>
            <Link
              href="/contact/"
              className={styles.mobileCta}
              onClick={() => {
                setIsMobileOpen(false);
                trackEvent("contact_start", {
                  source_page: pathname,
                  enquiry_type: "general",
                });
              }}
            >
              Contact Yash
            </Link>
            <div className={styles.mobileQuickPaths}>
              <Link
                href="/product-designer/"
                className={styles.mobileSubLink}
                onClick={() => setIsMobileOpen(false)}
              >
                For Recruiters
              </Link>
              <Link
                href="/shopify-developer/"
                className={styles.mobileSubLink}
                onClick={() => setIsMobileOpen(false)}
              >
                For Shopify Clients
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
