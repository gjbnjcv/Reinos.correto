// Guarda o inventário no Supabase e recebe itens enviados pelo administrador
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { supabase } from "../supabase";
import { inventarioInicial, type Inventario } from "./Inventário";

const DONO = "reinos_dono_do_inventario";

export function useInventarioNaNuvem(inventario: Inventario, setInventario: Dispatch<SetStateAction<Inventario>>) {
  const [pronto, setPronto] = useState(false);
  const iniciou = useRef(false);

  // ao entrar, o que está na nuvem vale
  useEffect(() => {
    if (!supabase || iniciou.current) return;
    iniciou.current = true;
    (async () => {
      const { data: sessao } = await supabase!.auth.getSession();
      const conta = sessao.session?.user.id;
      const { data, error } = await supabase!.rpc("meu_inventario");
      if (!conta || error) return; // sem resposta, não salva nada por cima
      const dono = localStorage.getItem(DONO);
      if (data) setInventario(data as Inventario);
      // primeira vez: sobe o do navegador, a não ser que seja de outra conta
      else if (dono && dono !== conta) setInventario({ ...inventarioInicial });
      localStorage.setItem(DONO, conta);
      setPronto(true);
    })();
  }, []);

  // salva um segundo depois da última mudança
  useEffect(() => {
    if (!pronto) return;
    const id = setTimeout(async () => {
      const { error } = await supabase!.rpc("salvar_inventario", { p_itens: inventario });
      if (error) console.error("Inventário não salvo:", error.message);
    }, 1000);
    return () => clearTimeout(id);
  }, [inventario, pronto]);

  // confere os presentes ao entrar e a cada 30 segundos
  useEffect(() => {
    if (!pronto) return;
    const conferir = async () => {
      const { data } = await supabase!.rpc("receber_presentes");
      if (!data?.length) return;
      setInventario((atual) => {
        const novo = { ...atual } as unknown as Record<string, number>;
        for (const p of data as { item: string; quantidade: number }[]) novo[p.item] = (novo[p.item] ?? 0) + p.quantidade;
        return novo as unknown as Inventario;
      });
    };
    conferir();
    const id = setInterval(conferir, 30000);
    return () => clearInterval(id);
  }, [pronto]);
}
