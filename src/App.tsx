import React from 'react';
import { personagemInicial } from './sistemas/Personagem';
import type { Personagem } from './sistemas/Personagem';
import { inventarioInicial, calcularPesoTotal, calcularEspacoDisponivel } from './sistemas/Inventário';
import type { Inventario } from './sistemas/Inventário';
import { Serraria, Pedreira, Minas } from './sistemas/Coletas';
import MundoReinos from './Mundo';
import ColetaTela, { type DadosDaColeta } from './ColetaTela';

// IMAGENS DOS LOCAIS
import imagemSerraria from './assets/Serraria.jpg';
import imagemPedreira from './assets/Pedreira.jpg';
import imagemMinasdeFerro from './assets/Minas de Ferro.jpg';
import { Imagens } from './sistemas/Imagens';
import imagemPersonagem from './assets/Personagem.png';

// ESTILOS REUTILIZÁVEIS
const estiloCard: React.CSSProperties = {
  background: '#171912',
  border: '1px solid #665333',
  borderRadius: '8px',
  padding: '15px',
  textAlign: 'center'
};

const estiloGrade: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
  gap: '12px'
};

// CARREGAR DADOS SALVOS
function carregarDados<T>(chave: string, inicial: T): T {
  try {
    const salvo = localStorage.getItem(chave);
    return salvo ? (JSON.parse(salvo) as T) : inicial;
  } catch {
    return inicial;
  }
}

