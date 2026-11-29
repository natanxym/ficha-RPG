import { useState } from 'react';
import { Ficha } from './types/ficha';
import { useFichas } from './hooks/useFichas';
import Home from './pages/Home';
import Editor from './pages/Editor';
import FichaPage from './pages/Ficha';

type Pagina = 'home' | 'editor' | 'ficha';

export default function App() {
  const [pagina, setPagina] = useState<Pagina>('home');
  const [fichaAberta, setFichaAberta] = useState<Ficha | null>(null);
  const { fichas, salvar, remover, novaFicha } = useFichas();

  return (
    <div className="app">
      <main>
        {pagina === 'home' && (
          <Home
            fichas={fichas}
            remover={remover}
            novaFicha={novaFicha}
            setPagina={setPagina}
            setFichaAberta={setFichaAberta}
          />
        )}

        {pagina === 'editor' && (
          <Editor
            fichas={fichas}
            salvar={salvar}
            novaFicha={novaFicha}
            setPagina={setPagina}
            setFichaAberta={setFichaAberta}
            fichaInicial={fichaAberta}
          />
        )}

        {pagina === 'ficha' && fichaAberta && (
          <FichaPage ficha={fichaAberta} setPagina={setPagina} />
        )}
      </main>
    </div>
  );
}
