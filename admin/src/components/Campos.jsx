import { createElement, useEffect, useMemo, useRef, useState } from 'react';
import { LuImagePlus, LuExternalLink, LuX, LuPlus, LuArrowUp } from 'react-icons/lu';
import { esImagen, urlVisible } from '../imagenes';
import { idDeDrive, urlDeDrive } from '../drive';
import { ICONOS } from '../iconos';

/** URL temporal para ver un archivo elegido antes de subirlo. */
function useVistaPrevia(archivo) {
  const url = useMemo(() => (archivo ? URL.createObjectURL(archivo) : null), [archivo]);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  return url;
}

const primeraImagen = (archivos) => [...(archivos || [])].find((f) => f.type.startsWith('image/'));

function Etiqueta({ campo }) {
  return (
    <span className="campo-etiqueta">
      {campo.etiqueta}
      {campo.requerido && <span aria-hidden="true"> *</span>}
    </span>
  );
}

function CampoImagen({ campo, valor, archivo, onArchivo, onQuitar }) {
  const input = useRef(null);
  const [arrastrando, setArrastrando] = useState(false);
  const vistaPrevia = useVistaPrevia(archivo);
  const src = vistaPrevia || urlVisible(valor);

  const tomar = (archivos) => {
    const imagen = primeraImagen(archivos);
    if (imagen) onArchivo(imagen);
  };

  return (
    <div className="campo">
      <Etiqueta campo={campo} />
      <div
        className={`imagen-zona ${arrastrando ? 'is-arrastrando' : ''}`}
        style={{ '--proporcion': campo.proporcion || '1' }}
        tabIndex={0}
        role="button"
        aria-label={`${campo.etiqueta}: elegir, arrastrar o pegar una imagen`}
        onClick={() => input.current.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), input.current.click())}
        onDragOver={(e) => {
          e.preventDefault();
          setArrastrando(true);
        }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={(e) => {
          e.preventDefault();
          setArrastrando(false);
          tomar(e.dataTransfer.files);
        }}
        onPaste={(e) => tomar(e.clipboardData.files)}
      >
        {src ? (
          <img src={src} alt="" />
        ) : (
          <span className="imagen-vacia">
            <LuImagePlus aria-hidden="true" />
            Elegí, arrastrá o pegá una imagen
          </span>
        )}
      </div>

      <div className="imagen-botones">
        <button type="button" className="btn btn-secundario btn-chico" onClick={() => input.current.click()}>
          {src ? 'Cambiar imagen' : 'Elegir imagen'}
        </button>
        {archivo && valor && (
          <button type="button" className="btn-link" onClick={() => onArchivo(null)}>
            Volver a la anterior
          </button>
        )}
        {src && !campo.requerido && (
          <button type="button" className="btn-link" onClick={onQuitar}>
            Quitar
          </button>
        )}
      </div>
      {archivo && (
        <p className="campo-ayuda">
          Al guardar se achica a {campo.maxLado} px y se convierte a WebP, el formato liviano del sitio.
        </p>
      )}

      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          tomar(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}

function CampoArchivos({ campo, valor, onCambiar, unoSolo }) {
  const conNombres = !unoSolo && valor.length > 1;

  const actualizar = (i, cambios) => onCambiar(valor.map((a, j) => (j === i ? { ...a, ...cambios } : a)));
  const quitar = (i) => onCambiar(valor.length === 1 ? [{ label: '', entrada: '' }] : valor.filter((_, j) => j !== i));
  const subir = (i) => {
    const lista = [...valor];
    [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]];
    onCambiar(lista);
  };

  return (
    <fieldset className="campo">
      <legend className="campo-etiqueta">
        {campo.etiqueta}
        {campo.requerido && <span aria-hidden="true"> *</span>}
      </legend>
      <p className="campo-ayuda">
        Pegá el link de "Compartir" de cada PDF (el archivo tiene que estar como "Cualquier persona con el enlace").
        {unoSolo
          ? ' En esta sección va uno solo.'
          : ' Si cargás varios, cada uno lleva un nombre: es el botón para elegir la versión.'}
      </p>

      <ol className="archivos">
        {valor.map((archivo, i) => {
          const id = idDeDrive(archivo.entrada);
          const invalido = archivo.entrada.trim() && !id;
          return (
            <li key={i} className="archivo">
              {conNombres && (
                <input
                  className="archivo-nombre"
                  aria-label={`Nombre del archivo ${i + 1}`}
                  placeholder="Nombre (ej: Clase 1)"
                  value={archivo.label}
                  onChange={(e) => actualizar(i, { label: e.target.value })}
                />
              )}
              <input
                className={`archivo-link ${invalido ? 'is-invalido' : ''}`}
                aria-label={`Link de Drive del archivo ${i + 1}`}
                aria-invalid={invalido || undefined}
                placeholder="https://drive.google.com/file/d/…/view"
                value={archivo.entrada}
                onChange={(e) => actualizar(i, { entrada: e.target.value })}
              />
              <div className="archivo-acciones">
                {id && (
                  <a
                    className="icono-btn"
                    href={urlDeDrive(id)}
                    target="_blank"
                    rel="noreferrer"
                    title="Abrir en Drive para comprobar"
                    aria-label={`Abrir el archivo ${i + 1} en Drive`}
                  >
                    <LuExternalLink aria-hidden="true" />
                  </a>
                )}
                {conNombres && i > 0 && (
                  <button
                    type="button"
                    className="icono-btn"
                    onClick={() => subir(i)}
                    title="Subir"
                    aria-label={`Subir el archivo ${i + 1}`}
                  >
                    <LuArrowUp aria-hidden="true" />
                  </button>
                )}
                {(valor.length > 1 || archivo.entrada) && (
                  <button
                    type="button"
                    className="icono-btn"
                    onClick={() => quitar(i)}
                    title="Quitar"
                    aria-label={`Quitar el archivo ${i + 1}`}
                  >
                    <LuX aria-hidden="true" />
                  </button>
                )}
              </div>
              {invalido && <span className="campo-error">No encuentro el ID de Drive en ese link.</span>}
            </li>
          );
        })}
      </ol>

      {!unoSolo && (
        <button
          type="button"
          className="btn btn-secundario btn-chico"
          onClick={() => onCambiar([...valor, { label: '', entrada: '' }])}
        >
          <LuPlus aria-hidden="true" />
          Agregar otro archivo
        </button>
      )}
    </fieldset>
  );
}

