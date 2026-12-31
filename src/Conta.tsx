import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';
import PainelAdmin from './Admin';

// Mostra a tela de conta até o jogador entrar; depois mostra o jogo.
type Tela = 'entrar' | 'criar' | 'recuperar' | 'novaSenha';

const TITULOS: Record<Tela, string> = {
  entrar: 'Entrar',
  criar: 'Criar conta',
  recuperar: 'Recuperar senha',
  novaSenha: 'Nova senha',
};

const estiloFundo: React.CSSProperties = {
  minHeight: '100vh', background: '#06402B', color: '#eee4ca', display: 'flex',
  flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
  fontFamily: 'Georgia, serif', padding: 16, boxSizing: 'border-box', textAlign: 'center',
};
const estiloCampo: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box', marginBottom: 10, padding: 12, fontSize: 16,
  borderRadius: 6, border: '1px solid #806039', background: '#171912', color: '#eee4ca',
};
const estiloBotao: React.CSSProperties = {
  width: '100%', background: '#806039', color: '#fff0cf', border: '1px solid #d6b36a',
  borderRadius: 6, padding: 12, fontSize: 16, cursor: 'pointer',
};
const estiloLink: React.CSSProperties = {
  background: 'none', border: 'none', color: '#d6b36a', cursor: 'pointer',
  textDecoration: 'underline', marginTop: 12,
};

// troca as mensagens do Supabase (em inglês) por português
function traduzir(erro: string) {
  if (/invalid login/i.test(erro)) return 'E-mail ou senha incorretos.';
  if (/not confirmed/i.test(erro)) return 'Confirme seu e-mail antes de entrar.';
  if (/already registered/i.test(erro)) return 'Este e-mail já tem uma conta.';
  if (/not authorized/i.test(erro)) return 'Este e-mail não está autorizado a receber mensagens neste projeto de teste.';
  if (/rate limit/i.test(erro)) return 'Muitos e-mails enviados. Espere cerca de uma hora e tente de novo.';
  if (/password/i.test(erro)) return 'Senha não aceita. Use pelo menos 8 caracteres, diferente da anterior.';
  if (/database error/i.test(erro)) return 'Não foi possível criar o personagem. Tente outro nome.';
  return `Algo deu errado: ${erro}`;
}

// erros de digitação comuns no final do e-mail
const CORRECOES: Record<string, string> = {
  'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com',
  'gmail.com.br': 'gmail.com', 'hotmail.con': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'outlok.com': 'outlook.com',
};

