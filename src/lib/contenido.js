/**
 * Contenido administrable: libros, recursos (PDF) y talleres.
 *
 * Se carga desde el panel (proyecto aparte) a Supabase. El sitio NO habla con
 * Supabase desde el navegador: scripts/fetch-content.js lo baja durante el build
 * a src/data/contenido.json y acá solo se ordena para las secciones.
 *
 * Este archivo no importa nada de Vite ni de React: también lo usa Node.
 */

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
  // Solo los usa el libro destacado de Inclusión.
  sobreAutor: opcional(f.sobre_autor),
  muestraUrl: opcional(f.muestra_url),
  entrevistaUrl: opcional(f.entrevista_url),
});

const aRecurso = (f) => {
  // Cada archivo es un PDF propio ({ url }, ya copiado a /docs) o uno de Drive ({ fileId }).
  const archivos = (Array.isArray(f.archivos) ? f.archivos : [])
    .filter((a) => a && (a.url || a.fileId))
    .map((a) => (a.url ? { label: a.label || '', url: a.url } : { label: a.label || '', fileId: a.fileId }));
  return {
    id: f.id,
    titulo: f.titulo,
    descripcion: opcional(f.descripcion),
    icono: opcional(f.icono),
    documento: archivos[0],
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

/** Convierte las filas de la base en lo que necesitan las secciones del sitio. */
export function organizar({ libros = [], recursos = [], talleres = [] }) {
  const librosDe = (seccion) => ordenar(libros.filter((f) => f.seccion === seccion)).map(aLibro);
  const recursosDe = (seccion) =>
    ordenar(recursos.filter((f) => f.seccion === seccion))
      .map(aRecurso)
      .filter((r) => r.documento); // sin archivo no hay nada que mostrar
  const talleresDe = (tipo) => ordenar(talleres.filter((f) => f.tipo === tipo)).map(aTaller);

  return {
    libros: {
      // Inclusión muestra un solo libro grande: el primero de la lista.
      inclusion: librosDe('inclusion')[0],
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