function CampoIcono({ campo, valor, archivo, onCambiar, onArchivo }) {
  const input = useRef(null);
  const vistaPrevia = useVistaPrevia(archivo);
  const usaImagen = Boolean(archivo) || esImagen(valor);

  return (
    <fieldset className="campo">
      <legend className="campo-etiqueta">{campo.etiqueta}</legend>
      <div className="iconos-grilla" role="radiogroup" aria-label={campo.etiqueta}>
        {ICONOS.map(([clave, componente, nombre]) => (
          <button
            key={clave}
            type="button"
            role="radio"
            aria-checked={!usaImagen && valor === clave}
            className={`icono-opcion ${!usaImagen && valor === clave ? 'is-activo' : ''}`}
            title={nombre}
            aria-label={nombre}
            onClick={() => {
              onArchivo(null);
              onCambiar(clave);
            }}
          >
            {createElement(componente, { 'aria-hidden': true })}
          </button>
        ))}
        <button
          type="button"
          role="radio"
          aria-checked={usaImagen}
          className={`icono-opcion icono-opcion-imagen ${usaImagen ? 'is-activo' : ''}`}
          title="Usar una imagen propia"
          aria-label="Usar una imagen propia"
          onClick={() => input.current.click()}
        >
          {usaImagen ? <img src={vistaPrevia || urlVisible(valor)} alt="" /> : <LuImagePlus aria-hidden="true" />}
        </button>
      </div>
      <p className="campo-ayuda">El último cuadrito permite subir una imagen propia (por ejemplo, un logo).</p>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const imagen = primeraImagen(e.target.files);
          if (imagen) onArchivo(imagen);
          e.target.value = '';
        }}
      />
    </fieldset>
  );
}

/** Un campo del formulario según su tipo (ver config.js). */
export default function Campo({ campo, valor, archivo, seccion, onCambiar, onArchivo }) {
  const id = `campo-${campo.nombre}`;

  switch (campo.tipo) {
    case 'imagen':
      return (
        <CampoImagen
          campo={campo}
          valor={valor}
          archivo={archivo}
          onArchivo={onArchivo}
          onQuitar={() => {
            onArchivo(null);
            onCambiar('');
          }}
        />
      );
    case 'archivos':
      return (
        <CampoArchivos
          campo={campo}
          valor={valor}
          onCambiar={onCambiar}
          unoSolo={campo.unoSoloEn?.includes(seccion)}
        />
      );
    case 'icono':
      return <CampoIcono campo={campo} valor={valor} archivo={archivo} onCambiar={onCambiar} onArchivo={onArchivo} />;
    default:
      return (
        <div className="campo">
          <label htmlFor={id}>
            <Etiqueta campo={campo} />
          </label>
          {campo.tipo === 'textarea' ? (
            <textarea id={id} rows={5} value={valor} onChange={(e) => onCambiar(e.target.value)} />
          ) : (
            <input
              id={id}
              type={campo.tipo === 'url' ? 'url' : 'text'}
              inputMode={campo.tipo === 'url' ? 'url' : undefined}
              placeholder={campo.placeholder || (campo.tipo === 'url' ? 'https://…' : undefined)}
              value={valor}
              onChange={(e) => onCambiar(e.target.value)}
            />
          )}
          {campo.ayuda && <p className="campo-ayuda">{campo.ayuda}</p>}
        </div>
      );
  }
}
