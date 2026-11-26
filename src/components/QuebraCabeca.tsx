
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw, Sparkles, Trophy } from 'lucide-react';

interface QuebraCabecaProps {
  onVoltar: () => void;
}

const fotos = [
  '/images/ariella1.jpeg',
  '/images/ariella2.jpeg',
  '/images/ariella3.jpeg',
  '/images/ariella4.jpeg',
  '/images/ariella5.jpeg',
  '/images/ariella6.jpeg',
];

const TAMANHO = 3;

function embaralhar(): number[] {
  const pecas = Array.from(
    { length: TAMANHO * TAMANHO },
    (_, index) => index
  );

  let resultado = [...pecas];

  do {
    resultado = [...pecas].sort(() => Math.random() - 0.5);
  } while (resultado.every((peca, index) => peca === index));

  return resultado;
}

function QuebraCabeca({ onVoltar }: QuebraCabecaProps) {
  const [foto, setFoto] = useState(fotos[0]);
  const [pecas, setPecas] = useState<number[]>(() => embaralhar());
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [movimentos, setMovimentos] = useState(0);

  const concluido = pecas.every(
    (peca, index) => peca === index
  );

  function trocarPecas(posicao: number) {
    if (concluido) return;

    if (selecionada === null) {
      setSelecionada(posicao);
      return;
    }

    if (selecionada === posicao) {
      setSelecionada(null);
      return;
    }

    const novasPecas = [...pecas];

    [novasPecas[selecionada], novasPecas[posicao]] = [
      novasPecas[posicao],
      novasPecas[selecionada],
    ];

    setPecas(novasPecas);
    setSelecionada(null);
    setMovimentos((anterior) => anterior + 1);
  }

  function novoJogo() {
    setPecas(embaralhar());
    setSelecionada(null);
    setMovimentos(0);
  }

  function trocarFoto(novaFoto: string) {
    setFoto(novaFoto);
    setPecas(embaralhar());
    setSelecionada(null);
    setMovimentos(0);
  }

  return (
    <main className="tela-quebra-cabeca">
      <div className="cabecalho-puzzle">
        <button className="voltar-puzzle" onClick={onVoltar}>
          <ArrowLeft size={19} />
          Voltar
        </button>

        <div className="titulo-puzzle">
          <Sparkles size={25} />
          <h1>Quebra-cabeça mágico</h1>
          <Sparkles size={25} />
        </div>

        <p>Vamos montar uma fotografia!</p>
      </div>

      <div className="escolher-foto">
        <h3>Escolha uma fotografia:</h3>

        <div className="lista-fotos">
          {fotos.map((imagem, index) => (
            <button
              key={imagem}
              className={`miniatura-foto ${
                foto === imagem ? 'foto-ativa' : ''
              }`}
              onClick={() => trocarFoto(imagem)}
              aria-label={`Escolher fotografia ${index + 1}`}
            >
              <img src={imagem} alt={`Fotografia ${index + 1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="painel-puzzle">
        <div className="informacoes-puzzle">
          <span>🧩 9 pecinhas</span>
          <span>⭐ Movimentos: {movimentos}</span>
        </div>

        <div className="tabuleiro-puzzle">
          {pecas.map((peca, posicao) => {
            const linha = Math.floor(peca / TAMANHO);
            const coluna = peca % TAMANHO;

            return (
              <motion.button
                key={posicao}
                layout
                className={`peca-puzzle ${
                  selecionada === posicao ? 'peca-selecionada' : ''
                }`}
                onClick={() => trocarPecas(posicao)}
                style={{
                  backgroundImage: `url("${foto}")`,
                  backgroundSize: `${TAMANHO * 100}% ${TAMANHO * 100}%`,
                  backgroundPosition: `${coluna * 50}% ${linha * 50}%`,
                }}
                aria-label={`Peça ${posicao + 1}`}
              />
            );
          })}
        </div>

        <p className="instrucao-puzzle">
          Toque em uma pecinha e depois no lugar onde deseja colocá-la.
        </p>

        {concluido && (
          <motion.div
            className="mensagem-vitoria"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Trophy size={42} />
            <h2>Parabéns! Você conseguiu!</h2>
            <p>Você completou o quebra-cabeça! 💜</p>
            <span>Mandou muito bem! Continue se divertindo!</span>
          </motion.div>
        )}

        <button className="novo-jogo-puzzle" onClick={novoJogo}>
          <RefreshCw size={18} />
          Embaralhar novamente
        </button>
      </div>

      <div className="decoracao-puzzle">
        ✨ Uma aventura cheia de magia! ✨
      </div>
    </main>
  );
}

export default QuebraCabeca;
