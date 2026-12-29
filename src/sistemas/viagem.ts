// Tudo sobre viagem: escala, velocidades, tempos, localização do boneco e painéis.
import { createElement as h, useState, type CSSProperties } from "react";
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

const CHAVE = "local-do-boneco";

// Onde o boneco está. A posição fica salva no navegador.
export function useViagem(lugares: Lugar[], inicio: string) {
  const [local, setLocal] = useState<Lugar>(() => {
    const padrao = lugares.find((l) => l.nome === inicio) ?? lugares[0];
    try {
      const salvo: Lugar | null = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
      if (salvo) return lugares.find((l) => l.nome === salvo.nome) ?? salvo;
    } catch {
      // sem armazenamento: começa no início
    }
    return padrao;
  });
  const viajar = (destino: Lugar) => {
    setLocal(destino);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(destino));
    } catch {
      // segue sem salvar
    }
  };
  return { local, viajar };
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
export function OpcoesDeViagem({ atual, destino, viajar }: { atual: Lugar; destino: Lugar; viajar: (l: Lugar) => void }) {
  if (mesmoLugar(atual, destino)) return h("p", null, "Você está aqui.");
  const km = distanciaKm(atual, destino);
  return h(
    "div",
    null,
    h("p", null, `${Math.round(km)} km de ${atual.nome}`),
    VIAGENS.map(([meio, v]) =>
      h("button", { key: meio, type: "button", style: botao, onClick: () => viajar(destino) }, `Viajar ${meio.toLowerCase()}: ${tempoDeViagem(km, v)}`)
    )
  );
}

// Painel de uma área de coleta (floresta, pedreira ou mina)
export function PainelDeColeta(props: {
  atual: Lugar; area: Lugar; viajar: (l: Lugar) => void; coletar: () => void; fechar: () => void;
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

// Boneco no mapa: os pés ficam ao lado do castelo, sem atrapalhar o clique
export function MarcadorDoViajante({ transform }: { transform: string }) {
  return h(
    "g",
    { transform, style: { pointerEvents: "none" } },
    h("ellipse", { cx: 22, cy: 8, rx: 13, ry: 4, fill: "#000", opacity: 0.35 }),
    h("image", { href: imagemViajante, x: 0, y: -48, width: 44, height: 58 })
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
