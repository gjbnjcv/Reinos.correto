import { useEffect, useRef, useState } from "react";
import Cenario from "./Cenario";

const DURACAO = 3500; // tempo do carregamento, em milissegundos

// Tela de carregamento: enche a barra e abre o mapa sozinha
export default function TelaInicial({ entrar }: { entrar: () => void }) {
  const [pct, setPct] = useState(0);
  const aoTerminar = useRef(entrar);
  aoTerminar.current = entrar;

  useEffect(() => {
    const inicio = Date.now();
    const id = window.setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - inicio) / DURACAO) * 100));
      setPct(p);
      if (p === 100) {
        window.clearInterval(id);
        aoTerminar.current();
      }
    }, 50);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Cenario>
      <p style={{ margin: "0 0 10px", letterSpacing: 3 }}>Carregando o reino...</p>
      <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
        style={{ width: "min(80vw, 420px)", height: 22, background: "#2D1A0E", border: "2px solid #D4AF6A", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(#F5D58A, #B0812F)" }} />
      </div>
      <p style={{ margin: "8px 0 0" }}>{pct}%</p>
    </Cenario>
  );
}
