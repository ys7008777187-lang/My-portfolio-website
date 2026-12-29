"use client";

import React, {
    useState,
    useEffect,
    useCallback,
    useMemo,
    forwardRef,
    useRef,
    useSyncExternalStore,
} from "react";
import { ChevronLeft, ChevronRight, Hand, Maximize2, RotateCcw } from "lucide-react";
import { getOptimizedUrl } from "../../../lib/assetUrl";
import styles from "./CreativeBook.module.css";
import HTMLFlipBook from "react-pageflip";

const emptySubscribe = () => () => {};

const FORMAT_PRESETS = {
    landscape: {
        width: 480,
        height: 340,
        inlineMaxH: 390,
        modalMaxH: 520,
        inlineMaxW: 480,
        modalMaxW: 540,
        shadow: 0.24,
        flipTime: 720,
    },
    square: {
        width: 440,
        height: 440,
        inlineMaxH: 430,
        modalMaxH: 560,
        inlineMaxW: 440,
        modalMaxW: 560,
        shadow: 0.32,
        flipTime: 650,
    },
    a4: {
        width: 396,
        height: 560,
        inlineMaxH: 470,
        modalMaxH: 610,
        inlineMaxW: 410,
        modalMaxW: 470,
        shadow: 0.34,
        flipTime: 650,
    },
    comic: {
        width: 380,
        height: 560,
        inlineMaxH: 480,
        modalMaxH: 620,
        inlineMaxW: 390,
        modalMaxW: 450,
        shadow: 0.36,
        flipTime: 640,
    },
    tall: {
        width: 336,
        height: 596,
        inlineMaxH: 500,
        modalMaxH: 640,
        inlineMaxW: 320,
        modalMaxW: 390,
        shadow: 0.36,
        flipTime: 640,
    },
};

function computeBookMetrics(vw, vh, containerWidth, bookFormat, inlineMode, fullscreenMode = false) {
    const preset = FORMAT_PRESETS[bookFormat] || FORMAT_PRESETS.comic;
    const ratio = preset.width / preset.height;
    const isSinglePage = vw < 768;

    if (fullscreenMode) {
        const fsMaxHeight = Math.min(Math.max(420, vh * 0.76), 1080);
        const fsContainerW =
            containerWidth > 220
                ? Math.max(260, containerWidth - 20)
                : Math.max(260, vw - 40);
        const fsMaxPageW = isSinglePage
            ? Math.min(fsContainerW, 740)
            : Math.min(fsContainerW / 2, 860);

        let pageWidth = Math.min(fsMaxHeight * ratio, fsMaxPageW);
        let pageHeight = pageWidth / ratio;
        if (pageHeight > fsMaxHeight) {
            pageHeight = fsMaxHeight;
            pageWidth = pageHeight * ratio;
        }
        pageWidth = Math.max(240, Math.floor(pageWidth));
        pageHeight = Math.max(220, Math.floor(pageHeight));

        return {
            pageWidth,
            pageHeight,
            stageWidth: isSinglePage ? pageWidth : pageWidth * 2,
            isSinglePage,
            preset,
        };
    }

    const maxHCap = inlineMode ? preset.inlineMaxH : preset.modalMaxH;
    const maxWCap = inlineMode ? preset.inlineMaxW : preset.modalMaxW;
    const safeMaxHeight = Math.min(vh * (inlineMode ? 0.62 : 0.7), maxHCap);

    const usableContainerW =
        containerWidth > 180
            ? Math.max(220, containerWidth - 16)
            : Math.max(240, Math.min(vw - 72, 1080));

    const maxAllowedPageWidth = isSinglePage
        ? Math.min(usableContainerW, 440)
        : Math.min(usableContainerW / 2, maxWCap);

    let pageWidth = Math.min(safeMaxHeight * ratio, maxAllowedPageWidth);
    let pageHeight = pageWidth / ratio;

    if (pageHeight > safeMaxHeight) {
        pageHeight = safeMaxHeight;
        pageWidth = pageHeight * ratio;
    }

    pageWidth = Math.max(220, Math.floor(pageWidth));
    pageHeight = Math.max(200, Math.floor(pageHeight));

    return {
        pageWidth,
        pageHeight,
        stageWidth: isSinglePage ? pageWidth : pageWidth * 2,
        isSinglePage,
        preset,
    };
}

