"use client";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Grid from "../../components/Grid";
import Card from "../../components/Card";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import styles from "./filmes.module.css";

function FilmesContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { getToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [items, setItems] = useState([]);
  const [genres, setGenres] = useState([]);
  const [years, setYears] = useState([]);

  const q = params.get("q") || "";
  const genero = params.get("genero") || "";
  const ano = params.get("ano") || "";

  useEffect(() => {
    let cancel = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000").replace(/\/$/, "");
        const [gr, yr] = await Promise.all([
          fetch(`${base}/genres`, { cache: "no-store" }),
          fetch(`${base}/years`, { cache: "no-store" }),
        ]);
        const gs = await gr.json();
        const ys = await yr.json();
        if (!cancel) {
          setGenres(gs || []);
          setYears(ys || []);
        }
      } catch (e) {
        console.warn(e);
      }
      try {
        const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000").replace(/\/$/, "");
        const qs = new URLSearchParams({ q: q || "", genero: genero || "", ano: ano || "" });
        // Remove vazios
        for (const k of ["q", "genero", "ano"]) if (!qs.get(k)) qs.delete(k);
        const resp = await fetch(`${base}/movies?${qs.toString()}`, { cache: "no-store" });
        const data = await resp.json();
        if (!cancel) setItems(data?.items || data || []);
      } catch (e) {
        if (!cancel) setError(e.message);
      } finally {
        if (!cancel) setLoading(false);
      }
    })();
    return () => { cancel = true; };
  }, [q, genero, ano, getToken]);

  const onFilterChange = (next) => {
    const current = new URLSearchParams({ q, genero, ano });
    Object.entries(next).forEach(([k, v]) => {
      if (v) current.set(k, v); else current.delete(k);
    });
    router.push(`/filmes?${current.toString()}`);
  };

  return (
    <div>
      <h2 className={styles.title}>Filmes</h2>

      <div className={styles.filters}>
        <input
          placeholder="Buscar..."
          defaultValue={q}
          onKeyDown={(e) => {
            if (e.key === "Enter") onFilterChange({ q: e.currentTarget.value });
          }}
          className={styles.input}
        />
        <select
          value={genero}
          onChange={(e) => onFilterChange({ genero: e.target.value })}
          className={styles.select}
        >
          <option value="">Todos os gêneros</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select
          value={ano}
          onChange={(e) => onFilterChange({ ano: e.target.value })}
          className={styles.select}
        >
          <option value="">Todos os anos</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "tomato" }}>{error}</p>}

      <Grid>
        {items.map((m) => (
          <Card key={m.id}>
            <div>
              <div className={styles.cardHeader}>
                <strong>{m.title}</strong>
                <span className={styles.muted}>{m.year}</span>
              </div>
              <p className={styles.overview}>{m.overview?.slice(0, 120)}{m.overview?.length > 120 ? "..." : ""}</p>
              <div className={styles.actions}>
                <Link href={`/filmes/${m.id}`} className={styles.btn}>Detalhes</Link>
                <FavButton movieId={m.id} />
              </div>
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  );
}

export default function FilmesPage() {
  return (
    <Suspense fallback={<div>Carregando filtros...</div>}>
      <FilmesContent />
    </Suspense>
  );
}

function FavButton({ movieId }) {
  const { getToken, token } = useAuth();
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);

  const onAdd = async () => {
    try {
      setBusy(true);
  const base = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000").replace(/\/$/, "");
      const r = await fetch(`${base}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ movieId }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || "Erro ao favoritar");
      setOk(true);
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!token) {
    return <a href="/login" className={styles.btn}>Entrar para favoritar</a>;
  }

  return (
    <button disabled={busy || ok} onClick={onAdd} className={styles.btn}>
      {ok ? "Adicionado" : busy ? "Adicionando..." : "Favoritar"}
    </button>
  );
}
