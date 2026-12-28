"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import CreativeBook from "../../ui/CreativeBook/CreativeBook";
import { graphicsProjects } from "../../../data/graphicsProjects";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./ChitrangaBookcase.module.css";

const BOOK_CATEGORIES = [
  { id: "all", label: "All Interactive Books" },
  { id: "chitranga", label: "Chitranga Comics" },
  { id: "editorial", label: "Catalogues & Books" },
];

const chitrangaOrder = [
  "are-we-free",
  "the-nexus-point-issue-3",
  "the-nexus-point-issue-2",
  "the-nexus-point-book",
];

const allInteractiveBooks = graphicsProjects
  .filter((item) => item.isCarouselBook && Array.isArray(item.images) && item.images.length > 0)
  .sort((a, b) => {
    const aIdx = chitrangaOrder.indexOf(a.id);
    const bIdx = chitrangaOrder.indexOf(b.id);
    const aRank = aIdx === -1 ? 99 : aIdx;
    const bRank = bIdx === -1 ? 99 : bIdx;
    return aRank - bRank;
  });

/**
 * Interactive Chitranga Comics & Interactive Books showcase:
 * renders all Chitranga issues + editorial catalogues with filter tabs, a book
 * dropdown selector, cover shelf cards, and an inline 3D corner-flipping reader.
 */
