import {
      personagemInicial,
        calcularRecuperacaoFadiga,
          calcularRecuperacaoFome,
            consumirCenoura,
              calcularRecuperacaoVida
              } from "./Personagem";

              console.log("=== TESTE DO PERSONAGEM ===");

              console.log("Personagem inicial:", personagemInicial);

              console.log(
                "Fadiga após 2 horas normais:",
                  calcularRecuperacaoFadiga(50, 2, 0)
                  );

                  console.log(
                    "Fadiga após 2 horas com bônus:",
                      calcularRecuperacaoFadiga(50, 0, 2)
                      );

                      console.log(
                        "Fome após 8 horas:",
                          calcularRecuperacaoFome(1, 8)
                          );

                          console.log(
                            "Fome após consumir 2 cenouras:",
                              consumirCenoura(5, 2)
                              );

                              console.log(
                                "Vida após 4 horas:",
                                  calcularRecuperacaoVida(50, 4)
                                  );
                                  console.log( "Vida máxima",
                                    calcularRecuperacaoVida (95, 2));
                                    console.log("Fome máxima:",
                                      calcularRecuperacaoFome(4, 4))

