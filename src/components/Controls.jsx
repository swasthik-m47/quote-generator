import React from "react";
import styles from "../styles/Controls.module.css";

export function Controls({
  onNew,
  onBack,
  onForward,
  onFavorite,
  isFavorite,
  canGoBack,
  canGoForward,
  onShare,
}) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.btn} ${styles.navBtn}`}
        onClick={onBack}
        disabled={!canGoBack}
        title="Previous quote"
      >
        ←
      </button>

      <button
        className={`${styles.btn} ${styles.favoriteBtn} ${isFavorite ? styles.active : ""}`}
        onClick={onFavorite}
        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <button className={`${styles.btn} ${styles.newBtn}`} onClick={onNew}>
        New Quote
      </button>

      <button
        className={`${styles.btn} ${styles.shareBtn}`}
        onClick={onShare}
        title="Copy to clipboard"
      >
        ⎘
      </button>

      <button
        className={`${styles.btn} ${styles.navBtn}`}
        onClick={onForward}
        disabled={!canGoForward}
        title="Next quote"
      >
        →
      </button>
    </div>
  );
}
