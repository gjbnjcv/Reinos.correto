export interface Personagem {
      vida: number;
        fome: number;
          fadiga: number;
            forca: number;
              defesaPropria: number;
              xp: number;
              }

              export const personagemInicial: Personagem = {
                vida: 100,
                  fome: 5,
                    fadiga: 100,
                      forca: 10,
                        defesaPropria: 20,
                        xp: 30.00,
                        };

                        // RECUPERAÇÃO DE FADIGA
                        export function calcularRecuperacaoFadiga(
                          fadigaAtual: number,
                            horasNormais: number,
                              horasComBonus: number
                              ): number {
                                const recuperacao = (horasNormais * 2) + (horasComBonus * 7);

                                  return Math.min(100, fadigaAtual + recuperacao);
                                  }

                                  // RECUPERAÇÃO DE FOME
                                  export function calcularRecuperacaoFome(
                                    fomeAtual: number,
                                      horasPassadas: number
                                      ): number {
                                        const recuperacao = Math.floor(horasPassadas / 4);

                                          return Math.min(5, fomeAtual + recuperacao);
                                          }

                                          // CONSUMIR CENOURA
                                          export function consumirCenoura(
                                            fomeAtual: number,
                                              quantidade: number
                                              ): number {
                                                const novaFome = fomeAtual - quantidade;

                                                  return Math.max(0, novaFome);
                                                  }

                                                  // RECUPERAÇÃO DE VIDA
                                                  export function calcularRecuperacaoVida(
                                                    vidaAtual: number,
                                                      horasPassadas: number
                                                      ): number {
                                                        const ciclos = Math.floor(horasPassadas / 2);
                                                          const recuperacao = ciclos * 15;

                                                            return Math.min(100, vidaAtual + recuperacao);
                                                            }
                                                            export function adicionarXP(personagem: Personagem, quantidade: number):
                                                            Personagem {
                                                              return {... personagem, xp: personagem.xp + quantidade};
                                                            }
                                                            