import { createElement } from 'react';
import { iconoDe } from '../../lib/iconos';

/** Ícono elegido en el panel, por su clave (ver lib/iconos.js). */
const Icono = ({ nombre, ...props }) => createElement(iconoDe(nombre), props);

export default Icono;
