import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Cloudflare Web Analytics: cuenta las visitas sin cookies.
 * Solo va en el build, para que `npm run dev` no cuente visitas falsas.
 * El token no es secreto: identifica al sitio y queda visible en el HTML.
 */
const analiticaCloudflare = {
  name: 'analitica-cloudflare',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "d30a789a5c7c47699a57b53d7879db95"}',
      },
      injectTo: 'body',
    },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), analiticaCloudflare],
})
