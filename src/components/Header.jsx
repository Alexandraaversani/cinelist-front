"use client";
import Link from "next/link";
import AuthStatus from "./AuthStatus";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>CineList</Link>
        <Link href="/filmes">Filmes</Link>
        <Link href="/favoritos">Favoritos</Link>
        <Link href="/sobre">Sobre</Link>
      </nav>
      <nav className={styles.nav}>
        <AuthStatus />
      </nav>
    </header>
  );
}
