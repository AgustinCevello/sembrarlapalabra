/**
 * Los documentos de los recursos llegan de dos formas:
 * - { label, url }: un PDF subido desde el panel. El build lo copia a /docs del sitio.
 * - { label, fileId }: un PDF que sigue en Google Drive.
 */

export const esPropio = (doc) => Boolean(doc?.url);

/** Identifica al documento (para comparar y como key de React). */
export const claveDe = (doc) => doc.url || doc.fileId;

/**
 * Lo que se muestra dentro de la ventana "Ver documento".
 * A los PDF propios se les ocultan la barra y las miniaturas del visor del
 * navegador, y se ajustan al ancho: se ven como la vista previa de Drive.
 */
export const verUrl = (doc) =>
  doc.url ? `${doc.url}#toolbar=0&navpanes=0&view=FitH` : `https://drive.google.com/file/d/${doc.fileId}/preview`;

/** Props del enlace "Descargar": los PDF propios se guardan con el título como nombre. */
export const descargaProps = (doc, titulo) =>
  doc.url
    ? { href: doc.url, download: `${(titulo || 'documento').replace(/[\\/:*?"<>|]+/g, ' ').trim()}.pdf` }
    : { href: `https://drive.google.com/uc?export=download&id=${doc.fileId}` };

/**
 * "Ver documento". En celulares y tablets casi ningún navegador muestra un PDF
 * dentro de la página, así que los propios se abren en otra pestaña, con el
 * visor del teléfono. Los de Drive se ven bien en la ventana en cualquier lado.
 */
export function abrirDocumento(doc, abrirVentana) {
  if (esPropio(doc) && window.matchMedia('(pointer: coarse)').matches) {
    window.open(doc.url, '_blank', 'noopener');
  } else {
    abrirVentana();
  }
}