export default function ChitrangaBookcase({ sectionNumber = "" }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedBookId, setSelectedBookId] = useState(
    allInteractiveBooks[0]?.id || "are-we-free"
  );
  const [zoomState, setZoomState] = useState(null);

  const deskRef = useRef(null);

  const filterCounts = useMemo(
    () => ({
      all: allInteractiveBooks.length,
      chitranga: allInteractiveBooks.filter((b) => b.category === "Chitranga Comics").length,
      editorial: allInteractiveBooks.filter((b) => b.category !== "Chitranga Comics").length,
    }),
    []
  );

  const visibleBooks = useMemo(() => {
    if (activeFilter === "chitranga") {
      return allInteractiveBooks.filter((b) => b.category === "Chitranga Comics");
    }
    if (activeFilter === "editorial") {
      return allInteractiveBooks.filter((b) => b.category !== "Chitranga Comics");
    }
    return allInteractiveBooks;
  }, [activeFilter]);

  const activeBookIndex = useMemo(() => {
    const idx = visibleBooks.findIndex((b) => b.id === selectedBookId);
    return idx >= 0 ? idx : 0;
  }, [visibleBooks, selectedBookId]);

  const activeBook = visibleBooks[activeBookIndex] || allInteractiveBooks[0];

  useEffect(() => {
    if (!zoomState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      const total = zoomState.book.images.length;
      if (e.key === "Escape") {
        setZoomState(null);
      } else if (e.key === "ArrowRight") {
        setZoomState((prev) =>
          prev ? { ...prev, pageIndex: (prev.pageIndex + 1) % total } : null
        );
      } else if (e.key === "ArrowLeft") {
        setZoomState((prev) =>
          prev ? { ...prev, pageIndex: (prev.pageIndex - 1 + total) % total } : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomState]);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList =
      filterId === "chitranga"
        ? allInteractiveBooks.filter((b) => b.category === "Chitranga Comics")
        : filterId === "editorial"
          ? allInteractiveBooks.filter((b) => b.category !== "Chitranga Comics")
          : allInteractiveBooks;
    if (nextList.length && !nextList.some((b) => b.id === selectedBookId)) {
      setSelectedBookId(nextList[0].id);
    }
  };

  const handleSelectBook = (bookId, { scrollToReader = false } = {}) => {
    setSelectedBookId(bookId);
    if (scrollToReader) {
      deskRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const stepBook = (delta) => {
    if (visibleBooks.length <= 1) return;
    const nextIdx =
      (activeBookIndex + delta + visibleBooks.length) % visibleBooks.length;
    setSelectedBookId(visibleBooks[nextIdx].id);
  };

  if (!activeBook) return null;

  return (
    <>
      <section className={styles.section} id="chitranga-books">
        <div className={styles.container}>
          {/* ── Section Header ── */}
          <div className={styles.header}>
            <div className={styles.headerTop}>
              <div className={styles.headerTitleGroup}>
                {sectionNumber && <span className={styles.sectionNumber}>{sectionNumber}</span>}
                <h2 className={styles.title}>CHITRANGA &amp; INTERACTIVE BOOKS</h2>
              </div>

              <Link href="/work/graphics" className={styles.viewAllBtn}>
                <span>{`ALL BOOKS & ARTWORKS`}</span>
                <ArrowRight size={17} />
              </Link>
            </div>

            <p className={styles.subtitle}>
              FLIP EVERY CHITRANGA COMIC ISSUE &amp; INTERACTIVE BOOK PAGE BY PAGE RIGHT HERE — SELECT ANY BOOK BELOW.
            </p>
          </div>

          {/* ── Filter Tabs + Select Any Book Dropdown ── */}
          <div className={styles.toolbar}>
            <div
              className={styles.filterBar}
              role="tablist"
              aria-label="Filter interactive books"
            >
              {BOOK_CATEGORIES.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.filterBtn} ${
                      isActive ? styles.filterBtnActive : ""
                    }`}
                    onClick={() => handleFilterChange(tab.id)}
                  >
                    {`${tab.label} (${filterCounts[tab.id]})`}
                  </button>
                );
              })}
            </div>

            <div className={styles.bookSelectorBox}>
              <BookOpen size={16} className={styles.selectorIcon} />
              <select
                className={styles.bookSelect}
                value={activeBook.id}
                onChange={(e) =>
                  handleSelectBook(e.target.value, { scrollToReader: true })
                }
                aria-label="Choose an interactive book to read"
              >
                {visibleBooks.map((book) => (
                  <option key={book.id} value={book.id}>
                    {`${book.title} (${book.images.length} Pages)`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ── Book Shelf Switcher Strip ── */}
          <div className={styles.shelfGrid} role="list" aria-label="Interactive books shelf">
            {visibleBooks.map((book, idx) => {
              const isSelected = book.id === activeBook.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  role="listitem"
                  className={`${styles.bookCard} ${
                    isSelected ? styles.bookCardActive : ""
                  }`}
                  onClick={() =>
                    handleSelectBook(book.id, { scrollToReader: true })
                  }
                >
                  <div className={styles.bookCoverWrap}>
                    <img
                      src={getOptimizedUrl(book.image, { thumbnail: true })}
                      alt={book.title}
                      className={styles.bookCoverImg}
                      decoding="async"
                    />
                    <span className={styles.bookPageBadge}>
                      {`${book.images.length}P`}
                    </span>
                    {isSelected && (
                      <span className={styles.readingBadge}>READING</span>
                    )}
                  </div>
                  <div className={styles.bookCardBody}>
                    <span className={styles.bookCategoryTag}>
                      {`${String(idx + 1).padStart(2, "0")} · ${book.category}`}
                    </span>
                    <span className={styles.bookCardTitle}>{book.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Live 3D Flipbook Reader Desk ── */}
          <div ref={deskRef} className={styles.readerBox}>
            <div className={styles.readerHeader}>
              <div className={styles.readerMeta}>
                <span className={styles.readerCategory}>
                  {`${activeBook.category.toUpperCase()} · ${activeBook.images.length} PAGES`}
                </span>
                <h3 className={styles.readerTitle}>{activeBook.title}</h3>
              </div>

              <div className={styles.readerNav}>
                <button
                  type="button"
                  className={styles.bookStepBtn}
                  onClick={() => stepBook(-1)}
                  aria-label="Previous interactive book"
                >
                  <ChevronLeft size={16} />
                  <span>PREV BOOK</span>
                </button>
                <span className={styles.bookCounter}>
                  {`${activeBookIndex + 1} / ${visibleBooks.length}`}
                </span>
                <button
                  type="button"
                  className={styles.bookStepBtn}
                  onClick={() => stepBook(1)}
                  aria-label="Next interactive book"
                >
                  <span>NEXT BOOK</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className={styles.readerStage}>
              <CreativeBook
                key={activeBook.id}
                images={activeBook.images}
                title={activeBook.title}
                isComic={activeBook.isComic}
                bookFormat={activeBook.bookFormat || "square"}
                hidePageInfo={activeBook.hidePageInfo}
                inlineMode
                onZoomPage={(pageIdx) =>
                  setZoomState({ book: activeBook, pageIndex: pageIdx })
                }
              />
            </div>

            <div className={styles.readerFooter}>
              <p className={styles.readerDesc}>{activeBook.description}</p>
              <span className={styles.readerTagline}>
                {activeBook.tagline || "INTERACTIVE FLIPBOOK"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Big Fullscreen Page Zoom Overlay */}
      {zoomState &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.zoomOverlay}
            onClick={() => setZoomState(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomState.book.title} zoomed page`}
          >
            <div
              className={styles.zoomDialog}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.zoomTopBar}>
                <span className={styles.zoomTitle}>
                  {`${zoomState.book.title} — Page ${zoomState.pageIndex + 1} / ${
                    zoomState.book.images.length
                  }`}
                </span>
                <button
                  type="button"
                  className={styles.zoomCloseBtn}
                  onClick={() => setZoomState(null)}
                  aria-label="Close zoomed book page"
                >
                  <X size={20} />
                </button>
              </div>

              <div className={styles.zoomViewport}>
                <button
                  type="button"
                  className={`${styles.zoomNavArrow} ${styles.zoomNavPrev}`}
                  onClick={() =>
                    setZoomState((prev) => {
                      if (!prev) return null;
                      const total = prev.book.images.length;
                      return {
                        ...prev,
                        pageIndex: (prev.pageIndex - 1 + total) % total,
                      };
                    })
                  }
                  aria-label="Previous zoomed page"
                >
                  <ChevronLeft size={24} />
                </button>

                <img
                  src={getOptimizedUrl(
                    zoomState.book.images[zoomState.pageIndex]
                  )}
                  alt={`${zoomState.book.title} page ${zoomState.pageIndex + 1}`}
                  className={styles.zoomImg}
                />

                <button
                  type="button"
                  className={`${styles.zoomNavArrow} ${styles.zoomNavNext}`}
                  onClick={() =>
                    setZoomState((prev) => {
                      if (!prev) return null;
                      const total = prev.book.images.length;
                      return {
                        ...prev,
                        pageIndex: (prev.pageIndex + 1) % total,
                      };
                    })
                  }
                  aria-label="Next zoomed page"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
