import React, { useState } from "react";

type Secao = { id: string; icone: string; nome: string; resumo: string };
const SECOES: Secao[] = [
  { id: "gabinete", icone: "👑", nome: "Gabinete do Regente", resumo: "Painel principal e administração da capital." },
  { id: "cidadaos", icone: "👥", nome: "Cidadãos", resumo: "Consultar população e jogadores da capital." },
  { id: "leis", icone: "📜", nome: "Leis e Decretos", resumo: "Área para administração de decisões e decretos." },
  { id: "tesouro", icone: "💰", nome: "Tesouro da Capital", resumo: "Consultar recursos e movimentações territoriais." },
  { id: "defesa", icone: "🛡️", nome: "Defesa da Capital", resumo: "Consultar situação militar e proteção territorial." },
  { id: "juramentos", icone: "⚔️", nome: "Juramentos e Promoções", resumo: "Cerimônias e solicitações de promoção de títulos." },
  { id: "administracao", icone: "⚙️", nome: "Administração", resumo: "Configurações administrativas da prefeitura." },
];

// Quem administra cada capital. Sem nome, o cargo aparece como "Não nomeado".
type Cargos = { regente?: string; tesoureiro?: string; justica?: string };
const PADRAO: Cargos = { regente: "luccid" };
const CARGOS_POR_CAPITAL: Record<string, Cargos> = {}; // ex.: "Maurísia": { regente: "fulano" }

const caixa: React.CSSProperties = { background: "#2D1A0E", border: "1px solid #8A7A5C", borderRadius: 12, padding: 14, color: "#EEE4CA" };

const AZUL = "#7FB2FF";

type Administrador = { cargo: string; titulo: string; nome?: string; detalhe?: string; vigencia?: string };

function Cartao({ adm, abrir }: { adm: Administrador; abrir: () => void }) {
  return (
    <button type="button" onClick={abrir} style={{ ...caixa, display: "block", width: "100%", marginTop: 8, textAlign: "center", cursor: "pointer", fontFamily: "inherit" }}>
      <strong style={{ display: "block", color: "#D6B36A" }}>{adm.titulo}</strong>
      <span style={{ display: "block", fontSize: 20, color: adm.nome ? AZUL : "#998C74" }}>{adm.nome ?? "Não nomeado"}</span>
      {adm.detalhe && <small>{adm.detalhe}</small>}
    </button>
  );
}

function Perfil({ adm, capital, voltar }: { adm: Administrador; capital: string; voltar: () => void }) {
  const linhas: [string, string][] = [
    ["Capital", capital],
    ["Jogador", adm.nome ?? "Não nomeado"],
    ["Cargo", adm.cargo],
    ["Vigência", adm.vigencia ?? "—"],
  ];
  return (
    <>
      <button type="button" onClick={voltar} style={{ ...caixa, marginTop: 10, padding: "8px 14px", cursor: "pointer" }}>← Prefeitura</button>
      <div style={{ ...caixa, marginTop: 10, textAlign: "center" }}>
        <small style={{ letterSpacing: 2 }}>PERFIL ADMINISTRATIVO</small>
        {adm.vigencia === "Temporária" && (
          <div><span style={{ display: "inline-block", marginTop: 8, padding: "2px 12px", borderRadius: 999, background: "#806039", fontSize: 13 }}>Provisório</span></div>
        )}
        <div style={{ fontSize: 28, fontWeight: 700, color: adm.nome ? AZUL : "#998C74", marginTop: 6 }}>{adm.nome ?? "Não nomeado"}</div>
        <div>{adm.cargo} da Capital de {capital}</div>
        {adm.detalhe && <p style={{ marginBottom: 0 }}><small>{adm.detalhe}</small></p>}
      </div>
      <dl style={{ ...caixa, marginTop: 8 }}>
        {linhas.map(([rotulo, valor]) => (
          <div key={rotulo} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "6px 0", borderBottom: "1px solid #665333" }}>
            <dt style={{ color: "#D6B36A" }}>{rotulo}</dt>
            <dd style={{ margin: 0, color: rotulo === "Jogador" && adm.nome ? AZUL : undefined }}>{valor}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function Prefeitura({ capital }: { capital: string }) {
  const [aberta, setAberta] = useState("");
  const nomeDaCapital = capital.replace("Capital de ", "").replace("Capital ", "");
  const cargos = { ...PADRAO, ...CARGOS_POR_CAPITAL[nomeDaCapital] };
  const secao = SECOES.find((s) => s.id === aberta);
  const [perfil, setPerfil] = useState("");
  const vigencia = (nome?: string) => (nome ? "Temporária" : undefined);
  const administradores: Administrador[] = [
    { cargo: "Regente", titulo: "Regente", nome: cargos.regente, vigencia: vigencia(cargos.regente) },
    { cargo: "Tesoureiro", titulo: "Tesoureiro", nome: cargos.tesoureiro, vigencia: vigencia(cargos.tesoureiro) },
    {
      cargo: "Conselheiro da Justiça", titulo: "Justino — Conselheiro da Justiça", nome: cargos.justica, vigencia: vigencia(cargos.justica),
      detalhe: "Responsável por aconselhar sobre questões jurídicas, aplicação das leis e assuntos relacionados à justiça da capital.",
    },
  ];
  const escolhido = administradores.find((a) => a.cargo === perfil);

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "left", fontFamily: "Georgia, serif" }}>
      <div style={{ ...caixa, textAlign: "center", background: "linear-gradient(#1E150C, #4A3420)" }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: "#D6B36A" }}>PREFEITURA</div>
        <div>Administração da Capital de {nomeDaCapital}</div>
      </div>

      {escolhido ? (
        <Perfil adm={escolhido} capital={nomeDaCapital} voltar={() => setPerfil("")} />
      ) : !secao ? (
        <>
        <Cartao adm={administradores[0]} abrir={() => setPerfil(administradores[0].cargo)} />
        {administradores.slice(1).map((a) => <Cartao key={a.cargo} adm={a} abrir={() => setPerfil(a.cargo)} />)}
        <h4 style={{ color: "#D6B36A", marginBottom: 0 }}>Administração da capital</h4>
        {SECOES.map((s) => (
          <button key={s.id} type="button" onClick={() => setAberta(s.id)}
            style={{ ...caixa, display: "flex", gap: 14, alignItems: "center", width: "100%", textAlign: "left", marginTop: 8, cursor: "pointer", fontFamily: "inherit" }}>
            <span style={{ fontSize: 30 }}>{s.icone}</span>
            <span style={{ flex: 1 }}>
              <strong style={{ display: "block", fontSize: 17 }}>{s.nome}</strong>
              <small>{s.resumo}</small>
            </span>
            <span aria-hidden="true">›</span>
          </button>
        ))}
        </>
      ) : (
        <>
          <button type="button" onClick={() => setAberta("")} style={{ ...caixa, marginTop: 10, padding: "8px 14px", cursor: "pointer" }}>← Prefeitura</button>
          <h3 style={{ color: "#D6B36A" }}>{secao.icone} {secao.nome}</h3>
          <div style={caixa}>
            <p style={{ marginTop: 0 }}>{secao.resumo}</p>
            <small>Em preparação.</small>
          </div>
        </>
      )}
    </div>
  );
}
