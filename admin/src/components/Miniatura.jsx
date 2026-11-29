import { createElement } from 'react';
import { esImagen, urlVisible } from '../imagenes';
import { iconoDe } from '../iconos';

/** Foto o ícono chiquito para la lista y el selector de íconos. */
export default function Miniatura({ imagen, icono, className = '' }) {
  if (imagen || esImagen(icono)) {
    return (
      <span className={`miniatura ${className}`}>
        <img src={urlVisible(imagen || icono)} alt="" loading="lazy" />
      </span>
    );
  }
  return (
    <span className={`miniatura miniatura-icono ${className}`}>
      {createElement(iconoDe(icono), { 'aria-hidden': true })}
    </span>
  );
}
