"use client";
import styles from "./card.module.css";
export default function Card({ children, onClick }) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      className={`${styles.card} ${onClick ? styles.clickable : ""}`}
    >
      {children}
    </div>
  );
}
