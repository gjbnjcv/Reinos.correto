import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase";

// Saldo de moedas e rubius guardado no Supabase, um para cada conta
export function useSaldo() {
  const [saldo, setSaldo] = useState({ cobres: 0, rubius: 0 });
  const [erro, setErro] = useState("");
  const ocupado = useRef(false);

  async function chamar(funcao: string, dados?: Record<string, unknown>) {
    if (!supabase) return false;
    const { data, error } = await supabase.rpc(funcao, dados);
    if (error) {
      setErro(error.message);
      return false;
    }
    setErro("");
    setSaldo({ cobres: Number(data.cobres), rubius: Number(data.rubius) });
    return true;
  }

  // evita duas compras ou doações ao mesmo tempo
  async function umaDeCada(funcao: string, dados: Record<string, unknown>) {
    if (ocupado.current) return false;
    ocupado.current = true;
    try {
      return await chamar(funcao, dados);
    } finally {
      ocupado.current = false;
    }
  }

  useEffect(() => {
    if (!supabase) return;
    chamar("meu_saldo");
    const { data } = supabase.auth.onAuthStateChange((_evento, sessao) => {
      // o setTimeout evita chamar o Supabase de dentro do próprio aviso de login
      if (sessao) setTimeout(() => chamar("meu_saldo"), 0);
      else setSaldo({ cobres: 0, rubius: 0 });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return {
    ...saldo,
    atualizar: () => chamar("meu_saldo"),
    erro,
    cambiar: (dobroes: number, paraRubius: boolean) => umaDeCada("trocar", { dobroes, para_rubius: paraRubius }),
    comprarTeste: (pacote: number) => umaDeCada("comprar_teste", { pacote }),
    pagarDoacao: (material: string, quantidade: number) => umaDeCada("pagar_doacao", { material, quantidade }),
  };
}