function App() {
  const [pagina, setPagina] = React.useState('Inicio');
  const [localColeta, setLocalColeta] = React.useState('');
  const [personagem, setPersonagem] = React.useState<Personagem>(() => {
    const personagemCarregado = carregarDados('reinos_personagem', personagemInicial);
    return { ...personagemCarregado, fadiga: 100 };
  });
  const [inventario, setInventario] = React.useState<Inventario>(() => ({
    // entregues uma vez: se já existirem no inventário salvo, vale o que está salvo
    picareta: 1,
    machado: 1,
    bolsaPequena: 1,
    ...carregarDados('reinos_inventario', inventarioInicial)
  }));
  const [turnoColeta, setTurnoColeta] = React.useState<Serraria.TurnoColeta | null>(() =>
    carregarDados<Serraria.TurnoColeta | null>('reinos_turno_coleta', null)
  );
  const [turnoPedreira, setTurnoPedreira] = React.useState<Pedreira.TurnoColeta | null>(() =>
    carregarDados<Pedreira.TurnoColeta | null>('reinos_turno_pedreira', null)
  );
  const [turnoMinas, setTurnoMinas] = React.useState<Minas.TurnoColeta | null>(() =>
    carregarDados<Minas.TurnoColeta | null>('reinos_turno_minas', null)
  );
  const [mensagemColeta, setMensagemColeta] = React.useState('');

  // RELÓGIO E SALVAMENTO
  const [agora, setAgora] = React.useState(Date.now());

  React.useEffect(() => {
    const intervalo = window.setInterval(() => setAgora(Date.now()), 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  React.useEffect(() => {
    localStorage.setItem('reinos_personagem', JSON.stringify(personagem));
  }, [personagem]);

  React.useEffect(() => {
    localStorage.setItem('reinos_inventario', JSON.stringify(inventario));
  }, [inventario]);

  React.useEffect(() => {
    localStorage.setItem('reinos_turno_coleta', JSON.stringify(turnoColeta));
  }, [turnoColeta]);

  React.useEffect(() => {
    localStorage.setItem('reinos_turno_pedreira', JSON.stringify(turnoPedreira));
  }, [turnoPedreira]);

  React.useEffect(() => {
    localStorage.setItem('reinos_turno_minas', JSON.stringify(turnoMinas));
  }, [turnoMinas]);

  // LIBERAR PERSONAGEM QUANDO O TEMPO TERMINAR
  React.useEffect(() => {
    if (turnoColeta && !Serraria.estaOcupado(turnoColeta.terminaEm, agora)) {
      setTurnoColeta(null);
    }
    if (turnoPedreira && !Pedreira.estaOcupado(turnoPedreira.terminaEm, agora)) {
      setTurnoPedreira(null);
    }
    if (turnoMinas && !Minas.estaOcupado(turnoMinas.terminaEm, agora)) {
      setTurnoMinas(null);
    }
  }, [turnoColeta, turnoPedreira, turnoMinas, agora]);

  const ocupadoSerraria = turnoColeta ? Serraria.estaOcupado(turnoColeta.terminaEm, agora) : false;
  const ocupadoPedreira = turnoPedreira ? Pedreira.estaOcupado(turnoPedreira.terminaEm, agora) : false;
  const ocupadoMinas = turnoMinas ? Minas.estaOcupado(turnoMinas.terminaEm, agora) : false;
  const ocupado = ocupadoSerraria || ocupadoPedreira || ocupadoMinas;

  const tempoRestante =
    ocupadoSerraria && turnoColeta
      ? Serraria.calcularTempoRestante(turnoColeta.terminaEm, agora)
      : ocupadoPedreira && turnoPedreira
        ? Pedreira.calcularTempoRestante(turnoPedreira.terminaEm, agora)
        : ocupadoMinas && turnoMinas
          ? Minas.calcularTempoRestante(turnoMinas.terminaEm, agora)
          : 0;

  const tempoFormatado = ocupadoSerraria
    ? Serraria.formatarTempoRestante(tempoRestante)
    : ocupadoPedreira
      ? Pedreira.formatarTempoRestante(tempoRestante)
      : ocupadoMinas
        ? Minas.formatarTempoRestante(tempoRestante)
        : '';

  // PÁGINA INICIAL DO REINOS
  if (pagina === 'Inicio') {
    return (
    <div style={{
       minHeight: '100vh',
       background: '#06402B',
       color: '#eee4ca',
       display: 'flex',
       flexDirection: 'column',
       justifyContent: 'center',
       alignItems: 'center',
       fontFamily: 'Georgia, serif',
       textAlign: 'center',
                }}>

       <h1 style={{
      color: '#d6b36a',
      fontSize: '64px',
      letterSpacing: '12px',
      marginBottom: '10px'
                 }}>
      REINOS
     </h1>
     <p style={{
      color: '#c5b38e',
      fontSize: '18px',
      letterSpacing: '3px'
       }}>
      UM MUNDO DE FANTASIA MEDIEVAL
         </p>

         <button
      onClick={() => setPagina('Mundo')}
      style={{
      marginTop: '45px',
      background: '#806039',
      color: '#fff0cf',
      border: '1px solid #d6b36a',
      padding: '16px 65px',
      fontSize: '20px',
    letterSpacing: '4px',
    cursor: 'pointer',
    borderRadius: '5px'
    }}
     >
     ENTRAR
    </button>

    </div>
     );
     }


  // dados de cada coleta (por turno)
  const fotoDoRecurso = (nome: string) => (Imagens as unknown as Record<string, string | undefined>)[nome];
  const COLETAS: Record<string, DadosDaColeta> = {
    Serraria: { titulo: '🪓 Serraria', foto: imagemSerraria, recurso: 'Madeira', icone: '🪵', imagemRecurso: fotoDoRecurso('tronco'), quantidade: Serraria.MADEIRA_POR_TURNO, xp: Serraria.XP_POR_TURNO, minutos: Serraria.TEMPO_COLETA, fadiga: Serraria.FADIGA_COLETA, ferramenta: 'Machado' },
    Pedreira: { titulo: '⛏️ Pedreira', foto: imagemPedreira, recurso: 'Pedra', icone: '🪨', imagemRecurso: fotoDoRecurso('Pedra'), quantidade: Pedreira.PEDRA_POR_TURNO, xp: Pedreira.XP_POR_TURNO, minutos: Pedreira.TEMPO_COLETA, fadiga: Pedreira.FADIGA_COLETA, ferramenta: 'Picareta' },
    'Minas de ferro': { titulo: '⛏️ Minas de ferro', foto: imagemMinasdeFerro, recurso: 'Minério de ferro', icone: '⚙️', imagemRecurso: fotoDoRecurso('Ferro'), quantidade: Minas.FERRO_POR_TURNO, xp: Minas.XP_POR_TURNO, minutos: Minas.TEMPO_COLETA, fadiga: Minas.FADIGA_COLETA, ferramenta: 'Picareta' },
  };

  // faz os turnos em sequência: cada um começa quando o anterior termina
  function iniciarColeta(local: string, turnos: number) {
    if (ocupado) return setMensagemColeta('Já existe uma atividade em andamento.');
    let p = personagem;
    let inv = inventario;
    let inicio = Date.now();
    let feitos = 0;
    let ultimo: any = null;
    const modulo: any = local === 'Serraria' ? Serraria : local === 'Pedreira' ? Pedreira : Minas;
    while (feitos < turnos) {
      const r = modulo.executarColeta(p, inv, inicio, ultimo);
      if (!r) break;
      p = r.personagem;
      inv = r.inventario;
      ultimo = r.turno;
      inicio = r.turno.terminaEm;
      feitos++;
    }
    if (!feitos) return setMensagemColeta('Não foi possível coletar. Verifique a fadiga e o espaço na mochila.');
    setPersonagem(p);
    setInventario(inv);
    if (local === 'Serraria') setTurnoColeta(ultimo);
    else if (local === 'Pedreira') setTurnoPedreira(ultimo);
    else setTurnoMinas(ultimo);
    const d = COLETAS[local];
    setMensagemColeta(`Coleta iniciada: ${feitos} turno(s), ${d.quantidade * feitos} de ${d.recurso.toLowerCase()} e ${(d.xp * feitos).toLocaleString('pt-BR')} XP.` + (feitos < turnos ? ' Os demais turnos não couberam.' : ''));
  }

  return (
    <>
    {COLETAS[localColeta] && (
      <ColetaTela
        key={localColeta}
        dados={COLETAS[localColeta]}
        fotoFerramenta={fotoDoRecurso(COLETAS[localColeta].ferramenta)}
        temFerramenta={(inventario[COLETAS[localColeta].ferramenta.toLowerCase()] ?? 0) > 0}
        fadigaAtual={personagem.fadiga}
        ocupado={ocupado}
        tempoRestante={tempoFormatado}
        mensagem={mensagemColeta}
        iniciar={(turnos) => iniciarColeta(localColeta, turnos)}
        sair={() => { setLocalColeta(''); setMensagemColeta(''); }}
      />
    )}
    <MundoReinos
      estoque={inventario}
      onReceber={(item, quantidade) =>
        setInventario((atual) => {
          const tem = Number((atual as unknown as Record<string, number>)[item] ?? 0);
          return { ...atual, [item]: tem + quantidade } as Inventario;
        })
      }
      onPartir={() => setLocalColeta('')}
      onDoar={(item, quantidade) =>
        setInventario((atual) => {
          const tem = atual[item] ?? 0;
          // nunca retira mais do que o jogador possui
          if (quantidade <= 0 || quantidade > tem) return atual;
          return { ...atual, [item]: tem - quantidade };
        })
      }
      atividade={ocupado ? `Em atividade: ${tempoFormatado}` : 'Personagem livre'}
      aoAbrirPainel={() => setMensagemColeta('')}
      onColetar={(local) => setLocalColeta(local)}
      paineis={{
        Perfil: (
                <div style={estiloGrade}>
                  <div>
                    <div style={estiloCard}>
                      <img
                        src={imagemPersonagem}
                        alt="Personagem"
                        style={{
                          width: '100%',
                          height: '260px',
                          objectFit: 'contain',
                        }}
                      />
                    </div>
                  </div>
                  <div style={{...estiloGrade, gridTemplateColumns: 'repeat(1, 70px)',
                  gap: '6px',
                  }}>
                    {[
                      ['❤️ Vida', `${personagem.vida} / 100`],
                      ['🍖 Fome', `${personagem.fome} / 5`],
                      ['⚡ Fadiga', `${personagem.fadiga} / 100`],
                      ['XP', String(personagem.xp)],
                      ['💪 Força', String(personagem.forca)]
                    ].map(([nome, valor]) => (
                      <div key={nome} style={{...estiloCard, width: '70px',
                        height: '60px'
                      }}>
                        <strong>{nome}</strong>
                        <p>{valor}</p>
                      </div>
                    ))}
                  </div>
                </div>
        ),
        Bolsa: (
                <div style={estiloGrade}>
                  {([
                    ['madeira', 'Madeira', 'tronco', '🪵'],
                    ['pedra', 'Pedra', 'Pedra', '🪨'],
                    ['minerioDeferro', 'Minério de ferro', 'Ferro', '⛓️'],
                    ['palha', 'Palha', 'Palha', '🌾'],
                    ['pregos', 'Pregos', 'Pregos', '📌'],
                    ['tabuas', 'Tábuas', 'Tabuas', '🟫'],
                    ['repolho', 'Repolho', 'Repolho', '🥬'],
                    ['picareta', 'Picareta', 'Picareta', '⛏️'],
                    ['machado', 'Machado', 'Machado', '🪓'],
                    ['bolsaPequena', 'Bolsa pequena', 'BolsaPequena', '👝']
                  ] as const)
                    // só aparece o que o jogador tem
                    .filter(([item]) => Number(inventario[item] ?? 0) > 0)
                    .map(([item, nome, foto, icone]) => (
                    <div key={item} style={estiloCard}>
                      {fotoDoRecurso(foto)
                        ? <img src={fotoDoRecurso(foto)} alt={nome} style={{ width: '64px', height: '64px', objectFit: 'contain' }} />
                        : <div style={{ fontSize: '44px', lineHeight: '64px' }}>{icone}</div>}
                      <div><strong>{nome}</strong></div>
                      <p>{Number((inventario as unknown as Record<string, number>)[item] ?? 0)}</p>
                    </div>
                  ))}
                  <div style={estiloCard}>
                    <strong>🎒 Peso</strong>
                    <p>{calcularPesoTotal(inventario).toFixed(2)} / 15 kg</p>
                  </div>
                  <div style={estiloCard}>
                    <strong>📦 Espaço livre</strong>
                    <p>{calcularEspacoDisponivel(inventario).toFixed(2)} kg</p>
                  </div>
                </div>
        ),
        Recursos: (
                <>
                  <h3>Locais de Coleta</h3>

                  {!localColeta && (
                    <p>Para coletar, viaje pelo mapa até uma floresta, pedreira ou mina e clique em Entrar.</p>
                  )}

                </>
        )
      }}
    />
    </>
  );
}

export default App;
