import { useState, useCallback, useMemo } from 'react';
import { Ficha } from '../types/ficha';

const ORCAMENTO_MAX = 10;
const ATRIBUTO_MIN = 0;
const ATRIBUTO_MAX = 5;

export default function Editor({
  salvar,
  novaFicha,
  setPagina,
  setFichaAberta,
  fichaInicial,
}: {
  salvar: (ficha: Ficha) => void;
  novaFicha: () => Ficha;
  setPagina: (p: 'home' | 'editor' | 'ficha') => void;
  setFichaAberta: (f: Ficha | null) => void;
  fichaInicial: Ficha | null;
}) {
  const [ficha, setFicha] = useState<Ficha>(
    fichaInicial ?? novaFicha()
  );

  const atualizarCampo = useCallback(
    <K extends keyof Ficha>(campo: K, valor: Ficha[K]) => {
      setFicha((prev) => ({ ...prev, [campo]: valor }));
    },
    []
  );

  const somaAtributos = useMemo(
    () => ficha.forca + ficha.agilidade + ficha.intelecto + ficha.vigor,
    [ficha.forca, ficha.agilidade, ficha.intelecto, ficha.vigor]
  );

  const saldo = ORCAMENTO_MAX - somaAtributos;

  const erros = useMemo(() => {
    const erros: string[] = [];

    if (ficha.forca < ATRIBUTO_MIN || ficha.forca > ATRIBUTO_MAX) {
      erros.push(`Força deve estar entre ${ATRIBUTO_MIN} e ${ATRIBUTO_MAX}.`);
    }
    if (ficha.agilidade < ATRIBUTO_MIN || ficha.agilidade > ATRIBUTO_MAX) {
      erros.push(`Agilidade deve estar entre ${ATRIBUTO_MIN} e ${ATRIBUTO_MAX}.`);
    }
    if (ficha.intelecto < ATRIBUTO_MIN || ficha.intelecto > ATRIBUTO_MAX) {
      erros.push(`Intelecto deve estar entre ${ATRIBUTO_MIN} e ${ATRIBUTO_MAX}.`);
    }
    if (ficha.vigor < ATRIBUTO_MIN || ficha.vigor > ATRIBUTO_MAX) {
      erros.push(`Vigor deve estar entre ${ATRIBUTO_MIN} e ${ATRIBUTO_MAX}.`);
    }
    if (somaAtributos > ORCAMENTO_MAX) {
      erros.push(
        `Você excedeu o orçamento de ${ORCAMENTO_MAX} pontos (excedeu ${
          somaAtributos - ORCAMENTO_MAX
        } ponto(s)).`
      );
    }

    return erros;
  }, [ficha, somaAtributos]);

  const valido = erros.length === 0;

  const salvarEVoltar = useCallback(() => {
    if (!valido) return;
    salvar(ficha);
    setFichaAberta(ficha);
    setPagina('ficha');
  }, [ficha, salvar, setPagina, setFichaAberta, valido]);

  return (
    <div>
      <h1>{ficha.id ? 'Editar ficha' : 'Nova ficha'}</h1>

      <div
        style={{
          marginBottom: 16,
          padding: 12,
          border: `2px solid ${saldo < 0 ? '#a00' : ''}`,
          borderRadius: 4,
          background: saldo < 0 ? '#ffeaea' : '',
        }}
      >
        <strong>Pontos usados:</strong> {somaAtributos} / {ORCAMENTO_MAX}&nbsp;|&nbsp;
        <strong>Saldo:</strong>{' '}
        {saldo >= 0 ? `+${saldo}` : saldo} ponto(s)
      </div>

      {erros.length > 0 && (
        <div
          style={{
            marginBottom: 16,
            padding: 12,
            border: '2px solid #a00',
            borderRadius: 4,
            background: '#fdecea',
            color: '#a00',
          }}
        >
          <strong>Corrija os seguintes erros antes de salvar:</strong>
          <ul style={{ margin: 8, paddingLeft: 20 }}>
            {erros.map((erro, i) => (
              <li key={i}>{erro}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={(e) => {
        e.preventDefault();
        salvarEVoltar();
      }}>
        <label>Nome do personagem</label>
        <input
          value={ficha.nome}
          onChange={(e) => atualizarCampo('nome', e.target.value)}
        />

        <label>Classe</label>
        <input
          value={ficha.classe}
          onChange={(e) => atualizarCampo('classe', e.target.value)}
        />

        <div>
          <h2>Atributos</h2>
          <p>Máximo de 5 pontos em um atributo e 10 pontos no total.</p>
          <label>Força</label>
          <input
            type="number"
            min={ATRIBUTO_MIN}
            max={ATRIBUTO_MAX}
            step="1"
            value={ficha.forca}
            onChange={(e) =>
              atualizarCampo('forca', Number(e.target.value) || 0)
            }
          />

          <label>Agilidade</label>
          <input
            type="number"
            min={ATRIBUTO_MIN}
            max={ATRIBUTO_MAX}
            step="1"
            value={ficha.agilidade}
            onChange={(e) =>
              atualizarCampo('agilidade', Number(e.target.value) || 0)
            }
          />

          <label>Intelecto</label>
          <input
            type="number"
            min={ATRIBUTO_MIN}
            max={ATRIBUTO_MAX}
            step="1"
            value={ficha.intelecto}
            onChange={(e) =>
              atualizarCampo('intelecto', Number(e.target.value) || 0)
            }
          />

          <label>Vigor</label>
          <input
            type="number"
            min={ATRIBUTO_MIN}
            max={ATRIBUTO_MAX}
            step="1"
            value={ficha.vigor}
            onChange={(e) =>
              atualizarCampo('vigor', Number(e.target.value) || 0)
            }
          />
        </div>
        

        <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
          <button type="submit" disabled={!valido}>
            Salvar e ver ficha
          </button>
          <button
            type="button"
            onClick={() => setPagina('home')}
          >
            Cancelar
          </button>
        </div>

        {!valido && (
          <p style={{ marginTop: 8, fontSize: 12, color: '#a00' }}>
            O salvamento está bloqueado porque há erros nos atributos.
          </p>
        )}
      </form>
    </div>
  );
}
