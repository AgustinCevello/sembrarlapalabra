import { useEffect, useRef, useState } from 'react';
import { LuX } from 'react-icons/lu';
import { supabase } from '../supabase';
import { TABLAS } from '../config';
import { idDeDrive } from '../drive';
import { borrarImagen, subirImagen } from '../imagenes';
import Campo from './Campos';

const VACIO = { label: '', entrada: '' };
const conImagen = (campo) => campo.tipo === 'imagen' || campo.tipo === 'icono';

function valoresIniciales(config, fila, seccionInicial) {
  const valores = {
    [config.campoSeccion]: fila?.[config.campoSeccion] ?? seccionInicial,
    visible: fila?.visible ?? true,
  };
  for (const campo of config.campos) {
    const actual = fila?.[campo.nombre];
    if (campo.tipo === 'archivos') {
      const lista = Array.isArray(actual) ? actual : [];
      valores[campo.nombre] = lista.length
        ? lista.map((a) => ({ label: a.label || '', entrada: a.fileId || '' }))
        : [{ ...VACIO }];
    } else if (campo.tipo === 'icono') {
      valores[campo.nombre] = actual || 'documento';
    } else {
      valores[campo.nombre] = actual ?? '';
    }
  }
  return valores;
}

/** Devuelve el primer problema del formulario, o '' si está todo bien. */
function validar(campos, valores, archivosNuevos, seccion) {
  for (const campo of campos) {
    const valor = valores[campo.nombre];

    if ((campo.tipo === 'texto' || campo.tipo === 'textarea') && campo.requerido && !valor.trim()) {
      return `Falta completar: ${campo.etiqueta}.`;
    }
    if (campo.tipo === 'url' && valor.trim() && !/^https?:\/\/\S+$/i.test(valor.trim())) {
      return `${campo.etiqueta}: tiene que ser un link completo, que empiece con https://`;
    }
    if (campo.tipo === 'imagen' && campo.requerido && !valor && !archivosNuevos[campo.nombre]) {
      return `Falta la imagen: ${campo.etiqueta}.`;
    }
    if (campo.tipo === 'archivos') {
      const indiceMalo = valor.findIndex((a) => a.entrada.trim() && !idDeDrive(a.entrada));
      if (indiceMalo >= 0) return `El archivo ${indiceMalo + 1} no parece un link de Google Drive.`;
      const cargados = valor.filter((a) => a.entrada.trim());
      if (campo.requerido && cargados.length === 0) return 'Agregá al menos un archivo de Google Drive.';
      if (campo.unoSoloEn?.includes(seccion) && cargados.length > 1) return 'En esta sección va un solo archivo.';
      if (cargados.length > 1 && cargados.some((a) => !a.label.trim())) {
        return 'Con varios archivos, cada uno necesita un nombre (es el botón para elegirlo en el sitio).';
      }
    }
  }
  return '';
}

