import React from "react";

const items = [
  { title: "Sofá", price: "150.000 Kz", state: "Novo", img: "https://images.unsplash.com/photo-1582571348210-1a4f7d4d2b8f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1" },
  { title: "Tapete", price: "80.000 Kz", state: "Usado", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=4" },
  { title: "Cama", price: "200.000 Kz", state: "Novo", img: "https://images.unsplash.com/photo-1549187774-b4e9d56f0a30?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=5" },
  { title: "Armário", price: "100.000 Kz", state: "Usado", img: "https://images.unsplash.com/photo-1534253482945-2b893f29b9b1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=6" },
];

export default function Imoveis(){
  return (
    <div className="container">
      <div className="hero">
        <h1>Imóveis</h1>
        <p>Lista de móveis e artigos de decoração.</p>
      </div>

      <section className="card-grid">
        {items.map(it => (
          <article className="property-card" key={it.title}>
            <div className="thumb">
              <img src={it.img} alt={it.title} />
            </div>
            <div className="card-body">
              <h3>{it.title}</h3>
              <div className="price">{it.price}</div>
              <div className="muted">{it.state}</div>
              <button className="btn-outline">Ver detalhes</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
