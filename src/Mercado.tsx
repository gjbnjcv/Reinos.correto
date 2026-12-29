import React, { useEffect, useState } from "react";
import { ITENS, PESO_MAXIMO, listar, anunciar, comprar, cancelar, type Anuncio } from "./sistemas/mercado";
import { calcularPesoTotal } from "./sistemas/Inventário";
import { Imagens } from "./sistemas/Imagens";

const FOTOS: Record<string, string> = { madeira: Imagens.tronco, pedra: Imagens.Pedra, minerioDeferro: Imagens.Ferro, pregos: Imagens.Pregos, tabuas: Imagens.Tabuas };

type Props = {
  capital: string;
  estoque: Record<string, unknown>;
  cobres: number;
  retirar: (item: string, qtd: number) => void;
  receber: (item: string, qtd: number) => void;
  atualizarSaldo: () => void;
};

const campo: React.CSSProperties = { padding: 6, borderRadius: 6, border: "1px solid #8A7A5C", width: 90 };
const botao: React.CSSProperties = { background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 6, padding: "8px 14px", cursor: "pointer" };
const linha: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between", background: "#2D1A0E", borderRadius: 8, padding: 10, marginTop: 8 };

export default function Mercado({ capital, estoque, cobres, retirar, receber, atualizarSaldo }: Props) {
  const [aba, setAba] = useState<"comprar" | "vender">("comprar");
  const [anuncios, setAnuncios] = useState<Anuncio[]>([]);
  const [aviso, setAviso] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [item, setItem] = useState("madeira");
  const [qtd, setQtd] = useState(1);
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
    if (calcularPesoTotal(depois as any) > PESO_MAXIMO) throw new Error("Não cabe na mochila.");
  };
  const inteiro = (n: number) => Math.max(1, Math.floor(n) || 1);
  const lista = anuncios.filter((a) => (aba === "comprar" ? !a.meu : a.meu));

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "left" }}>
      <p>Seu saldo: <strong>{cobres.toLocaleString("pt-BR")} cobres</strong></p>
      <div style={{ display: "flex", gap: 8 }}>
        {(["comprar", "vender"] as const).map((a) => (
          <button key={a} type="button" style={{ ...botao, flex: 1, opacity: aba === a ? 1 : 0.5 }} onClick={() => setAba(a)}>
            {a === "comprar" ? "Comprar" : "Vender"}
          </button>
        ))}
      </div>
      {aviso && <p role="status">{aviso}</p>}
      <label style={{ display: "block", marginTop: 10 }}>
        Quantidade <input type="number" min={1} value={qtd} style={campo} onChange={(e) => setQtd(inteiro(Number(e.target.value)))} />
      </label>

      {aba === "vender" && (
        <div style={linha}>
          <select value={item} style={{ ...campo, width: 180 }} onChange={(e) => setItem(e.target.value)}>
            {Object.entries(ITENS).map(([id, nome]) => (
              <option key={id} value={id}>{nome} ({tenho(id)})</option>
            ))}
          </select>
          <label>Preço por unidade <input type="number" min={1} value={preco} style={campo} onChange={(e) => setPreco(inteiro(Number(e.target.value)))} /></label>
          <button type="button" style={botao} disabled={ocupado} onClick={() => fazer(async () => {
            if (tenho(item) < qtd) throw new Error("Você não tem essa quantidade.");
            await anunciar(capital, item, qtd, preco);
            retirar(item, qtd);
            return "Anúncio criado.";
          })}>Anunciar</button>
        </div>
      )}

      {lista.length === 0 && <p>{aba === "comprar" ? "Nenhuma oferta nesta capital." : "Você não tem anúncios aqui."}</p>}
      {lista.map((a) => (
        <div key={a.id} style={linha}>
          {FOTOS[a.item] && <img src={FOTOS[a.item]} alt="" style={{ width: 42, height: 42, objectFit: "contain" }} />}
          <span style={{ flex: 1 }}>
            <strong>{ITENS[a.item]}</strong> × {a.quantidade} · {a.preco} cobres cada
            {!a.meu && <small style={{ display: "block" }}>Vendedor: {a.nome ?? "desconhecido"}</small>}
          </span>
          <button type="button" style={botao} disabled={ocupado} onClick={() => fazer(async () => {
            if (a.meu) {
              conferirPeso(a.item, a.quantidade);
              receber(a.item, await cancelar(a.id));
              return "Anúncio cancelado.";
            }
            const q = Math.min(qtd, a.quantidade);
            conferirPeso(a.item, q);
            await comprar(a.id, q);
            receber(a.item, q);
            return `Você comprou ${q} de ${ITENS[a.item]}.`;
          })}>{a.meu ? "Cancelar" : `Comprar ${Math.min(qtd, a.quantidade)}`}</button>
        </div>
      ))}
      <p><button type="button" style={botao} onClick={carregar}>Atualizar lista</button></p>
    </div>
  );
}
