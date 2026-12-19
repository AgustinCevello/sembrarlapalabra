import { useState } from 'react';
import {
  LuUsers,
  LuBookMarked,
  LuMegaphone,
  LuEye,
  LuDownload,
} from 'react-icons/lu';
import ResourceCard from '../common/ResourceCard';
import Modal from '../common/Modal';
import Button from '../common/Button';
import SectionHeader from '../common/SectionHeader';
import { jovenesData } from '../../data/jovenesData';
import { useContenido } from '../../hooks/useContenido';
import { esImagen } from '../../lib/iconos';
import Icono from '../common/Icono';
import { abrirDocumento, descargaProps, verUrl } from '../../utils/documentos';
import './Jovenes.css';

const Jovenes = () => {
  const [selectedTema, setSelectedTema] = useState(null);
  const { versiculo, problematicasActuales: textosProblematicas } = jovenesData;
  const { jovenes: personajesBiblicos, problematicas } = useContenido().recursos;
  const problematicasActuales = { ...textosProblematicas, temas: problematicas };

  return (
    <section className="jovenes-section" id="jovenes">
      <div className="container">
        <SectionHeader
          icon={LuUsers}
          eyebrow="Fe con identidad"
          title="Jóvenes"
          intro="Clases y materiales para acompañar a los jóvenes con una mirada bíblica y actual."
        />

        {/* Versículo */}
        <figure className="versiculo-card reveal">
          <blockquote className="versiculo-texto">“{versiculo.texto}”</blockquote>
          <figcaption className="versiculo-referencia">{versiculo.referencia}</figcaption>
        </figure>

        {/* Clases para Jóvenes */}
        <div className="jovenes-subsection" id="jovenes-personajes">
          <div className="subsection-header reveal">
            <div>
              <h3 className="subsection-title">
                <span className="subsection-title-icon">
                  <LuBookMarked aria-hidden="true" />
                </span>
                Clases para Jóvenes
              </h3>
              <p className="subsection-description">
                Recursos para trabajar con jóvenes a través de ejemplos bíblicos inspiradores.
              </p>
            </div>
            <span className="subsection-count">{personajesBiblicos.length} clases</span>
          </div>

          <div className="personajes-grid">
            {personajesBiblicos.map((personaje, i) => (
              <ResourceCard
                key={personaje.id}
                index={i}
                icono={personaje.icono}
                titulo={personaje.titulo}
                descripcion={personaje.descripcion}
                documento={personaje.documento}
                archivos={personaje.archivos}
              />
            ))}
          </div>
        </div>

        {/* Problemáticas Actuales */}
        <div className="jovenes-subsection" id="jovenes-problematicas">
          <div className="subsection-header reveal">
            <div>
              <h3 className="subsection-title">
                <span className="subsection-title-icon">
                  <LuMegaphone aria-hidden="true" />
                </span>
                {problematicasActuales.titulo}
              </h3>
              <p className="subsection-description">{problematicasActuales.descripcion}</p>
            </div>
            <span className="subsection-count">{problematicasActuales.temas.length} documentos</span>
          </div>

          <ul className="problematicas-grid">
            {problematicasActuales.temas.map((tema, i) => (
              <li
                key={tema.id}
                className="problematica-card reveal"
                style={{ '--reveal-delay': `${(i % 2) * 0.08}s` }}
              >
                <span className="problematica-icon-wrapper">
                  {esImagen(tema.icono) ? (
                    <img src={tema.icono} alt="" className="problematica-icon-img" loading="lazy" />
                  ) : (
                    <Icono nombre={tema.icono} className="problematica-icon-svg" aria-hidden="true" />
                  )}
                </span>

                <h4 className="problematica-nombre">{tema.titulo}</h4>

                <div className="problematica-actions">
                  <Button
                    variant="primary"
                    size="sm"
                    icon={LuEye}
                    onClick={() => abrirDocumento(tema.documento, () => setSelectedTema(tema))}
                  >
                    Ver documento
                  </Button>
                  <a
                    {...descargaProps(tema.documento, tema.titulo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label={`Descargar ${tema.titulo} en PDF`}
                    title="Descargar PDF"
                  >
                    <LuDownload aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modal Problemáticas */}
      <Modal
        isOpen={Boolean(selectedTema)}
        onClose={() => setSelectedTema(null)}
        title={selectedTema?.titulo}
        footer={
          selectedTema && (
            <Button variant="primary" icon={LuDownload} {...descargaProps(selectedTema.documento, selectedTema.titulo)}>
              Descargar PDF
            </Button>
          )
        }
      >
        {selectedTema && (
          <iframe src={verUrl(selectedTema.documento)} title={selectedTema.titulo} allow="autoplay" />
        )}
      </Modal>
    </section>
  );
};

export default Jovenes;
