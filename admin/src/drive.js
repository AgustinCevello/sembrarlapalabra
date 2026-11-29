const SOLO_ID = /^[A-Za-z0-9_-]{20,}$/;

/**
 * Saca el ID de un archivo de Google Drive de lo que se pegue:
 * el link de "Compartir" (…/file/d/ID/view?usp=sharing), un link con ?id=ID
 * o el ID solo. Devuelve null si no lo encuentra.
 */
export function idDeDrive(texto) {
  const limpio = (texto || '').trim();
  if (SOLO_ID.test(limpio)) return limpio;
  const coincidencia = limpio.match(/\/d\/([A-Za-z0-9_-]{20,})/) || limpio.match(/[?&]id=([A-Za-z0-9_-]{20,})/);
  return coincidencia ? coincidencia[1] : null;
}

export const urlDeDrive = (id) => `https://drive.google.com/file/d/${id}/view`;
