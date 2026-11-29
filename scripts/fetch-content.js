/**
 * Baja el contenido administrable de Supabase a src/data/contenido.json,
 * para que el build lo prerenderice (SEO). Corre solo antes de `dev` y `build`.
 *
 * Si Supabase no está configurado o no responde, usa la copia de respaldo
 * (src/data/contenido.base.json): el sitio se construye igual.
 *
 *   node scripts/fetch-content.js                      → genera contenido.json
 *   node scripts/fetch-content.js --actualizar-respaldo → además pisa el respaldo
 *                                                       con lo que hay en Supabase
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pedirContenido } from '../src/lib/contenido.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const salida = path.join(root, 'src', 'data', 'contenido.json');
const respaldo = path.join(root, 'src', 'data', 'contenido.base.json');

// Mismo orden que Vite: lo que ya está en el entorno (Render) gana sobre los archivos.
for (const archivo of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, archivo));
  } catch {
    // no existe: no pasa nada
  }
}

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const actualizarRespaldo = process.argv.includes('--actualizar-respaldo');

const resumen = (c) => `${c.libros.length} libros, ${c.recursos.length} recursos, ${c.talleres.length} talleres`;

let contenido;
if (url && key) {
  try {
    const filas = await pedirContenido({ url, key, timeoutMs: 15000 });
    contenido = { origen: 'supabase', generado: new Date().toISOString(), ...filas };
    console.log(`✓ Contenido desde Supabase: ${resumen(contenido)}`);
  } catch (error) {
    console.warn(`⚠ No se pudo leer Supabase (${error.message}). Uso la copia de respaldo.`);
  }
} else {
  console.log('· Supabase no está configurado (VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY). Uso la copia de respaldo.');
}

if (!contenido) {
  contenido = JSON.parse(await readFile(respaldo, 'utf-8'));
  console.log(`  Respaldo: ${resumen(contenido)}`);
}

await writeFile(salida, `${JSON.stringify(contenido, null, 2)}\n`);

if (actualizarRespaldo) {
  if (contenido.origen !== 'supabase') {
    console.error('✗ No se actualizó el respaldo: no hubo datos de Supabase.');
    process.exit(1);
  }
  const { generado: _generado, ...sinFecha } = contenido;
  await writeFile(respaldo, `${JSON.stringify({ ...sinFecha, origen: 'respaldo' }, null, 2)}\n`);
  console.log('✓ Respaldo actualizado: src/data/contenido.base.json');
}
