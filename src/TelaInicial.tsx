import imagemCastelo from "./assets/CapitalReal.png";

const estrelas = Array.from({ length: 70 }, (_, i) => ({
  x: (i * i * 17.3 + i * 29.7) % 100,
  y: (i * i * 7.9 + i * 13.1) % 55,
  r: i % 7 === 0 ? 2.5 : 1.3,
  atraso: (i % 9) * 0.4,
}));

const css = `
.ti { position: fixed; inset: 0; overflow: hidden auto; color: #F3DFB6; font-family: Georgia, serif; text-align: center;
  background: linear-gradient(#141030 0%, #3B2352 40%, #A9503F 66%, #E39A55 76%, #2A3A22 76.2%, #131C10 100%); }
.ti-estrela { position: absolute; border-radius: 50%; background: #FFF3D0; animation: ti-piscar 3s ease-in-out infinite; }
.ti-montes { position: absolute; left: 0; bottom: 0; width: 100%; height: 46%; }
.ti-conteudo { position: relative; min-height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px; box-sizing: border-box; }
.ti h1 { margin: 0; line-height: 1.15; font-size: clamp(48px, 13vw, 104px); letter-spacing: .18em; padding-left: .18em; color: #F5D58A;
  text-shadow: 0 2px 0 #8A5A22, 0 5px 0 #4A2E12, 0 10px 24px #000; }
.ti-lema { margin: 8px 0 0; line-height: 1.5; letter-spacing: .3em; font-size: clamp(12px, 3.2vw, 17px); text-shadow: 0 2px 6px #000; }
.ti-castelo { width: min(78vw, 46vh, 420px); margin: 8px 0; filter: drop-shadow(0 18px 18px rgba(0,0,0,.6)); }
.ti button { font: bold 22px Georgia, serif; letter-spacing: .3em; padding: 16px 40px 16px 52px; color: #FFF0CF; cursor: pointer;
  background: linear-gradient(#A8362B, #6E1F1A); border: 2px solid #F5D58A; border-radius: 8px;
  box-shadow: 0 0 0 4px #3B2313, 0 10px 26px rgba(0,0,0,.6); transition: transform .15s, filter .15s; }
.ti button:hover { transform: translateY(-2px); filter: brightness(1.15); }
.ti button:focus-visible { outline: 3px solid #fff; outline-offset: 6px; }
@keyframes ti-piscar { 50% { opacity: .2; } }
@media (prefers-reduced-motion: reduce) { .ti-estrela { animation: none; } .ti button { transition: none; } }
`;

export default function TelaInicial({ entrar }: { entrar: () => void }) {
  return (
    <div className="ti">
      <style>{css}</style>
      {estrelas.map((e, i) => (
        <span key={i} className="ti-estrela" style={{ left: `${e.x}%`, top: `${e.y}%`, width: e.r, height: e.r, animationDelay: `${e.atraso}s` }} />
      ))}
      <svg className="ti-montes" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 190 L90 100 L170 170 L270 60 L370 180 L470 130 L560 200 L660 80 L760 170 L870 90 L1000 180 V400 H0 Z" fill="#4A2D4E" opacity=".85" />
        <path d="M0 240 Q150 160 300 240 T620 230 T1000 220 V400 H0 Z" fill="#2E3B28" />
        <path d="M0 310 Q200 250 420 310 T1000 290 V400 H0 Z" fill="#16210F" />
      </svg>
      <div className="ti-conteudo">
        <h1>REINOS</h1>
        <p className="ti-lema">UM MUNDO DE FANTASIA MEDIEVAL</p>
        <img className="ti-castelo" src={imagemCastelo} alt="Castelo real" />
        <button type="button" onClick={entrar}>ENTRAR</button>
      </div>
    </div>
  );
}
