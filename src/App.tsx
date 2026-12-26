import React from 'react';
import { personagemInicial } from './sistemas/Personagem';
import type { Personagem } from './sistemas/Personagem';
import { inventarioInicial, calcularPesoTotal, calcularEspacoDisponivel } from './sistemas/Inventário';
import type { Inventario } from './sistemas/Inventário';
import { Serraria, Pedreira, Minas } from './sistemas/Coletas';
import MundoReinos from './Mundo';

// IMAGENS DOS LOCAIS
import imagemSerraria from './assets/Serraria.jpg';
import imagemPedreira from './assets/Pedreira.jpg';
import imagemMinasdeFerro from './assets/Minas de Ferro.jpg';
import { Imagens } from './sistemas/Imagens';
import imagemPersonagem from './assets/Personagem.png';

// ESTILOS REUTILIZÁVEIS
const estiloBotao: React.CSSProperties = {
  background: '#171912',
  color: '#eee4ca',
  border: '1px solid #806039',
  borderRadius: '6px',
  padding: '10px 16px',
  cursor: 'pointer'
};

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
  const [abaMundo, setAbaMundo] = React.useState('Personagem');
  const [localColeta, setLocalColeta] = React.useState('');
  const [personagem, setPersonagem] = React.useState<Personagem>(() => {
    const personagemCarregado = carregarDados('reinos_personagem', personagemInicial);
    return { ...personagemCarregado, fadiga: 100 };
  });
  const [inventario, setInventario] = React.useState<Inventario>(() =>
    carregarDados('reinos_inventario', inventarioInicial)
  );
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

  const duracaoTotal = ocupadoSerraria
    ? 20 * 60 * 1000
    : ocupadoPedreira
      ? 25 * 60 * 1000
      : ocupadoMinas
        ? 45 * 60 * 1000
        : 1;

  const tempoFormatado = ocupadoSerraria
    ? Serraria.formatarTempoRestante(tempoRestante)
    : ocupadoPedreira
      ? Pedreira.formatarTempoRestante(tempoRestante)
      : ocupadoMinas
        ? Minas.formatarTempoRestante(tempoRestante)
        : '';

  const progresso = ocupado ? Math.max(0, Math.min(1, tempoRestante / duracaoTotal)) : 0;
  const circunferencia = 2 * Math.PI * 34;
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

  // INICIAR COLETA DE MADEIRA
  function coletarMadeira() {
    if (ocupado) {
      setMensagemColeta('Já existe uma atividade em andamento.');
      return;
    }

    const resultado = Serraria.executarColeta(personagem, inventario, Date.now(), turnoColeta);
    if (!resultado) {
      setMensagemColeta(
        'Não foi possível iniciar a coleta. Verifique sua fadiga, o espaço disponível no inventário ou se existe uma atividade em andamento.'
      );
      return;
    }

    setPersonagem(resultado.personagem);
    setInventario(resultado.inventario);
    setTurnoColeta(resultado.turno);
    setMensagemColeta(
      'Coleta iniciada! Você recebeu em seu inventário 1 madeira. XP ganho em coleta: 1,5 XP.'
    );
  }

  // INICIAR COLETA DE PEDRA
  function coletarPedra() {
    if (ocupado) {
      setMensagemColeta('Já existe uma atividade em andamento.');
      return;
    }

    const resultado = Pedreira.executarColeta(personagem, inventario, Date.now(), turnoPedreira);
    if (!resultado) {
      setMensagemColeta(
        'Não foi possível iniciar a coleta. Verifique sua fadiga, o espaço disponível no inventário ou se existe uma atividade em andamento.'
      );
      return;
    }

    setPersonagem(resultado.personagem);
    setInventario(resultado.inventario);
    setTurnoPedreira(resultado.turno);
    setMensagemColeta(
      'Coleta iniciada! Você recebeu em seu inventário 1 pedra. XP ganho em coleta: 1,75 XP.'
    );
  }

  // INICIAR COLETA DE FERRO
  function coletarMinerio() {
    if (ocupado) {
      setMensagemColeta('Já existe uma atividade em andamento.');
      return;
    }

    const resultado = Minas.executarColeta(personagem, inventario, Date.now(), turnoMinas);
    if (!resultado) {
      setMensagemColeta(
        'Não foi possível iniciar a coleta. Verifique sua fadiga, o espaço disponível no inventário ou se existe uma atividade em andamento.'
      );
      return;
    }

    setPersonagem(resultado.personagem);
    setInventario(resultado.inventario);
    setTurnoMinas(resultado.turno);
    setMensagemColeta(
      'Coleta iniciada! Você recebeu em seu inventário 1 minério de ferro. XP ganho em coleta: 1,25 XP.'
    );
  }

  // NAVEGAÇÃO PRINCIPAL
  const botoes = ['Mundo', 'Entrar no mundo'];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#49352D',
        color: '#eee4ca',
        fontFamily: 'Georgia, serif',
        padding: '20px',
        boxSizing: 'border-box'
      }}
    >
      <header
        style={{
          textAlign: 'center',
          borderBottom: '1px solid #B9822E',
          paddingBottom: '20px'
        }}
      >
        <h1 style={{ color: '#d6b36a', fontSize: '36px', letterSpacing: '6px' }}>REINOS</h1>
        <p>Um mundo de fantasia medieval</p>

        {/* RELÓGIO DE ATIVIDADE */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            marginTop: '15px'
          }}
        >
          <svg width="82" height="82" viewBox="0 0 82 82">
            <circle cx="41" cy="41" r="34" fill="none" stroke="#51452e" strokeWidth="6" />
            <circle
              cx="41"
              cy="41"
              r="34"
              fill="none"
              stroke="#d6b36a"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circunferencia}
              strokeDashoffset={circunferencia * (1 - progresso)}
              transform="rotate(-90 41 41)"
            />
            <text
              x="41"
              y="45"
              textAnchor="middle"
              fill="#eee4ca"
              fontSize="13"
              fontFamily="Arial"
            >
              {ocupado ? tempoFormatado : 'Livre'}
            </text>
          </svg>
          <div style={{ textAlign: 'left' }}>
            <strong>{ocupado ? 'Atividade em andamento' : 'Personagem livre'}</strong>
            <p style={{ margin: '5px 0', fontSize: '13px' }}>
              {ocupado ? 'Aguarde o término da atividade.' : 'Nenhuma atividade em andamento.'}
            </p>
          </div>
        </div>
      </header>

      {/* NAVEGAÇÃO PRINCIPAL */}
      <nav
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          margin: '20px 0'
        }}
      >
        {botoes.map((botao) => (
          <button
            key={botao}
            onClick={() => {
              setPagina(botao);
              setMensagemColeta('');
            }}
            style={{ ...estiloBotao, background: pagina === botao ? '#873D2B' : '#29291f' }}
          >
            {botao}
          </button>
        ))}
      </nav>

      <main style={{ maxWidth: '1200px' , margin: 'auto' }}>
        <section
          style={{
            background: '#80603D',
            border: '1px solid #665333',
            borderRadius: '10px',
            padding: '20px'
          }}
        >
          <h2>{pagina}</h2>

          {/* PÁGINA MUNDO */}
          {pagina === 'Mundo' && (
            <MundoReinos />
          )}

          {/* PÁGINA ENTRAR NO MUNDO */}
          {pagina === 'Entrar no mundo' && (
            <>
              <p>Seu personagem e sua jornada.</p>

              {/* NAVEGAÇÃO INTERNA */}
              <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '15px 0' }}>
                {['Personagem', 'Inventário', 'Coletar'].map((aba) => (
                  <button
                    key={aba}
                    onClick={() => {
                      setAbaMundo(aba);
                      setMensagemColeta('');
                    }}
                    style={{ ...estiloBotao, background: abaMundo === aba ? '#C99119' : '#171912' }}
                  >
                    {aba}
                  </button>
                ))}
              </nav>

              {/* PERSONAGEM */}
              {abaMundo === 'Personagem' && (
                <div style={estiloGrade}>
                  <div>
                    <div style={estiloCard}>
                      <img
                        src={imagemPersonagem}
                        alt="Personagem"
                        style={{
                          width: '300px',
                          height: '500px',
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
              )}

              {/* INVENTÁRIO */}
              {abaMundo === 'Inventário' && (
                <div style={estiloGrade}>
                  <div style={estiloCard}>
                    <img
                      src={Imagens.tronco}
                      alt="Madeira"
                      style={{ width: '42px', height: '42px', objectFit: 'contain' }}
                    />
                    <div>
                      <strong>Madeira</strong>
                    </div>
                    <p>{inventario.madeira}</p>
                  </div>
                  <div style={estiloCard}>
                    <img
                      src={Imagens.Pedra}
                      alt="Pedra"
                      style={{ width: '42px', height: '42px', objectFit: 'contain' }}
                    />
                    <div>
                      <strong>Pedra</strong>
                    </div>
                    <p>{inventario.pedra}</p>
                  </div>
                  <div style={estiloCard}>
                    <strong>🎒 Peso</strong>
                    <p>{calcularPesoTotal(inventario).toFixed(2)} / 15 kg</p>
                  </div>
                  <div style={estiloCard}>
                    <strong>📦 Espaço livre</strong>
                    <p>{calcularEspacoDisponivel(inventario).toFixed(2)} kg</p>
                  </div>
                </div>
              )}

              {/* COLETAR */}
              {abaMundo === 'Coletar' && (
                <>
                  <h3>Locais de Coleta</h3>

                  {!localColeta && (
                    <div style={estiloGrade}>
                      {(
                        [
                          ['Serraria', '🪓', 'Coleta de madeira.', imagemSerraria],
                          ['Pedreira', '⛏️', 'Coleta de pedras.', imagemPedreira],
                          ['Minas de ferro', '⛏️', 'Coleta de minério de ferro.', imagemMinasdeFerro]
                        ] as [string, string, string, string][]
                      ).map(([nome, icone, descricao, imagem]) => (
                        <button
                          key={nome}
                          onClick={() => setLocalColeta(nome)}
                          style={{ ...estiloBotao, padding: '12px', overflow: 'hidden' }}
                        >
                          <img
                            src={imagem}
                            alt={nome}
                            style={{
                              width: '250px',
                              height: '250px',
                              objectFit: 'cover',
                              borderRadius: '18px'
                            }}
                          />
                          <div style={{ fontSize: '35px' }}>{icone}</div>
                          <strong>{nome}</strong>
                          <p>{descricao}</p>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* SERRARIA */}
                  {localColeta === 'Serraria' && (
                    <div>
                      <button onClick={() => setLocalColeta('')} style={estiloBotao}>
                        ← Voltar aos locais
                      </button>
                      <h3>🪓 Serraria</h3>
                      <p>Local de coleta de madeira.</p>
                      <p>Madeira recebida por coleta: 1 unidade.</p>
                      <p>Experiência recebida: 1,5 XP.</p>
                      <p>Tempo de atividade: 25 minutos.</p>
                      <p>Consumo de fadiga: 30 pontos.</p>
                      <button
                        onClick={coletarMadeira}
                        disabled={ocupado}
                        style={{
                          ...estiloBotao,
                          background: ocupado ? '#51452e' : '#806039',
                          opacity: ocupado ? 0.6 : 1,
                          cursor: ocupado ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {ocupado ? 'Atividade em andamento' : '🪓 Coletar madeira'}
                      </button>
                      {mensagemColeta && <p style={{ marginTop: '15px' }}>{mensagemColeta}</p>}
                    </div>
                  )}

                  {/* PEDREIRA */}
                  {localColeta === 'Pedreira' && (
                    <div>
                      <button onClick={() => setLocalColeta('')} style={estiloBotao}>
                        ← Voltar aos locais
                      </button>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '15px'
                        }}
                      >
                        <img
                          src={Imagens.Pedra}
                          alt="Pedra"
                          style={{
                            width: '185px',
                            height: '180px',
                            objectFit: 'contain'
                          }}
                        />
                        <h3>Pedreira</h3>
                      </div>
                      <p>Local de coleta de pedras.</p>
                      <p>Pedra recebida por coleta: 1 unidade.</p>
                      <p>Experiência recebida: 1,75 XP.</p>
                      <p>Tempo de atividade: 35 minutos.</p>
                      <p>Consumo de fadiga: 45 pontos.</p>
                      <button
                        onClick={coletarPedra}
                        disabled={ocupado}
                        style={{
                          ...estiloBotao,
                          background: ocupado ? '#51452e' : '#806039',
                          opacity: ocupado ? 0.6 : 1,
                          cursor: ocupado ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {ocupado ? 'Atividade em andamento' : '⛏️ Coletar pedra'}
                      </button>
                      {mensagemColeta && <p style={{ marginTop: '15px' }}>{mensagemColeta}</p>}
                    </div>
                  )}

                  {/* MINAS DE FERRO */}
                  {localColeta === 'Minas de ferro' && (
                    <div>
                      <button onClick={() => setLocalColeta('')} style={estiloBotao}>
                        ← Voltar aos locais
                      </button>
                      <h3>⛏️ Minas de ferro</h3>
                      <p>Local de coleta de minério de ferro.</p>
                      <p>Minério de ferro recebido por coleta: 1 unidade.</p>
                      <p>Experiência recebida: 1,25 XP.</p>
                      <p>Tempo de atividade: 40 minutos.</p>
                      <p>Consumo de fadiga: 30 pontos.</p>
                      <button
                        onClick={coletarMinerio}
                        disabled={ocupado}
                        style={{
                          ...estiloBotao,
                          background: ocupado ? '#51452e' : '#806039',
                          opacity: ocupado ? 0.6 : 1,
                          cursor: ocupado ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {ocupado ? 'Atividade em andamento' : '⛏️ Coletar minério de ferro'}
                      </button>
                      {mensagemColeta && <p style={{ marginTop: '15px' }}>{mensagemColeta}</p>}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </section>
      </main>

      <footer style={{ textAlign: 'center', marginTop: '30px' }}>
        REINOS • Um novo mundo está nascendo
      </footer>
    </div>
  );
}

export default App;
