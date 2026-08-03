import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Mesa Love", description: "Love's in The Nohar — mesa exclusiva e romântica." };

const HTML = `
<section class="page-hero">
  <div class="wrap">
    <span class="eyebrow center" style="justify-content:center">Nohar Steak House</span>
    <h1 class="script">Love's in The Nohar</h1>
    <div class="crumb"><a href="/">Home</a> / Mesa Love</div>
  </div>
</section>
<section style="padding-bottom:0">
  <div class="wrap center reveal" style="max-width:720px;margin:0 auto">
    <p class="lead">O espaço ideal para casais sofisticados e modernos, com um ambiente intimista e elegante.</p>
  </div>
</section>
<section style="padding-top:38px;padding-bottom:44px">
  <div class="wrap"><div class="banner reveal">Ambiente decorado com pétalas de rosas e luz de velas</div></div>
</section>
<section style="padding-top:0">
  <div class="wrap love-grid">
    <div class="ph reveal" data-label="Love's in The Nohar — mesa romântica"></div>
    <div class="reveal">
      <span class="eyebrow">Diferenciais deste espaço</span>
      <h2 class="stitle" style="margin-top:.5rem">Um momento só de vocês</h2>
      <div class="facts">
        <div class="fact"><div class="n">R$ 169</div><div class="l">Reserva*</div></div>
        <div class="fact"><div class="n">2 horas</div><div class="l">Permanência</div></div>
        <div class="fact"><div class="n">Cartão</div><div class="l">Pagamento online</div></div>
      </div>
      <ul class="flist">
        <li><b>Exclusividade:</b> mesa única e reservada para um momento especial.</li>
        <li><b>Ambiente romântico:</b> decoração com pétalas de rosas e velas.</li>
        <li><b>Atendimento personalizado:</b> botão exclusivo para chamar o garçom.</li>
        <li><b>Tempo de permanência:</b> 2 horas a partir do horário reservado, sem extensão por atrasos.</li>
        <li><b>Disponibilidade:</b> sujeita a reserva antecipada.</li>
      </ul>
      <p class="form-note" style="margin-top:14px">* O valor da reserva não inclui consumação.</p>
      <a href="#" class="btn btn-ghost" style="margin-top:18px">Política de Cancelamento</a>
    </div>
  </div>
</section>
<section style="background:linear-gradient(180deg,#F0D9CC,#F5EFE4)">
  <div class="wrap">
    <div class="center reveal" style="max-width:640px;margin:0 auto 34px">
      <span class="eyebrow" style="justify-content:center">Reserva romântica</span>
      <h2 class="stitle">Garanta já a sua reserva</h2>
    </div>
    <div class="formbox reveal" style="max-width:720px;margin:0 auto">
      <div class="fgrid">
        <div class="field full"><label>Nome completo</label><input id="l_nome" type="text" placeholder="Seu nome"></div>
        <div class="field"><label>Celular</label><input id="l_cel" type="tel" placeholder="(11) 90000-0000"></div>
        <div class="field"><label>Pacote</label><select id="l_pacote"><option value="">- Selecione o pacote -</option><option>Mesa Love — Clássico</option><option>Mesa Love — Especial</option></select></div>
        <div class="field"><label>Data</label><input id="l_data" type="date"></div>
        <div class="field"><label>E-mail</label><input id="l_email" type="email" placeholder="voce@email.com"></div>
        <div class="field full"><label>Observações</label><textarea id="l_obs" placeholder="Ocasião, mensagem especial..."></textarea></div>
      </div>
      <p class="form-note" style="margin-top:10px">O tempo de permanência na mesa é de 2 horas a partir do horário selecionado. Recomendamos chegar 10 minutos antes.</p>
      <button class="btn btn-wine" style="margin-top:20px;width:100%;justify-content:center" onclick="waReserva([{id:'l_nome',label:'Nome'},{id:'l_cel',label:'Celular'},{id:'l_pacote',label:'Pacote'},{id:'l_data',label:'Data'},{id:'l_email',label:'E-mail'},{id:'l_obs',label:'Observações'}],'Reserva Mesa Love')">&#10084; Reservar</button>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="contact-strip reveal">
      <div>
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 5c0 8 7 15 15 15l2-3-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5z"/></svg></div>
        <h4>Fale Conosco</h4><p>(11) 2097-2819</p>
      </div>
      <div>
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 6h18v12H3zM3 7l9 6 9-6"/></svg></div>
        <h4>E-mail</h4><p>contato@noharbar.com.br</p>
      </div>
      <div>
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg></div>
        <h4>Endereço</h4><p>Rua Itapura, 1362 — Tatuapé, SP</p>
      </div>
    </div>
  </div>
</section>`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
