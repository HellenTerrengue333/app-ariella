
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  RefreshCw,
  Sparkles,
  Trophy,
  Star,
} from 'lucide-react';

interface JogoMemoriaProps {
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

interface Carta {
  id: number;
  imagem: string;
  virada: boolean;
  encontrada: boolean;
}

function embaralharCartas(): Carta[] {
  const cartas = [...fotos, ...fotos].map((imagem, index) => ({
    id: index,
    imagem,
    virada: false,
    encontrada: false,
  }));

  return cartas.sort(() => Math.random() - 0.5);
}

function JogoMemoria({ onVoltar }: JogoMemoriaProps) {
  const [cartas, setCartas] = useState<Carta[]>(embaralharCartas);
  const [selecionadas, setSelecionadas] = useState<number[]>([]);
  const [tentativas, setTentativas] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);

  const paresEncontrados = cartas.filter(
    (carta) => carta.encontrada
  ).length / 2;

  const concluido = paresEncontrados === 6;

  function virarCarta(id: number) {
    if (bloqueado || concluido) return;

    const carta = cartas.find((item) => item.id === id);

    if (!carta || carta.virada || carta.encontrada) return;

    const novasCartas = cartas.map((item) =>
      item.id === id ? { ...item, virada: true } : item
    );

    setCartas(novasCartas);

    if (selecionadas.length === 0) {
      setSelecionadas([id]);
      return;
    }

    const primeira = cartas.find(
      (item) => item.id === selecionadas[0]
    );

    setTentativas((anterior) => anterior + 1);

    if (primeira?.imagem === carta.imagem) {
      setCartas((anterior) =>
        anterior.map((item) =>
          item.id === id || item.id === selecionadas[0]
            ? { ...item, virada: true, encontrada: true }
            : item
        )
      );

      setSelecionadas([]);
    } else {
      setSelecionadas([selecionadas[0], id]);
      setBloqueado(true);

      window.setTimeout(() => {
        setCartas((anterior) =>
          anterior.map((item) =>
            item.id === id || item.id === selecionadas[0]
              ? { ...item, virada: false }
              : item
          )
        );

        setSelecionadas([]);
        setBloqueado(false);
      }, 1000);
    }
  }

  function novoJogo() {
    setCartas(embaralharCartas());
    setSelecionadas([]);
    setTentativas(0);
    setBloqueado(false);
  }

  return (
    <main className="tela-memoria">
      <header className="cabecalho-memoria">
        <button className="voltar-puzzle" onClick={onVoltar}>
          <ArrowLeft size={19} />
          Voltar
        </button>

        <div className="titulo-memoria">
          <Sparkles size={25} />
          <h1>Memória da Ariella</h1>
          <Sparkles size={25} />
        </div>

        <p>Encontre os pares das fotografias da nossa princesa!</p>
      </header>

      <section className="painel-memoria">
        <div className="estatisticas-memoria">
          <div>
            <Star size={19} />
            <span>Pares: {paresEncontrados}/6</span>
          </div>

          <div>
            <span>🎯 Tentativas: {tentativas}</span>
          </div>
        </div>

        <div className="tabuleiro-memoria">
          {cartas.map((carta) => (
            <motion.button
              key={carta.id}
              className={`carta-memoria ${
                carta.virada || carta.encontrada
                  ? 'carta-virada'
                  : ''
              } ${
                carta.encontrada ? 'carta-encontrada' : ''
              }`}
              onClick={() => virarCarta(carta.id)}
              whileTap={{ scale: 0.94 }}
              aria-label={
                carta.virada || carta.encontrada
                  ? 'Fotografia revelada'
                  : 'Carta escondida'
              }
            >
              {carta.virada || carta.encontrada ? (
                <img
                  src={carta.imagem}
                  alt="Fotografia da Ariella"
                />
              ) : (
                <div className="verso-carta">
                  <span>👑</span>
                  <Sparkles size={25} />
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {concluido && (
          <motion.div
            className="vitoria-memoria"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Trophy size={45} />
            <h2>Você conseguiu!</h2>
            <p>Encontrou todos os pares mágicos!</p>
            <span>Você é uma princesa incrível! 💜</span>
          </motion.div>
        )}

        <button className="novo-jogo-memoria" onClick={novoJogo}>
          <RefreshCw size={18} />
          Jogar novamente
        </button>
      </section>

      <div className="decoracao-memoria">
        ✨ Um jogo cheio de magia e diversão! ✨
      </div>
    </main>
  );
}

export default JogoMemoria;
