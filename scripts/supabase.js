/**
 * Lectura de Supabase SOLO para el build (Node). El navegador nunca usa este archivo.
 *
 * Las variables no llevan el prefijo VITE_ a propósito: así Vite jamás las mete
 * en el JavaScript público del sitio.
 */

/** Columnas que lee el sitio de cada tabla (solo filas visibles). */
export const COLUMNAS = {
  libros:
    'id,seccion,titulo,autor,descripcion,sobre_autor,tapa_url,mercadolibre_url,muestra_url,entrevista_url,enlace_url,enlace_texto,orden',
  recursos: 'id,seccion,titulo,descripcion,archivos,icono,orden',
  talleres: 'id,tipo,titulo,descripcion,foto_url,propuesta_url,propuesta_label,orden',
};

/**
 * Cabeceras para la API REST de Supabase. Sirve tanto la publishable key
 * nueva (sb_publishable_…) como la anon key vieja (un JWT que empieza con eyJ).
 */
const cabeceras = (key) => (key.startsWith('eyJ') ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key });

/** Pide las tres tablas (solo lo visible, ya ordenado). Devuelve las filas tal cual. */
export async function pedirContenido({ url, key, timeoutMs = 15000 }) {
  const base = url.replace(/\/+$/, '');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const tablas = await Promise.all(
      Object.entries(COLUMNAS).map(async ([tabla, columnas]) => {
        const res = await fetch(
          `${base}/rest/v1/${tabla}?select=${columnas}&visible=eq.true&order=orden.asc,id.asc`,
          { headers: cabeceras(key), signal: controller.signal }
        );
        if (!res.ok) throw new Error(`${tabla}: HTTP ${res.status} ${await res.text()}`);
        return [tabla, await res.json()];
      })
    );
    return Object.fromEntries(tablas);
  } finally {
    clearTimeout(timer);
  }
}
