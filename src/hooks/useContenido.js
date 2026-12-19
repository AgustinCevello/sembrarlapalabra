import contenidoDelBuild from '../data/contenido.json';
import { organizar } from '../lib/contenido';

/**
 * Contenido administrable (libros, recursos y talleres).
 *
 * Viene del build: scripts/fetch-content.js lo baja de Supabase en el servidor
 * (Render) y queda escrito en el HTML. El navegador nunca consulta la base,
 * así la página no revela de dónde salen los datos y abre sin esperas.
 * Cuando se edita algo en el panel, Supabase avisa a Render y el sitio se
 * vuelve a construir solo.
 */
const contenido = organizar(contenidoDelBuild);

export const useContenido = () => contenido;
