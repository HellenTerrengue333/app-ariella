
import { motion } from 'framer-motion';
import {
  Sparkles,
  Crown,
  Star,
  Flower2
} from 'lucide-react';

interface TelaInicialProps {
  onComecar: () => void;
}

function TelaInicial({ onComecar }: TelaInicialProps) {
  return (
    <main className="tela-inicial">

      <div className="fundo-decorativo">
        <span className="flor flor-1">✿</span>
        <span className="flor flor-2">❀</span>
        <span className="flor flor-3">✿</span>
        <span className="flor flor-4">❀</span>
        <span className="flor flor-5">✿</span>
      </div>

      <div className="particulas">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="particula"
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: i * 0.2
            }}
            style={{
              left: `${(i * 17 + 5) % 95}%`,
              top: `${(i * 23 + 8) % 90}%`
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      <motion.div
        className="cartao-inicial"
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <div className="decoracao-superior">
          <Flower2 />
          <span>UM MUNDO DE MAGIA</span>
          <Flower2 />
        </div>

        <motion.div
          className="coroa-container"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Crown size={55} />
        </motion.div>

        <p className="subtitulo">
          BEM-VINDA AO
        </p>

        <h1>
          O Reino Mágico
          <span>da Ariella</span>
        </h1>

        <div className="divisor">
          <span>✦</span>
          <span>♡</span>
          <span>✦</span>
        </div>

        <div className="idade">
          <Star size={19} />
          <span>4 aninhos</span>
          <Star size={19} />
        </div>

        <p className="mensagem">
          Um reino encantado cheio de diversão,
          brincadeiras e aventuras mágicas
          espera por você!
        </p>

        <motion.button
          className="botao-comecar"
          onClick={onComecar}
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <Sparkles size={21} />
          Começar a aventura
          <Sparkles size={21} />
        </motion.button>

        <p className="assinatura">
          ✨ Prepare-se para viver momentos mágicos ✨
        </p>

      </motion.div>

      <div className="lanterna lanterna-1">🏮</div>
      <div className="lanterna lanterna-2">🏮</div>
      <div className="lanterna lanterna-3">🏮</div>

      <div className="rodape">
        Um aniversário mágico para a princesa Ariella 💜
      </div>

    </main>
  );
}

export default TelaInicial;
