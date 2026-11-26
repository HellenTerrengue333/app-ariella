
import { motion } from 'framer-motion';
import { Puzzle, Brain, Sparkles, Crown, ArrowLeft } from 'lucide-react';

interface TelaJogosProps {
  onEscolher: (jogo: 'quebra-cabeca' | 'memoria') => void;
  onVoltar: () => void;
}

function TelaJogos({ onEscolher, onVoltar }: TelaJogosProps) {
  return (
    <main className="tela-jogos">
      <motion.div
        className="menu-jogos"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Crown className="coroa-menu" size={48} />

        <p className="subtitulo-menu">O REINO DA ARIELLA</p>

        <h1>Escolha sua aventura!</h1>

        <p className="descricao-menu">
          Qual brincadeira mágica vamos fazer agora?
        </p>

        <div className="opcoes-jogos">

          <motion.button
            className="card-jogo card-puzzle"
            whileHover={{ scale: 1.04, y: -7 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onEscolher('quebra-cabeca')}
          >
            <div className="icone-jogo">
              <Puzzle size={48} />
            </div>

            <h2>Quebra-cabeça</h2>

            <p>
              Monte suas fotinhas e descubra a imagem mágica!
            </p>

            <span className="jogar">Jogar agora ✨</span>
          </motion.button>

          <motion.button
            className="card-jogo card-memoria"
            whileHover={{ scale: 1.04, y: -7 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onEscolher('memoria')}
          >
            <div className="icone-jogo">
              <Brain size={48} />
            </div>

            <h2>Jogo da memória</h2>

            <p>
              Encontre os pares das suas fotinhas!
            </p>

            <span className="jogar">Jogar agora ✨</span>
          </motion.button>

        </div>

        <button className="botao-voltar" onClick={onVoltar}>
          <ArrowLeft size={18} />
          Voltar
        </button>

        <div className="rodape-menu">
          <Sparkles size={15} />
          Divirta-se, princesa Ariella!
          <Sparkles size={15} />
        </div>
      </motion.div>
    </main>
  );
}

export default TelaJogos;
