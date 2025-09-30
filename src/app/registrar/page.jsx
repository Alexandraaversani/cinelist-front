"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import styles from "./register.module.css";

export default function RegistrarPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      setBusy(true);
      await signUp({ name, email, password });
      router.push("/login");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Criar Conta</h2>
      <form onSubmit={submit} className={styles.form}>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Nome</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required className={styles.input} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={styles.input} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Senha</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className={styles.input} />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={busy} className={styles.btn}>{busy ? "Criando..." : "Criar conta"}</button>
      </form>
    </div>
  );
}
