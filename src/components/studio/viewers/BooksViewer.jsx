"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, RotateCcw, X } from "lucide-react";
import CreativeBook from "../../ui/CreativeBook/CreativeBook";
import { STUDIO_BOOKS } from "../../../data/studioCatalog";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./StudioViewers.module.css";

const BOOK_FILTERS = [
  { id: "all", label: "All Books" },
  { id: "chitranga", label: "Chitranga Comics" },
  { id: "editorial", label: "Catalogues & Editorial" },
];

export default function BooksViewer({ onClose }) {
  const [filter, setFilter] = useState("all");
  const [selectedBookId, setSelectedBookId] = useState(
    STUDIO_BOOKS[0]?.id || "the-nexus-point-issue-3"
  );
  const [zoomPageIdx, setZoomPageIdx] = useState(null);
  const [zoomError, setZoomError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const readerStageRef = useRef(null);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement && document.fullscreenElement === readerStageRef.current));
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const visibleBooks = useMemo(() => {
    if (filter === "chitranga") {
      return STUDIO_BOOKS.filter((b) => b.category === "Chitranga Comics");
    }
    if (filter === "editorial") {
      return STUDIO_BOOKS.filter((b) => b.category !== "Chitranga Comics");
    }
    return STUDIO_BOOKS;
  }, [filter]);

  const activeBook = useMemo(
    () => visibleBooks.find((b) => b.id === selectedBookId) || visibleBooks[0] || STUDIO_BOOKS[0],
    [visibleBooks, selectedBookId]
  );

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setZoomPageIdx(null);
    const list =
      nextFilter === "chitranga"
        ? STUDIO_BOOKS.filter((b) => b.category === "Chitranga Comics")
        : nextFilter === "editorial"
          ? STUDIO_BOOKS.filter((b) => b.category !== "Chitranga Comics")
          : STUDIO_BOOKS;
    if (list.length && !list.some((b) => b.id === selectedBookId)) {
      setSelectedBookId(list[0].id);
    }
  };

  const handleSelectBook = (id) => {
    setSelectedBookId(id);
    setZoomPageIdx(null);
    setZoomError(false);
  };

  const handleFullscreen = () => {
    if (document.fullscreenElement === readerStageRef.current) {
      document.exitFullscreen?.().catch(() => {});
      return;
    }
    const el = readerStageRef.current;
    if (el && typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {});
    }
  };

  if (!activeBook) return null;

  return (
    <div className={styles.viewerStack}>
      <div className={styles.filterRow} role="tablist" aria-label="Filter interactive books">
        {BOOK_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`${styles.filterPill} ${filter === f.id ? styles.filterPillActive : ""}`}
            onClick={() => handleFilterChange(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.booksShelf} role="list" aria-label="Select a book or Chitranga issue">
        {visibleBooks.map((book) => (
          <button
            key={book.id}
            type="button"
            role="listitem"
            className={`${styles.bookShelfCard} ${book.id === activeBook.id ? styles.bookShelfCardActive : ""}`}
            onClick={() => handleSelectBook(book.id)}
          >
            <img
              src={getOptimizedUrl(book.image, { thumbnail: true })}
              alt=""
              className={styles.bookShelfThumb}
              decoding="async"
            />
            <span className={styles.bookShelfMeta}>
              <span className={styles.bookShelfTitle}>{book.title}</span>
              <span className={styles.bookShelfCount}>{book.images.length} pages</span>
            </span>
          </button>
        ))}
      </div>

      <div
        ref={readerStageRef}
        className={`${styles.readerFrame} ${isFullscreen ? styles.readerFrameFullscreen : ""}`}
      >
        <div className={styles.readerHeader}>
          <div>
            <span className={styles.stageKicker}>
              {activeBook.category} · {activeBook.images.length} pages
            </span>
            <h3 className={styles.stageTitle}>{activeBook.title}</h3>
          </div>

          <div className={styles.errorActions}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={handleFullscreen}
              aria-pressed={isFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen book reader" : "Fullscreen book reader"}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 size={14} aria-hidden="true" />
                  <span>Exit fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 size={14} aria-hidden="true" />
                  <span>Fullscreen</span>
                </>
              )}
            </button>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => {
                if (document.fullscreenElement === readerStageRef.current) {
                  document.exitFullscreen?.().catch(() => {});
                }
                onClose();
              }}
            >
              Exit library
            </button>
          </div>
        </div>

        <CreativeBook
          key={activeBook.id}
          images={activeBook.images}
          title={activeBook.title}
          isComic={activeBook.isComic}
          bookFormat={activeBook.bookFormat || "square"}
          hidePageInfo={activeBook.hidePageInfo}
          fullscreenMode={isFullscreen}
          onZoomPage={(pageIdx) => {
            setZoomError(false);
            setZoomPageIdx(pageIdx);
          }}
        />

        {zoomPageIdx !== null && activeBook.images[zoomPageIdx] && (
          <div className={styles.zoomInlinePanel} aria-label="Zoomed book page">
            <div className={styles.zoomInlineBar}>
              <span className={styles.stageKicker}>
                {activeBook.title} — Page {zoomPageIdx + 1} / {activeBook.images.length}
              </span>
              <div className={styles.errorActions}>
                <button
                  type="button"
                  className={styles.ctrlBtn}
                  onClick={() => {
                    setZoomError(false);
                    setZoomPageIdx(
                      (zoomPageIdx - 1 + activeBook.images.length) % activeBook.images.length
                    );
                  }}
                  aria-label="Previous zoomed page"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.ctrlBtn}
                  onClick={() => {
                    setZoomError(false);
                    setZoomPageIdx((zoomPageIdx + 1) % activeBook.images.length);
                  }}
                  aria-label="Next zoomed page"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.ctrlBtn}
                  onClick={() => setZoomPageIdx(null)}
                  aria-label="Close zoomed page view"
                >
                  <X size={15} aria-hidden="true" />
                  <span>Done</span>
                </button>
              </div>
            </div>

            {zoomError ? (
              <div className={styles.errorCard}>
                <p>Could not load page {zoomPageIdx + 1}.</p>
                <button
                  type="button"
                  className={styles.ctrlPrimaryBtn}
                  onClick={() => setZoomError(false)}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Retry page</span>
                </button>
              </div>
            ) : (
              <img
                src={getOptimizedUrl(activeBook.images[zoomPageIdx])}
                alt={`${activeBook.title} page ${zoomPageIdx + 1}`}
                className={styles.zoomInlineImg}
                onError={() => setZoomError(true)}
              />
            )}
          </div>
        )}

        <p className={styles.stageDesc} style={{ marginTop: "0.75rem" }}>
          {activeBook.description}
        </p>
      </div>
    </div>
  );
}
