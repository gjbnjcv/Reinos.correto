// Tudo sobre viagem: escala, velocidades, tempos, localização do boneco e painéis.
import { createElement as h, useEffect, useState, type CSSProperties } from "react";
import imagemViajante from "../assets/Viajante.webp";

export const KM_POR_UNIDADE = 1; // 1 unidade do mapa = 1 km
export const VIAGENS = [["A pé", 10], ["Carroça", 7.5], ["Cavalo", 30]] as const; // km/h
export const HORAS_DE_VIAGEM_POR_DIA = 8;

export type Lugar = { nome: string; x: number; y: number };

export const distanciaKm = (a: Lugar, b: Lugar) => Math.hypot(a.x - b.x, a.y - b.y) * KM_POR_UNIDADE;

export const mesmoLugar = (a: Lugar, b: Lugar) => a.nome === b.nome && distanciaKm(a, b) < 1;

export function tempoDeViagem(km: number, kmPorHora: number) {
  const minutos = Math.round((km / kmPorHora) * 60);
  const dias = Math.ceil(km / kmPorHora / HORAS_DE_VIAGEM_POR_DIA);
  return `${Math.floor(minutos / 60)}h${String(minutos % 60).padStart(2, "0")} (${dias} dia(s))`;
}

// cada conta tem a própria posição, mesmo no mesmo navegador
function contaAtual(): string {
  try {
    const chave = Object.keys(localStorage).find((k) => k.startsWith("sb-") && k.endsWith("-auth-token"));
    return chave ? JSON.parse(localStorage.getItem(chave) ?? "{}").user?.id ?? "" : "";
  } catch {
    return "";
  }
}
// o relógio do jogo anda 2 horas a cada hora real; aumente para viagens mais rápidas
export const HORAS_DE_JOGO_POR_HORA_REAL = 2;

type Viagem = { origem: Lugar; destino: Lugar; inicio: number; fim: number };

const duracaoReal = (km: number, kmPorHora: number) => (km / kmPorHora / HORAS_DE_JOGO_POR_HORA_REAL) * 3600000;
const relogio = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");
};

function ler<T>(chave: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(chave) ?? "null");
  } catch {
    return null;
  }
}
function salvar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // segue sem salvar
  }
}

// Onde o boneco está. A posição e a viagem em andamento ficam salvas no navegador,
// então a viagem continua mesmo com o jogo fechado.
export function useViagem(lugares: Lugar[], inicio: string) {
  const [conta] = useState(contaAtual);
  const CHAVE = `local-do-boneco:${conta}`;
  const CHAVE_VIAGEM = `viagem-do-boneco:${conta}`;
  const [parado, setParado] = useState<Lugar>(() => {
    const salvo = ler<Lugar>(CHAVE);
    if (salvo) return lugares.find((l) => l.nome === salvo.nome) ?? salvo;
    return lugares.find((l) => l.nome === inicio) ?? lugares[0];
  });
  const [viagem, setViagem] = useState<Viagem | null>(() => ler<Viagem>(CHAVE_VIAGEM));
  const [agora, setAgora] = useState(Date.now());

  useEffect(() => {
    if (!viagem) return;
    const passo = () => {
      const t = Date.now();
      setAgora(t);
      if (t >= viagem.fim) {
        setParado(viagem.destino);
        salvar(CHAVE, viagem.destino);
        setViagem(null);
        salvar(CHAVE_VIAGEM, null);
      }
    };
    passo();
    const id = setInterval(passo, 1000);
    return () => clearInterval(id);
  }, [viagem]);

  const viajar = (destino: Lugar, kmPorHora: number) => {
    if (viagem) return;
    const t = Date.now();
    const nova = { origem: parado, destino, inicio: t, fim: t + duracaoReal(distanciaKm(parado, destino), kmPorHora) };
    setAgora(t);
    setViagem(nova);
    salvar(CHAVE_VIAGEM, nova);
  };
  const cancelar = () => {
    setViagem(null);
    salvar(CHAVE_VIAGEM, null);
  };

  // na estrada, o boneco fica no meio do caminho e não está em lugar nenhum
  let local = parado;
  if (viagem) {
    const f = Math.min(1, Math.max(0, (agora - viagem.inicio) / Math.max(1, viagem.fim - viagem.inicio)));
    const { origem, destino } = viagem;
    local = { nome: `Na estrada para ${destino.nome}`, x: origem.x + (destino.x - origem.x) * f, y: origem.y + (destino.y - origem.y) * f };
  }
  const restante = viagem ? relogio(viagem.fim - agora) : "";
  const rota = viagem ? { origem: viagem.origem, destino: viagem.destino } : null;
  return { local, viajar, cancelar, restante, rota };
}

const botao: CSSProperties = {
  display: "block", width: "100%", marginTop: 6, background: "#806039", color: "#FFF0CF",
  border: "1px solid #D6B36A", borderRadius: 6, padding: "6px 10px", cursor: "pointer",
};
const caixa: CSSProperties = {
  position: "absolute", zIndex: 20, padding: 10, borderRadius: 8,
  background: "#182738EE", border: "1px solid #8A7A5C", fontSize: 13,
};

