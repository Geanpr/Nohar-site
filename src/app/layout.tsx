import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteScripts from "@/components/SiteScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.noharbar.com.br"),
  title: { default: "Nohar Steak House — Bar & Restaurante em Tatuapé", template: "{'wa': '5511970000000'} — Nohar Steak House" },
  description: "Steak House especializado em carnes nobres e cortes especiais, com bar completo de drinks autorais, vinhos e cervejas. Tatuapé, São Paulo.",
  openGraph: { title: "Nohar Steak House", description: "Carnes nobres, drinks autorais e experiência premium em Tatuapé.", type: "website", locale: "pt_BR", images: ["/logo.png"] },
  icons: { icon: "/logo.png" },
};

const WA = "5511970000000";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="wpp" href={"https://wa.me/" + WA} aria-label="WhatsApp" target="_blank">
          <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1l-.7.9c-.1.1-.2.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2l-.1-.4-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.2c0 1.3 1 2.6 1.1 2.8s1.9 3 4.7 4.2c1.7.7 2.4.8 3.2.7.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2z"/></svg>
        </a>
        <a href="/realizar-reserva" className="mob-reserve">Reservar Mesa</a>
        <SiteScripts />
      </body>
    </html>
  );
}
