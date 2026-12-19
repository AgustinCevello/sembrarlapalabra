# Proyecto: Sembrar La Palabra - Recursos Bíblicos

Este documento describe la estructura, funcionalidad, herramientas y versiones del proyecto para brindar contexto completo sobre cómo está construido.

## 1. Funcionalidad de la Página

"Sembrar La Palabra" es una aplicación web de una sola página (SPA) enfocada en proveer recursos para la enseñanza bíblica y el crecimiento espiritual orientado a niños, adolescentes y jóvenes.

**Características principales:**
- **Navegación Smooth-Scroll:** La barra de navegación superior (Navbar) contiene enlaces que desplazan suavemente la página hacia diferentes secciones (Inicio, Inclusión, Niños y Adolescentes, Talleres, Jóvenes, Libros, Contacto). Resalta automáticamente la sección activa al hacer scroll usando `IntersectionObserver`.
- **Exposición de Recursos:** Muestra catálogos de recursos (libros, manuales EBI, PDFs) mediante tarjetas interactivas (`BookCard`, `ResourceCard`) con opciones para abrir enlaces externos (Google Drive, etc.).
- **Talleres y Capacitaciones:** Presenta una oferta de talleres para los cuales los usuarios pueden ver una propuesta y abrir un modal interactivo (`Modal`) para solicitar el taller vía Email o Instagram.
- **Diseño Responsivo (Mobile-First adaptado):** Utiliza Media Queries para adaptar la cuadrícula y el menú de navegación a dispositivos móviles (menú hamburguesa).

## 2. Tecnologías y Versiones Actuales

El proyecto es una aplicación moderna de React construida con **Vite**.

- **Entorno de Construcción:** Vite (v7.2.4)
- **Framework UI:** React (v19.2.0) y React DOM (v19.2.0)
- **Librería de Íconos:** `react-icons` (v5.6.0)
- **Estilos:** CSS puro (Vanilla CSS) utilizando variables globales nativas de CSS (Custom Properties) para el sistema de diseño (colores, espaciado, fuentes). No se utiliza Tailwind ni Bootstrap.
- **Fuentes (Google Fonts):** `Fraunces` (encabezados), `Plus Jakarta Sans` (cuerpo de texto) y `Caveat` (acentos manuscritos).
- **Iconografía:** `react-icons` (set Lucide `lu` + `fa6` para Instagram).
- **Animaciones:** aparición al hacer scroll con un único `IntersectionObserver` (`hooks/useReveal.js` + clase `.reveal`); respeta `prefers-reduced-motion`.
- **Linter:** ESLint (v9.39.1) con la nueva configuración plana (`eslint.config.js`).
- **Tipo de Proyecto:** JavaScript Modules (`"type": "module"` en `package.json`).

## 3. Estructura de Directorios

El código fuente está organizado siguiendo el principio de separación por responsabilidades:

```text
/
├── public/                 # Archivos estáticos públicos (favicon, imágenes root)
├── src/                    # Código fuente principal
│   ├── assets/             # Recursos multimedia locales (imágenes, íconos WebP/PNG)
│   ├── components/         # Componentes de React (Presentacionales y de UI)
│   │   ├── common/         # Componentes reutilizables: Button.jsx, Modal.jsx, BookCard.jsx, ResourceCard.jsx
│   │   ├── Footer/         # Componente de pie de página: Footer.jsx, Footer.css
│   │   ├── Header/         # Barra de navegación principal: Navbar.jsx, Navbar.css
│   │   ├── Hero/           # Banner principal de inicio: Hero.jsx, Hero.css
│   │   └── sections/       # Componentes de grandes secciones de la página: 
│   │                       # Contacto, Inclusion, Jovenes, LibrosSugeridos, NinosAdolescentes, TalleresYCapacitaciones
│   ├── data/               # Archivos de datos estáticos (Fake Backend/JSON):
│   │                       # contactData.js, jovenesData.js, contenido.base.json (respaldo del contenido de Supabase)
│   ├── hooks/              # Custom Hooks de React: useScrollTo.js (para la navegación fluida)
│   ├── styles/             # Variables globales y resets de CSS: index.css
│   ├── utils/              # Funciones utilitarias: driveHelpers.js
│   ├── App.jsx             # Componente raíz que orquesta la unión de las secciones y layout
│   ├── App.css             # Estilos contenedores del App
│   ├── index.css           # Estilos base adicionales
│   └── main.jsx            # Punto de entrada de React (montaje del DOM)
├── index.html              # Plantilla HTML con metadatos SEO y Open Graph
├── eslint.config.js        # Configuración de ESLint
├── package.json            # Dependencias y scripts de npm
└── vite.config.js          # Configuración de empaquetado de Vite
```

