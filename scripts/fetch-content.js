/**
 * Baja el contenido administrable de Supabase a src/data/contenido.json,
 * para que el build lo prerenderice. Corre solo antes de `dev` y `build`.
 *
 * El sitio público nunca consulta Supabase desde el navegador:
 * - Los datos quedan escritos en el HTML durante el build.
 * - Las imágenes y los PDF que se subieron desde el panel (Supabase Storage) se
 *   descargan a public/img/panel/ y public/docs/, y se sirven desde el propio
 *   sitio. Así ninguna URL de Supabase aparece en la página, y las descargas de
 *   los visitantes no gastan la transferencia del plan gratis de Supabase.
 *
 * Si Supabase no está configurado o no responde, usa la copia de respaldo
 * (src/data/contenido.base.json): el sitio se construye igual.
 *
 *   node scripts/fetch-content.js                      → genera contenido.json
 *   node scripts/fetch-content.js --actualizar-respaldo → además pisa el respaldo
 *                                                       con lo que hay en Supabase
 */
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pedirContenido } from './supabase.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const salida = path.join(root, 'src', 'data', 'contenido.json');
const respaldo = path.join(root, 'src', 'data', 'contenido.base.json');

/** Dónde guarda el sitio lo de cada bucket de Storage. */
const DESTINOS = {
  imagenes: { carpeta: path.join(root, 'public', 'img', 'panel'), ruta: '/img/panel', espera: 20000 },
  documentos: { carpeta: path.join(root, 'public', 'docs'), ruta: '/docs', espera: 180000 },
};

// Mismo orden que Vite: lo que ya está en el entorno (Render) gana sobre los archivos.
for (const archivo of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, archivo));
  } catch {
    // no existe: no pasa nada
  }
}

// Sin prefijo VITE_: estas variables nunca llegan al JavaScript del navegador.
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;
const actualizarRespaldo = process.argv.includes('--actualizar-respaldo');

const resumen = (c) => `${c.libros.length} libros, ${c.recursos.length} recursos, ${c.talleres.length} talleres`;

const MARCA_STORAGE = '/storage/v1/object/public/';

/** Descarga un archivo de Storage a la carpeta de su bucket y devuelve su ruta en el sitio. */
async function traerArchivo(urlRemota) {
  const ruta = decodeURIComponent(urlRemota.split(MARCA_STORAGE)[1].split('?')[0]); // "imagenes/tapas/x.webp"
  const [bucket, ...resto] = ruta.split('/');
  const relativa = resto.join('/'); // sin el nombre del bucket
  const lugar = DESTINOS[bucket];
  if (!lugar || !relativa || relativa.includes('..')) throw new Error(`Ruta de Storage inválida: ${ruta}`);

  const destino = path.join(lugar.carpeta, relativa);
  const rutaSitio = `${lugar.ruta}/${relativa}`;

  try {
    await access(destino); // los nombres son únicos: si ya está, no se vuelve a bajar
    return rutaSitio;
  } catch {
    // no está: se descarga
  }

  let ultimoError;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const res = await fetch(urlRemota, { signal: AbortSignal.timeout(lugar.espera) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await mkdir(path.dirname(destino), { recursive: true });
      await writeFile(destino, Buffer.from(await res.arrayBuffer()));
      return rutaSitio;
    } catch (error) {
      ultimoError = error;
    }
  }
  // Se corta el build a propósito: Render deja publicada la versión anterior,
  // en vez de publicar una página con imágenes o PDF rotos, o con URLs de Supabase.
  throw new Error(`No se pudo descargar ${relativa}: ${ultimoError.message}`);
}

const esDeStorage = (valor) => typeof valor === 'string' && /^https?:\/\//.test(valor) && valor.includes(MARCA_STORAGE);

/**
 * Reemplaza las URLs de Storage por copias locales, en todos los campos de
 * todas las filas (también adentro de listas, como los archivos de un recurso).
 * Devuelve cuántas copió de cada bucket.
 */
async function localizarArchivos(nodo, cuenta = {}) {
  const entradas = Array.isArray(nodo) ? nodo.entries() : Object.entries(nodo);
  for (const [clave, valor] of entradas) {
    if (esDeStorage(valor)) {
      const local = await traerArchivo(valor);
      const bucket = local.startsWith('/docs/') ? 'documentos' : 'imagenes';
      cuenta[bucket] = (cuenta[bucket] || 0) + 1;
      nodo[clave] = local;
    } else if (valor && typeof valor === 'object') {
      await localizarArchivos(valor, cuenta);
    }
  }
  return cuenta;
}

let contenido;
if (url && key) {
  try {
    const publicado = await pedirContenido({ url, key });
    if (!publicado) {
      console.warn('⚠ Supabase todavía no tiene ninguna publicación. Uso la copia de respaldo.');
    } else {
      const { publicado: fecha, ...filas } = publicado;
      const copiados = await localizarArchivos(filas);
      contenido = { origen: 'supabase', generado: new Date().toISOString(), publicado: fecha, ...filas };
      console.log(`✓ Contenido publicado desde Supabase (${fecha}): ${resumen(contenido)}`);
      if (copiados.imagenes) console.log(`  ${copiados.imagenes} imágenes del panel copiadas a public/img/panel/`);
      if (copiados.documentos) console.log(`  ${copiados.documentos} PDF del panel copiados a public/docs/`);
    }
  } catch (error) {
    if (error.message.startsWith('No se pudo descargar')) {
      console.error(`✗ ${error.message}`);
      process.exit(1);
    }
    console.warn(`⚠ No se pudo leer Supabase (${error.message}). Uso la copia de respaldo.`);
  }
} else {
  console.log('· Supabase no está configurado (SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY). Uso la copia de respaldo.');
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
  const { generado: _generado, publicado: _publicado, ...sinFecha } = contenido;
  await writeFile(respaldo, `${JSON.stringify({ ...sinFecha, origen: 'respaldo' }, null, 2)}\n`);
  console.log('✓ Respaldo actualizado: src/data/contenido.base.json');
  console.log('  Commiteá también public/img/panel/ para que el respaldo tenga sus imágenes.');
  console.log('  Ojo: public/docs/ (los PDF) no va a git. Si el sitio usa el respaldo, esos PDF no van a estar.');
}
