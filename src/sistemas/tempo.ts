// Calendário do jogo: 1 dia real (24h) = 2 dias no jogo, pelo horário de Brasília (UTC-3).
// 00:00–12:00 de Brasília é um dia do jogo; 12:00–00:00 é o seguinte.
import { createElement as h, useEffect, useState } from "react";

const DURACAO_DO_DIA = 12 * 60 * 60 * 1000; // 12 horas reais, em milissegundos
const INICIO = Date.UTC(2026, 11, 29, 3); // "Dia 1": 29/12/2026 às 00:00 de Brasília (03:00 UTC)

export function tempoDoJogo(agora = Date.now()) {
  const passado = agora - INICIO;
  const dia = Math.floor(passado / DURACAO_DO_DIA) + 1;
  const resto = ((passado % DURACAO_DO_DIA) + DURACAO_DO_DIA) % DURACAO_DO_DIA;
  const minutos = Math.floor((resto / DURACAO_DO_DIA) * 24 * 60); // relógio de 24h do jogo
  const hora = `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(minutos % 60).padStart(2, "0")}`;
  return { dia, hora };
}

export function RelogioDoJogo() {
  const [{ dia, hora }, setTempo] = useState(() => tempoDoJogo());
  useEffect(() => {
    const id = setInterval(() => setTempo(tempoDoJogo()), 5000);
    return () => clearInterval(id);
  }, []);
  return h(
    "div",
    {
      style: {
        position: "absolute", left: "50%", bottom: 12, transform: "translateX(-50%)", zIndex: 15,
        padding: "6px 12px", borderRadius: 8, background: "#182738EE", border: "1px solid #8A7A5C",
        fontSize: 13, whiteSpace: "nowrap", pointerEvents: "none",
      },
    },
    `Dia ${dia} · ${hora}`
  );
}
