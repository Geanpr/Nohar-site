import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Reservas", description: "Reserve sua mesa no Nohar Steak House." };

const HTML = `
<section class="page-hero">
  <div class="wrap">
    <span class="eyebrow center" style="justify-content:center">Nohar Steak House</span>
    <h1>Reservas</h1>
    <div class="crumb"><a href="/">Home</a> / Reservas</div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="center reveal" style="max-width:720px;margin:0 auto 44px">
      <span class="eyebrow" style="justify-content:center">Reserve sua mesa</span>
      <h2 class="stitle">Garanta a sua experiência Nohar</h2>
      <p class="sub center" style="margin:0 auto">Para reservas na <a href="/love_in_nohar" style="color:var(--wine);font-weight:600">Mesa Love, clique aqui</a>. Para as demais, é só preencher o formulário abaixo — a confirmação segue pelo WhatsApp.</p>
    </div>
    <div class="two">
      <div class="formbox reveal">
        <div class="fgrid">
          <div class="field full"><label>Nome completo</label><input id="r_nome" type="text" placeholder="Seu nome"></div>
          <div class="field full"><label>E-mail</label><input id="r_email" type="email" placeholder="voce@email.com"></div>
          <div class="field"><label>WhatsApp / Celular</label><input id="r_cel" type="tel" placeholder="(11) 90000-0000"></div>
          <div class="field"><label>Data</label><input id="r_data" type="date"></div>
          <div class="field"><label>Horário</label><input id="r_hora" type="time"></div>
          <div class="field"><label>Pessoas</label><input id="r_pessoas" type="number" min="1" placeholder="2"></div>
          <div class="field full"><label>Observações</label><textarea id="r_obs" placeholder="Alguma preferência ou ocasião especial?"></textarea></div>
        </div>
        <label class="consent"><input type="checkbox" checked> Aceito receber promoções por e-mail.</label>
        <label class="consent"><input type="checkbox" checked> Aceito receber mensagens sobre a minha reserva.</label>
        <button class="btn btn-gold" style="margin-top:22px;width:100%;justify-content:center" onclick="waReserva([{id:'r_nome',label:'Nome'},{id:'r_email',label:'E-mail'},{id:'r_cel',label:'WhatsApp'},{id:'r_data',label:'Data'},{id:'r_hora',label:'Horário'},{id:'r_pessoas',label:'Pessoas'},{id:'r_obs',label:'Observações'}],'Solicitação de Reserva')">Solicitar Reserva</button>
      </div>
      <div class="reveal">
        <div class="ph tall" data-label="Ambiente interno — Nohar"></div>
        <p class="form-note" style="margin-top:14px">O tempo de permanência na mesa é combinado no momento da reserva. Recomendamos chegar 10 minutos antes do horário previsto.</p>
      </div>
    </div>
  </div>
</section>`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
