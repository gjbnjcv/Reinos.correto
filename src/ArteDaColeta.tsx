import imagemMinaDeFerro from "./assets/Coletas/MinaDeFerro.png";
import imagemPedreira from "./assets/Coletas/Pedreira.png";

// Contorno irregular: círculo com o raio variando; "semente" muda o formato
function contorno(raio: number, semente: number, achatar = 0.72) {
  const pontos = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2;
    const r = raio * (1 + 0.13 * Math.sin(3 * a + semente) + 0.08 * Math.sin(7 * a + semente * 2.3));
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * achatar * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pontos.join("L")}Z`;
}
export default function ArteDaColeta({ tipo, semente }: { tipo: string; semente: number }) {
  const floresta = tipo === "Serraria";
  const ferro = tipo === "Minas de ferro";
  const chao = floresta ? "#4F6B35" : ferro ? "#8A6248" : "#A49C89";
  // área clicável em volta do desenho, que fica no centro
  const area = <path d={contorno(60, semente)} fill={chao} fillOpacity="0.28" stroke="#E8DCB5" strokeOpacity="0.7" strokeWidth="0.9" strokeDasharray="4 4" />;
  if (floresta)
    return (
      <g>
        {area}
        <path d="M-38 4 Q-36 -20 -14 -22 Q2 -32 18 -21 Q40 -18 37 4 Q40 22 16 24 Q0 32 -18 23 Q-40 22 -38 4 Z" fill="#3F5C2E" fillOpacity="0.55" />
        <ellipse cx="4" cy="14" rx="30" ry="10" fill="#14210F" fillOpacity="0.3" />
        {[[-14, -18], [4, -20], [19, -13], [-26, -6], [-6, -8], [11, -5], [28, 0], [-18, 6], [2, 7]].map(([dx, dy], i) => (
          <use key={i} href={i % 3 === 0 ? "#carvalho" : "#pinheiro"} transform={`translate(${dx} ${dy}) scale(${0.85 + (i % 3) * 0.12})`} />
        ))}
        {/* clareira do lenhador: toco e toras cortadas */}
        <ellipse cx="14" cy="18" rx="13" ry="6" fill="#8C7A4B" />
        <path d="M6 17 h11 M8 21 h11" stroke="#5A3A1E" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="17" cy="17" r="1.8" fill="#D9B47A" />
        <circle cx="19" cy="21" r="1.8" fill="#D9B47A" />
      </g>
    );

  return (
    <g>
      {area}
      <image href={ferro ? imagemMinaDeFerro : imagemPedreira} x="-42" y="-34" width="84" height="68" />
    </g>
  );
}
