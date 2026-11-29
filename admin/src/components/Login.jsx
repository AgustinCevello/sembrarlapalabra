import { useState } from 'react';
import { LuLogIn } from 'react-icons/lu';
import { supabase } from '../supabase';

const traducir = (mensaje) =>
  mensaje === 'Invalid login credentials'
    ? 'El mail o la contraseña no coinciden.'
    : mensaje === 'Email not confirmed'
      ? 'Falta confirmar este mail en Supabase (Authentication → Users).'
      : mensaje;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function entrar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setError('');
    const { error: fallo } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (fallo) setError(traducir(fallo.message));
    setEnviando(false);
  }

  return (
    <main className="pantalla">
      <form className="pantalla-card login" onSubmit={entrar}>
        <img src="/logo.png" alt="" className="login-logo" width="64" height="64" />
        <h1>Panel de Sembrar la Palabra</h1>
        <p className="texto-suave">Entrá para cargar libros, recursos y talleres.</p>

        <label className="campo">
          <span className="campo-etiqueta">Mail</span>
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
        </label>

        <label className="campo">
          <span className="campo-etiqueta">Contraseña</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primario btn-ancho" disabled={enviando}>
          <LuLogIn aria-hidden="true" />
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
