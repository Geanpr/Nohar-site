"use client";
import { useState } from "react";
import { MENU, MenuTag } from "@/data/menu";

const flat = MENU.flatMap((g) => g.categories);
const TAGS: Record<MenuTag, string> = { novo: "Novo", top: "Mais Pedido", premium: "Premium" };

export default function Cardapio() {
  const [id, setId] = useState(flat[0]?.id ?? "");
  const cat = flat.find((c) => c.id === id) ?? flat[0];

  return (
    <>
      <section className="menu-hero" id="top">
        <div className="wrap menu-hero-inner">
          <img src="/logo.png" alt="Nohar Steak House" />
          <span className="eyebrow" style={{ justifyContent: "center" }}>Nosso Cardápio</span>
          <h1>Cardápio Nohar</h1>
          <p>Carnes nobres, cortes especiais e drinks autorais.</p>
        </div>
      </section>

      <div className="wrap cardapio">
        <aside className="rail">
          {MENU.map((g) => (
            <div className="rail-group" key={g.group}>
              <h4>{g.group}</h4>
              {g.categories.map((c) => (
                <button
                  key={c.id}
                  className={"cat-btn" + (c.id === id ? " active" : "")}
                  onClick={() => setId(c.id)}
                >
                  <span>{c.name}</span>
                  <span className="count">{c.items.length}</span>
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div className="rail-mobile">
          {flat.map((c) => (
            <button
              key={c.id}
              className={"pill" + (c.id === id ? " active" : "")}
              onClick={() => setId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div id="content">
          <div className="cat-head">
            <h2>{cat.name}</h2>
            <span className="line" />
          </div>
          <p className="cat-desc">{cat.desc}</p>
          <div className="items">
            {cat.items.map((it, i) => (
              <article className="item" key={i}>
                <div className={"item-photo" + (it.bottle ? " bottle" : "")}>
                  <div className="tags">
                    {it.tag ? <span className={"tag " + it.tag}>{TAGS[it.tag]}</span> : null}
                  </div>
                  {it.chef ? <span className="chef">★ Destaque do Chef</span> : null}
                  {it.img ? (
                    <img src={it.img} alt={it.name} />
                  ) : (
                    <span className="lbl">Foto — {it.name}</span>
                  )}
                </div>
                <div className="item-body">
                  <h3>{it.name}</h3>
                  {it.desc ? <p>{it.desc}</p> : null}
                  <div className="price-row">
                    <span className="price">
                      {it.free ? "Cortesia" : it.price ? "R$ " + it.price : "Sob consulta"}
                    </span>
                    {it.serves ? <span className="serves">{it.serves}</span> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
