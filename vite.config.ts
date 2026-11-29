import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Este arquivo diz ao Vite (ferramenta que roda e constrói o site)
// que estamos usando React e TypeScript.
export default defineConfig({
  plugins: [react()],
});
