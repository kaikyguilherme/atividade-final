import './styles.css';
import { Check } from 'lucide-react';

const VANTAGENS = [
  {
    titulo: 'Durabilidade Prolongada',
    descricao: 'Como o pelo é removido desde a raiz, a pele permanece lisa e macia por até 3 a 4 semanas.'
  },
  {
    titulo: 'Afinamento Progressivo',
    descricao: 'Com a frequência das sessões, os pelos voltam mais finos, ralos e enfraquecidos.'
  },
  {
    titulo: 'Esfoliação Natural',
    descricao: 'A cera remove células mortas da camada superficial, deixando a pele com toque aveludado e uniforme.'
  },
  {
    titulo: 'Cera Hipoalergênica',
    descricao: 'Trabalhamos com ceras mornas de alta qualidade, descartáveis e ideais até para peles sensíveis.'
  }
];

const CUIDADOS_POS = [
  'Evite exposição solar direta nas primeiras 24h a 48h para prevenir manchas na pele.',
  'Use roupas leves e de algodão logo após o procedimento para evitar atrito e abafamento.',
  'Não utilize cremes com álcool, perfumes ou desodorantes com alumínio nas primeiras 12 horas.',
  'Mantenha a pele sempre hidratada e faça esfoliação leve após 7 dias para evitar pelos encravados.',
  'Evite banhos muito quentes, piscina ou mar no mesmo dia da depilação.'
];

export function Homepage({ mudarPagina }) {
  return (
    <main className="home-container">
      {/* Banner Principal (Hero) */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Estúdio Especializado em Depilação</span>
          <h1>Pele lisa, macia e bem cuidada com todo o conforto que você merece</h1>
          <p>
            Atendimento personalizado com técnicas suaves, materiais 100% descartáveis e cera hipoalergênica de baixa aderência à pele.
          </p>
          <div className="hero-botoes">
            <button 
              type="button" 
              onClick={() => mudarPagina('servicos')} 
              className="btn-primario"
            >
              Ver Serviços e Valores
            </button>
            <button 
              type="button" 
              onClick={() => mudarPagina('contato')} 
              className="btn-secundario"
            >
              Falar Conosco
            </button>
          </div>
        </div>
      </section>

      {/* Seção: Vantagens da Depilação a Cera */}
      <section className="secao-vantagens">
        <div className="secao-titulo">
          <h2>Por que escolher a depilação a cera?</h2>
          <p>Benefícios reais para a saúde e estética da sua pele a cada sessão.</p>
        </div>

        <div className="grade-vantagens">
          {VANTAGENS.map((item, index) => (
            <div key={index} className="card-vantagem">
              <div className="icone-numero">{index + 1}</div>
              <h3>{item.titulo}</h3>
              <p>{item.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Seção: Cuidados Pós-Depilação */}
      <section className="secao-cuidados">
        <div className="cuidados-box">
          <div className="cuidados-texto">
            <h2>Cuidados Pós-Depilação</h2>
            <p className="subtitulo-cuidados">
              Siga estas recomendações simples para garantir uma recuperação rápida e manter o resultado perfeito por mais tempo:
            </p>
            <ul className="lista-cuidados">
              {CUIDADOS_POS.map((cuidado, index) => (
                <li key={index}>
                  <span className="check-icone"><Check size={16} aria-hidden="true" /></span>
                  <span>{cuidado}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Chamada Final para Agendamento */}
      <section className="cta-final">
        <h2>Pronta para agendar seu horário?</h2>
        <p>Monte seu pacote de procedimentos online e envie sua solicitação direto pelo WhatsApp.</p>
        <button 
          type="button" 
          onClick={() => mudarPagina('servicos')} 
          className="btn-primario"
        >
          Montar Meu Agendamento
        </button>
      </section>
    </main>
  );
}