import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Eventos", description: "Realize seu evento no Nohar. Espaço privativo para até 50 pessoas." };

const HTML = `
<section class="page-hero">
  <div class="wrap">
    <span class="eyebrow center" style="justify-content:center">Nohar Steak House</span>
    <h1>Eventos</h1>
    <div class="crumb"><a href="/">Home</a> / Eventos</div>
  </div>
</section>
<section>
  <div class="wrap center reveal" style="max-width:820px;margin:0 auto">
    <span class="eyebrow" style="justify-content:center">Eventos</span>
    <h2 class="stitle">Traga seu evento para o Nohar Steak House</h2>
    <p class="lead" style="margin-bottom:20px">Um novo conceito em Bar &amp; Restaurante na região do Tatuapé.</p>
    <p class="sub center" style="margin:0 auto 16px">Um ambiente moderno e agradável, com um lounge ao ar livre e visão privilegiada do bairro. Espaço perfeito para eventos corporativos (treinamentos, reuniões, confraternizações) ou sociais (aniversários, chás, happy hours).</p>
    <p class="sub center" style="margin:0 auto">Especializados em carnes nobres e cortes especiais, com um bar completo de drinks autorais, vinhos de alto padrão e cervejas artesanais.</p>
  </div>
</section>
<section style="background:#2B2620;color:#F5EFE4;padding-top:clamp(52px,8vw,80px)">
  <div class="wrap">
    <div class="center reveal" style="margin-bottom:40px">
      <span class="eyebrow" style="justify-content:center;color:var(--gold-hi)">O Espaço</span>
      <h2 class="stitle" style="color:#fff">Espaço privativo para até 50 pessoas</h2>
      <p style="color:#cfc7ba;max-width:720px;margin:0 auto">Estrutura separada dos demais ambientes para total privacidade, com cardápio exclusivo por evento, bar independente, sistema de som, televisão e internet.</p>
    </div>
    <div class="gal3">
      <div class="ph wide reveal" data-label="Lounge ao ar livre"></div>
      <div class="ph wide reveal" data-label="Mesa posta para evento"></div>
      <div class="ph wide reveal" data-label="Vista do bairro"></div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="center reveal" style="max-width:640px;margin:0 auto 34px">
      <span class="eyebrow" style="justify-content:center">Solicite um orçamento</span>
      <h2 class="stitle">Preencha e um consultor entra em contato</h2>
    </div>
    <div class="formbox reveal" style="max-width:860px;margin:0 auto">
      <div class="fgrid">
        <div class="field"><label>Nome</label><input id="e_nome" type="text" placeholder="Seu nome"></div>
        <div class="field"><label>E-mail</label><input id="e_email" type="email" placeholder="voce@email.com"></div>
        <div class="field"><label>Celular</label><input id="e_cel" type="tel" placeholder="(11) 90000-0000"></div>
        <div class="field"><label>Tipo de evento</label><input id="e_tipo" type="text" placeholder="Aniversário, corporativo..."></div>
        <div class="field"><label>Quantidade de pessoas</label><input id="e_qtd" type="number" min="1" placeholder="30"></div>
        <div class="field"><label>Data do evento</label><input id="e_data" type="date"></div>
        <div class="field"><label>Horário</label><input id="e_hora" type="time"></div>
        <div class="field"><label>&nbsp;</label><input type="text" disabled style="opacity:0;pointer-events:none"></div>
        <div class="field full"><label>Observações</label><textarea id="e_obs" placeholder="Conte-nos sobre o seu evento..."></textarea></div>
      </div>
      <button class="btn btn-gold" style="margin-top:20px;width:100%;justify-content:center" onclick="waReserva([{id:'e_nome',label:'Nome'},{id:'e_email',label:'E-mail'},{id:'e_cel',label:'Celular'},{id:'e_tipo',label:'Tipo de evento'},{id:'e_qtd',label:'Qtd. pessoas'},{id:'e_data',label:'Data'},{id:'e_hora',label:'Horário'},{id:'e_obs',label:'Observações'}],'Solicitação de Orçamento — Evento')">Solicitar Orçamento</button>
    </div>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="center reveal" style="margin-bottom:34px"><span class="eyebrow" style="justify-content:center">Conheça</span><h2 class="stitle">Demais ambientes</h2></div>
    <div class="gal4">
      <div class="ph wide reveal" data-label="Salão principal"></div>
      <div class="ph wide reveal" data-label="Ambiente interno"></div>
      <div class="ph wide reveal" data-label="Área do bar"></div>
      <div class="ph wide reveal" data-label="Adega"></div>
    </div>
  </div>
</section>`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
