"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Card from "../../../components/Card";
import { useAuth } from "../../../context/AuthContext";
import Link from "next/link";
import styles from "./detalhe.module.css";

export default function FilmeDetalhePage() {
  const { id } = useParams();
  const { getToken, token } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        setLoading(true);
  const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001").replace(/\/$/, "");
  const r = await fetch(`${base}/movies/${id}`, { cache: "no-store" });
  if (!r.ok) throw new Error(await r.text());
  const d = await r.json();
        if (!cancel) setData(d);
      } catch (e) {
        if (!cancel) setError(e.message);
      } finally {
        if (!cancel) setLoading(false);
      }
    })();
    return () => { cancel = true; };
  }, [id, getToken]);

  const onFav = async () => {
    try {
      setBusy(true);
      const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001").replace(/\/$/, "");
      const r = await fetch(`${base}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ movieId: id }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || "Erro ao favoritar");
      alert("Adicionado aos favoritos");
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!data) return <p>Não encontrado.</p>;

  return (
    <div>
      <h2 className={styles.title}>{data.title} <span className={styles.year}>({data.year})</span></h2>
      <div className={styles.section}>
        <Card>
          <div className={styles.block}>
            <strong>Sinopse</strong>
            <p className={styles.muted}>{data.overview || "Sem sinopse."}</p>
          </div>
        </Card>
        <Card>
          <div className={styles.block}>
            <strong>Elenco</strong>
            <p className={styles.muted}>{(data.cast || []).join(", ") || "Não informado."}</p>
          </div>
        </Card>
        <Card>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span><strong>Gênero:</strong> {(data.genres || []).join(", ")}</span>
            <span><strong>Lançamento:</strong> {data.releaseDate || data.year}</span>
            <span><strong>Avaliação:</strong> {data.rating ?? "N/A"}</span>
          </div>
        </Card>
        <div>
          {token ? (
            <button onClick={onFav} disabled={busy} className={styles.btn}>
              {busy ? "Adicionando..." : "Adicionar aos Favoritos"}
            </button>
          ) : (
            <Link href="/login" className={styles.btn}>
              Entrar para favoritar
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
