export interface Ficha {
  id: string;
  nome: string;
  classe: string;
  forca: number;
  agilidade: number;
  intelecto: number;
  vigor: number;
}

export const FICHA_VAZIA: Ficha = {
  id: '',
  nome: '',
  classe: '',
  forca: 0,
  agilidade: 0,
  intelecto: 0,
  vigor: 0,
};
