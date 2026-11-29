import { Ficha } from '../types/ficha';

export default function Home({
  fichas,
  remover,
  novaFicha,
  setPagina,
  setFichaAberta,
}: {
  fichas: Ficha[];
  remover: (id: string) => void;
  novaFicha: () => Ficha;
  setPagina: (p: 'home' | 'editor' | 'ficha') => void;
  setFichaAberta: (f: Ficha | null) => void;
}) {
  return (
    <div>
      <h1>Criador de Fichas RPG</h1>

      <section>
        <h2>Minhas fichas</h2>

        {fichas.length === 0 ? (
          <div className="empty">
            <p>Você ainda não tem fichas salvas.</p>
            <button onClick={() => {
              setFichaAberta(novaFicha());
              setPagina('editor');
            }}>
              Criar nova ficha
            </button>
          </div>
        ) : (
          <>
            <ul>
              {fichas.map((ficha) => (
                <li key={ficha.id}>
                  <div>
                    <strong>{ficha.nome}</strong>
                    <br />
                    <small>{ficha.classe}</small>
                  </div>
                  <div className="actions">
                    <button onClick={() => {
                      setFichaAberta(ficha);
                      setPagina('ficha');
                    }}>Abrir ficha</button>
                    <button
                      onClick={() => {
                        setPagina('editor');
                        setFichaAberta(ficha);
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => {
                        setFichaAberta(ficha);
                        setPagina('ficha');
                        setTimeout(() => window.print(), 300);
                      }}
                    >
                      Exportar PDF
                    </button>
                    <button
                      className="button-danger"
                      onClick={() => {
                        if (window.confirm('Deseja excluir esta ficha?')) {
                          remover(ficha.id);
                        }
                      }}
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setFichaAberta(novaFicha());
                setPagina('editor');
              }}
            >
              Criar nova ficha
            </button>
          </>
        )}
      </section>
    </div>
  );
}
