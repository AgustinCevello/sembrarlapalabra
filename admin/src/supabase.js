import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const configurado = Boolean(url && key);
export const supabase = configurado ? createClient(url, key) : null;

/** Bucket de Storage donde el panel sube las imágenes (lo crea supabase/schema.sql). */
export const BUCKET = 'imagenes';

/** Dirección del sitio público: las imágenes viejas están en su carpeta /img. */
export const SITIO_URL = (import.meta.env.VITE_SITIO_URL || 'https://sembrarlapalabra.com.ar').replace(/\/+$/, '');
