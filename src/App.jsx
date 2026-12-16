import { useState } from 'react';
import { Cabecalho } from './Components/Cabecalho';
import { Rodape } from './Components/Rodape';
import { Homepage } from './pages/Homepage';
import { ServicosPage } from './pages/ServicosPage';
import { ContatoPage } from './pages/ContatoPage';
import './App.css';

export function App() {
  const [paginaAtual, setPaginaAtual] = useState('home');

  function mudarPagina(novaPagina) {
    setPaginaAtual(novaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Sobe a tela ao trocar de aba
  }

  return (
    <div className="app-wrapper">
      <Cabecalho paginaAtual={paginaAtual} mudarPagina={mudarPagina} />

      <div className="app-conteudo">
        {paginaAtual === 'home' && <Homepage mudarPagina={mudarPagina} />}
        {paginaAtual === 'servicos' && <ServicosPage />}
        {paginaAtual === 'contato' && <ContatoPage />}
      </div>

      <Rodape />
    </div>
  );
}

export default App;