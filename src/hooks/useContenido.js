import { createContext, useContext, useEffect, useState } from 'react';
import contenidoDelBuild from '../data/contenido.json';
import { organizar, pedirContenido } from '../lib/contenido';

/**
 * Contenido administrable (libros, recursos y talleres).
 *
 * Arranca con la copia que se bajó en el build, así el HTML prerenderizado
 * y la hidratación coinciden. Después pide a Supabase lo último: si alguien
 * cambió algo desde el panel, se ve enseguida, sin esperar un deploy.
 */
const inicial = organizar(contenidoDelBuild);

export const ContenidoContext = createContext(inicial);

export const useContenido = () => useContext(ContenidoContext);

export function useContenidoEnVivo() {
  const [contenido, setContenido] = useState(inicial);

  useEffect(() => {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return undefined;

    let cancelado = false;
    pedirContenido({ url, key })
      .then((filas) => {
        if (cancelado) return;
        const nuevo = organizar(filas);
        if (JSON.stringify(nuevo) !== JSON.stringify(inicial)) setContenido(nuevo);
      })
      .catch((error) => {
        console.warn('[contenido] No se pudo actualizar desde Supabase; queda la copia del build.', error);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  return contenido;
}
