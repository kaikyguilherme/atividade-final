import { useState } from 'react';
import { X } from 'lucide-react';
import { CardServico } from '../../Components/CardServico';
import './styles.css';

const LISTA_SERVICOS = [
  // COMBOS
  { id: 1, nome: 'Combo Completo', categoria: 'Combos', imagem: '/images/combo-completo.jpg', descricao: 'Pacote completo para máxima praticidade e economia.', duracao: '1h 15min', preco: 110.00 },
  { id: 2, nome: 'Combo Essencial', categoria: 'Combos', imagem: '/images/combo-essencial.jpg', descricao: 'Os procedimentos mais procurados reunidos em um pacote especial.', duracao: '50 min', preco: 85.00 },

  // ÍNTIMO
  { id: 3, nome: 'Virilha Total', categoria: 'Íntimo', imagem: '/images/virilha-total.jpg', descricao: 'Remoção completa dos pelos da região íntima com cera hipoalergênica.', duracao: '35 min', preco: 60.00 },
  { id: 4, nome: 'Virilha Cavada + Faixa + Contorno', categoria: 'Íntimo', imagem: '/images/virilha-cavada-faixa-contorno.webp', descricao: 'Design cavado completo com acabamento na faixa e contorno.', duracao: '30 min', preco: 55.00 },
  { id: 5, nome: 'Virilha Cavada', categoria: 'Íntimo', imagem: '/images/virilha-cavada.webp', descricao: 'Remoção mais profunda nas laterais para maior conforto.', duracao: '25 min', preco: 45.00 },
  { id: 6, nome: 'Virilha Comum', categoria: 'Íntimo', imagem: '/images/virilha-comum.jpg', descricao: 'Limpeza da linha do biquíni com suavidade.', duracao: '20 min', preco: 35.00 },
  { id: 7, nome: 'Faixa', categoria: 'Íntimo', imagem: '/images/faixa.jpg', descricao: 'Depilação complementar na região da faixa.', duracao: '10 min', preco: 20.00 },
  { id: 8, nome: 'Interglúteos', categoria: 'Íntimo', imagem: '/images/intergluteos.jpg', descricao: 'Higienização e remoção delicada na região interglútea.', duracao: '15 min', preco: 25.00 },

  // CORPO
  { id: 9, nome: 'Axila', categoria: 'Corpo', imagem: '/images/axila.jpg', descricao: 'Pele lisa e uniforme com cera morna de baixa aderência à pele.', duracao: '15 min', preco: 25.00 },
  { id: 10, nome: 'Perna Inteira', categoria: 'Corpo', imagem: '/images/perna-inteira.jpg', descricao: 'Depilação completa das coxas até os tornozelos.', duracao: '45 min', preco: 60.00 },
  { id: 11, nome: 'Meia Perna', categoria: 'Corpo', imagem: '/images/meia-perna.jpg', descricao: 'Do joelho até o tornozelo com finalização hidratante.', duracao: '25 min', preco: 35.00 },
  { id: 12, nome: 'Coxa', categoria: 'Corpo', imagem: '/images/coxa.jpg', descricao: 'Remoção completa dos pelos da região das coxas.', duracao: '25 min', preco: 35.00 },
  { id: 13, nome: 'Braço', categoria: 'Corpo', imagem: '/images/braco.jpg', descricao: 'Depilação completa dos braços com toque macio.', duracao: '20 min', preco: 35.00 },
  { id: 14, nome: 'Costas', categoria: 'Corpo', imagem: '/images/costas.jpg', descricao: 'Remoção uniforme dos pelos das costas.', duracao: '25 min', preco: 45.00 },
  { id: 15, nome: 'Nádegas', categoria: 'Corpo', imagem: '/images/nadegas.jpg', descricao: 'Depilação completa da região dos glúteos.', duracao: '20 min', preco: 35.00 },
  { id: 16, nome: 'Meia Nádega', categoria: 'Corpo', imagem: '/images/meia-nadega.jpg', descricao: 'Acabamento lateral e parcial dos glúteos.', duracao: '15 min', preco: 22.00 },
  { id: 17, nome: 'Seios', categoria: 'Corpo', imagem: '/images/seios.jpg', descricao: 'Remoção delicada dos pelos ao redor dos seios.', duracao: '15 min', preco: 20.00 },

  // ROSTO
  { id: 18, nome: 'Rosto Completo', categoria: 'Rosto', imagem: '/images/rosto-completo.jpg', descricao: 'Depilação facial completa com cera especial para pele sensível.', duracao: '30 min', preco: 50.00 },
  { id: 19, nome: 'Buço', categoria: 'Rosto', imagem: '/images/buco.jpg', descricao: 'Remoção rápida e suave do buço com loção calmante.', duracao: '10 min', preco: 15.00 },
  { id: 20, nome: 'Sobrancelha', categoria: 'Rosto', imagem: '/images/sobrancelha.jpg', descricao: 'Limpeza e alinhamento do design com cera facial.', duracao: '15 min', preco: 25.00 },
  { id: 21, nome: 'Queixo', categoria: 'Rosto', imagem: '/images/queixo.jpg', descricao: 'Remoção localizada na região do mento.', duracao: '10 min', preco: 15.00 },
  { id: 22, nome: 'Nariz', categoria: 'Rosto', imagem: '/images/nariz.jpg', descricao: 'Remoção higiênica e segura dos pelos aparentes das narinas.', duracao: '10 min', preco: 15.00 },
];

