import React, { useEffect, useState } from "react";
import { PESOS_ITENS, calcularPesoTotal, capacidadeAtual, type Inventario } from "./sistemas/Inventário";
import { Imagens } from "./sistemas/Imagens";
import imagemPersonagem from "./assets/Personagem.png";

const ITENS: Record<string, [nome: string, tipo: string, foto: string, icone: string]> = {
  madeira: ["Madeira", "Recursos", "tronco", "🪵"], pedra: ["Pedra", "Recursos", "Pedra", "🪨"],
  minerioDeferro: ["Minério de ferro", "Recursos", "Ferro", "⛓️"], palha: ["Fardo de palha", "Recursos", "Palha", "🌾"],
  pregos: ["Pregos", "Recursos", "Pregos", "📌"], tabuas: ["Tábuas", "Recursos", "Tabuas", "🟫"],
  picareta: ["Picareta", "Ferramentas", "Picareta", "⛏️"], machado: ["Machado", "Ferramentas", "Machado", "🪓"],
  bolsaPequena: ["Bolsa pequena", "Ferramentas", "BolsaPequena", "👝"],
  milho: ["Milho", "Alimentos", "Milho", "🌽"], boloDeCenoura: ["Bolo de cenoura", "Alimentos", "BoloDeCenoura", "🍰"],
  roda: ["Roda", "Recursos", "Roda", "🛞"], regador: ["Regador", "Ferramentas", "Regador", "🚿"],
  pa: ["Pá", "Ferramentas", "Pa", "⛏️"],
  repolho: ["Repolho", "Alimentos", "Repolho", "🥬"], pao: ["Pão", "Alimentos", "Pao", "🍞"],
};

// Descrição mostrada no menu de cada item
const DESCRICOES: Record<string, string> = {
  madeira: "Toras recém-cortadas, base de quase toda construção.",
  pedra: "Bloco bruto tirado da pedreira, usado em obras.",
  minerioDeferro: "Minério que ainda precisa ser fundido.",
  palha: "Fardo de palha seca para telhados e estábulos.",
  pregos: "Pregos de ferro forjado.",
  tabuas: "Madeira serrada, pronta para construir.",
  picareta: "Ferramenta para quebrar pedra e minério.",
  machado: "Ferramenta para cortar árvores.",
  pa: "Ferramenta para cavar a terra.",
  regador: "Leva água até as plantações.",
  roda: "Roda de carroça, de madeira reforçada com ferro.",
  bolsaPequena: "Aumenta em 10 kg o que você consegue carregar.",
  milho: "Espiga colhida na lavoura.",
  repolho: "Verdura fresca da horta.",
  pao: "Pão assado, alimento simples do dia a dia.",
  boloDeCenoura: "Bolo de cenoura com cobertura cremosa.",
};

// O que cada alimento recupera. Preencha quando as regras forem definidas,
// por exemplo: pao: { fome: 1 }. Sem efeito, o botão Consumir fica desativado.
export type Efeito = { vida?: number; fome?: number; fadiga?: number };
const EFEITOS: Record<string, Efeito> = {};

// Espaços do personagem: [id, nome, desenho quando vazio]
type Espaco = [id: string, nome: string, icone: string];
const ESQUERDA: Espaco[] = [
  ["cabeca", "Chapéu", "🎩"], ["corpo", "Camisa", "👕"], ["pernas", "Calça", "👖"],
  ["anel1", "Anel", "💍"], ["pes", "Botas", "👢"], ["mao", "Ferramenta", "✋"],
];
const DIREITA: Espaco[] = [
  ["colar", "Colar", "📿"], ["bolsa", "Bolsa", "🎒"], ["anel2", "Anel", "💍"],
  ["cinto", "Cinto", "➖"], ["cesta", "Cesta", "🧺"], ["extra", "Extra", "➕"],
];
// Em qual espaço cada item pode ser equipado
const ONDE_EQUIPAR: Record<string, string> = { picareta: "mao", machado: "mao", bolsaPequena: "bolsa", pa: "mao", regador: "mao" };

const FILTROS = ["Todos", "Recursos", "Ferramentas", "Alimentos", "Outros"];
const kg = (n: number) => `${n.toFixed(2).replace(".", ",")} kg`;
const info = (id: string) => ITENS[id] ?? ([id, "Outros", id, "📦"] as const);
const peso1 = (id: string) => (PESOS_ITENS as Record<string, number>)[id] ?? 0;

const COR = { papel: "#F7ECD2", cartao: "#EFDDB4", borda: "#B08A47", texto: "#4A2E17", destaque: "#806039" };
const caixa: React.CSSProperties = {
  background: COR.cartao, border: `1px solid ${COR.borda}`, borderRadius: 10, color: COR.texto, fontFamily: "Georgia, serif",
};

