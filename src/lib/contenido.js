/**
 * Contenido administrable: libros, recursos de Google Drive y talleres.
 *
 * Vive en Supabase y se edita desde el panel (carpeta admin/).
 * - En el build, scripts/fetch-content.js lo baja a src/data/contenido.json
 *   para que el HTML prerenderizado lo incluya (SEO).
 * - En el navegador, useContenidoEnVivo() lo vuelve a pedir, así los cambios
 *   del panel se ven al instante sin esperar un deploy.
 *
 * Este archivo no importa nada de Vite ni de React: también lo usa Node.
 */

export const COLUMNAS = {
  libros: 'id,seccion,titulo,autor,descripcion,tapa_url,mercadolibre_url,enlace_url,enlace_texto,orden',
  recursos: 'id,seccion,titulo,descripcion,archivos,icono,orden',
  talleres: 'id,tipo,titulo,descripcion,foto_url,propuesta_url,propuesta_label,orden',
};

/**
 * Cabeceras para la API REST de Supabase. Sirve tanto la publishable key
 * nueva (sb_publishable_…) como la anon key vieja (un JWT que empieza con eyJ).
 */
export const cabecerasSupabase = (key) =>
  key.startsWith('eyJ') ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key };

/** Pide las tres tablas (solo lo visible, ya ordenado). Devuelve las filas tal cual. */
export async function pedirContenido({ url, key, timeoutMs = 8000 }) {
  const base = url.replace(/\/+$/, '');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const tablas = await Promise.all(
      Object.entries(COLUMNAS).map(async ([tabla, columnas]) => {
        const res = await fetch(
          `${base}/rest/v1/${tabla}?select=${columnas}&visible=eq.true&order=orden.asc,id.asc`,
          { headers: cabecerasSupabase(key), signal: controller.signal }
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

const opcional = (v) => (v === undefined || v === null || v === '' ? undefined : v);
const ordenar = (filas) => [...filas].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0) || a.id - b.id);

const aLibro = (f) => ({
  id: f.id,
  titulo: f.titulo,
  autor: opcional(f.autor),
  descripcion: opcional(f.descripcion),
  tapa: f.tapa_url,
  mercadoLibreUrl: opcional(f.mercadolibre_url),
  enlaceExterno: f.enlace_url ? { url: f.enlace_url, texto: f.enlace_texto || 'Ver aquí' } : undefined,
});

const aRecurso = (f) => {
  const archivos = (Array.isArray(f.archivos) ? f.archivos : [])
    .filter((a) => a && a.fileId)
    .map((a) => ({ label: a.label || '', fileId: a.fileId }));
  return {
    id: f.id,
    titulo: f.titulo,
    descripcion: opcional(f.descripcion),
    icono: opcional(f.icono),
    fileId: archivos[0]?.fileId,
    // Con un solo archivo la tarjeta muestra "PDF"; con varios, un selector de versiones.
    archivos: archivos.length > 1 ? archivos : undefined,
  };
};

const aTaller = (f) => ({
  id: f.id,
  tipo: f.tipo,
  titulo: f.titulo,
  descripcion: f.descripcion,
  foto: f.foto_url,
  propuestaUrl: opcional(f.propuesta_url),
  propuestaLabel: opcional(f.propuesta_label),
});

/** Convierte las filas de Supabase en lo que necesitan las secciones del sitio. */
export function organizar({ libros = [], recursos = [], talleres = [] }) {
  const librosDe = (seccion) => ordenar(libros.filter((f) => f.seccion === seccion)).map(aLibro);
  const recursosDe = (seccion) =>
    ordenar(recursos.filter((f) => f.seccion === seccion))
      .map(aRecurso)
      .filter((r) => r.fileId); // sin archivo no hay nada que mostrar
  const talleresDe = (tipo) => ordenar(talleres.filter((f) => f.tipo === tipo)).map(aTaller);

  return {
    libros: {
      destacados: librosDe('destacados'),
      otros: librosDe('otros'),
      ninos: librosDe('ninos'),
    },
    recursos: {
      inclusion: recursosDe('inclusion'),
      jovenes: recursosDe('jovenes'),
      problematicas: recursosDe('problematicas'),
    },
    // Primero los talleres y después las capacitaciones, como estaba antes.
    talleres: [...talleresDe('taller'), ...talleresDe('capacitacion')],
  };
}
