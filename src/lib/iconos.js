import {
  LuFileText,
  LuTrafficCone,
  LuBrain,
  LuImage,
  LuLink,
  LuCalendarDays,
  LuPalette,
  LuSparkles,
  LuCrown,
  LuKey,
  LuFish,
  LuShield,
  LuSmartphone,
  LuBookOpen,
  LuUsers,
  LuHandHeart,
  LuChurch,
  LuCross,
  LuStar,
  LuLightbulb,
  LuGraduationCap,
  LuMessageCircle,
  LuGlobe,
  LuBaby,
  LuSun,
  LuSprout,
  LuPuzzle,
  LuHouse,
  LuMusic,
  LuVideo,
  LuGift,
  LuCompass,
  LuFlame,
} from 'react-icons/lu';
import { HiOutlineMegaphone, HiOutlineHeart, HiOutlineDocumentCheck } from 'react-icons/hi2';

/**
 * Íconos que se pueden elegir desde el panel para cada recurso.
 * La base guarda la clave (por ejemplo "corona"). Si guarda una URL,
 * se muestra esa imagen en lugar de un ícono.
 *
 * Si agregás uno acá, agregalo también en admin/src/iconos.js.
 */
export const ICONOS = {
  documento: LuFileText,
  semaforo: LuTrafficCone,
  cerebro: LuBrain,
  imagen: LuImage,
  enlace: LuLink,
  calendario: LuCalendarDays,
  paleta: LuPalette,
  destellos: LuSparkles,
  corona: LuCrown,
  llave: LuKey,
  pez: LuFish,
  escudo: LuShield,
  celular: LuSmartphone,
  megafono: HiOutlineMegaphone,
  corazon: HiOutlineHeart,
  'documento-check': HiOutlineDocumentCheck,
  libro: LuBookOpen,
  personas: LuUsers,
  manos: LuHandHeart,
  iglesia: LuChurch,
  cruz: LuCross,
  estrella: LuStar,
  idea: LuLightbulb,
  graduacion: LuGraduationCap,
  mensaje: LuMessageCircle,
  mundo: LuGlobe,
  bebe: LuBaby,
  sol: LuSun,
  brote: LuSprout,
  rompecabezas: LuPuzzle,
  casa: LuHouse,
  musica: LuMusic,
  video: LuVideo,
  regalo: LuGift,
  brujula: LuCompass,
  llama: LuFlame,
};

/** true si el valor del ícono es una imagen (ruta o URL) y no una clave. */
export const esImagen = (icono) => typeof icono === 'string' && /^(\/|https?:)/.test(icono);

/** Componente del ícono, o el de documento si la clave no existe. */
export const iconoDe = (icono) => (icono && ICONOS[icono]) || LuFileText;
