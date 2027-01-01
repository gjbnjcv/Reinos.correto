import React, { useEffect, useState } from "react";
import { ITENS, listar, anunciar, comprar, cancelar, type Anuncio } from "./sistemas/mercado";
import { calcularPesoTotal, capacidadeAtual } from "./sistemas/Inventário";
import { Imagens } from "./sistemas/Imagens";

const foto = Imagens as unknown as Record<string, string>;
const FOTOS: Record<string, string> = {
  madeira: foto.tronco, pedra: foto.Pedra, minerioDeferro: foto.Ferro, palha: foto.Palha, pregos: foto.Pregos, tabuas: foto.Tabuas,
  picareta: foto.Picareta, machado: foto.Machado, bolsaPequena: foto.BolsaPequena, pa: foto.Pa, regador: foto.Regador,
  roda: foto.Roda, pao: foto.Pao, repolho: foto.Repolho, milho: foto.Milho, boloDeCenoura: foto.BoloDeCenoura,
};
const ICONES: Record<string, string> = { palha: "🌾" };
const CATEGORIAS: Record<string, string> = {
  madeira: "Madeira", tabuas: "Madeira", pedra: "Minérios", minerioDeferro: "Minérios", palha: "Agricultura",
  pao: "Alimentos", repolho: "Alimentos", milho: "Alimentos", boloDeCenoura: "Alimentos",
  pregos: "Equipamentos", picareta: "Equipamentos", machado: "Equipamentos", bolsaPequena: "Equipamentos",
  pa: "Equipamentos", regador: "Equipamentos", roda: "Equipamentos",
};

type Props = {
  capital: string;
  estoque: Record<string, unknown>;
  cobres: number;
  retirar: (item: string, qtd: number) => void;
  receber: (item: string, qtd: number) => void;
  atualizarSaldo: () => void;
};

const campo: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#1F1F1F", color: "#FFF", fontSize: 15 };
const branco: React.CSSProperties = { width: "100%", background: "#F2F2F2", color: "#111", border: "none", borderRadius: 999, padding: 11, fontWeight: 700, fontSize: 15, cursor: "pointer" };
const chip = (ativo: boolean): React.CSSProperties => ({ background: ativo ? "#0D2B18" : "#1F1F1F", color: ativo ? "#22B455" : "#DDD", border: "none", borderRadius: 999, padding: "8px 14px", fontWeight: 700, cursor: "pointer" });
const grade: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 };
const cartao: React.CSSProperties = { border: "1px solid #262626", borderRadius: 16, padding: 12, display: "flex", flexDirection: "column", gap: 8 };

