import type { Metadata } from "next";
import PageHtml from "@/components/PageHtml";

export const metadata: Metadata = { title: "Tour Virtual", description: "Tour virtual 360° pelo Nohar Steak House." };

const HTML = `
<section class="page-hero">
  <div class="wrap">
    <span class="eyebrow center" style="justify-content:center">Nohar Steak House</span>
    <h1>Tour Virtual</h1>
    <div class="crumb"><a href="/">Home</a> / Tour Virtual</div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="center reveal" style="max-width:720px;margin:0 auto 40px">
      <span class="eyebrow" style="justify-content:center">Conheça antes de vir</span>
      <h2 class="stitle">Faça um tour virtual pelo Nohar</h2>
      <p class="sub center" style="margin:0 auto">Explore nosso ambiente moderno e sofisticado em 360° e escolha o melhor lugar para a sua experiência.</p>
    </div>
    <div class="tour-frame reveal">
      <iframe src="https://www.google.com/maps?q=Rua+Itapura+1362+Tatuap%%C3%%A9+S%%C3%%A3o+Paulo&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Nohar Steak House"></iframe>
    </div>
    <p class="form-note center" style="margin-top:14px">* Espaço preparado para incorporar o Tour Virtual 360°. Substitua o endereço do embed pelo link do seu Street View / VR360.</p>
    <div class="center reveal" style="margin-top:40px">
      <p class="lead" style="margin-bottom:20px">Gostou do que viu? Reserve a sua mesa.</p>
      <a href="/realizar-reserva" class="btn btn-gold">Reservar Mesa</a>
    </div>
  </div>
</section>`;

export default function Page() {
  return <PageHtml html={HTML} />;
}
