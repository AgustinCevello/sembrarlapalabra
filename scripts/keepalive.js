/**
 * Escribe en Supabase para que el proyecto gratis no se pause por inactividad
 * (Supabase lo pausa después de 7 días sin actividad).
 *
 * Llama a la función public.keepalive() (ver supabase/schema.sql), que actualiza
 * una fila con la fecha. Lo corre GitHub Actions dos veces por semana
 * (.github/workflows/supabase-keepalive.yml). A mano: npm run keepalive
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { cabecerasSupabase } from '../src/lib/contenido.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const archivo of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, archivo));
  } catch {
    // no existe: las variables vienen del entorno (GitHub Actions)
  }
}

const url = process.env.VITE_SUPABASE_URL?.replace(/\/+$/, '');
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error('✗ Faltan VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.');
  console.error('  En GitHub: Settings → Secrets and variables → Actions → New repository secret.');
  process.exit(1);
}

const origen = process.env.KEEPALIVE_ORIGEN || 'manual';

let ultimoError;
for (let intento = 1; intento <= 3; intento++) {
  try {
    const res = await fetch(`${url}/rest/v1/rpc/keepalive`, {
      method: 'POST',
      headers: { ...cabecerasSupabase(key), 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_origen: origen }),
      signal: AbortSignal.timeout(20000),
    });
    const cuerpo = await res.text();
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${cuerpo}`);
    console.log(`✓ Keep-alive guardado en Supabase: ${JSON.parse(cuerpo)} (${origen})`);
    process.exit(0);
  } catch (error) {
    ultimoError = error;
    console.warn(`  Intento ${intento} falló: ${error.message}`);
    // Si el proyecto se está despertando puede tardar: se espera un poco y se reintenta.
    if (intento < 3) await new Promise((r) => setTimeout(r, 15000 * intento));
  }
}

console.error(`✗ No se pudo escribir en Supabase: ${ultimoError.message}`);
console.error('  Si el proyecto quedó pausado, reactivalo desde supabase.com/dashboard (botón "Restore").');
process.exit(1);
