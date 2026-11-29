import { supabase, BUCKET, SITIO_URL } from './supabase';

/** true si el valor es una imagen (ruta del sitio o URL) y no la clave de un ícono. */
export const esImagen = (valor) => typeof valor === 'string' && /^(\/|https?:)/.test(valor);

/** Las imágenes viejas son rutas del sitio (/img/...): para verlas acá hace falta la dirección completa. */
export const urlVisible = (url) => (!url ? '' : url.startsWith('/') ? SITIO_URL + url : url);

const slug = (texto) =>
  (texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50) || 'imagen';

/**
 * Achica la imagen y la convierte a WebP en el navegador, como las que ya usa
 * el sitio. Así no hace falta pasarlas por otro programa antes de subirlas.
 */
export async function prepararImagen(archivo, maxLado) {
  const bitmap = await createImageBitmap(archivo);
  const escala = Math.min(1, maxLado / Math.max(bitmap.width, bitmap.height));
  const ancho = Math.max(1, Math.round(bitmap.width * escala));
  const alto = Math.max(1, Math.round(bitmap.height * escala));

  const canvas = document.createElement('canvas');
  canvas.width = ancho;
  canvas.height = alto;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, ancho, alto);
  bitmap.close?.();

  const comoBlob = (tipo, calidad) => new Promise((resolve) => canvas.toBlob(resolve, tipo, calidad));
  let blob = await comoBlob('image/webp', 0.85);
  // Algún navegador viejo no sabe generar WebP: en ese caso, JPG.
  if (!blob || blob.type !== 'image/webp') blob = await comoBlob('image/jpeg', 0.88);
  if (!blob) throw new Error('No se pudo procesar la imagen.');
  return blob;
}

/** Sube la imagen al Storage y devuelve su URL pública. */
export async function subirImagen(archivo, { carpeta, maxLado, nombre }) {
  const blob = await prepararImagen(archivo, maxLado);
  const extension = blob.type === 'image/webp' ? 'webp' : 'jpg';
  const ruta = `${carpeta}/${slug(nombre)}-${Date.now().toString(36)}.${extension}`;

  const { error } = await supabase.storage.from(BUCKET).upload(ruta, blob, {
    contentType: blob.type,
    cacheControl: '31536000', // el nombre es único: se puede cachear para siempre
    upsert: false,
  });
  if (error) throw new Error(`No se pudo subir la imagen: ${error.message}`);

  return supabase.storage.from(BUCKET).getPublicUrl(ruta).data.publicUrl;
}

const MARCA = `/storage/v1/object/public/${BUCKET}/`;

/**
 * Borra del Storage una imagen que se subió desde el panel.
 * Las que están en la carpeta /img del sitio no se tocan.
 */
export async function borrarImagen(url) {
  if (!esImagen(url) || !url.includes(MARCA)) return;
  const ruta = decodeURIComponent(url.split(MARCA)[1].split('?')[0]);
  // Si falla queda un archivo sin usar en el bucket: no rompe nada.
  await supabase.storage.from(BUCKET).remove([ruta]);
}
