import React, { useEffect } from "react";
import styles from "../styles/Toast.module.css";

export function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2200);
    return () => clearTimeout(t);
  }, [onClose]);

  return <div className={styles.toast}>{message}</div>;
}
