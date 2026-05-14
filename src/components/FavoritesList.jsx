import React, { useState } from "react";
import styles from "../styles/FavoritesList.module.css";

export function FavoritesList({ favorites }) {
  const [open, setOpen] = useState(false);

  if (favorites.length === 0) return null;

  return (
    <div className={styles.wrapper}>
      <button className={styles.toggle} onClick={() => setOpen((o) => !o)}>
        ♥ Favorites ({favorites.length}) {open ? "▲" : "▼"}
      </button>
      {open && (
        <ul className={styles.list}>
          {favorites.map((q) => (
            <li key={q.id} className={styles.item}>
              <span className={styles.text}>"{q.text}"</span>
              <span className={styles.author}>— {q.author}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
