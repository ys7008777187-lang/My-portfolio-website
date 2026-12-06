const StarBurst = () => (
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <polygon points="30,2 36,22 56,22 40,34 46,54 30,42 14,54 20,34 4,22 24,22" />
    </svg>
);

const CloudBurst = () => (
    <svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="25" cy="30" rx="18" ry="14" />
        <ellipse cx="42" cy="22" rx="20" ry="16" />
        <ellipse cx="58" cy="30" rx="15" ry="12" />
        <ellipse cx="40" cy="36" rx="22" ry="10" />
    </svg>
);

/**
 * Shared SVG comic decorations per card index (`0..2`), styled by the caller's CSS module.
 */
export function renderCardDecor(index, key, styles) {
    const slot = index % 3;
    if (slot === 0) {
        return (
            <div key={key} className={`${styles.comicDecor} ${styles.cloudBurst}`} aria-hidden="true">
                <CloudBurst />
            </div>
        );
    }
    if (slot === 1) {
        return (
            <div key={key} className={`${styles.comicDecor} ${styles.speedLines}`} aria-hidden="true">
                <span /><span /><span />
            </div>
        );
    }
    return (
        <>
            <div key={`${key}-star`} className={`${styles.comicDecor} ${styles.starBurst}`} aria-hidden="true">
                <StarBurst />
            </div>
            <div key={`${key}-mini`} className={`${styles.comicDecor} ${styles.miniStars}`} aria-hidden="true">
                <span /><span /><span />
            </div>
        </>
    );
}
