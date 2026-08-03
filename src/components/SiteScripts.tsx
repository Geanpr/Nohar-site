"use client";
import { useEffect } from "react";

declare global { interface Window { waReserva?: (campos: {id:string;label:string}[], titulo: string) => void } }

export default function SiteScripts() {
  useEffect(() => {
    const WA = "5511970000000";
    window.waReserva = (campos, titulo) => {
      let msg = "*" + titulo + " — Nohar Steak House*%0A";
      campos.forEach(c => { const el = document.getElementById(c.id) as HTMLInputElement | null; if (el && el.value) msg += c.label + ": " + el.value + "%0A"; });
      window.open("https://wa.me/" + WA + "?text=" + msg, "_blank");
    };
    const io = new IntersectionObserver((es) => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    // brasas da home
    const emb = document.getElementById("embers");
    if (emb && !emb.childElementCount) {
      for (let i = 0; i < 22; i++) {
        const s = document.createElement("span");
        s.className = "ember";
        s.style.left = Math.random() * 100 + "%";
        s.style.animationDelay = (Math.random() * 8) + "s";
        s.style.animationDuration = (6 + Math.random() * 6) + "s";
        emb.appendChild(s);
      }
    }
    // carrossel de avaliacoes da home
    const track = document.getElementById("track");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    if (track && prev && next) {
      const step = () => (track.firstElementChild as HTMLElement)?.offsetWidth + 20 || 320;
      next.onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
      prev.onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
    }
    return () => io.disconnect();
  }, []);
  return null;
}
