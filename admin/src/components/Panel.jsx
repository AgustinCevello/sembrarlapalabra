import { useCallback, useEffect, useRef, useState } from 'react';
import { LuBookOpen, LuFiles, LuPresentation, LuExternalLink, LuLogOut } from 'react-icons/lu';
import { supabase, SITIO_URL } from '../supabase';
import { PESTANAS, TABLAS } from '../config';
import Coleccion from './Coleccion';

const ICONO_PESTANA = { libros: LuBookOpen, recursos: LuFiles, talleres: LuPresentation };

const fecha = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' });

function EstadoKeepalive() {
  const [estado, setEstado] = useState(null);

  useEffect(() => {
    supabase
      .from('keepalive')
      .select('ultimo_ping, origen, pings')
      .maybeSingle()
      .then(({ data }) => setEstado(data ?? false));
  }, []);

  if (estado === null) return null;
  if (!estado) return <p>El keep-alive todavía no corrió. Probalo desde GitHub → Actions.</p>;
  return (
    <p>
      Último keep-alive: {fecha.format(new Date(estado.ultimo_ping))} ({estado.origen}, {estado.pings} en total).
      Supabase pausa el proyecto si pasan 7 días sin actividad.
    </p>
  );
}

export default function Panel({ sesion }) {
  const [pestana, setPestana] = useState(() => {
    try {
      const guardada = localStorage.getItem('panel:pestana');
      return PESTANAS.includes(guardada) ? guardada : PESTANAS[0];
    } catch {
      return PESTANAS[0];
    }
  });
  const [aviso, setAviso] = useState(null);
  const timer = useRef();

  const elegir = (nueva) => {
    setPestana(nueva);
    try {
      localStorage.setItem('panel:pestana', nueva);
    } catch {
      // sin localStorage: solo no se recuerda la pestaña
    }
  };

  const avisar = useCallback((mensaje, tipo = 'ok') => {
    clearTimeout(timer.current);
    setAviso({ mensaje, tipo, id: Date.now() });
    timer.current = setTimeout(() => setAviso(null), tipo === 'error' ? 7000 : 3500);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="app">
      <header className="barra">
        <div className="barra-marca">
          <img src="/logo.png" alt="" width="36" height="36" />
          <div>
            <strong>Sembrar la Palabra</strong>
            <span>Panel de contenido</span>
          </div>
        </div>
        <div className="barra-acciones">
          <a className="btn btn-fantasma" href={SITIO_URL} target="_blank" rel="noreferrer">
            <LuExternalLink aria-hidden="true" />
            <span className="ocultar-movil">Ver el sitio</span>
          </a>
          <span className="barra-usuario ocultar-movil" title={sesion.user.email}>
            {sesion.user.email}
          </span>
          <button type="button" className="btn btn-fantasma" onClick={() => supabase.auth.signOut()}>
            <LuLogOut aria-hidden="true" />
            <span className="ocultar-movil">Salir</span>
          </button>
        </div>
      </header>

      <nav className="pestanas" aria-label="Qué querés editar">
        {PESTANAS.map((clave) => {
          const Icono = ICONO_PESTANA[clave];
          return (
            <button
              key={clave}
              type="button"
              className={`pestana ${pestana === clave ? 'is-activa' : ''}`}
              aria-current={pestana === clave ? 'page' : undefined}
              onClick={() => elegir(clave)}
            >
              <Icono aria-hidden="true" />
              {TABLAS[clave].nombre}
            </button>
          );
        })}
      </nav>

      <main className="contenido">
        <Coleccion key={pestana} tabla={pestana} avisar={avisar} />
      </main>

      <footer className="pie">
        <EstadoKeepalive />
        <p>Los cambios se ven en el sitio apenas se guardan (puede hacer falta recargar la página).</p>
      </footer>

      {aviso && (
        <div key={aviso.id} className={`aviso aviso-${aviso.tipo}`} role="status">
          {aviso.mensaje}
        </div>
      )}
    </div>
  );
}
