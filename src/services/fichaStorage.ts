import { Ficha } from '../types/ficha';

const STORAGE_KEY = 'fichas-rpg';

export function listarFichas(): Ficha[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function salvarFicha(ficha: Ficha): void {
  const fichas = listarFichas();
  const existente = fichas.findIndex((f) => f.id === ficha.id);

  const novaLista = existente >= 0
    ? fichas.map((f, i) => (i === existente ? ficha : f))
    : [...fichas, ficha];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
}

export function excluirFicha(id: string): void {
  const fichas = listarFichas().filter((f) => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
}

export function gerarId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}