// Botões "viajar até aqui", com o tempo de cada meio de transporte
export function OpcoesDeViagem({ atual, destino, viajar }: { atual: Lugar; destino: Lugar; viajar: (l: Lugar, kmPorHora: number) => void }) {
  if (mesmoLugar(atual, destino)) return h("p", null, "Você está aqui.");
  if (atual.nome.startsWith("Na estrada")) return h("p", null, `${atual.nome}. Cancele a viagem para escolher outro destino.`);
  const km = distanciaKm(atual, destino);
  return h(
    "div",
    null,
    h("p", null, `${Math.round(km)} km de ${atual.nome}`),
    VIAGENS.map(([meio, v]) =>
      h("button", { key: meio, type: "button", style: botao, onClick: () => viajar(destino, v) }, `Viajar ${meio.toLowerCase()}: ${relogio(duracaoReal(km, v))}`)
    )
  );
}

// Painel de uma área de coleta (floresta, pedreira ou mina)
export function PainelDeColeta(props: {
  atual: Lugar; area: Lugar; viajar: (l: Lugar, kmPorHora: number) => void; coletar: () => void; fechar: () => void;
}) {
  const { atual, area, viajar, coletar, fechar } = props;
  return h(
    "section",
    { style: { ...caixa, right: 12, bottom: 12, width: 240 } },
    h("strong", null, area.nome),
    h(OpcoesDeViagem, { atual, destino: area, viajar }),
    mesmoLugar(atual, area) && h("button", { type: "button", style: botao, onClick: coletar }, "Entrar"),
    h("button", { type: "button", style: botao, onClick: fechar }, "Fechar")
  );
}

// Linha da origem ao destino, em vários trechos para acompanhar a curva do globo
export function caminhoDaRota(origem: Lugar, destino: Lugar) {
  return Array.from({ length: 41 }, (_, i) => {
    const x = origem.x + ((destino.x - origem.x) * i) / 40;
    const y = origem.y + ((destino.y - origem.y) * i) / 40;
    return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

const semClique: CSSProperties = { pointerEvents: "none" };

// Tracejado da viagem (o caminho já chega projetado no mapa)
export function LinhaDaRota({ d }: { d: string }) {
  return h(
    "g",
    { style: semClique, fill: "none", strokeLinecap: "round" },
    h("path", { d, stroke: "#1A1208", strokeWidth: 6, strokeOpacity: 0.45, strokeDasharray: "12 9" }),
    h(
      "path",
      { d, stroke: "#C9852F", strokeWidth: 3, strokeDasharray: "12 9" },
      h("animate", { attributeName: "stroke-dashoffset", from: 21, to: 0, dur: "1s", repeatCount: "indefinite" })
    )
  );
}

// Círculos no chão em volta do viajante
export function AlcanceDoViajante({ transform }: { transform: string }) {
  return h(
    "g",
    { transform, style: semClique, fill: "none" },
    h("ellipse", { rx: 46, ry: 30, stroke: "#E3D24A", strokeWidth: 2.5, fill: "#E3D24A", fillOpacity: 0.12 }),
    h("ellipse", { rx: 110, ry: 74, stroke: "#7FB2E5", strokeWidth: 2, strokeDasharray: "10 10", strokeOpacity: 0.8 })
  );
}

// Bandeira no destino, com o nome
export function BandeiraDoDestino({ transform, nome }: { transform: string; nome: string }) {
  return h(
    "g",
    { transform, style: semClique },
    h("path", { d: "M0 0 V-58", stroke: "#3B2313", strokeWidth: 3 }),
    h("path", { d: "M1 -58 H30 L22 -48 L30 -38 H1 Z", fill: "#A8362B", stroke: "#F3DFB6", strokeWidth: 1.5 }),
    h("text", { y: 18, textAnchor: "middle", fontSize: 13, fontWeight: 700, fill: "#FFF0CF", stroke: "#1A1208", strokeWidth: 3, paintOrder: "stroke" }, nome.replace("Capital ", ""))
  );
}

// Boneco no mapa: os pés ficam ao lado do castelo, sem atrapalhar o clique
export function MarcadorDoViajante({ transform, resta }: { transform: string; resta: string }) {
  return h(
    "g",
    { transform, style: { pointerEvents: "none" } },
    h("ellipse", { cx: 22, cy: 8, rx: 13, ry: 4, fill: "#000", opacity: 0.35 }),
    h("image", { href: imagemViajante, x: 0, y: -48, width: 44, height: 58 }),
    resta && h("text", { x: 22, y: -54, textAnchor: "middle", fontSize: 14, fontWeight: 700, fill: "#FFF0CF", stroke: "#1A1208", strokeWidth: 3, paintOrder: "stroke" }, resta)
  );
}

export function CalculadoraDeDistancia({ lugares, atual }: { lugares: Lugar[]; atual: Lugar }) {
  const [destino, setDestino] = useState(0);
  const km = distanciaKm(atual, lugares[destino]);
  return h(
    "details",
    {
      style: {
        ...caixa, right: 12, top: 96, zIndex: 30, width: 160, maxHeight: "calc(100% - 110px)", overflowY: "auto",
        background: "rgba(59, 35, 19, 0.96)", border: "1px solid #D4AF6A", color: "#F3DFB6", fontFamily: "Georgia, serif",
      },
    },
    h("summary", { style: { cursor: "pointer" } }, "Distâncias"),
    h("p", null, `Você está em: ${atual.nome}`),
    h(
      "select",
      { value: destino, style: { width: "100%" }, onChange: (e: { target: { value: string } }) => setDestino(Number(e.target.value)) },
      lugares.map((l, i) => h("option", { key: i, value: i }, l.nome))
    ),
    h("p", null, `${Math.round(km)} km`),
    VIAGENS.map(([meio, v]) => h("div", { key: meio }, `${meio}: ${tempoDeViagem(km, v)}`))
  );
}