function lerEquipado(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem("reinos_equipado") ?? "{}") ?? {};
  } catch {
    return {};
  }
}

type Props = {
  inventario: Inventario;
  descartar: (id: string, qtd: number) => void;
  consumir: (id: string, efeito: Efeito) => void;
};

export default function Bolsa({ inventario, descartar, consumir }: Props) {
  const [qtdFora, setQtdFora] = useState(1);
  const [confirmar, setConfirmar] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("nome");
  const [escolhido, setEscolhido] = useState("");
  const [equipado, setEquipado] = useState(lerEquipado);

  useEffect(() => {
    try {
      localStorage.setItem("reinos_equipado", JSON.stringify(equipado));
    } catch {
      // sem armazenamento, vale só até fechar o jogo
    }
  }, [equipado]);

  const peso = calcularPesoTotal(inventario, equipado);
  const capacidade = capacidadeAtual(inventario, equipado);
  const fotos = Imagens as unknown as Record<string, string | undefined>;
  const meus = Object.keys(inventario).filter((id) => inventario[id] > 0);
  const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const itens = meus
    .filter((id) => filtro === "Todos" || info(id)[1] === filtro)
    .filter((id) => semAcento(info(id)[0]).includes(semAcento(busca)))
    .sort((a, b) =>
      ordem === "quantidade" ? inventario[b] - inventario[a]
      : ordem === "peso" ? peso1(b) * inventario[b] - peso1(a) * inventario[a]
      : info(a)[0].localeCompare(info(b)[0], "pt-BR")
    );
  const atual = itens.includes(escolhido) ? escolhido : "";
  const onde = atual ? ONDE_EQUIPAR[atual] : undefined;
  const estaEquipado = !!onde && equipado[onde] === atual;

  const imagem = (id: string, t: number) => {
    const [nome, , foto, icone] = info(id);
    return fotos[foto]
      ? <img src={fotos[foto]} alt={nome} style={{ width: t, height: t, objectFit: "contain" }} />
      : <span style={{ fontSize: t * 0.7, lineHeight: `${t}px` }}>{icone}</span>;
  };

  const espaco = ([id, nome, icone]: Espaco) => {
    const item = equipado[id];
    const tem = !!item && inventario[item] > 0; // se o item saiu da bolsa, o espaço fica vazio
    return (
      <button key={id} type="button" title={tem ? info(item)[0] : nome} aria-label={tem ? `${nome}: ${info(item)[0]}` : `${nome}: vazio`}
        onClick={() => { if (tem) { setFiltro("Todos"); setBusca(""); setEscolhido(item); } }}
        style={{
          width: 52, height: 52, padding: 0, borderRadius: 10, cursor: tem ? "pointer" : "default",
          background: tem ? "#FFF7E3" : "transparent", border: `2px ${tem ? "solid" : "dashed"} ${COR.borda}`,
        }}>
        {tem ? imagem(item, 40) : <span style={{ fontSize: 20, opacity: 0.35 }}>{icone}</span>}
      </button>
    );
  };

  return (
    <div style={{ background: COR.papel, color: COR.texto, borderRadius: 12, padding: 12, fontFamily: "Georgia, serif" }}>
      {/* Peso */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, borderBottom: `1px solid ${COR.borda}`, paddingBottom: 10 }}>
        <span style={{ whiteSpace: "nowrap" }}>⚖️ <strong style={{ fontSize: 22 }}>{kg(peso)}</strong> / {capacidade} kg</span>
        <div style={{ flex: 1, height: 10, background: "#D9C7A0", borderRadius: 6, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${Math.min(100, (peso / capacidade) * 100)}%`, background: peso > capacidade * 0.85 ? "#B4533A" : "#C99A3E" }} />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 12, alignItems: "flex-start" }}>
        {/* Lado esquerdo: itens */}
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="🔍 Procurar item" aria-label="Procurar item"
              style={{ ...caixa, flex: "1 1 150px", minWidth: 0, padding: 10, background: "#FFF7E3" }} />
            <select value={ordem} onChange={(e) => setOrdem(e.target.value)} aria-label="Ordenar por" style={{ ...caixa, padding: 10, background: "#FFF7E3" }}>
              <option value="nome">Ordenar por: Nome</option>
              <option value="quantidade">Ordenar por: Quantidade</option>
              <option value="peso">Ordenar por: Peso</option>
            </select>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0" }}>
            {FILTROS.map((f) => (
              <button key={f} type="button" aria-pressed={f === filtro} onClick={() => setFiltro(f)}
                style={{ ...caixa, borderRadius: 999, padding: "5px 12px", cursor: "pointer", background: f === filtro ? COR.destaque : "#FFF7E3", color: f === filtro ? "#FFF0CF" : COR.texto }}>
                {f} <small style={{ opacity: 0.7 }}>{f === "Todos" ? meus.length : meus.filter((id) => info(id)[1] === f).length}</small>
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 8 }}>
            {itens.map((id) => (
              <button key={id} type="button" aria-pressed={id === atual} onClick={() => { setEscolhido(id); setConfirmar(""); setQtdFora(1); }}
                style={{ ...caixa, position: "relative", padding: "12px 4px 8px", cursor: "pointer", borderColor: id === atual ? COR.texto : COR.borda, borderWidth: id === atual ? 3 : 1 }}>
                {imagem(id, 56)}
                <div style={{ fontSize: 13 }}>{info(id)[0]}</div>
                <span style={{ position: "absolute", top: 5, right: 5, minWidth: 22, borderRadius: 999, background: COR.texto, color: "#FFF0CF", fontSize: 12, fontWeight: 700, lineHeight: "22px", padding: "0 4px" }}>{inventario[id]}</span>
                {Object.values(equipado).includes(id) && <span title="Equipado" style={{ position: "absolute", top: 5, left: 7, color: "#4F6B35", fontWeight: 700 }}>✔</span>}
              </button>
            ))}
          </div>
          {itens.length === 0 && <p style={{ textAlign: "center" }}>Nada por aqui.</p>}

          {atual && (
            <div style={{ ...caixa, padding: 12, marginTop: 10 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {imagem(atual, 60)}
                <span>
                  <strong>{info(atual)[0]}</strong> × {inventario[atual]}
                  <br />{kg(peso1(atual))} cada · {kg(peso1(atual) * inventario[atual])} no total
                  {estaEquipado && <><br />1 equipado (não pesa na bolsa)</>}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
                <div style={{ ...caixa, flex: "2 1 180px", padding: 10, background: "#FFF7E3" }}>
                  <strong>Descrição</strong>
                  <div>{DESCRICOES[atual] ?? "Sem descrição."}</div>
                </div>
                <div style={{ ...caixa, flex: "1 1 130px", padding: 10, background: "#FFF7E3" }}>
                  <strong>Consumo</strong>
                  <div>
                    {info(atual)[1] !== "Alimentos" ? "Não é consumível."
                      : EFEITOS[atual] ? Object.entries(EFEITOS[atual]).map(([k, v]) => `+${v} ${k}`).join(", ")
                      : "Efeito a definir."}
                  </div>
                  {info(atual)[1] === "Alimentos" && (
                    <button type="button" disabled={!EFEITOS[atual]} onClick={() => consumir(atual, EFEITOS[atual])}
                      style={{ ...caixa, marginTop: 8, padding: "6px 14px", opacity: EFEITOS[atual] ? 1 : 0.5 }}>
                      Consumir
                    </button>
                  )}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10, alignItems: "center" }}>
                {onde && (
                  <button type="button" onClick={() => setEquipado((e) => ({ ...e, [onde]: estaEquipado ? "" : atual }))} style={{ ...caixa, background: COR.destaque, color: "#FFF0CF", padding: "8px 16px", cursor: "pointer" }}>
                    {estaEquipado ? "Tirar" : "Equipar"}
                  </button>
                )}
                <input type="number" min={1} max={inventario[atual]} value={Math.min(qtdFora, inventario[atual])} aria-label="Quantidade a jogar fora"
                  onChange={(e) => { setQtdFora(Math.max(1, Math.floor(Number(e.target.value)) || 1)); setConfirmar(""); }}
                  style={{ ...caixa, width: 70, padding: 8 }} />
                <button type="button"
                  onClick={() => {
                    if (confirmar !== atual) return setConfirmar(atual);
                    descartar(atual, Math.min(qtdFora, inventario[atual]));
                    setConfirmar("");
                    setQtdFora(1);
                  }}
                  style={{ ...caixa, padding: "8px 16px", cursor: "pointer", background: "#8E3B2A", color: "#FFF0CF" }}>
                  {confirmar === atual ? "Confirmar: jogar fora" : "Jogar fora"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Lado direito: personagem e equipamentos */}
        <div style={{ flex: "1 1 260px", display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{ESQUERDA.map(espaco)}</div>
          <img src={imagemPersonagem} alt="Seu personagem" style={{ flex: 1, minWidth: 0, maxWidth: 190, height: 342, objectFit: "contain" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{DIREITA.map(espaco)}</div>
        </div>
      </div>
    </div>
  );
}
