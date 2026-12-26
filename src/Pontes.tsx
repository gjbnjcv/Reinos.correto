// PONTES DE TERRA entre os continentes (mesmas coordenadas do mapa).
// Ligações: Mir ↔ terceiro continente ↔ segundo continente.
// Cada ponte é um território neutro, fora dos reinos. Os nomes são provisórios.
export type Ponte = {
  nome: string;
  inicio: [number, number]; // um pouco para dentro do primeiro litoral
  fim: [number, number]; // um pouco para dentro do outro litoral
  largura: number;
};

export const PONTES: Ponte[] = [
  { nome: "Passagem de Mir", inicio: [930, 385], fim: [1085, 480], largura: 46 },
  { nome: "Passagem do Norte", inicio: [1310, 360], fim: [1420, 150], largura: 52 },
];

// As duas margens de uma ponte, com a largura variando para o litoral ficar irregular
export function margens({ inicio, fim, largura }: Ponte) {
  const dx = fim[0] - inicio[0];
  const dy = fim[1] - inicio[1];
  const comprimento = Math.hypot(dx, dy);
  const nx = -dy / comprimento;
  const ny = dx / comprimento;
  const margem = (lado: 1 | -1) =>
    Array.from({ length: 41 }, (_, i): [number, number] => {
      const t = i / 40;
      const meia = (largura / 2) * (1 + 0.22 * Math.sin(t * 13 + lado) + 0.12 * Math.sin(t * 29 - lado));
      return [inicio[0] + dx * t + nx * meia * lado, inicio[1] + dy * t + ny * meia * lado];
    });
  return [margem(1), margem(-1)];
}
