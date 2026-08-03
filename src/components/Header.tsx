"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const items: [string, string][] = [
  ["Home", "/"], ["Sobre", "/#sobre"], ["Menu", "/cardapio"],
  ["Reservas", "/realizar-reserva"], ["Mesa Love", "/love_in_nohar"],
  ["Eventos", "/seu-evento"], ["Tour Virtual", "/tour-virtual"], ["Contato", "/contato"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const active = (href: string) => !href.includes("#") && path === href;
  return (
    <>
      <header>
        <div className="wrap nav">
          <Link className="brand" href="/"><img src="/logo.png" alt="Nohar Steak House" /></Link>
          <nav><ul className="menu">
            {items.map(([label, href]) => (
              <li key={href}><Link href={href} className={active(href) ? "active" : ""}>{label}</Link></li>
            ))}
          </ul></nav>
          <div className="nav-cta">
            <Link href="/realizar-reserva" className="btn btn-gold">Reservar Mesa</Link>
            <button className="burger" aria-label="Abrir menu" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            </button>
          </div>
        </div>
      </header>
      <div className={"drawer" + (open ? " open" : "")}>
        <div className="drawer-top">
          <img src="/logo.png" alt="Nohar" />
          <button className="close" aria-label="Fechar" onClick={() => setOpen(false)}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <ul>
          {items.map(([label, href]) => (
            <li key={href}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
        <Link href="/realizar-reserva" className="btn btn-gold" style={{ marginTop: 24, justifyContent: "center" }} onClick={() => setOpen(false)}>Reservar Mesa</Link>
      </div>
    </>
  );
}
