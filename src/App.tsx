
import { useState } from 'react';
import './App.css';

import TelaInicial from './components/TelaInicial';
import TelaJogos from './components/Telajogos';
import QuebraCabeca from './components/QuebraCabeca';
import JogoMemoria from './components/JogoMemoria';

type Tela = 'inicio' | 'jogos' | 'quebra-cabeca' | 'memoria';

function App() {
  const [tela, setTela] = useState<Tela>('inicio');

  return (
    <div className="app">
      {tela === 'inicio' && (
        <TelaInicial onComecar={() => setTela('jogos')} />
      )}

      {tela === 'jogos' && (
        <TelaJogos
          onEscolher={(jogo) => setTela(jogo)}
          onVoltar={() => setTela('inicio')}
        />
      )}

      {tela === 'quebra-cabeca' && (
        <QuebraCabeca onVoltar={() => setTela('jogos')} />
      )}

      {tela === 'memoria' && (
        <JogoMemoria onVoltar={() => setTela('jogos')} />
      )}
    </div>
  );
}

export default App;
