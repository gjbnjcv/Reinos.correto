// Contorno irregular: círculo com o raio variando; "semente" muda o formato
function contorno(raio: number, semente: number, achatar = 0.72) {
  const pontos = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2;
    const r = raio * (1 + 0.13 * Math.sin(3 * a + semente) + 0.08 * Math.sin(7 * a + semente * 2.3));
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * achatar * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pontos.join("L")}Z`;
}
const pedra = (x: number, y: number, t: number, claro: string, escuro: string) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${t})`}>
    <ellipse cx="1" cy="3" rx="6" ry="2" fill="#000" opacity="0.3" />
    <path d="M-5 2 L-4 -3 L1 -5 L5 -1 L4 3 Z" fill={escuro} />
    <path d="M-4 -3 L1 -5 L5 -1 L0 -1 Z" fill={claro} />
  </g>
);
const entrada = (
  <g strokeLinejoin="round">
    <path d="M-10 7 V-3 Q0 -12 10 -3 V7 Z" fill="#0B0807" />
    <path d="M-10 8 V-4 H10 V8 M-12 -4 H12" fill="none" stroke="#8A5E33" strokeWidth="2.6" />
    <path d="M-3 7 L-9 20 M3 7 L9 20 M-4 10 H4 M-6 14 H6 M-8 18 H8" fill="none" stroke="#3B2B1C" strokeWidth="1" />
  </g>
);

export default function ArteDaColeta({ tipo, semente }: { tipo: string; semente: number }) {
  const floresta = tipo === "Serraria";
  const ferro = tipo === "Minas de ferro";
  const chao = floresta ? ["#4F6B35", "#3A5229"] : ferro ? ["#8A6248", "#6A4735"] : ["#A49C89", "#8A8271"];
  // área clicável em volta do desenho, que fica no centro
  const area = <path d={contorno(60, semente)} fill={chao[0]} fillOpacity="0.28" stroke="#E8DCB5" strokeOpacity="0.7" strokeWidth="0.9" strokeDasharray="4 4" />;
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
      <path d={contorno(40, semente)} fill={chao[0]} fillOpacity="0.55" />
      <path d={contorno(34, semente + 1)} fill={chao[1]} stroke="#E8DCB5" strokeWidth="0.8" strokeDasharray="3 3" />
        <>
          {/* cava em degraus, mais escura no fundo */}
          <path d={contorno(26, semente + 2)} fill={ferro ? "#5C3D2E" : "#BDB6A2"} />
          <path d={contorno(19, semente + 3)} fill={ferro ? "#4A3026" : "#8F8876"} />
          <path d={contorno(13, semente + 4)} fill={ferro ? "#362219" : "#676153"} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + semente;
            return pedra(Math.cos(a) * 27, Math.sin(a) * 19, 0.8 + (i % 3) * 0.2,
              ferro ? "#A67A62" : "#E2DDCD", ferro ? "#5A3F33" : "#8B8577");
          })}
          {entrada}
          {ferro
            ? [[14, 9], [18, 12], [11, 13], [-16, 11]].map(([x, y]) => pedra(x, y, 0.8, "#E08A45", "#8C4520"))
            : [[13, 8], [20, 11], [-18, 9]].map(([x, y]) => (
                <path key={x} d={`M${x} ${y}h7v5h-7z M${x} ${y}l3-3h7l-3 3z`} fill="#D8D3C3" stroke="#6E685A" strokeWidth="0.6" />
              ))}
        </>
    </g>
  );
}
