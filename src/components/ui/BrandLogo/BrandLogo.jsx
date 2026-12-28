import styles from "./BrandLogo.module.css";

/**
 * Custom geometric YS monogram emblem shared across Navbar, Footer, and mobile drawer.
 */
export default function BrandLogo({
  size = 44,
  wordmark = "",
  submark = "",
  className = "",
}) {
  return (
    <span className={`${styles.brand} ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.mark}
        aria-hidden="true"
      >
        {/* Hard comic offset shadow */}
        <polygon
          points="10,4 45,4 49,8 49,40 41,48 7,48 4,45 4,10"
          transform="translate(3 3)"
          fill="#000000"
        />
        {/* Chamfered yellow crest */}
        <polygon
          points="10,3 44,3 48,7 48,39 40,47 6,47 3,44 3,9"
          fill="#FFCC00"
          stroke="#000000"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        {/* Subtle inner halftone highlight stripe */}
        <polygon points="8,7 15,7 8,14" fill="#FFF4B8" />
        {/* Architectural Y monogram (left) */}
        <path
          d="M11 14H17.2L20.5 21.6L23.8 14H28.8L23 26.8V36H18V26.8L11 14Z"
          fill="#0A0A0A"
        />
        {/* Geometric stepped S monogram (right) */}
        <path
          d="M39.5 14H29.8L28 15.8V24.2L29.8 26H35.6V31.4H28V36H39.5L41.5 34V24.2L39.5 22.2H32.6V18.4H39.5V14Z"
          fill="#0A0A0A"
        />
      </svg>

      {wordmark && (
        <span className={styles.textGroup}>
          <span className={styles.wordmark}>{wordmark}</span>
          {submark && <span className={styles.submark}>{submark}</span>}
        </span>
      )}
    </span>
  );
}
