import React, { useEffect, useState } from 'react';
import './App.module.css';
import Navbar from './components/Navbar/Navbar';
import Body from './components/Body/Body';
import Footer from './components/Footer/Footer';
import ProjetoPagina from './components/ProjetoPagina/ProjetoPagina';

// Rotas por hash, compatíveis com o GitHub Pages:
//   #/projeto/<slug>  -> página do projeto
//   #sobre, #projetos -> seções da página inicial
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

  // Ao voltar de um projeto para uma seção (#projetos), rola até ela.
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
      <Navbar />
      {slug ? <ProjetoPagina slug={slug} /> : <Body />}
      <Footer />
    </div>
  );
}

export default App;