const FlipPage = forwardRef(({ number, image, hidePageInfo, isComic }, ref) => {
    const isCover = number === 0;
    const isLeft = number % 2 === 0 && !isCover;
    const paperClass = isComic ? styles.comicPaper : styles.lightPaper;
    const sideClass = isCover ? "" : isLeft ? styles.pageLeft : styles.pageRight;

    return (
        <div
            className={`${styles.pageItem} ${paperClass} ${sideClass}`}
            ref={ref}
            data-density={isCover ? "hard" : "soft"}
        >
            <div className={`${styles.pageContent} ${hidePageInfo ? styles.cropPageInfo : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={getOptimizedUrl(image)}
                    alt={`Page ${number + 1}`}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className={styles.pageImage}
                />
            </div>
        </div>
    );
});

FlipPage.displayName = "FlipPage";

const FlipBookStage = React.memo(function FlipBookStage({
    flipBookRef,
    images,
    hidePageInfo,
    isComic,
    initialWidth,
    initialHeight,
    isSinglePage,
    startPage,
    shadowOpacity,
    flipTime,
    onFlip,
    onChangeOrientation,
    onInit,
}) {
    const pages = useMemo(
        () =>
            images.map((src, idx) => (
                <FlipPage
                    key={`${idx}-${src}`}
                    number={idx}
                    image={src}
                    hidePageInfo={hidePageInfo}
                    isComic={isComic}
                />
            )),
        [images, hidePageInfo, isComic]
    );

    const minWidth = isSinglePage ? Math.max(210, Math.floor(initialWidth * 0.88)) : Math.max(210, Math.floor(initialWidth * 0.65));
    const minHeight = Math.max(190, Math.floor(initialHeight * 0.65));

    return (
        <HTMLFlipBook
            width={initialWidth}
            height={initialHeight}
            size="stretch"
            minWidth={minWidth}
            maxWidth={Math.max(initialWidth, 920)}
            minHeight={minHeight}
            maxHeight={Math.max(initialHeight, 1080)}
            maxShadowOpacity={shadowOpacity}
            flippingTime={flipTime}
            startPage={startPage}
            showCover={true}
            usePortrait={true}
            mobileScrollSupport={true}
            renderOnlyPageLengthChange={true}
            onFlip={onFlip}
            onChangeOrientation={onChangeOrientation}
            onInit={onInit}
            className="flipbook"
            ref={flipBookRef}
        >
            {pages}
        </HTMLFlipBook>
    );
}, (prev, next) =>
    prev.images === next.images &&
    prev.hidePageInfo === next.hidePageInfo &&
    prev.isComic === next.isComic &&
    prev.isSinglePage === next.isSinglePage &&
    prev.initialWidth === next.initialWidth &&
    prev.initialHeight === next.initialHeight &&
    prev.onFlip === next.onFlip &&
    prev.onChangeOrientation === next.onChangeOrientation &&
    prev.onInit === next.onInit
);

/**
 * Interactive 3D page-turning book reader supporting corner drag,
 * Prev/Next/Cover controls, spread-aware page jump, and lightbox zoom.
 */
export default function CreativeBook({
    images = [],
    title,
    isComic = false,
    bookFormat = "comic",
    hidePageInfo = false,
    inlineMode = false,
    fullscreenMode = false,
    onZoomPage,
}) {
    const isMounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const viewportRef = useRef(null);
    const bookRef = useRef(null);

    const [metrics, setMetrics] = useState(() =>
        typeof window !== "undefined"
            ? computeBookMetrics(window.innerWidth, window.innerHeight, 0, bookFormat, inlineMode, fullscreenMode)
            : computeBookMetrics(1280, 800, 0, bookFormat, inlineMode, fullscreenMode)
    );
    const [currentPage, setCurrentPage] = useState(0);
    const [orientation, setOrientation] = useState(() =>
        metrics.isSinglePage ? "portrait" : "landscape"
    );

    useEffect(() => {
        const updateSize = () => {
            const cw = viewportRef.current?.clientWidth || 0;
            const next = computeBookMetrics(
                window.innerWidth,
                window.innerHeight,
                cw,
                bookFormat,
                inlineMode,
                fullscreenMode
            );
            setMetrics((prev) => {
                if (
                    prev.pageWidth === next.pageWidth &&
                    prev.pageHeight === next.pageHeight &&
                    prev.isSinglePage === next.isSinglePage
                ) {
                    return prev;
                }
                return next;
            });
            requestAnimationFrame(() => {
                try {
                    bookRef.current?.pageFlip?.()?.update?.();
                } catch {
                    // Ignore unmounted/transitioning resize update
                }
            });
        };

        updateSize();
        const fsTimer = window.setTimeout(updateSize, 90);

        let observer;
        if (typeof ResizeObserver !== "undefined" && viewportRef.current) {
            observer = new ResizeObserver(updateSize);
            observer.observe(viewportRef.current);
        }
        window.addEventListener("resize", updateSize);
        return () => {
            window.clearTimeout(fsTimer);
            observer?.disconnect();
            window.removeEventListener("resize", updateSize);
        };
    }, [bookFormat, inlineMode, fullscreenMode]);

    // Preload and decode adjacent book pages so turning sheets never flash blank white
    useEffect(() => {
        if (!isMounted || !images.length) return;
        const loadedImages = new Set();

        const preloadIndex = (idx) => {
            if (idx < 0 || idx >= images.length || loadedImages.has(idx)) return;
            loadedImages.add(idx);
            const img = new window.Image();
            img.src = getOptimizedUrl(images[idx]);
            img.decode?.().catch(() => {});
        };

        // Immediately prioritize the cover + first two spreads + neighbors around currentPage
        for (let i = Math.max(0, currentPage - 3); i <= Math.min(images.length - 1, currentPage + 8); i++) {
            preloadIndex(i);
        }
        for (let i = 0; i < Math.min(images.length, 5); i++) {
            preloadIndex(i);
        }

        // Gently warm remaining pages when main thread is idle
        let cancelled = false;
        const restQueue = [];
        for (let i = 0; i < images.length; i++) {
            if (!loadedImages.has(i)) restQueue.push(i);
        }

        const scheduleBatch = () => {
            if (cancelled || restQueue.length === 0) return;
            const batch = restQueue.splice(0, 4);
            batch.forEach(preloadIndex);
            if (restQueue.length > 0) {
                setTimeout(scheduleBatch, 180);
            }
        };

        const timer = setTimeout(scheduleBatch, 250);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [isMounted, images, currentPage]);

    const handleFlip = useCallback((e) => {
        const nextPage = Number(e?.data) || 0;
        setCurrentPage(nextPage);
    }, []);

    const handleChangeOrientation = useCallback((e) => {
        if (e?.data) {
            setOrientation(e.data);
        }
    }, []);

    const handleInit = useCallback((e) => {
        if (e?.data?.mode) {
            setOrientation(e.data.mode);
        }
    }, []);

    const isPortraitMode = orientation === "portrait" || metrics.isSinglePage;

    const spreadOptions = useMemo(() => {
        if (!images.length) return [];
        if (isPortraitMode) {
            return images.map((_, idx) => ({
                value: idx,
                label: idx === 0 ? `Cover (1 / ${images.length})` : `Page ${idx + 1} of ${images.length}`,
            }));
        }
        const options = [{ value: 0, label: `Cover (1 / ${images.length})` }];
        for (let i = 1; i < images.length; i += 2) {
            if (i + 1 < images.length) {
                options.push({
                    value: i,
                    label: `Pages ${i + 1}–${i + 2} of ${images.length}`,
                });
            } else {
                options.push({
                    value: i,
                    label: `Back Cover (${i + 1} / ${images.length})`,
                });
            }
        }
        return options;
    }, [images, isPortraitMode]);

    const lastSpreadStart = spreadOptions.length ? spreadOptions[spreadOptions.length - 1].value : 0;

    if (!isMounted || !images.length) return null;

    const runFlipAction = (fn) => {
        try {
            const pf = bookRef.current?.pageFlip?.();
            if (pf) fn(pf);
        } catch {
            // Ignore PageFlip boundary errors
        }
    };

    const jumpToSpread = (targetIndex) => {
        runFlipAction((pf) => {
            const render = pf.getRender?.();
            const flipCtrl = pf.getFlipController?.();
            if (render) {
                render.finishAnimation?.();
                render.setBottomPage?.(null);
                render.setFlippingPage?.(null);
                render.clearShadow?.();
            }
            flipCtrl?.reset?.();
            pf.turnToPage(targetIndex);
        });
    };

    const activeSpreadValue = resolveSpreadValue(spreadOptions, currentPage);

    const handleContainerKeyDown = (e) => {
        const tag = e.target?.tagName;
        if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "ArrowRight") {
            if (currentPage < lastSpreadStart) {
                e.preventDefault();
                runFlipAction((pf) => pf.flipNext());
            }
        } else if (e.key === "ArrowLeft") {
            if (currentPage > 0) {
                e.preventDefault();
                runFlipAction((pf) => pf.flipPrev());
            }
        }
    };

    return (
        <div
            className={styles.bookContainer}
            aria-label={`${title || "Book"} interactive flipbook`}
            onKeyDown={handleContainerKeyDown}
        >
            <div className={styles.dragHint}>
                <Hand size={17} />
                <span>Grab corner or use arrows to flip</span>
                {onZoomPage && (
                    <button
                        type="button"
                        className={styles.zoomPageBtn}
                        onClick={() => onZoomPage(currentPage)}
                    >
                        <Maximize2 size={14} />
                        <span>View Big ({currentPage + 1}/{images.length})</span>
                    </button>
                )}
            </div>

            <div
                ref={viewportRef}
                className={`${styles.bookViewport} ${fullscreenMode ? styles.bookViewportFullscreen : ""} ${hidePageInfo ? styles.hidePageInfo : ""}`}
            >
                <div
                    className={styles.bookStageFrame}
                    style={{
                        width: `${metrics.stageWidth}px`,
                        height: `${metrics.pageHeight}px`,
                    }}
                >
                    <FlipBookStage
                        key={`${bookFormat}-${images.length}-${metrics.isSinglePage ? "single" : "spread"}-${fullscreenMode ? "fs" : "win"}`}
                        flipBookRef={bookRef}
                        images={images}
                        hidePageInfo={hidePageInfo}
                        isComic={isComic}
                        initialWidth={metrics.pageWidth}
                        initialHeight={metrics.pageHeight}
                        isSinglePage={metrics.isSinglePage}
                        startPage={currentPage}
                        shadowOpacity={metrics.preset.shadow}
                        flipTime={metrics.preset.flipTime}
                        onFlip={handleFlip}
                        onChangeOrientation={handleChangeOrientation}
                        onInit={handleInit}
                    />
                </div>
            </div>

            <div className={styles.turnControlsBar}>
                <button
                    type="button"
                    className={styles.turnNavBtn}
                    onClick={() => jumpToSpread(0)}
                    disabled={currentPage === 0}
                    aria-label="Jump to cover page"
                >
                    <RotateCcw size={14} />
                    <span>COVER</span>
                </button>

                <button
                    type="button"
                    className={styles.turnNavBtn}
                    onClick={() => runFlipAction((pf) => pf.flipPrev())}
                    disabled={currentPage === 0}
                    aria-label="Previous page"
                >
                    <ChevronLeft size={16} />
                    <span>PREV PAGE</span>
                </button>

                <label className={styles.pageJumpWrap}>
                    <span className={styles.srOnly}>Jump to page</span>
                    <select
                        className={styles.pageJumpSelect}
                        value={activeSpreadValue}
                        onChange={(e) => jumpToSpread(Number(e.target.value))}
                        aria-label={`Select page for ${title || "book"}`}
                    >
                        {spreadOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </label>

                <button
                    type="button"
                    className={`${styles.turnNavBtn} ${styles.turnNavPrimary}`}
                    onClick={() => {
                        if (currentPage < lastSpreadStart) {
                            runFlipAction((pf) => pf.flipNext());
                        }
                    }}
                    disabled={currentPage >= lastSpreadStart}
                    aria-label="Next page"
                >
                    <span>NEXT PAGE</span>
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
}

function resolveSpreadValue(options, currentPage) {
    if (!options.length) return 0;
    const exact = options.find((opt) => opt.value === currentPage);
    if (exact) return exact.value;
    // If on the right-hand page of a 2-page spread, match the spread's left page value
    const prevSpread = [...options].reverse().find((opt) => opt.value <= currentPage);
    return prevSpread ? prevSpread.value : options[0].value;
}
