"use client";
import styles from "./grid.module.css";
export default function Grid({ children, min = 220 }) {
  return (
    <div className={styles.grid} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}>
      {children}
    </div>
  );
}