## 4. Patrones de Construcción y Decisiones de Diseño

- **Gestión de Estado:** La página utiliza principalmente estado local (`useState`) para la apertura de menús desplegables en el Navbar y la visualización de modales. No requiere gestores de estado globales complejos (como Redux o Zustand) al ser una Landing Page.
- **Separación de Contenido (Data-Driven):** Los libros (incluido el libro destacado de Inclusión), los recursos de Google Drive y los talleres viven en Supabase y se editan desde el panel, que es un proyecto aparte (repo privado `sembrarlapalabra-admin`, publicado en Netlify). Los textos fijos (contacto, versículo) siguen en `src/data/`.
- **Arquitectura de UI (CSS):** Los estilos están separados en módulos o archivos por cada componente (Ej: `Navbar.css`, `Hero.css`). Las directrices de diseño generales, la paleta de colores (`--primary-color`, `--secondary-color`) y la tipografía están centralizadas en `src/styles/index.css`.
- **Efectos y Ciclos de Vida:** El proyecto usa `useEffect` en la barra de navegación para escuchar eventos de `scroll` de ventana e `IntersectionObserver` para lograr un control fino sobre el resaltado dinámico de las secciones al desplazarse.
- **Imágenes:** Se prioriza el uso de formato ligero como `.webp` y URLs estáticas alojadas o convertidas localmente.

Esta estructura está lista para ser leída por un agente o desarrollador y ser fácilmente mantenida o extendida.

## 5. SEO

- **Prerenderizado:** `npm run build` genera el cliente (`vite build`), luego un bundle SSR (`src/entry-server.jsx`) y `scripts/prerender.js` inyecta el HTML renderizado en `dist/index.html` (marcador `<!--app-html-->`). En el navegador, `main.jsx` hidrata ese HTML (`hydrateRoot`). En desarrollo se monta normalmente.
- **Metadatos:** título, descripción, canonical (`https://sembrarlapalabra.com.ar/`), Open Graph/Twitter y datos estructurados JSON-LD (`WebSite` + `Organization`) en `index.html`.
- **Archivos públicos:** `robots.txt`, `sitemap.xml` (actualizar `lastmod` al publicar cambios grandes), `favicon.ico`, íconos PNG, `apple-touch-icon.png`, `logo-512.png` y `og-image.jpg` (1200×630).
- **Enlaces:** la navegación usa `<a href="#seccion">` (rastreables) y las descargas de PDF son enlaces reales a Google Drive.

## 6. Contenido administrable (Supabase)

El panel de edición es **otro proyecto** (repo privado `sembrarlapalabra-admin`, en Netlify). Ahí están también el esquema de la base (`supabase/`), el keep-alive y la guía de puesta en marcha. Este repo solo **lee** el contenido, y únicamente durante el build:

- `scripts/fetch-content.js` (corre antes de `dev` y `build`): baja lo publicado (función `contenido_publicado()` de Supabase) a `src/data/contenido.json`. Las imágenes subidas desde el panel se copian a `public/img/panel/`, así la página no tiene URLs de Supabase.
- `scripts/supabase.js`: la consulta a Supabase. Solo la usa Node. Las variables `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` no llevan el prefijo `VITE_`, así que nunca llegan al JavaScript del navegador.
- `src/lib/contenido.js` y `src/hooks/useContenido.js`: organizan esos datos para las secciones. **El navegador no consulta la base.**
- `src/data/contenido.base.json`: respaldo para cuando Supabase no está configurado o no responde (`npm run contenido:respaldo` lo actualiza; commiteá también `public/img/panel/`).
- `src/lib/iconos.js`: íconos elegibles desde el panel. La base guarda la clave, o la URL de una imagen.
- Lo que se guarda en el panel queda como borrador. Recién cuando se toca **Publicar en el sitio**, Supabase guarda una foto del contenido (tabla `publicaciones`) y llama al Deploy Hook de Render. El build lee esa foto con la función `contenido_publicado()` (solo filas visibles), así los borradores nunca llegan al sitio.