const CATEGORIAS = ['Todos', 'Combos', 'Íntimo', 'Corpo', 'Rosto'];

export function ServicosPage() {
  const [carrinho, setCarrinho] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [nomeCliente, setNomeCliente] = useState('');
  const [dataDesejada, setDataDesejada] = useState('');

  // Filtra os cards pela categoria selecionada
  const servicosFiltrados = categoriaAtiva === 'Todos'
    ? LISTA_SERVICOS
    : LISTA_SERVICOS.filter((item) => item.categoria === categoriaAtiva);

  function alternarServico(servico) {
    const existe = carrinho.some((item) => item.id === servico.id);
    if (existe) {
      setCarrinho(carrinho.filter((item) => item.id !== servico.id));
    } else {
      setCarrinho([...carrinho, servico]);
    }
  }

  const valorTotal = carrinho.reduce((soma, item) => soma + item.preco, 0);

  function enviarParaWhatsApp(e) {
    e.preventDefault();

    if (carrinho.length === 0) {
      alert('Selecione pelo menos um serviço antes de agendar!');
      return;
    }

    const telefoneMae = '5571999999999'; // Substitua pelo WhatsApp real da sua mãe

    const listaTexto = carrinho
      .map((item) => `• ${item.nome} (R$ ${item.preco.toFixed(2).replace('.', ',')})`)
      .join('\n');

    const mensagem = `Olá! Vim pelo site e gostaria de agendar um horário:\n\n` +
      `*Cliente:* ${nomeCliente}\n` +
      `*Data/Turno sugerido:* ${dataDesejada || 'A combinar'}\n\n` +
      `*Serviços selecionados:*\n${listaTexto}\n\n` +
      `*Total estimado:* R$ ${valorTotal.toFixed(2).replace('.', ',')}`;

    const urlWhatsApp = `https://wa.me/${telefoneMae}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhatsApp, '_blank');
  }

  return (
    <main className="servicos-container">
      <div className="servicos-header">
        <h1>Nossos Serviços</h1>
        <p>Escolha os procedimentos desejados para montar seu pacote e solicitar seu horário.</p>

        {/* Barra de Filtros por Categoria */}
        <div className="filtros-categorias">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn-filtro ${categoriaAtiva === cat ? 'ativo' : ''}`}
              onClick={() => setCategoriaAtiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="servicos-layout">
        <section className="grade-cards">
          {servicosFiltrados.map((servico) => (
            <CardServico
              key={servico.id}
              servico={servico}
              onAdicionar={alternarServico}
              jaAdicionado={carrinho.some((item) => item.id === servico.id)}
            />
          ))}
        </section>

        <aside className="resumo-carrinho">
          <h2>Seu Agendamento ({carrinho.length})</h2>

          {carrinho.length === 0 ? (
            <p className="carrinho-vazio">Nenhum serviço selecionado ainda.</p>
          ) : (
            <ul className="lista-selecionados">
              {carrinho.map((item) => (
                <li key={item.id}>
                  <span>{item.nome}</span>
                  <div>
                    <strong>R$ {item.preco.toFixed(2).replace('.', ',')}</strong>
                    <button
                      type="button"
                      className="btn-remover"
                      onClick={() => alternarServico(item)}
                      title="Remover"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="total-box">
            <span>Total estimado:</span>
            <strong>R$ {valorTotal.toFixed(2).replace('.', ',')}</strong>
          </div>

          <form onSubmit={enviarParaWhatsApp} className="form-zap">
            <input
              type="text"
              placeholder="Seu nome"
              value={nomeCliente}
              onChange={(e) => setNomeCliente(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Dia/Turno de preferência (ex: Sexta à tarde)"
              value={dataDesejada}
              onChange={(e) => setDataDesejada(e.target.value)}
            />
            <button type="submit" className="btn-whatsapp">
              Solicitar Horário no WhatsApp
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}