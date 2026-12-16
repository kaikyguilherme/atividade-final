import './styles.css';
import { Clock3, Check } from 'lucide-react';

export function CardServico({ servico, onAdicionar, jaAdicionado }) {
  return (
    <div className="card-servico">
      <div className="card-imagem-box">
        <img 
          src={servico.imagem} 
          alt={servico.nome} 
          className="card-imagem"
          loading="lazy"
        />
        <span className="card-categoria">{servico.categoria}</span>
      </div>

      <div className="card-conteudo">
        <div className="card-info">
          <h3>{servico.nome}</h3>
          <p className="card-descricao">{servico.descricao}</p>
          <span className="card-duracao"><Clock3 size={15} aria-hidden="true" /> {servico.duracao}</span>
        </div>

        <div className="card-footer">
          <strong className="card-preco">
            R$ {servico.preco.toFixed(2).replace('.', ',')}
          </strong>

          <button
            type="button"
            className={`btn-adicionar ${jaAdicionado ? 'adicionado' : ''}`}
            onClick={() => onAdicionar(servico)}
          >
            {jaAdicionado ? <><Check size={16} aria-hidden="true" /> Selecionado</> : 'Selecionar'}
          </button>
        </div>
      </div>
    </div>
  );
}