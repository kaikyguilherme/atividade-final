import './styles.css';
import { MessageCircle, Camera, Clock3 } from 'lucide-react';

export function ContatoPage() {
  const telefoneMae = '5571986362659';
  const instagramUsuario = 'andrea_mdepil';

  const mensagemPadrao = 'Olá! Vim pelo site e gostaria de tirar uma dúvida sobre os atendimentos.';
  const linkWhatsApp = `https://wa.me/${telefoneMae}?text=${encodeURIComponent(mensagemPadrao)}`;
  const linkInstagram = `https://instagram.com/${instagramUsuario}`;

  return (
    <main className="contato-container">
      <div className="contato-header">
        <h1>Entre em Contato</h1>
        <p>
          Tem alguma dúvida sobre os procedimentos ou quer acompanhar nosso trabalho? Fale diretamente pelos nossos canais oficiais.
        </p>
      </div>

      <div className="contato-cards">
        {/* Card WhatsApp */}
        <div className="card-canal whatsapp-card">
          <div className="canal-icone"><MessageCircle size={34} aria-hidden="true" /></div>
          <h2>WhatsApp</h2>
          <p>
            Atendimento rápido para tirar dúvidas, confirmar disponibilidade de horários e realizar agendamentos.
          </p>
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-canal btn-zap"
          >
            Conversar no WhatsApp
          </a>
        </div>

        {/* Card Instagram */}
        <div className="card-canal instagram-card">
          <div className="canal-icone"><Camera size={34} aria-hidden="true" /></div>
          <h2>Instagram</h2>
          <p>
            Acompanhe dicas de cuidados com a pele, novidades do estúdio, promoções de combos e resultados.
          </p>
          <a
            href={linkInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-canal btn-insta"
          >
            Seguir @{instagramUsuario}
          </a>
        </div>
      </div>

      <div className="info-atendimento">
        <h3><Clock3 size={20} aria-hidden="true" /> Horário de Atendimento</h3>
        <p>Segunda a Sábado — Atendimento com hora marcada</p>
      </div>
    </main>
  );
}