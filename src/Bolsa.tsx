import React, { useState } from "react";
import { PESOS_ITENS, CAPACIDADE_INICIAL, calcularPesoTotal, type Inventario } from "./sistemas/Inventário";
import { Imagens } from "./sistemas/Imagens";

const ITENS: Record<string, [nome: string, tipo: string, foto: string, icone: string]> = {
  madeira: ["Madeira", "Recursos", "tronco", "🪵"], pedra: ["Pedra", "Recursos", "Pedra", "🪨"],
  minerioDeferro: ["Minério de ferro", "Recursos", "Ferro", "⛓️"], palha: ["Palha", "Recursos", "Palha", "🌾"],
  pregos: ["Pregos", "Recursos", "Pregos", "📌"], tabuas: ["Tábuas", "Recursos", "Tabuas", "🟫"],
  picareta: ["Picareta", "Ferramentas", "Picareta", "⛏️"], machado: ["Machado", "Ferramentas", "Machado", "🪓"],
  bolsaPequena: ["Bolsa pequena", "Ferramentas", "BolsaPequena", "👝"],
  repolho: ["Repolho", "Alimentos", "Repolho", "🥬"], pao: ["Pão", "Alimentos", "Pao", "🍞"],
};
const kg = (n: number) => `${n.toFixed(2).replace(".", ",")} kg`;

export default function Bolsa({ inventario }: { inventario: Inventario }) {
  const [filtro, setFiltro] = useState("Todos");
  const [escolhido, setEscolhido] = useState("");
  const peso = calcularPesoTotal(inventario);
  const fotos = Imagens as unknown as Record<string, string | undefined>;
  const info = (id: string) => ITENS[id] ?? [id, "Outros", id, "📦"];
  const itens = Object.keys(inventario).filter((id) => inventario[id] > 0 && (filtro === "Todos" || info(id)[1] === filtro));
  const atual = itens.includes(escolhido) ? escolhido : "";
  const unitario = (PESOS_ITENS as Record<string, number>)[atual] ?? 0;
  const imagem = (id: string, t: number) => {
    const [nome, , foto, icone] = info(id);
    return fotos[foto]
      ? <img src={fotos[foto]} alt={nome} style={{ width: t, height: t, objectFit: "contain" }} />
      : <span style={{ fontSize: t * 0.7, lineHeight: `${t}px` }}>{icone}</span>;
  };
  const caixa: React.CSSProperties = { background: "#2D1A0E", border: "1px solid #8A7A5C", borderRadius: 12, color: "#EEE4CA" };

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", fontFamily: "Georgia, serif" }}>
      <div style={{ ...caixa, padding: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <strong>🎒 Bolsa</strong>
          <span>{kg(peso)} / {CAPACIDADE_INICIAL} kg</span>
        </div>
        <div style={{ height: 10, background: "#160E08", borderRadius: 6, marginTop: 8, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${Math.min(100, (peso / CAPACIDADE_INICIAL) * 100)}%`, background: peso > CAPACIDADE_INICIAL * 0.85 ? "#B4533A" : "#D6B36A" }} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0" }}>
        {["Todos", "Recursos", "Ferramentas", "Alimentos"].map((f) => (
          <button key={f} type="button" onClick={() => setFiltro(f)} style={{ ...caixa, flex: 1, padding: 8, cursor: "pointer", background: f === filtro ? "#806039" : "#2D1A0E" }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(78px, 1fr))", gap: 8 }}>
        {itens.map((id) => (
          <button key={id} type="button" aria-label={info(id)[0]} onClick={() => setEscolhido(id)}
            style={{ ...caixa, position: "relative", aspectRatio: "1", cursor: "pointer", borderColor: id === atual ? "#FFE3A0" : "#665333", borderWidth: id === atual ? 3 : 1 }}>
            {imagem(id, 54)}
            <span style={{ position: "absolute", right: 6, bottom: 3, fontWeight: 700 }}>{inventario[id]}</span>
          </button>
        ))}
      </div>
      {itens.length === 0 && <p style={{ textAlign: "center" }}>Nada por aqui.</p>}
      {atual && (
        <div style={{ ...caixa, display: "flex", gap: 14, alignItems: "center", padding: 14, marginTop: 10 }}>
          {imagem(atual, 72)}
          <span>
            <strong>{info(atual)[0]}</strong> × {inventario[atual]}
            <br />Peso por unidade: {kg(unitario)}
            <br />Peso total: {kg(unitario * inventario[atual])}
          </span>
        </div>
      )}
    </div>
  );
}
