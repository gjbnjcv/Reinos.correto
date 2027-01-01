// Regras e chamadas do mercado entre jogadores
import { supabase } from "../supabase";

export const ITENS: Record<string, string> = {
  madeira: "Madeira", pedra: "Pedra", minerioDeferro: "Minério de ferro",
  palha: "Palha", pregos: "Pregos", tabuas: "Tábuas",
  picareta: "Picareta", machado: "Machado", bolsaPequena: "Bolsa pequena", pa: "Pá", regador: "Regador",
  roda: "Roda", pao: "Pão", repolho: "Repolho", milho: "Milho", boloDeCenoura: "Bolo de cenoura",
};
export const PESO_MAXIMO = 15; // kg

export type Anuncio = { id: number; item: string; quantidade: number; preco: number; nome: string | null; meu: boolean };

async function chamar<T>(funcao: string, dados: Record<string, unknown>) {
  if (!supabase) throw new Error("Sem conexão com o servidor.");
  const { data, error } = await supabase.rpc(funcao, dados);
  if (error) throw new Error(error.message);
  return data as T;
}

export const listar = (capital: string) => chamar<Anuncio[]>("listar_anuncios", { p_capital: capital });
export const anunciar = (capital: string, item: string, qtd: number, preco: number) =>
  chamar<null>("anunciar", { p_capital: capital, p_item: item, p_qtd: qtd, p_preco: preco });
export const comprar = (id: number, qtd: number) => chamar<null>("comprar_anuncio", { p_id: id, p_qtd: qtd });
export const cancelar = (id: number) => chamar<number>("cancelar_anuncio", { p_id: id });
