import { useState } from 'react';
import { LuEye, LuDownload } from 'react-icons/lu';
import Modal from './Modal';
import Button from './Button';
import { abrirDocumento, claveDe, descargaProps, verUrl } from '../../utils/documentos';
import { esImagen } from '../../lib/iconos';
import Icono from './Icono';
import './ResourceCard.css';

const VersionSelector = ({ archivos, selected, onSelect, className = '' }) => (
  <div className={`resource-card-selector ${className}`} role="group" aria-label="Elegir versión">
    {archivos.map((archivo) => {
      const active = claveDe(selected) === claveDe(archivo);
      return (
        <button
          key={claveDe(archivo)}
          type="button"
          className={`selector-btn ${active ? 'selector-btn--active' : ''}`}
          onClick={() => onSelect(archivo)}
          aria-pressed={active}
        >
          {archivo.label}
        </button>
      );
    })}
  </div>
);

// `icono` viene de la base: una clave de lib/iconos.js o la URL de una imagen.
// `icon` (un componente) sigue sirviendo para tarjetas armadas a mano.
// `documento` es el primer archivo; `archivos`, la lista cuando hay más de uno.
const ResourceCard = ({ titulo, descripcion, documento, archivos, imagen, icono, icon: Icon, index = 0 }) => {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const tieneMultiples = archivos && archivos.length > 0;
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(tieneMultiples ? archivos[0] : null);

  const activo = tieneMultiples ? archivoSeleccionado : documento;
  const descarga = descargaProps(activo, tieneMultiples && activo.label ? `${titulo} - ${activo.label}` : titulo);

  return (
    <>
      <article className="resource-card reveal" style={{ '--reveal-delay': `${(index % 3) * 0.08}s` }}>
        {imagen && (
          <div className="resource-card-image">
            <img src={imagen} alt="" loading="lazy" decoding="async" />
          </div>
        )}

        <div className="resource-card-content">
          <div className="resource-card-top">
            <span className="resource-card-icon">
              {esImagen(icono) ? (
                <img src={icono} alt="" loading="lazy" />
              ) : Icon ? (
                <Icon aria-hidden="true" />
              ) : (
                <Icono nombre={icono} aria-hidden="true" />
              )}
            </span>
            <span className="resource-card-tag">
              {tieneMultiples ? `${archivos.length} versiones` : 'PDF'}
            </span>
          </div>

          <h3 className="resource-card-title">{titulo}</h3>
          <p className="resource-card-description">{descripcion}</p>

          {tieneMultiples && (
            <VersionSelector
              archivos={archivos}
              selected={archivoSeleccionado}
              onSelect={setArchivoSeleccionado}
            />
          )}

          <div className="resource-card-actions">
            <Button
              variant="primary"
              size="sm"
              icon={LuEye}
              onClick={() => abrirDocumento(activo, () => setIsModalOpen(true))}
            >
              Ver documento
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={LuDownload}
              {...descarga}
              aria-label={`Descargar ${titulo} en PDF`}
              className="resource-card-download"
            >
              Descargar
            </Button>
          </div>
        </div>
      </article>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={titulo}
        footer={
          <Button variant="primary" icon={LuDownload} {...descarga}>
            Descargar PDF
          </Button>
        }
      >
        {tieneMultiples && (
          <VersionSelector
            archivos={archivos}
            selected={archivoSeleccionado}
            onSelect={setArchivoSeleccionado}
            className="resource-card-selector--modal"
          />
        )}

        <iframe
          src={verUrl(activo)}
          title={tieneMultiples ? archivoSeleccionado.label : titulo}
          allow="autoplay"
          loading="lazy"
        />
      </Modal>
    </>
  );
};

export default ResourceCard;
