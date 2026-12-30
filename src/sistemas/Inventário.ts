export const CAPACIDADE_INICIAL = 15;

// Capacidade extra (kg) quando o item está equipado
export const BONUS_DE_CAPACIDADE: Record<string, number> = { bolsaPequena: 10 };

// itens equipados pelo personagem (salvos pela Bolsa)
export function lerEquipados(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem("reinos_equipado") ?? "{}") ?? {};
  } catch {
    return {};
  }
}
const idsEmUso = (inventario: Inventario, equipados: Record<string, string>) =>
  [...new Set(Object.values(equipados))].filter((id) => (inventario[id] ?? 0) > 0);

export function capacidadeAtual(inventario: Inventario, equipados = lerEquipados()): number {
  return idsEmUso(inventario, equipados).reduce((total, id) => total + (BONUS_DE_CAPACIDADE[id] ?? 0), CAPACIDADE_INICIAL);
}

export const PESOS_ITENS = {
  regador: 1.5,
  pa: 4,
  roda: 25,
  // Materiais básicos
    madeira: 1.2,
     pedra: 3.5,
      argila: 1.95,
       minerioDeferro: 3.00,
  palha: 5, // fardo de palha
  pregos: 0.25,
  tabuas: 1.8,

  // Ferramentas e equipamentos
  picareta: 3.0,
  machado: 2.5,
  bolsaPequena: 0.6,

      feixeDetrigo: 0.35,
        cenoura: 0.20,
          tomate: 0.15,
            cebola: 0.15,
              alface: 0,
                cachoDearroz: 0.30,
                  melancia: 3.8,
                    milho: 0.25,
                      repolho: 0.75,
                        batata: 0.20,
                        canaDeAcucar: 0,
                          uva: 0.25,
                            lupulo: 0,
                              favoDeMel: 0,

                                // Produtos processados
                                  farinhaDeTrigo: 0,
                                    acucar: 0,
                                      cuboDeAcucar: 0,
                                        boloDeCenoura: 0.85,
                                          sopaDeRepolho: 0,
                                            vinhoNobre: 1.2,
                                              vinhoReal: 1.5,
                                                geleiaDeUva: 0,
                                                  geleiaReal: 0,
                                                  pao: 0.80,
                                                  };

                                                // ESTRUTURA DO INVENTÁRIO
                                                export interface Inventario {
                                                  [item: string]: number;
                                                  }

                                                  // INVENTÁRIO INICIAL
                                                  export const inventarioInicial: Inventario = {
                                                    madeira: 0,
                                                    bolsaPequena : 1,
                                                    pedra: 0,
                                                      trigo: 0,
                                                        cenoura: 0,
                                                          tomate: 0,
                                                            cebola: 0,
                                                              alface: 0,
                                                                arroz: 0,
                                                                  melancia: 0,
                                                                    repolho: 0,
                                                                      milho: 0,
                                                                        canaDeAcucar: 0,
                                                                          uva: 0,
                                                                            lupulo: 0,
                                                                              favoDeMel: 0,
                                                                                farinhaDeTrigo: 0,
                                                                                  acucar: 0,
                                                                                    cuboDeAcucar: 0,
                                                                                      boloDeCenoura: 0,
                                                                                        sopaDeRepolho: 0,
                                                                                          vinhoNobre: 0,
                                                                                            vinhoReal: 0,
                                                                                              geleiaDeUva: 0,
                                                                                                geleiaReal: 0,
                                                                                                pao: 1,
                                                                                                };
                                                                                                // CALCULAR PESO TOTAL
                                                                                                export function calcularPesoTotal(inventario: Inventario, equipados = lerEquipados()): number {
                                                                                                const emUso = idsEmUso(inventario, equipados); // o que está no corpo não pesa na bolsa
                                                                                                return Object.entries(inventario).reduce((total, [item, quantidade]) => {
                                                                                                 if (emUso.includes(item)) quantidade -= 1;
                                                                                                      const peso = PESOS_ITENS[item as keyof typeof PESOS_ITENS] ?? 0;
                                                                                                          return total + peso * quantidade;
                                                                                                            }, 0);
                                                                                                            }

                                                                                                            // VERIFICAR SE PODE ADICIONAR UM ITEM
                                                                                                            export function podeAdicionarItem(
                                                                                                              inventario: Inventario,
                                                                                                                item: keyof typeof PESOS_ITENS,
                                                                                                                  quantidade: number,
                                                                                                                    capacidade: number = capacidadeAtual(inventario)
                                                                                                                    ): boolean {
                                                                                                                      if (quantidade <= 0) return false;

                                                                                                                        const novoInventario = {
                                                                                                                            ...inventario,
                                                                                                                                [item]: (inventario[item] ?? 0) + quantidade,
                                                                                                                                  };

                                                                                                                                    return calcularPesoTotal(novoInventario) <= capacidade;
                                                                                                                                    }

                                                                                                                                    // ADICIONAR ITEM AO INVENTÁRIO
                                                                                                                                    export function adicionarItem(
                                                                                                                                      inventario: Inventario,
                                                                                                                                        item: keyof typeof PESOS_ITENS,
                                                                                                                                          quantidade: number,
                                                                                                                                            capacidade: number = capacidadeAtual(inventario)
                                                                                                                                            ): Inventario | null {
                                                                                                                                              if (!podeAdicionarItem(inventario, item, quantidade, capacidade)) {
                                                                                                                                                  return null;
                                                                                                                                                    }

                                                                                                                                                      return {
                                                                                                                                                          ...inventario,
                                                                                                                                                              [item]: (inventario[item] ?? 0) + quantidade,
                                                                                                                                                                };
                                                                                                                                                                }

                                                                                                                                                                // RETIRAR ITEM DO INVENTÁRIO
                                                                                                                                                                export function retirarItem(
                                                                                                                                                                  inventario: Inventario,
                                                                                                                                                                    item: keyof typeof PESOS_ITENS,
                                                                                                                                                                      quantidade: number
                                                                                                                                                                      ): Inventario | null {
                                                                                                                                                                        const quantidadeAtual = inventario[item] ?? 0;

                                                                                                                                                                          if (quantidade <= 0 || quantidadeAtual < quantidade) {
                                                                                                                                                                              return null;
                                                                                                                                                                                }

                                                                                                                                                                                  return {
                                                                                                                                                                                      ...inventario,
                                                                                                                                                                                          [item]: quantidadeAtual - quantidade,
                                                                                                                                                                                            };
                                                                                                                                                                                            }
                                                                                                                                                                                            // CALCULAR ESPAÇO DISPONÍVEL
                                                                                                                                                                                            export function calcularEspacoDisponivel(
                                                                                                                                                                                              inventario: Inventario,
                                                                                                                                                                                                capacidade: number = capacidadeAtual(inventario)
                                                                                                                                                                                                ): number {
                                                                                                                                                                                                  return Math.max(0, capacidade - calcularPesoTotal(inventario));
                                                                                                                                                                                                  }

                                                                                                                                                                                                  // VERIFICAR SE O INVENTÁRIO ESTÁ CHEIO
                                                                                                                                                                                                  export function estaCheio(
                                                                                                                                                                                                    inventario: Inventario,
                                                                                                                                                                                                      capacidade: number = capacidadeAtual(inventario)
                                                                                                                                                                                                      ): boolean {
                                                                                                                                                                                                        return calcularPesoTotal(inventario) >= capacidade;
                                                                                                                                                                                                        }
                                                                                                                                                                                          