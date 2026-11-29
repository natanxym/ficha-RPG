import { useState, useCallback } from 'react';
import { Ficha, FICHA_VAZIA } from '../types/ficha';
import {
  listarFichas,
  salvarFicha,
  excluirFicha,
  gerarId,
} from '../services/fichaStorage';

export function useFichas() {
  const [fichas, setFichas] = useState<Ficha[]>(() => listarFichas());

  const salvar = useCallback((ficha: Ficha) => {
    salvarFicha(ficha);
    setFichas(listarFichas());
  }, []);

  const remover = useCallback((id: string) => {
    excluirFicha(id);
    setFichas(listarFichas());
  }, []);

  const novaFicha = useCallback((): Ficha => ({
    ...FICHA_VAZIA,
    id: gerarId(),
  }), []);

  return { fichas, salvar, remover, novaFicha };
}
