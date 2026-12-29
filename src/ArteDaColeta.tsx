// Contorno irregular: círculo com o raio variando; "semente" muda o formato
function contorno(raio: number, semente: number, achatar = 0.72) {
  const pontos = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2;
    const r = raio * (1 + 0.13 * Math.sin(3 * a + semente) + 0.08 * Math.sin(7 * a + semente * 2.3));
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * achatar * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pontos.join("L")}Z`;
}
// posição espalhada e sempre igual para o item i
const espalhar = (i: number, raio: number): [number, number] => {
  const r = raio * Math.sqrt((i + 0.5) / 30);
  return [r * Math.cos(i * 2.4), r * 0.7 * Math.sin(i * 2.4)];
};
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
  return (
    <g>
      <path d={contorno(40, semente)} fill={chao[0]} fillOpacity="0.55" />
      <path d={contorno(34, semente + 1)} fill={chao[1]} stroke="#E8DCB5" strokeWidth="0.8" strokeDasharray="3 3" />
      {floresta ? (
        <>
          {Array.from({ length: 30 }, (_, i) => espalhar(i, 33))
            .sort((a, b) => a[1] - b[1])
            .map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${0.75 + (i % 4) * 0.12})`}>
                <ellipse cx="3" cy="5" rx="6" ry="2.5" fill="#000" opacity="0.35" />
                {i % 3 === 0 ? (
                  <>
                    <path d="M0 -12 L6 3 H-6 Z" fill="#24421F" />
                    <path d="M0 -12 L-6 3 H0 Z" fill="#3D6130" />
                  </>
                ) : (
                  <>
                    <circle cy="-2" r="6" fill="#2F4F24" />
                    <circle cx="-1.5" cy="-3.5" r="4" fill="#4C7033" />
                    <circle cx="-2.5" cy="-4.5" r="1.8" fill="#6E8F45" />
                  </>
                )}
              </g>
            ))}
          <ellipse cy="12" rx="14" ry="6" fill="#8C7A4B" />
          <path d="M-9 11 h12 M-7 15 h12" stroke="#5A3A1E" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="4" cy="11" r="1.8" fill="#D9B47A" />
          <circle cx="6" cy="15" r="1.8" fill="#D9B47A" />
        </>
      ) : (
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
      )}
    </g>
  );
}