export default function Editor({ tabla, fila, seccionInicial, ordenAlFinal, onCerrar, onGuardado }) {
  const config = TABLAS[tabla];
  const esNuevo = !fila;

  const [valores, setValores] = useState(() => valoresIniciales(config, fila, seccionInicial));
  const [archivosNuevos, setArchivosNuevos] = useState({}); // campo → File elegido
  const [estado, setEstado] = useState(''); // '' · 'subiendo' · 'guardando'
  const [error, setError] = useState('');
  const formulario = useRef(null);

  const seccion = valores[config.campoSeccion];
  const visibles = config.campos.filter((c) => !c.soloEn || c.soloEn.includes(seccion));
  const ocupado = Boolean(estado);

  const cambiar = (nombre, valor) => setValores((v) => ({ ...v, [nombre]: valor }));
  const elegirArchivo = (nombre, archivo) => setArchivosNuevos((a) => ({ ...a, [nombre]: archivo }));

  // Escape cierra, y la página de atrás no se mueve mientras el editor está abierto.
  const cerrarRef = useRef(onCerrar);
  useEffect(() => {
    cerrarRef.current = ocupado ? () => {} : onCerrar;
  });
  useEffect(() => {
    const alTeclear = (e) => e.key === 'Escape' && cerrarRef.current();
    document.addEventListener('keydown', alTeclear);
    document.body.classList.add('sin-scroll');
    formulario.current?.querySelector('#campo-titulo, input, textarea')?.focus();
    return () => {
      document.removeEventListener('keydown', alTeclear);
      document.body.classList.remove('sin-scroll');
    };
  }, []);

  async function guardar(evento) {
    evento.preventDefault();
    const problema = validar(visibles, valores, archivosNuevos, seccion);
    if (problema) return setError(problema);
    setError('');
    const subidas = []; // si después falla el guardado, se borran

    try {
      const datos = { [config.campoSeccion]: seccion, visible: valores.visible };
      const imagenesViejas = [];

      for (const campo of visibles) {
        let valor = valores[campo.nombre];

        if (conImagen(campo) && archivosNuevos[campo.nombre]) {
          setEstado('subiendo');
          valor = await subirImagen(archivosNuevos[campo.nombre], {
            carpeta: campo.carpeta,
            maxLado: campo.maxLado,
            nombre: valores.titulo,
          });
          subidas.push(valor);
        }

        if (campo.tipo === 'archivos') {
          valor = valor
            .filter((a) => a.entrada.trim())
            .map((a) => ({ label: a.label.trim(), fileId: idDeDrive(a.entrada) }));
        } else if (typeof valor === 'string') {
          valor = valor.trim() || null;
        }

        if (conImagen(campo) && fila?.[campo.nombre] && fila[campo.nombre] !== valor) {
          imagenesViejas.push(fila[campo.nombre]);
        }
        datos[campo.nombre] = valor;
      }

      // Nuevo, o cambiado de sección: va al final de la lista.
      if (esNuevo || fila[config.campoSeccion] !== seccion) datos.orden = ordenAlFinal(seccion);

      setEstado('guardando');
      const consulta = esNuevo
        ? supabase.from(tabla).insert(datos)
        : supabase.from(tabla).update(datos).eq('id', fila.id);
      const { data, error: fallo } = await consulta.select().single();
      if (fallo) throw new Error(fallo.message);

      await Promise.all(imagenesViejas.map(borrarImagen));
      onGuardado(data, esNuevo);
    } catch (err) {
      await Promise.all(subidas.map(borrarImagen));
      setError(`No se pudo guardar: ${err.message}`);
      setEstado('');
    }
  }

  return (
    <div
      className="editor-fondo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !ocupado) onCerrar();
      }}
    >
      <form
        ref={formulario}
        className="editor"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-titulo"
        onSubmit={guardar}
        noValidate
      >
        <header className="editor-cabecera">
          <h2 id="editor-titulo">
            {esNuevo ? `Nuevo ${config.singular}` : `Editar ${config.singular}`}
          </h2>
          <button type="button" className="icono-btn" onClick={onCerrar} disabled={ocupado} aria-label="Cerrar">
            <LuX aria-hidden="true" />
          </button>
        </header>

        <div className="editor-cuerpo">
          <div className="campo">
            <label htmlFor="campo-seccion">
              <span className="campo-etiqueta">Dónde aparece</span>
            </label>
            <select
              id="campo-seccion"
              value={seccion}
              onChange={(e) => cambiar(config.campoSeccion, e.target.value)}
            >
              {config.secciones.map((s) => (
                <option key={s.valor} value={s.valor}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>

          {visibles.map((campo) => (
            <Campo
              key={campo.nombre}
              campo={campo}
              valor={valores[campo.nombre]}
              archivo={archivosNuevos[campo.nombre]}
              seccion={seccion}
              onCambiar={(valor) => cambiar(campo.nombre, valor)}
              onArchivo={(archivo) => elegirArchivo(campo.nombre, archivo)}
            />
          ))}

          <label className="check">
            <input
              type="checkbox"
              checked={valores.visible}
              onChange={(e) => cambiar('visible', e.target.checked)}
            />
            Mostrar en el sitio
          </label>
        </div>

        <footer className="editor-pie">
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="editor-botones">
            <button type="button" className="btn btn-secundario" onClick={onCerrar} disabled={ocupado}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primario" disabled={ocupado}>
              {estado === 'subiendo' ? 'Subiendo imagen…' : estado === 'guardando' ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
