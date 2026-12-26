// CONTINENTE ASTRAL (o segundo): fica a nordeste e é maior que Mir.
// Os dados deste continente ficam neste arquivo.
export const SEGUNDO_CONTINENTE = {
  nome: "Continente Astral",
  // posição do centro no mapa (x cresce para leste, y para o sul)
  x: 1490,
  y: -185,
  // tamanho: metade da largura e metade da altura
  rx: 580,
  ry: 390,
  // muda o desenho do litoral
  fase: 1,
  // arredonda a ponta do litoral norte, comprimindo o que passa do limite
  ajustarLitoral: ([x, y]: [number, number]): [number, number] => {
    const limite = -460;
    return [x, y < limite ? limite - 45 * Math.tanh((limite - y) / 90) : y];
  },
};

// Impérios e reinos. sx/sy: ponto de referência em relação ao centro do continente.
// peso: quanto maior, maior o território. label: onde o nome aparece.
export const REINOS_DO_SEGUNDO = [
  { nome: "Alstramund", titulo: "Império de Alstramund", cor: "#6B4A7A", sx: -290, sy: -160, peso: -49104, label: [-325, -135] },
  { nome: "Huntario", titulo: "Reino de Huntario", cor: "#8A4A42", sx: -60, sy: 20, peso: -22099, label: [-200, 60] },
  { nome: "Caliros", titulo: "Reino de Caliros", cor: "#45607A", sx: 200, sy: 0, peso: 25236, label: [135, -30] },
  { nome: "Anis", titulo: "Reino de Anis", cor: "#A0855A", sx: 60, sy: 210, peso: -5389, label: [-30, 265] },
  { nome: "Lunaris", titulo: "Reino de Lunaris", cor: "#3F7A78", sx: 300, sy: 200, peso: 29379, label: [350, 160] },
  { nome: "Hantero", titulo: "Reino de Hantero", cor: "#9A5F2F", sx: 300, sy: -180, peso: 21977, label: [270, -195] },
];

// Maltório: formado pelo sudoeste de três vizinhos (Alstramund, Huntario e Anis). Cada corte é o valor de x - y (relativo ao centro) abaixo do qual a
// terra passa para Maltório. Aumente o número para Maltório crescer.
export const MALTORIO = {
  nome: "Maltório",
  titulo: "Reino de Maltório",
  cor: "#2F5D8A",
  label: [-455, 195],
  cortes: [
    { de: "Alstramund", corte: -505 },
    { de: "Huntario", corte: -540 },
    { de: "Anis", corte: -540 },
  ],
};

// Ponta norte de Huntario, que passou para Alstramund. Tudo de Huntario que fica
// acima desta linha (de oeste para leste, relativa ao centro) é de Alstramund.
// Os pontos formam um arco, para Huntario não terminar em ponta.
export const PONTA_NORTE = {
  de: "Huntario",
  para: "Alstramund",
  linha: [[-300, 10], [-245, -40], [-180, -70], [-100, -82], [0, -80]] as [number, number][],
};

// Pequenos avanços de fronteira: "para" ganha uma faixa do vizinho "de".
// Quanto maior o avanço, mais larga a faixa (16000 são uns 35 pontos do mapa).
// limite [a, b, c] evita pontas finas: a faixa só vale onde a*x + b*y <= c.
export const AVANCOS = [
  // Anis precisa vir antes de Huntario, que tem uma faixa sobre ele
  { para: "Anis", de: "Lunaris", avanco: 16000, limite: [0, 0, 1] }, // [0, 0, 1] = sem limite
  { para: "Caliros", de: "Lunaris", avanco: 16000, limite: [1, 0, 420] },
  { para: "Huntario", de: "Anis", avanco: 16000, limite: [-1, 1, 540] }, // para em Maltório
  { para: "Hantero", de: "Caliros", avanco: 16000, limite: [1, 0, 600] },
];

// Deixa as divisas curvas e irregulares. O desvio depende só da posição do ponto,
// então dois países vizinhos continuam com exatamente a mesma fronteira.
// Para divisas mais tortas, aumente FORCA; para mais retas, diminua.
const FORCA = 1;
export function entortarDivisa([x, y]: [number, number]): [number, number] {
  return [
    x + FORCA * (26 * Math.sin(y / 74) + 18 * Math.sin(y / 38 + 1) + 6 * Math.sin((y + x / 2) / 17) + 1.5 * Math.sin(y / 6)),
    y + FORCA * (26 * Math.sin(x / 81 + 2) + 18 * Math.sin(x / 43) + 6 * Math.sin((x - y / 2) / 19) + 1.5 * Math.sin(x / 7)),
  ];
}
