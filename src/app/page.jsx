"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const query = new URLSearchParams({ q }).toString();
    router.push(`/filmes?${query}`);
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>CineList</h1>
        <p className={styles.subtitle}>Descubra, explore e organize seus filmes favoritos em um só lugar.</p>
      </section>

      <main className={styles.main}>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Catálogo Completo</h3>
            <p className={styles.cardDescription}>
              Explore nossa vasta coleção de filmes de todos os gêneros e épocas.
            </p>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Listas Personalizadas</h3>
            <p className={styles.cardDescription}>
              Crie e gerencie suas próprias listas de filmes favoritos.
            </p>
          </div>
          
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Avaliações</h3>
            <p className={styles.cardDescription}>
              Veja avaliações da comunidade e compartilhe suas opiniões.
            </p>
          </div>
        </div>

        <div className={styles.ctas}>
          <Link href="/filmes?genero=Ação" className={`${styles.button} ${styles.secondary}`}>
            Ação
          </Link>
          <Link href="/filmes?genero=Comédia" className={`${styles.button} ${styles.secondary}`}>
            Comédia
          </Link>
          <Link href="/filmes?genero=Drama" className={`${styles.button} ${styles.secondary}`}>
            Drama
          </Link>
          <Link href="/filmes?genero=Terror" className={`${styles.button} ${styles.secondary}`}>
            Terror
          </Link>
        </div>
      </main>
    </div>
  );
}
