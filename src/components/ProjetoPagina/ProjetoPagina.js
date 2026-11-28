import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faExternalLinkAlt } from '@fortawesome/fontawesome-free-solid';
import projetos from '../../data/projetos';
import estilo from './ProjetoPagina.module.css';

// Converte um link de compartilhamento do Figma (design, proto, file ou board)
// no endereço de incorporação oficial.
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
      <div className={estilo.pagina}>
        <a href="#projetos" className={estilo.voltar}><FontAwesomeIcon icon={faArrowLeft} /> Voltar aos projetos</a>
        <h1>Projeto não encontrado</h1>
      </div>
    );
  }

  const indice = projetos.indexOf(projeto);
  const proximo = projetos[(indice + 1) % projetos.length];

  return (
    <div className={estilo.pagina}>
      <a href="#projetos" className={estilo.voltar}>
        <FontAwesomeIcon icon={faArrowLeft} /> Voltar aos projetos
      </a>

      <header className={estilo.cabecalho}>
        <FontAwesomeIcon icon={projeto.icone} className={estilo.icone} size="3x" />
        <h1>{projeto.titulo}</h1>
        <p className={estilo.subtitulo}>{projeto.subtitulo}</p>
        <ul className={estilo.stack}>
          {projeto.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </header>

      <section className={estilo.secao}>
        <p className={estilo.resumo}>{projeto.resumo}</p>
      </section>

      <section className={estilo.secao}>
        <h2>O problema</h2>
        <p>{projeto.problema}</p>
      </section>

      <section className={estilo.secao}>
        <h2>O que eu fiz</h2>
        <ul className={estilo.lista}>
          {projeto.solucao.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      {projeto.resultados && (
        <section className={estilo.secao}>
          <h2>Resultados</h2>
          <ul className={estilo.lista}>
            {projeto.resultados.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      )}

      {projeto.figma && (
        <section className={estilo.secao}>
          <h2>Telas</h2>
          <div className={estilo.figmaFrame}>
            <iframe
              title={`Telas do ${projeto.titulo} no Figma`}
              src={figmaEmbedUrl(projeto.figma)}
              allowFullScreen
              loading="lazy"
            />
          </div>
          <a href={projeto.figma} target="_blank" rel="noreferrer" className={estilo.linkFigma}>
            Abrir no Figma <FontAwesomeIcon icon={faExternalLinkAlt} />
          </a>
        </section>
      )}

      {projeto.imagens.length > 0 && (
        <section className={estilo.secao}>
          <h2>{projeto.figma ? 'Mais imagens' : 'Imagens'}</h2>
          <div className={estilo.galeria}>
            {projeto.imagens.map((img) => (
              <figure key={img.legenda}>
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
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={estilo.botao}>
              {l.texto} <FontAwesomeIcon icon={faExternalLinkAlt} />
            </a>
          ))}
          {projeto.nota && <p className={estilo.nota}>{projeto.nota}</p>}
        </section>
      )}

      <footer className={estilo.rodape}>
        <a href={`#/projeto/${proximo.slug}`}>Próximo projeto: {proximo.titulo} →</a>
      </footer>
    </div>
  );
}

export default ProjetoPagina;
