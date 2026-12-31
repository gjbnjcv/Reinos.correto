import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";

type Jogador = { id: string; nome: string | null; email: string; cobres: number; rubius: number };
type Chave = { chave: string; ligado: boolean };

const botao: React.CSSProperties = { background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontFamily: "Georgia, serif" };
const campo: React.CSSProperties = { padding: 8, borderRadius: 6, border: "1px solid #806039", background: "#171912", color: "#EEE4CA", width: "100%", boxSizing: "border-box" };
const cartao: React.CSSProperties = { border: "1px solid #665333", borderRadius: 8, padding: 10, marginTop: 8 };

async function chamar<T>(funcao: string, dados?: Record<string, unknown>) {
  const { data, error } = await supabase!.rpc(funcao, dados);
  if (error) throw new Error(error.message);
  return data as T;
}

const ITENS = ["madeira", "pedra", "minerioDeferro", "palha", "pregos", "tabuas", "picareta", "machado", "bolsaPequena", "pao", "repolho", "milho", "boloDeCenoura", "roda", "regador", "pa"];

function Linha({ jogador, salvar, dar }: { jogador: Jogador; salvar: (c: number, r: number) => void; dar: (item: string, qtd: number) => void }) {
  const [item, setItem] = useState("madeira");
  const [qtd, setQtd] = useState(1);
  const [cobres, setCobres] = useState(String(jogador.cobres));
  const [rubius, setRubius] = useState(String(jogador.rubius));
  return (
    <div style={cartao}>
      <strong>{jogador.nome ?? "sem nome"}</strong> <small>{jogador.email}</small>
      <label style={{ display: "block" }}>Cobres <input type="number" min={0} style={campo} value={cobres} onChange={(e) => setCobres(e.target.value)} /></label>
      <label style={{ display: "block" }}>Rubius <input type="number" min={0} style={campo} value={rubius} onChange={(e) => setRubius(e.target.value)} /></label>
      <button type="button" style={{ ...botao, marginTop: 8 }} disabled={cobres === "" || rubius === ""} onClick={() => salvar(Number(cobres), Number(rubius))}>Salvar saldo</button>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <select aria-label="Item" style={campo} value={item} onChange={(e) => setItem(e.target.value)}>
          {ITENS.map((i) => <option key={i}>{i}</option>)}
        </select>
        <input aria-label="Quantidade" type="number" min={1} max={1000} style={{ ...campo, width: 90 }} value={qtd} onChange={(e) => setQtd(Number(e.target.value))} />
        <button type="button" style={botao} onClick={() => dar(item, qtd)}>Enviar</button>
      </div>
    </div>
  );
}

// O botão só aparece para administradores. Quem protege de verdade são as funções do banco.
export default function PainelAdmin() {
  const [admin, setAdmin] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [jogadores, setJogadores] = useState<Jogador[]>([]);
  const [chaves, setChaves] = useState<Chave[]>([]);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    chamar<boolean>("sou_admin").then(setAdmin).catch(() => setAdmin(false));
  }, []);

  async function fazer(acao: () => Promise<void>) {
    try {
      setAviso("");
      await acao();
    } catch (e) {
      setAviso((e as Error).message);
    }
  }
  const buscar = async () => setJogadores(await chamar<Jogador[]>("admin_jogadores", { p_busca: busca }));
  const lerChaves = async () => setChaves(await chamar<Chave[]>("admin_chaves"));

  if (!admin) return null;
  return (
    <>
      <button type="button" style={{ ...botao, position: "fixed", left: 12, bottom: 244, zIndex: 20 }}
        onClick={() => { setAberto(true); fazer(async () => { await buscar(); await lerChaves(); }); }}>
        Admin
      </button>
      {aberto && (
        <div role="dialog" aria-label="Administração" style={{ position: "fixed", inset: 0, zIndex: 1100, overflowY: "auto", background: "#160E08", color: "#EEE4CA", fontFamily: "Georgia, serif" }}>
          <div style={{ maxWidth: 560, margin: "0 auto", padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ color: "#D6B36A" }}>Administração</h2>
              <button type="button" style={botao} onClick={() => setAberto(false)}>Fechar</button>
            </div>
            {aviso && <p role="status">{aviso}</p>}

            <h3>Sistemas</h3>
            {chaves.map((c) => (
              <label key={c.chave} style={{ ...cartao, display: "flex", justifyContent: "space-between" }}>
                {c.chave}
                <input type="checkbox" checked={c.ligado} onChange={(e) => {
                  const ligado = e.target.checked;
                  fazer(async () => { await chamar("admin_definir_chave", { p_chave: c.chave, p_ligado: ligado }); await lerChaves(); });
                }} />
              </label>
            ))}

            <h3>Jogadores</h3>
            <form onSubmit={(e) => { e.preventDefault(); fazer(buscar); }} style={{ display: "flex", gap: 8 }}>
              <input style={campo} placeholder="Nome ou e-mail" value={busca} onChange={(e) => setBusca(e.target.value)} />
              <button type="submit" style={botao}>Buscar</button>
            </form>
            {jogadores.map((j) => (
              <Linha key={`${j.id}-${j.cobres}-${j.rubius}`} jogador={j} dar={(item, qtd) => fazer(async () => {
                await chamar("admin_dar_item", { p_id: j.id, p_item: item, p_qtd: qtd });
                setAviso("Item enviado. Chega em até 30 segundos.");
              })} salvar={(c, r) => fazer(async () => {
                await chamar("admin_definir_saldo", { p_id: j.id, p_cobres: c, p_rubius: r });
                await buscar();
                setAviso("Saldo salvo. O jogador vê ao recarregar o jogo.");
              })} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
