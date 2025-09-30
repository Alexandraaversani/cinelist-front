"use client";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import styles from "./authstatus.module.css";

export default function AuthStatus() {
  const { user, signOut, loading } = useAuth();
  if (loading) return <span className={styles.muted}>...</span>;
  return user ? (
    <div className={styles.wrap}>
      <span className={styles.muted}>Olá, {user.name || user.email}</span>
      <button onClick={signOut} className={styles.btn}>Sair</button>
    </div>
  ) : (
    <Link href="/login">Entrar</Link>
  );
}