export default function Mercado({ capital, estoque, cobres, retirar, receber, atualizarSaldo }: Props) {
  const [aba, setAba] = useState<"comprar" | "vender">("comprar");
  const [anuncios, setAnuncios] = useState<Anuncio[]>([]);
  const [aviso, setAviso] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [item, setItem] = useState("madeira");
  const [qtds, setQtds] = useState<Record<string, number>>({});
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [preco, setPreco] = useState(10);
  const tenho = (i: string) => Number(estoque[i] ?? 0);

  async function carregar() {
    try {
      setAnuncios(await listar(capital));
    } catch (e) {
      setAviso((e as Error).message);
    }
  }
  useEffect(() => { carregar(); }, [capital]);

  async function fazer(acao: () => Promise<string>) {
    if (ocupado) return;
    setOcupado(true);
    try {
      setAviso(await acao());
    } catch (e) {
      setAviso((e as Error).message);
    }
    await carregar();
    atualizarSaldo();
    setOcupado(false);
  }

  const conferirPeso = (i: string, q: number) => {
    const depois = { ...estoque, [i]: tenho(i) + q };
    if (calcularPesoTotal(depois as any) > capacidadeAtual(depois as any)) throw new Error("Não cabe na mochila.");
  };
  const inteiro = (n: number) => Math.max(1, Math.floor(n) || 1);
  const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const passa = (i: string) => (categoria === "Todos" || CATEGORIAS[i] === categoria) && normal(ITENS[i] ?? i).includes(normal(busca));
  // menor preço primeiro
  const lista = anuncios
    .filter((a) => (aba === "comprar" ? !a.meu : a.meu) && passa(a.item))
    .sort((a, b) => a.preco - b.preco);
  const qtdDe = (chave: string, max: number) => Math.min(qtds[chave] ?? 1, Math.max(1, max));
  const quantidade = (chave: string, max: number) => (
    <input type="number" min={1} max={max} aria-label="Quantidade" value={qtdDe(chave, max)} style={campo}
      onChange={(e) => setQtds({ ...qtds, [chave]: inteiro(Number(e.target.value)) })} />
  );
  const figura = (i: string) => (
    <div style={{ aspectRatio: "1", background: "#F4EFE4", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {FOTOS[i]
        ? <img src={FOTOS[i]} alt={ITENS[i]} style={{ width: "88%", height: "88%", objectFit: "contain" }} />
        : <span style={{ fontSize: 64 }}>{ICONES[i] ?? "📦"}</span>}
    </div>
  );

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "left", background: "#000", color: "#FFF", borderRadius: 18, padding: 12, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ background: "linear-gradient(#1E150C, #4A3420)", borderRadius: 14, padding: 18 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#B9A98E" }}>MERCADO</div>
        <div style={{ color: "#A8977A" }}>Praça comercial de {capital.replace("Capital ", "")}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
          <span>Tesouro pessoal</span>
          <strong style={{ fontSize: 22, color: "#E2BD6B" }}>{cobres.toLocaleString("pt-BR")} cobres</strong>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        {(["comprar", "vender"] as const).map((a) => (
          <button key={a} type="button" style={{ ...chip(aba === a), flex: 1 }} onClick={() => setAba(a)}>
            {a === "comprar" ? "Comprar" : "Vender"}
          </button>
        ))}
      </div>
      <input type="search" placeholder="🔍 Pesquisar mercadorias..." aria-label="Pesquisar mercadorias" value={busca} style={campo} onChange={(e) => setBusca(e.target.value)} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {["Todos", "Agricultura", "Madeira", "Minérios", "Alimentos", "Equipamentos"].map((c) => (
          <button key={c} type="button" style={chip(categoria === c)} onClick={() => setCategoria(c)}>{c}</button>
        ))}
      </div>
      {aviso && <p role="status" style={{ color: "#E2BD6B" }}>{aviso}</p>}

      {aba === "vender" && (
        <>
          <h3>Seus itens para vender</h3>
          <div style={grade}>
            {Object.keys(ITENS).filter((i) => tenho(i) > 0 && passa(i)).map((i) => (
              <div key={i} style={{ ...cartao, borderColor: item === i ? "#22B455" : "#262626" }}>
                {figura(i)}
                <strong>{ITENS[i]}</strong>
                <small style={{ color: "#999" }}>Você tem {tenho(i)}</small>
                {item === i ? (
                  <>
                    <label>Quantidade {quantidade(i, tenho(i))}</label>
                    <label>Preço por unidade
                      <input type="number" min={1} value={preco} style={campo} onChange={(e) => setPreco(inteiro(Number(e.target.value)))} />
                    </label>
                    <button type="button" style={branco} disabled={ocupado} onClick={() => fazer(async () => {
                      const q = qtdDe(i, tenho(i));
                      await anunciar(capital, i, q, preco);
                      retirar(i, q);
                      return "Anúncio criado.";
                    })}>Anunciar</button>
                  </>
                ) : (
                  <button type="button" style={branco} onClick={() => setItem(i)}>Vender</button>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <h3>{aba === "comprar" ? "Mercadorias disponíveis" : "Seus anúncios"}</h3>
      {lista.length === 0 && <p style={{ color: "#999" }}>{aba === "comprar" ? "Nenhuma oferta encontrada nesta capital." : "Você não tem anúncios aqui."}</p>}
      <div style={grade}>
        {lista.map((a) => (
          <div key={a.id} style={cartao}>
            {figura(a.item)}
            <strong style={{ fontSize: 18 }}>{ITENS[a.item]}</strong>
            <small style={{ color: "#999" }}>{a.quantidade} unidades disponíveis</small>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#22B455" }}>{a.preco} cobres</div>
            <small style={{ color: "#999" }}>Por unidade{!a.meu && ` · ${a.nome ?? "desconhecido"}`}</small>
            {!a.meu && quantidade(String(a.id), a.quantidade)}
            <button type="button" style={{ ...branco, marginTop: "auto" }} disabled={ocupado} onClick={() => fazer(async () => {
              if (a.meu) {
                conferirPeso(a.item, a.quantidade);
                receber(a.item, await cancelar(a.id));
                return "Anúncio cancelado.";
              }
              const q = qtdDe(String(a.id), a.quantidade);
              conferirPeso(a.item, q);
              await comprar(a.id, q);
              receber(a.item, q);
              return `Você comprou ${q} de ${ITENS[a.item]}.`;
            })}>{a.meu ? "Cancelar" : "Comprar"}</button>
          </div>
        ))}
      </div>
      <p><button type="button" style={chip(false)} onClick={carregar}>Atualizar lista</button></p>
    </div>
  );
}
