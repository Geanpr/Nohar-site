import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Home", description: "Bar & Restaurante em Tatuapé — carnes nobres, drinks e ambiente premium." };

const HTML = `<section class="hero" id="top">
  <div class="hero-bg"></div>
  <div class="embers" id="embers"></div>
  <div class="hero-grain"></div>
  <span class="video-note">Área de vídeo em background (parrilla · fogo · drinks · ambiente)</span>
  <div class="hero-inner">
    <img class="hero-logo" src="/logo.png" alt="Nohar Steak House">
    <h1>O sabor que transforma <em>momentos</em> em experiências.</h1>
    <p class="tag">Carnes nobres, drinks autorais e uma experiência gastronômica única no coração do Tatuapé.</p>
    <div class="hero-btns">
      <a href="/realizar-reserva" class="btn btn-gold">Reservar Mesa</a>
      <a href="/cardapio" class="btn btn-ghost">Ver Menu</a>
    </div>
  </div>
  <div class="scroll-hint"><span>Explore</span><span class="line"></span></div>
</section>

<!-- WHY -->
<section id="why">
  <div class="wrap">
    <div class="section-head center reveal">
      <span class="eyebrow">Por que escolher o Nohar</span>
      <h2 class="section-title">Cada detalhe pensado para a sua experiência</h2>
    </div>
    <div class="why-grid">
      <div class="why-card reveal">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3c4 2 6 5 6 9a6 6 0 0 1-12 0c0-2 1-3 1-3s2 1 2 3c0-4 1-7 3-9z"/></svg></div>
        <h3>Carnes Premium</h3><p>Seleção rigorosa das melhores procedências.</p>
      </div>
      <div class="why-card reveal d1">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20l7-7M14 4l3 3M13 5l6 6-3 3-6-6z"/></svg></div>
        <h3>Cortes Especiais</h3><p>Do dry aged ao ancho, cortados com precisão.</p>
      </div>
      <div class="why-card reveal d2">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 3h12l-1 6a5 5 0 0 1-10 0zM12 15v5M8 21h8"/></svg></div>
        <h3>Drinks Autorais</h3><p>Coquetelaria criativa assinada pelo bar.</p>
      </div>
      <div class="why-card reveal d3">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6"/></svg></div>
        <h3>Ambiente Sofisticado</h3><p>Design acolhedor e luxo discreto.</p>
      </div>
      <div class="why-card reveal d4">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/></svg></div>
        <h3>Atendimento Exclusivo</h3><p>Serviço atencioso do início ao fim.</p>
      </div>
    </div>
  </div>
</section>

<!-- EXPERIENCE / SOBRE -->
<section id="sobre">
  <div class="wrap exp">
    <div class="txt reveal">
      <span class="eyebrow">Nossa Experiência</span>
      <h2 class="section-title">Um novo conceito em Bar &amp; Restaurante na Zona Leste</h2>
      <p class="lead">O Nohar Steak House nasceu para quem busca qualidade, sofisticação e momentos inesquecíveis.</p>
      <p>Especializados em carnes nobres, cortes especiais e drinks autorais, unimos a intensidade da parrilla a um ambiente pensado nos mínimos detalhes — do primeiro brinde à última sobremesa.</p>
      <a href="#sobre" class="btn btn-ghost">Conheça a casa</a>
    </div>
    <div class="stack reveal d2">
      <div class="hph has-img" data-label="Ambiente interno"><img src="/sobre/ambiente.jpg" alt="Ambiente interno do Nohar Steak House"></div>
      <div class="hph has-img" data-label="Parrilla"><img src="/sobre/parrilha.jpg" alt="Corte na parrilla do Nohar"></div>
      <div class="hph has-img" data-label="Detalhe gastronômico"><img src="/sobre/gastronomia.jpg" alt="Detalhe gastronômico do Nohar"></div>
    </div>
  </div>
</section>

<!-- SPECIALTIES / MENU -->
<section id="menu">
  <div class="wrap">
    <div class="section-head center reveal">
      <span class="eyebrow">Especialidades</span>
      <h2 class="section-title">Os cortes que definem o Nohar</h2>
      <p class="sub center">Passe o mouse sobre cada corte para conhecer.</p>
    </div>
    <div class="spec-grid">
      <div class="spec reveal"><img src="/menu/IMG_CHORIZOBA1.jpg" alt="Prime Rib" loading="lazy"><span class="badge">Premium</span><div class="glow"></div><div class="meta"><span class="tag">Signature</span><h3>Prime Rib</h3><div class="desc">Costela nobre, maturada e assada lentamente na parrilla.</div></div></div>
      <div class="spec reveal d1"><img src="/menu/IMG_CHORIZOBA2.jpg" alt="Ancho" loading="lazy"><div class="glow"></div><div class="meta"><span class="tag">Argentino</span><h3>Ancho</h3><div class="desc">Marmoreio intenso e suculência marcante.</div></div></div>
      <div class="spec reveal d2"><img src="/menu/IMG_CHORIZONOHAR.jpg" alt="Chorizo" loading="lazy"><span class="badge">Mais Pedido</span><div class="glow"></div><div class="meta"><span class="tag">Clássico</span><h3>Chorizo</h3><div class="desc">O corte símbolo do churrasco de fogo alto.</div></div></div>
      <div class="spec reveal"><img src="/menu/IMG_TBONE.jpg" alt="Dry Aged" loading="lazy"><span class="badge">Premium</span><div class="glow"></div><div class="meta"><span class="tag">Maturação</span><h3>Dry Aged</h3><div class="desc">Sabor concentrado de maturação a seco.</div></div></div>
      <div class="spec reveal d1"><img src="/menu/IMG_ARROZCOSTELA.jpg" alt="Costela" loading="lazy"><div class="glow"></div><div class="meta"><span class="tag">Da casa</span><h3>Costela</h3><div class="desc">12 horas de fogo para desmanchar no garfo.</div></div></div>
      <div class="spec reveal d2"><img src="/menu/IMG_ISCA.jpg" alt="Hambúrguer Artesanal" loading="lazy"><span class="badge">Novo</span><div class="glow"></div><div class="meta"><span class="tag">Autoral</span><h3>Hambúrguer Artesanal</h3><div class="desc">Blend nobre no pão brioche defumado.</div></div></div>
    </div>
    <div class="center" style="margin-top:44px"><a href="/cardapio" class="btn btn-gold">Ver Menu Completo</a></div>
  </div>
</section>

<!-- DRINKS -->
<section id="drinks">
  <div class="wrap">
    <div class="section-head center reveal">
      <span class="eyebrow">Coquetelaria</span>
      <h2 class="section-title">Drinks Autorais</h2>
    </div>
    <div class="drinks">
      <div class="drink reveal"><span>Old Fashioned Defumado</span></div>
      <div class="drink reveal d1"><span>Negroni da Casa</span></div>
      <div class="drink reveal d2"><span>Nohar Sour</span></div>
      <div class="drink reveal d3"><span>Espresso Martini</span></div>
    </div>
  </div>
</section>

<!-- EXECUTIVO + HAPPY HOUR -->
<section id="executivo">
  <div class="wrap">
    <div class="split">
      <div class="info-card reveal">
        <span class="eyebrow">Segunda a Sexta</span>
        <h2 class="section-title" style="font-size:1.8rem">Almoço Executivo</h2>
        <div class="price">a partir de R$ 49,90</div>
        <p class="sub">Entrada, prato principal e uma bebida. Rapidez sem abrir mão da qualidade Nohar.</p>
        <ul><li>Opções de carnes, massas e saladas</li><li>Servido das 12h às 15h</li><li>Ideal para o almoço corporativo</li></ul>
      </div>
      <div class="info-card reveal d1">
        <span class="eyebrow">Todos os dias</span>
        <h2 class="section-title" style="font-size:1.8rem">Carta de Vinhos &amp; Rótulos</h2>
        <div class="price">+80 rótulos</div>
        <p class="sub">Uma seleção pensada para harmonizar com cada corte da casa.</p>
        <ul><li>Vinhos nacionais e importados</li><li>Cervejas artesanais</li><li>Sugestões de harmonização</li></ul>
      </div>
    </div>
    <div class="happy reveal">
      <div>
        <span class="eyebrow" style="color:#a83a3a">Happy Hour</span>
        <h3>De quinta a sábado, o fim de tarde fica mais nobre.</h3>
        <p>Drinks selecionados, petiscos da parrilla e a melhor trilha para começar a noite.</p>
      </div>
      <a href="/realizar-reserva" class="btn btn-gold">Garantir Lugar</a>
    </div>
  </div>
</section>

<!-- GALLERY -->
<section id="galeria">
  <div class="wrap">
    <div class="section-head center reveal">
      <span class="eyebrow">Galeria</span>
      <h2 class="section-title">O ambiente Nohar</h2>
    </div>
    <div class="masonry">
      <div class="hph m2" data-label="Salão"></div>
      <div class="hph m1" data-label="Corte na parrilla"></div>
      <div class="hph m3" data-label="Bar"></div>
      <div class="hph m4" data-label="Prato assinatura"></div>
      <div class="hph m1" data-label="Drink autoral"></div>
      <div class="hph m3" data-label="Adega"></div>
      <div class="hph m4" data-label="Mesa posta"></div>
      <div class="hph m2" data-label="Detalhe"></div>
    </div>
  </div>
</section>

<!-- REVIEWS -->
<section class="reviews" id="reviews">
  <div class="wrap">
    <div class="gmark reveal"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.9z"/><path fill="#34A853" d="M12 23c2.9 0 5.3-1 7.1-2.6l-3.6-2.7c-1 .7-2.2 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.5v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M6.2 14.4a6.6 6.6 0 0 1 0-4.2V7.4H2.5a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.5 0 2.9.5 4 1.5l3-3A11 11 0 0 0 2.5 7.4l3.7 2.8C7 7.2 9.3 5.4 12 5.4z"/></svg> Avaliações do Google</div>
    <div style="overflow:hidden">
      <div class="review-track" id="track">
        <div class="review"><div class="stars">★★★★★</div><q>A melhor experiência de carne que tive na Zona Leste. Corte perfeito, atendimento impecável.</q><div class="who">Rafael M.</div></div>
        <div class="review"><div class="stars">★★★★★</div><q>Ambiente sofisticado e drinks incríveis. Voltamos toda semana pelo happy hour.</q><div class="who">Camila S.</div></div>
        <div class="review"><div class="stars">★★★★★</div><q>Fizemos nosso aniversário de casamento na Mesa Love. Inesquecível do começo ao fim.</q><div class="who">Bruno &amp; Letícia</div></div>
      </div>
    </div>
    <div class="review-nav">
      <button id="prev" aria-label="Anterior">‹</button>
      <button id="next" aria-label="Próxima">›</button>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta" id="reservas">
  <div class="cta-bg"></div>
  <div class="wrap">
    <div class="reveal">
      <span class="eyebrow center" style="justify-content:center">Reservas</span>
      <h2>Sua mesa está esperando.</h2>
      <p>Garanta seu lugar e viva a experiência Nohar. Reservas rápidas e confirmação pelo WhatsApp.</p>
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
        <a href="/realizar-reserva" class="btn btn-gold">Reservar Mesa</a>
        <a href="/love_in_nohar" class="btn btn-ghost">Conhecer a Mesa Love</a>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
