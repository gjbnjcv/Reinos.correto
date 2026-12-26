
import { adicionarXP } from "./Personagem";
import type { Personagem } from "./Personagem";
import { adicionarItem } from "./Inventário";
import type { Inventario } from "./Inventário";

// CONFIGURAÇÕES DA COLETA
export const TEMPO_COLETA = 45;
export const FADIGA_COLETA = 30;
export const FERRO_POR_TURNO = 1;
export const XP_POR_TURNO = 1.25;

// VERIFICAR SE PODE INICIAR A COLETA
export function podeIniciarColeta(fadigaAtual: number): boolean {
  return fadigaAtual >= FADIGA_COLETA;
  }

  // CALCULAR RESULTADO DA COLETA
  export function calcularResultadoColeta(): {
    minerioFerro: number;
      xp: number;
      } {
        return {
            minerioFerro: FERRO_POR_TURNO,
                xp: XP_POR_TURNO,
                  };
                  }

                  // ESTRUTURA DO TURNO
                  export interface TurnoColeta {
                    inicio: number;
                      terminaEm: number;
                      }

                      // INICIAR COLETA
                      export function iniciarColeta(fadigaAtual: number, agora: number) {
                        if (!podeIniciarColeta(fadigaAtual)) return null;

                          const terminaEm = agora + TEMPO_COLETA * 60_000;
                            const novaFadiga = fadigaAtual - FADIGA_COLETA;

                              return {
                                  fadiga: novaFadiga,
                                      minerioFerro: FERRO_POR_TURNO,
                                          xp: XP_POR_TURNO,
                                              turno: {
                                                    inicio: agora,
                                                          terminaEm,
                                                              },
                                                                };
                                                                }

                                                                // CALCULAR TEMPO RESTANTE
                                                                export function calcularTempoRestante(
                                                                  terminaEm: number,
                                                                    agora: number
                                                                    ): number {
                                                                      return Math.max(0, terminaEm - agora);
                                                                      }

                                                                      // VERIFICAR SE O TURNO FOI CONCLUÍDO
                                                                      export function turnoConcluido(
                                                                        terminaEm: number,
                                                                          agora: number
                                                                          ): boolean {
                                                                            return calcularTempoRestante(terminaEm, agora) === 0;
                                                                            }

                                                                            // FORMATAR TEMPO RESTANTE
                                                                            export function formatarTempoRestante(milissegundos: number): string {
                                                                              const totalSegundos = Math.ceil(milissegundos / 1000);
                                                                                const minutos = Math.floor(totalSegundos / 60);
                                                                                  const segundos = totalSegundos % 60;

                                                                                    const minutosFormatados = minutos.toString().padStart(2, "0");
                                                                                      const segundosFormatados = segundos.toString().padStart(2, "0");

                                                                                        return `${minutosFormatados}:${segundosFormatados}`;
                                                                                        }

                                                                                        // VERIFICAR SE O PERSONAGEM ESTÁ OCUPADO
                                                                                        export function estaOcupado(terminaEm: number, agora: number): boolean {
                                                                                          const concluido = turnoConcluido(terminaEm, agora);
                                                                                            const ocupado = !concluido;
                                                                                              return ocupado;
                                                                                              }

                                                                                              // INTEGRAR COLETA AO PERSONAGEM E INVENTÁRIO
                                                                                              export function executarColeta(
                                                                                                personagem: Personagem,
                                                                                                  inventario: Inventario,
                                                                                                    agora: number,
                                                                                                      turnoAtivo: TurnoColeta | null = null
                                                                                                      ) {
                                                                                                        if (turnoAtivo && estaOcupado(turnoAtivo.terminaEm, agora)) {
                                                                                                            return null;
                                                                                                              }

                                                                                                                const resultado = iniciarColeta(personagem.fadiga, agora);
                                                                                                                  if (!resultado) return null;

                                                                                                                    const novoInventario = adicionarItem(
                                                                                                                        inventario,
                                                                                                                            "minerioDeferro",
                                                                                                                                resultado.minerioFerro
                                                                                                                                  );

                                                                                                                                    if (!novoInventario) return null;

                                                                                                                                      const personagemComFadiga = {
                                                                                                                                          ...personagem,
                                                                                                                                              fadiga: resultado.fadiga,
                                                                                                                                                };

                                                                                                                                                  const novoPersonagem = adicionarXP(
                                                                                                                                                      personagemComFadiga,
                                                                                                                                                          resultado.xp
                                                                                                                                                            );

                                                                                                                                                              return {
                                                                                                                                                                  personagem: novoPersonagem,
                                                                                                                                                                      inventario: novoInventario,
                                                                                                                                                                          turno: resultado.turno,
                                                                                                                                                                            };
                                                                                                                                                                            }
