import type { ReactNode } from "react";
import fundo from "./assets/FundoReino.jpg";
import exercito from "./assets/Exercito.jpg";

const css = `
.cn { position: fixed; inset: 0; overflow: hidden auto; background: #1B1026; color: #F3DFB6; font-family: Georgia, serif; text-align: center; }
.cn-arte { position: relative; width: 100%; max-width: 820px; margin: 0 auto; }
.cn-arte img { display: block; width: 100%; height: min(52vh, 445px); object-fit: cover; object-position: center top;
  -webkit-mask-image: linear-gradient(#000 80%, transparent); mask-image: linear-gradient(#000 80%, transparent); }
.cn-marca { position: relative; display: flex; justify-content: center; align-items: center; margin-top: -48px; }
.cn-escudo { width: clamp(72px, 20vw, 128px); position: relative; z-index: 1; filter: drop-shadow(0 8px 10px #000a); }
.cn-faixa { margin-left: -22px; padding: 6px 30px 10px 40px; background: linear-gradient(#9E2A2C, #5E1418); border: 3px solid #D4AF6A;
  border-radius: 4px 14px 14px 4px; box-shadow: 0 10px 22px #000a; }
.cn-faixa h1 { margin: 0; line-height: 1.15; font-size: clamp(34px, 9vw, 72px); letter-spacing: .08em; color: #F5D58A;
  text-shadow: 0 2px 0 #8A5A22, 0 4px 0 #4A2E12; }
.cn-meio { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; padding: 18px 16px 150px; }
.cn-exercito { position: fixed; left: 0; bottom: 0; width: 100%; height: 120px; object-fit: cover; pointer-events: none;
  -webkit-mask-image: linear-gradient(transparent, #000 45%); mask-image: linear-gradient(transparent, #000 45%); }
`;

// Fundo usado na tela de carregamento e na tela de conta
export default function Cenario({ children, altura }: { children: ReactNode; altura?: string }) {
  return (
    <div className="cn">
      <style>{css}</style>
      <div className="cn-arte"><img src={fundo} alt="Castelo do reino ao entardecer" style={altura ? { height: altura } : undefined} /></div>
      <div className="cn-marca">
        <svg className="cn-escudo" viewBox="0 0 100 130" aria-hidden="true">
          <path d="M4 8 H96 V62 Q92 106 50 126 Q8 106 4 62 Z" fill="#274C86" stroke="#E4C074" strokeWidth="7" />
          <path d="M50 11 H93 V62 Q89 103 50 122 Z" fill="#9E2A2C" />
          <path d="M50 6 L57 20 V84 L50 100 L43 84 V20 Z" fill="#DDE3EA" stroke="#4A5260" strokeWidth="2" />
          <path d="M28 34 H72 V43 H28 Z M45 10 H55 V34 H45 Z" fill="#E4C074" stroke="#6B4A1C" strokeWidth="2" />
        </svg>
        <div className="cn-faixa"><h1>REINOS</h1></div>
      </div>
      <div className="cn-meio">{children}</div>
      <img className="cn-exercito" src={exercito} alt="" />
    </div>
  );
}
