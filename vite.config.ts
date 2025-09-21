import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Reemplaza 'nombre-del-repositorio' con el nombre de tu repositorio en GitHub
const REPO_NAME = 'carta-de-agradecimiento';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: `/${REPO_NAME}/`,
})
