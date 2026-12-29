import React, { useState } from "react";

export type DadosDaColeta = {
  titulo: string; foto: string; recurso: string; icone: string; imagemRecurso?: string;
  quantidade: number; xp: number; minutos: number; fadiga: number; ferramenta: string;
};

type Props = {
  dados: DadosDaColeta;
  fotoFerramenta?: string;
  temFerramenta: boolean;
  fadigaAtual: number;
  ocupado: boolean;
  tempoRestante: string;
  mensagem: string;
  iniciar: (turnos: number) => void;
  sair: () => void;
};

const bloco: React.CSSProperties = { background: "#2D1A0E", border: "1px solid #8A7A5C", borderRadius: 12, padding: 14, marginTop: 12 };
const botao: React.CSSProperties = { background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 8, padding: "10px 16px", cursor: "pointer", fontSize: 15 };
const numero = (n: number) => n.toLocaleString("pt-BR");

export default function ColetaTela({ dados, fotoFerramenta, temFerramenta, fadigaAtual, ocupado, tempoRestante, mensagem, iniciar, sair }: Props) {
  const [escolha, setEscolha] = useState(1);
  // turnos possíveis sem a fadiga chegar a 0
  const maximo = Math.max(0, Math.floor((fadigaAtual - 1) / dados.fadiga));
  const turnos = Math.min(escolha, maximo);
  const n = Math.max(turnos, 1); // sem turno possível, mostra o valor de um

  return (
    <div role="dialog" aria-label={dados.titulo} style={{ position: "fixed", inset: 0, zIndex: 1000, overflowY: "auto", background: "#160E08", color: "#EEE4CA", fontFamily: "Georgia, serif" }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: "6px 0", color: "#D6B36A" }}>{dados.titulo}</h2>
          <button type="button" style={botao} onClick={sair}>Sair</button>
        </div>
        <img src={dados.foto} alt={dados.titulo} style={{ display: "block", width: "100%", height: 240, objectFit: "cover", borderRadius: 12 }} />

        <div style={bloco}>
          <strong>Turnos (máximo {maximo})</strong>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {Array.from({ length: maximo }, (_, i) => i + 1).map((t) => (
              <button key={t} type="button" aria-pressed={t === turnos} style={{ ...botao, flex: 1, opacity: t === turnos ? 1 : 0.5 }} onClick={() => setEscolha(t)}>{t}</button>
            ))}
            {maximo === 0 && <span>Fadiga insuficiente.</span>}
          </div>
          <p style={{ marginBottom: 6 }}>{turnos > 0 ? `Prévia de ${turnos} turno(s)` : "Valores por turno"}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, textAlign: "center" }}>
            {[
              [dados.recurso, numero(dados.quantidade * n)],
              ["XP", numero(dados.xp * n)],
              ["Fadiga", `-${dados.fadiga * n}`],
              ["Tempo", `${dados.minutos * n} min`],
            ].map(([rotulo, valor]) => (
              <div key={rotulo} style={{ border: "1px solid #665333", borderRadius: 8, padding: 8 }}>
                <small>{rotulo}</small>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{valor}</div>
              </div>
            ))}
          </div>
          <p style={{ marginBottom: 0 }}>Sua fadiga: {fadigaAtual} → {fadigaAtual - dados.fadiga * turnos}</p>
        </div>

        <button type="button" disabled={ocupado || turnos === 0} onClick={() => iniciar(turnos)}
          style={{ ...botao, width: "100%", marginTop: 12, padding: 16, fontSize: 18, fontWeight: 700, opacity: ocupado || turnos === 0 ? 0.5 : 1 }}>
          {ocupado ? `Em atividade: ${tempoRestante}` : "Iniciar coleta"}
        </button>
        {mensagem && <p role="status">{mensagem}</p>}

        <div style={{ ...bloco, display: "flex", gap: 14, alignItems: "center" }}>
          {dados.imagemRecurso
            ? <img src={dados.imagemRecurso} alt={dados.recurso} style={{ width: 64, height: 64, objectFit: "contain" }} />
            : <span style={{ fontSize: 44 }}>{dados.icone}</span>}
          <span><strong>{dados.recurso}</strong><br />{numero(dados.quantidade * n)} no total · {dados.quantidade} por turno</span>
        </div>
        <div style={bloco}>
          <strong>Maestria</strong>
          <p>Em breve</p>
          <progress value={0} max={100} style={{ width: "100%" }} />
        </div>
        <div style={bloco}>
          <strong>Bônus de coleta</strong>
          <p style={{ marginBottom: 0 }}>Total: +0%<br />Pela maestria: +0%</p>
        </div>
        <div style={bloco}>
          <strong>Ferramenta necessária</strong>
          {fotoFerramenta && <img src={fotoFerramenta} alt={dados.ferramenta} style={{ display: "block", width: 72, height: 72, objectFit: "contain" }} />}
          <p style={{ marginBottom: 0 }}>{dados.ferramenta}: {temFerramenta ? "no seu inventário" : "você não tem"} (não é exigida por enquanto).</p>
        </div>
      </div>
    </div>
  );
}
