# Contenido en Supabase y panel de administración

Los libros, los recursos de Google Drive y los talleres ya no se editan en el código.
Viven en Supabase y se cargan desde el **panel** (carpeta `admin/`), que es otra web con su propia dirección.
Para agregar un libro no hace falta tocar el código ni hacer push.

```
Panel (admin.sembrarlapalabra.com.ar) ──escribe──▶ Supabase ◀──lee── Sitio (sembrarlapalabra.com.ar)
                                                      ▲
                       GitHub Actions, lunes y jueves ─┘ (keep-alive: escribe para que no se pause)
```

- **El sitio** lee Supabase de dos formas:
  - En cada build guarda una copia en el HTML, que es lo que ven Google y las redes.
  - En el navegador vuelve a pedir los datos, así lo que cargues en el panel se ve al instante.
  - Si Supabase no responde, usa la copia del build. Y si tampoco hubo copia, usa `src/data/contenido.base.json`.
- **El panel** tiene login. Solo pueden editar los usuarios que estén en la tabla `admins`.
  - Las imágenes que subís se achican y se convierten a WebP solas.
- **Las imágenes viejas** quedaron en `public/img/`. Las nuevas van a Supabase Storage (bucket `imagenes`).

---

## Puesta en marcha (una sola vez)

### 1. Supabase

1. Crear la organización y el proyecto:
   - En supabase.com/dashboard: **New organization**, plan Free.
   - Después **New project**: nombre `sembrarlapalabra`, región **South America (São Paulo)**.
   - Guardá la contraseña de la base en un lugar seguro.
2. Crear las tablas:
   - Andá a **SQL Editor → New query**.
   - Pegá todo `supabase/schema.sql` y hacé **Run**.
   - Después, en otra query, pegá `supabase/seed.sql` y hacé **Run**. Esto carga los 22 libros, 19 recursos y 4 talleres que tenía el sitio.
3. Cerrar el registro público: en **Authentication → Sign In / Providers → Email**, desactivá **Allow new users to sign up**.
4. Crear el usuario administrador:
   - En **Authentication → Users → Add user → Create new user**, poné mail y contraseña y tildá **Auto Confirm User**.
   - En el SQL Editor, corré esto con ese mail:
     ```sql
     insert into public.admins (user_id, email)
     select id, email from auth.users where email = 'TU_MAIL@gmail.com'
     on conflict (user_id) do nothing;
     ```
5. Copiar las claves desde **Project Settings → API Keys**:
   - La **Project URL** (`https://xxxx.supabase.co`).
   - La **Publishable key** (`sb_publishable_…`).

   La publishable key es pública y puede ir en el sitio. La **secret key** no se usa en ningún lado: no la pegues en el código.

### 2. En tu compu

Creá `.env.local` en la carpeta del sitio, copiando `.env.example`, y completá las dos claves.

```powershell
npm run dev
```

El sitio, en http://localhost:5173.

```powershell
cd admin; npm install; npm run dev
```

El panel, en http://localhost:5180. Usa el mismo `.env.local`.

### 3. Render: el sitio (el servicio que ya tenés)

1. **Environment**: agregá `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`, y guardá. Render vuelve a hacer el deploy.
2. Opcional: en **Settings → Deploy Hook**, copiá la URL. Es para el paso 5.

### 4. Render: el panel (servicio nuevo)

1. **New → Static Site** y elegí el mismo repo `sembrarlapalabra`.
2. Completá así:
   - **Root Directory**: `admin`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Environment**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` y `VITE_SITIO_URL=https://sembrarlapalabra.com.ar`
3. Dominio propio (opcional):
   - En Render: **Settings → Custom Domains** → `admin.sembrarlapalabra.com.ar`.
   - En Cloudflare: **DNS → Add record**, tipo **CNAME**, nombre `admin`, destino la dirección `….onrender.com` del panel y proxy en **DNS only** (nube gris), como pide Render.

Para que un cambio solo del panel no vuelva a construir el sitio, podés poner en **Build Filters** del sitio que ignore `admin/**`.

### 5. GitHub: keep-alive

En el repo, entrá a **Settings → Secrets and variables → Actions → New repository secret** y cargá:

| Secret | Valor |
|---|---|
| `VITE_SUPABASE_URL` | la Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | la publishable key |
| `RENDER_DEPLOY_HOOK` | *(opcional)* la URL del deploy hook del sitio |

Para probarlo: **Actions → Supabase keep-alive → Run workflow**. Después, abajo de todo en el panel, aparece la fecha del último keep-alive.

---

## Cómo funciona el keep-alive

- **Por qué hace falta:** Supabase pausa los proyectos gratis cuando pasan **7 días sin actividad**.
- **Qué hace el workflow:** `.github/workflows/supabase-keepalive.yml` corre los **lunes y jueves**, así nunca pasan más de 4 días. Llama a `public.keepalive()`, que actualiza una fila de la tabla `keepalive` con la fecha y la cantidad de pings.
- **Si cargaste `RENDER_DEPLOY_HOOK`:** también regenera el sitio, para que el HTML que lee Google tenga lo último del panel.
- **Si el repo deja de tener commits:** GitHub apaga los workflows programados de los repos públicos después de 60 días sin commits. Como ahora vas a editar desde el panel y no desde el código, el workflow se vuelve a habilitar solo en cada corrida.
- **A mano:** `npm run keepalive`, con el `.env.local` cargado.
- **Si igual se pausó:** en supabase.com/dashboard entrá al proyecto y tocá **Restore**. Mientras tanto el sitio sigue andando con la copia del último build. Lo único que no funciona es el panel.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run contenido` | Baja el contenido de Supabase a `src/data/contenido.json`. Corre solo antes de `dev` y `build`. |
| `npm run contenido:respaldo` | Además actualiza `src/data/contenido.base.json` con lo que hay en Supabase. Conviene correrlo y commitearlo de vez en cuando. |
| `npm run keepalive` | Escribe en Supabase a mano. |

## Agregar un ícono nuevo para los recursos

Agregalo en los dos lugares con la misma clave:
- En el sitio: `src/lib/iconos.js`.
- En el panel: `admin/src/iconos.js`.
