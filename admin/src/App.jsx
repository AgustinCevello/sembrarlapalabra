import { useEffect, useState } from 'react';
import { configurado, supabase } from './supabase';
import Login from './components/Login';
import Panel from './components/Panel';
import { Pantalla, SinConfigurar, SinPermiso } from './components/Avisos';

export default function App() {
  // undefined = todavía no se sabe; null = sin sesión
  const [sesion, setSesion] = useState(undefined);
  // { userId, ok }: para qué usuario se consultó la tabla admins y qué dio
  const [permiso, setPermiso] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSesion(data.session));
    const { data } = supabase.auth.onAuthStateChange((_evento, nueva) => setSesion(nueva));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = sesion?.user?.id;

  useEffect(() => {
    if (!userId) return undefined;
    let cancelado = false;
    supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!cancelado) setPermiso({ userId, ok: !error && Boolean(data) });
      });
    return () => {
      cancelado = true;
    };
  }, [userId]);

  if (!configurado) return <SinConfigurar />;
  if (sesion === undefined) return <Pantalla>Cargando…</Pantalla>;
  if (!sesion) return <Login />;
  if (permiso?.userId !== userId) return <Pantalla>Revisando permisos…</Pantalla>;
  if (!permiso.ok) return <SinPermiso sesion={sesion} />;
  return <Panel sesion={sesion} />;
}
