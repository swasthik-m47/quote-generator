import React from "react";
import styles from "../styles/QuoteCard.module.css";

export function QuoteCard({ quote, isAnimating }) {
  return (
    <div className={`${styles.card} ${isAnimating ? styles.fadeOut : styles.fadeIn}`}>
      <div className={styles.quoteMarkOpen}>"</div>
      <p className={styles.quoteText}>{quote.text}</p>
      <div className={styles.quoteMarkClose}>"</div>
      <div className={styles.authorRow}>
        <span className={styles.dash}>—</span>
        <span className={styles.author}>{quote.author}</span>
        <span className={styles.category}>{quote.category}</span>
      </div>
    </div>
  );
}
