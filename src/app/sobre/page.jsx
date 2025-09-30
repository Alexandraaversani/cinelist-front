export const metadata = { title: "Sobre - CineList" };

import styles from "./sobre.module.css";

export default function SobrePage() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Sobre o CineList</h1>
        <p className={styles.subtitle}>
          Sua plataforma completa para descobrir e organizar filmes
        </p>
      </section>

      <div className={styles.content}>
        <p>
          Bem-vindo ao <strong>CineList</strong>! Este projeto foi criado com paixão para facilitar 
          a descoberta, busca e organização de filmes. Nossa plataforma oferece uma experiência 
          completa para cinéfilos que desejam explorar o mundo do cinema de forma simples e intuitiva.
        </p>
        <p>
          Aqui você pode navegar por nosso extenso catálogo de filmes, pesquisar por títulos específicos, 
          filtrar por gêneros e anos, além de criar sua própria lista personalizada de favoritos para 
          assistir depois. Tudo isso com uma interface moderna e responsiva.
        </p>
      </div>

      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🎬</span>
          <h3 className={styles.featureTitle}>Catálogo Extenso</h3>
          <p className={styles.featureDescription}>
            Explore milhares de filmes de todos os gêneros e épocas, com informações detalhadas 
            sobre cada título.
          </p>
        </div>
        
        <div className={styles.feature}>
          <span className={styles.featureIcon}>⭐</span>
          <h3 className={styles.featureTitle}>Lista de Favoritos</h3>
          <p className={styles.featureDescription}>
            Salve seus filmes favoritos em listas personalizadas para nunca esquecer o que quer assistir.
          </p>
        </div>
        
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🔍</span>
          <h3 className={styles.featureTitle}>Busca Avançada</h3>
          <p className={styles.featureDescription}>
            Encontre rapidamente filmes por título, gênero, ano de lançamento e outras categorias.
          </p>
        </div>
      </div>

      <div className={styles.techStack}>
        <h3 className={styles.techTitle}>Tecnologias Utilizadas</h3>
        <div className={styles.techList}>
          <span className={styles.techItem}>Next.js</span>
          <span className={styles.techItem}>React</span>
          <span className={styles.techItem}>CSS Modules</span>
          <span className={styles.techItem}>JavaScript</span>
          <span className={styles.techItem}>App Router</span>
          <span className={styles.techItem}>REST API</span>
        </div>
      </div>

      <div className={styles.muted}>
        <p>
          Este projeto demonstra as melhores práticas de desenvolvimento frontend moderno, 
          utilizando Next.js com App Router para uma experiência de usuário otimizada. 
          O backend segue as especificações REST descritas na documentação da API.
        </p>
      </div>
    </div>
  );
}
