/**
 * Lectura de Supabase SOLO para el build (Node). El navegador nunca usa este archivo.
 *
 * Las variables no llevan el prefijo VITE_ a propósito: así Vite jamás las mete
 * en el JavaScript público del sitio.
 *
 * El sitio lee únicamente lo PUBLICADO: la última vez que alguien tocó
 * "Publicar en el sitio" en el panel. Lo que se guarda en el panel sin publicar
 * (los borradores) no aparece acá.
 */

/**
 * Cabeceras para la API REST de Supabase. Sirve tanto la publishable key
 * nueva (sb_publishable_…) como la anon key vieja (un JWT que empieza con eyJ).
 */
const cabeceras = (key) => (key.startsWith('eyJ') ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key });

/**
 * Pide el contenido publicado: { publicado, libros, recursos, talleres }, solo filas visibles.
 * Devuelve null si todavía no hay ninguna publicación.
 */
export async function pedirContenido({ url, key, timeoutMs = 15000 }) {
  const base = url.replace(/\/+$/, '');
  const res = await fetch(`${base}/rest/v1/rpc/contenido_publicado`, {
    method: 'POST',
    headers: { ...cabeceras(key), 'Content-Type': 'application/json' },
    body: '{}',
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);

  const datos = await res.json();
  if (!datos) return null;

  const ordenar = (filas = []) => [...filas].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0) || a.id - b.id);
  return {
    publicado: datos.publicado,
    libros: ordenar(datos.libros),
    recursos: ordenar(datos.recursos),
    talleres: ordenar(datos.talleres),
  };
}
