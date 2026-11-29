import { supabase } from '../supabase';

export function Pantalla({ children }) {
  return (
    <main className="pantalla">
      <div className="pantalla-card">{children}</div>
    </main>
  );
}

export function SinConfigurar() {
  return (
    <Pantalla>
      <h1>Falta conectar Supabase</h1>
      <p>
        Creá el archivo <code>.env.local</code> en la carpeta del sitio (copiando <code>.env.example</code>) con{' '}
        <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>, y volvé a iniciar el panel.
      </p>
      <p>En Render, esas dos variables van en Environment del servicio del panel.</p>
    </Pantalla>
  );
}

export function SinPermiso({ sesion }) {
  const email = sesion.user.email;
  const sql = `insert into public.admins (user_id, email)\nvalues ('${sesion.user.id}', '${email}')\non conflict (user_id) do nothing;`;

  return (
    <Pantalla>
      <h1>Este usuario no es administrador</h1>
      <p>
        Entraste como <strong>{email}</strong>, pero no está en la tabla de administradores. Para habilitarlo, corré esto
        en Supabase → SQL Editor:
      </p>
      <pre className="codigo">{sql}</pre>
      <button type="button" className="btn btn-secundario" onClick={() => supabase.auth.signOut()}>
        Salir
      </button>
    </Pantalla>
  );
}
