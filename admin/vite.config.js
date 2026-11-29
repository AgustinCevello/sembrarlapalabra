import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // En local usa el mismo .env.local que el sitio (está en la carpeta de arriba).
  // En Render las variables vienen del panel del servicio.
  envDir: '..',
  server: { port: 5180, strictPort: true },
  preview: { port: 4180, strictPort: true },
  // Un solo archivo de ~140 kB comprimido (React + supabase-js): está bien para un panel interno.
  build: { chunkSizeWarningLimit: 700 },
});
