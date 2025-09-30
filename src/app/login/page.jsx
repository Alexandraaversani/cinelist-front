"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import styles from "./login.module.css";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      setBusy(true);
      await signIn(email, password);
      router.push("/filmes");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Entrar</h2>
      <form onSubmit={submit} className={styles.form}>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={styles.input} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Senha</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className={styles.input} />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={busy} className={styles.btn}>{busy ? "Entrando..." : "Entrar"}</button>
        <div>
          <small>Ainda não tem conta? <Link href="/registrar">Crie uma agora</Link>.</small>
        </div>
      </form>
    </div>
  );
}
