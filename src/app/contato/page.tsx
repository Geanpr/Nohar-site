import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Contato", description: "Fale com o Nohar Steak House — Tatuapé, São Paulo." };

const HTML = `
<section class="page-hero">
  <div class="wrap">
    <span class="eyebrow center" style="justify-content:center">Nohar Steak House</span>
    <h1>Contato</h1>
    <div class="crumb"><a href="/">Home</a> / Contato</div>
  </div>
</section>
<section>
  <div class="wrap two">
    <div class="reveal">
      <span class="eyebrow">Fale com o Nohar</span>
      <h2 class="stitle" style="margin-top:.5rem">Estamos à sua espera</h2>
      <p class="sub" style="margin-bottom:26px">Dúvidas, reservas ou parcerias — escolha o canal que preferir. Respondemos rápido pelo WhatsApp.</p>
      <ul class="flist" style="gap:18px">
        <li><b>Endereço:</b> Rua Itapura, 1362 — Tatuapé, São Paulo/SP</li>
        <li><b>Telefone / Reservas:</b> (11) 2097-2819</li>
        <li><b>E-mail:</b> contato@noharbar.com.br</li>
        <li><b>Horários:</b> Dom 12h–22h · Seg a Qui 12h–23h · Sex e Sáb 12h–00h30</li>
      </ul>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px">
        <a href="https://wa.me/5511970000000" class="btn btn-gold">WhatsApp</a>
        <a href="mailto:contato@noharbar.com.br" class="btn btn-ghost">Enviar e-mail</a>
      </div>
    </div>
    <div class="formbox reveal">
      <div class="fgrid">
        <div class="field full"><label>Nome</label><input id="c_nome" type="text" placeholder="Seu nome"></div>
        <div class="field"><label>E-mail</label><input id="c_email" type="email" placeholder="voce@email.com"></div>
        <div class="field"><label>Celular</label><input id="c_cel" type="tel" placeholder="(11) 90000-0000"></div>
        <div class="field full"><label>Mensagem</label><textarea id="c_msg" placeholder="Como podemos ajudar?"></textarea></div>
      </div>
      <button class="btn btn-gold" style="margin-top:18px;width:100%;justify-content:center" onclick="waReserva([{id:'c_nome',label:'Nome'},{id:'c_email',label:'E-mail'},{id:'c_cel',label:'Celular'},{id:'c_msg',label:'Mensagem'}],'Contato pelo site')">Enviar mensagem</button>
    </div>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="tour-frame reveal">
      <iframe src="https://www.google.com/maps?q=Rua+Itapura+1362+Tatuap%C3%A9+S%C3%A3o+Paulo&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Localização Nohar Steak House"></iframe>
    </div>
  </div>
</section>`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
