import React, { useEffect } from 'react';
import projetos from '../../data/projetos';
import estilo from './ProjetoPagina.module.css';

// Turns a Figma share link (design, proto, file or board) into its official embed URL.
function figmaEmbedUrl(url) {
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
}

function ProjetoPagina({ slug }) {
  const projeto = projetos.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = projeto ? `${projeto.titulo} · Lucas Amaral` : 'Lucas Amaral';
  }, [projeto]);

  if (!projeto) {
    return (
      <main className={estilo.pagina}>
        <a href="#projects" className={estilo.voltar}>← Back to projects</a>
        <h1>Project not found</h1>
      </main>
    );
  }

  const indice = projetos.indexOf(projeto);
  const proximo = projetos[(indice + 1) % projetos.length];

  return (
    <main className={estilo.pagina}>
      <a href="#projects" className={estilo.voltar}>← Back to projects</a>

      <header className={estilo.cabecalho}>
        <h1>{projeto.titulo}</h1>
        <p className={estilo.subtitulo}>{projeto.subtitulo}</p>
        <ul className={estilo.stack}>
          {projeto.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </header>

      <p className={estilo.resumo}>{projeto.resumo}</p>

      <section className={estilo.secao}>
        <h2>The problem</h2>
        <p>{projeto.problema}</p>
      </section>

      <section className={estilo.secao}>
        <h2>What I did</h2>
        <ul className={estilo.lista}>
          {projeto.solucao.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      {projeto.resultados && (
        <section className={estilo.secao}>
          <h2>Results</h2>
          <ul className={estilo.lista}>
            {projeto.resultados.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      )}

      {projeto.figma.map((f) => (
        <section className={estilo.secao} key={f.url}>
          <h2>{f.titulo}</h2>
          <div className={estilo.figmaFrame}>
            <iframe title={`${f.titulo} — Figma prototype`} src={figmaEmbedUrl(f.url)} allowFullScreen loading="lazy" />
          </div>
          <a href={f.url} target="_blank" rel="noreferrer" className={estilo.linkFigma}>Open in Figma ↗</a>
        </section>
      ))}

      {projeto.imagens.length > 0 && (
        <section className={estilo.secao}>
          <h2>{projeto.figma.length ? 'More images' : 'Images'}</h2>
          <div className={estilo.galeria}>
            {projeto.imagens.map((img) => (
              <figure key={img.legenda} className={`${img.escuro ? estilo.escuro : ''} ${img.largo ? estilo.largo : ''}`}>
                <a href={img.src} target="_blank" rel="noreferrer">
                  <img src={img.src} alt={img.legenda} />
                </a>
                <figcaption>{img.legenda}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {(projeto.links.length > 0 || projeto.nota) && (
        <section className={estilo.secao}>
          {projeto.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={estilo.botao}>{l.texto} ↗</a>
          ))}
          {projeto.nota && <p className={estilo.nota}>{projeto.nota}</p>}
        </section>
      )}

      <footer className={estilo.rodape}>
        <a href={`#/projeto/${proximo.slug}`}>Next project: {proximo.titulo} →</a>
      </footer>
    </main>
  );
}

export default ProjetoPagina;
