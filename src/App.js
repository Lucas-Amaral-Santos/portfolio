import React, { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Footer from './components/Footer/Footer';
import ProjetoPagina from './components/ProjetoPagina/ProjetoPagina';

// Rotas por hash, compatíveis com o GitHub Pages:
//   #/projeto/<slug>  -> página do projeto
//   #home, #projects, #contact -> seções da página inicial
function lerSlug() {
  const m = window.location.hash.match(/^#\/projeto\/([\w-]+)/);
  return m ? m[1] : null;
}

function App() {
  const [slug, setSlug] = useState(lerSlug());

  useEffect(() => {
    const aoMudar = () => setSlug(lerSlug());
    window.addEventListener('hashchange', aoMudar);
    return () => window.removeEventListener('hashchange', aoMudar);
  }, []);

  // Ao voltar de um projeto para uma seção (#projects), rola até ela.
  useEffect(() => {
    if (slug) return;
    document.title = 'Lucas Amaral · Python Backend & Data Engineer';
    const id = window.location.hash.replace('#', '');
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
    }
  }, [slug]);

  return (
    <div className="App">
      <Header />
      {slug ? <ProjetoPagina slug={slug} /> : <Home />}
      <Footer />
    </div>
  );
}

export default App;
