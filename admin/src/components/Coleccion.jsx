import { useEffect, useMemo, useState } from 'react';
import { LuArrowUp, LuArrowDown, LuEye, LuEyeOff, LuPencil, LuTrash2, LuPlus } from 'react-icons/lu';
import { supabase } from '../supabase';
import { TABLAS } from '../config';
import { borrarImagen } from '../imagenes';
import Editor from './Editor';
import Miniatura from './Miniatura';

const porOrden = (a, b) => (a.orden ?? 0) - (b.orden ?? 0) || a.id - b.id;

export default function Coleccion({ tabla, avisar }) {
  const config = TABLAS[tabla];
  const { campoSeccion } = config;

  const [filas, setFilas] = useState(null); // null = cargando
  const [errorCarga, setErrorCarga] = useState('');
  const [recarga, setRecarga] = useState(0);
  const [seccion, setSeccion] = useState(config.secciones[0].valor);
  const [editando, setEditando] = useState(null); // { fila } · { fila: null } = nuevo
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let cancelado = false;
    supabase
      .from(tabla)
      .select('*')
      .order('orden')
      .order('id')
      .then(({ data, error }) => {
        if (cancelado) return;
        if (error) setErrorCarga(error.message);
        else {
          setErrorCarga('');
          setFilas(data);
        }
      });
    return () => {
      cancelado = true;
    };
  }, [tabla, recarga]);

  const recargar = () => setRecarga((n) => n + 1);

  const deLaSeccion = useMemo(
    () => (filas ?? []).filter((f) => f[campoSeccion] === seccion).sort(porOrden),
    [filas, seccion, campoSeccion]
  );

  const contar = (valor) => (filas ?? []).filter((f) => f[campoSeccion] === valor).length;

  const ordenAlFinal = (valor) =>
    (filas ?? []).filter((f) => f[campoSeccion] === valor).reduce((max, f) => Math.max(max, f.orden ?? 0), 0) + 10;

  async function mover(indice, delta) {
    const lista = [...deLaSeccion];
    const destino = indice + delta;
    if (destino < 0 || destino >= lista.length) return;
    [lista[indice], lista[destino]] = [lista[destino], lista[indice]];

    // Se renumera la sección de 10 en 10 y se guardan solo las filas que cambian.
    const cambios = lista
      .map((f, i) => ({ id: f.id, orden: (i + 1) * 10, antes: f.orden }))
      .filter((c) => c.orden !== c.antes);

    setFilas((previas) =>
      previas.map((f) => {
        const cambio = cambios.find((c) => c.id === f.id);
        return cambio ? { ...f, orden: cambio.orden } : f;
      })
    );

    setOcupado(true);
    const resultados = await Promise.all(
      cambios.map((c) => supabase.from(tabla).update({ orden: c.orden }).eq('id', c.id))
    );
    setOcupado(false);

    const fallo = resultados.find((r) => r.error);
    if (fallo) {
      avisar(`No se pudo cambiar el orden: ${fallo.error.message}`, 'error');
      recargar();
    }
  }

  async function alternarVisible(fila) {
    setOcupado(true);
    const { error } = await supabase.from(tabla).update({ visible: !fila.visible }).eq('id', fila.id);
    setOcupado(false);
    if (error) return avisar(`No se pudo cambiar: ${error.message}`, 'error');
    setFilas((previas) => previas.map((f) => (f.id === fila.id ? { ...f, visible: !fila.visible } : f)));
    avisar(fila.visible ? `"${fila.titulo}" quedó oculto.` : `"${fila.titulo}" vuelve a verse en el sitio.`);
  }

  async function eliminar(fila) {
    const seguro = window.confirm(
      `¿Borrar "${fila.titulo}"?\n\nNo se puede deshacer. Si solo querés sacarlo por un tiempo, usá el ojito para ocultarlo.`
    );
    if (!seguro) return;

    setOcupado(true);
    const { error } = await supabase.from(tabla).delete().eq('id', fila.id);
    if (!error) {
      const conImagen = config.campos.filter((c) => c.tipo === 'imagen' || c.tipo === 'icono');
      await Promise.all(conImagen.map((c) => borrarImagen(fila[c.nombre])));
    }
    setOcupado(false);

    if (error) return avisar(`No se pudo borrar: ${error.message}`, 'error');
    setFilas((previas) => previas.filter((f) => f.id !== fila.id));
    avisar(`Se borró "${fila.titulo}".`);
  }

  function alGuardar(guardada, esNuevo) {
    setEditando(null);
    setFilas((previas) =>
      esNuevo ? [...previas, guardada] : previas.map((f) => (f.id === guardada.id ? guardada : f))
    );
    setSeccion(guardada[campoSeccion]);
    avisar(
      guardada.visible
        ? `Guardado. "${guardada.titulo}" ya está en el sitio.`
        : `Guardado. "${guardada.titulo}" sigue oculto.`
    );
  }

  const infoSeccion = config.secciones.find((s) => s.valor === seccion);

  return (
    <section className="coleccion" aria-busy={ocupado || filas === null}>
      <div className="coleccion-cabecera">
        <div className="chips" role="tablist" aria-label="Sección del sitio">
          {config.secciones.map((s) => (
            <button
              key={s.valor}
              type="button"
              role="tab"
              aria-selected={seccion === s.valor}
              className={`chip ${seccion === s.valor ? 'is-activo' : ''}`}
              onClick={() => setSeccion(s.valor)}
            >
              {s.nombre}
              {filas && <span className="chip-numero">{contar(s.valor)}</span>}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primario" onClick={() => setEditando({ fila: null })}>
          <LuPlus aria-hidden="true" />
          Agregar {config.singular}
        </button>
      </div>

      {infoSeccion?.ayuda && <p className="texto-suave coleccion-ayuda">{infoSeccion.ayuda}</p>}

      {errorCarga && (
        <div className="error" role="alert">
          No se pudo cargar: {errorCarga}{' '}
          <button type="button" className="btn-link" onClick={recargar}>
            Reintentar
          </button>
        </div>
      )}

      {filas === null && !errorCarga && <p className="texto-suave">Cargando…</p>}

      {filas !== null && deLaSeccion.length === 0 && (
        <div className="vacio">
          <p>Todavía no hay nada en esta sección.</p>
          <button type="button" className="btn btn-secundario" onClick={() => setEditando({ fila: null })}>
            <LuPlus aria-hidden="true" />
            Agregar el primero
          </button>
        </div>
      )}

      <ol className="lista">
        {deLaSeccion.map((fila, i) => {
          const { imagen, icono, detalle } = config.resumen(fila);
          return (
            <li key={fila.id} className={`fila ${fila.visible ? '' : 'is-oculta'}`}>
              <Miniatura imagen={imagen} icono={icono} />

              <button type="button" className="fila-texto" onClick={() => setEditando({ fila })}>
                <strong>{fila.titulo}</strong>
                {detalle && <span>{detalle}</span>}
                {!fila.visible && <em className="etiqueta">Oculto</em>}
              </button>

              <div className="fila-acciones">
                <button
                  type="button"
                  className="icono-btn"
                  onClick={() => mover(i, -1)}
                  disabled={ocupado || i === 0}
                  aria-label={`Subir "${fila.titulo}"`}
                  title="Subir"
                >
                  <LuArrowUp aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icono-btn"
                  onClick={() => mover(i, 1)}
                  disabled={ocupado || i === deLaSeccion.length - 1}
                  aria-label={`Bajar "${fila.titulo}"`}
                  title="Bajar"
                >
                  <LuArrowDown aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icono-btn"
                  onClick={() => alternarVisible(fila)}
                  disabled={ocupado}
                  aria-label={fila.visible ? `Ocultar "${fila.titulo}"` : `Mostrar "${fila.titulo}"`}
                  title={fila.visible ? 'Ocultar del sitio' : 'Mostrar en el sitio'}
                >
                  {fila.visible ? <LuEye aria-hidden="true" /> : <LuEyeOff aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  className="icono-btn"
                  onClick={() => setEditando({ fila })}
                  aria-label={`Editar "${fila.titulo}"`}
                  title="Editar"
                >
                  <LuPencil aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icono-btn icono-btn-peligro"
                  onClick={() => eliminar(fila)}
                  disabled={ocupado}
                  aria-label={`Borrar "${fila.titulo}"`}
                  title="Borrar"
                >
                  <LuTrash2 aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {editando && (
        <Editor
          tabla={tabla}
          fila={editando.fila}
          seccionInicial={seccion}
          ordenAlFinal={ordenAlFinal}
          onCerrar={() => setEditando(null)}
          onGuardado={alGuardar}
        />
      )}
    </section>
  );
}
