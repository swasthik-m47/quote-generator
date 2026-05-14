import React from "react";
import { categories } from "../data/quotes";
import styles from "../styles/CategoryFilter.module.css";

export function CategoryFilter({ selected, onChange }) {
  const all = ["All", ...categories];

  return (
    <div className={styles.filter}>
      {all.map((cat) => (
        <button
          key={cat}
          className={`${styles.pill} ${selected === cat ? styles.active : ""}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
