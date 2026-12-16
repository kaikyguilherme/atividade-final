import './styles.css';

export function Cabecalho({ paginaAtual, mudarPagina }) {
  return (
    <header className="cabecalho">
      <button type="button" className="marca" onClick={() => mudarPagina('home')}>
        <span className="marca-nome">Andrea M. Depil</span>
        <span className="marca-slogan">Estética e autocuidado</span>
      </button>
      <nav className="menu-nav" aria-label="Navegação principal">
        <button
          type="button"
          className={`btn-nav ${paginaAtual === 'home' ? 'ativo' : ''}`}
          onClick={() => mudarPagina('home')}
        >
          Início
        </button>
        <button
          type="button"
          className={`btn-nav ${paginaAtual === 'servicos' ? 'ativo' : ''}`}
          onClick={() => mudarPagina('servicos')}
        >
          Serviços
        </button>
        <button
          type="button"
          className={`btn-nav ${paginaAtual === 'contato' ? 'ativo' : ''}`}
          onClick={() => mudarPagina('contato')}
        >
          Contato
        </button>
      </nav>
    </header>
  );
}