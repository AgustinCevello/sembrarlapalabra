/**
 * Qué se puede editar en cada tabla y cómo se ve el formulario.
 *
 * campos[].tipo: texto · textarea · url · imagen · archivos · icono
 * campos[].soloEn: secciones donde el campo tiene sentido (si falta, en todas)
 */
export const TABLAS = {
  libros: {
    nombre: 'Libros',
    singular: 'libro',
    campoSeccion: 'seccion',
    secciones: [
      {
        valor: 'destacados',
        nombre: 'Destacados',
        ayuda: 'Libros sugeridos, arriba: tarjeta grande con descripción y botón de compra.',
      },
      {
        valor: 'otros',
        nombre: 'Otros recomendados',
        ayuda: 'Libros sugeridos, abajo: grilla chica con tapa, título y autor.',
      },
      {
        valor: 'ninos',
        nombre: 'Niños y adolescentes',
        ayuda: 'Sección Niños y Adolescentes: tarjeta con reseña y botón de compra.',
      },
    ],
    campos: [
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true },
      { nombre: 'autor', etiqueta: 'Autor', tipo: 'texto', placeholder: 'Ej: James Dobson' },
      {
        nombre: 'descripcion',
        etiqueta: 'Descripción o reseña',
        tipo: 'textarea',
        soloEn: ['destacados', 'ninos'],
      },
      {
        nombre: 'tapa_url',
        etiqueta: 'Tapa',
        tipo: 'imagen',
        requerido: true,
        carpeta: 'tapas',
        maxLado: 800,
        proporcion: '2 / 3',
      },
      {
        nombre: 'mercadolibre_url',
        etiqueta: 'Link de Mercado Libre',
        tipo: 'url',
        soloEn: ['destacados', 'ninos'],
        ayuda: 'Si está, aparece el botón "Comprar".',
      },
      {
        nombre: 'enlace_url',
        etiqueta: 'Otro enlace',
        tipo: 'url',
        soloEn: ['destacados'],
        ayuda: 'Un botón extra, por ejemplo para leer online.',
      },
      {
        nombre: 'enlace_texto',
        etiqueta: 'Texto de ese botón',
        tipo: 'texto',
        soloEn: ['destacados'],
        placeholder: 'Ver aquí',
      },
    ],
    resumen: (f) => ({ imagen: f.tapa_url, detalle: f.autor || f.descripcion }),
  },

  recursos: {
    nombre: 'Recursos',
    singular: 'recurso',
    campoSeccion: 'seccion',
    secciones: [
      {
        valor: 'inclusion',
        nombre: 'Inclusión',
        ayuda: 'Recursos para clases bíblicas inclusivas: tarjeta con ícono, descripción y PDF.',
      },
      {
        valor: 'jovenes',
        nombre: 'Clases para jóvenes',
        ayuda: 'Sección Jóvenes: tarjeta con ícono, descripción y PDF.',
      },
      {
        valor: 'problematicas',
        nombre: 'Problemáticas actuales',
        ayuda: 'Sección Jóvenes, abajo: tarjeta compacta con ícono, título y un solo PDF.',
      },
    ],
    campos: [
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', soloEn: ['inclusion', 'jovenes'] },
      {
        nombre: 'archivos',
        etiqueta: 'Archivos de Google Drive',
        tipo: 'archivos',
        requerido: true,
        unoSoloEn: ['problematicas'],
      },
      { nombre: 'icono', etiqueta: 'Ícono', tipo: 'icono', carpeta: 'iconos', maxLado: 256 },
    ],
    resumen: (f) => {
      const n = Array.isArray(f.archivos) ? f.archivos.length : 0;
      return { icono: f.icono, detalle: n === 1 ? '1 archivo' : `${n} archivos` };
    },
  },

  talleres: {
    nombre: 'Talleres',
    singular: 'taller',
    campoSeccion: 'tipo',
    secciones: [
      { valor: 'taller', nombre: 'Talleres', ayuda: 'Se muestran primero, con la etiqueta "Taller".' },
      {
        valor: 'capacitacion',
        nombre: 'Capacitaciones',
        ayuda: 'Se muestran después de los talleres, con la etiqueta "Capacitación".',
      },
    ],
    campos: [
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', requerido: true },
      {
        nombre: 'foto_url',
        etiqueta: 'Foto',
        tipo: 'imagen',
        requerido: true,
        carpeta: 'talleres',
        maxLado: 1400,
        proporcion: '4 / 3',
      },
      {
        nombre: 'propuesta_url',
        etiqueta: 'Link a la propuesta',
        tipo: 'url',
        ayuda: 'Por ejemplo, el link de Google Drive del PDF de la propuesta.',
      },
      {
        nombre: 'propuesta_label',
        etiqueta: 'Texto del botón de la propuesta',
        tipo: 'texto',
        placeholder: 'Propuesta de Taller',
      },
    ],
    resumen: (f) => ({ imagen: f.foto_url, detalle: f.descripcion }),
  },
};

export const PESTANAS = Object.keys(TABLAS);
