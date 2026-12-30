"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { getAssetUrl } from "@/lib/assetUrl";
import { trackEvent } from "@/lib/analytics";
import "../../home/Hero/yashHero.css";

const NAV_LINKS = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/creative-studio/", label: "Creative Studio" },
  { href: "/resume/", label: "Résumé" },
];

function isRouteActive(pathname, href) {
  const cleanPath = pathname === "/" ? "/" : pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/work/") {
    return (
      cleanPath.startsWith("/work/") &&
      !cleanPath.startsWith("/work/graphics/") &&
      !cleanPath.startsWith("/work/video-edits/")
    );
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

/**
 * Unified top navigation bar shared across all portfolio routes with scroll-direction reveal.
 */
export default function HomeHeader({ withSpacer = false }) {
  const pathname = usePathname() || "/";
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [brandAnimTick, setBrandAnimTick] = useState(0);
  const [scrollState, setScrollState] = useState({ path: pathname, scrolled: false, hidden: false });

  const menuOpenRef = useRef(false);
  const shellRef = useRef(null);
  const navRef = useRef(null);
  const menuBtnRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const canAutoHideRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    const isInsideMenuOrToggle = (target) =>
      Boolean(
        (navRef.current && navRef.current.contains(target)) ||
          (menuBtnRef.current && menuBtnRef.current.contains(target))
      );

    const handlePointerDown = (e) => {
      if (!isInsideMenuOrToggle(e.target) && menuOpenRef.current) {
        setMenuOpen(false);
      }
    };

    const handleFocusIn = (e) => {
      if (!isInsideMenuOrToggle(e.target) && menuOpenRef.current) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && menuOpenRef.current) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);

    const shell = shellRef.current;
    let observer = null;
    if (shell && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        if (shell.clientWidth > 930 && menuOpenRef.current) {
          setMenuOpen(false);
        }
      });
      observer.observe(shell);
    }

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    canAutoHideRef.current = false;

    let settleTimer = null;
    const armAutoHide = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        lastScrollYRef.current = Math.max(0, window.scrollY);
        canAutoHideRef.current = true;
      }, 250);
    };

    if (document.readyState === "complete") {
      armAutoHide();
    } else {
      window.addEventListener("load", armAutoHide, { once: true });
    }

    const handlePageShow = () => {
      lastScrollYRef.current = Math.max(0, window.scrollY);
      canAutoHideRef.current = false;
      setScrollState({ path: pathname, scrolled: window.scrollY > 24, hidden: false });
      armAutoHide();
    };

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const scrolled = currentY > 24;

      if (!canAutoHideRef.current || currentY <= 80) {
        setScrollState({ path: pathname, scrolled, hidden: false });
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 4) {
        setScrollState((prev) =>
          prev.path === pathname && prev.scrolled === scrolled
            ? prev
            : { path: pathname, scrolled, hidden: prev.path === pathname ? prev.hidden : false }
        );
        return;
      }

      lastScrollYRef.current = currentY;
      setScrollState((prev) => ({
        path: pathname,
        scrolled,
        hidden: delta > 6 ? true : delta < -4 ? false : prev.path === pathname ? prev.hidden : false,
      }));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      window.removeEventListener("load", armAutoHide);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [pathname]);

  const closeMenu = () => setMenuOpen(false);

  const handleBrandClick = () => {
    closeMenu();
    setBrandAnimTick((t) => t + 1);
  };

  const wordmarkTextSrc = getAssetUrl(
    theme === "light"
      ? "/images/brand/wordmark-text-light.webp"
      : "/images/brand/wordmark-text-dark.webp"
  );
  const wordmarkSwooshSrc = getAssetUrl("/images/brand/wordmark-swoosh.webp");
  const wordmarkStarSrc = getAssetUrl("/images/brand/wordmark-star.webp");

  const handleMenuToggle = () => {
    if (!menuOpen) {
      flushSync(() => setMenuOpen(true));
      navRef.current?.querySelector("a")?.focus();
      return;
    }
    setMenuOpen(false);
  };

  const handleThemeToggle = () => {
    toggleTheme();
    closeMenu();
  };

  const isScrolled = scrollState.path === pathname && scrollState.scrolled;
  const shouldHide = scrollState.path === pathname && scrollState.hidden && !menuOpen;
  const themeLabel = theme === "light" ? "Use dark theme" : "Use light theme";

  return (
    <>
      {withSpacer && (
        <div className="yh-band yh-band-spacer" aria-hidden="true" data-print-hide="true">
          <div className="yh-shell">
            <div className="yh-bar yh-bar-spacer" />
          </div>
        </div>
      )}

      <div
        className={`yh-band yh-band-header${isScrolled ? " yh-scrolled" : ""}${
          shouldHide ? " yh-hidden" : ""
        }`}
        data-nav-hidden={shouldHide ? "true" : "false"}
        data-print-hide="true"
      >
        <div className="yh-shell" ref={shellRef}>
          <header className="yh-bar">
            <Link
              prefetch={false}
              className="yh-brand"
              aria-label="Yash Srivastava home"
              href="/"
              onClick={handleBrandClick}
            >
              <span
                key={brandAnimTick}
                className={`yh-logo-layers${brandAnimTick > 0 ? " is-animating" : ""}`}
                aria-hidden="true"
              >
                <img
                  className="yh-word-text"
                  src={wordmarkTextSrc}
                  width={760}
                  height={147}
                  alt=""
                  draggable={false}
                />
                <img
                  className="yh-word-swoosh"
                  src={wordmarkSwooshSrc}
                  width={760}
                  height={147}
                  alt=""
                  draggable={false}
                />
                <img
                  className="yh-word-star"
                  src={wordmarkStarSrc}
                  width={760}
                  height={147}
                  alt=""
                  draggable={false}
                />
                <span className="yh-logo-spark" />
              </span>
            </Link>

            <nav
              ref={navRef}
              className="yh-nav"
              id="yh-nav"
              aria-label="Main"
              data-open={menuOpen ? "true" : "false"}
              onClick={closeMenu}
            >
              {NAV_LINKS.map((link) => {
                const active = isRouteActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    prefetch={false}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={
                      link.href === "/resume/"
                        ? () => trackEvent("resume_view", { source_page: `${pathname}_header` })
                        : undefined
                    }
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="yh-actions">
              <Link
                prefetch={false}
                className="yh-button yh-primary yh-contact"
                href="/contact/"
                onClick={() =>
                  trackEvent("contact_start", { source_page: pathname, enquiry_type: "general" })
                }
              >
                <span>Let’s talk</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </Link>

              <button
                className="yh-theme"
                type="button"
                aria-label={themeLabel}
                title={themeLabel}
                onClick={handleThemeToggle}
              >
                <svg className="yh-sun" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.6" />
                  <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
                </svg>
                <svg className="yh-moon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.3 14A9.4 9.4 0 0 1 10 2.7 9.4 9.4 0 1 0 21.3 14Z" />
                </svg>
              </button>

              <button
                ref={menuBtnRef}
                className="yh-menu"
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-controls="yh-nav"
                aria-expanded={menuOpen}
                onClick={handleMenuToggle}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={menuOpen ? "M5 5l14 14M19 5 5 19" : "M3 7h18M3 17h18"} />
                </svg>
              </button>
            </div>
          </header>
        </div>
      </div>
    </>
  );
}
