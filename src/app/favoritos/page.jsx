"use client";
import { useEffect, useState } from "react";
import Grid from "../../components/Grid";
import Card from "../../components/Card";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import styles from "./favoritos.module.css";

export default function FavoritosPage() {
  const { getToken, token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    try {
      setLoading(true);
  const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000").replace(/\/$/, "");
      const r = await fetch(`${base}/favorites`, { headers: { Authorization: `Bearer ${getToken()}` }, cache: "no-store" });
      const data = await r.json();
      setItems(data?.items || data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!token) return; // Layout exibe botão Entrar; poderíamos redirecionar aqui se desejar
    load();
  }, [token]);

  const onRemove = async (id) => {
    if (!confirm("Remover dos favoritos?")) return;
    try {
  const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000").replace(/\/$/, "");
      const r = await fetch(`${base}/favorites/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${getToken()}` } });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || "Erro ao remover");
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Meus Favoritos</h2>
      
      {!token && (
        <div className={styles.authMessage}>
          <h3>Faça login para ver seus favoritos</h3>
          <p>Você precisa estar autenticado para ver seus filmes favoritos.</p>
          <Link href="/login" className={styles.btn}>
            Fazer Login
          </Link>
        </div>
      )}
      
      {token && loading && (
        <div className={styles.loadingState}>
          <p>Carregando seus favoritos...</p>
        </div>
      )}
      
      {token && error && (
        <div className={styles.error}>
          <strong>Erro:</strong> {error}
        </div>
      )}
      
      {token && !loading && items.length > 0 && (
        <div className={styles.favoriteCount}>
          <h3>Total de Favoritos</h3>
          <p>{items.length} {items.length === 1 ? 'filme' : 'filmes'} na sua lista</p>
        </div>
      )}
      
      {token && !loading && items.length === 0 && (
        <div className={styles.emptyState}>
          <h3>Nenhum favorito ainda</h3>
          <p>Que tal começar explorando nosso catálogo e adicionando alguns filmes à sua lista de favoritos?</p>
          <Link href="/filmes" className={styles.btn}>
            Explorar Filmes
          </Link>
        </div>
      )}
      
      {token && items.length > 0 && (
        <Grid>
          {items.map((m) => (
            <Card key={m.id} className={styles.favoriteCard}>
              <div>
                <div className={styles.header}>
                  <strong>{m.title}</strong>
                  <span className={styles.muted}>{m.year}</span>
                </div>
                {m.overview && (
                  <p className={styles.overview}>{m.overview}</p>
                )}
                <div className={styles.actions}>
                  <Link href={`/filmes/${m.id}`} className={styles.btn}>
                    Ver Detalhes
                  </Link>
                  <button 
                    onClick={() => onRemove(m.id)} 
                    className={`${styles.btn} ${styles.remove}`}
                  >
                    Remover
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}
