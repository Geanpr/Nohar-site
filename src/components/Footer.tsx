import Link from "next/link";

export default function Footer() {
  const WA = "5511970000000";
  return (
    <footer id="contato-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot">
            <img className="flogo" src="/logo.png" alt="Nohar Steak House" />
            <p>Um novo conceito em Bar &amp; Restaurante na Zona Leste de São Paulo. Especializado em carnes nobres, cortes especiais, drinks autorais e uma experiência gastronômica diferenciada.</p>
            <div className="pays" style={{ marginTop: 22 }}>
              {["VISA","MASTERCARD","ELO","ALELO","SODEXO","TICKET"].map(p => <span className="pay" key={p}>{p}</span>)}
            </div>
          </div>
          <div className="foot">
            <h4>Links Rápidos</h4>
            <ul>
              <li><Link href="/">Home</Link></li><li><Link href="/#sobre">Sobre</Link></li>
              <li><Link href="/cardapio">Menu</Link></li><li><Link href="/realizar-reserva">Reservas</Link></li>
              <li><Link href="/love_in_nohar">Mesa Love</Link></li><li><Link href="/seu-evento">Eventos</Link></li>
              <li><Link href="/tour-virtual">Tour Virtual</Link></li><li><Link href="/contato">Contato</Link></li>
            </ul>
          </div>
          <div className="foot">
            <h4>Horários</h4>
            <div className="hours-row"><span>Domingo</span><span>12h — 22h</span></div>
            <div className="hours-row"><span>Seg a Qui</span><span>12h — 23h</span></div>
            <div className="hours-row"><span>Sex e Sáb</span><span>12h — 00h30</span></div>
            <h4 style={{ marginTop: 26 }}>Redes Sociais</h4>
            <p>Novidades, lançamentos e pratos exclusivos.</p>
            <a href="#" className="btn btn-ghost social-btn">Seguir no Instagram</a>
          </div>
          <div className="foot">
            <h4>Informações</h4>
            <ul>
              <li>Rua Itapura, 1362 — Tatuapé, São Paulo/SP</li>
              <li><a href="tel:+551120972819">Reservas: (11) 2097-2819</a></li>
              <li><a href={"https://wa.me/" + WA}>WhatsApp</a></li>
              <li><a href="mailto:contato@noharbar.com.br">contato@noharbar.com.br</a></li>
              <li><a href="#">Ver no Google Maps</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Nohar Steak House. Todos os direitos reservados.</span>
          <span><a href="#">Política de Privacidade</a> · <a href="#">Termos de Uso</a></span>
        </div>
      </div>
    </footer>
  );
}