export default function Conta({ children }: { children: React.ReactNode }) {
  const [sessao, setSessao] = useState<Session | null>(null);
  const [carregando, setCarregando] = useState(!!supabase);
  const [tela, setTela] = useState<Tela>('entrar');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [email2, setEmail2] = useState('');
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session);
      setCarregando(false);
    });
    const { data } = supabase.auth.onAuthStateChange((evento, novaSessao) => {
      setSessao(novaSessao);
      // o jogador chegou pelo link de recuperação enviado por e-mail
      if (evento === 'PASSWORD_RECOVERY') setTela('novaSenha');
    });
    return () => data.subscription.unsubscribe();
  }, []);

  function mudarTela(nova: Tela) {
    setTela(nova);
    setSenha('');
    setEmail2('');
    setAviso('');
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    if (!supabase || enviando) return;
    setEnviando(true);
    setAviso('');
    try {
      if (tela === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) throw error;
      } else if (tela === 'criar') {
        const dominio = email.trim().toLowerCase().split('@')[1] ?? '';
        if (CORRECOES[dominio]) {
          setAviso(`Confira o e-mail: você quis dizer @${CORRECOES[dominio]}?`);
          return;
        }
        if (email.trim().toLowerCase() !== email2.trim().toLowerCase()) {
          setAviso('Os dois e-mails estão diferentes.');
          return;
        }
        const personagem = nome.trim();
        if (personagem.length < 3) {
          setAviso('O nome do personagem precisa de pelo menos 3 letras.');
          return;
        }
        const livre = await supabase.rpc('nome_disponivel', { nome: personagem });
        if (livre.error) throw livre.error;
        if (!livre.data) {
          setAviso('Este nome já está em uso. Escolha outro.');
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { nome_personagem: personagem }, emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        if (!data.session) {
          mudarTela('entrar');
          setAviso(`Enviamos a confirmação para ${email}. Clique no link e depois entre.`);
        }
      } else if (tela === 'recuperar') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        setAviso('Se o e-mail tiver conta, você receberá um link para criar uma nova senha.');
      } else {
        const { error } = await supabase.auth.updateUser({ password: senha });
        if (error) throw error;
        mudarTela('entrar');
      }
    } catch (erro) {
      setAviso(traduzir((erro as Error).message));
    } finally {
      setEnviando(false);
    }
  }

  if (!supabase) {
    return (
      <div style={estiloFundo}>
        <p>Falta configurar: coloque a URL e a chave pública no arquivo supabase.ts.</p>
      </div>
    );
  }
  if (carregando) return <div style={estiloFundo}>Carregando...</div>;

  if (sessao && tela !== 'novaSenha') {
    return (
      <>
        {children}
        <PainelAdmin key={sessao.user.id} />
        <button
          type="button"
          onClick={() => supabase?.auth.signOut().then(() => mudarTela('entrar'))}
          style={{
            position: 'fixed', left: 12, bottom: 160, zIndex: 20, background: '#3B2313',
            color: '#F3DFB6', border: '1px solid #D4AF6A', borderRadius: 6, padding: '6px 10px',
            fontFamily: 'Georgia, serif', cursor: 'pointer',
          }}
        >
          Sair
        </button>
      </>
    );
  }

  return (
    <div style={estiloFundo}>
      <h1 style={{ color: '#d6b36a', letterSpacing: 8, margin: '0 0 20px' }}>REINOS</h1>
      <form onSubmit={enviar} style={{ width: '100%', maxWidth: 320 }}>
        <h2 style={{ fontSize: 20 }}>{TITULOS[tela]}</h2>
        {tela === 'criar' && (
          <input style={estiloCampo} placeholder="Nome do personagem" aria-label="Nome do personagem"
            value={nome} maxLength={20} required onChange={(e) => setNome(e.target.value)} />
        )}
        {tela !== 'novaSenha' && (
          <input style={estiloCampo} type="email" placeholder="E-mail" aria-label="E-mail"
            autoComplete="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
        )}
        {tela === 'criar' && (
          <input style={estiloCampo} type="email" placeholder="Repita o e-mail" aria-label="Repita o e-mail"
            autoComplete="off" value={email2} required onChange={(e) => setEmail2(e.target.value)} />
        )}
        {tela !== 'recuperar' && (
          <input style={estiloCampo} type="password" aria-label="Senha"
            placeholder={tela === 'novaSenha' ? 'Nova senha' : 'Senha'}
            autoComplete={tela === 'entrar' ? 'current-password' : 'new-password'}
            minLength={tela === 'entrar' ? undefined : 8}
            value={senha} required onChange={(e) => setSenha(e.target.value)} />
        )}
        <button type="submit" style={estiloBotao} disabled={enviando}>
          {enviando ? 'Aguarde...' : TITULOS[tela]}
        </button>
      </form>
      <p aria-live="polite" style={{ maxWidth: 320 }}>{aviso}</p>
      {tela === 'entrar' && (
        <>
          <button type="button" style={estiloLink} onClick={() => mudarTela('criar')}>Criar conta</button>
          <button type="button" style={estiloLink} onClick={() => mudarTela('recuperar')}>Esqueci a senha</button>
        </>
      )}
      {(tela === 'criar' || tela === 'recuperar') && (
        <button type="button" style={estiloLink} onClick={() => mudarTela('entrar')}>Já tenho conta</button>
      )}
    </div>
  );
}
